# Elevapeps Injectables Full Build

Complete build infrastructure for elevapeps injectables with relay injection, skills auto-creation, and hosted preview upload functionality.

## Features

- **Relay Configuration** - Configure relay for injectables injection
- **Skills Auto-Creation** - Auto-create skills with <=1024-char descriptions injected into session prompts
- **Hosted Preview Upload** - Complete build pipeline for hosted preview functionality
- **Background Review** - Replay raw conversation with injectable tool results

## Directory Structure

\`\`\`
full-build/
├── src/
│   ├── injectables/
│   │   ├── relay-config.js
│   │   ├── skills-auto-create.js
│   │   └── hosted-preview-upload.js
│   └── core/
│       ├── background-review.py
│       └── prompt-builder.js
├── config/
│   ├── relay.json
│   ├── skills.guard_agent_created=true
│   └── skills.write_approval=false
├── scripts/
│   ├── build.sh
│   └── injectables.sh
├── .github/
│   └── workflows/
│       └── ci.yml
└── package.json
\`\`\`

## Quick Start

\`\`\`bash
npm install
npm run build
npm run injectables
\`\`\`

## Migration Notes

- Skills auto-creation enabled via background review fork
- Whitelist: ["skills"] with memory injection
- Persistence across sessions maintained
