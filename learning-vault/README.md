# Learning Vault

This vault stores selected learning notes for AI, technology, innovation, and product work.

It is not a dumping ground for every link. Codex should first create an analysis preview in chat, then ask whether the source is worth saving.

## Folder Structure

```text
learning-vault/
  inbox/
  saved-notes/
  interactive-lessons/
  skill-candidates/
  templates/
```

## Workflow

```text
input
-> preview in Codex chat
-> save decision
-> Markdown note
-> optional interactive HTML lesson
-> optional skill candidate
```

### 1. Give Codex A Source

Use this input shape:

```text
Source type:
Link or pasted content:
Why I saved this:
What I want to learn:
My current level:
Desired output:
```

Optional context:

```text
My target role:
Industry/context I care about:
Do I want this for work, portfolio, or deep learning?
Should Codex be strict, beginner-friendly, or technical?
```

### 2. Codex Creates A Preview

Codex should explain the source in chat first.

The preview should include:

- Plain-English explanation
- Code/content breakdown
- Real-world user problems
- Practical use cases
- What I learned
- Workflow application
- Portfolio proof: project idea
- Quiz
- Confidence and uncertainty

Codex should label claims as:

- `Source-backed`
- `Inference`
- `Uncertain`

### 3. Human Save Gate

Codex asks:

```text
Do you want to save this as a Markdown learning note?
```

If yes, save the note in:

```text
learning-vault/saved-notes/
```

If no, do not create a file.

### 4. Human Interactive Lesson Gate

After a note is saved, Codex asks:

```text
Do you want to turn this into an interactive HTML learning lesson?
```

If yes, create a lesson brief from:

```text
learning-vault/templates/interactive-lesson-brief.md
```

Then create the approved lesson under:

```text
learning-vault/interactive-lessons/<lesson-slug>/
```

The default V1 lesson is a calm, premium, light-mode, desktop-first HTML/CSS/JavaScript experience with applied decisions, feedback, reflection, confidence assessment, a final transfer quiz, and locally saved progress.

If no, keep the Markdown note without creating HTML.

### 5. Human Skill Gate

After a note is saved, Codex asks:

```text
Is this worth turning into a skill candidate?
```

If yes, create a review file in:

```text
learning-vault/skill-candidates/
```

Do not create a final `SKILL.md` without explicit approval.

The interactive lesson gate and skill gate are independent. A note can become either, both, or neither.

## Source-Type Defaults

### GitHub

Prioritize layman explanation, architecture, real users, product use cases, workflow application, and project idea.

### YouTube

Use pasted transcripts first. Focus on concepts, frameworks, examples, use cases, and applied quiz questions.

### LinkedIn

Use pasted post or article text. Avoid relying on blocked links. Extract claims, practical implications, and what to test.

### Visuals

Describe what is visible, infer the concept carefully, connect it to use cases, and mark uncertainty clearly.

### Raw Notes

Turn loose thoughts into structured learning, use cases, and next actions.

## Quality Standard

A saved note should help the user answer:

- What is this?
- Why does it matter?
- Who would use it?
- What problem does it solve?
- How can I apply it?
- What could I build or share from it?
- Is it worth practising through an interactive lesson?
- Is it worth turning into a skill?

If the note cannot answer these, it should probably not be saved.

## Interactive Lesson Quality Standard

An HTML lesson should make the learner act rather than merely reread formatted content.

Require:

- Visible source attribution
- Clear separation between source-backed ideas and original scenarios
- At least three applied interactions
- Explanatory feedback, not only correct/incorrect states
- Reflection or explain-back practice
- Final transfer quiz and confidence check
- Keyboard access, visible focus, and readable contrast
- Local operation without an API or build step by default
- Progress persistence that fails safely when browser storage is unavailable
