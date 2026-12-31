# Next version: 1.1.0

What is waiting. Nothing here is live yet. Keep it short, and write no customer data or full names: this list is public.

## Requested

Nothing yet.

## Ready to test

- Settings shows the version number of the page
- Team script: "Connect to Odoo" and "Test the connection" ask Google for a missing permission first, instead of showing an error
- Team script: a PIN that was changed in the sheet works at once, not after a minute
- Guides: each guide is shown once per person, on all phones together. Also after a refresh or a log out halfway. They stay in Settings
- Add on Odoo: "Add a battery", next to "Add a tyre". The same steps: one box or a photo, check in Odoo, check on the internet, add or ask. Names and brand codes follow the product master. No year variants
  - The team script must be deployed first. The page shows the battery button only when the script knows batteries
  - After the deploy: Odoo > Refresh the lists from Odoo. The script finds the battery columns by itself
  - The live check page must also get the battery photo text (it is already in the staging check page)
- Add on Odoo, vehicles: one vehicle brings all other models of the same make that are sold in the UAE and the GCC. Only a make works too. No manager is needed
  - Three checks: Odoo (also with another spelling), the internet (two websites for every extra model), the correct spelling and capitals
  - Not sure: the person who sent it gets a question. History shows the extra models, each with its own Undo
  - A make is looked up once in 180 days. At most 60 extra models for one request
- The check starts by itself, day and night, also when nobody has the page open. The button "Check and add" is gone when this is connected
  - The check works in its own small spreadsheet "Check queue". The Claude account of the check needs only that one
  - For the release: deploy the script, run `makeQueue`, then the menu Odoo > 4. Connect the automatic check
