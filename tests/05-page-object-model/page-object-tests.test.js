// Step 5: Apply the Page Object Model
//
// Import the page object instead of declaring selectors inline.
// Tests become shorter, more readable, and easier to maintain —
// if a selector changes, update it in one place.

import page from './page-objects/example-page';

fixture`Page Object Model`
    .page`https://devexpress.github.io/testcafe/example/`;

test('Type and verify using page object selectors', async t => {
    await t
        .typeText(page.nameInput, 'Peter')
        .typeText(page.nameInput, 'Paker', { replace: true })
        .typeText(page.nameInput, 'r', { caretPos: 2 })
        .expect(page.nameInput.value).eql('Parker');
});

test('Click feature labels and verify checkbox state', async t => {
    for (const feature of page.featureList) {
        await t
            .click(feature.label)
            .expect(feature.checkbox.checked).ok();
    }
});

test('Interact with the slider', async t => {
    const initialOffset = await page.slider.handle.offsetLeft;

    await t
        .click(page.triedTestCafeCheckbox)
        .dragToElement(page.slider.handle, page.slider.tick.withText('9'))
        .expect(page.slider.handle.offsetLeft).gt(initialOffset);
});

test('Select a dropdown option', async t => {
    await t
        .click(page.interfaceSelect)
        .click(page.interfaceSelectOption.withText('Both'))
        .expect(page.interfaceSelect.value).eql('Both');
});

test('Fill and submit a complete form', async t => {
    await t
        .typeText(page.nameInput, 'Bruce Wayne')
        .click(page.macOSRadioButton)
        .click(page.triedTestCafeCheckbox)
        .typeText(page.commentsTextArea, 'TestCafe is awesome!')
        .click(page.submitButton)
        .expect(page.results.innerText).contains('Bruce Wayne');
});
