# Wedding Invitation

An animated Arabic (right-to-left) wedding invitation website, built with plain HTML, CSS and JavaScript. There is no build step.

Guests tap a wax seal to open the invitation, watch a short intro video, then scroll through the invitation text, a countdown, the day's schedule and a map of the venue. Background music starts when the invitation opens.

## Pages

| Address | Content |
|---|---|
| `/men/` | Invitation with the men's venue and schedule |
| `/women/` | Invitation with the women's venue and schedule |
| `/` | Blank on purpose, so guests only see the link they were sent |

## Run it locally

With Docker:

```sh
docker compose up --build -d
```

Open <http://localhost:8080/men/> or <http://localhost:8080/women/>. Stop it with `docker compose down`.

Or run the ready-made image from GitHub, without downloading the code:

```sh
docker run --rm -p 8080:8080 ghcr.io/mouaz-al-shbib/wedding:latest
```

Without Docker, using Python:

```sh
python -m http.server 8080
```

To test on a phone on the same Wi-Fi, open `http://<computer-ip>:8080/men/`.

## Edit the invitation

| To change | Edit |
|---|---|
| Names, date, times, venues, map locations, schedule, messages | `js/config.js` |
| Other invitation text | `men/index.html` **and** `women/index.html` |
| Link preview (title, image, address) | the `og:` and `twitter:` tags in both pages |
| Colours (light and dark mode) and fonts | the variables at the top of `css/style.css` |

The names in this repository are placeholders. Set your own in the `names` block of `js/config.js`. Think twice before publishing real names in a public repository.

The two pages are identical except for their `og:url` tag, so make every text change in both.

Browsers cache files, so guests may see an old version after a change. When you replace a file in `assets/` or `fonts/`, give it a new name or change its `?v=` number where it is used. Do the same for the CSS and JavaScript links in both pages after editing those files.

## Project structure

```text
index.html           Blank root page
men/, women/         The two invitation pages
css/style.css        All styles
js/config.js         Event details
js/main.js           Intro, music, animations and countdown
js/failsafe.js       Shows the invitation if main.js fails to start
js/guard.js          Discourages casual copying of images and text
js/vendor/           GSAP and ScrollTrigger (animation library)
assets/, fonts/      Images, video, music and Arabic fonts
Dockerfile, docker/  nginx image for running the site locally
.github/workflows/   Builds, tests and publishes the Docker image
```

## Publish on GitHub Pages

In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. The invitations are then at:

- `https://mouaz-al-shbib.github.io/wedding/men/`
- `https://mouaz-al-shbib.github.io/wedding/women/`

If the repository name changes, update the `og:` and `twitter:` addresses in both pages.

## Docker image on GitHub

Every push to `main` builds the image, checks that the site works in it and publishes it to the GitHub Container Registry. See the **Actions** tab for results. The website itself is served by GitHub Pages, which does not use Docker.

## Accessibility and fallbacks

- Light and dark mode follow the visitor's device setting.
- Visitors who prefer reduced motion get the invitation without animations.
- If the video cannot play, the invitation opens by itself.
- Pages ask search engines not to index them, but anyone with a link can open them.
