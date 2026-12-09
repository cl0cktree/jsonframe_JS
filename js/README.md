# move.js ES6 / no-jQuery migration

## Files
- `native-dom.js`: dependency-free native DOM facade for the exact jQuery subset used by the uploaded file. It uses browser APIs (`querySelectorAll`, `addEventListener`, `fetch`, `classList`, `style`, Web Animations API). It does **not** load or require jQuery.
- `weather-effects.js`: original bubble and weather canvas renderers, kept separate from application/navigation logic.
- `move-core.js`: URL/data setup, header/footer, navigation, page builders, modal/portfolio interactions, clock, slideshow, and responsive UI.

## Include order
Load these as classic scripts in this order, preferably with `defer`:

```html
<script defer src="/js/native-dom.js"></script>
<script defer src="/js/weather-effects.js"></script>
<script defer src="/js/move-core.js"></script>
```

Do not add `type="module"` to these three tags: the original site has global function dependencies and inline/other scripts may call the historical function names. The files use ES6-compatible browser JavaScript while deliberately preserving those globals.

## Important integration requirements
1. Keep the existing CSS, HTML structure, `/data/*.json`, `/cover/cover.html`, `/sub/*.html`, image assets and URL paths available.
2. The source references `PageSummon` and several page/modal behaviors supplied elsewhere in the site. Those external scripts must remain loaded before `move-core.js`.
3. The code selects its JSON base URL from the current hostname/path. Verify each production/staging hostname against `select_url()`.
4. Test the home page and all five sub-pages, desktop and mobile navigation, portfolio modal/focus handling, slide controls/touch gestures, resize behavior, weather rendering and browser history after deployment.

## Migration and compatibility notes
- The historical function and variable names are preserved where possible, including names such as `mainSommon` and `introSommon`, to avoid breaking references in other site scripts.
- `native-dom.js` intentionally provides a small `$` facade with only the methods observed in the uploaded source. It is not jQuery and no jQuery script is needed. Keeping the facade minimizes risk while the application code is converted away from the jQuery dependency.
- The source contains repeated weather renderers with different image files, particle counts, dimensions and movement directions. They are retained individually rather than flattened into a generic renderer.
- jQuery's `.animate()` is represented with the Web Animations API and a CSS-transition fallback. Pixel values and completion timing can differ slightly from jQuery's animation engine; review visual timing in the target browsers.
- JSON/HTML loading uses `fetch()`. The hosting server must permit same-origin requests and return valid JSON/HTML.
- The old source includes legacy browser branches (IE/Trident/EdgeHTML). Modern ES6 browser support is the target; Internet Explorer does not support this migration.
- Because no live site HTML/CSS/data bundle was provided, this is a source-level migration and syntax validation, not a full end-to-end browser acceptance test.
