MUTARE EATS — COMPLETE REBUILT PROJECT

Files:
- index.html: responsive Leaflet map, directory, search, category filters, bottom drawer, directions, order/call/WhatsApp, menu/photo search links.
- manifest.webmanifest and icon.svg: installable PWA metadata and icon.
- sw.js: caches the app shell for repeat visits.

Upload all files in this folder to the ROOT of the GitHub repository (main branch), replacing the corresponding files. Keep any existing PNG icons in your repository; this package does not delete them.

Important data notes:
- The directory combines the Mutare outlet names and locations supplied in the conversation.
- Seven Sisters Chief Burger is marked CLOSED; ordering actions are disabled.
- Other directory entries default to STATUS UNCONFIRMED unless an OpenStreetMap record explicitly reports a lifecycle/operating status.
- Some entries have no verified GPS coordinates. The app attempts Photon address lookup at runtime; a location that cannot be resolved will still appear in the directory but not as a map pin until coordinates are confirmed.
- OpenStreetMap/Overpass is not a complete source for all businesses in Mutare. It cannot guarantee every Google Maps listing is included.
- Menu and photo buttons open live Google search results; they are not a verified in-app menu/photo database.
- Ordering uses available business phone/WhatsApp details. Do not assume every outlet accepts online orders. WhatsApp order text: “Directed from Mutare Eats, I would like to order.”
- Chicken Inn dial-a-delivery: 08677323323. Chicken Inn WhatsApp: +263 731 200 892. Credo's WhatsApp: +263 772 548 012. Confirm numbers before relying on them.
- The map uses OpenStreetMap tiles and Leaflet CDN, so internet is needed for map tiles and live discovery. The service worker caches the app shell, not the entire map or outlet data.
- This package is a rebuilt replacement project based on the requirements and context available in the conversation. It is not a byte-for-byte update of the previous repository because the GitHub connection was not available.
