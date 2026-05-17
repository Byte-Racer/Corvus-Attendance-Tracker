# Corvus
### Forged by ByteRacer

A gamified attendance tracker that is easy to use and shows you detailed analytics on your attendance, and tells you exactly how many classes you can miss before hitting 75%, or how many you need to attend back-to-back to recover. Built because my college portal takes two weeks to update and by then it's already too late to salvage anything.

---

## The story

My college's official attendance system runs on a massive backend and updates with a significant delay. You only find out you're in trouble after the damage is done. I needed something that updated quick and that I could keep track of, so I built Corvus.

---

## What it does

### Margin Tracking
Per subject, it shows your current attendance %, how many classes you can still miss safely, and if you're already below 75%, exactly how many consecutive classes you need to attend to get back above it. Theory and labs tracked separately because labs are 100% mandatory, no margin there.

### Today's Classes
Pulls from your timetable and shows what you have today. Mark present, bunked, or cancelled directly from the home screen. One tap, done.

### Schedule Builder
Set up your weekly timetable with multiple variants, regular week, exam week, whatever. Switch between them as needed. Simply tap on timetable slots to update your timetable.

### Retroactive Editing
Forgot to mark something three days ago? Go back and fix it. The calendar view lets you edit any past entry.

### The Crow
Your character is a crow. Starts as an egg. Evolves through multiple stages up to Eternal Corvus based on your XP. You earn XP by attending classes, maintaining streaks, keeping labs perfect. STR, INT, VIT stats, 16 achievements, full evolution chain. Completely unnecessary, completely worth it.

---

## Stack

Pure frontend: HTML, CSS, JavaScript. No framework. Hosted on Netlify.

All data lives in localStorage, no login required. The downside is clearing your browser data wipes everything. Use the built-in JSON export regularly to back up.

---

## Limitations

- No backend yet, localStorage only
- Data does not sync across devices
- Clearing browser site data = data loss, export your backup regularly

Backend, auth, and cross-device sync are planned

## Planned features and updates
- Database and auth 
- Editable attendance thresholds instead of the fixed 75% and 100%
- Editable timetable slot timings

---

## Live
[corvusattendance.netlify.app](https://corvusattendance.netlify.app)

---

*Forged out of academic frustration. Semester by semester. Stay tuned*
