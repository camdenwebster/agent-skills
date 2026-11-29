---
description: Run TDD workflow — write failing tests, implement, verify. For bugs, use the Prove-It pattern.
disable-model-invocation: true
---

Invoke the agent-skills:test-driven-development skill.

Read `references/task-lifecycle.md` in the installed agent-skills source. Resolve the current requirements and project verification commands. For new behavior, write a failing test, implement and refactor; for bugs, reproduce failure before fixing (Prove-It). Run the checks required by the project and change; report actual commands, results, executed counts and artifacts, including failures, unexpected skips, zero or incomplete execution.

For browser work invoke agent-skills:browser-testing-with-devtools. For native Swift work use the selected native profile and project-owned isolated commands; retain XCTest/XCUIAutomation for UI/performance tests. Do not replace native evidence with browser checks or claim manual accessibility evidence from automation. A test coverage report alone is not a completed test run. `/qa` delegates to this procedure plus the project's acceptance checks.
