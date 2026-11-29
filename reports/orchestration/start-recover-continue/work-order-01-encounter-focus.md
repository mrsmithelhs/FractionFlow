# Repair cycle 1 — Focus after the subtraction introduction

**What worked.** Direct Start, comparison retry, selection through Help, and Next all worked in the seeded browser baseline. A keyboard Tab after the problem introduction still reached the first choice.

**Observed issue.** On the unmodified learner build, using Enter on the subtraction introduction’s Next removed the focused button and left focus on `BODY`. At 1280×768 and 1366×768 with seed 0 this preceded the choice of which fraction needs renaming. At 1366×768 with seed 2 this preceded the keep/change decision. The question changed with no focused question or control. The replay witness is `seeded-recovery.cjs`; no screen-reader speech was recorded.

**Required outcome.** Put focus on the newly visible task question or its accessible group at this transition for Plan 40 subtraction episodes. Keep the next Tab in the task and preserve the deliberate choice between the two options. The flow, math, copy, replay and broader default membership stay as adopted. Reuse the existing focus contract and scope to the explicit encounter advance.

**Retest.** Use the same 1280×768 seed 0 and the 1366×768 seed 2 holdout in real Chromium. Verify exact focus after Enter and the first following Tab, then actual response acceptance. Check the linear view independently and a standalone Plan 40 case; comparison and fallback behavior must still pass. Capture the resulting question focus and report limits. No prior player or owner data is needed.
