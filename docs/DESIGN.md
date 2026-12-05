# FitPlan design notes

Direction: **iron & chalk**. The interface borrows from the gym itself instead of generic app styling.

## Colour
- Dark mode text is a slightly dimmed chalk (#e2e6e1), and primary buttons and selected states are a dimmed chalk too (#d4dad3), so a dark screen has no pure-white glare.
Colours come from competition weight plates, and every colour carries a meaning in the app:

| Plate | Light | Dark | Means |
|---|---|---|---|
| Red (25 kg) | `#c9343a` | `#e06a6e` | Protein |
| Yellow (15 kg) | `#c99400` | `#e6bd4c` | Carbs |
| Green (10 kg) | `#2e8f57` | `#5cc28a` | Fat |
| Blue (20 kg) | `#2f6cc0` | `#6fa1e6` | Water |

Everything else is neutral:
- **Light ("chalk")**: background `#eceeeb`, panels `#f8f9f7`, text and primary actions in iron `#1d2327`.
- **Dark ("rubber floor")**: slate `#1b1f22` (not pure black), panels `#23282c`, text and primary actions in chalk `#e8ebe7`.

A third colour marks training: **turf green**, after the sled track on a gym floor (`#4a7a0c` light, `#c2ec55` dark). It is used only for the workout side of the app: the logo, the week strip, workout numbers, today's session, finished sets, the workout progress bar and the strength chart. It is a yellow-green lime, kept clearly apart from the bluish green used for fat, and it never appears in the nutrition views. Primary buttons stay ink.

Streaks get their own **flame orange** (`#e4560a` light, `#ff8a3d` dark), used only for the streak flame, the "ends tonight" warning and nudges, so a flame always means a streak.

## Type
- **Changa** (500–800) for page titles, the board and big numbers. Card titles stay in Readex Pro 600, so only one thing per screen shouts. Its squared letters read like a scoreboard or a team jersey, in Arabic and Latin alike.
- **Readex Pro** (300–700) for everything else: body text, labels, inputs.
- Scale, ratio 1.25: 12.8 / 14 / 16 / 20 / 25 / 31 / 39 / 49 px.
- Numbers always use Western digits (0-9) and tabular figures, so columns line up.
- The type itself does the work on the Today page: the session name is set at 49 px on the chalkboard.

## Layout
- Panels only wrap things that are used together (logging a workout, adding food). Lists inside them are separated by rules, not more cards.
- Radius follows hierarchy: 26 px the chalkboard, 20 px panels, 12 px controls, 8 px small controls, pills for chips.
- No drop shadows. Panels have no border: the surface colour alone separates them from the page, so they don't all look like the same boxed card.
- Facts are spaced apart in a row (`meta()` helper), never joined with dots.
- No emoji in headings or labels. The only emoji is the 💪 reaction, because it is the reaction itself.

## The plan page
- **Your week** comes first: seven cells, training days numbered in the order you do them, rest days quiet, today outlined. Tapping a day jumps to it.
- Each day reads like a workout card: number, weekday, name, then the facts (exercises, sets, about how long) and the muscles it hits. Exercises are a numbered list with sets × reps aligned on one side.
- Editing is a separate mode behind **Edit**, so the page you look at every day isn't a wall of inputs. A day with no exercises opens in edit mode.

## The one bold element
**The chalkboard.** Today's session sits on its own board: dark iron on the light chalk page, and deep turf green ("turf at night") on the dark rubber floor. A light board in dark mode was tried and dropped: a big bright block at night is tiring to look at. The session name is set large in Changa. Under it there is one chalk mark per set, grouped by exercise, like the tally marks lifters scratch on a gym whiteboard. Ticking a set fills its own mark in turf green, so you see where you are in the session at a glance. The sign-in page uses the same board, so the app's look starts at the first screen.

**The plate calculator** does a similar job inside each exercise. Under every barbell exercise, a drawing of one side of the bar shows which plates to load, in plate colours, and updates live as the weight changes. It is decoration that does a job lifters actually need.

## Writing
- Plain verbs, sentence case, the user's words: "Save workout", "Copy yesterday".
- Empty states say what to do next.
