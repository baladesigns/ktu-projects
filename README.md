# 24 Scheme KTU portal

A separate site from Bhala Designs. Plain files, works on GitHub Pages.

- `content.js` - all public text, the project overview list, and the starter project details.
- `firebase-config.js` - your Firebase keys (empty until you add them).
- `firestore.rules` - the database rules that enforce the one-registration-number-one-phone link.
- Only the number +91 8891554439 is shown on the site.

## Turn on the student login (one time, about 15 minutes)

1. Go to console.firebase.google.com, choose Add project (for example `ktu-24-scheme-portal`), and create it.
2. On the project home page click the `</>` (Web) icon, give the app a name, and copy the `firebaseConfig` values into `firebase-config.js`.
3. Build > Authentication > Get started > Sign-in method > turn on **Phone**.
4. Authentication > Settings > Authorized domains > add your site address, for example `yourname.github.io`.
5. Build > Firestore Database > Create database (production mode).
6. Firestore > Rules > paste everything from `firestore.rules` > Publish.
7. Upload all files to a new GitHub repository and turn on Pages (Settings > Pages > Branch main).

While testing, use Authentication > Sign-in method > Phone > "Phone numbers for testing" so you do not use real SMS. Before launch, check Firebase's current phone-authentication SMS limits and pricing, because real SMS can have limits or cost.

## Add the full project details

1. Open your live site and log in with +91 8891554439.
2. You will see an **Import starter projects** button. Click it once.
3. After that, edit or add projects in Firebase Console > Firestore > `projects`. Each project has: `category` (civil or electrical), `level` (mini or major), `title`, `overview`, `components` (list) and `outcomes` (list).

Only your phone number can write to `projects`. Students can only read it after logging in.

## How the permanent link works

First login: the student enters registration number and mobile, receives an OTP, and the app saves `registrations/<regNo>` and `phones/<phone>`. After that the rules refuse any change, so a registration number cannot be moved to another phone and a phone cannot take a second registration number. To fix a genuine mistake, delete both records in the Firebase console.

## Change public texts

Edit `content.js` (project titles, hero text, YouTube channel, phone number). The note about an `ownerPhone` and the line `isOwner()` in `firestore.rules` must both hold your own number if you ever change it.
