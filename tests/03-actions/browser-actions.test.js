// Step 3: Implement test actions
//
// The TestController (t) provides chainable action methods that simulate
// user interactions: click, typeText, pressKey, hover, drag, and more.
// Actions wait for the target element to become visible and actionable.

import { Selector } from 'testcafe';

fixture`Browser Actions`
    .page`https://devexpress.github.io/testcafe/example/`;

const nameInput        = Selector('#developer-name');
const triedCheckbox    = Selector('#tried-test-cafe');
const submitButton     = Selector('#submit-button');
const populateButton   = Selector('#populate');
const commentsTextArea = Selector('#comments');
const macosRadio       = Selector('input[type=radio][value=MacOS]');
const interfaceSelect  = Selector('#preferred-interface');
const sliderHandle     = Selector('.ui-slider-handle');
const sliderTick       = Selector('.slider-value');
const results          = Selector('.result-content');

// --- typeText: typing into inputs ---

test('Type text into an input', async t => {
    await t
        .typeText(nameInput, 'Peter Parker')
        .expect(nameInput.value).eql('Peter Parker');
});

test('Replace text with { replace: true }', async t => {
    await t
        .typeText(nameInput, 'Bruce Wayne')
        .typeText(nameInput, 'Clark Kent', { replace: true })
        .expect(nameInput.value).eql('Clark Kent');
});

test('Type at a specific caret position', async t => {
    await t
        .typeText(nameInput, 'Paker')
        .typeText(nameInput, 'r', { caretPos: 2 })
        .expect(nameInput.value).eql('Parker');
});

// --- click: clicking elements ---

test('Click a checkbox', async t => {
    await t
        .expect(triedCheckbox.checked).notOk()
        .click(triedCheckbox)
        .expect(triedCheckbox.checked).ok();
});

test('Click a radio button', async t => {
    await t
        .click(macosRadio)
        .expect(macosRadio.checked).ok();
});

// --- pressKey: keyboard interactions ---

test('Use keyboard shortcuts', async t => {
    await t
        .typeText(nameInput, 'Peter Parker')
        .click(nameInput, { caretPos: 5 })
        .pressKey('backspace')
        .expect(nameInput.value).eql('Pete Parker')
        .pressKey('home right . delete delete delete')
        .expect(nameInput.value).eql('P. Parker');
});

// --- selectText: text selection ---

test('Select and delete text', async t => {
    await t
        .typeText(nameInput, 'Test Cafe')
        .selectText(nameInput, 7, 1)
        .pressKey('delete')
        .expect(nameInput.value).eql('Tfe');
});

// --- hover, dragToElement: mouse interactions ---

test('Drag slider to a new position', async t => {
    await t.click(triedCheckbox);

    const initialOffset = await sliderHandle.offsetLeft;

    await t
        .dragToElement(sliderHandle, sliderTick.withText('9'))
        .expect(sliderHandle.offsetLeft).gt(initialOffset);
});

// --- Select dropdown option ---

test('Pick an option from a select dropdown', async t => {
    const option = interfaceSelect.find('option');

    await t
        .click(interfaceSelect)
        .click(option.withText('Both'))
        .expect(interfaceSelect.value).eql('Both');
});

// --- setNativeDialogHandler: handle browser dialogs ---

test('Handle a native confirmation dialog', async t => {
    await t
        .setNativeDialogHandler(() => true)
        .click(populateButton);

    const dialogHistory = await t.getNativeDialogHistory();

    await t.expect(dialogHistory[0].text).eql('Reset information before proceeding?');
});

// --- wait: explicit waits ---

test('Use t.wait() for explicit delays', async t => {
    await t
        .typeText(commentsTextArea, 'First line')
        .wait(300)
        .typeText(commentsTextArea, '\nSecond line')
        .expect(commentsTextArea.value).contains('Second line');
});
