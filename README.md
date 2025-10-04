# papa-pizza

Modern pizza ordering app in React (Redux Toolkit, Tailwind).
A modern, responsive pizza-ordering app built with React, React Router, Redux Toolkit, and Tailwind CSS.

Learning source (credit)

Based on the Udemy course “The Ultimate React Course 2025: React, Next.js, Redux & More”
by Jonas Schmedtmann.
This repository contains my own UI/UX redesign and additional improvements on top of the original learning project.

What I changed (my enhancements)
Visual design

Italian-inspired theme: basil green (primary), terracotta (accent), cream background.

Subtle gingham (checkered) background on the app shell; content stays on clean white cards.

Typography: Inter + Heebo for crisp Latin/Hebrew coverage.

Header: light, sticky header with cleaner search and softer focus styles.

Cards everywhere: Menu items, cart items, and forms use rounded cards with gentle shadows.

Imagery: Menu thumbnails are smaller (sharper), with an optional “Sold out” badge overlay.

UX & behavior

Priority toggle with a proper sliding knob (accessible peer pattern).

Live ETA tracker on the Order page:

Auto-updates every second (no manual refresh).

Smooth progress bar that fills while you stay on the page (starts at 0% on page load).

Consistent focus rings, hover states, and button variants:

primary (basil green), secondary, round, cta (terracotta), danger (red for destructive only).

Theming & Tailwind

Tailwind config extended with custom colors: basil, terracotta, cream.

Global utilities: .input, .loader, .bg-gingham.

100dvh height fix for mobile viewports.

Replaced red accents with basil green across inputs, buttons, badges, and progress.

Tech stack:

React, React Router

Redux Toolkit (cart & user state)

Tailwind CSS (+ @tailwindcss/typography)

Geolocation + reverse-geocoding helper

Core features (course baseline + my polish)

Browse menu, add/remove pizzas, update quantities

Create order (name, phone validation, address with geolocation autofill)

Mark order as priority (toggled)

View order details with live ETA + auto-updating progress bar

Search order by ID

Environment / APIs

If you use reverse geocoding, provide your key/config in services/apiGeocoding (or .env).
Make sure the browser has permission to access Geolocation.

Design notes

Primary actions = basil green, destructive = red, accent/CTA = terracotta.

Keep the gingham background on the outer shell (e.g., AppLayout), while cards remain white for readability.

Inputs: rounded, subtle border, green focus ring.

Buttons: rounded-full, consistent spacing; variants listed above.

Credits

Based on “The Ultimate React Course 2025: React, Next.js, Redux & More”,
created by Jonas Schmedtmann (Udemy).
This project is an independent redesign/enhancement and is not affiliated with or endorsed by the course/instructor.

License

Educational/portfolio use. Review third-party course terms before commercial use.
