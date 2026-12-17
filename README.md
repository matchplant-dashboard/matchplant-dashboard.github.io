# matchplant-dashboard.github.io

![License](https://img.shields.io/badge/License-MIT-blue)
![Open Source](https://img.shields.io/badge/Open%20Source-Yes-brightgreen)
![Platform](https://img.shields.io/badge/Platform-GitHub%20Pages-orange)
![Research](https://img.shields.io/badge/Research-USDA--ARS-navy)

Static landing page for the MatchPlant Dashboard.
Live at **[matchplant-dashboard.github.io](https://matchplant-dashboard.github.io)**.

## What this is

The dashboard itself lives in the main
[MatchPlant](https://github.com/JacobWashburn-USDA/MatchPlant) repository, as
the `dashboard/` folder, not here. This page is the project's front door: it
introduces MatchPlant (pipeline, tools, research) and gets a visitor to their
own running dashboard, however far along they already are.

## Why it can't run the dashboard directly

The dashboard is a Flask app that must run locally on each user's own
computer. It launches native GUI windows and local subprocesses, so it
cannot be a shared hosted service, there is no version of "the dashboard" that
runs once for everyone. Every visitor needs their own local copy running on
their own machine.

## What this page actually does

The install section guides visitors to download the `MatchPlant` repo, which
includes both the pipeline and the dashboard together in one step. Inside its
`dashboard/` folder, visitors run `1_Setup_macOS.command` or
`1_Setup_Windows.bat` once, then use `2_Start_macOS.command` or
`2_Start_Windows.bat` each time. The page also has expandable macOS help for
“Not Opened” warnings on both command files. The setup scripts guide users to
Python downloads if Python is missing.

## Files

- `index.html`: the page markup.
- `styles.css`: the responsive layout and typography.
- `app.js`: the hero-video playback fallback, tools slider, and walkthrough YouTube embed.
- `media/`: the detection video, tool screenshots, and logo used by the page.
- `media/fonts/`: IBM Plex Sans fonts and their Open Font License.

The bundled fonts are licensed separately from the MIT-licensed site code; see
`media/fonts/IBMPlexSans-LICENSE.txt`.

## Creator

Worasit Sangjan [worasitsangjan.github.io](https://worasitsangjan.github.io/)
