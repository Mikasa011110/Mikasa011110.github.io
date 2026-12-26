# Kanwei He

Personal research website built with Jekyll for GitHub Pages. All fonts, illustrations, styles and scripts are local. Building the site requires no Node installation or third-party Jekyll plugins.

## Local preview

From the repository root, with Jekyll installed, run `jekyll serve` and open [the local site](http://localhost:4000/). Run `jekyll build --safe` to generate the static files in `_site/`.

## Languages

English is the default at `/`. Simplified Chinese pages use the same paths under `/zh/`. The language link matches pages by URL and works without JavaScript. Internal links stay in the current language, so refreshing or sharing a URL preserves the language. The site does not redirect based on browser settings.

Edit labels in `_data/i18n/en.yml` and `_data/i18n/zh.yml`. Profile translations live under the corresponding `zh` keys in `_data/profile.yml`. The home page introduction and closing paragraph are in `_layouts/home.html`.

For a new publication or blog post, create the English page first. Add its translation at `zh/<same-path>/index.md` with the same `layout` and `nav`, set `lang: zh`, then translate `title`, `summary`, tags and body. Only the English source carries `content_type`, dates, author lists, venue, status and resource links. Both languages share the images, so use `relative_url` with the original image path in the translated article. If there is no matching translation, lists link to the original and the article hides the language switch.

## Home page

- `_data/profile.yml` contains the names, contact links, PhD notice, photos, education, research interests and lab experience. Set `phd_notice` to an empty string to hide the notice.
- The first entry in `snapshots` is the opening photograph. Each entry has a site-relative `src`, descriptive `alt`, a short `caption` and an optional CSS `position` to adjust the crop. If there are no entries, the portrait in `photo` is used.
- `_layouts/home.html` contains the introduction and the links to the lab and volleyball stories. The research experience section automatically links to the newest blog entry tagged `CoRoLab`.
- The navigation keys `publications`, `blogs` and `volleyball` match their URL paths.

## Publications

Copy a folder under `publications/`, give it a new slug, then edit `index.md`. Keep the fields `layout: publication`, `nav: publications`, `lang: en` and `content_type: publication`.

The list sorts by ascending `order`. The home page features the first two entries. Set `year`, `title`, `authors`, `venue`, `status` and `summary` in the front matter. Write the overview in Markdown beneath it.

- `short_venue` is optional and overrides the long venue name in lists.
- `illustration` is optional. The existing drawings in `assets/images/` use a 360 × 230 viewBox.
- Set `paper_url`, `code_url` and `benchmark_url` only when a resource is available. A shared code and benchmark URL appears as one link.

## Blog and volleyball

Each blog entry lives in `blogs/<slug>/index.md` with its pictures in a sibling `pictures/` directory. Follow the front matter in `blogs/corolab-research-experience/index.md`. The blog index sorts by descending date. The home page features the newest post below selected publications. Use a site-relative path for the cover and relative paths for photos in the article.

For Chinese titles, the optional `title_break` field gives the number of characters in the first phrase. The title stays on one line when it fits and wraps between phrases on narrower screens.

Edit the volleyball story in `volleyball/index.md` and `zh/volleyball/index.md`. Both use `_layouts/volleyball.html`. The Liverpool clip uses `volleyball/liverpool-web.mp4` and a poster in a 9∶16 frame. The home photo viewer also uses images from the lab post and the volleyball folder. Check `snapshots` before renaming those files.

## Design

Shared templates live under `_layouts/` and `_includes/`. Edit the colour palette, typography and responsive rules in `assets/css/main.css`. The local Newsreader, DM Sans and Caveat files use the SIL Open Font License. Their license files are in `assets/fonts/`.

JavaScript in `assets/js/main.js` adds the theme switcher, mobile menu and photo controls. With JavaScript off, the navigation and first photograph remain visible.
