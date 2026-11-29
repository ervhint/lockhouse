# How AI was used to build Lockhouse

Lockhouse was built by one person ([ervhint](https://github.com/ervhint)) with **Claude Code** (Anthropic), from 22 to 29 Nov 2026. The AI wrote almost all of the code, tests and docs, and edited the demo video. The person had the idea, decided what to build and how it should feel, and approved every step before it moved on. This file says who did what, what went wrong, and how the AI's work was checked.

It is written from notes kept for every chat (one entry per chat: what the AI did, its mistakes, tool limits, what the person decided, how it was checked).

## The workflow

A written hackathon workflow (kept outside the repo) split the work into phases, each ending at a **gate** the person had to pass by saying yes:

| Phase | What happened | Gate |
| --- | --- | --- |
| P1 Idea | Four idea chats (22–23 Nov), 15 rounds of questions ("grilling"): the person's ideas were tested against the hackathon, the scoring and similar apps until one was picked; novelty checks against the other fest projects | G1 idea locked |
| P2 Stories + flow | 19 user stories and the page flow on a FigJam board (Figma MCP), [docs/DESIGN.md](docs/DESIGN.md) | G2 |
| P3 Samples | 10 look-and-feel samples built from the person's own design references; the person picked one | G3 |
| P4 Pages | Every screen with `{placeholders}` for values, shared components | G4 |
| P5 Plan | Build units U0–U10 with acceptance criteria and test ids ([docs/PLAN.md](docs/PLAN.md)), test plan ([docs/TESTS.md](docs/TESTS.md)) | G5 |
| P6 Build | One unit per chat, tests first, each unit committed only after the person said yes | per commit |
| P7a Test | Code review, a security pass, the golden path in four Chrome profiles, the person's own smoke test, and two units the person added: U11 (stamp a paper on QoreChain) and U12 (Change Readers) | G6 |
| P7b Ship | Deploy to Vercel and the Prod database, the golden path on the live site, then the submission: README, pitch, demo script, video, cover, sample papers, project page, this file | each step on a written list |

Every phase started in a new chat with a written handoff ([PROGRESS.md](PROGRESS.md)), and the model was picked per unit (Opus 5.5 for hard parts like keys, sign-in, the drill, the ship and the video; Sonnet 5.5 for well-scoped parts). [AGENTS.md](AGENTS.md) holds the standing rules the AI followed in every chat.

## What the AI did

- **Idea work:** asked the questions, explained the hackathon's rules and scoring in plain words, checked each idea against similar apps inside and outside the fest, built names from the person's own words, and wrote the final idea file and the first project page texts.
- **Code:** the whole Next.js app: key handling, padlock registration on the testnet, Sign In With QoreChain, the house, locking and signing papers, opening and checking them, the Q-Day Drill (rebuilt in P7 as the thief's own page), removing members, the recovery key, a stamp on QoreChain for every paper, and Change Readers. Plus the database migrations.
- **Tests:** 47 Vitest tests (unit tests and integration tests against the real testnet and a Staging database), the GitHub Actions job, and a script that checks no server secret ends up in the browser files.
- **Research:** read the QoreSeal and QoreSign kits' type files and testnet examples before planning, instead of guessing their APIs. That found two things that shaped the plan: sign-in needs the padlock registered first, and QoreSeal has no "old lock only" mode. It also read the hackathon site's rules, FAQ and project list several times for changes.
- **Ship:** set up the Vercel project (functions in Tokyo, next to the Prod database), copied the settings without printing secret values, ran the first two Prod migrations and compared Prod with Staging table by table, then walked the golden path on the live site in three Chrome profiles.
- **Submission:** the README (live link, how to try it, testnet addresses, credits for every kit and library), a pitch outline mapped to the five judging criteria, the demo script and recording plan, three made-up sample papers for judges in `public/`, the project page texts, and this file. On the person's request it filled in the project page in Claude in Chrome (the person was signed in): kit and feature ticks, demo and video links, description, "How it's made" and the cover, then saved and checked the public page.
- **The video** (see below).
- **Docs:** the plan, test plan, design notes, stories and handoffs.
- **Browser testing:** Claude in Chrome, in four Chrome profiles at once (three family members and a Thief with no keys), on localhost and on the live site.
- **Reviews:** design reviews of each screen (accessibility, layout, writing, type, colour, polish) with contrast measured on the real background picture; a design-critic helper agent in P4; `/code-review` and a security pass in P7.

### The video

The person recorded 9 screen clips with OBS. The AI did the rest of the edit:

- **Voice:** made one script sentence in 43 ElevenLabs voices so the person could listen first (19 stock voices, then 24 from the voice library once the person turned that permission on). The person shortlisted 5; the AI made the full voice in all 5 and rendered the same cut in each. The person picked **Jessica**.
- **Edit:** found the long pauses and every click from still frames (FFmpeg), cut them, and kept the recording's 16:10 size with nothing cropped. It cut out a file dialog that showed a personal folder name.
- **On screen:** captions burned in, a ring on each of the 25 clicks (the recordings have no mouse pointer), the site link (large at the start, then small with a Testnet badge), name labels, and five cartoon scenes drawn in SVG and animated in HyperFrames. Calm background music made with ElevenLabs Music. Loudness evened out with FFmpeg.
- **A recent incident:** on the person's request it searched the news for a recent data leak in Indonesia. The newest case was a hacker group's claim (26 Nov 2026) to have the passport data of 90 million Indonesians, denied by the Directorate General of Immigration (28 Nov). Because it was denied and not proven, the AI wrote it as a claim, kept the denial in the voice, and added a card with both dates and the sources.
- **4K:** HyperFrames' 4K presets are 16:9 only, so the AI set up a 3840 × 2400 frame itself and re-cut the clips from the original recordings. Final: 2:36, on YouTube at https://youtu.be/SzRbQZcDzq4.
- **Thumbnail and cover:** one picture from the app's own house art, used as the YouTube thumbnail and the project page cover; plus the YouTube title, description and chapters.

## What the person decided

- **The idea and its heart:** a family house for important papers; the rule "this is a house, not everyone can enter"; "protect my peace" as the point; the drill as the 30-second moment; that it is about the whole family, not two people. The idea came from the person: after looking at a secret-message idea, they stepped back and brought the "gateway" (a house where everything is locked before it goes anywhere). The person picked the name Lockhouse from names the AI built from their own words, and the tagline from a mix of two options they liked.
- **Scope:** the golden path, what is a Must and what is a Could (the recovery key, removing members, the fake drop-in), 2 MB as the limit, titles hidden from the public store, the sender always a reader. In P7 the person added the stamp on QoreChain (picked from three options the AI offered; nothing is saved if the stamp fails) and Change Readers (only the person who put a paper in can change it). They chose that any member can remove any other member.
- **The look and flow:** picked sample 02 out of 10; approved every change to the approved look; asked for "A File or A Note" on Put In; asked for the House page to be shorter, with Members and Papers pages; agreed the Drill should be the thief's own page, away from the family's pages, and asked for a real "steal, then try to open" flow; chose one approval instead of two when registering the padlock; approved a Get Started page for new visitors.
- **Rules for the AI:** values on screens are always `{placeholders}`, never made-up names or numbers; public copy stays general (no example people or example papers); simplest code first; Chrome only for browser work; plain words; an AI usage note for every chat.
- **Ship and submission:** Tokyo for the live servers and database; deleting the wrong first deploy; the pitch must start with the person's own problem; a part about the AI era ("why now"); more than one sample paper for judges.
- **The video:** recorded every clip; keep 16:10 and never crop; cut the pauses; mark every click; show the site link; picked the voice; asked for the recent incident (as "a recent incident", with its date on screen), more feeling in "I just want my peace", and the 4K version. The person uploaded it to YouTube.
- **Every commit and push**, after seeing the files and the message. Every write to a live database. Funding the test accounts at the faucet, pasting the Supabase server keys into GitHub and Vercel, restoring the demo accounts on the live site, adding the testnet addresses to the project page, and signing in to outside services were done by the person.

## How the AI's work was checked

- Tests first for each unit, then the full suite before each commit (47/47 at the end), and the same suite on GitHub Actions after each push.
- Each unit's acceptance criteria were run in the browser and written into [docs/TESTS.md](docs/TESTS.md) with evidence (timings, network requests, screenshots).
- Every page checked at 375 and 320 px wide for sideways scroll.
- A secret scanner (gitleaks) runs before every commit; the build check searches the browser files for server secrets.
- In P7: a code review and a security pass over every route, migration and screen, then the whole golden path again in four Chrome profiles. After the deploy: Prod compared with Staging by SQL, read-only requests to the live site, and the golden path on the live site.
- README and project page texts checked against the code (every button name) and against the testnet (each demo account's transactions).
- The video: HyperFrames' own check, FFmpeg checks for length, black frames and loudness, and frames of the final file read by the AI. The cover was checked at phone thumbnail size and on the live project page.

## Mistakes the AI made (and how they were caught)

Kept honest, because they show where checking mattered.

**The most common one:** the AI often said a unit was "done" while checks it could have run itself were still open (phone width, the full design review, a second person's view, error messages). The person caught this in most units ("why only partly? you should check them all", "do it lah"). Each time the AI then ran the checks, and they often found real bugs.

Others:

- **The wrong first deploy (P7b).** The first `vercel deploy` went out as Production, not Preview (a project's first deploy always becomes Production). Vercel does not read `.gitignore`, so it also uploaded the private notes folder, the workflow files and the P3 samples; `/samples` was public for a few minutes. The secrets file was not uploaded. The AI caught it by listing the deployment's files; the person said yes to deleting it. A `.vercelignore` was added and later deploys name their target.
- The AI usage notes stopped after 23 Nov. The person caught it on 28 Nov; the AI rebuilt them from every chat's record and the rule was added to AGENTS.md.
- In U0 the AI wrote a faucet link it had guessed. The address did not exist; it was found in U2.
- It wrote role words ("Mom", "Sister") and example names and papers into screen text, and made up values on screens. The person caught it each time; that led to the `{placeholders}` and "general words" rules.
- Its first guess at why pages reloaded in a loop was wrong. The person said other projects didn't loop; the AI compared them and copied the working setup.
- It sometimes skipped or shortened the required design review. The person asked why; the full review then found real problems (contrast, focus, a header too wide on phones).
- It built U11 when the person only wanted it planned. The person caught it; the AI listed the side effects and offered to undo them.
- On the Drill, it built several flows that looked staged or didn't prove anything, without asking first. The person caught each one, and the final 3-step thief flow came from that.
- While fixing layout in U12, several fixes broke something else (buttons out of the card, a name on three lines). The person caught them.
- It once committed and pushed without showing the file list again.
- The code review in P7 found 8 problems in the AI's earlier code. The serious one: a hacked server could add a fake member with their own recovery key. Put In now shows who made the recovery key, and the README lists the limit.
- The security pass found that opened SVG pictures were shown in a way that could let a crafted picture run code on the site. It was fixed before deploy.
- During the smoke test, it removed a House button as part of an option the person had not picked. The person asked why, and it was put back.
- The first pitch outline opened with the product, not the person's own problem. The person caught it.
- Caught by the AI itself: a test run left made-up rows on Staging, a test that passed only because it read nothing, a FigJam diagram whose arrows broke, two voice IDs that did not exist, hidden cards and overlaps in the video scenes, a cover whose text was cut off by the project page's wide banner (re-made and uploaded again), and, in a last check, README steps that named a page title instead of its buttons.

## Tool limits

- The Supabase tool declined some migrations and any SQL with "delete"; the person ran those in the Supabase SQL editor.
- `/security-review` could not start (the repo has no `origin/HEAD`, and it only reviews unpushed changes), so the AI did the same check by hand.
- The Chrome window would not shrink, so phone widths were checked in 375 and 320 px frames.
- The AI may not type secret words on a site that isn't localhost, so the person restored the demo accounts on the live site.
- Sign-ins (GitHub, the faucet, the hackathon site) and their codes were done by the person.
- Long chats ran out of context and went on from a summary.
- The video edit kit was made for talking-head videos, so pauses in silent screen recordings were found from still frames instead. The first 4K render stopped on blank clips; the second run worked.
- The hackathon site can't verify Sign In With QoreChain by itself (signing in sends no transaction), so the README and the video point to the code.

## Every chat

| Chat | Date | What it did |
| --- | --- | --- |
| qorechain-2026-01 to 04 | 22–23 Nov | The idea: 15 rounds of questions, novelty checks, the name, the tagline, the project page texts |
| lockhouse-01 P1 | 23 Nov | Project setup, public repo, licence, project page linked |
| lockhouse-02 P2 | 23 Nov | Stories and page flow on FigJam, AGENTS.md |
| lockhouse-03 P3 | 23 Nov | 10 samples; the person picked 02 |
| lockhouse-04 P4 | 23 Nov | All 10 screens with placeholders, shared components, design reviews |
| lockhouse-05 P5 | 23 Nov | Build plan and test plan |
| lockhouse-06 to 16 P6 | 23–24 Nov | U0 to U10, one unit per chat |
| lockhouse-17 P7a | 24–26 Nov | Code review, security pass, golden path, smoke-test fixes, U11 stamp, House rework |
| lockhouse-18 P7a | 27 Nov | Drill rebuilt as the thief's page, Papers search, fresh-visitor fixes, U12 planned |
| lockhouse-19 P7a | 27 Nov | U12 Change Readers, faster stamp check, layout fixes |
| lockhouse-20 P7b | 27–28 Nov | Deploy, Prod database, live golden path, project page texts, notes rebuilt |
| lockhouse-21 P7b, with a side chat | 28–29 Nov | README, a novelty check, project page ticks, pitch, demo script, recording plan |
| lockhouse-22 P7b | 29 Nov | Video edit, 4K, thumbnail and cover, project page updates, sample papers, final PROGRESS |
| lockhouse-23 P7b | 29 Nov | This file |
| lockhouse-24 P7b | 29 Nov | A last check of the code, tests, live site, testnet accounts, project page, video and GitHub; README steps fixed; the Drill takes only what fits in one download, four small fixes, deployed; a keep-alive job so the free database isn't paused during judging; the project page and README story parts rewritten in the person's voice, from their own words |
| Other side chats | 24–27 Nov | Starting the dev server, a units status check, a novelty check |

## Tools

Claude Code (desktop app) with Claude Opus 5.5, Sonnet 5.5 and, for one small side chat, Haiku 5.5 · Claude in Chrome · Figma MCP (FigJam) · Supabase MCP · Vercel CLI · GitHub CLI · skills for simple code, test-driven development, design review, grilling and video · HyperFrames (video) · ElevenLabs (voice and music) · FFmpeg. The person recorded with OBS.
