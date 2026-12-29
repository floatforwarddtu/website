# DTU Float Forward — website

Static website: just HTML, CSS and JavaScript. **Nothing to install or build.**
To view it locally, open `index.html` in your browser.

---

## What each file does

```
index.html             Home (hero, results, about us, Rookie of the Year card)
team.html              Team, by season and department
sponsors.html          Sponsors of the season
news.html              News
contact.html           Contact details and contact form
join.html              Join the team: departments and registration form
join-thanks.html       Page shown after someone registers on join.html
assets/css/style.css   ALL the design. Colours and sizes at the top of the file.
assets/data/team.js    <-- THE TEAM DATA. This is what you edit every season.
assets/js/team.js      Draws the team page. No need to touch it.
assets/js/site.js      Mobile menu and the year in the footer.
images/                Photos and logos, by folder.
favicon.ico            Browser tab icon (also images/icons/ for phones and Google).
scripts/               Code that runs outside the website (see "Join the team applications").
```

---

## Common tasks

### Add the team for a new season
1. Create the folder `images/team/2027-2028/` and upload `group.jpg` (the whole team) and one group photo per department: `operations.jpg`, `mechanical.jpg`, `electrical.jpg`...
2. Open `assets/data/team.js`, copy the previous season's block and paste it **at the very top**.
3. Change `season` and the year in the photo paths.
4. Save and push the change. The first season in the list is the one marked as *current*.

While a department photo is missing, the website shows "Team photo coming soon". As soon as you upload the file with the right name, it appears.

Optional fields in `team.js` (all explained at the top of the file):
- `photoPosition`: which part of the group photo shows in the header ("0%" top, "100%" bottom).
- `feature`: a text box next to a department photo, with `title` and `text`, or with `people` (a list of `{ name, role }`, used for the Team Leaders).

### Add a news post
Open `news.html`, copy a whole `<article class="post">` block and paste it **above** the latest one. Change the date, title, text and image.

### Add or change a sponsor
Upload the logo to `images/sponsors/` (PNG with a transparent background, or SVG) and add or edit a line in the logo list in `sponsors.html`. Each logo is a link to the sponsor's website. When a new season starts, update the title "Sponsors 2025/2026" as well.

### Change colours or fonts
Everything is at the top of `assets/css/style.css`, in the `:root` block. Changing `--red` there changes the red across the whole site.

---

## Image rules

- Names in **lowercase, no accents, no spaces**: `jorge-alcaraz.jpg`, not `Jorge Alcaraz.JPG`. The server is case-sensitive, and this is the number one reason photos don't load.
- Group photos (team and departments) and news photos: landscape, 1600-2000 px wide, compressed below 400 KB.
- Logos: PNG with a transparent background, about 400 px wide, or SVG.

---

## Publishing

The site is deployed on Netlify from this repository: every change pushed to the main branch is published automatically within a couple of minutes.

- Repository: https://github.com/floatforwarddtu/website
- Netlify dashboard: _(fill in)_
- Domain: dtufloatforward.dk, with DNS managed at one.com
- Accounts with access: _(fill in — keep at least two people from the team)_

### Contact form

The contact form uses Netlify Forms (the `data-netlify="true"` attribute in `contact.html`). Submissions appear in the Netlify dashboard under Forms, where you set up the email notification to the team. Netlify filters spam automatically: check "Spam submissions" from time to time, because real messages are sometimes flagged.

### Join the team applications

The form on `join.html` does not use Netlify. Applications are saved in the Google Sheet **"Website - Join the team"** (account floatforwarddtu@gmail.com), tab **Applications**, and every new one is emailed to floatforwarddtu@gmail.com.

- The code that receives them is in `scripts/join-form-google-sheets.gs`. It runs inside the sheet (Extensions → Apps Script), not on the website.
- If the script is changed, redeploy it (Deploy → Manage deployments → edit → New version). If it ever gets a new URL, paste that URL into the `action` of the form in `join.html`.
- The sheet holds students' personal data: share it only with the people who need it and delete old applications once recruitment is over.

### Netlify credits

The team is on Netlify's free plan: 300 credits a month, and **every publish (every change pushed to `main`) costs 15 credits**, so about 20 publishes a month. When they run out, the site stays online but changes are not published until the next billing cycle. Group several changes into one push.

---

## If you are taking over

All you need to maintain this website is to edit text files on GitHub from the browser and upload images. No programming or installation needed. If something breaks, GitHub keeps the full history and you can go back to a previous version.
