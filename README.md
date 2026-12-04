# Manpreet Kaur — Developer Portfolio (WEBD-3012)

A personal developer portfolio built with **React**, **TypeScript**, and **Styled Components**, showcasing reusable UI components, coursework applications, technical skills, and a containerized **Docker + Nginx** production deployment.

## Project Overview

- **Live Local URL:** `http://localhost:5575`
- **Container Name:** `kaur_manpreet_coding_assignment14`
- **Image Name:** `kaur_manpreet_coding_assignment14`
- **Tech Stack:** React, TypeScript, Styled Components, Docker, Nginx Alpine, ESLint, Prettier, Husky

## Quick Start — Run Locally

```bash
npm install --legacy-peer-deps
npm start
```

## Build & Run with Docker + Nginx (Production)

```bash
npm run build
docker rm -f kaur_manpreet_coding_assignment14 2>/dev/null || true
DOCKER_BUILDKIT=0 docker build --no-cache -t kaur_manpreet_coding_assignment14 .
docker run -d -p 5575:80 --name kaur_manpreet_coding_assignment14 kaur_manpreet_coding_assignment14
```

## Code Quality Scripts

```bash
npm run format
npm run format:check
npm run lint
npm test
```