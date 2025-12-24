# Copilot Instructions for AI Coding Agents

This project is an AI-embedded video editor built with Electron.js, TypeScript, ONNX Runtime (TypeScript), Supabase, React (with Hooks), Node.js, and Express.js. It uses open-source AI models (developed from scratch) for video processing. CI/CD is managed with GitHub Actions, Dependabot, and Husky.

## Project Overview
- **Electron.js**: Main entry point for the desktop app. See `main/` or `electron/` for the Electron process code.
- **React + TypeScript**: UI is built in React using functional components and Hooks. Source in `src/renderer/` or `src/ui/`.
- **ONNX Runtime (TypeScript)**: AI inference runs client-side using ONNX models. Models and inference logic are in `src/ai/` or `src/models/`.
- **Supabase**: Used for authentication, storage, and/or real-time features. Supabase integration code is in `src/supabase/`.
- **Node.js & Express.js**: Backend API (if present) is in `src/server/` or `api/`. Handles video processing, model serving, or project sync.
- **Open-source AI models**: Models are custom and open, located in `models/` or `src/models/`. Document architecture and training as added.

## Developer Workflows
- **Install**: Use `npm install` or `yarn install` at the root.
- **Build**: `npm run build` builds both Electron main and React renderer.
- **Start (dev)**: `npm run dev` launches Electron with hot-reloading for UI and backend.
- **Test**: `npm test` runs all tests (unit, integration, e2e as configured).
- **Lint/Format**: `npm run lint` and `npm run format` enforce code style (Husky pre-commit hooks run these automatically).
- **CI/CD**: GitHub Actions workflows in `.github/workflows/` run tests, builds, and linting on PRs. Dependabot auto-updates dependencies.

## Conventions & Patterns
- Use TypeScript throughout (strict mode recommended).
- React code uses functional components and Hooks only (no class components).
- ONNX models are loaded and run via `onnxruntime-node` or `onnxruntime-web`.
- Supabase is accessed via the official JS client, with all keys/secrets managed via environment variables.
- API endpoints (Express.js) follow REST conventions and are typed with TypeScript.
- All scripts and configs (Husky, Actions, etc.) are in their standard locations.

## Integration Points
- Electron <-> React: Use IPC for communication between main and renderer processes.
- React <-> ONNX: Inference is triggered from UI, results handled asynchronously.
- React/Node <-> Supabase: Use Supabase client for auth/storage; keep keys out of source.
- GitHub Actions: See `.github/workflows/` for build/test/lint pipelines.
- Husky: Pre-commit hooks run lint/format/test before allowing commits.

## Contributing
- Update this file as new patterns, workflows, or architecture are introduced.
- Reference key files and directories as the codebase grows.

---

**Example update:**
> "ONNX model inference logic is in `src/ai/inference.ts`. Electron main process is in `main/index.ts`. React UI entry is `src/renderer/App.tsx`. API endpoints are in `src/server/routes/`. Use `npm run test:ai` for model tests."

---

For more, see [VS Code Copilot Instructions Docs](https://aka.ms/vscode-instructions-docs).
