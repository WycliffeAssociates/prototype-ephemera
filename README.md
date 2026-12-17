# Greek Words for Translators (GWT)

The site behind gwt.bibleineverylanguage.org. Built with React and Vite.

## Developing
- `npm ci` to install
- Copy `.env.example` to `.env.local` and fill it in (git ignores `.env.local`)
- `npm start` to run the dev server on port 3000
- `npm run build` to type-check and build into `dist`
- `npm test` to run the tests

## Settings
Set these as environment variables or in a `.env` file. They are read when the site is built or the dev server starts, and **their values end up in the public JavaScript, so never put a secret in them**.

Needed to build:
- `VITE_FEEDBACK_HANDLER_URL`: where missing morphology reports are sent
- `VITE_FEEDBACK_HANDLER_KEY`: the function key for `MissingHandler`, from the `WAGWTFeedbackHandler-flex` function app. Use this function's own key, never a host or master key, because visitors can read it

`npm run build` fails if either is missing. The dev server runs without them, but doesn't send reports.

Optional:
- `VITE_APP_GET_BOOKS_FROM_REPO`: currently has no effect on the site. Setting it to `true` makes `OsisEnUlbAccessor` load books from the dummy backend on `localhost:8080`, but the site now uses `WacsXmlAccessor` instead
- `NODE_DEBUG`: turns on debug logging in the `util` package, which `proskomma` uses. Leave it unset for production builds

To expose another variable, give it a `VITE_` prefix or add it by name to `define` in `vite.config.ts`. Don't pass the whole environment through, because that publishes every variable on the build machine.

## Missing morphology reports
When a word's morphology file can't be loaded, the site reports the word to the `WAGWTFeedbackHandler-flex` function app ([GWTFeedbackHandler](https://github.com/WycliffeAssociates/GWTFeedbackHandler)). The URL and key are build settings, described above.
