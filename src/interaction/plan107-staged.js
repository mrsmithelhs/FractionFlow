import {
  PLAN107_RECORDS,
  resolvePlan107,
} from '../content/plan107-missing-fraction-task.js';
import { validateCommonDenominator } from '../math/validation.js';
import {
  gradePlan107,
  plan107RenameFactors,
  plan107RenameMatches,
} from '../math/plan107-missing-fraction.js';
export const PLAN107_STAGED_TYPE = Object.freeze({
  id: 'plan107-staged-review',
  items: Object.freeze(
    PLAN107_RECORDS.map((r) => Object.freeze({ id: r.itemId, revision: '2' })),
  ),
});
export function resolve107Staged(identity) {
  if (
    !identity ||
    Object.keys(identity).sort().join(',') !== 'itemId,revision' ||
    identity.revision !== '2'
  ) {
    throw new TypeError('Invalid staged Plan 107 identity');
  }
  return resolvePlan107({ itemId: identity.itemId, revision: '1' });
}
export function project107Staged(state) {
  return project107StagedForTask(state, resolve107Staged(state.identity));
}
export function project107StagedForTask(state, task) {
  return {
    task,
    factors:
      state.chosen === null ? null : plan107RenameFactors(task, state.chosen),
  };
}
export function create107Staged(identity) {
  return create107StagedForTask(identity, resolve107Staged(identity));
}
export function create107StagedForTask(identity, task) {
  return {
    plan107staged: true,
    episodeDefinition: { id: 'plan107-staged', revision: '2' },
    identity: { ...identity },
    status: 'active',
    stage:
      task.first.denominator === task.second.denominator
        ? 'answer'
        : 'denominator',
    draft: {
      common: '',
      first: '',
      second: '',
      numerator: '',
      denominator: '',
    },
    chosen: null,
    renamed: null,
    help: false,
    result: null,
    submitted: null,
    intents: [],
  };
}
function integer(raw) {
  const text = raw.trim();
  if (!text) {
    return { status: 'incomplete' };
  }
  if (!/^\d+$/.test(text)) {
    return { status: 'malformed' };
  }
  if (text.length > 6) {
    return { status: 'range' };
  }
  return { status: 'valid', value: BigInt(text) };
}
export function apply107Staged(state, intent) {
  return apply107StagedForTask(state, intent, resolve107Staged(state.identity));
}
export function apply107StagedForTask(state, intent, task) {
  const keys = Object.keys(intent || {})
      .sort()
      .join(',');
  const next = { ...state, draft: { ...state.draft } };
  if (
    intent?.type === 'edit' &&
    keys === 'field,type,value' &&
    state.status === 'active' &&
    typeof intent.value === 'string' &&
    intent.value.length <= 128
  ) {
    const allowed =
      state.stage === 'denominator'
        ? ['common']
        : state.stage === 'rename'
          ? ['first', 'second'].filter(
              (k) => task[k].denominator !== state.chosen,
            )
          : ['numerator', 'denominator'];
    if (!allowed.includes(intent.field)) {
      throw new TypeError('Invalid stage field');
    }
    next.draft[intent.field] = intent.value;
    next.result = null;
  } else if (
    intent?.type === 'help' &&
    keys === 'type' &&
    state.status === 'active'
  ) {
    next.help = !state.help;
  } else if (
    intent?.type === 'check' &&
    keys === 'type' &&
    state.status === 'active'
  ) {
    if (state.stage === 'denominator') {
      const parsedDenominator = integer(state.draft.common);
      let status = parsedDenominator.status;
      if (status === 'valid') {
        if (parsedDenominator.value > 144n) {
          status = 'range';
        } else if (parsedDenominator.value === 0n) {
          status = 'zero-denominator';
        } else {
          status =
            validateCommonDenominator(
              parsedDenominator.value,
              task.first.denominator,
              task.second.denominator,
            ).validity === 'valid'
              ? 'correct'
              : 'not-common';
        }
      }
      next.result = status;
      if (status === 'correct') {
        next.chosen = Number(parsedDenominator.value);
        next.stage = 'rename';
        next.help = false;
      }
    } else if (state.stage === 'rename') {
      const fields = ['first', 'second'].filter(
          (k) => task[k].denominator !== state.chosen,
        ),
        parsed = fields.map((k) => integer(state.draft[k]));
      let status =
        parsed.find((p) => p.status !== 'valid')?.status || 'correct';
      if (
        status === 'correct' &&
        fields.some(
          (k, i) =>
            !plan107RenameMatches(task, state.chosen, k, parsed[i].value),
        )
      ) {
        status = 'unequal';
      }
      next.result = status;
      if (status === 'correct') {
        next.renamed = Object.fromEntries(
          ['first', 'second'].map((k) => [
            k,
            {
              numerator:
                task[k].denominator === state.chosen
                  ? String(task[k].numerator)
                  : state.draft[k].trim(),
              denominator: String(state.chosen),
            },
          ]),
        );
        next.stage = 'answer';
        next.help = false;
      }
    } else if (state.stage === 'answer') {
      const graded = gradePlan107(task, state.draft);
      next.result = graded.status;
      if (graded.status === 'correct') {
        next.status = 'resolved';
        next.stage = 'done';
        next.submitted = graded.submitted;
      }
    } else {
      throw new TypeError('Invalid stage');
    }
  } else {
    throw new TypeError('Invalid staged Plan 107 intent');
  }
  return { ...next, intents: [...state.intents, { ...intent }] };
}
