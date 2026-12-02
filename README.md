# GGU

**A season pass for college esports.**

GGU turns school pride into season-long support. Fans earn rewards for watching matches, making predictions and showing up to events, and that participation helps sustain their school's team. This repository holds a working demo of the fan app, built around USC Esports.

## The problem

Support for esports in the US should start early, but college teams can't afford to practice and close the gap.

- **0** North American teams made it past the Swiss stage at Worlds 2025.
- **$211K** is the median yearly budget of a college esports program.
- **$8K** is the most a USC club can get from student government per year.

*Sources: Leaguepedia, EdTech Magazine (2026), USC USG.*

## Who it's for

Our fans already care. They just need a way in.

| Fan | What they told us | What GGU gives them |
| --- | --- | --- |
| **The student fan**, a USC sophomore who plays LoL | "I found out we smashed Stanford after it was already over." | Watch-party check-ins that earn XP |
| **The team parent**, parent of a varsity player | "Football players get a stadium. I get a Discord link." | Watch from anywhere and back the team for free |
| **The proud alum**, a USC grad from the varsity team | "I've given to football every year, but for my old team I just follow Instagram." | Engaged fans bring the team steady sponsor money |

## How the season pass works

Show up for your team and progress through the season. Watching matches, making predictions and attending events earn points toward rewards.

1. **Rookie:** join your school's pass for free and start earning points.
2. **Varsity:** keep participating to unlock more rewards.
3. **MVP:** reach the top tier for exclusive team perks.

**Pain relievers:** free to join with no subscription; matches and ways to take part in one place; support your team without having to spend.
**Gain creators:** rewards for watching, predicting and attending; campus offers and exclusive team perks; a stronger connection with your team and fellow fans.

## Strategy

1. **Start with USC:** build around students, alumni and families who want to support their school's team.
2. **Make participation rewarding:** connect watching, predictions and attendance to progress and meaningful perks.
3. **Grow from a proven pilot:** test engagement and funding at USC before expanding to other college programs.

### Go-to-market

- **Beachhead client:** on-campus promotion for USC Esports (tabling, social channels) to drive an early client base.
- **Distribution partner:** Overwolf already hosts similar apps, and many esports fans own at least one Overwolf app, which removes a major barrier to adoption.
- **Marketing partners:** decentralized marketing through SC Live (USC's streaming club) and local Twitch streamers.

### Market sizing

| | Per season | Basis |
| --- | --- | --- |
| **TAM** | $4.494M | 428 U.S. college esports programs (350 varsity + 78 student-run clubs) |
| **SAM** | $157.5K | 15 Big Esports Conference programs, the initial conference-led sales segment |
| **SOM** | $63K | 6 partner programs by Year 3 (a target, not current traction) |

Each program is modelled at $10,500 in sponsor packages per season: $8K presenting + $2K reward + $500 local.

### Competition

No competitor we compared partners with college programs.

| | Gameplay tracking and rewards | Fan engagement and team loyalty | Competitive community | Collegiate partnership |
| --- | :---: | :---: | :---: | :---: |
| Buff | ✓ | – | – | – |
| DevourPlay | ✓ | – | ✓ | – |
| Fanbase | ✓ | ✓ | ✓ | – |
| **GGU** | ✓ | ✓ | ✓ | ✓ |

### SWOT

- **Strengths:** no rival we compared partners with schools; about 70% gross margin.
- **Weaknesses:** small audience per school; sponsors must be resold every season.
- **Opportunities:** 680+ college programs; all 18 Big Ten schools already compete together.
- **Threats:** bigger fan apps could add college esports; schools may block sponsors.

## Business model

Sponsors pay for the pass; fans pay for extras.

| Sponsors | | Fans | |
| --- | --- | --- | --- |
| Local partners | Campus shops, $500 a season | Gold Track | Premium track, $9.99 a season |
| Reward partners | Fund prizes, $2K + product | Experiences | Watch parties, $10–15 a seat |
| Presenting partner | Names the pass, $8K a season | Merch & extras | MVP-only drops and cosmetics |

**Use of funds:** $150K builds the app and signs the first sponsors: product build $60K (app, season pass, watch-time checks), sales and growth $52.5K (sponsor sales, USC launch events), operations $37.5K (servers, rewards, legal review).

## The demo

The app in this repository is a clickable fan dashboard for a demo season (December 2026):

- **Overview:** active passes, a reward spotlight, followed team updates and prediction highlights.
- **Battlepass:** three passes (Fall 2026, #BeatTheBruins rivalry, Finals Season), each with a reward track and missions that award pass XP.
- **Teams:** follow USC, UC Irvine, UCLA and Stanford and read their updates.
- **Predictions:** a market board of 14 sample markets across three fixtures, with filters and a pick book.
- **Rewards:** the collection of claimed rewards.

Progress (picks, follows, claims, check-ins) is saved in the browser's `localStorage`. There is no backend: teams, fixtures and odds are sample data.

### Run it locally

It is a static site with no build step. Serve the folder with any static server, for example:

```sh
npx serve .
```

### Structure

```
index.html   page shell
styles.css   all styles
app.js       data, state and hash-routed screens (#/home, #/battlepass, ...)
assets/      logo, pass art and reward renders
```

## Team

Juliette, Moe, Roshna and Adheesh.

AI helped with market research (every figure was checked against its source) and drafted business-model options; the team chose the season-pass idea and the free-pass, paid-extras model over a $5 subscription.

---

GGU is a student project and is not affiliated with Riot Games or any school named here. League of Legends art and loot icons belong to Riot Games and are used for demonstration only.
