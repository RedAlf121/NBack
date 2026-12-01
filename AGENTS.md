# AGENTS.md — NBack Game

## Commands

```bash
# Install
npm install

# Dev server (Vite)
npm run dev

# Tests
npx vitest run           # single run
npx vitest run --coverage
npx vitest               # watch mode (default)
npx vitest run tests/game/sequence-generator.test.js   # single file
```

No linter or formatter is configured yet — add one before it becomes a problem.

## Git workflow

Branches: `main`, `develop`, `feat/<name>`.

- Feature branches come off `develop` and merge back into `develop`.
- `develop` merges into `main` only for releases.
- Minimum **two commits per feature**:
  1. `test: add tests for <feature>` — tests exist and fail (or describe expected behaviour).
  2. `feat: implement <feature>` — makes the tests pass.
- Run `npx vitest run` before committing. All tests must pass.

## TDD discipline

Work one user story at a time. Stories live in `spec/` as individual directories.

### Spec structure

Each user story has its own directory with two files:

```
spec/
└── us-XX-short-name/
    ├── story.md           ← user story + acceptance criteria
    └── specifications.md  ← technical analysis, edge cases, test preparation
```

- `story.md` contains the user story written from the **user's perspective** (not developer)
- `specifications.md` contains technical details, edge cases, and test preparation (filled before implementation)

### Workflow per user story

1. **Read** the story from `spec/us-XX-name/story.md`
2. **Analyze** and fill `specifications.md` with technical details, edge cases, and test plan
3. **Write tests first** — they must fail
4. **Implement** the feature
5. **All tests pass** → commit step 1 (tests) and step 2 (implementation) separately
6. **Update** `specifications.md` status to ✅ Implementada

Do **not** write implementation alongside tests. The two concerns are committed separately.
Do **not** start a new story until the current one is complete and committed.

## Architecture

### Directory layout

```
/
├── src/
│   ├── index.html
│   ├── js/
│   │   ├── game/          # pure game logic (no DOM)
│   │   ├── ui/            # rendering, DOM manipulation
│   │   └── main.js        # entrypoint, wires game + ui
│   └── styles/
│       ├── components/    # one file per visual component
│       └── main.css       # imports / tailwind directives
├── spec/                  # user stories (one .md per story)
├── tests/
│   └── game/              # unit tests for src/js/game/*
├── vite.config.js
├── vitest.config.js
└── tailwind.config.js
```

### Rules

- **Separate logic from rendering.** `src/js/game/` has zero DOM access — it exports pure functions and data. `src/js/ui/` consumes game state and renders it.
- **One responsibility per file.** Each `.js` file does one thing; name it after that thing.
- **CSS by component.** Each visual component gets its own file under `src/styles/components/`. After migration to another framework this will map 1:1.
- **Stimuli are colours.** Use hex values (`#FF5733`) everywhere in game logic and tests. The UI layer maps hex → rendered style.
- **Modular from day one.** Even though the first iteration is minimal, keep modules independent so adding a second stimulus type later is additive, not a rewrite.

## Current game spec (v1)

| Parameter        | Value           |
| ---------------- | --------------- |
| N                | 2               |
| Match probability | 40 %          |
| Grid             | 1 × 1 (single stimulus) |
| Stimulus         | Colour (hex)    |

Configuration button is rendered in a corner of the screen but is **non-functional** in v1. Do not wire it up yet.

## UI minimum

- Start button to begin a game.
- Short animated tutorial for first-time players (CSS or JS animation, no external dependencies).
- Stimulus display area during gameplay.
- End-of-game results screen: hits, misses, accuracy.
- Non-functional configuration button in a corner.
- Fully responsive (Tailwind responsive utilities).
