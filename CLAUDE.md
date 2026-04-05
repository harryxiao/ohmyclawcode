# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a locally runnable version of Claude Code based on leaked source code. It provides a full Ink TUI interface and supports connecting to any Anthropic-compatible API (MiniMax, OpenRouter, etc.).

## Running

```bash
# Install dependencies
bun install
cp .env.example .env
# Edit .env with your API key

# Run (macOS/Linux)
./bin/claude-haha

# Headless mode
./bin/claude-haha -p "your prompt here"

# Recovery CLI (if TUI fails)
CLAUDE_CODE_FORCE_RECOVERY_CLI=1 ./bin/claude-haha
```

For development, run directly with Bun:
```bash
bun --env-file=.env ./src/entrypoints/cli.tsx
```

## Architecture

- **Entry point**: `src/entrypoints/cli.tsx` → `src/main.tsx` (TUI bootstrap)
- **Ink TUI**: `src/ink/` — React-based terminal UI rendering engine
- **Tools**: `src/tools/` — Agent tools (BashTool, FileEditTool, GrepTool, etc.)
- **Slash commands**: `src/commands/` — CLI commands like `/commit`, `/review`, `/init`
- **Services layer**: `src/services/` — API, MCP, OAuth, analytics, policy limits
- **Memory system**: `src/memory/` — Cross-session persistent memory
- **Skills system**: `src/commands/skills/` — Extensible capability plugins

## Key Patterns

- **Tool execution**: Tools are defined in `src/tools/` and follow a standard interface in `Tool.ts`
- **Commands**: Slash commands are registered in `commands.ts` and implemented in `src/commands/<name>/`
- **Ink components**: UI components in `src/components/` wrap Ink primitives with theming
- **Feature flags**: Uses `feature()` from `bun:bundle` for build-time DCE of conditional code

## Key Environment Variables

- `ANTHROPIC_AUTH_TOKEN`, `ANTHROPIC_BASE_URL`, `ANTHROPIC_MODEL` — API configuration
- `DISABLE_TELEMETRY=1` — Disable telemetry (recommended)
- `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1` — Reduce network traffic
- `CLAUDE_CODE_FORCE_RECOVERY_CLI=1` — Force simple readline REPL (no TUI)

## Build

```bash
bun build ./src/entrypoints/cli.tsx --compile --target=bun --outfile ./bin/claudeCode2
```
