// Page Object Model: Example Page
//
// Encapsulates selectors for the TestCafe example page into a reusable class.
// Page objects expose Selector properties — not raw CSS strings — so tests
// read clearly and maintenance is centralized.

import { Selector } from 'testcafe';

const label = Selector('label');

class Feature {
    constructor (text) {
        this.label    = label.withText(text);
        this.checkbox = this.label.find('input[type=checkbox]');
    }
}

class ExamplePage {
    constructor () {
        // Form inputs
        this.nameInput             = Selector('#developer-name');
        this.triedTestCafeCheckbox = Selector('#tried-test-cafe');
        this.populateButton        = Selector('#populate');
        this.submitButton          = Selector('#submit-button');
        this.commentsTextArea      = Selector('#comments');
        this.macOSRadioButton      = Selector('input[type=radio][value=MacOS]');

        // Results area
        this.results = Selector('.result-content');

        // Feature checkboxes (composed sub-objects)
        this.featureList = [
            new Feature('Support for testing on remote devices'),
            new Feature('Re-using existing JavaScript code for testing'),
            new Feature('Easy embedding into a Continuous integration system'),
        ];

        // Slider component
        this.slider = {
            handle: Selector('.ui-slider-handle'),
            tick:   Selector('.slider-value'),
        };

        // Interface select dropdown
        this.interfaceSelect       = Selector('#preferred-interface');
        this.interfaceSelectOption = this.interfaceSelect.find('option');
    }
}

export default new ExamplePage();
