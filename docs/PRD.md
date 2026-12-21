# Product requirements: Danies SDM portfolio

Last updated: 20 December 2026

## Purpose

Turn visitors into freelance enquiries. A visitor should recognise their own problem,
see that Danies has solved similar ones, and message him on WhatsApp.

## Who it is for

| Visitor | What they need from the page |
|---|---|
| Local business owner around Chennai | Proof of real shops and sites, prices in ₹, WhatsApp |
| Overseas client from a freelancing site | Proof of quality, prices in $, a quick way to get in touch |
| Recruiter or hiring manager | Full-time experience, skills, resume |

## Positioning

Danies works like a forward-deployed engineer: start from the customer's problem, then
build the solution that fits it. Customer satisfaction comes first. The page talks about
problems and outcomes before technology.

## Sections

| Section | Requirement |
|---|---|
| Header | Links to every section, and an "Available for work" link. Menu button on small screens. |
| Hero | Says what Danies does. Shows Herb Aurora and Kolagalam on two phones. Start a project, WhatsApp and resume links. |
| Services (`#services`) | "What's the problem?" leads to a three-branch tree: Apps, Websites, Quick help. Each shows a large "Starts from" price, the top of the range in small text, and a large WhatsApp button. |
| Work (`#work`) | Herb Aurora and Kolagalam as large client cards, each starting with the customer's problem. Full-time job projects sit below in smaller cards. Every card's cover and "View screens" button open the same pop-up gallery. |
| About (`#about`) | Short introduction, current role, years of experience and number of projects. |
| Skills (`#skills`) | Grouped lists, easy to scan. |
| Contact (`#contact`) | Work email, WhatsApp, phone, Instagram, GitHub and LinkedIn. |

## Services and prices

| Service | Covers | ₹ | $ |
|---|---|---|---|
| Apps | Android and iOS apps | ₹35k – ₹2 lakh | $450 – $2,500 |
| Websites | Business sites and online stores | ₹15k – ₹80k | $200 – $1,000 |
| Quick help | Bug fixes, UI → code, small features | ₹1.5k – ₹12k | $25 – $150 |

The page shows the starting price large (₹ with $ beside it) and "up to" in small text. Exact prices are agreed on WhatsApp. The values the site
uses are in `src/data/site.ts`; update this table when they change.

## Design direction: Neon Editorial + Bento

- Near-black page with lime as the main accent, and marigold and pink as supporting colours.
- Very large headline type, with one italic serif word for contrast.
- Rounded cards in a grid, and real app screens instead of stock images.
- Small local touches: a Tamil greeting, a kolam pattern and "Based in Chennai".
- Calm and centred on desktop, with empty space on both sides.
- Light motion only, and none for visitors who ask for reduced motion.

## Quality bar

- Nothing overflows sideways from 390 px phones to 1920 px monitors.
- Text never drops below 11 px, and stays at 12 px or more on phones.
- Every image loads, and every project gallery opens on mobile and desktop.
- Every WhatsApp link uses the +91 number.

## Not included for now

- A detailed job-by-job price list
- Contact form, backend, CMS or blog
- Client reviews and freelancing profile links, until Danies supplies them
