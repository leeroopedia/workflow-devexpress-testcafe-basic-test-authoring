#!/usr/bin/env node

/**
 * Verify that TestCafe is installed and the test files are accessible.
 *
 * Usage:
 *   node scripts/verify-setup.js
 */

const fs   = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function checkDependency(name) {
    try {
        require.resolve(name);
        console.log(`  [OK] ${name} is installed`);
        return true;
    } catch {
        console.log(`  [MISSING] ${name} — run "npm install" first`);
        return false;
    }
}

function checkDirectory(dir) {
    const fullPath = path.join(ROOT, dir);
    const exists   = fs.existsSync(fullPath);

    if (exists) {
        const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.test.js'));
        console.log(`  [OK] ${dir} (${files.length} test file(s))`);
    } else {
        console.log(`  [MISSING] ${dir}`);
    }

    return exists;
}

console.log('\n=== TestCafe Basic Test Authoring — Setup Verification ===\n');

console.log('Dependencies:');
const depsOk = checkDependency('testcafe');

console.log('\nTest directories:');
const dirs = [
    'tests/01-fixture-basics',
    'tests/02-selectors',
    'tests/03-actions',
    'tests/04-assertions',
    'tests/05-page-object-model',
];
const dirsOk = dirs.every(checkDirectory);

console.log('');
if (depsOk && dirsOk) {
    console.log('All checks passed. Run tests with:\n');
    console.log('  npx testcafe chrome:headless tests/\n');
} else {
    console.log('Some checks failed. See details above.\n');
    process.exitCode = 1;
}
