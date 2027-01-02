# AnimSpec Atelier

[Visit the museum](https://animspec.github.io/atelier/) · [Artist collaboration skill](https://github.com/Animspec/animspec-skills/tree/main/skills/animspec-atelier)

An online collection of moving images, stills and studio studies made with AnimSpec.

![Light Years Apart, a point of light between blue and amber profiles](media/crossing.jpg)

## Start a study

Choose Memory, Data, Sound or Imagination. [Edit the starter prompt](https://animspec.github.io/atelier/#artists), [install the AnimSpec skills](https://github.com/Animspec/animspec-skills#install-the-plugin), and paste it into a new assistant session. Switching prompts preserves each draft until you reload the page. Use **Read the full prompt** to check the creative brief, A/B instructions and setup links before copying. The museum sends nothing to an agent. The assistant runs the studio session. For a worked example, compare the [two studies](https://animspec.github.io/atelier/#studio) at 5.5 seconds and open the notes to see how the artist chose the final gesture.

Ask for the master, editable AnimSpec file, source assets, rendering instructions and credits. Exhibition is a separate choice.

## Exhibitions

- **Light Years Apart** brings two profiles together out of 119,625 catalogue stars. Watch the 48-second film, view three stills or compare two twelve-second cuts in the [studio](https://animspec.github.io/atelier/#studio). The finished work uses Study A.
- **The Moon Keeps Time** compresses a day of observations in San Francisco Bay into a 24-second moving print. Three stills show the bay at midnight, low water and late afternoon.
- **[The Smallest Storm](https://animspec.github.io/atelier/#the-smallest-storm)** follows two colliding vortex rings for 32 seconds. Three stills and an [interactive sculpture](https://animspec.github.io/atelier/storm/) let you look inside the currents. Drag or use the arrow keys to turn each of five moments. Toggle Jade or Ember to follow one ring. Use + and − to zoom.

- **[The Second Waking](second-waking/index.html)** follows a paper crane from a dream through two mornings. The exhibition pairs a 60-second scored film with three 4K stills and the two silent 12-second studies. Choose A or B during playback. A single frame carries the two views side by side so switching keeps exact time.

## Visit or run locally

For offline viewing, extract the whole project and open `index.html` in a desktop browser. Keep the media, fonts, storm and second-waking folders beside it.

This is a static website. Serve this directory with a web server that supports byte-range requests, for example `npx --yes http-server . -p 8080`, and visit http://localhost:8080. No external font, video host, tracking script or API key is required. GitHub Pages serves the root of main. All media paths are relative.

Check all four film players and exhibition notes, filter the stills, navigate the viewer with arrow keys and close it with Escape. In the studio, pause at 5.5 seconds and switch between A and B. Only A should show the bright crossing. The controls should preserve playback position.

The sculpture loads only on its own page. Its five snapshots in `storm/points.js` are base64-encoded arrays of little-endian unsigned 16-bit XYZ triples. Each coordinate is offset by 32768 and scaled by 512. Samples come from steps 30, 180, 270, 376 and 620, taking every third particle in each ring. Reset view restores the camera and both colours at the chosen step. Verify each moment, rotation, zoom and colour isolation on touch and keyboard.

## Curating work

To [propose a piece](https://animspec.github.io/atelier/#propose), open a public issue with the preferred credit, a short description in the artist’s own words, permitted uses, viewing conditions, an accessible visual description and the source of any material you adapted. Keep unpublished work private until the artist agrees to public display. A still can stand alone. A moving work benefits from a poster and a short loop with clear sound and timing notes.

The exhibition records and still captions live in museum.js. Keep the corresponding exhibition cards in index.html and records in credits.html in sync. Store web copies in media and retain masters separately. Check frame boundaries, phone viewing, reduced motion, sound and captions where applicable.

## Rights

See [collection records](credits.html) for attribution, source transformations and licenses. The HYG-derived visuals for Light Years Apart are under CC BY-SA 4.0. The fonts have their own license files. No blanket permission to reuse music or other artworks is implied.
