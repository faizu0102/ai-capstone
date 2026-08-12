# AI Coding Workflow Comparison

## Feature

A Settings Form on the Node.js/Express application with Full Name, Email Address, and a Save Changes button. Validation: name required, at least 2 characters; email required, valid format. Invalid input blocks submission with field-level errors. Valid input shows a success message. All inputs have visible labels and `aria-describedby` associations.

## Round 1 — Vague Prompt

**Prompt:** "Add a settings form to the project with validation and make it work."

Produced `src/app.js`, `src/server.js`, and `public/settings.html`. The form rendered and the POST handler returned JSON.

**Actual mistakes found:**

1. **Missing minimum-length rule.** Submitting name "A" and a bad email returned only an email error — name "A" passed validation. The spec requires at least 2 characters; the vague prompt never stated this.

2. **No accessibility associations.** Error elements lacked `aria-describedby`, `role="alert"`, and `aria-invalid`. Screen readers would not announce validation messages.

3. **Zero tests.** Running `npm test` returned "No tests found", exit code 1.

## Round 2 — Precise Prompt

**Exploration:** Node.js v24, no `package.json` on master, Express/Jest stack confirmed from README and CLAUDE.md.

**Plan:** Install `express`, `jest`, and `supertest`. Extract a `validateSettings()` function for unit testability. Build accessible HTML with `aria-describedby`, `role="alert"`, and `aria-invalid`. Write tests for all 3 specified cases plus edge cases before committing.

**Implementation:** `src/app.js` exports `app` and `validateSettings` separately. Validation trims whitespace before checking length, catching whitespace-only input. HTML includes `aria-describedby` on inputs, `role="alert"` on error spans, and `role="status"` on the success banner.

**Tests:** 7 unit tests on `validateSettings()`, 6 integration tests via supertest on `POST /settings`, 1 on `GET /settings`. All 14 passed on first run, exit code 0. All 3 required cases confirmed via live HTTP.

## Specific Differences

- **Tests:** Round 1 had 0 tests (exit 1). Round 2 had 14 tests, all passing (exit 0). The file `tests/settings.test.js` was added with 151 lines.
- **Minimum-length validation:** Round 1 `src/app.js` has no length check. Round 2 adds the `trimmedName.length < 2` condition. The diff shows 27 new lines in the validation block.
- **Files changed:** Round 1 changed 4 files. Round 2 changed 5 files, adding the test file.
- **Accessibility:** Round 1 HTML has no `aria-describedby`, `role="alert"`, or `aria-invalid`. Round 2 adds all three.

## Correctness

Round 2 was more correct. The spec named the 2-character minimum explicitly. The test "returns error when name is 1 character" would have failed without that rule, surfacing the bug before commit. Round 1 had no equivalent check.

## Accessibility

Round 1 omitted programmatic error associations. Round 2 links each input to its error span, marks fields with `aria-invalid`, announces errors via `role="alert"`, and success via `role="status"`.

## Edge Cases

Round 2 tested whitespace-only name, whitespace-only email, name exactly 2 characters (boundary), email missing a top-level domain, and missing body fields. Round 1 tested none of these.

## Review Effort

Round 1 required manual HTTP testing after delivery to find the missing validation rule and accessibility gaps. Round 2 caught correctness issues through automated tests before the first commit was made.

## AI Mistake Caught

In Round 1, submitting name "A" returned no name error. The vague prompt said "add validation" without specifying a minimum length, so the AI skipped that rule entirely.

## Lesson Learned

A vague prompt produces code that runs but omits unstated rules. A spec that names every validation constraint, lists accessibility requirements, and provides concrete test cases with expected outputs gives the AI verifiable targets. Tests written against those targets catch missing rules automatically. The difference is specification quality, not AI capability.
