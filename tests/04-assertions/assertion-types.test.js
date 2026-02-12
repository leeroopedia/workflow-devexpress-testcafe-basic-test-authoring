// Step 4: Add assertions
//
// t.expect(actual) returns an Assertion object with chainable methods.
// When the actual value is a Selector property, TestCafe uses the Smart
// Assertion Query Mechanism — automatically retrying until the assertion
// passes or the timeout expires.

import { Selector } from 'testcafe';

fixture`Assertion Types`
    .page`https://devexpress.github.io/testcafe/example/`;

const nameInput       = Selector('#developer-name');
const checkboxes      = Selector('input[type="checkbox"]');
const radioButtons    = Selector('input[type="radio"]');
const triedCheckbox   = checkboxes.filter('#tried-test-cafe');
const commentsArea    = Selector('#comments');
const interfaceSelect = Selector('#preferred-interface');
const submitButton    = Selector('#submit-button');
const sliderHandle    = Selector('.ui-slider-handle');
const sliderTick      = Selector('.slider-value');

// --- Equality ---

test('.eql() and .notEql() — deep equality', async t => {
    await t
        .typeText(nameInput, 'Peter Parker')
        .expect(nameInput.value).eql('Peter Parker')
        .expect(nameInput.value).notEql('Bruce Wayne');
});

// --- Truthiness ---

test('.ok() and .notOk() — truthy/falsy checks', async t => {
    await t
        .expect(triedCheckbox.checked).notOk('checkbox starts unchecked')
        .click(triedCheckbox)
        .expect(triedCheckbox.checked).ok('checkbox is checked after click');
});

// --- String containment ---

test('.contains() and .notContains()', async t => {
    await t
        .typeText(nameInput, 'Peter Parker')
        .expect(nameInput.value).contains('Peter')
        .expect(nameInput.value).notContains('Potter');
});

// --- Type checking ---

test('.typeOf() and .notTypeOf()', async t => {
    await t
        .expect(submitButton.getStyleProperty('width')).typeOf('string', '"width" is a string')
        .expect(submitButton.offsetWidth).notTypeOf('string', '"offsetWidth" is not a string');
});

// --- Numeric comparisons ---

test('.gt(), .gte(), .lt(), .lte()', async t => {
    await t
        .expect(checkboxes.count).gte(6, 'at least six checkboxes')
        .expect(radioButtons.count).lte(3, 'at most three radio buttons')
        .expect(checkboxes.count).gt(0, 'more than zero checkboxes');

    const initialOffset = await sliderHandle.offsetLeft;

    await t
        .click(triedCheckbox)
        .dragToElement(sliderHandle, sliderTick.withText('9'))
        .expect(sliderHandle.offsetLeft).gt(initialOffset, 'slider moved right');
});

// --- Range checks ---

test('.within() and .notWithin()', async t => {
    await t
        .expect(interfaceSelect.childElementCount).within(0, 5, 'option count in range')
        .expect(interfaceSelect.find('option').count).notWithin(10, 20, 'options not in 10-20 range');
});

// --- Regex matching ---

test('.match() and .notMatch()', async t => {
    await t
        .typeText(nameInput, 'Peter Parker')
        .expect(nameInput.value).match(/^Peter/, 'starts with Peter')
        .expect(nameInput.value).notMatch(/^Bruce/, 'does not start with Bruce');
});

// --- Custom timeout ---

test('Assertion with custom timeout', async t => {
    await t
        .typeText(nameInput, 'Delayed check')
        .expect(nameInput.value).eql('Delayed check', { timeout: 5000 });
});
