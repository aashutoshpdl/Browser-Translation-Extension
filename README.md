# Google TMT Hackathon 2026 - Track 1: Browser Extension

## Overview
This is a Chrome/Firefox compatible browser extension developed for **Track 1** of the Google TMT Hackathon 2026. It translates web page content in real-time between English, Nepali, and Tamang using the Google TMT API.

## Features
- **Real-time Translation**: Translates any web page without needing to reload.
- **Supported Languages**: English (`en`), Nepali (`ne`), Tamang (`tmg`).
- **Layout Preservation**: Extracts text, translates sentence by sentence (as per the API limits), and replaces the DOM text nodes to maintain webpage layout and styling.
- **Secure Configuration**: Configurable TMT API token directly in the extension popup.

## System Details
The extension relies on Manifest V3. 
- `content.js`: Recursively traverses the DOM, identifies text nodes, splits content by sentences, and sends batched requests to the TMT API (`https://tmt.ilprl.ku.edu.np/lang-translate`).
- `popup.js` / `popup.html`: UI to manage the TMT API Token (`Authorization: Bearer <token>`) and language directions. 

## Instructions to Use

### Installation
1. Open Google Chrome.
2. Type `chrome://extensions/` in the URL bar and press Enter.
3. Enable **Developer mode** using the toggle in the top right corner.
4. Click on the **Load unpacked** button.
5. Select the `track1_extension` folder from your local file system.

### Usage
1. Click on the Extension icon in your browser toolbar (you may need to pin it first).
2. Enter your unique **Team API Key** (e.g., `team_xxxxxxxxxxxxxxxx`).
3. Select your **Source Language** and **Target Language** from the dropdown options.
4. Click **Save Settings**.
5. Navigate to any web page containing text in your source language.
6. Open the extension popup again and click **Translate Page**.
7. Wait as the text dynamically updates to the translated language!

