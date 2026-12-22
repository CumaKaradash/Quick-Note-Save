# Quick Note & Save

A handy extension for taking quick notes while browsing; it automatically saves the URL and date of the page you are on so you can remember it later.

<img src="docs/screenshot.png" alt="Quick Note popup with two sample notes" width="350">

## Features

- **Quick Notes:** Write and save a note from the popup with one click.
- **Context Tracking:** Automatically stores the website (URL) where each note was taken.
- **Timestamps:** Keeps the creation date of every note.
- **Persistent Storage:** Uses `chrome.storage.local`, so your notes survive closing the browser.
- **Easy Management:** Delete notes one by one or reset the list with "Clear All".

## Installation

1. Go to `chrome://extensions/`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select the project folder.

## Permissions

- `storage`: To keep notes in local storage.
- `activeTab`: To read the URL of the current tab.

## License

[MIT](LICENSE)
