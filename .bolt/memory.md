# Project memory

## Product intent & audience

- Project is a **Call of Duty: Black Ops 2 Zombies mod** (game scripts, maps, weapon files, sounds) — not a web app.
- Content includes mod change notes covering weapons, maps, and game modes.
- Mod only runs inside Black Ops 2 on PC with the free **Plutonium client**; files go into the game's mods folder. It cannot be run from the web environment.
- A web **preview/showcase app** was added solely so the environment preview displays something; the actual deliverable is the mod itself.
- Audience: players who want to install the mod; setup instructions are part of the showcase page.

## Brand personality & voice

- Dark, zombie-themed, gritty tone fitting the Black Ops 2 Zombies aesthetic.

## Visual design & UX direction

- Showcase page: dark zombie-themed landing page with hero header, stats, and tabs (Overview, Weapons, Maps, Game Modes) populated from mod change notes.
- Includes a "How to play the mod" section explaining Plutonium/Black Ops 2 setup.
- Possible expansions suggested (not yet requested): searchable full weapon-change list, downloads/setup guide styled like a mod page.

## Decisions, constraints & rationale

- A browser preview can't run game mods; a showcase web app was built to satisfy the preview requirement while keeping the mod files intact.
- Showcase content is sourced from the mod's existing change notes rather than invented data.
- Build verified to pass so the preview loads.

## Open questions & assumptions

- User may want the showcase expanded (searchable weapons list, setup guide) — not yet confirmed.
- Exact mod name/version and full feature list not yet captured in memory.