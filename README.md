# Lakshmi & Anandu Wedding Website

A responsive, standalone wedding invitation website for Lakshmi and Anandu. The site presents the ceremony details, venue, schedule, gallery, countdown, calendar links, travel information, and RSVP experience.

## Features

- Animated mist-and-hills introduction
- Wedding cover and couple profiles
- Live wedding countdown
- Ceremony schedule and calendar export
- Gallery with lightbox viewing
- Google Maps location and directions
- Interactive RSVP modal
- Optional background music
- Responsive layout for mobile and desktop

## Project Structure

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   └── images and web assets
├── Music/
│   └── background music
└── fonts/
    └── local font files
```

## Running Locally

Because this is a static website, start a local HTTP server from the repository root:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173` in a browser.

The page can also be served by GitHub Pages or any static web host. Upload or publish the repository root without a build step.

## Editing Content

Main invitation content is configured in `js/main.js` inside the `INVITE` object.

The following sections can be edited there:

- Couple names and parent details
- Wedding date and time
- Venue and address
- Ceremony schedule
- Travel information
- Story
- Gallery image paths
- Family wishes
- RSVP text
- Music file and credit

Styles are maintained in `css/style.css`. The HTML entry point is `index.html`.

## Assets

- Place gallery and invitation images in `assets/`
- Place background audio in `Music/`
- Place local font files in `fonts/`
- Keep asset filenames and paths in `INVITE` in sync with files stored in the repository
