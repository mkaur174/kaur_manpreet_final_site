package.json is the main setup file or the blueprint of the React project that lists our project's name, version, and metadata, and it records all of the external tools and packages that our UI library depends on.

package-lock.json is a version lock file. It looks at the precise sub-version numbers of every single dependency that we installed in node modules. It guarantees when our Dockerfile run npm install inside the container.

The tsconfig.json file is the TypeScript configuration file. It tells the TypeScript compiler how to convert .tsx or .ts component code into standard JavaScript. It includes the rules like strict type checking or code version and path aliases.

Node module folder is local library cache and it stores all of the downloaded code listed in our package.json and it is never pushed to GitHub because it is git ignored already.

gitignore file is a configuration file that tells Git which files or folders to ignore so they aren't uploaded to your GitHub repository.

#### Total Number of Files: 5 essential root files/folders (plus component files).

1. package.json (Lists project dependencies and npm scripts)
2. package-lock.json (Locks exact package versions for consistency)
3. tsconfig.json (Configures TypeScript compiler rules)
4. Dockerfile (Contains the multi-stage build instructions for Node.js and Nginx)
5. dockerignore (Excludes heavy folders like node_modules from the Docker build)


# The Component Files (Buttons, Cards, Text, etc.):
I built modular, reusable React/TypeScript components that act as building blocks for user interfaces.

# The Subfiles (Types, Styles, and Index files):

1. Each component has its own supporting subfiles (like TypeScript interface/type definitions for props, styling files, and export indices) to keep the code clean, type-safe, and organized.
2. types sets the rules, tsx is the actual code, stories runs it in Storybook, tests checks for bugs, and index makes it easy to import


# Coding Assignment 14: Component Library Portfolio Website

**Course:** WEBD-3012 Business Systems Build and Testing
**Author:** Manpreet Kaur
**GitHub Repository:** https://github.com/mkaur174/kaur_manpreet_final_site

## Overview

This project is a Dockerized React and TypeScript portfolio website built on top of my reusable UI component library (`HeroImage`, `Button`, `Card`, `Label`, `Text`, `Table`, `TableHeader`, `TableRow`, `TableCell`). It highlights coursework completed in the Full-Stack Web Development program and is backed by an automated CI/CD quality pipeline using ESLint, Prettier, Husky, Jest, Storybook, and GitHub Actions.

### Portfolio Sections Included
* **Basic Information:** Program background, bio, and GitHub profile link.
* **Work:** Featured coursework projects with titles, descriptions, images, repository links, and tech lists.
* **Skills:** Technical overview categorized into Languages/Frameworks and Tools/DevOps.
* **Resources:** Key documentation and reference tutorials with icons, summaries, and links.
* **Developer Setup:** Local VS Code configuration, WSL terminal environment, and preferred editor font settings.

---

## Running the Application with Docker (`localhost:5575`)

The `Dockerfile` uses a multi-stage build:
1. **Build Stage (`node:18-alpine`):** Sets working directory to `/kaur_manpreet_final_site`, installs dependencies from `package-lock.json`, and compiles an optimized production bundle (`npm run build`).
2. **Production Stage (`nginx:alpine`):** Copies the static build files into Nginx and serves the application cleanly.

### Step 1: Clone the Repository

git clone [https://github.com/mkaur174/kaur_manpreet_final_site.git](https://github.com/mkaur174/kaur_manpreet_final_site.git)
cd kaur_manpreet_final_site