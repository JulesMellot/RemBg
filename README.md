# RemBg - Raycast Extension

A simple Raycast extension to remove backgrounds from images quickly, powered by [rembg](https://github.com/danielgatis/rembg).

## Features

- **Remove Background**: Select images in Finder and remove their backgrounds instantly.
- **Remove Background from Clipboard**: Remove the background from an image currently in your clipboard.

## Requirements

You need `rembg` installed on your Mac. You can install it via Python:

```bash
pip install rembg
```

## Settings

In the Raycast extension settings, you can configure:

- **Rembg Path**: The absolute path to your `rembg` executable (default: `/opt/homebrew/Caskroom/miniconda/base/bin/rembg`). Make sure to update this if your `rembg` is installed elsewhere (run `which rembg` in your terminal to find out).
- **Output Suffix**: The text added to the new file's name (default: `_nobg`).
- **Copy to Clipboard**: Whether to automatically copy the final image to your clipboard after processing.
