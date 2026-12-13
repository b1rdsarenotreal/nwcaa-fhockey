# NWCAA Field Hockey

A commissioner-style college field hockey dynasty for the **NWCAA**, the
National Women's Collegiate Athletic Association. It's 2030: women's athletic
departments have left their schools' combined departments and formed their
own association, for fair resources and treatment. This dynasty covers the
**26 founding schools with field hockey** in six of the NWCAA's conferences:
box scores by quarter, sudden-victory overtime and shootouts, standings, the
RPI and KPI, a voters' poll, conference tournaments, the **NWCAA National
Tournament** through the **Final Four**, coaches, recruiting and the transfer
portal, the offseason and a record book.

It's built on the owner's AAU Field Hockey engine and works the same way.
NWCAA Dynasty (the hub at `../nwcaa-dynasty/`) reads this dynasty's save from
the browser for the all-sports calendar, record book and All-Sports Cup.

Open `index.html` through any static web server (GitHub Pages works: Settings
→ Pages → Deploy from a branch → `main`, `/ (root)`). The dynasty saves in the
browser; **Settings → Download backup** keeps a copy or moves it to another
device.

## The founding league

| Conference | Schools |
|---|---|
| Pac-10 | California, Stanford |
| Big Ten | Iowa, Michigan, Northwestern, Ohio State, Penn State |
| ACC | Duke, Louisville, Maryland, North Carolina, Virginia |
| Big East | Boston College, UConn, Villanova |
| Northeast Conference | Colgate, Delaware, Harvard, Long Island, Northeastern, Princeton, Wagner |
| Conference-USA | James Madison, Liberty, Minnesota Duluth, Old Dominion |

Changes made on NWCAA Dynasty's **Membership** page (schools moved, added or
taken out, new conferences, colors) carry into a new dynasty here, and into
one whose first season hasn't started yet. After that, realign on the hub's
Realignment page and apply it on this app's Offseason page.

Every school starts with its real 2025 head coach and its field, except
Minnesota Duluth: it has no varsity field hockey in real life, so it starts
as a new program with the job open (hire on the Coaches page). Boston
College, Villanova and Long Island have no field named yet; set them on each
team page.

## Ratings

ATT (attack), MID (midfield) and DEF (defense and goalkeeping), 40–99.
**OVR = 40% ATT + 30% MID + 30% DEF.** Schools that were in AAU Field Hockey
keep its ratings (champion Northwestern 92, North Carolina 91, Princeton 88,
Harvard 87). The others come from their 2025 seasons: Liberty 81, UConn 80,
Boston College 72, Louisville and James Madison 70, Old Dominion 66, Delaware
and Northeastern 62, Wagner 58, Long Island and Villanova 55, Colgate 50,
Minnesota Duluth 42. `js/data.js` says where each number came from. Edit any
team on its page.

## Matches

- **Four 15-minute quarters**, played minute by minute from the ratings. Teams
  average about 2.5 goals, 12 shots and 6 penalty corners a match.
- **No ties.** A match level after 60 minutes, regular season or postseason,
  plays a **15-minute sudden-victory overtime**, then a **shootout** (five
  one-on-one attempts each, then more rounds of five until one team leads).
  The shootout winner gets the win.
- **Match cards and box scores** show goals by quarter and overtime, goals,
  shootout goals, shots and penalty corners, and Final/OT or Final/SO.
- **Entering a score:** goals for each quarter, the overtime and shootout when
  level. The editor checks the rules, and shots and corners left blank are
  estimated from the goals.

## The season

- **Ten weeks** from the last Friday in August, **two matches a week, Friday
  and Sunday** (each conference can pick other days on the Standings page).
- **Conference play is a single round robin**, everyone once. **A conference
  of 6 or fewer plays a double round robin**: everyone twice, once at home and
  once away (every NWCAA field hockey conference but the Northeast). Bigger
  conferences start earlier; everyone finishes on the last weekend.
- **Non-conference matches** fill the weeks before: nearby schools of a similar
  level from other conferences, up to the season cap (18). Teams play about
  15–18 matches.
- **Standings** go by conference record (a shootout counts as a win or a
  loss), with games back.

## The postseason

1. **Conference tournaments:** conferences with 4 or more teams (ACC, Big Ten,
   Northeast, Conference-USA) send their top 4 to a single-elimination tournament
   at one member's field, semifinals Friday and the final Sunday.
2. **Automatic bids go only to conferences with 4 or more teams.** The Big East
   and Pac-10 champions compete for at-large spots. The minimum is a
   setting (`aqMin`).
3. **Selection:** the committee compares teams tier by tier (RPI, quadrant
   wins, strength of schedule, head-to-head and more). You pick, confirm and
   seed the field.
4. **The national tournament: 12 teams in four regions of three.** The top four
   national seeds wait a round while seeds 2 and 3 of each region play on
   Friday at the higher seed's field; the winner plays at the top seed on
   Sunday in the quarterfinal.
5. **The Final Four** at Trager Stadium in Louisville, Ky. (Louisville's own field): semifinals Friday, the final Sunday.

**Settings → NWCAA National Tournament** changes the shape: the number of regions
and teams in each, region rounds over two weeks, super regionals or a bigger
Final Four.

## The offseason, history and records

As in MCS Dynasty: realign conferences, add teams and conferences, the
coaching carousel and hot seat, coach and program prestige, and rating points
to place on ATT, MID and DEF. The **Records** page has program, single-season
(most goals, fewest allowed, goal differential, winning streaks), single-match
(most goals, biggest win, most shots, highest-scoring shootout), poll and
coaching records.

## Logos

Logos set in the owner's **AAU Dynasty** come first; **Settings → Backups →
Logos from an AAU Dynasty backup** brings in newer ones. Everyone else gets a
logo from the college logo list MCS uses (ESPN logos). Any team or conference
can get its own logo on its page.

## Development

Plain ES modules, no build step. Before every commit:

```
python3 tools/stamp.py      # version-stamp script and stylesheet links
sh tools/check.sh           # every module parses
node tests/logic.test.mjs   # engine tests
python3 tests/ui_test.py    # browser test (Playwright + Chromium)
```

| File | What it does |
|---|---|
| `js/data.js` | Teams, conferences, fields, ratings, coaches, sources |
| `js/sim.js` | Minute-by-minute match simulator, overtime, shootout, odds |
| `js/schedule.js` | Non-conference and conference schedules |
| `js/standings.js` | Records, standings, tiebreakers, RPI, quadrants |
| `js/polls.js` | Power ratings and the voters' poll |
| `js/postseason.js` | Conference tournaments, automatic bids, selection, the national tournament |
| `js/league.js` | Seasons, results, coaches, offseason |
| `js/views-*.js`, `js/ui.js` | Pages |
| `tools/conf_logos.py` | Draws the conference logos in `img/conf/` |
