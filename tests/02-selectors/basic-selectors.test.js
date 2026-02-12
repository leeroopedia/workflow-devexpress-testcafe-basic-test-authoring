// Step 2: Define element selectors
//
// Selector() creates a lazy, re-executable query that targets DOM elements.
// Selectors accept CSS selector strings and support chaining for filtering
// and traversal.

import { Selector } from 'testcafe';

fixture`Basic Selectors`
    .page`https://devexpress.github.io/testcafe/example/`;

// --- CSS selector strings ---

test('Select by ID', async t => {
    const nameInput = Selector('#developer-name');

    await t.expect(nameInput.exists).ok();
});

test('Select by class', async t => {
    const resultContent = Selector('.result-content');

    // The result area exists in the DOM even before submission.
    await t.expect(resultContent.exists).ok();
});

test('Select by tag and attribute', async t => {
    const radioButtons = Selector('input[type="radio"]');

    // There are multiple radio buttons on the page.
    await t.expect(radioButtons.count).gte(1);
});

// --- Chained filtering ---

test('Filter with .withText()', async t => {
    const label = Selector('label');
    const remoteLabel = label.withText('Support for testing on remote devices');

    await t.expect(remoteLabel.exists).ok();
});

test('Filter with .nth()', async t => {
    const checkboxes = Selector('input[type="checkbox"]');
    const firstCheckbox = checkboxes.nth(0);

    await t.expect(firstCheckbox.exists).ok();
});

test('Filter with .withAttribute()', async t => {
    const macosRadio = Selector('input').withAttribute('type', 'radio').withAttribute('value', 'MacOS');

    await t.expect(macosRadio.exists).ok();
});

// --- Traversal ---

test('Traverse with .find()', async t => {
    const form = Selector('form');
    const nameInsideForm = form.find('#developer-name');

    await t.expect(nameInsideForm.exists).ok();
});

test('Traverse with .parent()', async t => {
    const nameInput = Selector('#developer-name');
    const parentForm = nameInput.parent('form');

    await t.expect(parentForm.exists).ok();
});

// --- Property accessors ---

test('Read element properties', async t => {
    const nameInput = Selector('#developer-name');

    await t
        .typeText(nameInput, 'TestCafe')
        .expect(nameInput.value).eql('TestCafe')
        .expect(nameInput.tagName).eql('input')
        .expect(nameInput.visible).ok();
});
