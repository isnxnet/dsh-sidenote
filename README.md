# SideNote for DeepSeek Harness

A quiet little notepad in your sidebar. SideNote is a native DeepSeek Harness
plugin: it opens as a real main panel, keeps working while the agent is busy, and
stores everything locally. No account, no network, no AI calls required.

[![CI](https://github.com/isnxnet/dsh-sidenote/actions/workflows/ci.yml/badge.svg)](https://github.com/isnxnet/dsh-sidenote/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## Features

- **A real panel** — a 320px-ish column that behaves like every other DSH panel:
  it survives conversation switches, works during a running turn, and follows
  the light/dark theme.
- **Rich text without the weight** — headings, lists, nested checklists, quotes,
  code, links, dividers, highlights, Markdown shortcuts, slash commands,
  undo/redo and drag-to-reorder blocks.
- **Notes that stay organized** — categories, colored tags, pinned and recent
  notes, search, duplicate/rename/trash, project-scoped notes and a trash view.
- **Checklists that become tasks** — the Tasks view gathers every checkbox from
  your notes, with today/overdue filters, priorities, due dates and progress.
- **Local-first storage** — versioned JSON in your DSH profile, backup rotation,
  corruption recovery, and JSON/Markdown import/export.
- **English and 简体中文** — the UI follows your DSH language and can be switched
  in SideNote settings.

## Install

SideNote is a standard DSH bundle (`dsh.bundle` + a browser client module).

1. Download or clone this repository.
2. In DeepSeek Harness open **Settings → Plugins → Install plugin** and choose
   the `dsh-sidenote` folder (or install the package into your profile).
3. Enable the bundle when DSH asks, then restart the app.
4. Open the notepad from the notebook icon at the bottom of the left sidebar.

If you prefer the profile directly, add the folder as a linked dependency of
`~/.dsh/profiles/<profile>/package.json` and list `dsh-sidenote` under
`dsh.profile.bundles` — the same two steps the plugin manager performs for you.

To remove it, disable the bundle in the plugin manager and uninstall it; your
notes remain in local storage until you clear site data.

## Using SideNote

- **New note** from the header, or `Ctrl/⌘ + N` while the panel is focused.
- **Search** with `Ctrl/⌘ + F`; it matches titles and body text and filters the
  note list live. `Esc` closes it.
- **Quick note** at the top of the note list saves as you type.
- **Save now** with `Ctrl/⌘ + S` (saving is automatic anyway).
- Type `#`, `-`, `1.`, `[]`, `>`, ` ``` ` or `---` at the start of a line for
  Markdown shortcuts, or `/` on an empty line for the slash menu.
- In a checklist, `Enter` continues the list, `Tab`/`Shift+Tab` nests, and
  `Enter` on an empty item exits the list.
- Drag the handle beside a block to reorder it.
- Notes autosave shortly after you stop typing; the header shows saving/saved
  state and the current task progress.
- Categories can be renamed, recolored, reordered and deleted. The six defaults
  (Quick Notes, To-do, Projects, Ideas, Bugs, Personal) can be customized too.
- Drag a note onto a category to file it. Use **Move to project** in the note
  menu to scope a note to the current project.

Project detection uses the most recently active DSH workspace that has a folder
path; you can always set or clear the project manually.

## AI, only when you ask

Note-taking never calls a model and never sends anything over the network.

- **Send to chat** inserts the note (or the selected text) into the composer of
  the conversation you are in, using DSH's official input actions. The note is
  not sent automatically — you review and press Enter.
- **Copy as prompt** copies a clean, formatted prompt to the clipboard.
- **Copy as Markdown** and **Export** produce portable text files.

SideNote does not inject notes into the conversation on its own, and it does not
expose an agent tool that could read your notes. Saving an AI response back into
a note is not supported by the current client API: a plugin cannot read the
transcript. Use copy/paste instead; everything needed for that is built in.

## Storage and privacy

- Notes live in the DSH web profile's `localStorage` under `sidenote.v1`, so they
  survive restarts, work offline and never touch a server.
- Every save writes the previous database to a backup key; a corrupt payload is
  quarantined and the backup is restored automatically.
- Export JSON for a full backup (it includes settings and trash) or Markdown for
  reading. Import accepts either JSON, Markdown or plain text and merges it.
- Nothing is committed to Git. `node_modules`, local notes, backups and exports
  are ignored.

Data format is versioned (`version: 1`) and shared with the Codex edition, so an
export from one can be imported into the other.

## Development

```bash
npm install
npm run typecheck
npm test          # 65 tests: model, storage, editor, tasks, search, import/export, UI, bundle
npm run build     # dist/client.js
```

`src/shared` is the canonical shared source for both SideNote editions. Never
edit a copy in the Codex repository; change it here and run
`node scripts/sync-shared.mjs` from either repository. The script only touches
`src/shared` and `assets/icon.svg`, refuses a dirty destination unless forced,
and supports `--check` for drift detection in CI.

### Layout

```
src/shared/        framework-free notepad (editor, model, storage, UI, i18n)
src/integration/   DSH registration, sidebar icon, composer bridge, theme
dist/client.js     committed browser bundle loaded by DSH
scripts/           build + shared-source sync
tests/             jsdom tests for the shared code
```

## Host API notes

- The panel is a standard `main` slot panel plus a `sidebar.panellist` row; the
  notepad itself is a plain DOM component so it can be reused unchanged by the
  Codex edition.
- Theme inheritance is automatic: all colors resolve from DSH's `--dsw-*`
  tokens under `[data-dsh-theme]`, with neutral fallbacks outside DSH.
- Sidebar width, collapse behavior and resizing are provided by DSH's panel
  layout, not by the plugin.
- The composer bridge uses the session-scoped `conversation.input.left` slot and
  its `insertQuote` action. If no conversation is mounted, SideNote falls back to
  the clipboard instead of failing silently.

## License

MIT © Kevin Wu
