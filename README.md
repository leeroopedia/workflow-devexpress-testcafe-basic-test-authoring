# TestCafe Basic Test Authoring

> A step-by-step guide with runnable examples for writing end-to-end browser tests using DevExpress TestCafe.

## Overview

### What is this?

This repository walks you through the process of authoring automated browser tests with [TestCafe](https://testcafe.io/). It starts from the simplest fixture declaration and progresses through selectors, user actions, assertions, and the Page Object Model pattern — each step in its own directory with annotated, runnable examples.

### Why use this?

Writing your first end-to-end test can be daunting: fixture setup, element targeting, simulating clicks and keystrokes, and verifying outcomes each involve their own API surface. This repository isolates each concern into a focused set of examples so you can learn and reference them independently, rather than untangling everything from a single monolithic test file.

### When to use this?

Use this when you need to:

- Write your first TestCafe test for a web application
- Understand how TestCafe's Selector, TestController, and assertion APIs work
- Adopt the Page Object Model pattern for maintainable test suites
- Reference working examples of specific TestCafe features (drag, dialogs, keyboard shortcuts, etc.)

**Example use cases:**
- A QA engineer setting up e2e tests for a new web project
- A developer adding regression tests to an existing application
- A team standardizing on a test authoring pattern across multiple projects

---

## Quick Start

### Prerequisites

- **Node.js** 16+ (LTS recommended)
- **A supported browser** installed locally (Chrome, Firefox, or Edge)
  - For headless CI environments, Chrome is sufficient

### Installation

```bash
git clone https://github.com/leeroopedia/workflow-devexpress-testcafe-basic-test-authoring.git
cd workflow-devexpress-testcafe-basic-test-authoring
npm install
```

### Basic Usage

```bash
# Run all examples in headless Chrome
npm run test:all:headless

# Run a single step (e.g., step 3: browser actions)
npm run test:step3

# Run all examples in a visible browser
npm test

# Run a specific step with a specific browser
node scripts/run-step.js 2 firefox
```

---

## Project Structure

```
workflow-devexpress-testcafe-basic-test-authoring/
├── README.md
├── package.json
├── .testcaferc.js                          # Default TestCafe configuration
├── .gitignore
├── tests/
│   ├── 01-fixture-basics/                  # Step 1: Fixtures and hooks
│   │   ├── fixture-declaration.test.js
│   │   ├── multiple-fixtures.test.js
│   │   └── fixture-hooks.test.js
│   ├── 02-selectors/                       # Step 2: Selector API
│   │   └── basic-selectors.test.js
│   ├── 03-actions/                         # Step 3: TestController actions
│   │   └── browser-actions.test.js
│   ├── 04-assertions/                      # Step 4: Assertion API
│   │   └── assertion-types.test.js
│   └── 05-page-object-model/              # Step 5: Page Object pattern
│       ├── page-objects/
│       │   └── example-page.js
│       └── page-object-tests.test.js
├── scripts/
│   ├── run-step.js                         # Run tests for a single step
│   └── verify-setup.js                     # Check installation and file structure
└── docs/
    └── step-reference.md                   # Quick-reference for each step
```

**Why this structure?** Tests are organized by workflow step (numbered directories) so each concept is isolated and can be run independently. This mirrors how someone would learn the API incrementally — fixture basics first, then selectors, then actions, then assertions, and finally the Page Object Model that ties it all together.

---

## Configuration

The `.testcaferc.js` file provides default settings for all test runs.

### Key Parameters

| Parameter | Description | Default |
|-----------|-------------|---------|
| `browsers` | Browser to use when none is specified on the CLI | `chrome:headless` |
| `selectorTimeout` | Max time (ms) to wait for a selector to resolve | `10000` |
| `assertionTimeout` | Max time (ms) to retry a smart assertion | `3000` |
| `pageLoadTimeout` | Max time (ms) to wait for page navigation | `3000` |
| `screenshots.takeOnFails` | Capture a screenshot on test failure | `true` |
| `stopOnFirstFail` | Stop the run after the first failure | `false` |

Override any setting via CLI flags:

```bash
npx testcafe chrome tests/ --selector-timeout 15000 --assertion-timeout 5000
```

---

## Detailed Usage

### Step-by-Step Guide

#### Step 1 — Create test file and declare fixture

A **fixture** groups related tests and sets the starting URL. TestCafe navigates to this URL before each test.

```js
fixture`My First Fixture`
    .page`https://example.com`;

test('Page loads', async t => {
    // test body
});
```

Run: `npm run test:step1`

#### Step 2 — Define element selectors

**Selector()** creates lazy, auto-retrying DOM queries. Chain `.withText()`, `.find()`, `.nth()`, `.withAttribute()` for precise targeting.

```js
import { Selector } from 'testcafe';

const submitBtn = Selector('#submit-button');
const labels    = Selector('label').withText('Remote');
```

Run: `npm run test:step2`

#### Step 3 — Implement test actions

The **TestController** (`t`) provides chainable actions: `click`, `typeText`, `pressKey`, `hover`, `dragToElement`, `selectText`, `setNativeDialogHandler`, and more.

```js
test('Fill a form', async t => {
    await t
        .typeText('#name', 'Alice')
        .click('#submit');
});
```

Run: `npm run test:step3`

#### Step 4 — Add assertions

`t.expect(actual)` returns an assertion with methods: `eql`, `ok`, `contains`, `gt`, `within`, `match`, and their negations. Assertions on Selector properties automatically retry.

```js
await t
    .expect(Selector('#name').value).eql('Alice')
    .expect(Selector('.items').count).gt(0);
```

Run: `npm run test:step4`

#### Step 5 — Apply the Page Object Model

Encapsulate selectors in a class, export a singleton, and import it in tests. When UI changes, update selectors in one place.

```js
// page-objects/example-page.js
import { Selector } from 'testcafe';

class ExamplePage {
    constructor() {
        this.nameInput    = Selector('#developer-name');
        this.submitButton = Selector('#submit-button');
    }
}
export default new ExamplePage();

// tests
import page from './page-objects/example-page';

test('Submit form', async t => {
    await t
        .typeText(page.nameInput, 'Alice')
        .click(page.submitButton);
});
```

Run: `npm run test:step5`

### Advanced Options

```bash
# Run in multiple browsers simultaneously
npx testcafe "chrome,firefox" tests/

# Run with concurrency (parallel browser instances)
npx testcafe chrome tests/ --concurrency 3

# Generate a JSON report
npx testcafe chrome:headless tests/ --reporter json:report.json

# Record video of test runs
npx testcafe chrome tests/ --video ./videos
```

---

## Development

### Running Tests

```bash
# All tests, headless
npm run test:all:headless

# Specific step
node scripts/run-step.js 1
node scripts/run-step.js 3 firefox

# Verify installation
npm run verify
```

### Adding New Tests

1. Create a new `.test.js` file in the appropriate `tests/0X-*` directory
2. Follow the existing patterns for fixture declaration and imports
3. Run the step to verify: `node scripts/run-step.js <step-number>`

---

## References

- [TestCafe Documentation](https://testcafe.io/documentation/402635/getting-started)
- [TestCafe API Reference](https://testcafe.io/documentation/402632/reference)
- [TestCafe GitHub Repository](https://github.com/DevExpress/testcafe)
- [TestCafe Example Page](https://devexpress.github.io/testcafe/example/) (used by all tests in this repo)

---

## License

MIT
