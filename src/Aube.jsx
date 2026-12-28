import React from "react";

export function AubeSketch() {
  return (
    <svg className="project-sketch" viewBox="0 0 260 160" aria-hidden="true">
      <g transform="rotate(-5 130 80)">
        <path d="M56 34 Q121 31 200 34 L198 134 Q128 132 55 135 Z M56 56 Q112 54 199 57 M60 139 L203 138 L205 38" />
        <path d="M79 42 Q75 12 85 21 L86 39 M170 41 Q165 12 176 20 L177 40" />
        <path d="M90 105 C90 58 161 56 164 105 M75 114 Q119 112 180 114" />
        <path d="M127 65 v-4 M85 82 l-7 -5 M168 81 l8 -5 M98 69 l-4 -5 M155 70 l4 -6" />
      </g>
    </svg>
  );
}

// Fixed illustrative date and matching winter offsets for Paris.
const events = [
  ["All day", "Holiday planning", "Personal"],
  ["09:00–09:30", "Product sync", "Work"],
  ["17:00–17:30", "Call with Toronto", "Work"],
];
const clocks = [["Paris", "17:51", "Local"], ["Toronto", "11:51", "−6h"], ["Cairo", "18:51", "+1h"]];

function Popover({ compact = false }) {
  return (
    <figure className="aube-preview" aria-label={compact ? "Compact design preview" : "Standard design preview"}>
      <div className={compact ? "aube-panel compact" : "aube-panel"} aria-hidden="true">
        <div className="aube-now">
          <span>Monday, 28 December</span><strong>17:51</strong>{compact && <span>⚙︎</span>}
        </div>
        <div className="aube-month"><b>December 2026</b><span>‹　Today　›</span></div>
        <div className="aube-days">
          {["Mo","Tu","We","Th","Fr","Sa","Su"].map(day => <span key={day}>{day}</span>)}
          {Array.from({ length: 35 }, (_, i) => (
            <span key={i} className={i === 28 ? "today" : i < 1 || i > 31 ? "outside" : ""}
              data-event={[3, 8, 15, 17, 22, 28, 30].includes(i) || undefined}>
              {i === 0 ? 30 : i > 31 ? i - 31 : i}
            </span>
          ))}
        </div>
        <div className="aube-agenda">
          <b>Today</b>{compact && <span>Open Calendar ↗</span>}
          {events.map(([time, title, source]) => (
            <div key={title}>
              <time>{time}</time><span>{title}{!compact && <small>{source}</small>}</span>
            </div>
          ))}
        </div>
        <div className="aube-clocks">
          {clocks.map(([city, time, offset]) => (
            <div key={city}><span>{city}</span><b>{time}</b><span>{offset}</span></div>
          ))}
        </div>
        {!compact && <div className="aube-bottom"><span>⚙︎ Settings</span>Open Calendar ↗</div>}
      </div>
    </figure>
  );
}

export function AubePreview() {
  return (
    <>
      <section className="project-screen page-pad">
        <div>
          <h2>Standard</h2>
          <p>Browse the month and pick a day to see its agenda. Each event has room for its calendar name, and each city gets its own row.</p>
          <small>Design preview · Light mode</small>
        </div>
        <Popover />
      </section>
      <section className="project-screen page-pad">
        <div>
          <h2>Compact</h2>
          <p>The same day in less space. Events fit on a single line, and three world clocks sit side by side.</p>
          <small>Design preview · Dark mode</small>
        </div>
        <Popover compact />
      </section>
      <section className="project-screen page-pad">
        <h2>In the source</h2>
        <p>The first version includes basic menu bar date and time settings, an interactive monthly calendar and a Today shortcut. The native build still needs testing on macOS.</p>
      </section>
      <section className="project-screen page-pad">
        <h2>Planned</h2>
        <p>Select a date to see your Apple Calendar events, or add world clocks to check when to call someone abroad. The Compact layout and support for macOS light and dark modes are also planned.</p>
      </section>
      <section className="project-screen page-pad">
        <h2>Just enough space</h2>
        <p>The calendar is the core. The idea is to let you turn the agenda and clocks on independently, then dismiss everything with a click. Aube is designed to keep calendar data on your Mac, with no account or backend.</p>
      </section>
    </>
  );
}
