# Conexus – Alumni Management Platform

> One place for alumni directories, mentorship, events and fundraising.
> A front-end prototype built for a hackathon.

**Live demo:** _add your GitHub Pages / Netlify link here_

![Conexus dashboard](dashboard.png)

## The problem

Most institutions keep alumni data in spreadsheets, email lists and social media groups. Graduates drift away, mentors are hard to find, event turnout is unpredictable and fundraising campaigns are hard to track.

## The solution

Conexus brings alumni relations into a single platform. This repository contains a working prototype that shows the core flows: finding alumni, requesting mentorship, joining events and donating to campaigns.

## Features

| Feature | What it does in the prototype |
| --- | --- |
| **Alumni directory** | Search by name, company or role. Filter by graduation year and industry. Send connection requests. |
| **Mentorship** | Browse alumni who offer mentoring and request or cancel a mentorship. |
| **Event management** | RSVP to reunions and career events. The attendee count updates live. |
| **Fundraising** | Donate to campaigns and watch the progress bars update. |
| **Personal dashboard** | Summary of your connections, requests, events joined and total donated. |
| **Accounts** | Sign up and sign in. The navbar updates to show the signed-in user. |
| **Communication** | Contact form and newsletter signup with instant feedback. |
| **Responsive UI** | Mobile menu, animated stats, keyboard-friendly modals (press Esc to close). |

All interactions are saved in the browser's `localStorage`, so the demo keeps your progress between visits. Use **Reset demo data** in the demo section to start over.

## Tech stack

- HTML5
- CSS3 (custom properties, grid, flexbox, responsive layout)
- Vanilla JavaScript (no frameworks or build step)
- `localStorage` for persistence

## Getting started

No installation needed.

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

Then open `index.html` in your browser. For a local server, you can run `npx serve` or use the VS Code Live Server extension.

## Project structure

```
├── index.html     # Page structure, demo section and modals
├── style.css      # Styling and responsive rules
├── script.js      # Demo app logic, auth, modals and animations
├── campus.png     # Hero background
├── dashboard.png  # Hero dashboard image
├── icon1–6.jpg    # Feature icons
├── graduates.jpg  # Benefits section image
└── sarah.jpg, chen.jpg, lisa.jpg  # Testimonial avatars
```

## Customising the demo data

The sample alumni, events and campaigns are plain arrays at the top of `script.js` (`ALUMNI`, `EVENTS`, `CAMPS`). Edit them to match your institution.

## Limitations

This is a prototype, not a production system.

- Accounts and passwords are stored in plain text in the browser. This is for demonstration only and is not secure.
- There is no backend or database, so data is not shared between users or devices.
- Donations do not process real payments.
- Testimonials and statistics are placeholder content.

## Roadmap

- [ ] Backend and database (Node.js with PostgreSQL, or Firebase / Supabase)
- [ ] Secure authentication with hashed passwords and role-based access (admin, alumnus, student)
- [ ] Admin dashboard with engagement and fundraising analytics
- [ ] Smart mentor matching based on field, skills and goals
- [ ] Email notifications for events and mentorship requests
- [ ] Payment gateway for donations

## Contributing

Ideas and pull requests are welcome. Fork the repo, create a branch, and open a pull request describing your change.

## License

Released under the MIT License. Add a `LICENSE` file to your repository if you want to use it.

## Team

Built by _your name / team name_ for _hackathon name, year_.
