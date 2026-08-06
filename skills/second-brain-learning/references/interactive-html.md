# Interactive HTML Lesson Standard

Read this reference only after the user approves an interactive HTML lesson.

## Product Role

Treat HTML as a practice and presentation layer generated from approved learning. Keep the Markdown note as the durable source of truth.

Transform the strongest ideas into decisions, scenarios, feedback, reflection, and transfer. Do not paste the full note into decorative cards.

## Default Experience

Unless the user provides another direction, create a calm, premium, light-mode, desktop-first case study with:

- editorial typography and generous whitespace
- warm neutral surfaces with one restrained accent colour
- clear learning progress and section navigation
- purposeful motion only
- no external fonts, APIs, trackers, or runtime dependencies

Use HTML, CSS, and JavaScript files that can run from a local static server. Use a framework only when the existing project requires one or the user asks for it.

## Required Lesson Structure

Include:

1. Title, source attribution, estimated time, and learning objectives
2. Concise explanation of the central mental model
3. Comparison, flow, diagram, or worked example when it improves understanding
4. At least three applied interactions
5. One written reflection or explain-back prompt
6. A final transfer quiz with answer reasoning
7. Confidence or self-assessment input
8. Completion summary and next practice action

Useful interaction patterns:

- choose a product decision
- diagnose a failure or transcript
- select examples for an evaluation set
- sequence a workflow
- reveal a hint or model answer
- apply the idea to another domain
- explain a viewpoint before seeing feedback

Avoid trivia-only quizzes and interactions that merely reveal text.

## Evidence And Attribution

- Distinguish source-backed claims from original teaching scenarios.
- Attribute the source visibly inside the lesson.
- Paraphrase copyrighted material; do not reproduce long passages.
- Preserve uncertainty from the learning note.
- Do not imply that original practice scenarios came from the source.

## Interaction Behaviour

- Give immediate, explanatory feedback rather than only correct/incorrect states.
- Allow retry where it supports learning.
- Save progress in `localStorage` when available, with a visible reset control.
- Keep the lesson functional when storage is unavailable.
- Do not require an AI API for V1.

## Accessibility And Quality

- Use semantic headings, fieldsets, labels, buttons, and status regions.
- Support keyboard navigation and visible focus.
- Maintain readable contrast and respect `prefers-reduced-motion`.
- Prevent horizontal overflow at the target desktop viewport.
- Keep source attribution and key feedback readable without interaction.

Before delivery:

1. Check JavaScript syntax.
2. Check unique IDs and local asset paths.
3. Exercise correct, incorrect, retry, reflection, scoring, reset, and reload paths.
4. Inspect the page at a desktop viewport.
5. Check browser errors and warnings.
6. Review the implementation as a learner and as a learning coach.

## Default Output

Create:

```text
learning-vault/interactive-lessons/<lesson-slug>/
  index.html
  styles.css
  script.js
  README.md
```

The lesson README should explain how to open or serve the page, what interactions are included, and which source was transformed.
