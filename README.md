# Cobble Racing: Wismar Altstadt

Single-player 3D racing game through the old town of Wismar. Three laps against three rivals, in German, Traditional Chinese and English. Plain static files, made with three.js.

**Deluxe edition:** `/deluxe/` adds a four-race Grand Prix with a points table and a free race on any of four courses: Wismar, Schwerin, Rostock and Hamburg. It shares textures, cars, fonts and the Wismar data with the classic game.

**Play locally:** `python3 -m http.server`, then open `http://localhost:8000`.
**GitHub Pages:** Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.

**Language links:** German is the default, `?lang=zh` or `/zh/` opens Traditional Chinese, `?lang=en` or `/en/` English.

## Sources and licences

- Buildings, heights and roofs: © GeoBasis-DE/M-V 2026 (3D building model LoD2, CC BY 4.0), changed
- Streets, lamps and missing houses: © OpenStreetMap contributors (ODbL), partly through Overture Maps
- Deluxe, Schwerin and Rostock: same building model. Hamburg: building outlines and heights from OpenStreetMap through Overture Maps, many heights are estimates
- Façade photos: authors and licences in `credits.json`, also shown in the game
- Fonts: Barlow, Barlow Condensed, Noto Sans TC (SIL Open Font License 1.1, see `fonts/`)
- three.js (MIT), Basis Universal transcoder (Apache 2.0)

The cars were drawn for this game and their names are invented.
