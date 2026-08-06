# How To Use This In Codex And Other Coding Agents

This project can be used in two ways:

1. As a **plain Markdown workflow** that works with any capable AI coding assistant.
2. As an optional **Codex skill** that Codex users can install or copy into their skills folder.

## Quick Start In Any Agent

Paste this prompt into a new chat:

```text
Use the Second Brain Learning System from this repository.
Turn the source into a learning preview.
Do not save anything until I approve.

Source type:
Link or pasted content:
Why I saved this:
What I want to learn:
My current level:
Desired output:
```

Example:

```text
Use the Second Brain Learning System from this repository.
Turn the source into a learning preview.
Do not save anything until I approve.

Source type: YouTube
Link: https://www.youtube.com/watch?v=example
Why I saved this: I want to understand evals for AI products
What I want to learn: practical use cases and how to apply this in my workflow
My current level: beginner/intermediate technical PM
Desired output: plain-English explanation, use cases, quiz, project idea
```

## Use In Codex

In Codex, you can use the repository directly:

```text
Read README.md and learning-vault/README.md.
Use the Second Brain Learning System for this source.
Preview first. Do not save until I approve.
```

You can also install the skill version.

Copy this folder:

```text
skills/second-brain-learning/
```

Into your Codex skills directory:

```text
~/.codex/skills/second-brain-learning/
```

Then start a new Codex chat and say:

```text
Use $second-brain-learning for this source.
Preview first. Do not save until I approve.
```

## Use In Claude Code Or Other Agents

This workflow is not Codex-only.

For other agents, use the Markdown instructions and templates:

```text
Read README.md, learning-vault/README.md, and learning-vault/templates/source-learning-note.md.
Apply this workflow to my source.
Preview first. Do not save until I approve.
```

Other agents may not understand Codex `SKILL.md` files natively, but they can still follow the Markdown workflow.

## Create An Interactive HTML Lesson

HTML is an optional practice layer created only after the learning is approved. Save the Markdown note first, or approve the note and HTML lesson together.

Use:

```text
Use the Second Brain Learning System for this source.
Create the learning preview first.
After I approve the note, ask whether I want an interactive HTML lesson.
Do not create files until I approve the relevant gate.
```

After saving, you can say:

```text
Turn this approved learning note into an interactive HTML lesson.
Use a calm, premium, light-mode, desktop-first design.
Include applied decisions, explanatory feedback, reflection, a confidence check, and a final transfer quiz.
Keep it dependency-free and save progress locally.
```

Optional HTML design input:

```text
Design inspiration:
Visual mood:
Colour preference:
Desktop or responsive:
Light or dark mode:
Desired interactions:
Public portfolio or private learning:
```

If the user gives no design direction, default to a calm, premium, light-mode, desktop-first case study.

The standard output location is:

```text
learning-vault/interactive-lessons/<lesson-slug>/
```

The HTML lesson should transform selected ideas into practice. It should not reproduce the complete note as decorated text.

See the completed V1 lesson at:

```text
v1/anthropic-product-judgment/
```

## Recommended Source Input

```text
Source type:
Link or pasted content:
Why I saved this:
What I want to learn:
My current level:
Desired output:
```

Optional:

```text
My target role:
Industry/context I care about:
Do I want this for work, portfolio, or deep learning?
Should the explanation be strict, beginner-friendly, or technical?
```

## Output The Agent Should Produce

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

## Human Gates

The workflow has three independent gates after the preview:

1. **Save gate**: decide whether the preview is worth saving as a Markdown note.
2. **Interactive lesson gate**: decide whether the saved learning deserves a designed HTML practice experience.
3. **Skill gate**: decide whether a saved note contains a repeatable workflow worth turning into a skill candidate.

Not every source should be saved.

Not every saved note should become an HTML lesson.

Not every saved note should become a skill.
