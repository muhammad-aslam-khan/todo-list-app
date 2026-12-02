## Update Notes for `gh-pages` Github Branch For Live Demo of Build App (Maintainer Reference)

The following steps describe how to update the GitHub Pages deployment after making changes to the source code on the `main` branch.

### Step 0: DEPLOY BRANCH (First Time Only)

Make a new branch only if it has not been initialized already. You only need to do this the first time you deploy.

```bash
git branch gh-pages
```

### Step 1: Check and Commit Your Changes

Make sure all your work is committed before switching branches.

```bash
git status
```

This displays modified, untracked, and staged files so you can identify anything that still needs committing.

Commit your changes to `main` before proceeding.

### Step 2: Switch to the Deployment Branch and Synchronize

This step switches to the `gh-pages` deployment branch and merges the latest changes from `main` into it.

**Option 1: Using the npm script**

```bash
npm run git:sync
```

**Option 2: Running the Git commands directly**

```bash
git checkout gh-pages && git merge main --no-edit
```

Both methods perform the following operations:

- `git checkout gh-pages` switches to the deployment branch.
- `git merge main --no-edit` merges the latest changes from `main` into `gh-pages`, keeping the deployment branch synchronized with the source branch.
### Step 3: Generate the Production Build

```bash
npm run build
```

Webpack bundles the application and generates the production files inside the `dist` directory.

### Step 4: Commit the Build Files

This step stages the `dist` directory and commits the production build files to the deployment branch.

**Option 1: Using the npm script**

```bash
npm run git:add-dist
```

**Option 2: Running the Git commands directly**

```bash
git add dist -f && git commit -m "<Deployment commit>"
```

The `-f` flag forces Git to add the `dist` directory even though it is excluded by `.gitignore`.

The deployment commit records the latest production build in the deployment branch.

### Step 5: Push the Build to GitHub Pages

This step publishes the contents of the local `dist` directory to the remote `gh-pages` branch.

**Option 1: Using the npm script**

```bash
npm run git:deploy
```

**Option 2: Running the Git command directly**

```bash
git subtree push --prefix dist origin gh-pages
```

This command pushes the contents of the local `dist` directory to the root of the remote `gh-pages` branch.

GitHub Pages can then serve the updated website from that branch.

### Step 6: Return to the Main Branch

```bash
git checkout main
```

Switches back to the source-code branch so you can continue development.

**Important:** Follow the commands in the specified order. Always commit your source changes before switching branches and generating a deployment build.

---
