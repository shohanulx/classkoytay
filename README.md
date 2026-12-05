# classkoytay

**Designed & built by [shohanulx](https://github.com/shohanulx)** · RUET EEE

An app for RUET students: your class routine, attendance marks, class tests (CTs), lab tests, the EEE syllabus, the faculty directory and lab-report cover pages in one place. It runs as an **Android app** and as a website, and you can sign in with Google so your data is backed up.

**Get the Android app:** download it directly from [Google Drive](https://drive.usercontent.google.com/download?id=1DlhcakbZJJui6Gz-nmn0uYRE3hnYebSf&export=download&confirm=t), or open [Releases](https://github.com/shohanulx/classkoytay/releases/latest) on your phone, download `classkoytay.apk` and open it. If Android asks, allow "Install unknown apps". **Web version:** https://shohanulx.github.io/classkoytay/

## What it does
- **Every semester (1-1 to 4-2)**: tap the semester name at the top to switch between semesters or start a new one (level, section, routine, running week). Each semester keeps its own routine, attendance and CTs, and old ones stay saved. The course picker shows that semester's syllabus courses, the 4th-year electives, and every other course for retakes. When week 14 ends, Today offers to start the next semester.
- **Share a routine**: in Routine → Edit routine, tap **Share with section** to send a link. A classmate who opens it gets the whole routine imported in one tap, so only one person in the section has to type it in each semester.
- **Today**: a 3D card with the next class and a live countdown, your absences, the next test, quick buttons (Routine, Lab cover, Lab data, Faculty) and a "Did you attend?" list for past classes that still have no mark.
- **Routine**: opens on **Day by day**: tap a day chip or swipe the 3D card carousel to see that day's classes, rooms, teachers and breaks. **Week grid** shows the whole week, and **Edit** is the Sat–Wed grid with periods 1–9 (8:00 AM – 5:00 PM). You fill the boxes yourself each semester. A lab takes 3 periods. You can also import the 2024-series 2-2 routine for Section A, B or C, which matches the PDF effective 14 Nov 2026.
- **Week control**: you set which week is running and the Saturday it starts, and you can change it any time from the week chip.
- **Attendance**: mark each class Present, Absent or Off (not held), or mark a whole day as a holiday. Marks follow syllabus §14.2 (90% or more → 10, 85% → 9 … below 60% → 0) and are counted over the full 14 weeks. Each course also has a "what-if" table and a week-by-week history. The top strip shows how many classes you've missed in each course.
- **Class tests**: every theory course has 4 CT boxes. Tap one to schedule it on a routine slot, enter your marks, or mark yourself **absent** (counts as 0). After all 4, **Calculate average** shows which CT is dropped and the best-3 average out of 20 (§14.1). You get a reminder the evening before and at 7 AM on the day.
- **Lab tests**: for sessional courses, add a lab test, quiz, lab final, viva or report as soon as it's announced (on a lab slot from your routine or any date), with marks or absent. They get the same reminders as CTs.
- **Course summary**: Today lists every course of the semester with its code, full name, credits and teachers, so you never have to remember what "EEE 2213" means.
- **Faculty**: 431 RUET teachers (54 in EEE) from the department websites, by department, with photo, designation, phone (Call / WhatsApp), email, office, research field, education and positions. "Teaching you" is matched from the routine initials (e.g. SHR → Sunjidah Hossain). You can add teachers or fix a designation or phone number.
- **Lab report cover**: three steps: tap the lab, type or pick the experiment name, check the details, then make the PDF. It generates the RUET EEE cover page (logo, department, LAB Report, course code and title, experiment no. and name, submitted by/to, dates) as an A4 PDF. The course, teacher with designation, experiment number and dates come from your routine; you only type your name, roll and the experiment name once.
- **Syllabus**: all 8 semesters (1-1 to 4-2) of the RUET EEE 2024 syllabus, with search, full course outlines, electives, each lab's experiment list and the marks breakdown.
- **Lab data tables**: pick a lab and experiment and get a ready data table with the right columns and units. Calculated columns (e.g. % error, P = W₁+W₂, cos φ) fill in as you type, and you get means, a graph (with log-x option) and notes. You can edit the columns and formulas, then export to PDF or CSV, or jump to the cover page.
- **Auto attendance by location**: during class time, if you enter the EEE (Academic Bldg-02) or CSE (Academic Bldg-01) building, the class is marked present. On Android the phone also takes GPS checks at the start, middle and end of every class, so a missed building-entry event no longer loses the class. A class is marked absent only when at least two checks clearly put you outside; anything uncertain goes to "Did you attend?" instead. Being elsewhere on campus doesn't count. A manual mark always overrides an automatic one.
- **Google login + backup**: sign in from Settings, or with "Continue with Google" on the first screen. Your routine, attendance and CTs are saved to your Google account through Firebase, and each account can only read its own data. On a new phone, sign in and everything comes back. Your location is never uploaded.
- **Reminders**: a summary of tomorrow's classes, labs and CTs at a time you choose, a reminder N minutes before each class, and an `.ics` calendar export with alarms built in.

## Android app
- **Background attendance:** Android's own geofencing wakes the app when you enter or leave the EEE or CSE building, and exact alarms take a location fix during each class, even when the app is closed or after a restart. Next time you open the app, it turns those events into present/absent marks. Set Location to **"Allow all the time"** when asked.
- **Reminders:** scheduled on the phone for the next 10 days and refreshed each time you open the app. They ring even when the app is closed.
- **First launch:** the app asks for notifications, then location, then "Allow all the time", so reminders and auto-attendance work from day one.
- **Saving files:** PDFs, backups and calendar files open Android's share sheet (save to Files or Drive, or send on WhatsApp).
- **Builds:** every push to `main` builds a signed APK with GitHub Actions (`.github/workflows/android.yml`) and publishes it as a Release. The signing key is committed only AES-256 encrypted (`android/release.jks.enc`) and unlocked with the `KEYSTORE_PASS` secret. Keep the backup in `classkoytay-keys`, because every update must be signed with the same key.

## Develop
```
corepack pnpm install
node scripts/build-web.mjs                          # bundles src/bridge.js -> js/bridge.js, copies the web app to dist/
node node_modules/@capacitor/cli/bin/capacitor sync android
python -m http.server 3020                          # web version at http://localhost:3020
```

## Limits (web version)
- In the browser, location tracking only runs **while the page is open**. The Android app tracks in the background.
- Browser notifications only show while the page is open or installed. The Android app's reminders always ring.
- The building positions come from OpenStreetMap. To make them exact, stand inside each building once and tap **"I'm inside now"**.
