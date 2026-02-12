# Step Reference

Quick-reference for each step in the Basic Test Authoring workflow.

---

## Step 1: Create test file and declare fixture

| Concept | API |
|---------|-----|
| Declare fixture | `` fixture`Name`.page`URL` `` |
| Before all | `.before(async ctx => { ... })` |
| After all | `.after(async ctx => { ... })` |
| Before each | `.beforeEach(async t => { ... })` |
| After each | `.afterEach(async t => { ... })` |

---

## Step 2: Define element selectors

| Method | Purpose | Example |
|--------|---------|---------|
| `Selector(css)` | Create selector | `Selector('#id')` |
| `.withText(str)` | Filter by text content | `Selector('label').withText('Name')` |
| `.withAttribute(name, value)` | Filter by attribute | `Selector('input').withAttribute('type', 'radio')` |
| `.nth(index)` | Pick by index | `Selector('li').nth(2)` |
| `.find(css)` | Descendant search | `Selector('form').find('input')` |
| `.parent(css)` | Ancestor traversal | `Selector('#id').parent('div')` |
| `.filter(css)` | Filter current set | `Selector('input').filter('[type=text]')` |
| `.count` | Number of matches | `await Selector('li').count` |
| `.exists` | Whether any match exists | `await Selector('#id').exists` |
| `.value` | Input value | `await Selector('#name').value` |
| `.innerText` | Text content | `await Selector('h1').innerText` |
| `.visible` | Visibility | `await Selector('#id').visible` |

---

## Step 3: Implement test actions

| Action | Signature | Notes |
|--------|-----------|-------|
| `click` | `t.click(selector, options?)` | Waits for element |
| `doubleClick` | `t.doubleClick(selector, options?)` | |
| `rightClick` | `t.rightClick(selector, options?)` | |
| `typeText` | `t.typeText(selector, text, options?)` | `{ replace: true }` to clear first |
| `pressKey` | `t.pressKey(keys)` | Space-separated key names |
| `selectText` | `t.selectText(selector, start, end)` | For input/textarea |
| `hover` | `t.hover(selector, options?)` | |
| `drag` | `t.drag(selector, offsetX, offsetY)` | |
| `dragToElement` | `t.dragToElement(src, dest, options?)` | |
| `navigateTo` | `t.navigateTo(url)` | |
| `wait` | `t.wait(ms)` | Explicit delay |
| `setNativeDialogHandler` | `t.setNativeDialogHandler(fn)` | Alert/confirm/prompt |
| `getNativeDialogHistory` | `await t.getNativeDialogHistory()` | Returns dialog info |
| `maximizeWindow` | `t.maximizeWindow()` | |
| `resizeWindow` | `t.resizeWindow(w, h)` | |

---

## Step 4: Add assertions

| Method | Checks |
|--------|--------|
| `.eql(expected)` | Deep equality |
| `.notEql(expected)` | Not equal |
| `.ok()` | Truthy |
| `.notOk()` | Falsy |
| `.contains(str)` | String/array containment |
| `.notContains(str)` | No containment |
| `.typeOf(type)` | `typeof` check |
| `.notTypeOf(type)` | Not type |
| `.gt(value)` | Greater than |
| `.gte(value)` | Greater or equal |
| `.lt(value)` | Less than |
| `.lte(value)` | Less or equal |
| `.within(min, max)` | In range |
| `.notWithin(min, max)` | Outside range |
| `.match(regex)` | Regex match |
| `.notMatch(regex)` | No regex match |

All assertion methods accept an optional message string and an `{ timeout: ms }` options object.

---

## Step 5: Page Object Model

```
page-objects/
  example-page.js    ← Selector properties in a class

tests/
  my-test.test.js    ← import page from './page-objects/example-page'
```

Guidelines:
- Expose **Selector** properties, not raw CSS strings
- Export a **singleton** instance (`export default new Page()`)
- Keep action logic in tests; page objects hold element references
- Compose page objects from smaller component objects for complex pages
