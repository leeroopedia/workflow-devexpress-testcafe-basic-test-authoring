#!/usr/bin/env node

/**
 * Run tests for a specific workflow step.
 *
 * Usage:
 *   node scripts/run-step.js <step-number> [browser]
 *
 * Examples:
 *   node scripts/run-step.js 1                  # Run step 1 in chrome:headless
 *   node scripts/run-step.js 3 firefox           # Run step 3 in Firefox
 *   node scripts/run-step.js 5 chrome:headless   # Run step 5 in headless Chrome
 */

const { execSync } = require('child_process');
const path         = require('path');
const fs           = require('fs');

const STEPS = {
    1: { dir: '01-fixture-basics',     name: 'Create test file and declare fixture' },
    2: { dir: '02-selectors',          name: 'Define element selectors' },
    3: { dir: '03-actions',            name: 'Implement test actions' },
    4: { dir: '04-assertions',         name: 'Add assertions' },
    5: { dir: '05-page-object-model',  name: 'Apply Page Object Model' },
};

const stepNum = parseInt(process.argv[2], 10);
const browser = process.argv[3] || 'chrome:headless';

if (!STEPS[stepNum]) {
    console.error('Usage: node scripts/run-step.js <step-number> [browser]');
    console.error('');
    console.error('Available steps:');
    for (const [num, info] of Object.entries(STEPS)) {
        console.error(`  ${num}. ${info.name}`);
    }
    process.exit(1);
}

const step     = STEPS[stepNum];
const testDir  = path.resolve(__dirname, '..', 'tests', step.dir);

if (!fs.existsSync(testDir)) {
    console.error(`Test directory not found: ${testDir}`);
    process.exit(1);
}

console.log(`\n=== Step ${stepNum}: ${step.name} ===`);
console.log(`Browser: ${browser}`);
console.log(`Tests:   ${testDir}\n`);

try {
    execSync(`npx testcafe ${browser} "${testDir}"`, {
        stdio: 'inherit',
        cwd:   path.resolve(__dirname, '..'),
    });
} catch (err) {
    process.exit(err.status || 1);
}
