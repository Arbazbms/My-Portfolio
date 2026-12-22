# Angular Portfolio – Build & Deployment Guide

## 1. Overview

This project uses Angular 21 and GitHub Pages for hosting.

Deployment is automated using GitHub Actions (CI/CD). Whenever code is pushed to the `main` branch, GitHub Actions builds the Angular application and deploys the production-ready files to GitHub Pages.

**Live Website:** https://arbazbms.github.io/Portfolio/

## 2. Deployment Components

| Component | Responsibility |
|---|---|
| Angular CLI (`ng build`) | Compiles and optimizes the Angular application. |
| `dist/` | Contains production-ready build output. |
| `deploy.yml` | Defines the automated build and deployment workflow. |
| GitHub Actions | Executes the workflow automatically. |
| GitHub Pages | Hosts the deployed website. |

## 3. How Everything Works Together

### Step 1: Local Development
- Develop and modify the Angular application locally using VS Code.
- Source code includes TypeScript, HTML, CSS/SCSS, components and services.

### Step 2: Push Code to GitHub

Commit and push the latest changes to the `main` branch.

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

### Step 3: GitHub Actions Trigger
- GitHub detects the push event.
- Automatically triggers the workflow defined in `.github/workflows/deploy.yml`.

### Step 4: Build Process
- Checks out the repository.
- Sets up the Node.js environment.
- Installs dependencies using `npm ci`.
- Executes the Angular production build using `npm run build`.

### Step 5: Artifact Generation
- Angular compiles and optimizes the application.
- Generates production-ready files inside the `dist/` directory.
- GitHub Actions packages these files as a deployment artifact.

### Step 6: Deployment
- GitHub Actions deploys the artifact using `actions/deploy-pages`.
- GitHub Pages publishes the application.

### Step 7: Website Live
- The updated application becomes accessible through the public GitHub Pages URL.

## 4. Deployment Flow

```text
Developer
   |
   v
Local Angular Development
   |
   v
Git Commit & Push
   |
   v
GitHub Repository (main)
   |
   v
GitHub Actions Trigger
   |
   v
Install Dependencies (npm ci)
   |
   v
Angular Production Build
   |
   v
Generate dist/ Output
   |
   v
Upload Deployment Artifact
   |
   v
Deploy to GitHub Pages
   |
   v
Portfolio Website Live
```

## 5. GitHub Actions Workflow

The workflow configuration is maintained in:

```text
.github/
   workflows/
      deploy.yml
```

### Important Configurations

| Configuration | Description |
|---|---|
| `name` | Defines the workflow name. |
| `on: push` | Triggers the workflow when code is pushed. |
| `runs-on` | Specifies the runner environment. |
| `actions/checkout` | Checks out repository source code. |
| `actions/setup-node` | Configures Node.js. |
| `npm ci` | Installs dependencies from package-lock.json. |
| `npm run build` | Builds the Angular application. |
| `actions/upload-pages-artifact` | Packages production files. |
| `actions/deploy-pages` | Deploys the artifact to GitHub Pages. |

## 6. Understanding the Angular Build

Angular source code contains TypeScript, HTML templates, stylesheets and application dependencies.

The browser needs compiled production output to run the application.

Run:

```bash
npm run build
```

The build process:

- Compiles TypeScript into JavaScript.
- Processes HTML templates and stylesheets.
- Bundles application code and dependencies.
- Optimizes and minifies production assets.
- Generates deployable files inside `dist/`.

Example output:

```text
dist/
  arbaz-portfolio/
    browser/
      index.html
      main-*.js
      styles-*.css
```

## 7. Understanding CI/CD

### Continuous Integration (CI)
- Automatically builds the application after code changes are pushed.
- Can execute unit tests and code-quality checks.
- Helps identify build failures early.

### Continuous Deployment (CD)
- Automatically deploys the successfully generated application.
- Publishes updated changes to GitHub Pages.
- Eliminates manual deployment steps.

## 8. Updating the Portfolio

Whenever you make changes locally, execute:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

GitHub Actions automatically triggers the deployment workflow.

You don't need to manually upload the production build files.

## 9. Monitoring Deployment Status

To verify deployment:

1. Open your GitHub repository.
2. Navigate to the **Actions** tab.
3. Select the latest deployment workflow.
4. Check the build and deployment job status.

| Status | Meaning |
|---|---|
| Green | Deployment successful. |
| Yellow | Workflow is running. |
| Red | Deployment failed. |

Live website: https://arbazbms.github.io/Portfolio/

## 10. Key Takeaways

- Angular CLI builds and optimizes the application.
- The `dist/` directory contains production-ready output.
- `deploy.yml` defines the CI/CD workflow.
- GitHub Actions automates the build and deployment process.
- GitHub Pages hosts the deployed application.

**Overall deployment flow:**

Code Push → Automated Build → Artifact Generation → Deployment → Website Live.