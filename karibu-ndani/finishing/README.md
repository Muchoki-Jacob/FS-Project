# How the finished walk videos are made

`public/experience/walk-wide.mp4`, `walk-mid.mp4` and `walk-tall.mp4` are made from `karibu-ndani/video/karibu-ndani-arch.mp4`
(2026-12-26). To change the walk (its light, sun, pace), make them again:

1. Work on a copy of the code at commit `ce6f9b8`, which still has the modules the page reads the clip's measurements from
   (`git show ce6f9b8:src/content/clipPan.ts` and so on). Put `bake-page.tsx.txt` there as `src/app/bake/page.tsx`. Its imports from
   `./old/` are those modules: karibuNdani, skyOutlines, clipPan (content); skyOutline, walkInView, sunPlace, smoothTrack (lib).
2. `walk_srv.py` is a small local helper on port 8791 that serves and saves files in a `walk/` folder. It needs `f/000.jpg` to `f/358.jpg` (the
   clip's frames), `cam.bin` and `fix.bin` (here: the clip's measured camera and its correction) and `flow.bin` (how each part of a frame
   moves to the next, for the in-between frames; made by `motion.py` and `motion2.py`; too large to keep here).
   `steady_path.py` works the correction out from the measured camera.
3. Open `/bake` in Chrome. `bake.still("wide", 2.5)` saves one picture to look at; `bake.encode("wide", 12.35)` makes the video (a minute or so).
   Bit rates used: wide 5.2, mid 3.7, tall 3.4 million a second.
4. `mux.py out/wide out/wide.mp4` packs it as an MP4. `smooth.py` measures its movement frame by frame.

What each video's first frame shows, and its sun, must match `src/content/walkVideos.ts`. Remove `src/app/bake` afterwards.
