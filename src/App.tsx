import { useState } from "react";

type Section = "overview" | "weapons" | "maps" | "modes";

const sections: { id: Section; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "weapons", label: "Weapons" },
  { id: "maps", label: "Maps" },
  { id: "modes", label: "Game Modes" },
];

const highlights = [
  { title: "Removed Round Cap", desc: "Survive as long as you can — no ceiling on rounds." },
  { title: "All Quests Soloable", desc: "Every map quest can be completed with any amount of players." },
  { title: "Perk Limit Removed", desc: "Drink every perk — the 4-perk cap is gone." },
  { title: "150 Player Health", desc: "Increased from 100, with a redesigned health bar." },
  { title: "Unlimited Sprint", desc: "Move faster, strafe at full speed, dive with ease." },
  { title: "Buildables Reworked", desc: "Purchase costs, auto part pickup, shared tables, no deploy delay." },
];

const weapons = [
  { name: "M8A1", change: "Added on Buried, decreased recoil, larger ammo reserves" },
  { name: "SMR", change: "Replaces M14, rebalanced damage and clip sizes" },
  { name: "MSMC", change: "Replaces MP5 with faster handling" },
  { name: "Mk 48", change: "Replaces RPD, added on Buried" },
  { name: "Ballista", change: "Replaces Olympia, increased damage to 250" },
  { name: "Ray Gun", change: "Increased impact damage, better move speed" },
  { name: "Blundergat", change: "Infinite penetration, 8 pellets per shot" },
  { name: "Jet Gun", change: "Full rework — no disassembly, heat gauge on HUD" },
];

const maps = [
  { name: "Nuketown", details: "Hellhounds mid-round, perk drops every 5 rounds" },
  { name: "Tranzit", details: "New wallbuys, perk machines, and Mystery Box locations" },
  { name: "Die Rise", details: "Buyable elevators, one-way teleporters, no key required" },
  { name: "Buried", details: "Power on from the start, Arthur becomes a buyable ally" },
  { name: "Mob of the Dead", details: "Shared plane parts, no refuel, reworked afterlife" },
  { name: "Origins", details: "New perk machines, soul charger rework, dig spot changes" },
];

const modes = [
  { name: "Search & Rezurrect", details: "Win 3 rounds by downing all enemy players" },
  { name: "Grief", details: "Make 10 enemy players bleed out to win" },
  { name: "Race", details: "First team to 500 score wins" },
  { name: "Containment", details: "Hold the moving zone to earn score" },
  { name: "Meat", details: "Hold the meat to gain score for your team" },
  { name: "Turned", details: "Reduce the enemy team's score to zero" },
];

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="stat-card">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function Grid({ items, renderKey }: { items: { name: string; details: string }[]; renderKey?: never }) {
  return (
    <div className="grid">
      {items.map((item) => (
        <div className="card" key={item.name}>
          <h3>{item.name}</h3>
          <p>{item.details}</p>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState<Section>("overview");

  return (
    <div className="page">
      <header className="hero" style={{ backgroundImage: "url(https://images.pexels.com/photos/27530475/pexels-photo-27530475.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)" }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-kicker">Black Ops 2 Zombies</p>
          <h1>Reimagined</h1>
          <p className="hero-sub">
            A community mod by Jbleezy that reworks every Zombies map, weapon, and game mode —
            designed for PC via the Plutonium client.
          </p>
          <div className="hero-stats">
            <StatCard value="6" label="Maps reworked" />
            <StatCard value="100+" label="Weapons balanced" />
            <StatCard value="12" label="Game modes" />
          </div>
        </div>
      </header>

      <nav className="tabs" aria-label="Sections">
        {sections.map((s) => (
          <button
            key={s.id}
            className={active === s.id ? "tab active" : "tab"}
            onClick={() => setActive(s.id)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {active === "overview" && (
          <>
            <h2>What changes in Reimagined</h2>
            <div className="grid">
              {highlights.map((h) => (
                <div className="card" key={h.title}>
                  <h3>{h.title}</h3>
                  <p>{h.desc}</p>
                </div>
              ))}
            </div>
            <section className="howto">
              <h2>How to play the mod</h2>
              <ol>
                <li>Install Black Ops 2 on PC (Steam or Plutonium).</li>
                <li>Install the Plutonium client from plutonium.pw.</li>
                <li>Drop this mod's files into your Black Ops 2 "storage" mods folder.</li>
                <li>Launch Plutonium, open the Mods menu in Zombies, and select Reimagined.</li>
              </ol>
              <p className="note">
                This page is a preview showcase only — the actual game runs inside Black Ops 2, not in
                the browser.
              </p>
            </section>
          </>
        )}
        {active === "weapons" && (
          <>
            <h2>Weapon changes</h2>
            <Grid items={weapons} />
          </>
        )}
        {active === "maps" && (
          <>
            <h2>Map changes</h2>
            <Grid items={maps} />
          </>
        )}
        {active === "modes" && (
          <>
            <h2>Encounter game modes</h2>
            <Grid items={modes} />
          </>
        )}
      </main>

      <footer className="footer">
        <p>Reimagined by Jbleezy — preview page built for showcase purposes.</p>
      </footer>
    </div>
  );
}
