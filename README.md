# Petalmail

An illustrated flower-shop workbench for building a small bouquet, writing a note, and sending the arrangement as a shareable digital gift.

**Live demo:** https://astafofo.github.io/petalmail/

## Features

- Twelve individually drawn flower varieties, with adjustable stem counts.
- Choose wrapping and ribbon, add a short note, and address the bouquet.
- Recipient view with an animated unwrap and a personalized message.
- Share through the Web Share API or copy-link fallback; export the arrangement as PNG.
- No account, server, or photo upload.

## How to use

Choose a flower from the shelf, set the stem quantity, and add it to the arrangement. Select paper and ribbon, then write a note and names if desired. Choose **Send this bouquet** to share a personalized URL. Open the link to see the recipient's unwrap experience.

The link contains the bouquet and text in its URL fragment. This allows the gift to open on another device without a server or local storage. Fragment data is not encrypted; anyone with the link can read its contents. Do not include sensitive information. The PNG export is a digital image and does not include a physical-print service.

## Technology

HTML, CSS, vanilla JavaScript, Canvas 2D, SVG, Web Share API, and browser clipboard support. Playfair Display and Parisienne are optional free Google Fonts. No build step or package installation is required.

## Local development

Open `index.html` directly or serve this folder with any static-file server. Camera, microphone, and account permissions are not used. Internet access is only needed for hosted fonts and browser share features may depend on the device.

## Assets and license

The flower-shop illustration, favicon, social preview, and canvas flower artwork are original. Source is released under the MIT License; see `LICENSE`.
