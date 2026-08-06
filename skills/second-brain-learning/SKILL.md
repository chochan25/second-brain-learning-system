---
name: second-brain-learning
description: Turn GitHub repos, YouTube videos, transcripts, LinkedIn posts, articles, screenshots, and raw notes into practical learning previews, Markdown notes, applied quizzes, interactive HTML lessons, project ideas, and skill candidates through explicit human gates. Use when the user asks to learn from a source, build a second-brain note, create a designed learning experience, practise an idea through interactive activities, or decide whether learning should become a reusable skill.
---

# Second Brain Learning

## Core Rule

Create a learning preview first. Do not save a note, create an interactive HTML lesson, create a skill candidate, or write a final `SKILL.md` unless the user explicitly approves that output.

Use this flow:

```text
source
-> learning preview
-> save gate
-> Markdown note
-> optional HTML lesson gate
-> optional skill candidate gate
-> optional final skill gate
```

Markdown is the durable source of truth. HTML is the optional practice and presentation layer.

## Source Handling

For GitHub repos or code:

- Explain what the repo/file does in plain English.
- Identify likely users and real problems.
- Break down key architecture or files without drowning the user in code.
- Convert technical ideas into practical product/workflow use cases.

For YouTube videos:

- Prefer transcript extraction when tools are available.
- If transcript extraction fails, use description/chapters only and mark the analysis as partial.
- Do not provide a full copyrighted transcript in the response. Use short excerpts only when necessary and focus on summary, transformation, and analysis.

For LinkedIn posts, articles, visuals, and raw notes:

- Extract the main claim or idea.
- Identify real-world user problems and practical applications.
- Mark visual or contextual uncertainty clearly.

## Learning Preview Format

Use this structure by default:

```markdown
## Plain-English Explanation

## Code / Content Breakdown

## Real-World User Problems

## Practical Use Cases

## What I Learned

## How I Apply This In My Workflow

## Portfolio Proof
### Project Idea

## Quiz

## Confidence And Uncertainty

## Human Review
```

## Confidence Labels

Label important claims as:

- `Source-backed`: directly supported by the source.
- `Inference`: reasonable interpretation, not directly stated.
- `Uncertain`: needs more source access, testing, or human review.

## Quiz Requirements

Make quizzes applied, not trivia.

Include questions that test:

- explain-back understanding
- real-world application
- transfer to another domain
- product/workflow thinking
- next practice step

## Save Gate

After the preview, ask:

```text
Do you want to save this as a Markdown learning note?
```

If yes, create a focused note using the local learning-vault template if present. If no, do not save.

## Interactive HTML Gate

After the user approves a note, ask:

```text
Do you want to turn this into an interactive HTML learning lesson?
```

The user may approve saving and HTML creation together. Do not build HTML from every note automatically.

If approved:

1. Read `references/interactive-html.md`.
2. Use the local interactive lesson brief template when present.
3. Ask for design inspiration only when it would materially change the result; otherwise use the default design direction.
4. Build a focused lesson from selected ideas rather than reproducing the entire source.
5. Verify content, interactions, accessibility, and desktop layout before delivery.

Default to a dependency-free HTML/CSS/JavaScript lesson saved under:

```text
learning-vault/interactive-lessons/<lesson-slug>/
```

Use another destination when the user requests it or the repository already has a stronger convention.

## Skill Gate

After saving, independently ask:

```text
Is this worth turning into a skill candidate?
```

Only create a skill candidate if the pattern is repeatable, useful, and specific enough to improve future work.

Do not create a final `SKILL.md` without separate explicit approval.

## Quality Bar

A useful output should help the user answer:

- What is this?
- Why does it matter?
- Who would use it?
- What real problem does it solve?
- How can I apply it?
- Can I practise the important decisions rather than only reread them?
- What project or public learning angle could come from it?
- Is it worth saving, turning into an interactive lesson, practising, or turning into a skill?
