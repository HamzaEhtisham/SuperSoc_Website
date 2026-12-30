# Technical preview landing page

Use Node.js 22 or 24 with npm. From this folder run

```sh
npm install
npm test
npm run dev
```

Run `npm run build` for the static production bundle in `dist/`. Use `npm run preview` to check it locally. The lockfile pins the dependency tree. React 18 is paired with Fiber 8, Drei 9, Three 0.170 and Tailwind 3.4. The override selects the compatible 0.8 line of the mesh acceleration library.

## Editing

Change the brand, page text, metadata, labels, navigation and repository in `src/data/siteContent.js`. Vite inserts the title, description and social tags into the HTML when serving and building. Restart the development server after changing metadata. The optional accent phrase in the hero must match a substring of the title.

For real captures, put approved images in `public/lab/` and set each corresponding `lab.frames[].screenshotSrc` to a root-relative URL such as `/lab/inspector.webp`. The mockup and its label appear when an image is missing. Review the lab introduction when replacing the examples.

## Inquiry delivery

The Early Access form sends inquiries to Formspree by default in development and production. For local preview, copy `.env.example` to `.env.local`, leave `VITE_FORM_ENDPOINT=` empty and restart Vite. Preview requests stay in the current tab's session storage.

To override Formspree, set `VITE_FORM_ENDPOINT` to your HTTPS handler URL and restart or rebuild. The URL is public. Keep credentials on your server. The handler must accept POST JSON with string fields `name`, `email`, `company`, `inquiryType` and `message`, validate the input and return a 2xx status on acceptance. Enable CORS for the deployed origin when using a separate domain. Requests time out after 15 seconds.

## Rendering

The graphic uses procedurally generated geometry. Devices without WebGL 2 and visitors requesting reduced motion get an interactive SVG with CSS effects. Motion is disabled when requested. The animated scene is loaded separately and paused outside the viewport. Local Latin font files accompany the Google Fonts link for offline or restricted browsers.

The hero is an architectural simulation. Module names, positions, protocol details and colors come from `site.topology`. Use the module picker or focus a node to update the inspector. The floating API crystal and analyst stream endpoint also have controls. Press Escape to return to the overview. The glass data planes are HTML buttons with CSS 3D transforms and use no additional WebGL context.

The lab examples use documentation-only sample addresses. Feedback and rollback are simulated locally. No security tools, live telemetry feeds, or databases are connected to these controls.

## Release checks

- Verify navigation and the drawer by keyboard. Test at 375, 768 and 1440 CSS pixels. Only the table container should scroll horizontally on small screens.
- Check the graphic on a WebGL 2 device and with reduced motion enabled. Check context loss on a WebGL device.
- Test the form with invalid input, preview storage and the intended live endpoint before public release.
