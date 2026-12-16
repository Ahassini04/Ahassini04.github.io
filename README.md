# ahmedhassini.pages.dev

My portfolio site: experience, projects with short case studies, and my résumé. Live at **[ahmedhassini.pages.dev](https://ahmedhassini.pages.dev)**.

Plain HTML, CSS and JavaScript with no framework or build step. Project case studies open in an accessible dialog rendered from the data in `public/assets/site.js`, and animations respect `prefers-reduced-motion`.

## Layout

```
public/
  index.html        The page
  404.html          Not-found page
  assets/site.css   Styles
  assets/site.js    Case-study data and dialog
  resume/           Résumé PDF
wrangler.jsonc      Cloudflare Pages config
```

## Run and deploy

```bash
npx serve public               # preview locally
npx wrangler pages deploy      # publish to Cloudflare Pages
```
