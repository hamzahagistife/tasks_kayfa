# Spendly - Expense Tracker

Record what you spend and see where your money goes.

Built with **HTML, CSS, JavaScript and Bootstrap 5**.

## Features

- Add an expense (description, amount, category, date)
- Delete an expense (asks for confirm first)
- Filter the table by category
- Sort by amount (low to high / high to low) or by newest date
- 3 cards at the top: total spent, number of expenses, biggest expense. They update after every change
- "No expenses yet" when the list is empty
- Everything is saved in localStorage, so the data stays after refresh
- Error messages under the fields:
  - Description: at least 3 letters
  - Amount: a number above 0
  - Category: must be chosen
  - Date: required

### Bonus

- **Edit an expense**: the pencil button loads it back into the form, then "Save changes"
- **Monthly budget**: save a budget, and the total card turns red when this month's spending passes it

## Run it

Open `index.html` in the browser (internet is needed for Bootstrap and the font).

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![desktop](screenshots/desktop.png) | ![mobile](screenshots/mobile.png) |
