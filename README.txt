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
it. when a new version has arrived, pip says so on the main screen: tap the
line to refresh. settings > app > check for updates does the same on demand.
(if you ignore it, the new version simply appears the next time you open tend.)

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

festive days
------------
on a few days pip dresses up and a few small things drift past now and then.
nothing to set up, and it follows each person's own phone clock:
  christmas eve and christmas day (dec 24 and 25)   santa hat, red scarf, snow
  valentine's day (feb 14)                          ribbon, bow, hearts
  st. patrick's day (mar 17)                        green hat and scarf, clovers
  easter sunday (changes each year)                 bunny ears, eggs, blossoms
  canada day (jul 1)                                flag, red and white scarf, maple leaves
  canadian thanksgiving (2nd monday of october)     pumpkin, autumn scarf, leaves
  halloween (oct 31)                                witch hat, jack-o'-lantern, bats
  the first day of spring, summer, autumn, winter   a look for each season
the first day of a season is the day the equinox or solstice falls on, in the
phone's own time zone (so it can land a day earlier or later than a calendar).
people in the southern hemisphere get the seasons the right way round.
to preview any look, add #pip- and the name to the address, for example
  .../index.html#pip-halloween
names: christmas, valentine, patrick, easter, canada, thanksgiving, halloween,
spring, summer, autumn, winter. take the #pip-... part off to go back to normal.
pip stays plain while the opening scene is playing.

sharing tend with others
------------------------
send people the github pages address. each person adds it to their own home
screen and starts with an empty garden. tasks are saved only on each person's
own phone, so nobody sees anybody else's. everyone hears the music files you
uploaded, so use songs you are happy to share.

the harvest basket
------------------
finished tasks wait in pip's journal (tap the buds), under harvest basket, for
about a month (up to 60). tap one to put it back or delete it forever.
  - put it back: the task returns to its category, in focus if it was. if it
    was finished today, the drop it earned today is taken back too.
  - delete forever: asks once, then it is gone for good.
  - empty the basket deletes everything in it (also asks first).
tasks you pull up (remove) and recurring tasks never go in the basket. the
basket is part of your data, so backup files carry it too.

backups and moving your tasks
-----------------------------
the home-screen app keeps its own storage on the phone. deleting its icon or
clearing website data erases it, so keep a backup.
  - settings > backup > save backup file. the share sheet opens: choose save
    to files (icloud drive works well). the file is named
    tend-backup-YYYY-MM-DD.json and holds tasks, categories and pip's progress.
    it does not hold the music file.
  - to restore, or to move to a new address or phone: settings > backup >
    restore > choose a backup file. tend shows how many tasks it found, and you
    tap restore to replace what is there. an undo button appears for a few
    seconds afterwards.
  - copy my tasks (and pasting it back under restore) still works too.
