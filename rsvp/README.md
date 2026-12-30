# Private RSVP spreadsheet

## Updating the existing deployment

Replace the code in the existing Apps Script project with [Code.gs](./Code.gs) and save. Choose **Deploy → Manage deployments → Edit (pencil) → New version → Deploy**. This keeps the same web app URL, sheet and existing replies. You do not need to run setup again.

Leave column M free for **Email**. The first new reply adds the header automatically, without changing earlier replies. Open the existing `/exec` URL in a signed-out window. The updated version returns `"emailRequired":true` and the supported meal codes, without reading the sheet. The live form enables email collection and the vegan option when the script confirms support. The preview always shows both.

## First-time setup

1. Open [script.new](https://script.new) in the Google account that should own the replies. Replace the editor contents with [Code.gs](./Code.gs) and save.
2. Select **setup** in the function list, click **Run** and authorize spreadsheet access. Look in My Drive for **Samantha & Daniel — Wedding RSVPs**. Keep the spreadsheet restricted. Share only with the people who need the replies.
3. Choose **Deploy → New deployment → Web app**, execute as **Me**, access **Anyone** (guests don't need Google accounts). Deploy and copy the web app URL ending in `/exec`. Only this write endpoint belongs on the site. Never publish the sheet link, any credentials or responses.
4. Set `endpoint` in `rsvp/form.js` to that URL. An empty value hides the form. To preview the layout without sending data, append `?preview=rsvp#rsvp` to the wedding page URL. Use fictional information in preview.
5. Before sharing with guests, test with a fictional party in a signed-out browser and verify the rows in the private sheet. Delete the test rows. A failed or unreadable response should never show a success message. If the script changes, update the deployment to a new version.

Each person gets a row. Only the first row of each party holds the email address, accompanying guest count and hotel interest. Declines record the primary name, email and response metadata. Keep the RSVP tab name and column order intact. Filter on Attending to count meals. To get email notifications, use **Tools → Notification settings → Edit notifications** in Sheets and select changes to the spreadsheet.

For new replies, filter **Restrictions and allergies** for cells starting with **Kids’ portion**. Any dietary notes follow on the next line. The older Dairy-free and Gluten-free columns now default to No because the form no longer asks those questions. Always use the written notes for dietary needs.

The public endpoint accepts submissions from anyone with the URL. It does not expose a read endpoint or verify invitation status. Review unexpected replies and close the deployment after the RSVP period. Limit access to dietary details and delete them when no longer needed.
