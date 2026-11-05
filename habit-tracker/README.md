# HabitFlow - Habit Tracker

Track your daily habits and keep your streaks going.

Built with **HTML, CSS, JavaScript and Bootstrap 5**.

## Features

- Add a habit (name + category)
- **Done today** button: adds 1 to the streak and can't be pressed twice in the same day
- **Start a new day** button: habits that were not done go back to streak 0
- Delete a habit (asks for confirm first)
- Filter: all / done / not done
- 3 cards at the top: done today (like 2 / 5), number of habits, best streak. They update after every change
- Everything is saved in localStorage
- Error messages under the fields:
  - Name: at least 3 letters, and the same habit can't be added twice
  - Category: must be chosen

### Bonus

- **Progress bar**: done today out of all habits (turns green at 100%)
- **Undo** "Done today" (the streak goes back down by 1)

## Run it

Open `index.html` in the browser (internet is needed for Bootstrap and the font).

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![desktop](screenshots/desktop.png) | ![mobile](screenshots/mobile.png) |
