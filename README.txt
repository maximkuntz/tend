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
connection. after the first visit it also opens offline. when you upload a new
version, open tend once while online and it updates itself.

your music
----------
open tend from the home screen > the sliders button > music > choose mp3,
then pick your song in the files app. tend keeps a copy on the phone and
loops it while the app is open.
(optional: upload the mp3 to the repo named music.mp3 and tend will use it
automatically when no song has been chosen on the phone.)

sharing tend with others
------------------------
send people the github pages address. each person adds it to their own home
screen and starts with an empty garden. tasks are saved only on each person's
own phone, so nobody sees anybody else's. (do not upload a music.mp3 to the
repo if you share it, because everyone would hear it.)

moving your tasks
-----------------
the home-screen app keeps its own storage. in the old version: settings >
backup > copy my tasks. in the new home-screen app: settings > backup >
restore, paste, and tap restore from this text.
