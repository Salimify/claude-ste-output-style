# Simplified Technical English — Claude Code output style

A plug-and-play [Claude Code output style](https://docs.claude.com/en/docs/claude-code/output-styles)
that makes Claude write all prose in
[Simplified Technical English (ASD-STE100)](https://en.wikipedia.org/wiki/Simplified_Technical_English) —
the controlled language used for aerospace and technical documentation.

An output style replaces Claude Code's core system prompt, so every response
follows the STE writing rules: approved verb forms, one instruction per sentence,
short sentences, active voice, and a restricted vocabulary.

## Install

```bash
git clone <this-repo-url> claude-ste-output-style
cd claude-ste-output-style
./install.sh            # copy the style into ~/.claude/output-styles/
./install.sh --default  # ...and set it as the global default (needs jq)
```

Or install by hand — copy the one file:

```bash
cp output-styles/simplified-technical-english.md ~/.claude/output-styles/
```

## Use

- Run `/output-style` in Claude Code and pick **Simplified Technical English**.
- Or run `/output-style Simplified Technical English` to switch directly.
- To make it the default without the script, add this to `~/.claude/settings.json`:

  ```json
  { "outputStyle": "Simplified Technical English" }
  ```

Per-project settings in a repo's `.claude/settings.local.json` override the global default.

## What it enforces

- **Verb forms** — infinitive, imperative, simple present/past/future, and past
  participle (as adjective) only.
- **Sentences** — one instruction each; 20 words max for procedures, 25 for descriptions.
- **Paragraphs** — one topic, six sentences max.
- **Voice** — active; passive only when the agent is unknown.
- **Vocabulary** — simple approved words, one meaning per word, no idioms or slang,
  noun clusters of three words maximum.

Code blocks are left unchanged; the rules apply only to Claude's explanations.

## Uninstall

```bash
rm ~/.claude/output-styles/simplified-technical-english.md
```

Then remove the `"outputStyle"` line from `~/.claude/settings.json` if you set it.