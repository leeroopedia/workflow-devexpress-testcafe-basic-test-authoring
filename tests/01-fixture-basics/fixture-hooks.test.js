// Step 1 (continued): Fixture-level hooks
//
// Fixtures support lifecycle hooks for setup and teardown:
//   .before(fn)      - runs once before all tests in the fixture (fixture context)
//   .after(fn)       - runs once after all tests in the fixture (fixture context)
//   .beforeEach(fn)  - runs before each test (test controller)
//   .afterEach(fn)   - runs after each test (test controller)

import { Selector } from 'testcafe';

fixture`Fixture with Hooks`
    .page`https://devexpress.github.io/testcafe/example/`
    .before(async ctx => {
        // Runs once before all tests in this fixture.
        // Use the fixture context (ctx) to share data between hooks and tests.
        ctx.timestamp = new Date().toISOString();
    })
    .beforeEach(async t => {
        // Runs before each test. Receives the test controller (t).
        // Useful for setting up a consistent starting state.
        await t.maximizeWindow();
    })
    .afterEach(async t => {
        // Runs after each test. Good for cleanup or logging.
        // The test controller is still available here.
    })
    .after(async ctx => {
        // Runs once after all tests in this fixture complete.
        // Access shared context data set in .before().
    });

test('First test has access to fixture context', async t => {
    const nameInput = Selector('#developer-name');

    await t
        .typeText(nameInput, 'Alice')
        .expect(nameInput.value).eql('Alice');
});

test('Second test starts with a clean page', async t => {
    const nameInput = Selector('#developer-name');

    // Because .page reloads before each test, the input is empty again.
    await t.expect(nameInput.value).eql('');
});
