# Patrick Scallon | Portfolio

A personal portfolio for Patrick Scallon: a student, entrepreneur and builder with interests in finance, commercial real estate and technology.

It is a Next.js (App Router) site with a quiet editorial ivory design, a milestone timeline, two product case studies, two research papers with sources, Claude Academy credentials, a contact form, and an interactive 3D keyboard that displays skills on its keycaps.

> Built from the open-source 3D Portfolio template by Naresh Khatri (MIT). The template's license is kept in [LICENSE](LICENSE).

## Pages

| Route | Contents |
| --- | --- |
| `/` | Introduction, three verified figures, a short summary, two product cards, a "right now" list, and a contact call to action |
| `/about` | Editorial about page with a portrait and three "what shaped me" points |
| `/experience` | Interactive milestone timeline and experience details |
| `/projects` | Index of the two products |
| `/projects/math-compass` | Case study: origin, problem, solution, features, technical decisions, skills, live link |
| `/projects/daybook` | Case study, labeled as a preview that requires sign-in until its permanent deployment is ready |
| `/research` | Two papers with summaries and key findings |
| `/education` | Education, Claude Academy courses and badges, upcoming workshop, and the 3D keyboard skills section |
| `/interests` | Reading, chess, classical music, menswear and brand history, travel |
| `/library` | Sources behind each paper |
| `/contact` | Contact form and LinkedIn |

## Run locally

Requires Node.js 20.9 or later and pnpm 11 (`corepack enable` or `npx pnpm@11.20.0`).

```bash
pnpm install
cp .env.example .env.local   # fill in values only on your machine
pnpm dev
```

Other scripts: `pnpm build`, `pnpm start`, `pnpm typecheck`, `pnpm lint`.

## Configuration

See [.env.example](.env.example). Summary:

- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`: required for the contact form to deliver. Without them, the form says plainly that the message was not sent.
- `CONTACT_FROM_EMAIL`: optional sender address.
- `NEXT_PUBLIC_SITE_URL`: public origin for metadata and the sitemap.
- `NEXT_PUBLIC_WS_URL`: leave unset unless you run a socket server for the shared keyboard counter.

Analytics, the promo toast, live cursors, online users, chat and the multiplayer mini game have been removed from the site. No game server ships with it.

## Notes

- **Fonts.** Inter Tight, Instrument Serif and JetBrains Mono load from Google Fonts at runtime. If that is blocked, the page falls back to system font stacks. The build does not depend on the network.
- **3D keyboard.** The keyboard appears on the Education page and falls back to a plain grid when WebGL is unavailable or reduced motion is preferred.
- **Shared keyboard counter.** The counter needs a socket server. It shows as unavailable unless `NEXT_PUBLIC_WS_URL` is set.

## Credit and license

Built from the open-source [3D Portfolio](https://github.com/Naresh-Khatri/3d-portfolio) template by Naresh Khatri, released under the MIT License. The original copyright notice is preserved in [LICENSE](LICENSE).
