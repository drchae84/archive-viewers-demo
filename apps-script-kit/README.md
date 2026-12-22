# Apply the Future Design Workshop look to the live Apps Script web apps

The connectors can't edit Apps Script projects, so these are the changes to paste into the
real web apps (Extensions → Apps Script in each sheet). The same changes are already in the
demo pages on GitHub (`video/index.html`, `research/index.html`), which you can compare against.

The demo's Research viewer has since been redesigned for process videos and screenshots, so step 2's
styles match the older book reader in the Apps Script project, not `research/index.html`.

Do this in the viewer's HTML file in **each** project (Talks sheet and Research sheet):

1. **Font.** Replace the Google Fonts `<link>` (Space Grotesk) with:

   ```html
   <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap" rel="stylesheet">
   ```

   In the CSS, change every `"Space Grotesk"` to `"Inter Tight"` (the `--display`, `--headline`
   and `--ui` variables).

2. **Colours and buttons.** Paste all of `fdw-theme.css` just before `</style>`.

3. **Header text.** Change the small kicker above the title to `Future Design Workshop`, and the
   page `<title>` / `<h1>` to `Talks Archive` (video) or `Research Archive` (research).

4. **Talks only: theme order.** Replace the `termOf` function with `termOf.js`. With it, a
   Term of `1 Hybrid Hand` sorts first and shows as "Hybrid Hand".

5. **Deploy.** Choose Deploy → Manage deployments → edit → Version: *New version* → Deploy, so
   the existing `/exec` link serves the new styling. The link stays the same.
