// Step 1 (continued): Multiple fixtures in a single file
//
// A test file can contain multiple fixtures, each pointing to a different page
// or grouping tests by feature area.

import { Selector } from 'testcafe';

// --- First fixture: Example page ---

fixture`Example Page - Header`
    .page`https://devexpress.github.io/testcafe/example/`;

test('Page has a header', async t => {
    const header = Selector('header');

    await t.expect(header.exists).ok('Page should have a header element');
});

test('Page has a form', async t => {
    const form = Selector('form');

    await t.expect(form.exists).ok('Page should have a form element');
});

// --- Second fixture: Same page, different concern ---

fixture`Example Page - Form Fields`
    .page`https://devexpress.github.io/testcafe/example/`;

test('Name input field exists', async t => {
    const nameInput = Selector('#developer-name');

    await t.expect(nameInput.exists).ok('Name input should be present');
});
