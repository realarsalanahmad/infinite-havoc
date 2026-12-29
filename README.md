# Infinite Havoc
Developed by ArsDevs

## Play and deploy

Open Infinite-Havoc.html for a guest session in a WebGL browser. For a hosted release, use the whole extracted folder as the Vercel project root. The static site is already in public/. The repository includes vercel.json with the output directory and popup-compatible headers. Select Other in Vercel and leave the build command empty. The standalone HTML is for local play. Vercel serves public/index.html.

## Turn on online scores

1. Create a Firebase project and register a web app. In Authentication, enable Google and choose a project support email.
2. Create a Realtime Database in locked mode. Use a dedicated database. In its Rules tab publish the included database.rules.json. These rules cover the entire database. Merge carefully if you have existing data. The firebase.json file is optional for CLI users.
3. Copy the Firebase web configuration from Project settings into public/firebase-config.js, including the Realtime Database URL shown in the console. Keep the assignment below and replace the example values with your own. Only put the web app config here. Keep service account keys and admin credentials off the site.

```js
window.HAVOC_CONFIG = {
  apiKey: "YOUR_WEB_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "COPY_THE_EXACT_REALTIME_DATABASE_URL",
  projectId: "YOUR_PROJECT",
  appId: "YOUR_WEB_APP_ID"
};
```

4. Copy that file to source/firebase-config.js too if you plan to rebuild. Deploy or redeploy on Vercel. Add the exact deployed hostname to Firebase Authentication → Settings → Authorized domains. Add any custom hostname separately. For localhost testing add localhost and run python -m http.server 8000 --directory public.
5. Open the HTTPS site in two separate browser profiles and sign in with different Google accounts. Choose nicknames and finish one run each. Check that both see the same top scores and that a lower result cannot replace a record. Try disconnecting during a run and reconnecting. Test denied writes with the Firebase Rules Playground. The packaged mock tests do not use a real Firebase project.

## Score behavior

The lobby shows the top three and Leaderboard shows up to 50 accounts. Higher scores sync while playing at roughly eight-second intervals and on run completion. Only a new personal best replaces a record. The name and hero reflect that record. Guest scores stay on this device. The separate Infinity history is local.

Google sessions use in-memory authentication. Reloading requires sign-in again. Open the player card to switch profiles or sign out. Guest saves and account saves use separate browser keys. Purchases, currency, training, settings and unlocks are not backed up to Firebase. A pending best can retry locally when that same account reconnects. Private browsing, blocked storage or clearing site data may remove local progress.

Signed-in players can read leaderboard records including the Firebase user ID used as the record key. Only the chosen alias, hero ID and score are submitted in the record. No email or age is included in it. The Firebase administrator can remove a record from the Firebase console under scores/UID. Clear any pending device score first.

## Release checks

This is a candidate build. The rules restrict ownership, shape and monotonic scores. A modified client can still claim a false score. Add server-side run validation before treating this as a cheat-resistant competition. Review data handling and asset permissions before a public release. Real-device performance, deployed rules and OAuth still require verification.

Edit source/ and run python build.py from the root to regenerate public/ and the standalone file. The packed rigs are in assets94.js. Original models and audio credits are included in source/. Browser smoke tests used WebKit with software WebGL at 1280 × 720. To rerun local logic tests with Node 20 or newer, run each command from the root.

```
node tests/runtime98.cjs
node tests/v99.cjs
node tests/cloud99.cjs
node tests/v100.cjs
node tests/friends.cjs
node tests/prices.cjs
```

The first suite runs the inherited V98 checks against source. The second exercises boss rotations, cleanup and standings. The third simulates the Firebase SDK and connection changes. The fourth checks pricing, diamond payments, rendering cadence and combat additions. The fifth suite simulates exact name lookup, conflicts and friend score updates. The last suite verifies all five costs, insufficient funds, stale clicks, single debits, reward identities and lighting reset. Results are in reports/.

## Documentation

- https://firebase.google.com/docs/auth/web/google-signin
- https://firebase.google.com/docs/database/web/read-and-write
- https://firebase.google.com/docs/database/security/rules-conditions
- https://vercel.com/docs/project-configuration/vercel-json

## Play notes

New profiles start on Low at a 90 FPS target. Settings persist per profile. The display refresh rate, browser and device determine actual throughput.

Crate prices are fixed across all regions and waves. Starter costs 50, Common 80, Rare 120, Epic 160 and Legendary 200. Each coin pickup gives 5 and the opening trail gives 25. Merchant coin offers still scale with progress. Press B or tap the price to open a chest. Starter chests use the common reward pool.

Post-processing applies a separate exposure, saturation and warmth preset for each landscape. Balanced and High add soft light spill and depth-based shading when the depth buffer is available. Low keeps the smaller post-processing pass. Previously saved options remain in effect.

Recruitment costs the displayed coin price or one diamond per 60 coins rounded up. Permanent training levels 2 to 5 cost 60, 135, 235 and 360 coins or 3, 6, 10 and 15 diamonds. A failed local save rolls the transaction back.

Dash into a shot to reflect it. A fourth volley adds a hero-specific group effect. Link different skills within four seconds for lightning, a delayed meteor, freezing, stagger, armour damage or healing. Watch for the aqua border. Bosses send out a travelling ring on enrage. Jump or dash over it. Breaking armour opens a three-second damage window with a brief stagger.

## Online player names and friends

Publish the updated database.rules.json before opening registration. New Google players choose a permanent name of 3–16 ASCII letters, digits or underscores. Both profile and lowercase lookup are written together. Guest names remain local. Existing legacy scores keep their old name until a better run replaces them. Use a fresh dedicated database for a new release.

Choose Leaderboard → Friends. Search for an exact name with any capitalization, then select Add friend. Follows are one-way. A followed player can be outside the global top 50. The × button removes a follow. The private list is under friends/UID. Public lookups use handles/lowercasename and profiles/UID.

Before going live, test from two Google accounts. Try the same name with different capitalization, verify the second account gets a conflict, then register another name. Follow each other, complete runs, verify both leaderboards, sign out, sign back in and remove the follow. Local SDK mocks do not exercise your deployed rules.
