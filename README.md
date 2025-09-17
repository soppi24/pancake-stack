# 🥞 Pancake CLI

A delicious command-line tool (and my first!!) that sets up modern React projects with a complete web development stack (okay it's not TECHNICALLY a stack, but it is what it is and it's USEFUL.

## 🧈 So...What's Pancake Stack?

Pancake CLI creates React projects with these "ingredients":

- 🧇 **Vite** - Lightning-fast development and build tool
- 🧇 **React** - Component-based UI framework
-   🧇 **Tailwind CSS** - Utility-first styling
- 🧇 **React Router** - Client-side navigation
- 🧇 **Framer Motion** - Smooth animations (This is actually new on my part to try out!))

## 🍩 Installation

```bash
# Clone this repository
git clone https://github.com/soppi24/pancake-stack.git

# Install globally
npm install -g .
```

## 🍪 Commands

The 3 commands depend on what you're doing really

### 1. Create New Project
```bash
pancake new your-project-name
```
Creates a complete project in a new folder and auto-starts the dev server. Feel free to make many subfolder projects with it (DON'T).

### Setup in Current Folder
```bash
pancake init
```
Sets up the pancake stack in your current directory and auto-starts the dev server. BE CAREFUL: Works **_best with an empty project_** (like, just a .idea folder, but it may ask in the terminal to remove folders during setup. Allow it to do so)

### 3. Add to Existing Project (Most common)
```bash
pancake deps
```
Installs pancake dependencies in an existing project (perfect for cloned repos) and auto-starts the dev server.

## 🥯 Example Usage

```bash
#Example 1
# Start a new project
pancake new my-portfolio
# Creates project in a sub folder, installs everything, and opens some localhost

# Example 2
# Work on existing project  
git clone some-repo-idk
cd some-repo-idk
pancake deps
# Adds pancake stack and opens in browser
```

## 🥐 Features and What Gets Created

Each pancake project includes:
- Complete Vite + React setup
- Tailwind CSS with proper Vite integration (Finally!)
- React Router with sample navigation
- Framer Motion with example animations (Super new!)
- All dependencies auto-installed

## 🍯 Requirements

- Node.js 20.19+ or 22.12+
- npm (although it does do npm install within the code)

## ⚠️ Warning

- Currently, it downloads the latest package (something I'll probably change in future) so if your setup updates itself randomly, be careful of random (but often harmless) warnings that show up
- And yes PLEASE read documentation, especially with Tailwind V4 (or whatever you choose to download really) it can be confusing. You won't BELIEVE how common it is the culprit when stuff breaks

## 🥖 Don't Like the Default things?
Feel free to edit! To modify the CLI tool, because frankly you can edit and do as you please:

```bash
# Make your changes to index.js
# Then reinstall globally using this in the project terminal. It updates!
npm install -g .

```
## 🍫 Need Help During Setup?
Just type 'pancake':
```bash
# That's it! The help menu should show up
pancake

```


## 🥞 Why Pancake?

Because I'm SICK of forgetting how to make a React project, research, end up on outdated stuff, forget how to get Tailwind, crash out, figure it out, rinse and repeat. Setting up React projects should be as easy as making pancakes (but only from a just-add-water mix)! No more:
- Manual Tailwind configuration
- Forgetting to install React Router
- Setting up build tools from scratch
- Copying boilerplate code between projects

Just `pancake new my-webapp` and start building!

---

*Made with ❤️ for devs who want to focus on building, not configuring. Because honestly I'm DONE lol*