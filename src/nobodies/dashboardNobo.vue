<template>
  <div class="nb-page">
    <main class="nb-main">
      <!-- HERO -->
      <section class="nb-grid nb-hero">
        <div class="nb-col-7 nb-stack nb-gap-lg">
          <div class="nb-row">
            <!-- <div class="nb-logo" title="Division Logo Placeholder — NOBODIES">
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="26" height="26" stroke="currentColor" stroke-width="2" />
                <circle cx="16" cy="16" r="5" fill="currentColor" />
              </svg>
              <span>LOGO</span>
            </div> -->
            <span role="status" class="nb-badge">BIOHAZARD L4 // FORENSIC RESTORATION</span>
            <span class="nb-label">LEAVE NO TRACE</span>
          </div>
          <h1 class="nb-display">NOBODIES: MURDER CLEANER</h1>
          <p class="nb-lead">
            Certified crime scene cleanup, biohazard decontamination, and structural forensic restoration.
            We operate silently behind the scenes to return compromised industrial, commercial, and
            residential sites to sterile baseline.
          </p>
          <div class="nb-row">
            <a href="#records" class="nb-btn nb-btn-primary">Operation Records</a>
            <a href="#gallery" class="nb-btn nb-btn-secondary">Personnel Gallery</a>
          </div>
        </div>

        <div class="nb-col-5">
          <div class="nb-frame">
            <img src="/images/unnamed.jpg" alt="Forensic decontamination specialist in dark charcoal hazmat suit">
            <div class="nb-frame-cap">
              <span class="nb-label">UNIT 02 // CONTAINMENT</span>
              <span class="nb-badge">SEALED</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ABOUT, MISSION, VISION -->
      <section class="nb-grid nb-divider">
  <!-- ABOUT -->
  <div class="nb-col-6 nb-stack">
    <span class="nb-label">01 // ABOUT NOBODIES</span>
    <h2 class="nb-h2">Precision Without Trace</h2>
    <p class="nb-text">
      Nobodies: Murder Cleaner was established in the midst of a world filled with hidden crimes and mysterious incidents. From this concept, Argoza decided to bring the world of criminal cleanup into the realm of roleplayers, where trainees are challenged to take on the role of agents responsible for covering up criminal acts. Through this experience, Argoza aims to shape trainees into individuals who are intelligent, precise, strategic, and capable of thinking under pressure. But behind every cleaned crime scene, one question remains: can they erase every trace before the police find out?
    </p>
  </div>

  <!-- MOTTO & IDEOLOGY -->
  <div class="nb-col-6">
    <div class="nb-card nb-motto-card h-100 justify-content-between">
      <div>
        <span class="nb-motto-tag">02 // MOTTO &amp; IDEOLOGY</span>
        <h2 class="t-display-md nb-red mt-3">LEAVE NO TRACE</h2>
      </div>

      <p class="nb-text">
        Every action must be calculated, every detail must be controlled, and every trace must disappear. We believe that perfection lies not in what is done, but in what remains unseen. No evidence, no witnesses, no mistakes.
      </p>
    </div>
  </div>
</section>

      <!-- RECORDS & SAFETY -->
      <section id="records" class="nb-divider">
        <!-- nb-grid  -->
        <!-- nb-col-7 -->
        <div class=" nb-stack">
          <span class="nb-label">03 // OPERATION RECORDS</span>
          <h2 class="nb-h2">Completed Assignments</h2>
          <div class="nb-table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Case ID</th>
                  <th scope="col">Site Classification</th>
                  <th scope="col">Cleared</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="record in state.records" :key="record.id">
                  <td class="nb-mono">{{ record.id }}</td>
                  <td class="nb-text">{{ record.site }}</td>
                  <td class="nb-mono nb-muted">{{ record.date }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <!-- <div class="nb-col-5 nb-stack">
          <span class="nb-label">03 // SAFETY PROTOCOLS</span>
          <h2 class="nb-h2">Equipment &amp; Standards</h2>
          <div class="nb-card nb-card-sm">
            <img src="/images/nobo_2.png" alt="Forensic cleanup equipment cases and biohazard drums" class="nb-equip">
            <span class="nb-badge nb-self-start">OSHA 1910.1030 // EPA CLASS-IV</span>
            <p class="nb-text">
              All field units deploy dual-stage HEPA-14 scrubbers, Tychem encapsulators, and ATP surface
              luminometers to certify zero biological residue prior to site handoff.
            </p>
          </div>
        </div> -->
      </section>

      <!-- GALLERY -->
      <section id="gallery" class="nb-divider nb-stack nb-gap-lg">
        <div class="nb-head">
          <div class="nb-stack">
            <span class="nb-label">04 // PERSONNEL GALLERY</span>
            <h2 class="nb-h2">Generational Archive (GEN 01 – {{ pad(state.generations.length) }})</h2>
          </div>
          <div class="nb-stepper">
            <button type="button" aria-label="Previous generation" @click="step(-1)">‹</button>
            <select v-model.number="state.activeIndex" aria-label="Select NOBODIES generation">
              <option v-for="(g, i) in state.generations" :key="g.gen" :value="i">
                GEN {{ pad(g.gen) }}
              </option>
            </select>
            <button type="button" aria-label="Next generation" @click="step(1)">›</button>
            <span class="nb-label">{{ pad(state.activeIndex + 1) }} / {{ pad(state.generations.length) }}</span>
          </div>
        </div>

        <div class="nb-rail" role="group" aria-label="NOBODIES Generations">
          <button
            v-for="(g, i) in state.generations"
            :key="g.gen"
            type="button"
            class="nb-tab"
            :class="{ on: i === state.activeIndex }"
            :aria-pressed="i === state.activeIndex"
            @click="state.activeIndex = i"
          >
            GEN {{ pad(g.gen) }}
          </button>
        </div>

        <div :key="state.activeIndex" class="nb-grid nb-start">
          <div class="nb-col-8 nb-cards">
            <article v-for="member in featured" :key="`${member.rank}-${member.name}`" class="nb-card nb-card-sm">
              <img :src="member.photo" :alt="member.name" class="nb-portrait">
              <span class="nb-label">{{ member.rank }}</span>
              <h3 class="nb-h3">{{ member.name }}</h3>
            </article>
          </div>

          <aside class="nb-col-4 nb-card nb-card-sm">
            <div class="nb-between nb-aside-head">
              <span class="nb-label">OTHER GEN {{ pad(active.gen) }} MEMBERS</span>
              <span class="nb-label">{{ pad(others.length) }} LISTED</span>
            </div>
            <ul class="nb-list">
              <li v-for="member in others" :key="`${member.rank}-${member.name}`" class="nb-between">
                <span class="nb-muted">{{ member.rank }}</span>
                <span>{{ member.name }}</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </main>

    <footer class="nb-footer">
      <div class="nb-footer-inner">
        <span class="nb-label">NOBODIES: MURDER CLEANER // UNIT 02 OF ARGOZA</span>
        <span class="nb-label">ISO-14001 CERTIFIED</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'

const generations = [
  {
    "gen": 1,
    "members": [
      {
          "rank": "Top 1",
          "name": "Kalula Sargento",
          "photo": "/images/kalula.jpg"
        },
        {
          "rank": "Top 2",
          "name": "moreth Sargento",
          "photo": "/images/moreth.jpg"
        },
        {
          "rank": "Top 3",
          "name": "Dara Sargento",
          "photo": ""
        },
        {
          "rank": "Top 4",
          "name": "Jarx Sargento",
          "photo": ""
        },
        {
          "rank": "Top 5",
          "name": "Khaqi Sargento",
          "photo": ""
        },
        {
          "rank": "Top 6",
          "name": "Kinara Sargento",
          "photo": ""
        },
        {
          "rank": "Top 7",
          "name": "Rodrik Sargento",
          "photo": ""
        },
        {
          "rank": "Top 8",
          "name": "Sachi Sargento",
          "photo": ""
        },
        {
          "rank": "Top 9",
          "name": "Uci Sargento",
          "photo": ""
        }
    ]
  },
  {
    "gen": 2,
    "members": [
      {
          "rank": "Top 1",
          "name": "Arganta Daviant",
          "photo": "/images/arganta.jpg"
        },
        {
          "rank": "Top 2",
          "name": "Jergan Cruz",
          "photo": "/images/jergan.jpg"
        },
        {
          "rank": "Top 3",
          "name": "Rifky Rockefeller",
          "photo": "/images/rifky.jpg"
        },
        {
          "rank": "Top 4",
          "name": "Affan Fachreyzargie",
          "photo": ""
        },
        {
          "rank": "Top 5",
          "name": "Charvi Rachana",
          "photo": ""
        },
        {
          "rank": "Top 6",
          "name": "Kairel Gesthara",
          "photo": ""
        },
        {
          "rank": "Top 7",
          "name": "Alkalura Delphine",
          "photo": ""
        },
        {
          "rank": "Top 8",
          "name": "Kinaya Flauntleroy",
          "photo": ""
        }
    ]
  },
]

const state = reactive({
  activeIndex: 0,
  pillars: [
    { tag: 'MISSION', title: 'Sterile Restoration', text: 'Eliminate biological and chemical hazards completely while preserving architectural integrity and strict client confidentiality.' },
    { tag: 'VISION', title: 'Zero Residual Risk', text: 'Set the benchmark for discreet emergency remediation through ATP bioluminescence testing and closed-loop waste incineration.' }
  ],
  records: [
    { id: '001', site: 'QUICK DRY', date: '2024' },
    { id: '002', site: 'ANTWOORD', date: '2024' },
  ],
  generations
})

const active = computed(() => state.generations[state.activeIndex])
const featured = computed(() => active.value.members.filter((m) => m.photo))
const others = computed(() => active.value.members.filter((m) => !m.photo))
const pad = (n) => String(n).padStart(2, '0')

function step (direction) {
  const total = state.generations.length
  state.activeIndex = (state.activeIndex + direction + total) % total
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Alatsi&family=Red+Hat+Mono:wght@500;600&family=Sofia+Sans+Extra+Condensed:wght@700;800&display=swap');

.nb-page {
  --bg: #0a0b0d;
  --surface: #15171a;
  --surface-2: #1b1b1f;
  --red: #b91c1c;
  --on-red: #fef2f2;
  --text: #f3f0f4;
  --muted: #9ca3af;
  --line: #303034;
  --line-2: #47464a;
  --head: 'Sofia Sans Extra Condensed', sans-serif;
  --body: 'Alatsi', sans-serif;
  --mono: 'Red Hat Mono', monospace;
  color: var(--text);
  font-family: var(--body);
  background-color: var(--bg);
  background-image:
    linear-gradient(to right, rgba(185, 28, 28, .05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(185, 28, 28, .05) 1px, transparent 1px);
  background-size: 56px 56px;
}
.nb-page * { box-sizing: border-box; }
.nb-page h1, .nb-page h2, .nb-page h3, .nb-page p { margin: 0; }
.nb-page img { display: block; width: 100%; object-fit: cover; border-radius: 2px; }

.nb-main { max-width: 1440px; margin: 0 auto; padding: 64px 16px; display: flex; flex-direction: column; gap: 64px; }
.nb-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
.nb-hero { align-items: center; }
.nb-start { align-items: start; gap: 24px; }
.nb-divider { border-top: 1px solid var(--line); padding-top: 32px; }
.nb-stack { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.nb-gap-lg { gap: 24px; }
.nb-row { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.nb-between { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.nb-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; }

.nb-display { font: 800 32px/36px var(--head); text-transform: uppercase; }
.nb-h2 { font: 700 28px/32px var(--head); text-transform: uppercase; }
.nb-h3 { font: 700 28px/32px var(--head); text-transform: uppercase; letter-spacing: .25px; }
.nb-lead { font-size: 16px; line-height: 26px; color: var(--muted); max-width: 65ch; }
.nb-text { font: 400 14px/22px var(--body); color: var(--muted); }
.nb-label { font: 500 12px/16px var(--mono); letter-spacing: .7px; color: var(--muted); text-transform: uppercase; }
.nb-mono { font: 500 12px/16px var(--mono); }
.nb-muted { color: var(--muted); }
.nb-badge { display: inline-block; padding: 2px 8px; background: var(--red); color: var(--on-red); border-radius: 2px; font: 500 12px/16px var(--mono); text-transform: uppercase; }
.nb-self-start { align-self: flex-start; }

.nb-logo { width: 56px; height: 56px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--surface); border: 1px dashed var(--red); border-radius: 2px; color: var(--red); }
.nb-logo svg { width: 24px; height: 24px; }
.nb-logo span { font: 9px/1 var(--mono); color: var(--muted); letter-spacing: 1px; }

.nb-btn { padding: 8px 24px; border: 1px solid transparent; border-radius: 2px; font: 600 13px/18px var(--mono); letter-spacing: .8px; text-transform: uppercase; text-decoration: none; }
.nb-btn-primary { background: var(--red); color: var(--on-red); }
.nb-btn-primary:hover { opacity: .9; }
.nb-btn-secondary { background: var(--surface); color: var(--text); border-color: var(--line-2); }
.nb-btn-secondary:hover { background: var(--surface-2); }

.nb-frame { padding: 8px; background: var(--surface); border: 1px solid var(--red); border-radius: 2px; }
.nb-frame img { height: 320px; }
.nb-frame-cap { display: flex; justify-content: space-between; padding: 8px 4px 0; }

.nb-duo, .nb-cards { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.nb-card { display: flex; flex-direction: column; gap: 8px; padding: 24px; background: var(--surface); border: 1px solid var(--line); border-radius: 2px; }
.nb-card-sm { padding: 12px; }
.nb-page .nb-equip { height: 192px; }
.nb-page .nb-portrait { aspect-ratio: 3 / 4; }

.nb-table-wrap { overflow-x: auto; background: var(--surface); border: 1px solid var(--line); border-radius: 2px; }
table { width: 100%; border-collapse: collapse; text-align: left; }
th { padding: 8px 16px; background: var(--surface-2); font: 500 12px/16px var(--mono); color: var(--muted); text-transform: uppercase; text-align: left; }
td { padding: 16px; border-top: 1px solid var(--line); }

.nb-stepper { display: flex; align-items: center; gap: 4px; padding: 4px; background: var(--surface); border: 1px solid var(--line); border-radius: 2px; }
.nb-stepper button, .nb-stepper select { padding: 4px 8px; font: 500 12px/16px var(--mono); color: var(--text); border-radius: 2px; cursor: pointer; }
.nb-stepper button { background: transparent; border: 0; color: var(--muted); }
.nb-stepper select { background: var(--bg); border: 1px solid var(--line); text-transform: uppercase; }
.nb-rail { display: flex; gap: 4px; overflow-x: auto; padding-bottom: 4px; }
.nb-tab { flex: none; padding: 4px 16px; background: var(--surface); color: var(--muted); border: 1px solid var(--line); border-radius: 2px; font: 500 12px/16px var(--mono); cursor: pointer; }
.nb-tab:hover { color: var(--text); }
.nb-tab.on { background: var(--red); border-color: var(--red); color: var(--on-red); }
.nb-page button:focus-visible, .nb-page select:focus-visible, .nb-page a:focus-visible { outline: 2px solid var(--text); }

.nb-aside-head { padding-bottom: 4px; border-bottom: 1px solid var(--line); }
.nb-list { margin: 0; padding: 0; list-style: none; font: 500 12px/16px var(--mono); }
.nb-list li { padding: 4px 0; }
.nb-list li + li { border-top: 1px solid var(--line); }

.nb-footer { background: var(--bg); border-top: 1px solid var(--red); }
.nb-footer-inner { max-width: 1440px; margin: 0 auto; padding: 24px 32px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }

/* Motto & Ideology Card */
.nb-motto-card {
  background: var(--surface);
  border: 1px solid var(--red);
  border-radius: 2px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

/* Top Accent */
.nb-motto-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--red);
}

.nb-motto-tag {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 2px;
  background: var(--red);
  color: var(--on-red);
  font: 500 12px/14px var(--mono);
  letter-spacing: .8px;
  text-transform: uppercase;
}

/* Motto Title */
.nb-motto-title {
  font: 800 48px/1 var(--head);
  color: #dc2626;
  text-transform: uppercase;
  letter-spacing: 1px;
  text-shadow: 0 0 20px rgba(185, 28, 28, .25);
}

.nb-red{
    color: var(--red);
}

@media (min-width: 640px) {
  .nb-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 768px) {
  .nb-main { padding-inline: 32px; }
  .nb-duo { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
}
@media (min-width: 1024px) {
  .nb-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); }
  .nb-col-4 { grid-column: span 4; }
  .nb-col-5 { grid-column: span 5; }
  .nb-col-6 { grid-column: span 6; }
  .nb-col-7 { grid-column: span 7; }
  .nb-col-8 { grid-column: span 8; }
  .nb-display { font-size: 72px; line-height: 72px; }
  .nb-h2 { font-size: 40px; line-height: 44px; }
}
</style>