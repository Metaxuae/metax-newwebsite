# Syncom CardProcessor landing site

This is the standalone Vue/Vite marketing website, kept separate from the
SyncomCard Laravel application. The original Laravel landing pages remain
unchanged in that repository.

## Run locally

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static host. Configure the host to
serve `index.html` for the landing routes (`/pricing`, `/journal`, `/about`,
and `/contact`); `_redirects` provides this fallback on Netlify.

If sign-in or registration should open the SyncomCard application, set
`VITE_APP_URL` to that application's base URL before building. The contact form
is still a frontend preview and does not submit or store messages.
