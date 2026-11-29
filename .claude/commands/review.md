---
description: Conduct a five-axis code review — correctness, readability, architecture, security, performance
disable-model-invocation: true
---

Invoke the agent-skills:code-review-and-quality skill.

Read `references/task-lifecycle.md` in the installed agent-skills source. Review the actual task diff against the selected file/tracker requirements, project policy and verification evidence across correctness, readability, architecture, security and performance. Load only relevant native or web specialists. Categorize findings as Critical, Required, Optional or Nit with file/line references and concrete fixes.

To satisfy the build gate, run this procedure in a fresh independent Reviewer context in default and auto modes. A fresh default agent with this role contract may substitute for an unavailable named persona. Main-session self-review does not satisfy independence; unavailable delegation leaves review pending. The command itself does not publish, waive tests or mark tracker work complete without evidence.
