# mathyo tyres team page

The internal page of the team: https://team.mathyotyres.com. Apps inside: Attendance, Stock count, Odoo, Users and Settings.

**This repository is public. Never commit a key, a PIN, a password, customer data or full names of employees.**

| Read this | For |
|---|---|
| [CHANGELOG.md](CHANGELOG.md) | Every version: what changed, and which scripts belong to it |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Version numbers, how an update is made, released and rolled back |
| [NEXT.md on the branch `next`](https://github.com/emilmathyo/team/blob/next/NEXT.md) | What is waiting for the next version |

## How it is built

Plain HTML, CSS and JavaScript. No framework, no packages, no build step for live.

| Part | Where | Goes live |
|---|---|---|
| Page | `index.html`, `guide.js` (short guides), `sw.js` (offline copy), `config.js` (addresses) | GitHub Pages, a minute or two after a push to `main` |
| Stock count page | `stock/` | The same |
| Team script | `apps-script/team-script-live.gs`, Google Apps Script inside the private sheet "Odoo Bridge" | By hand: paste, then Deploy > Manage deployments > Edit > New version |
| Stock script | Repository [`stock-count`](https://github.com/emilmathyo/stock-count), `apps-script/Code.gs` | By itself, on a push to `main` there |

The page never talks to Odoo. It calls the team script, and the script talks to Odoo. Data is in Google Sheets and Odoo, not here. The Odoo key is in the private properties of the script.

## Branches

| Branch | Is |
|---|---|
| `main` | What is live now. A push here changes the live page |
| `next` | The next version. All work goes here |

Each version is one commit on `main` named `Release 1.1.0`. Version 1.0.0 is the commit `a8a9d2b`.

## Staging

https://emilmathyo.github.io/team-staging/, repository [`team-staging`](https://github.com/emilmathyo/team-staging). It has its own sheets, scripts and a test copy of Odoo. Its files are made from this repository by `tools/version.py staging`. Do not edit them there.
