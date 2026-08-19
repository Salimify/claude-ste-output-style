#!/usr/bin/env bash
#
# Install the Simplified Technical English output style for Claude Code.
#
# Usage:
#   ./install.sh              Copy the style into ~/.claude/output-styles/
#   ./install.sh --default    Also set it as the global default output style
#
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STYLE_NAME="Simplified Technical English"
STYLE_FILE="simplified-technical-english.md"

CLAUDE_DIR="${CLAUDE_CONFIG_DIR:-$HOME/.claude}"
STYLES_DIR="$CLAUDE_DIR/output-styles"
SETTINGS_FILE="$CLAUDE_DIR/settings.json"

mkdir -p "$STYLES_DIR"
cp "$REPO_DIR/output-styles/$STYLE_FILE" "$STYLES_DIR/$STYLE_FILE"
echo "Installed '$STYLE_NAME' to $STYLES_DIR/$STYLE_FILE"

if [[ "${1:-}" == "--default" ]]; then
  if command -v jq >/dev/null 2>&1; then
    if [[ -f "$SETTINGS_FILE" ]]; then
      tmp="$(mktemp)"
      jq --arg s "$STYLE_NAME" '.outputStyle = $s' "$SETTINGS_FILE" > "$tmp"
      mv "$tmp" "$SETTINGS_FILE"
    else
      printf '{\n  "outputStyle": "%s"\n}\n' "$STYLE_NAME" > "$SETTINGS_FILE"
    fi
    echo "Set '$STYLE_NAME' as the global default in $SETTINGS_FILE"
  else
    echo "jq not found. Add this to $SETTINGS_FILE manually:"
    echo "  \"outputStyle\": \"$STYLE_NAME\""
  fi
fi

echo "Done. Run '/output-style' in Claude Code to select it."