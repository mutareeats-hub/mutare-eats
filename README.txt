# Mutare Eats — first map-based prototype

## Run locally
1. Extract this ZIP.
2. Open `index.html` in a modern browser with internet access.
3. Allow location access only if you want to use **Near me**.

Some browsers restrict location and service-worker features when opening files directly. For proper PWA installation, publish the folder to an HTTPS static host.

## Publish free
A simple option is GitHub Pages:
1. Create/sign in to GitHub.
2. Create a public repository named `mutare-eats`.
3. Upload all four files/folders in this ZIP to the repository root.
4. In repository Settings → Pages, choose deploy from branch `main` and folder `/ (root)`.
5. Open the published HTTPS URL on Android Chrome → menu → Add to Home screen / Install app.

## Data and limitations
- Food businesses are queried live from OpenStreetMap via public Overpass API endpoints.
- The search is centred on Mutare (-18.9707, 32.6709) with an approximately 13 km radius.
- Coverage depends on what volunteers have mapped. It is not a complete or verified directory.
- Phone numbers, addresses, opening hours, menus and websites appear only when mapped.
- This prototype does not accept orders, take payments, store accounts, or provide an admin panel.
- Public Overpass endpoints and OSM tiles are community services with fair-use policies. Do not overload them or use this setup as a high-traffic commercial backend without reviewing service policies and arranging suitable infrastructure.
- OpenStreetMap data is licensed under the ODbL. Keep attribution visible.
