# Installation

This project can be used in two ways:

1. Install the Codex skill.
2. Use the Markdown workflow in any AI coding assistant.

## Option 1: Install As A Codex Skill

Clone or download this repository.

Then copy the skill folder into your Codex skills directory:

```bash
mkdir -p ~/.codex/skills
cp -R skills/second-brain-learning ~/.codex/skills/
```

Start a new Codex chat and invoke the skill:

```text
Use $second-brain-learning for this source.
Preview first. Do not save until I approve.
```

Example:

```text
Use $second-brain-learning for this source.
Preview first. Do not save until I approve.

Source type: GitHub repo
Link: https://github.com/example/repo
Why I saved this: I want to understand how this AI workflow works
What I want to learn: architecture, use cases, and how to apply it
My current level: beginner/intermediate
Desired output: plain-English explanation, use cases, quiz, project idea
```

## Option 2: Use Without Installing A Skill

Use this prompt in Codex, Claude Code, Cursor, or another coding agent:

```text
Read README.md, USAGE.md, and learning-vault/templates/source-learning-note.md.
Use the Second Brain Learning System for this source.
Preview first. Do not save until I approve.
```

Then provide:

```text
Source type:
Link or pasted content:
Why I saved this:
What I want to learn:
My current level:
Desired output:
```

## What The Agent Should Produce

The agent should produce a learning preview with:

- Plain-English explanation
- Code or content breakdown
- Real-world user problems
- Practical use cases
- What I learned
- How I apply this in my workflow
- Project idea
- Applied quiz
- Confidence and uncertainty notes
- Human review decision

After the user approves saving, the agent can also create an interactive HTML lesson when explicitly approved. The default V1 lesson includes applied scenarios, explanatory feedback, reflection, a confidence check, a final transfer quiz, and locally saved progress.

## Important Usage Rules

- Preview first.
- Do not save automatically.
- Do not create an HTML lesson automatically.
- Do not turn every note into a skill.
- Use `Source-backed`, `Inference`, and `Uncertain` labels.
- For YouTube transcripts, summarize and transform. Do not paste full copyrighted transcripts.

## Optional V1 Interactive Lesson

After approving a note, use:

```text
Turn this approved learning note into an interactive HTML lesson.
Use the Second Brain Learning System's V1 standard.
Keep Markdown as the source of truth.
```

The standard output location is:

```text
learning-vault/interactive-lessons/<lesson-slug>/
```

The repository includes a completed V1 example under:

```text
v1/anthropic-product-judgment/
```

## Updating The Skill

If you edit `skills/second-brain-learning/SKILL.md`, reinstall by copying the folder again:

```bash
cp -R skills/second-brain-learning ~/.codex/skills/
```

Then start a new Codex chat so the updated skill can be picked up.
