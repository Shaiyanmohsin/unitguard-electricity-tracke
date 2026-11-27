# UnitGuard - Electricity Unit Tracker

UnitGuard is a light-themed electricity usage tracker built with HTML, CSS, JavaScript, and a small Node.js API. It estimates a bill from the units entered and stores recent calculations in the browser.

## Requirements

- Node.js 18 or newer
- Visual Studio Code

## Run

1. Open this folder in VS Code.
2. Open a terminal and run `npm install`.
3. Copy `.env.example` to `.env`.
4. Run `npm start`.
5. Open http://localhost:3000.

The calculator works without email settings. To receive contact-form notifications, configure the Gmail SMTP variables in `.env` using a Gmail App Password. Never publish your real `.env` file.

## Files

- `public/index.html`: page structure
- `public/css/style.css`: light responsive styling
- `public/js/app.js`: calculator and form behavior
- `public/assets/energy.svg`: local illustration
- `server.js`: calculation and contact API
