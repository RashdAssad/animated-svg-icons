/**
 * Setup Verification Script
 * Checks if development environment is properly configured
 */

const fs = require('fs');
const path = require('path');

const checks = {
  passed: [],
  failed: [],
  warnings: [],
};

function checkFile(filePath, description) {
  const fullPath = path.join(__dirname, '..', filePath);
  if (fs.existsSync(fullPath)) {
    checks.passed.push(`✅ ${description}`);
    return true;
  } else {
    checks.failed.push(`❌ ${description} - File not found: ${filePath}`);
    return false;
  }
}

function checkDirectory(dirPath, description) {
  const fullPath = path.join(__dirname, '..', dirPath);
  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory()) {
    checks.passed.push(`✅ ${description}`);
    return true;
  } else {
    checks.failed.push(`❌ ${description} - Directory not found: ${dirPath}`);
    return false;
  }
}

function checkPackageJson() {
  const packagePath = path.join(__dirname, '..', 'package.json');
  if (!fs.existsSync(packagePath)) {
    checks.failed.push('❌ package.json not found');
    return;
  }

  const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

  // Check dependencies
  const requiredDeps = ['react', 'react-dom', 'gsap'];
  requiredDeps.forEach((dep) => {
    if (pkg.dependencies && pkg.dependencies[dep]) {
      checks.passed.push(`✅ Dependency: ${dep}`);
    } else {
      checks.failed.push(`❌ Missing dependency: ${dep}`);
    }
  });

  // Check dev dependencies
  const requiredDevDeps = [
    '@playwright/test',
    'eslint',
    'prettier',
    'typescript',
    'vite',
  ];
  requiredDevDeps.forEach((dep) => {
    if (pkg.devDependencies && pkg.devDependencies[dep]) {
      checks.passed.push(`✅ Dev Dependency: ${dep}`);
    } else {
      checks.failed.push(`❌ Missing dev dependency: ${dep}`);
    }
  });

  // Check scripts
  const requiredScripts = ['dev', 'build', 'test', 'lint', 'format'];
  requiredScripts.forEach((script) => {
    if (pkg.scripts && pkg.scripts[script]) {
      checks.passed.push(`✅ Script: ${script}`);
    } else {
      checks.failed.push(`❌ Missing script: ${script}`);
    }
  });
}

console.log('🔍 Verifying Development Environment Setup...\n');

// Check configuration files
console.log('📄 Configuration Files:');
checkFile('package.json', 'package.json');
checkFile('vite.config.ts', 'Vite configuration');
checkFile('tsconfig.json', 'TypeScript configuration');
checkFile('tsconfig.node.json', 'TypeScript Node configuration');
checkFile('.eslintrc.json', 'ESLint configuration');
checkFile('.prettierrc', 'Prettier configuration');
checkFile('playwright.config.ts', 'Playwright configuration');
checkFile('.gitignore', 'Git ignore file');

// Check directories
console.log('\n📁 Directory Structure:');
checkDirectory('src', 'Source directory');
checkDirectory('src/components', 'Components directory');
checkDirectory('src/animations', 'Animations directory');
checkDirectory('src/utils', 'Utils directory');
checkDirectory('src/styles', 'Styles directory');
checkDirectory('src/demos', 'Demos directory');
checkDirectory('public/icons', 'Icons directory');
checkDirectory('tests', 'Tests directory');

// Check utility files
console.log('\n🛠 Utility Files:');
checkFile('src/utils/gsap-config.ts', 'GSAP configuration');
checkFile('src/utils/performance.ts', 'Performance utilities');

// Check documentation
console.log('\n📚 Documentation:');
checkFile('DEV_SETUP.md', 'Development setup guide');
checkFile('MASTER_PLAN_7_STEPS.md', 'Master plan');

// Check VS Code settings
console.log('\n💻 VS Code Configuration:');
checkFile('.vscode/settings.json', 'VS Code settings');
checkFile('.vscode/extensions.json', 'VS Code extensions');

// Check package.json details
console.log('\n📦 Package Configuration:');
checkPackageJson();

// Check node_modules
console.log('\n📚 Installation Status:');
if (fs.existsSync(path.join(__dirname, '..', 'node_modules'))) {
  checks.passed.push('✅ node_modules installed');
} else {
  checks.warnings.push('⚠️  node_modules not found - Run: npm install');
}

// Print summary
console.log('\n' + '='.repeat(60));
console.log('📊 VERIFICATION SUMMARY');
console.log('='.repeat(60));

if (checks.passed.length > 0) {
  console.log(`\n✅ Passed: ${checks.passed.length}`);
}

if (checks.warnings.length > 0) {
  console.log(`\n⚠️  Warnings: ${checks.warnings.length}`);
  checks.warnings.forEach((w) => console.log(w));
}

if (checks.failed.length > 0) {
  console.log(`\n❌ Failed: ${checks.failed.length}`);
  checks.failed.forEach((f) => console.log(f));
}

console.log('\n' + '='.repeat(60));

if (checks.failed.length === 0) {
  console.log('🎉 Setup verification complete! Environment is ready.');
  console.log('\nNext steps:');
  console.log('  1. Run: npm install (if not already done)');
  console.log('  2. Run: npm run dev');
  console.log('  3. Start building animations!');
  process.exit(0);
} else {
  console.log('⚠️  Setup incomplete. Please fix the issues above.');
  process.exit(1);
}
