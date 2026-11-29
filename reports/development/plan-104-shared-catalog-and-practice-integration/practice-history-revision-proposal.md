# Practice history presentation proposal

In the integrated review at `8b1d5d5`, the owner said entry and progression looked right and asked to move the verbose practice-history controls off the start page. The app currently mounts an expanded-history panel directly on that page alongside the separate comparison record. On a fresh browser profile, expanded remembering already starts off. The app enables it through an explicit action and reads saved consent for returning users.

Put **Practice history** inside the start-page gear menu. Within it, show the expanded recording state and one action that matches it. Keep the detailed record behind **View history** so the menu stays short.

| Control | Behavior |
|---|---|
| **Remember practice** | Shown when expanded remembering is off. Place the consent disclosure beside it before the learner acts. |
| **Stop remembering** | Shown when expanded remembering is on. Stops new recording and preserves earlier history for viewing. |
| **View history** | Opens the saved entries, including those kept after remembering was stopped. |
| **Clear practice records** | Confirms that both the expanded and comparison records on this browser will be cleared and each remembering choice will stay as it is. The next managed Start uses a fresh record. |
| **Comparison record** | A labeled disclosure in the same Settings area for the existing comparison summary and its separate remembering choice. Use the shared clear action. |

Draft consent copy: “Saves which problems you try, how you do, and when you use help. It uses these details to choose future practice. Anyone using this browser can see them.” Keep empty, busy, and unavailable messages specific to what the learner can do next. The existing Start button still opens practice directly. Keep the record feature on its current eligibility and opt-in rules.

The owner approved this flow in FF Owner Review on November 29, 2026, and directed orchestration to hold assignment until the next goal starts. This is a shared app-shell follow-up to the Plan 104 review. Keep storage, record schemas, history eligibility, and migration outside its scope. Preserve existing opted-in data and both choices. Independently verify a fresh profile, a populated opted-in profile, Stop then View, canceled and confirmed Clear, and a fresh managed Start after Clear in disposable profiles. Check keyboard focus and return, narrow and enlarged text, and a storage failure. Return a pinned local preview for owner review. Default exposure and production release remain separate owner decisions.
