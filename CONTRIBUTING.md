# Versions and releases

Changes are collected and go live together as one version. Nothing goes to `main` on its own, except an urgent fix.

## Version numbers

`MAJOR.MINOR.PATCH`, for example `1.2.1`. Each version is one commit on `main` named `Release 1.2.1`, made by the tool. Do not write that name by hand.

| Number | Goes up when | Example |
|---|---|---|
| MAJOR | The team must learn the page again, or going back is not possible without repairing data | 1.4.0 > 2.0.0 |
| MINOR | A normal planned update: new things, changes and small fixes together | 1.0.0 > 1.1.0 |
| PATCH | Only an urgent fix between two updates | 1.1.0 > 1.1.1 |

- A number is never used twice, also after a rollback.
- The history of `main` is never rewritten: no force push.
- GitHub tags are optional: Releases > Draft a new release > tag `v1.2.1` on the release commit. The tool does not need them.
- The page, the team script and the stock script belong together. The table in `CHANGELOG.md` says which ones.

Urgent means: people cannot log in, check in or count, data is wrong or lost, or there is a security hole. Everything else waits.

## A normal update

1. **Collect.** Write each request in `NEXT.md` on the branch `next`, under "Requested".
2. **Build.** Work on `next`. When something is ready, move it to "Ready to test".
3. **Prepare.** Set `VERSION` in `index.html`. Move the list from `NEXT.md` to a new part in `CHANGELOG.md`, and add the row in its table.
4. **Test.** `python3 tools/version.py staging ../team-staging`, push that repository, and test on staging. If a script changed, update the staging script too. Log in as Test Admin (super admin, also has the button "Check and add") or Test User (level Team). Their PINs are in the Users tab of the staging stock sheet, never here.
5. **Approve.** The owner says yes. No release without it.
6. **Release.** If the team script changed, deploy it first and write its new version number in the table. Then:

       python3 tools/version.py release 1.1.0
       git push --atomic origin main next

7. **Check** the live page: log in, and open each app that changed.

## An urgent fix

1. Make only the fix, on `main`. Raise PATCH in `VERSION` and add it to `CHANGELOG.md`.
2. `python3 tools/version.py release 1.1.1 --fix`, then push as the tool says.

The tool also brings the fix to `next`, so the next update does not remove it.

## Going back

    python3 tools/version.py rollback 1.0.0

Then push as the tool says. The page is the old one again within a few minutes. `next` keeps the newer work, so it can be repaired there and released under a new number.

If the scripts were different in that version, put them back too:

- **Team script:** Apps Script > Deploy > Manage deployments > Edit > choose the version number from the table > Deploy. The address stays the same.
- **Stock script:** in `stock-count`, restore `apps-script/Code.gs` from the commit in the table and push.

**A rollback changes the code, never the data.** Tyres in Odoo, attendance, counts and settings stay as they are. So old versions must be able to read new data:

- Add new sheet columns only at the end. Do not rename, move or delete columns.
- The script must accept what the page before it sends. Deploy the script first, then the page.
- When this is not possible, it is a MAJOR version. Make a copy of the sheet first.
