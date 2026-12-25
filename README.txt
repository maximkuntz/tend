tend on github pages
====================

1. in your github repo, upload everything in this folder to the top level
   (index.html, sw.js, manifest.webmanifest, the three icon-*.png files and
   the splash folder). on github.com: add file > upload files, and drag it all in.
2. repo settings > pages > deploy from a branch > main (root). wait a minute.
3. on your iphone, open https://YOURNAME.github.io/YOURREPO/ in safari,
   tap share > add to home screen.
   (if you added an older version before, delete that icon first so the new
   icon and launch screen are picked up.)

fonts and offline
-----------------
the fonts are built into the page, so tend looks the same with or without a
connection. after the first visit it also opens offline, and it opens fast
because it starts from the copy on the phone. when you upload a new version,
open tend once while online to fetch it, then close and open it again to see
it. (the first launch after an update still shows the previous version.)

music and scenes
----------------
two kinds of sound can come from files in the repo. both are optional.

1. the regular music. upload one mp3 named music.mp3 next to index.html.
   everyone starts with that song, and each person can swap in their own from
   the home-screen app (sliders button > music > choose mp3) or switch it off.
   a song someone picks stays on their phone only.

2. the music for pip's story scenes. these are set by you in the repo and
   cannot be changed in the app:
     scene-open.mp3   the opening scene (the seed and the window, about 13 seconds)
     scene-1.mp3      chapter 1, pip's first flower (about 10 seconds)
   each plays in place of the regular music during its scene, then the
   regular music comes back. a scene with no file plays its own small chimes.
   as more chapters get scenes, they follow the same pattern: scene-2.mp3 and so on.
   if someone switches the music off, scenes use the chimes.

tips for the audio files
   - keep each scene clip short, about the length of its scene, and well under
     1 mb. music.mp3 can be a few mb.
   - upload only music you have the right to share. a github pages site is
     public, so anyone can download these files.
   - keep the file names exactly as above (lowercase).
   - after you upload or replace a file, it can take a few minutes to appear,
     and phones pick up the change the next time they open tend online.

sharing tend with others
------------------------
send people the github pages address. each person adds it to their own home
screen and starts with an empty garden. tasks are saved only on each person's
own phone, so nobody sees anybody else's. everyone hears the music files you
uploaded, so use songs you are happy to share.

moving your tasks
-----------------
the home-screen app keeps its own storage. in the old version: settings >
backup > copy my tasks. in the new home-screen app: settings > backup >
restore, paste, and tap restore from this text.
