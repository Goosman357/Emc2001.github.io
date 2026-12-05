# Chambers File

A one-page paralegal workfile for GitHub Pages. The homepage is `index.html`. What it lists is `library.config.js`. The papers and the video live in `files/`.

## Publish

1. Create a public GitHub repository.
2. Upload **the contents of this folder** to the repository root, so `index.html` is at the top and not inside another folder.
3. Settings, then Pages, then Deploy from a branch. Branch `main`, folder `/ (root)`.
4. The site opens at `https://USERNAME.github.io/REPO/`.

## Attach a document so it shows on the homepage

GitHub Pages has no upload form. A file appears only if it is in the repository **and** named in the config.

1. Add the file under `files/`. Example: `files/motion-to-compel.pdf`. Use letters, numbers, and hyphens. Paths are case-sensitive.
2. Open `library.config.js` and read the comments at the top.
3. Copy an entry inside `items`. Set `file` to `files/motion-to-compel.pdf` with **no leading slash**.
4. Commit and push. `index.html` loads the config and adds a card. Open the card to read the PDF or play the video on the page.

Do not write `/files/motion-to-compel.pdf`. On a project site that URL skips the repository name and returns a missing page.

## Video

- A file in the repo: `kind: "video"` and `file: "files/your-clip.mp4"`.
- A long recording: GitHub rejects files over 100 MB. Put the YouTube link in `href` and leave `file` off.

Word documents are offered as a download. Browsers preview PDF and MP4 inside the page.

The names already in this folder (Voss, the case number, the sample PDFs) are placeholders. Replace them. This page is not legal advice.
