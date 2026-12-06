# Manpreet Kaur — Developer Portfolio (WEBD-3012)

## Project Overview

A personal developer portfolio built with **React**, **TypeScript**, and **Styled Components**, showcasing reusable UI components, coursework applications, technical skills, and a containerized **Docker + Nginx** production deployment.

---

## Development & Configuration Steps Completed

1. **Portfolio & Component Architecture (`src/`):**
   Structured the main portfolio page (`src/App.tsx`) using modular, typed UI components (`Button`, `Card`, `Dropdown`, `HeroImage`, `Img`, `Label`, `RadioButton`, `Table`, and `Text`) styled with `styled-components`.

2. **TypeScript & Dependency Alignment:**
   Configured `tsconfig.json` with `"moduleResolution": "node"` for compatibility with `react-scripts`, resolved component prop typing issues in `Dropdown.tsx`, and excluded unused Storybook story files from production compilation so `tsc --noEmit` passes with zero errors.

3. **Workspace Cleanup & Code Quality Automation:**
   Removed accidental nested project directories and stale build logs to keep a clean single-root structure. Configured **Prettier**, **ESLint**, and **Husky** pre-commit hooks so formatting checks, linting rules, and Jest unit tests (`App.test.tsx`) run cleanly before every commit.

4. **Multi-Stage Docker & Nginx Containerization:**
   Built a two-stage `Dockerfile` that compiles the optimized React production bundle inside `node:22-alpine` (with `ajv@^8.12.0` dependency resolution) and copies the static build output into `nginx:alpine` exposed on port `80` and mapped to host port `5575`.

---

## Build & Run (Docker)

1. **Docker** is installed and running.
2. Open the `kaur_manpreet_final_site` root directory in terminal and run:

docker rm -f kaur_manpreet_coding_assignment14
docker build -t kaur_manpreet_coding_assignment14 .
docker run -d -p 5575:80 --name kaur_manpreet_coding_assignment14 kaur_manpreet_coding_assignment14

