#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const chalk = require('chalk');

const args = process.argv.slice(2);
const command = args[0];

if (!command) {
    console.log(chalk.blue('🥞 Pancake Stack CLI\n'));
    console.log(chalk.yellow('Commands:'));
    console.log(chalk.white('  new <project-name>     Create new project in subfolder'));
    console.log(chalk.white('  init                   Setup pancake stack in current folder'));
    console.log(chalk.white('  deps                   Install dependencies + start dev server (for cloned projects)'));
    console.log(chalk.gray('\nPancake Stack includes:'));
    console.log(chalk.gray('  • Vite + React'));
    console.log(chalk.gray('  • Tailwind CSS'));
    console.log(chalk.gray('  • React Router'));
    console.log(chalk.gray('  • Framer Motion'));
    console.log(chalk.gray('\nExamples:'));
    console.log(chalk.gray('  pancake new my-project'));
    console.log(chalk.gray('  pancake init'));
    console.log(chalk.gray('  pancake deps'));
    process.exit(0);
}

switch (command) {
    case 'new':
        createNewProject(args[1]);
        break;
    case 'init':
        initInCurrentFolder();
        break;
    case 'deps':
        installDependenciesOnly();
        break;
    default:
        console.log(chalk.red('❌ Unknown command. Use "new", "init", or "deps"'));
        process.exit(1);
}

function createNewProject(projectName) {
    if (!projectName) {
        console.log(chalk.red('❌ Please provide a project name'));
        console.log(chalk.yellow('Usage: pancake new my-project'));
        process.exit(1);
    }

    console.log(chalk.blue(`🥞 Creating ${projectName} with pancake stack...`));

    try {
        console.log(chalk.cyan('🧈 Creating Vite project...'));
        execSync(`npm create vite@latest ${projectName} -- --template react`, { stdio: 'inherit' });

        process.chdir(projectName);
        setupViteTailwind(true);

        console.log(chalk.green('🍴 Project created successfully!'));
        console.log(chalk.yellow('\n🍯 Starting development server...'));
        console.log(chalk.blue(`🌐 Your project will open at http://localhost:5173`));
        console.log(chalk.gray('💡 Press Ctrl+C to stop the server\n'));

        execSync('npm run dev', { stdio: 'inherit' });

    } catch (error) {
        console.log(chalk.red('❌ Something went wrong:'));
        console.log(error.message);
        process.exit(1);
    }
}

function initInCurrentFolder() {
    console.log(chalk.blue('🥞 Setting up pancake stack in current folder...'));

    if (!fs.existsSync('package.json')) {
        console.log(chalk.yellow('⚠️ No package.json found. Creating Vite project here...'));
        try {
            execSync('npm create vite@latest . -- --template react', { stdio: 'inherit' });
        } catch (error) {
            console.log(chalk.red('❌ Failed to create Vite project'));
            process.exit(1);
        }
    }

    try {
        setupViteTailwind(true);

        console.log(chalk.green('🍴 Setup complete in current folder!'));
        console.log(chalk.yellow('\n🍯 Starting development server...'));
        console.log(chalk.blue(`🌐 Your project will open at http://localhost:5173`));
        console.log(chalk.gray('💡 Press Ctrl+C to stop the server\n'));

        execSync('npm run dev', { stdio: 'inherit' });
    } catch (error) {
        console.log(chalk.red('❌ Something went wrong:'));
        console.log(error.message);
        process.exit(1);
    }
}

function installDependenciesOnly() {
    console.log(chalk.blue('🥞 Installing dependencies for existing project...'));

    if (!fs.existsSync('package.json')) {
        console.log(chalk.red('❌ No package.json found. Run this in a project folder.'));
        process.exit(1);
    }

    try {
        console.log(chalk.cyan('🧈 Running npm install...'));
        execSync('npm install', { stdio: 'inherit' });

        setupViteTailwind(false);
        console.log(chalk.green('🍴 Dependencies installed!'));
        console.log(chalk.gray('💡 Your existing files were not modified.'));

        // Auto-start development
        console.log(chalk.yellow('\n🍯 Starting development server...'));
        console.log(chalk.blue(`🌐 Your project will open at http://localhost:5173`));
        console.log(chalk.gray('💡 Press Ctrl+C to stop the server\n'));

        execSync('npm run dev', { stdio: 'inherit' });

    } catch (error) {
        console.log(chalk.red('❌ Something went wrong:'));
        console.log(error.message);
        process.exit(1);
    }
}

function setupViteTailwind(includeTemplateFiles) {

    console.log(chalk.cyan('🧈 Installing dependencies...'));

    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    const needsVite = !packageJson.dependencies?.react && !packageJson.devDependencies?.vite;
    const needsTailwind = !packageJson.dependencies?.tailwindcss && !packageJson.devDependencies?.tailwindcss;

    if (needsVite) {
        execSync('npm install', { stdio: 'inherit' });
    }

    // Tailwind CSS
    if (needsTailwind) {
        console.log(chalk.cyan('🎂 Installing Tailwind CSS...'));
        execSync('npm install tailwindcss @tailwindcss/vite', { stdio: 'inherit' });
    } else {
        console.log(chalk.gray('⏭️ Tailwind already installed, skipping...'));
    }

    // Install pancake essentials
    console.log(chalk.cyan('🍰 Installing pancake stack essentials...'));
    const essentials = ['react-router-dom', 'framer-motion'];

    const missingEssentials = essentials.filter(pkg =>
        !packageJson.dependencies?.[pkg] && !packageJson.devDependencies?.[pkg]
    );

    if (missingEssentials.length > 0) {
        execSync(`npm install ${missingEssentials.join(' ')}`, { stdio: 'inherit' });
        console.log(chalk.green(`🍯 Installed: ${missingEssentials.join(', ')}`));
    } else {
        console.log(chalk.gray('⏭️ Pancake essentials already installed, skipping...'));
    }

    // Vite Config Things
    console.log(chalk.cyan('🔧 Configuring Vite...'));

    const viteConfigPath = 'vite.config.js';
    let viteConfig;

    if (fs.existsSync(viteConfigPath)) {
        const existingConfig = fs.readFileSync(viteConfigPath, 'utf8');
        if (existingConfig.includes('@tailwindcss/vite') || existingConfig.includes('tailwindcss')) {
            console.log(chalk.gray('⏭️ Tailwind already in vite.config.js, skipping...'));
        } else {
            console.log(chalk.cyan('🥄 Adding Tailwind plugin to existing vite.config.js...'));

            let updatedConfig = existingConfig;

            if (!updatedConfig.includes('tailwindcss')) {
                const importMatch = updatedConfig.match(/(import.*from.*\n)/g);
                if (importMatch) {
                    const lastImport = importMatch[importMatch.length - 1];
                    updatedConfig = updatedConfig.replace(lastImport, lastImport + "import tailwindcss from '@tailwindcss/vite'\n");
                } else {
                    updatedConfig = "import tailwindcss from '@tailwindcss/vite'\n" + updatedConfig;
                }
            }

            if (updatedConfig.includes('plugins: [')) {
                updatedConfig = updatedConfig.replace(
                    /plugins:\s*\[([^\]]*)\]/,
                    (match, pluginsContent) => {
                        const cleanContent = pluginsContent.trim();
                        if (cleanContent && !cleanContent.endsWith(',')) {
                            return `plugins: [${cleanContent},\n    tailwindcss(),\n  ]`;
                        } else {
                            return `plugins: [${cleanContent}\n    tailwindcss(),\n  ]`;
                        }
                    }
                );
            } else {
                updatedConfig = updatedConfig.replace(
                    'export default defineConfig({',
                    'export default defineConfig({\n  plugins: [\n    tailwindcss(),\n  ],'
                );
            }

            fs.writeFileSync(viteConfigPath, updatedConfig);
            console.log(chalk.green('🍯 Added Tailwind plugin to vite.config.js'));
        }
    } else {
        // Full Vite Config if Needed
        viteConfig = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})`;

        fs.writeFileSync(viteConfigPath, viteConfig);
        console.log(chalk.green('🍯 Created vite.config.js with Tailwind plugin'));
    }

    const cssPath = './src/index.css';
    if (includeTemplateFiles || !fs.existsSync(cssPath)) {
        console.log(chalk.cyan('🎂 Setting up Tailwind CSS...'));
        const indexCSS = `@import "tailwindcss";`;
        fs.writeFileSync(cssPath, indexCSS);
        console.log(chalk.green('🍯 Updated src/index.css'));
    } else {
        console.log(chalk.gray('⏭️ Keeping existing src/index.css (add "@import \'tailwindcss\';" manually if needed)'));
    }

    // Template cuz why not
    // Hope you know how the Router works lol
    if (includeTemplateFiles) {
        console.log(chalk.cyan('🥄 Creating sample component...'));

        const appJSX = `import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './App.css'

function HomePage() {
  const [count, setCount] = useState(0)

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          🥞 Welcome to Pancake Stack!
        </h1>
        <p className="text-gray-600">Your delicious web development starter</p>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg mb-6"
        onClick={() => setCount((count) => count + 1)}
      >
        Count is {count}
      </motion.button>
      
      <div className="space-y-2 text-sm text-gray-600">
        <div>🧈 Vite + React</div>
        <div>🎂 Tailwind CSS</div>
        <div>🍰 Framer Motion</div>
        <div>🥄 React Router</div>
      </div>
    </motion.div>
  )
}

function AboutPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-6">About Pancake</h1>
      <div className="space-y-4 text-gray-600">
        <p>Your delicious web development (sort of) stack! 🥞</p>
        <p>Includes everything you need to build modern, beautiful, and interactive web applications.</p>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Stack includes:</h3>
          <ul className="text-sm space-y-1">
            <li>🧈 Vite for lightning-fast development</li>
            <li>🍫 React for component-based UI</li>
            <li>🎂 Tailwind CSS for utility-first styling</li>
            <li>🍰 Framer Motion for smooth animations</li>
            <li>🥄 React Router for navigation</li>
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-lg w-full mx-4">
          <nav className="flex justify-center gap-4 mb-8">
            <Link 
              to="/" 
              className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors font-medium"
            >
              About
            </Link>
          </nav>
          
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App`;

        fs.writeFileSync('./src/App.jsx', appJSX);
        fs.writeFileSync('./src/App.css', '/* Custom styles go here */');
        console.log(chalk.green('🍯 Created sample pancake component'));
    }
}