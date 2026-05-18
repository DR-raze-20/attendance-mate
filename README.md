# AttendanceMate

A lightweight, client-side attendance calculator and predictor for students.

## Overview

AttendanceMate helps students quickly calculate their current attendance percentage, determine how many classes they can safely miss (or need to attend) to stay above a required threshold, and predict future attendance based on a weekly schedule and target date. The app runs entirely in the browser — no backend required.

## Features

- Calculate current attendance percentage and get visual feedback.
- See how many classes you can bunk or how many you must attend to reach 75%.
- Future Predictor: simulate attendance to a chosen end date using weekday schedules, holidays, and odd-Saturday rules.
- Reset buttons to clear inputs quickly.

## Files

- [index.html](index.html) — main application UI and markup.
- [style.css](style.css) — styling and responsive layout.
- [script.js](script.js) — client-side logic for calculations and UI interactions.
- [LICENSE](LICENSE) — proprietary "All rights reserved" notice and contact for licensing.

## Quick Start

1. Copy or clone this project folder to your machine.
2. Open `index.html` directly in a browser, or run a local static server for the best experience (recommended):

```powershell
# from the project folder
python -m http.server 8000
# then open http://localhost:8000
```

## Usage

- **Current Calculator** tab:
	- Enter `Total Classes Held` and `Classes Attended`.
	- Click `Calculate Attendance` to see your percentage and guidance.
	- Use `Reset` to clear values.

- **Future Predictor** tab:
	- Pre-fill your current totals or enter them manually.
	- Set classes per weekday, number of holidays, whether odd Saturdays are off, and choose a target end date.
	- Click `Predict Future Attendance` to see projected totals and percentage if you attend all future classes.

## Customization

- Update your name and contact in the footer (`index.html`) and in `LICENSE` if you want a different owner string.
- Tweak CSS variables in `style.css` (at the top of the file) to change colors and theming.

## Distribution & Ownership

This project is released under a proprietary "All rights reserved" license. See [LICENSE](LICENSE) for details. For permissions, licensing inquiries, or commercial use, contact the owner via LinkedIn: https://www.linkedin.com/in/drraze

## Contributing

If you want to make changes for personal use, fork the repo locally. For collaborative contributions or commercial use, please request permission via the contact link above.

## Changelog

- 2026-05-18 — Initial UI improvements, footer attribution, license and README written by Dr-Raze.

## Acknowledgements

Built with plain HTML, CSS, and vanilla JavaScript.

---

*Copyright © 2026 Dr-Raze. All rights reserved.*
