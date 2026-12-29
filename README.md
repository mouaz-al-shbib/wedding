# Wedding Invitation

An animated Arabic (right-to-left) wedding invitation website, built with plain HTML, CSS and JavaScript. There is no build step.

> **About this project:** this is the prototype of my own wedding invitation. I am sharing it so that anyone who likes it can use it for their own wedding. The names, date, venues and schedule here are examples, not the real ones.

**Live demo:** [men's invitation](https://mouaz-al-shbib.github.io/wedding/men/) · [women's invitation](https://mouaz-al-shbib.github.io/wedding/women/)

![Preview: illustration of the couple from the invitation](assets/og-preview.jpg)

Guests tap a wax seal to open the invitation, watch a short intro video, then scroll through the invitation text, a countdown, the day's schedule and a map of the venue. Background music starts when the invitation opens.

## Pages

| Address | Content |
|---|---|
| `/men/` | Invitation with the men's venue and schedule |
| `/women/` | Invitation with the women's venue and schedule |
| `/` | Blank on purpose, so guests only see the link they were sent |

## Use it for your own wedding

1. Click **Use this template > Create a new repository** at the top of this page, or fork it.
2. Edit `js/config.js`: names, date, venues, map locations and schedule.
3. Read the invitation text in `men/index.html` and `women/index.html` and adapt it to your families.
4. In both pages, replace `https://mouaz-al-shbib.github.io/wedding/` with your own address, so shared links show the right preview.
5. Replace the music, and any pictures you want to change, in `assets/`. See [License](#license).
6. Turn on GitHub Pages as described [below](#publish-on-github-pages) and send guests the `/men/` or `/women/` link.

**Privacy:** everything in a public repository, including its history, can be read by anyone, and so can a published page. Decide before your first commit whether you are happy to have real names, dates and places there.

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
js/guard.js          Blocks right-click and developer-tools shortcuts (optional)
js/vendor/           GSAP and ScrollTrigger (animation library)
assets/, fonts/      Images, video, music and Arabic fonts
Dockerfile, docker/  nginx image for running the site locally
.github/workflows/   Builds, tests and publishes the Docker image
```

## Publish on GitHub Pages

In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. The invitations are then at:

- `https://<your-username>.github.io/<repository>/men/`
- `https://<your-username>.github.io/<repository>/women/`

If the repository name changes, update the `og:` and `twitter:` addresses in both pages.

## Docker image on GitHub

Every push to `main` builds the image, checks that the site works in it and publishes it to the GitHub Container Registry. See the **Actions** tab for results. The website itself is served by GitHub Pages, which does not use Docker.

## Accessibility and fallbacks

- Light and dark mode follow the visitor's device setting.
- Visitors who prefer reduced motion get the invitation without animations.
- If the video cannot play, the invitation opens by itself.
- Pages ask search engines not to index them, but anyone with a link can open them.

## Contributing

Bug reports and improvements are welcome: open an issue or a pull request. Please do not include real names or private details of guests.

## License

The code is under the [MIT License](LICENSE): use it, change it and share it freely, and keep the copyright notice. These parts are not covered by it:

| Part | Terms |
|---|---|
| Amiri, Cairo and Aref Ruqaa (`fonts/`) | SIL Open Font License 1.1, see the `OFL-*.txt` files in that folder |
| GSAP and ScrollTrigger (`js/vendor/`) | [GSAP standard license](https://gsap.com/standard-license) |
| Video and pictures (`assets/`) | Free to use, change and share, also in your own invitation |
| Music (`assets/music-web.m4a`) | Included for the demo only, with no license granted. Use your own, or make sure you have the right to use it |
