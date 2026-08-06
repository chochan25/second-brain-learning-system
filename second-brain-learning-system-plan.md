# Second Brain Learning System

## Summary

This is a Codex-first learning workflow for turning AI, technology, innovation, and product materials into practical understanding.

The purpose is not to save every link. The purpose is to help busy professionals process high-signal material, understand it in plain English, identify real-world use cases, apply it to their work, practise important decisions, and selectively turn strong patterns into reusable AI skills.

V1 uses Codex chat, Markdown files, and optional dependency-free interactive HTML lessons. There is no hosted web app, CLI, database, vector store, or automated publishing layer yet.

## Product Problem

AI moves too quickly for passive bookmarking to work. Users collect GitHub repos, YouTube videos, LinkedIn posts, articles, screenshots, and notes, but the material often stays unread or becomes shallow summaries.

The real need is not "summarize this." The real need is:

- Explain this clearly.
- Show why it matters.
- Translate it into real user problems and use cases.
- Help me apply it in my workflow.
- Help me practise the decisions, not only remember the ideas.
- Help me decide if it is worth saving, turning into an interactive lesson, or becoming a reusable skill.

## Target User

The primary user is a busy professional learning AI, product, innovation, and technical workflows while building career-relevant judgment.

The system should especially support technical AI PM and founding AI PM growth:

- Understanding code-heavy AI systems without pretending to be a full-time engineer.
- Translating technical implementation into product value.
- Creating project ideas from real learning.
- Building a durable personal learning vault without saving everything.

## V1 Workflow

```text
input
-> Codex analysis preview
-> save decision
-> saved Markdown note
-> optional interactive HTML lesson
-> optional skill candidate
-> optional final skill
```

### 1. Input

The user gives Codex one source:

- GitHub repo or code link
- GitHub file, issue, pull request, or README
- YouTube transcript
- LinkedIn post or article text
- Visual or screenshot
- Article text
- Raw personal notes

Minimum input:

```text
Source type:
Link or pasted content:
Why I saved this:
What I want to learn:
My current level:
Desired output:
```

Better input:

```text
My target role:
Industry/context I care about:
Do I want this for work, portfolio, or deep learning?
Should Codex be strict, beginner-friendly, or technical?
```

### 2. Codex Analysis Preview

Codex first responds in chat. It should not save anything yet.

The preview should include:

- Plain-English explanation
- Code/content breakdown
- Real-world user problems
- Practical use cases
- What the user can learn
- Workflow application
- Portfolio proof: project idea
- Applied quiz
- Confidence and uncertainty notes

Codex should label important claims:

- `Source-backed`: directly supported by the source.
- `Inference`: reasonable interpretation, but not stated directly.
- `Uncertain`: needs checking, fuller source access, or human review.

### 3. Save Gate

After the preview, Codex asks:

```text
Do you want to save this as a Markdown learning note?
```

If the user says no, nothing is stored.

If the user says yes, Codex creates a Markdown note in:

```text
learning-vault/saved-notes/
```

### 4. Interactive HTML Lesson Gate

After saving, Codex asks:

```text
Do you want to turn this into an interactive HTML learning lesson?
```

The user may approve saving and HTML creation in the same response. HTML is never created automatically for every note.

If the user approves, Codex creates a short lesson brief and transforms selected ideas into a designed practice experience under:

```text
learning-vault/interactive-lessons/<lesson-slug>/
```

The default output is a self-contained HTML/CSS/JavaScript lesson that runs locally without an API or build step.

### 5. Skill Candidate Gate

After saving a note, Codex asks:

```text
Is this worth turning into a skill candidate?
```

If the user says no, the note remains a learning note.

If the user says yes, Codex creates a review file in:

```text
learning-vault/skill-candidates/
```

Final `SKILL.md` creation requires a separate explicit approval after review.

## Interactive HTML Lesson Standard

The HTML lesson is not a decorative copy of the Markdown note. It should make the learner act.

Default lesson structure:

1. Title, source, estimated time, and learning objectives
2. Concise explanation of the central mental model
3. Visual comparison, flow, or worked example where useful
4. At least three applied decisions, scenarios, or diagnoses
5. Written reflection or explain-back prompt
6. Final transfer quiz with explanatory feedback
7. Confidence assessment
8. Completion summary and next practice action

Default product direction:

- Calm, premium, light-mode, and desktop-first
- HTML, CSS, and JavaScript without runtime dependencies
- Local progress persistence with a reset control
- Keyboard access, visible focus, readable contrast, and reduced-motion support
- Clear distinction between source-backed ideas and original practice scenarios
- Visible source attribution

User-provided inspiration overrides the default visual direction when supplied.

## Source Priorities

### GitHub Repos And Code

GitHub is the first optimized source type because it creates the strongest technical AI/product learning signal.

Codex should explain:

- What the repo does in layman terms.
- Who the likely users are.
- What problem it solves.
- How the main architecture works.
- Which files or components matter most.
- What a technical AI PM should learn from it.
- How the idea could become a practical workflow or small project.

Codex should avoid drowning the user in implementation detail unless requested.

### LinkedIn Posts And Articles

LinkedIn is best handled through pasted text or article content. Direct links may be blocked or incomplete.

Codex should extract:

- Main claim
- Why it matters
- Real-world use cases
- What to agree with, question, or test
- How the user can apply it
- Project idea

### YouTube Transcripts

YouTube should use pasted transcripts first. Link-based transcript extraction can be added later.

Codex should focus on:

- Main concepts
- Frameworks or workflows
- Examples
- Practical applications
- Quiz questions that test application, not memorization

### Visuals And Screenshots

Visuals should be treated as source material, not decoration.

Codex should identify:

- What the visual appears to show
- What concept or workflow it represents
- What user problem it connects to
- How it could be used in work, learning, or a project
- What remains uncertain without more context

## Note Quality Bar

A saved note should be sharp enough to be useful one month later.

It should answer:

- What is this?
- Why does it matter?
- Who is it for?
- What real problem does it solve?
- How could I use it?
- What did I learn?
- What should I practice?
- Could this become a project, workflow, or reusable skill?

The note should not be a generic summary.

## Quiz Design

The quiz should test applied understanding.

Default questions:

1. Explain back: what problem does this solve?
2. Apply: how would you use this in a real workflow or product?
3. Transfer: where else could this idea be useful?
4. Product thinking: what would you improve or test?
5. Practice: what small task could you do next?

For GitHub/code sources, include:

1. What does this repo help a user do?
2. What are the most important moving parts?
3. Which real user would benefit most?
4. What feature would make this more useful?
5. How could this become a small portfolio project?

## Confidence And Uncertainty

Codex should be explicit about confidence.

Use:

- `High confidence`: directly visible in source or strongly supported.
- `Medium confidence`: likely interpretation based on available context.
- `Uncertain`: not verified, needs more source material, or requires running the code.

This section exists to reduce AI slop and prevent the note from sounding more certain than the evidence allows.

## What Could Break

- LinkedIn and private GitHub links may not be accessible.
- Thin sources may require too much inference.
- Saving every note can turn the vault into clutter.
- Turning every note into a skill can make the skill library noisy.
- Generic summaries can creep in unless the use-case and application sections stay mandatory.
- Decorative HTML can add production cost without improving learning.
- Incorrect quiz feedback can reinforce misconceptions.
- Browser storage may be unavailable or cleared, so the lesson must still work without persistence.
- Source attribution can become unclear when original activities are mixed with source-backed claims.

## Success Criteria

V1 is successful when:

- The user can paste one source into Codex and receive a useful learning preview.
- The user can reject the source without saving anything.
- The user can approve a source and save it as a Markdown learning note.
- The user can independently approve or reject an interactive HTML lesson.
- An approved HTML lesson contains applied decisions, feedback, reflection, and transfer rather than only reformatted content.
- The HTML lesson runs locally without an API, build tool, or external dependency.
- The user can promote only selected notes into skill candidates.
- GitHub/code material becomes understandable in layman terms.
- Every saved note includes real-world use cases and workflow application.

## Product Roadmap

### V1 — Complete

Beautiful offline HTML lessons with quizzes, scenarios, explanatory feedback, reflection, confidence checks, and saved browser progress.

### V2 — Planned

AI-powered coaching that can evaluate written reasoning, ask follow-up questions, personalise feedback, and adapt activity difficulty.

### V3 — Planned

A learning dashboard with spaced review, progress across lessons, and useful connections between related notes and lessons.

## Out Of Scope For V1

- Hosted multi-user web app
- CLI
- Database
- Vector memory
- Automatic HTML generation without human review
- User accounts, cloud progress sync, analytics, or an AI feedback API
- Automatic YouTube transcript retrieval
- LinkedIn scraping
- Automatic skill creation
- Automatic saving of every source
- Final `SKILL.md` generation without explicit human approval
