import { assertValidScene, RenderContractError } from './contract.js';
import { STRINGS } from './strings.js';
import { isPlan86ReviewInspect, showPlan86FixedDenominator } from './plan86-review-presentation.js';
import {
  createButton,
  createFractionResponseInput,
  createNumericInput,
  createChoiceGroup,
} from './controls.js';
import { createSymbolicFraction } from './symbolic.js';
import { createOperateResponse } from './operate-response.js';

/**
 * Accessible Linear Alternative Renderer (Plan 08, Requirement 1, DECISION-004, DECISION-024)
 *
 * Implements the third access path on the Plan 07 presentation boundary:
 * - Pure display consumer of validated frozen scene (Condition C).
 * - Modality translation: expresses spatial part-whole quantities in programmatically
 *   inspectable text, preserving 100% of learner responsibility (OQ-04).
 * - Text all the way down, held strictly to Grade 2–3 reading level (DECISION-004).
 * - Completed beats collapse into parameterized summaryLines under the <details>
 *   disclosure rule (Finding R6, OQ-18, DECISION-014, DECISION-021).
 * - Full parity for DECISION-026 check-the-premise and matching reflection forms.
 */

export function createLinearPathRenderer({
  container,
  dispatchAction,
  strings = STRINGS,
  isTaskHelpOpen = () => false,
  isHouseMigration = () => false,
  isInspectChangeOpen = () => false,
  onInspectChangeOpen = () => {},
  getProgression = null,
} = {}) {
  if (!container) {
    throw new Error('container element is required for linear path renderer');
  }
  if (!dispatchAction || typeof dispatchAction !== 'function') {
    throw new Error('dispatchAction function is required for linear path renderer');
  }

  let rootEl = null;
  let contextSectionEl = null;
  let completedBeatsEl = null;
  let activeBeatEl = null;
  let activeBeatRenderToken = null;
  let activeOperateResponse = null;

  function isElementVisible(el) {
    let curr = el;
    // Stop at the document: `document.hidden` is the Page Visibility API, not an
    // element's hidden attribute, and reading it would disable focus management
    // in any backgrounded tab.
    while (curr && curr !== globalThis.document) {
      if (curr.hidden || (typeof curr.hasAttribute === 'function' && curr.hasAttribute('hidden'))) {
        return false;
      }
      curr = curr.parentNode;
    }
    return true;
  }

  function initLayout() {
    rootEl = document.createElement('div');
    rootEl.classList.add('accessible-linear-path');
    rootEl.setAttribute('role', 'region');
    rootEl.setAttribute('aria-label', 'Accessible step-by-step fraction lesson');
    container.appendChild(rootEl);

    // Mathematical Context Section
    contextSectionEl = document.createElement('section');
    contextSectionEl.classList.add('linear-context-section');
    contextSectionEl.setAttribute('aria-label', 'Current fractions');
    rootEl.appendChild(contextSectionEl);

    // Active Beat Section
    activeBeatEl = document.createElement('section');
    activeBeatEl.classList.add('active-beat-section', 'linear-active-section');
    rootEl.appendChild(activeBeatEl);

    // Completed Beats Section (Collapsed Context)
    completedBeatsEl = document.createElement('section');
    completedBeatsEl.classList.add('completed-beats-section', 'linear-completed-section');
    completedBeatsEl.setAttribute('aria-label', 'Previous steps');
    rootEl.appendChild(completedBeatsEl);
  }

  function renderContext(scene) {
    contextSectionEl.replaceChildren();
    const quantities = scene.meaning.quantities;
    const op = scene.meaning.operation;
    const plan17Crossing = op?.resultStack !== undefined;
    const isResolved = scene.meaning.status.episode === 'resolved';
    const isInspection = scene.meaning.currentTask?.beat === 'reflect'
      && Boolean(scene.presentation?.isReplaying && scene.meaning.transition);

    if (scene.meaning.takeaway) {
      const sourceForms = scene.meaning.takeaway.sourceForms;
      const left = sourceForms.left;
      const right = sourceForms.right;
      const expression = document.createElement('div');
      expression.classList.add('symbolic-expression', 'linear-context-expression');
      expression.setAttribute('role', 'math');
      const accepted = scene.meaning.takeaway.acceptedResponseForm;
      const ariaLabel = accepted
        ? `${left.numerator} over ${left.denominator} minus ${right.numerator} over ${right.denominator} equals ${accepted.numerator} over ${accepted.denominator}`
        : `${left.numerator} over ${left.denominator} minus ${right.numerator} over ${right.denominator}`;
      expression.setAttribute('aria-label', ariaLabel);
      expression.appendChild(createSymbolicFraction(left.numerator, left.denominator, { ariaHidden: true }));
      const opEl = document.createElement('span');
      opEl.classList.add('symbolic-operator');
      opEl.setAttribute('aria-hidden', 'true');
      opEl.textContent = '−';
      expression.appendChild(opEl);
      expression.appendChild(createSymbolicFraction(right.numerator, right.denominator, { ariaHidden: true }));
      if (accepted) {
        const eqEl = document.createElement('span');
        eqEl.classList.add('symbolic-operator');
        eqEl.setAttribute('aria-hidden', 'true');
        eqEl.textContent = '=';
        expression.appendChild(eqEl);
        expression.appendChild(createSymbolicFraction(accepted.numerator, accepted.denominator, { ariaHidden: true }));
      }
      contextSectionEl.appendChild(expression);

      if (scene.meaning.takeaway.removalStatus === 'marked' && !accepted) {
        const removalStatusEl = document.createElement('p');
        removalStatusEl.classList.add('linear-takeaway-removal-status');
        removalStatusEl.textContent = typeof strings.subtraction?.removalStatus === 'function'
          ? strings.subtraction.removalStatus(right.numerator, left.numerator, right.denominator)
          : `${right.numerator}/${right.denominator} is taken away from ${left.numerator}/${left.denominator}.`;
        contextSectionEl.appendChild(removalStatusEl);
      }
      return;
    }

    if (plan17Crossing && isInspection) return;

    const isPremise = scene.meaning.currentTask?.beat === 'reflect'
      && scene.meaning.currentTask?.connectionForm === 'premise';

    if (isPremise && scene.meaning.premiseCase && (!plan17Crossing || !isResolved)) {
      const premiseCase = scene.meaning.premiseCase;
      const src = premiseCase.sourceForm;
      const pres = premiseCase.presentedForm;
      const comparison = document.createElement('div');
      comparison.classList.add('linear-premise-comparison');
      comparison.setAttribute('role', 'math');
      comparison.setAttribute(
        'aria-label',
        `Starting fraction: ${src.numerator} over ${src.denominator}. New parts: ${pres.numerator} over ${pres.denominator}.`,
      );
      for (const [label, form] of [['Starting fraction', src], ['New parts', pres]]) {
        const row = document.createElement('div');
        row.classList.add('linear-premise-row');
        row.setAttribute('aria-hidden', 'true');
        const rowLabel = document.createElement('span');
        rowLabel.classList.add('linear-premise-label');
        rowLabel.textContent = label;
        row.appendChild(rowLabel);
        row.appendChild(createSymbolicFraction(form.numerator, form.denominator, { ariaHidden: true }));
        comparison.appendChild(row);
      }
      contextSectionEl.appendChild(comparison);
      return;
    }

    if (plan17Crossing && op.resultStack) {
      const stack = op.resultStack;
      const result = document.createElement('div');
      result.classList.add('linear-result-stack');
      result.setAttribute('role', 'math');
      result.setAttribute(
        'aria-label',
        `${stack.displayForm.numerator} over ${stack.displayForm.denominator}. ${stack.wholeCount} wholes.`,
      );
      const form = createSymbolicFraction(
        stack.displayForm.numerator,
        stack.displayForm.denominator,
        { ariaHidden: true },
      );
      result.appendChild(form);
      const rows = document.createElement('div');
      rows.classList.add('linear-result-stack-rows');
      for (const row of stack.rows) {
        const rowText = document.createElement('p');
        rowText.classList.add('linear-result-stack-row');
        rowText.textContent = `${row.shadedUnits} of ${row.unitCount} equal parts`;
        rows.appendChild(rowText);
      }
      result.appendChild(rows);
      contextSectionEl.appendChild(result);
      return;
    }

    const left = quantities.left.currentForm;
    const right = quantities.right.currentForm;
    const symbol = op.operation === 'add' ? '+' : '−';
    const operatorName = op.operation === 'add' ? 'plus' : 'minus';
    const expression = document.createElement('div');
    expression.classList.add('symbolic-expression', 'linear-context-expression');
    expression.setAttribute('role', 'math');
    expression.setAttribute(
      'aria-label',
      `${left.numerator} over ${left.denominator} ${operatorName} ${right.numerator} over ${right.denominator}`,
    );
    expression.appendChild(createSymbolicFraction(left.numerator, left.denominator, { ariaHidden: true }));
    const operator = document.createElement('span');
    operator.classList.add('symbolic-operator');
    operator.setAttribute('aria-hidden', 'true');
    operator.textContent = symbol;
    expression.appendChild(operator);
    expression.appendChild(createSymbolicFraction(right.numerator, right.denominator, { ariaHidden: true }));
    contextSectionEl.appendChild(expression);

    const beat = scene.meaning.currentTask?.beat;
    const isReplaying = Boolean(scene.presentation?.isReplaying);
    const isConversionBeat = beat === 'transform' || beat === 'operate' || isReplaying;
    const transition = scene.meaning.transition;
    const transitionDetails = document.createElement('ul');
    transitionDetails.classList.add('linear-transition-details');

    for (const side of ['left', 'right']) {
      const isTransformed = isConversionBeat && transition?.changed?.includes(side);
      if (!isTransformed) continue;

      const item = document.createElement('li');
      if (scene.presentation.choreography === 'juxtaposed' && strings.transition?.linearJuxtaposed) {
        const pre = transition.pre[side];
        const post = transition.post[side];
        const baseText = strings.transition.linearJuxtaposed(side, pre.numerator, pre.denominator, post.numerator, post.denominator);
        item.textContent = isReplaying ? `${baseText} (replaying)` : baseText;
        if (isReplaying) item.classList.add('replay-active', 'replay-highlight');
      } else if (scene.presentation.choreography === 'sequential' && strings.transition?.linearSequential) {
        const pre = transition.pre[side];
        const post = transition.post[side];
        const baseText = strings.transition.linearSequential(side, pre.numerator, pre.denominator, post.numerator, post.denominator);
        item.textContent = isReplaying ? `${baseText} (replaying)` : baseText;
        if (isReplaying) item.classList.add('replay-active', 'replay-highlight');
      } else if (isReplaying && scene.presentation.choreography === 'in-place') {
        const pre = transition.pre[side];
        item.textContent = typeof strings.transition?.replayingAria === 'function'
          ? strings.transition.replayingAria(side, pre.numerator, pre.denominator)
          : `${side === 'left' ? 'First' : 'Second'} fraction replaying: started with ${pre.numerator} of ${pre.denominator} equal parts in 1 whole.`;
        item.classList.add('replay-active', 'replay-highlight');
      } else {
        continue;
      }
      transitionDetails.appendChild(item);
    }
    if (transitionDetails.children.length > 0) contextSectionEl.appendChild(transitionDetails);
  }

  function renderCompletedBeats(scene) {
    completedBeatsEl.replaceChildren();
    if (scene.meaning.takeaway) {
      const schedulePosition = scene.meaning.currentTask.schedulePosition;
      const milestones = [];
      if (schedulePosition > 0) {
        milestones.push(strings.summaryLines.encounterDone || 'Problem established.');
      }
      if (Boolean(scene.meaning.currentTask.patternId)) {
        const quantities = scene.meaning.quantities;
        const changedSides = ['left', 'right'].filter((side) => {
          const quantity = quantities[side];
          return quantity.sourceForm.numerator !== quantity.currentForm.numerator
            || quantity.sourceForm.denominator !== quantity.currentForm.denominator;
        });
        for (const side of changedSides) {
          const quantity = quantities[side];
          milestones.push(strings.summaryLines.transformDone(
            side,
            `${quantity.sourceForm.numerator}/${quantity.sourceForm.denominator}`,
            `${quantity.currentForm.numerator}/${quantity.currentForm.denominator}`,
          ));
        }
      }
      if (milestones.length === 0) return;
      if (milestones.length === 1) {
        const summary = document.createElement('div');
        summary.classList.add('completed-beat-summary');
        appendMilestoneSummary(summary, milestones[0], scene.meaning.quantities);
        completedBeatsEl.appendChild(summary);
        return;
      }
      const details = document.createElement('details');
      details.classList.add('completed-beats-history');
      const toggle = document.createElement('summary');
      toggle.classList.add('completed-beats-summary-toggle');
      const olderCount = milestones.length - 1;
      toggle.textContent = typeof strings.summaryLines.summaryDisclosureLabel === 'function'
        ? strings.summaryLines.summaryDisclosureLabel(olderCount)
        : `Show previous steps (${olderCount} completed)`;
      details.appendChild(toggle);
      for (let i = 0; i < olderCount; i += 1) {
        const summary = document.createElement('div');
        summary.classList.add('completed-beat-summary');
        appendMilestoneSummary(summary, milestones[i], scene.meaning.quantities);
        details.appendChild(summary);
      }
      completedBeatsEl.appendChild(details);
      const latestSummary = document.createElement('div');
      latestSummary.classList.add('completed-beat-summary', 'completed-beat-summary-latest');
      appendMilestoneSummary(latestSummary, milestones.at(-1), scene.meaning.quantities);
      completedBeatsEl.appendChild(latestSummary);
      return;
    }
    const currentTask = scene.meaning.currentTask;
    const currentEntryId = currentTask.scheduleEntryId;
    const schedulePosition = currentTask.schedulePosition;
    const unitRel = scene.meaning.unitRelationship;
    const quantities = scene.meaning.quantities;
    const op = scene.meaning.operation;
    const isCompactTask = Boolean(currentTask.patternId);
    const nestedContext = scene.derivation?.sourceContext?.instructional?.taskContext;
    const isNestedTask = nestedContext?.definitionId === 'phase-3-nested-renaming-addition'
      && nestedContext.definitionRevision === '1';

    const milestones = [];

    // Encounter
    if (schedulePosition > 0) {
      milestones.push(strings.summaryLines.encounterDone || 'Problem established.');
    }

    // Notice
    if (!isCompactTask && !isNestedTask && schedulePosition > 1) {
      const denominators = unitRel.sourceDenominators;
      milestones.push(denominators.left === denominators.right
        && typeof strings.summaryLines.noticeDoneSame === 'function'
        ? strings.summaryLines.noticeDoneSame(denominators.left)
        : strings.summaryLines.noticeDone);
    }

    // Decide
    if (!isNestedTask && !isCompactTask && unitRel.commonUnit && schedulePosition > 2 && currentEntryId !== 'decide') {
      milestones.push({
        text: strings.summaryLines.decideDone(
          unitRel.commonUnit.targetDenominator,
          unitRel.commonUnit.mathClassification,
        ),
        selectedUnitHelp: scene.meaning.supportConsequence?.decideHelpRequested
          ? unitRel.commonUnit
          : null,
      });
    }

    // Transform
    if (schedulePosition > 2 && !currentEntryId.startsWith('transform-')) {
      const changedSides = ['left', 'right'].filter((side) => {
        const quantity = quantities[side];
        return quantity.sourceForm.numerator !== quantity.currentForm.numerator
          || quantity.sourceForm.denominator !== quantity.currentForm.denominator;
      });
      for (const side of changedSides) {
        const quantity = quantities[side];
        milestones.push(strings.summaryLines.transformDone(
          side,
          `${quantity.sourceForm.numerator}/${quantity.sourceForm.denominator}`,
          `${quantity.currentForm.numerator}/${quantity.currentForm.denominator}`,
        ));
      }
    }

    // Operate
    if (op.rawResult && currentEntryId !== 'operate') {
      milestones.push(strings.summaryLines.operateDone(
        `${op.rawResult.numerator}/${op.rawResult.denominator}`,
      ));
    }

    // Resolve
    if ((currentEntryId === 'reflect' || (isNestedTask && currentEntryId === 'resolve')) && (op.preferredFinalForm || op.rawResult)) {
      const finalForm = op.preferredFinalForm || op.rawResult;
      milestones.push(strings.summaryLines.resolveDone(
        `${finalForm.numerator}/${finalForm.denominator}`,
      ));
    }

    if (milestones.length === 0) {
      return;
    }

    if (milestones.length === 1) {
      const summary = document.createElement('div');
      summary.classList.add('completed-beat-summary');
      appendMilestoneSummary(summary, milestones[0], quantities);
      completedBeatsEl.appendChild(summary);
      return;
    }

    // Completed-Beat Collapse Rule (Finding R6, OQ-18, Condition 1)
    const details = document.createElement('details');
    details.classList.add('completed-beats-history');

    const toggle = document.createElement('summary');
    toggle.classList.add('completed-beats-summary-toggle');
    const olderCount = milestones.length - 1;
    toggle.textContent = typeof strings.summaryLines.summaryDisclosureLabel === 'function'
      ? strings.summaryLines.summaryDisclosureLabel(olderCount)
      : `Show previous steps (${olderCount} completed)`;
    details.appendChild(toggle);

    for (let i = 0; i < olderCount; i += 1) {
      const summary = document.createElement('div');
      summary.classList.add('completed-beat-summary');
      appendMilestoneSummary(summary, milestones[i], quantities);
      details.appendChild(summary);
    }
    completedBeatsEl.appendChild(details);

    // Latest milestone visible inline
    const latestSummary = document.createElement('div');
    latestSummary.classList.add('completed-beat-summary', 'latest-milestone');
    appendMilestoneSummary(latestSummary, milestones[milestones.length - 1], quantities);
    completedBeatsEl.appendChild(latestSummary);
  }

  function appendMilestoneSummary(containerEl, milestone, quantities) {
    if (typeof milestone === 'string') {
      containerEl.textContent = milestone;
      return;
    }
    const milestoneText = document.createElement('span');
    milestoneText.textContent = milestone.text;
    containerEl.appendChild(milestoneText);
    const unit = milestone.selectedUnitHelp;
    if (!unit?.scaleFactors) return;
    const details = document.createElement('details');
    details.classList.add('selected-unit-help');
    const summary = document.createElement('summary');
    summary.textContent = strings.decide.selectedUnitHelpSummary(unit.targetDenominator);
    details.appendChild(summary);
    const explanation = document.createElement('p');
    const unitName = strings.decide.selectedUnitName(unit.targetDenominator);
    explanation.textContent = strings.decide.selectedUnitHelp(
      unit.targetDenominator,
      unitName,
      unit.scaleFactors.left,
      quantities.left.unit.denominator,
      unit.scaleFactors.right,
      quantities.right.unit.denominator,
    );
    details.appendChild(explanation);
    containerEl.appendChild(details);
  }

  function renderActiveBeat(scene) {
    const task = scene.meaning.currentTask;
    const beat = task.beat;
    const isReplaying = Boolean(scene.presentation?.isReplaying);
    const recovery = scene.meaning.status.recovery;
    const activeTaskHelp = beat === 'transform'
      && scene.meaning.taskHelp?.kind === 'equivalent-fraction'
      ? scene.meaning.taskHelp
      : null;
    const showingMultiplierStep = Boolean(activeTaskHelp
      && isTaskHelpOpen()
      && activeTaskHelp.status !== 'accepted');

    // Condition B & Repair 07 Item 2: Scope re-render so active control subtree is not rebuilt on replay
    const token = JSON.stringify({
      beat,
      schedulePosition: task.schedulePosition,
      scheduleEntryId: task.scheduleEntryId,
      target: task.target,
      targetDenominator: task.targetDenominator,
      promptId: task.promptId,
      connectionForm: task.connectionForm,
      resolved: scene.meaning.status.episode === 'resolved',
      recoveryKind: recovery?.classification?.kind,
      recoveryTarget: recovery?.classification?.targetDenominator || recovery?.classification?.proposed,
      taskHelp: beat === 'transform' ? scene.meaning.taskHelp : null,
      taskHelpOpen: Boolean(isTaskHelpOpen()),
      inspectChangeOpen: Boolean(isInspectChangeOpen()),
      candidate: beat === 'transform' ? task.candidate : null,
      helpLevel: beat === 'decide' ? null : scene.meaning.supportConsequence?.lastHelp?.level,
      helpBeat: beat === 'decide' ? null : scene.meaning.supportConsequence?.lastHelp?.beat,
      support: scene.meaning.support,
      premiseComparison: scene.meaning.supportConsequence?.premiseComparison,
      candidateDenominators: scene.meaning.unitRelationship?.candidateDenominators,
      isInspection: beat === 'reflect' && isReplaying && Boolean(scene.meaning.transition),
      premiseCaseId: scene.meaning.premiseCase?.id,
      takeawayRemoval: scene.meaning.takeaway?.removalStatus,
      takeawayHelpOpen: Boolean(scene.meaning.takeaway && isTaskHelpOpen()),
      operationResponseContext: beat === 'operate' ? [
        Boolean(scene.meaning.takeaway),
        scene.meaning.unitRelationship.commonUnit?.kind,
        scene.meaning.quantities.left.currentForm.denominator,
      ] : null,
    });

    if (activeBeatRenderToken === token) {
      return;
    }
    activeOperateResponse?.invalidate();
    activeOperateResponse = null;
    activeBeatRenderToken = token;

    const isInspection = beat === 'reflect' && isReplaying && Boolean(scene.meaning.transition);

    activeBeatEl.replaceChildren();

    // Prompt Header
    const promptHeader = document.createElement('div');
    promptHeader.classList.add('active-beat-header');

    const promptText = document.createElement('h3');
    promptText.classList.add('active-beat-prompt');

    // Controls Container
    const controlsContainer = document.createElement('div');
    controlsContainer.classList.add('active-beat-controls');

    if (scene.meaning.status.episode === 'resolved') {
      promptHeader.classList.add('house-success');
      let completeMessage = strings.resolve.complete || 'You finished this problem.';
      if (task.connectionForm === 'premise' && scene.meaning.premiseCase) {
        completeMessage = scene.meaning.premiseCase.expectedResponse === 'yes'
          ? (strings.reflect.premiseExpectedYes || completeMessage)
          : (strings.reflect.premiseExpectedNo || completeMessage);
      }
      promptText.textContent = completeMessage;
      promptHeader.appendChild(promptText);
      activeBeatEl.appendChild(promptHeader);

      const progression = getProgression ? getProgression() : null;
      if (progression && progression.actionKind !== 'none') {
        if (progression.notice) {
          const noticeEl = document.createElement('p');
          noticeEl.className = 'progression-notice';
          noticeEl.textContent = progression.notice;
          controlsContainer.appendChild(noticeEl);
        }
        const actionBtn = createButton({
          label: progression.label,
          className: 'control-action-btn',
          onClick: () => progression.onAction?.(),
        });
        controlsContainer.appendChild(actionBtn);
        activeBeatEl.appendChild(controlsContainer);
      }
      return;
    }

    // Local recovery feedback
    let decideRecoveryEl = null;
    if (recovery && recovery.beat === beat && !showingMultiplierStep) {
      const recoveryEl = document.createElement('div');
      recoveryEl.classList.add('active-beat-feedback', 'recovery-feedback');
      recoveryEl.setAttribute('role', 'alert');

      if (recovery.classification.kind === 'invalid-common-denominator') {
        const denom = recovery.classification.targetDenominator
          || recovery.classification.proposed
          || 'This number';
        const reasons = recovery.classification.reasons || [];
        const failedSide = reasons.includes('not-divisible-by-left-denominator')
          ? 'left'
          : reasons.includes('not-divisible-by-right-denominator') ? 'right' : null;
        if (failedSide && reasons.length === 1) {
          const multipleSide = failedSide === 'left' ? 'right' : 'left';
          recoveryEl.textContent = strings.decide.invalidOneSidedDenominator(
            denom,
            scene.meaning.unitRelationship.sourceDenominators[multipleSide],
            scene.meaning.unitRelationship.sourceDenominators[failedSide],
          );
        } else {
          recoveryEl.textContent = strings.decide.invalidDenominator(denom);
        }
      } else if (recovery.classification.kind === 'valid-but-unavailable-task-path') {
        recoveryEl.classList.add('house-attention');
        recoveryEl.textContent = strings.decide.validButUnavailable(
          recovery.classification.targetDenominator,
        );
      } else if (recovery.classification.kind === 'denominator-changed-without-numerator') {
        recoveryEl.textContent = strings.transform.errorScaleFactor;
      } else if (recovery.classification.kind === 'incorrect-equivalent-numerator') {
        recoveryEl.textContent = strings.transform.errorNumerator;
      } else if (recovery.classification.kind === 'side-choice-needs-retry') {
        recoveryEl.textContent = strings.nestedAddition.wrongSide(task.targetDenominator ?? '8');
      } else if (recovery.classification.kind === 'incorrect-numerator-arithmetic') {
        recoveryEl.textContent = strings.operate.errorArithmetic;
      } else if (recovery.classification.kind === 'incorrect-notice') {
        const leftDen = scene.meaning.quantities.left.unit.denominator;
        const rightDen = scene.meaning.quantities.right.unit.denominator;
        recoveryEl.textContent = recovery.classification.expectedMatches
          ? strings.notice.feedbackDifferentWhenSame(leftDen)
          : typeof strings.notice.feedbackSame === 'function'
            ? strings.notice.feedbackSame(leftDen, rightDen)
            : strings.notice.feedbackSame;
      } else if (recovery.classification.kind === 'incorrect-reflection') {
        if (task.connectionForm === 'premise') {
          const isYes = recovery.classification.response === 'yes';
          recoveryEl.textContent = isYes
            ? strings.reflect.premiseFalseYesNotice
            : (strings.reflect.premiseFalseNoNotice || strings.status.stepIncorrect);
        } else {
          recoveryEl.textContent = strings.reflect.matchingDistractorLinear
            || strings.reflect.matchingDistractor;
        }
      } else if (recovery.classification.kind === 'incorrect-subtraction-result') {
        recoveryEl.textContent = strings.subtraction.errorRecovery;
      } else if (recovery.classification.kind === 'invalid-reflection-choice') {
        recoveryEl.textContent = strings.reflect.invalidChoiceLinear
          || strings.reflect.invalidChoice
          || strings.status.stepIncorrect;
      } else {
        recoveryEl.textContent = strings.status.stepIncorrect;
      }
      if (beat === 'decide') decideRecoveryEl = recoveryEl;
      else activeBeatEl.appendChild(recoveryEl);
    }

    switch (beat) {
      case 'encounter': {
        if (scene.meaning.takeaway) {
          promptText.textContent = strings.subtraction.howMuchLeft;
          const takeAwayBtn = createButton({
            label: strings.subtraction.takeAwayButton,
            className: 'control-action-btn',
            onClick: () => dispatchAction({ type: 'mark-subtrahend-amount' }),
          });
          controlsContainer.appendChild(takeAwayBtn);
          break;
        }
        promptText.textContent = strings.encounter.prompt;
        if (task.patternId && !['full-addition.identify-side-construct', 'unlike-subtraction.identify-side-construct', 'full-subtraction.identify-side-construct'].includes(task.patternId)) {
          const targetContext = document.createElement('p');
          targetContext.classList.add('active-beat-prompt-context');
          targetContext.textContent = strings.encounter.compactTarget(task.targetDenominator);
          controlsContainer.appendChild(targetContext);
        }
        const continueBtn = createButton({
          label: strings.controls.next,
          onClick: () => dispatchAction({ type: 'acknowledge-encounter' }),
        });
        controlsContainer.appendChild(continueBtn);
        break;
      }

      case 'notice': {
        promptText.textContent = strings.notice.prompt;
        const choiceGroup = createChoiceGroup({
          legend: strings.notice.prompt,
          options: [
            { label: strings.notice.options.same, value: 'same' },
            { label: strings.notice.options.different, value: 'different' },
          ],
          onSelect: (val) => {
            dispatchAction({
              type: 'submit-notice',
              matchesUnits: val === 'same',
            });
          },
        });
        controlsContainer.appendChild(choiceGroup);
        break;
      }

      case 'decide': {
        if (task.inputKind === 'side-choice') {
          const options = ['left', 'right'].map((side) => {
            const quantity = scene.meaning.quantities[side];
            return { side, form: quantity.sourceForm, value: side };
          });
          const choiceGroup = createChoiceGroup({
            legend: strings.nestedAddition.sideChoicePrompt,
            options,
            onSelect: (side) => dispatchAction({ type: 'select-renaming-side', side }),
            renderOption: (option, onClick) => {
              const button = createButton({ label: option.side === 'left' ? strings.nestedAddition.firstFraction : strings.nestedAddition.secondFraction, ariaLabel: `${option.side === 'left' ? strings.nestedAddition.firstFraction : strings.nestedAddition.secondFraction}, ${option.form.numerator} over ${option.form.denominator}`, className: 'nested-side-choice', onClick });
              button.classList.add('control-choice-btn');
              button.appendChild(createSymbolicFraction(option.form.numerator, option.form.denominator, { ariaHidden: true, variant: 'compact' }));
              return button;
            },
          });
          const legend = choiceGroup.querySelector('.control-legend');
          legend.classList.remove('sr-only');
          legend.classList.add('active-beat-prompt');
          controlsContainer.appendChild(choiceGroup);
          break;
        }
        const candidates = scene.meaning.unitRelationship.candidateDenominators;

        if (Array.isArray(candidates) && candidates.length >= 2) {
          const choiceGroup = createChoiceGroup({
            legend: strings.decide.prompt,
            options: candidates.map((den) => ({
              label: den,
              value: den,
              ariaLabel: strings.decide.optionAriaLabel(den),
            })),
            onSelect: (den) => {
              dispatchAction({
                type: 'propose-common-denominator',
                proposed: {
                  kind: 'fraction',
                  numerator: String(den),
                  denominator: '1',
                },
              });
            },
          });
          const questionLegend = choiceGroup.querySelector('.control-legend');
          questionLegend.classList.remove('sr-only');
          questionLegend.classList.add('active-beat-prompt');
          controlsContainer.appendChild(choiceGroup);
        } else {
          const numInput = createNumericInput({
            id: 'linear-decide-common-denominator-input',
            label: strings.decide.prompt,
            min: 1,
            max: 99,
            strings,
            onSubmit: (val) => {
              dispatchAction({
                type: 'propose-common-denominator',
                proposed: {
                  kind: 'fraction',
                  numerator: String(val),
                  denominator: '1',
                },
              });
            },
          });
          numInput.element.querySelector('.control-label').classList.add('active-beat-prompt');
          controlsContainer.appendChild(numInput.element);
        }
        break;
      }

      case 'transform': {
        const side = task.target;
        if (side !== 'left' && side !== 'right') {
          throw new RenderContractError(
            'MISSING_TASK_TARGET',
            'transform beat requires a valid target side ("left" or "right")',
          );
        }
        const commonUnit = scene.meaning.unitRelationship.commonUnit;
        if (!commonUnit || !commonUnit.targetDenominator) {
          throw new RenderContractError(
            'MISSING_ESTABLISHED_UNIT',
            'transform beat requires established commonUnit.targetDenominator in scene',
          );
        }
        const targetDen = commonUnit.targetDenominator;
        const sourceForm = scene.meaning.quantities[side].sourceForm;
        const inspect = task.inputKind === 'inspect-candidate';
        if (inspect) {
          const candidate = task.candidate;
          if (!candidate) throw new RenderContractError('MISSING_INSPECT_CANDIDATE', 'inspect transform requires the current authored proposal');
          const directRepair = isPlan86ReviewInspect(scene);
          promptText.textContent = directRepair ? strings.transform.plan86InspectPrompt(side) : strings.transform.inspectPrompt(side);
          controlsContainer.appendChild(createSymbolicFraction(
            candidate.numerator, candidate.denominator, { ariaPrefix: 'New fraction', variant: 'compact' },
          ));
          const keep = createButton({
            label: 'Keep',
            ariaLabel: `Keep new fraction ${candidate.numerator} over ${candidate.denominator}`,
            className: 'control-choice-btn',
            onClick: () => dispatchAction({ type: 'keep-inspected-form' }),
          });
          controlsContainer.appendChild(keep);
          if (directRepair || isInspectChangeOpen()) {
          const changeInput = createNumericInput({
            id: `linear-transform-num-input-${side}`,
            label: strings.transform.changeTopPrompt,
            min: 0,
            max: Number(targetDen),
            initialValue: candidate.numerator,
            buttonLabel: directRepair ? strings.controls.check : strings.transform.changeTopButton,
            strings,
            onSubmit: (val) => dispatchAction({ type: 'repair-inspected-form', numerator: String(val) }),
          });
          if (directRepair) showPlan86FixedDenominator(changeInput, targetDen, strings.transform.plan86RepairLabel(targetDen));
          controlsContainer.appendChild(changeInput.element);
          } else {
            const changeButton = createButton({
              label: strings.transform.changeTopButton,
              className: 'inspect-change-button',
              onClick: onInspectChangeOpen,
            });
            changeButton.classList.add('control-choice-btn');
            controlsContainer.appendChild(changeButton);
          }
          if (scene.meaning.taskHelp?.kind === 'inspect-comparison-invariant' && isTaskHelpOpen()) {
            const help = document.createElement('p');
            help.id = 'linear-transform-task-help';
            help.classList.add('active-beat-help');
            help.textContent = strings.transform.inspectHelp;
            controlsContainer.appendChild(help);
          }
          break;
        }

        const taskHelp = activeTaskHelp;
        const helpOpen = Boolean(isTaskHelpOpen());
        if (taskHelp && helpOpen && taskHelp.status !== 'accepted') {
          const emptyNotice = document.createElement('p');
          emptyNotice.classList.add('active-beat-feedback', 'recovery-feedback', 'house-attention');
          emptyNotice.setAttribute('role', 'alert');
          const multiplierInput = createNumericInput({
            id: `linear-transform-help-multiplier-${side}`,
            label: strings.transform.helpMultiplierInstruction(sourceForm.denominator, targetDen),
            supportingText: strings.transform.helpMultiplierPrompt(sourceForm.denominator, targetDen),
            supportingTextId: 'linear-transform-task-help-equation',
            min: 0,
            max: Number(targetDen),
            strings,
            onSubmit: (val) => {
              if (!/^-?\d+$/.test(String(val))) {
                emptyNotice.textContent = strings.transform.helpMultiplierRequired;
                if (!emptyNotice.isConnected) controlsContainer.appendChild(emptyNotice);
                return;
              }
              dispatchAction({
                type: 'submit-transform-help-multiplier',
                proposed: { kind: 'fraction', numerator: String(val), denominator: '1' },
              });
            },
            onEmptySubmit: () => {
              emptyNotice.textContent = strings.transform.helpMultiplierRequired;
              if (!emptyNotice.isConnected) controlsContainer.appendChild(emptyNotice);
            },
          });
          multiplierInput.element.id = 'linear-transform-task-help';
          multiplierInput.element.querySelector('.control-label').classList.add('active-beat-prompt');
          multiplierInput.element.querySelector('input').addEventListener('input', () => {
            if (emptyNotice.isConnected) emptyNotice.remove();
          });
          controlsContainer.appendChild(multiplierInput.element);
          if (taskHelp.status === 'incorrect') {
            const error = document.createElement('p');
            error.classList.add('active-beat-feedback', 'recovery-feedback');
            error.setAttribute('role', 'alert');
            error.textContent = strings.transform.helpMultiplierError;
            controlsContainer.appendChild(error);
          }
        } else {
          if (taskHelp?.status === 'accepted' && helpOpen) {
            const cue = document.createElement('p');
            cue.id = 'linear-transform-task-help';
            cue.classList.add('active-beat-help');
            cue.textContent = strings.transform.helpMultiplierAccepted(taskHelp.acceptedMultiplier);
            controlsContainer.appendChild(cue);
          }
          const numInput = createNumericInput({
            id: `linear-transform-num-input-${side}`,
            label: strings.transform.equivalentNumeratorPrompt(sourceForm, targetDen),
            min: 1,
            max: Number(targetDen),
            strings,
            onSubmit: (val) => dispatchAction({
              type: 'submit-equivalent-form',
              proposed: { kind: 'fraction', numerator: val, denominator: targetDen },
            }),
          });
          numInput.element.querySelector('.control-label').classList.add('active-beat-prompt');
          controlsContainer.appendChild(numInput.element);
        }
        break;
      }

      case 'operate': {
        activeOperateResponse = createOperateResponse({
          scene,
          strings,
          inputPrefix: 'linear-operate',
          taskHelpId: 'linear-subtraction-task-help',
          taskHelpText: strings.subtraction.linearHelp,
          helpOpen: isTaskHelpOpen(),
          activeBeatRoot: activeBeatEl,
          controlsRoot: controlsContainer,
          dispatchAction,
        });
        promptText.textContent = scene.meaning.takeaway
          ? strings.subtraction.howMuchLeft
          : strings.operate.prompt;
        activeOperateResponse.elements.forEach((element) => controlsContainer.appendChild(element));
        break;
      }

      case 'resolve': {
        promptHeader.classList.add('house-success');
        const progression = getProgression ? getProgression() : null;
        if (scene.meaning.takeaway) {
          const accepted = scene.meaning.takeaway.acceptedResponseForm
            || scene.meaning.operation?.acceptedResponseForm
            || scene.meaning.operation?.rawResult;
          const taskContext = scene.derivation?.sourceContext?.instructional?.taskContext;
          const exactTakeaway = accepted.denominator === scene.meaning.quantities.left.currentForm.denominator;
          promptText.textContent = (isHouseMigration() && exactTakeaway) || taskContext?.definitionId === 'phase-3-reusable-subtraction-recipes'
            ? strings.resolve.crossingAcceptedCue
            : typeof strings.subtraction.thatAmountLeft === 'function'
            ? strings.subtraction.thatAmountLeft(accepted.numerator, accepted.denominator)
            : `${accepted.numerator}/${accepted.denominator} is left.`;
          if (progression && progression.actionKind !== 'none') {
            if (progression.notice) {
              const noticeEl = document.createElement('p');
              noticeEl.className = 'progression-notice';
              noticeEl.textContent = progression.notice;
              controlsContainer.appendChild(noticeEl);
            }
            controlsContainer.appendChild(createButton({
              label: progression.label,
              className: 'control-action-btn',
              onClick: () => progression.onAction?.(),
            }));
          } else {
            const finishBtn = createButton({
              label: strings.resolve.finishButton,
              className: 'control-action-btn',
              onClick: () => dispatchAction({ type: 'finish-compact-episode' }),
            });
            controlsContainer.appendChild(finishBtn);
          }
          break;
        }

        const raw = scene.meaning.operation.rawResult;
        const pref = scene.meaning.operation.simplifiedResult || raw;
        const compact = scene.meaning.currentTask.patternId != null;
        const nestedContext = scene.derivation?.sourceContext?.instructional?.taskContext;
        const nested = nestedContext?.definitionId === 'phase-3-nested-renaming-addition'
          && nestedContext.definitionRevision === '1';
        const plan20 = scene.meaning.currentTask.promptId?.startsWith('phase3.like-addition.');
        const definition = scene.derivation?.sourceContext?.instructional?.episodeDefinition;
        const plan113LikeAddition = definition?.id === 'phase-3-like-denominator-addition' && definition.revision === '2';

        if (compact && raw) {
          promptText.textContent = strings.resolve.compactReady(pref.numerator, pref.denominator);
        } else if (plan20 && pref && raw
          && (pref.numerator !== raw.numerator || pref.denominator !== raw.denominator)) {
          promptText.textContent = strings.resolve.likeAdditionEquivalentReady;
        } else if (pref && raw && (pref.numerator !== raw.numerator || pref.denominator !== raw.denominator)) {
          promptText.textContent = strings.resolve.unsimplifiedNotice(
            `${raw.numerator}/${raw.denominator}`,
            `${pref.numerator}/${pref.denominator}`,
          );
        } else if (pref && scene.meaning.operation.resultStack !== undefined) {
          promptText.textContent = strings.resolve.crossingAcceptedCue;
        } else if (plan20) {
          promptText.textContent = plan113LikeAddition ? strings.resolve.crossingAcceptedCue : strings.resolve.likeAdditionReady;
        } else if (pref) {
          promptText.textContent = strings.resolve.summary(pref.numerator, pref.denominator);
        }

        if (progression && progression.actionKind !== 'none') {
          if (progression.notice) {
            const noticeEl = document.createElement('p');
            noticeEl.className = 'progression-notice';
            noticeEl.textContent = progression.notice;
            controlsContainer.appendChild(noticeEl);
          }
          controlsContainer.appendChild(createButton({
            label: progression.label,
            className: plan113LikeAddition ? 'control-btn' : 'control-action-btn',
            onClick: () => progression.onAction?.(),
          }));
          break;
        }

        const nextBtn = createButton({
          label: compact || nested
            ? strings.resolve.finishButton
            : plan20
            ? strings.resolve.finishButton
            : scene.meaning.currentTask.promptId?.includes('reflect')
            ? (strings.resolve.continueReflectionButton || strings.resolve.continueButton)
            : strings.resolve.continueButton,
          onClick: () => {
            dispatchAction(compact
              ? { type: 'finish-compact-episode' }
              : nested
              ? { type: 'finish-nested-episode' }
              : { type: 'submit-resolution', proposed: raw });
          },
        });
        controlsContainer.appendChild(nextBtn);
        break;
      }

      case 'reflect': {
        if (scene.presentation?.isReplaying && scene.meaning.transition) {
          const transition = scene.meaning.transition;
          const side = transition.changed[0] || 'right';
          const pre = transition.pre[side];
          const post = transition.post[side];
          const preNum = Number(pre.numerator);
          const preDen = Number(pre.denominator);
          const postNum = Number(post.numerator);
          const postDen = Number(post.denominator);

          promptText.textContent = strings.app?.replayInspectionHeading || 'Looking back at the last change:';

          const card = document.createElement('div');
          card.classList.add('linear-replay-inspection-card');
          card.setAttribute('role', 'region');
          card.setAttribute('aria-label', promptText.textContent);

          const note = document.createElement('p');
          note.classList.add('linear-replay-inspection-note');
          const choreography = scene.presentation.choreography || 'in-place';
          if (choreography === 'juxtaposed' && typeof strings.transition?.linearJuxtaposed === 'function') {
            note.textContent = strings.transition.linearJuxtaposed(side, preNum, preDen, postNum, postDen);
          } else if (choreography === 'sequential' && typeof strings.transition?.linearSequential === 'function') {
            note.textContent = strings.transition.linearSequential(side, preNum, preDen, postNum, postDen);
          } else {
            note.textContent = typeof strings.summaryLines?.transformDone === 'function'
              ? strings.summaryLines.transformDone(side, `${preNum}/${preDen}`, `${postNum}/${postDen}`)
              : `${side === 'left' ? 'First' : 'Second'} fraction: ${preNum}/${preDen} = ${postNum}/${postDen}`;
          }
          card.appendChild(note);

          const doneButton = createButton({
            label: strings.app?.doneLooking || 'Done looking',
            className: 'app-done-looking-button',
            onClick: () => {
              dispatchAction({ type: 'dismiss-replay' });
              // Dispatch synchronously remounts the current reflection choices.
              // Resolve the target after that remount, rather than restoring the
              // Replay button that a real mouse click has just focused.
              if (!rootEl?.isConnected || !isElementVisible(rootEl)) return;
              const currentControls = rootEl.querySelector('.active-beat-controls');
              if (!currentControls?.isConnected || !rootEl.contains(currentControls)) return;
              const firstChoice = currentControls.querySelector('.matching-choice-btn, .control-choice-btn');
              if (!firstChoice?.isConnected || !currentControls.contains(firstChoice) || !isElementVisible(firstChoice)) return;
              firstChoice.classList.add('inspection-focus-return-target');
              if (typeof firstChoice.focus === 'function') firstChoice.focus();
            },
          });
          card.appendChild(doneButton);
          controlsContainer.appendChild(card);

          setTimeout(() => {
            if (isElementVisible(rootEl) && typeof doneButton.focus === 'function') {
              doneButton.focus();
            }
          }, 0);
        } else {
          // DECISION-026 & Condition 6: Check-the-premise form and visual matching form
          const isPremise = scene.meaning.currentTask.connectionForm === 'premise';

          if (isPremise) {
            promptText.textContent = strings.reflect.premisePromptLinear || strings.reflect.premisePrompt;
            const options = [
              {
                label: strings.reflect.premiseOptions.yes,
                value: 'yes',
                ariaLabel: strings.reflect.premiseOptions.yes,
              },
              {
                label: strings.reflect.premiseOptions.no,
                value: 'no',
                ariaLabel: strings.reflect.premiseOptions.no,
              },
            ];

            const choiceGroup = createChoiceGroup({
              legend: promptText.textContent,
              options,
              onSelect: (val) => {
                dispatchAction({
                  type: 'submit-reflection',
                  response: val,
                });
              },
            });
            const questionLegend = choiceGroup.querySelector('.control-legend');
            questionLegend.classList.remove('sr-only');
            questionLegend.classList.add('active-beat-prompt');
            controlsContainer.appendChild(choiceGroup);
          } else {
            const left = scene.meaning.quantities.left;
            const targetForm = left.sourceForm;
            const semanticQuestion = typeof strings.reflect.matchingPromptLinearAccessible === 'function'
              ? strings.reflect.matchingPromptLinearAccessible(
                targetForm.numerator,
                targetForm.denominator,
              )
              : strings.reflect.matchingPromptLinear(
                `${targetForm.numerator} over ${targetForm.denominator}`,
              );
            const questionLead = strings.reflect.matchingPromptLinearLead
              || 'Choose the fraction that shows the same amount as';
            promptText.setAttribute('aria-hidden', 'true');
            const leadText = document.createElement('span');
            leadText.textContent = `${questionLead} `;
            promptText.appendChild(leadText);
            promptText.appendChild(createSymbolicFraction(
              targetForm.numerator,
              targetForm.denominator,
              { ariaHidden: true, variant: 'compact' },
            ));
            const punctuation = document.createElement('span');
            punctuation.textContent = '.';
            promptText.appendChild(punctuation);

            const choices = scene.meaning.reflectionChoices;
            if (!Array.isArray(choices) || choices.length < 3) {
              throw new RenderContractError(
                'MISSING_REFLECTION_CHOICES',
                'linear matching requires at least three content-supplied choices',
              );
            }
            const options = choices.map((choice) => ({
              choice,
              value: choice.id,
              ariaLabel: strings.reflect.matchingOptionLabelLinear(
                choice.form.numerator,
                choice.form.denominator,
              ),
            }));

            const choiceGroup = createChoiceGroup({
              legend: semanticQuestion,
              options,
              renderOption: (option, onClick) => {
                const button = createButton({
                  label: '',
                  ariaLabel: option.ariaLabel,
                  className: 'control-choice-btn',
                  onClick,
                });
                button.classList.add('linear-matching-choice-btn');
                button.appendChild(createSymbolicFraction(
                  option.choice.form.numerator,
                  option.choice.form.denominator,
                  { ariaHidden: true, variant: 'compact' },
                ));
                return button;
              },
              onSelect: (val) => {
                dispatchAction({
                  type: 'submit-reflection',
                  response: val,
                });
              },
            });
            controlsContainer.appendChild(choiceGroup);
          }
        }
        break;
      }

      default: {
        promptText.textContent = '';
        break;
      }
    }

    const lastHelp = scene.meaning.supportConsequence?.lastHelp;
    const helpMessage = lastHelp && lastHelp.beat === beat && beat !== 'decide'
      ? strings.app?.helpLevels?.[lastHelp.level]
      : null;
    const isLinearPremiseReflection = beat === 'reflect' && task.connectionForm === 'premise';
    if (beat !== 'decide' && (beat !== 'transform' || task.inputKind === 'inspect-candidate') && !isLinearPremiseReflection) {
      promptHeader.appendChild(promptText);
      activeBeatEl.appendChild(promptHeader);
    }
    if (helpMessage) {
      const helpEl = document.createElement('p');
      helpEl.classList.add('active-beat-help');
      helpEl.textContent = helpMessage;
      activeBeatEl.appendChild(helpEl);
    }
    activeBeatEl.appendChild(controlsContainer);
    if (decideRecoveryEl) activeBeatEl.appendChild(decideRecoveryEl);

    if (recovery?.classification?.kind === 'valid-but-unavailable-task-path' && beat === 'decide') {
      let ancestor = activeBeatEl;
      let visible = true;
      while (ancestor) {
        if (ancestor.hasAttribute?.('hidden')) visible = false;
        ancestor = ancestor.parentNode;
      }
      const responseInput = controlsContainer.querySelector('input.control-numeric-input');
      if (visible && responseInput && typeof responseInput.focus === 'function') responseInput.focus();
    }
  }

  function update(scene) {
    assertValidScene(scene);
    renderContext(scene);
    renderCompletedBeats(scene);
    renderActiveBeat(scene);
  }

  return {
    mount(scene) {
      initLayout();
      update(scene);
      return this;
    },
    update(scene) {
      update(scene);
      return this;
    },
    destroy() {
      activeOperateResponse?.invalidate();
      activeOperateResponse = null;
      if (rootEl && rootEl.parentNode) {
        rootEl.parentNode.removeChild(rootEl);
      }
      rootEl = null;
      activeBeatRenderToken = null;
    },
    getElement() {
      return rootEl;
    },
    getResponseRegion(beat) {
      return beat === 'operate' ? activeOperateResponse?.handle ?? null : null;
    },
  };
}
