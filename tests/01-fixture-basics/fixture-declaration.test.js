// Step 1: Create a test file and declare a fixture
//
// A fixture groups related tests and binds them to a page URL.
// TestCafe navigates to the fixture's .page() URL before each test.

// --- Minimal fixture with a single test ---

fixture`Getting Started with TestCafe`
    .page`https://devexpress.github.io/testcafe/example/`;

test('Page loads successfully', async t => {
    // The fixture's .page URL is loaded automatically before this test runs.
    // We can verify we're on the right page by checking a known element.
    const header = await t.eval(() => document.title);

    await t.expect(header).ok('Page should have a title');
});
