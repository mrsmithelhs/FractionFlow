import { bindNumericEnterCheck } from './numeric-enter-check.js';
import { project107Staged } from '../interaction/plan107-staged.js';
import { createSymbolicFraction } from './symbolic.js';
export function mount107Staged(
  root,
  state,
  apply,
  onNext,
  nextLabel = 'Next problem',
  project = project107Staged,
) {
  const { task, factors } = project(state),
    el = (tag, text) => {
      const x = document.createElement(tag);
      if (text !== undefined) {
        x.textContent = text;
      }
      return x;
    },
    frac = (f) =>
      createSymbolicFraction(f.numerator, f.denominator, {
        variant: 'compact',
      }),
    done = state.stage === 'done';
  const dispatch = (intent, focus) => {
    const prior = state.stage;
    state = apply(intent);
    mount107Staged(root, state, apply, onNext, nextLabel, project);
    root
      .querySelector(
        `[data-focus="${state.stage !== prior ? 'heading' : focus}"]`,
      )
      ?.focus();
  };
  root.replaceChildren();
  const h = el(
    'h1',
    state.stage === 'denominator'
      ? 'Choose a common denominator.'
      : state.stage === 'rename'
        ? 'Rename the given fractions.'
        : 'What fraction makes this true?',
  );
  h.tabIndex = -1;
  h.dataset.focus = 'heading';
  root.append(h);
  const given =
      state.stage === 'answer' && state.renamed ? state.renamed : task,
    equation = el('p');
  equation.className = 'p107-equation';
  const spoken = done
    ? state.submitted.denominator === null
      ? 'zero'
      : `${state.submitted.numerator} over ${state.submitted.denominator}`
    : 'blank';
  const a = given.first,
    b = given.second;
  equation.setAttribute('role', 'img');
  equation.setAttribute(
    'aria-label',
    `Equation: ${task.unknown === 'left' ? spoken : `${a.numerator} over ${a.denominator}`} ${task.relation === 'add' ? 'plus' : 'minus'} ${task.unknown === 'left' ? `${a.numerator} over ${a.denominator}` : spoken} equals ${b.numerator} over ${b.denominator}`,
  );
  const blank = () =>
    !done
      ? el('span', '\u25a1')
      : state.submitted.denominator === null
        ? el('span', '0')
        : frac(state.submitted);
  equation.append(
    task.unknown === 'left' ? blank() : frac(a),
    task.relation === 'add' ? ' + ' : ' \u2212 ',
    task.unknown === 'left' ? frac(a) : blank(),
    ' = ',
    frac(b),
  );
  root.append(equation);
  if (state.stage === 'answer' && state.renamed) {
    const note = el('p', 'Using your renamed fractions.');
    root.append(note);
  }
  if (done && state.renamed) {
    const details = el('details'),
      summary = el('summary', 'Your renamed fractions');
    details.append(summary);
    for (const k of ['first', 'second']) {
      const row = el('p');
      row.append(frac(task[k]), ' = ', frac(state.renamed[k]));
      details.append(row);
    }
    root.append(details);
  }
  if (!done) {
    const group = el('fieldset');
    group.className = 'p107-stage-group';
    const legend = el(
      'legend',
      state.stage === 'rename'
        ? 'Rename given fractions'
        : state.stage === 'answer'
          ? 'Missing fraction'
          : 'Common denominator',
    );
    legend.className = 'sr-only';
    group.append(legend);
    const inputs = [],
      composing = new Set();
    const input = (field, labelText, accessibleName = labelText) => {
      const label = el('label', labelText),
        node = el('input');
      node.setAttribute('aria-label', accessibleName);
      node.setAttribute('aria-describedby', 'plan107-staged-feedback');
      node.type = 'text';
      node.inputMode = 'numeric';
      node.maxLength = 128;
      node.className = 'fraction-control';
      node.value = state.draft[field];
      node.addEventListener('compositionstart', () => composing.add(node));
      node.addEventListener('compositionend', () => composing.delete(node));
      node.oninput = () => {
        state = apply({ type: 'edit', field, value: node.value });
        const f = root.querySelector('[role=status]');
        if (f) {
          f.textContent = '';
        }
      };
      label.append(node);
      inputs.push(node);
      return label;
    };
    if (state.stage === 'denominator') {
      group.append(input('common', 'Common denominator'));
    }
    if (state.stage === 'rename') {
      for (const k of ['first', 'second']) {
        const row = el('div');
        row.className = 'p107-rename';
        row.append(frac(task[k]), ' = ');
        if (task[k].denominator === state.chosen) {
          row.append(frac(task[k]));
        } else {
          const stack = el('span');
          stack.className = 'p107-fixed-stack';
          stack.append(
            input(
              k,
              'Numerator',
              `Numerator for ${task[k].numerator} over ${task[k].denominator}, denominator ${state.chosen}`,
            ),
          );
          const d = el('span', String(state.chosen));
          d.className = 'p107-fixed-denominator';
          stack.append(d);
          row.append(stack);
        }
        group.append(row);
      }
    }
    if (state.stage === 'answer') {
      const stack = el('div');
      stack.className = 'p107-answer-stack';
      stack.append(
        input('numerator', 'Numerator'),
        input('denominator', 'Denominator'),
      );
      group.append(stack);
    }
    root.append(group);
    const help = el('button', state.help ? 'Close help' : 'Need help?');
    help.type = 'button';
    help.className = 'fraction-control app-secondary-button';
    help.dataset.focus = 'help';
    help.setAttribute('aria-expanded', String(state.help));
    help.onclick = () => dispatch({ type: 'help' }, 'help');
    root.append(help);
    if (state.help) {
      const section = el('section');
      section.setAttribute('aria-label', 'Help');
      if (state.stage === 'denominator') {
        section.append(
          el(
            'p',
            `Find a number that is a multiple of both ${task.first.denominator} and ${task.second.denominator}.`,
          ),
        );
      } else if (state.stage === 'rename') {
        for (const key of ['first', 'second']) {
          if (task[key].denominator !== state.chosen) {
            const factor = factors[key];
            section.append(
              el(
                'p',
                `${task[key].denominator} \u00d7 ${factor} = ${state.chosen}. Multiply the numerator of ${task[key].numerator}/${task[key].denominator} by ${factor}, too.`,
              ),
            );
          }
        }
      } else {
        section.append(
          el(
            'p',
            'Try your fraction in the blank. Does it make both sides equal?',
          ),
        );
      }
      root.append(section);
    }
    const check = el('button', 'Check');
    check.type = 'button';
    check.className = 'fraction-control control-btn';
    check.onclick = () => dispatch({ type: 'check' }, 'feedback');
    root.append(check);
    for (const node of inputs) {
      bindNumericEnterCheck(node, check, {
        valid: (x) => x.isConnected && root.contains(x),
        composing: () => composing.size > 0,
      });
    }
  }
  const messages = {
    correct: done ? "That's right." : '',
    incomplete:
      state.stage === 'denominator'
        ? 'Enter a denominator.'
        : 'Finish entering your answer.',
    malformed: 'Enter whole numbers.',
    range:
      state.stage === 'denominator'
        ? 'Use a denominator no greater than 144.'
        : 'Use smaller numbers.',
    'zero-denominator': 'The denominator must be greater than 0.',
    'not-common': 'Try a number that both denominators divide into.',
    unequal:
      state.stage === 'rename'
        ? 'Check your renamed fractions. Try again.'
        : 'Check the equation with your fraction. Try again.',
  };
  const feedback = el('p', messages[state.result] || '');
  feedback.id = 'plan107-staged-feedback';
  feedback.setAttribute('role', 'status');
  feedback.tabIndex = -1;
  feedback.dataset.focus = 'feedback';
  if (done) {
    feedback.className = 'plan50-success';
  }
  root.append(feedback);
  if (done) {
    const next = el('button', nextLabel);
    next.type = 'button';
    next.className = 'fraction-control control-btn';
    next.onclick = onNext;
    root.append(next);
  }
}
