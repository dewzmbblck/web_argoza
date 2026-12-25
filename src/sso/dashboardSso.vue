<template>
  <div class="sm-page">
    <main class="sm-main">
      <!-- HERO -->
      <section class="sm-grid sm-hero">
        <div class="sm-col-7 sm-stack sm-gap-lg">
          <div class="sm-row">
            <!-- <div class="sm-logo" title="Division Logo Placeholder — SUMMIT SPEC-OPS">
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M4 26L13 8L19 19L23 13L28 26H4Z" stroke="currentColor" stroke-width="2.2" />
              </svg>
              <span>LOGO</span>
            </div>-->
            <span role="status" class="sm-badge">MOUNTAINEERING TRAINING // UNIT 03</span>
            <span class="sm-label sm-accent">PEAK CHALLENGE: ACTIVE</span> 
          </div> 
          <h1 class="sm-display">SUMMIT SPEC-OPS</h1>
          <p class="sm-lead">
            Summit Spec-Ops is an exclusive mountaineering trainee group designed to challenge individuals through high-altitude expeditions, demanding physical endurance, mental resilience, and teamwork. Each expedition presents a series of mountain peaks to conquer, with official checkpoints serving as essential stages along the journey.
          </p>
          <div class="sm-row">
            <a href="#expeditions" class="sm-btn sm-btn-primary">Expedition Records</a>
            <a href="#gallery" class="sm-btn sm-btn-secondary">Expedition Gallery</a>
          </div>
        </div>
        <div class="sm-col-5">
          <div class="sm-frame">
            <img src="/images/bukit-raya.jpeg" alt="Himalayan knife-edge snow ridge at dawn">
            <div class="sm-frame-cap">
              <span class="sm-label sm-accent">BUKIT RAYA // 2278 MDPL</span>
              <span class="sm-label">0°39′35.14″S 112°41′18.1″E</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ABOUT, MISSION, VISION -->
      <section class="sm-grid sm-divider">
        <div class="sm-col-5 sm-stack">
          <span class="sm-label sm-accent">01 // ABOUT SUMMIT SPEC-OPS</span>
          <h2 class="sm-h2">Engineered for the Death Zone</h2>
          <p class="sm-text">
           Established under Argoza, Summit Spec-Ops brings the challenges of alpine exploration into the realm of roleplay training. Through a specialized mountaineering system, trainees are challenged to navigate difficult terrains, overcome environmental obstacles, and complete designated checkpoints before reaching each summit. Beyond reaching the peak, the experience aims to develop mental fortitude, teamwork, and a deeper understanding of the natural environment.
          </p>
        </div>
        <div class="sm-col-7 sm-duo">
          <article v-for="item in state.pillars" :key="item.tag" class="sm-card">
            <span class="sm-label sm-accent">{{ item.tag }}</span>
            <h3 class="sm-h3">{{ item.title }}</h3>
            <p class="sm-text">{{ item.text }}</p>
          </article>
        </div>
      </section>

      <!-- EXPEDITIONS -->

      <section id="expeditions" class="ag-section">
      <!-- <div class="row g-4"> -->
        <!-- <div class="col-12 col-lg-6 d-flex flex-column gap-3"> -->
          <span class="sm-label sm-accent">02 // EXPEDITION RECORDS</span>
          <h2 class="t-headline-lg">Conquered Peaks</h2>
          <div class="ss-list">
            <div class="p-3" v-for="(item, index) in state.records" :key="index">
              <span class="t-label-sm ss-surface">{{item.date}} // {{ `BATCH ${item.gen}` }}</span>
              <h3 class="xw-title-md mt-1">{{ item.peak }}</h3>
              <p class="t-body-md muted mt-1">
                {{ item.elevation }}
              </p>
            </div>
            <!-- <div class="p-3">
              <span class="t-label-sm xw-yellow">2026.03.02 // GENEVA</span>
              <h3 class="xw-title-md mt-1">Freeport Ledger Extraction</h3>
              <p class="t-body-md muted mt-1">
                Physical acquisition of cold-storage bearer bonds; facility cameras looped for 47
                minutes.
              </p>
            </div> -->
          </div>
        <!-- </div> -->

        <!-- <div class="col-12 col-lg-6 d-flex flex-column gap-3">
          <span class="t-label-md xw-yellow">04 // WANTED RECORDS</span>
          <h2 class="t-headline-lg">Active Syndicate Dossiers</h2>
          <div class="row g-3">
            <div class="col-12 col-sm-6">
              <article class="xw-card xw-card-sm xw-border-yellow h-100">
                <div class="d-flex align-items-center justify-content-between gap-2">
                  <span class="t-label-sm xw-yellow">FILE // XW-882</span>
                  <span class="xw-tag xw-tag-yellow">AT LARGE</span>
                </div>
                <h3 class="t-headline-md text-uppercase">NIX-77 (&#34;THE GHOST&#34;)</h3>
                <p class="t-body-md muted">
                  Identity forger &amp; biometric spoofer. Reputation: Untouched across 14 border
                  crossings.
                </p>
              </article>
            </div>

            <div class="col-12 col-sm-6">
              <article class="xw-card xw-card-sm xw-border-red-2 h-100">
                <div class="d-flex align-items-center justify-content-between gap-2">
                  <span class="xw-tag xw-tag-red">FILE // XW-904</span>
                  <span class="xw-tag xw-tag-yellow">DEEP COVER</span>
                </div>
                <h3 class="t-headline-md text-uppercase">ROOK-12 (&#34;IRON&#34;)</h3>
                <p class="t-body-md muted">
                  Heavy convoy intercept &amp; black-market arms logistics. Reputation:
                  High-priority syndicate asset.
                </p>
              </article>
            </div>
          </div>
        </div> -->
      <!-- </div> -->
    </section>
      <!-- <section id="expeditions" class="sm-divider sm-stack">
        <span class="sm-label sm-accent">02 // EXPEDITION RECORDS</span>
        <h2 class="sm-h2">Conquered Peaks</h2>
        <div class="sm-table-wrap">
          <table>
            <thead>
              <tr>
                <th v-for="column in ['Peak', 'Elevation', 'Date']" :key="column" scope="col">{{ column }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="record in state.records" :key="record.peak">
                <td>{{ record.peak }}</td>
                <td class="sm-mono sm-accent">{{ record.elevation }}</td>
                <td class="sm-text">{{ record.route }}</td>
                <td class="sm-mono sm-muted">{{ record.date }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section> -->

      <!-- TEAM -->
      <section id="team" class="sm-divider sm-stack">
        <span class="sm-label sm-accent">03 // OUR TEAM</span>
        <h2 class="sm-h2">Expedition Specialists</h2>
        <div class="sm-card sm-card-sm sm-grid sm-hero">
          <div class="sm-col-5">
            <img src="/images/sso_2.png" alt="Summit Spec-Ops mountaineers ascending an ice face" class="sm-team-img">
          </div>
          <div class="sm-col-7 sm-stack">
            <div>
              <span class="sm-label sm-accent">EXPEDITION LEADER</span>
              <h3 class="sm-h3">Highlander Crew</h3>
            </div>
            <p class="sm-text">
              Supported by Trailblazer, Wayfinder, Scoutman, Skyward, and Outrider Crew.
            </p>
            <div class="sm-dispatch sm-between">
              <span>CONTACT CREW: argozacrews@gmail.com</span>
              <!-- <span>+977 1 441 8820</span> -->
            </div>
          </div>
        </div>
      </section>

      <!-- GALLERY -->
      <section id="gallery" class="sm-divider sm-stack sm-gap-lg">
        <div class="sm-head">
          <div class="sm-stack">
            <span class="sm-label">04 // EXPEDITION GALLERY</span>
            <h2 class="sm-h2">Generational Mountaineer Roster (GEN 01 – {{ pad(state.generations.length) }})</h2>
          </div>
          <div class="sm-stepper">
            <button type="button" aria-label="Previous generation" @click="step(-1)">‹</button>
            <select v-model.number="state.activeIndex" aria-label="Select SUMMIT generation">
              <option v-for="(g, i) in state.generations" :key="g.gen" :value="i">
                GEN {{ pad(g.gen) }}
              </option>
            </select>
            <button type="button" aria-label="Next generation" @click="step(1)">›</button>
            <span class="sm-label">{{ pad(state.activeIndex + 1) }} / {{ pad(state.generations.length) }}</span>
          </div>
        </div>

        <div class="sm-rail" role="group" aria-label="SUMMIT Generations">
          <button
            v-for="(g, i) in state.generations"
            :key="g.gen"
            type="button"
            class="sm-tab"
            :class="{ on: i === state.activeIndex }"
            :aria-pressed="i === state.activeIndex"
            @click="state.activeIndex = i"
          >
            GEN {{ pad(g.gen) }}
          </button>
        </div>

        <div :key="state.activeIndex" class="sm-grid sm-start">
          <div class="sm-col-8 sm-cards">
            <article v-for="member in featured" :key="`${member.rank}-${member.name}`" class="sm-card sm-card-sm">
              <img :src="member.photo" :alt="member.name" class="sm-portrait">
              <span class="sm-label">{{ member.rank }}</span>
              <h3 class="sm-h3">{{ member.name }}</h3>
            </article>
          </div>

          <aside class="sm-col-4 sm-card sm-card-sm">
            <div class="sm-between sm-aside-head">
              <span class="sm-label">OTHER GEN {{ pad(active.gen) }} MEMBERS</span>
              <span class="sm-label">{{ pad(others.length) }} LISTED</span>
            </div>
            <ul class="sm-list">
              <li v-for="member in others" :key="`${member.rank}-${member.name}`" class="sm-between">
                <span class="sm-muted">{{ member.rank }}</span>
                <span>{{ member.name }}</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </main>

    <footer class="sm-footer">
      <div class="sm-footer-inner">
        <span class="sm-label">SUMMIT SPEC-OPS // UNIT 03 OF ARGOZA</span>
        <span class="sm-label">NO FEAR, NO LIMIT, JUST SUMMIT.</span>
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
       { "rank": "Top 1", "name": "Charvi Ahilya", "photo": "/images/charvi 2.jpg" },
        { "rank": "Top 2", "name": "Ishwari Kretayugi", "photo": "/images/ishwari.jpg" },
        { "rank": "Top 3", "name": "Bertje Balthazar", "photo": "/images/bertje 1.jpg" },
        { "rank": "Top 4", "name": "Dortnh Bartholomeo", "photo": "" },
        { "rank": "Top 5", "name": "Chesterian Reylion", "photo": "" },
        { "rank": "Top 6", "name": "Yesabine Peonelyramine", "photo": "" },
        { "rank": "Top 7", "name": "Hagia Sophia", "photo": "" },
        { "rank": "Top 8", "name": "Ameera Kasuari", "photo": "" },
        { "rank": "Top 9", "name": "Darrel Alvaro", "photo": "" },
        { "rank": "Top 10", "name": "Manis Menik", "photo": "" },
        { "rank": "Top 11", "name": "Lcasta Tjoes Kind", "photo": "" },
        { "rank": "Top 12", "name": "D'Clouventhugo Schadenfreudeplyn", "photo": "" },
        { "rank": "Top 13", "name": "Alejando Maximillian", "photo": "" },
        { "rank": "Top 14", "name": "Lazaro Ziev", "photo": "" },
        { "rank": "Top 15", "name": "Ayaana Kimora", "photo": "" },
        { "rank": "Top 16", "name": "Arnelle Namazu", "photo": "" },
        { "rank": "Top 17", "name": "Orliana Amaya", "photo": "" },
        { "rank": "Top 18", "name": "Lucienne Davies", "photo": "" },
        { "rank": "Top 19", "name": "Eirielle Caelesta", "photo": "" },
        { "rank": "Top 20", "name": "Pramoedya Langit", "photo": "" },
        { "rank": "Top 21", "name": "Nahayu Kanindita", "photo": "" },
        { "rank": "Top 22", "name": "Zetyan Liyue", "photo": "" },
        { "rank": "Top 23", "name": "Kenneth Julian", "photo": "" },
        { "rank": "Top 24", "name": "Kevin Alanson", "photo": "" },
        { "rank": "Top 25", "name": "Gartisca Sovia", "photo": "" }
    ]
  },
  {
    "gen": 2,
    "members": [
       { "rank": "Top 1", "name": "Sheiza Roselyn", "photo": "/images/sheiza.jpg" },
        { "rank": "Top 2", "name": "D-Luke Mansrchavreen", "photo": "/images/vreen.jpg" },
        { "rank": "Top 3", "name": "Myraeth Soleil", "photo": "/images/myraeth.jpg" },
        { "rank": "Top 4", "name": "Radels Llyr", "photo": "" },
        { "rank": "Top 5", "name": "Milenna Yvette", "photo": "" },
        { "rank": "Top 6", "name": "Arumaya Makaeli", "photo": "" },
        { "rank": "Top 7", "name": "Bimandra Altheron", "photo": "" },
        { "rank": "Top 8", "name": "Hawa Sastradilara", "photo": "" },
        { "rank": "Top 9", "name": "Alghisa Delphine Loic", "photo": "" },
        { "rank": "Top 10", "name": "Meloxicam Graxine", "photo": "" },
        { "rank": "Top 11", "name": "Everest Thakilled", "photo": "" },
        { "rank": "Top 12", "name": "Astrael Redhaven", "photo": "" },
        { "rank": "Top 13", "name": "Shevara Acy", "photo": "" },
        { "rank": "Top 14", "name": "Lunara Chiyana Bausastra", "photo": "" },
        { "rank": "Top 15", "name": "Jaad Bernostalgia", "photo": "" },
        { "rank": "Top 16", "name": "Hervé Livieca", "photo": "" },
        { "rank": "Top 17", "name": "Enola Geeta Eudoria", "photo": "" },
        { "rank": "Top 18", "name": "Chynie Calla Ezxaiend", "photo": "" },
        { "rank": "Top 19", "name": "Jessica Eliza", "photo": "" },
        { "rank": "Top 20", "name": "Zubiya Khalil Haq", "photo": "" },
        { "rank": "Top 21", "name": "Darrel Alvaro K.D.A", "photo": "" },
        { "rank": "Top 22", "name": "Patarvi Mahardika", "photo": "" },
        { "rank": "Top 23", "name": "Mikhael Raqr", "photo": "" },
        { "rank": "Top 24", "name": "Cultivatron", "photo": "" },
        { "rank": "Top 25", "name": "Zeki Albzr Arezzant", "photo": "" },
        { "rank": "Top 26", "name": "Aven Williem", "photo": "" },
        { "rank": "Top 27", "name": "Argovshzar Sergeyev", "photo": "" },
        { "rank": "Top 28", "name": "Arkanza Rojali", "photo": "" }
    ]
  }
]

const state = reactive({
  activeIndex: 0,
  pillars: [
    {
        "tag": "MISSION",
        "title": "The Expedition Code",
        "text": "To develop capable and disciplined hikers through challenging checkpoint-based training that strengthens environmental knowledge, navigation, survival skills, teamwork, and adherence to expedition regulations."
    },
    {
        "tag": "VISION",
        "title": "Unbreakable Ascent",
        "text": "To become an educational mountaineering training group that cultivates resilient, intelligent, and tactical hikers through challenging expeditions, strong teamwork, and environmental awareness."
    }
],
  records: [
    {
        "peak": "BUKIT RAYA",
        "elevation": "2.278 MDPL",
        // "route": "Abruzzi Spur",
        "date": "2026",
        "gen": 1
    },
    {
        "peak": "GUNUNG GEDE",
        "elevation": "2.962 MDPL",
        // "route": "Northeast Face",
        "date": "2026",
        "gen": 2
    },
    // {
    //     "peak": "Annapurna I",
    //     "elevation": "8,091 m",
    //     "route": "North-West Ridge",
    //     "date": "2026.04.19"
    // }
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

.sm-page {
  --bg: #070c0a;
  --surface: #0f1914;
  --surface-2: #14532d;
  --accent: #10b981;
  --on-accent: #052e16;
  --text: #f0fdf4;
  --muted: #acaaae;
  --line: #303034;
  --line-2: #14532d;
  --head: 'Sofia Sans Extra Condensed', sans-serif;
  --body: 'Alatsi', sans-serif;
  --mono: 'Red Hat Mono', monospace;
  color: var(--text);
  font-family: var(--body);
  background-color: var(--bg);
  background-image:
    linear-gradient(to right, rgba(16, 185, 129, .05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(16, 185, 129, .05) 1px, transparent 1px);
  background-size: 64px 64px;
}
.sm-page * { box-sizing: border-box; }
.sm-page h1, .sm-page h2, .sm-page h3, .sm-page p { margin: 0; }
.sm-page img { display: block; width: 100%; object-fit: cover; border-radius: 2px; }

.sm-main { max-width: 1440px; margin: 0 auto; padding: 64px 16px; display: flex; flex-direction: column; gap: 64px; }
.sm-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px; }
.sm-hero { align-items: center; }
.sm-start { align-items: start; gap: 24px; }
.sm-divider { border-top: 1px solid var(--line); padding-top: 32px; }
.sm-stack { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.sm-gap-lg { gap: 24px; }
.sm-row { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.sm-between { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.sm-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; }

.sm-display { font: 800 32px/36px var(--head); text-transform: uppercase; }
.sm-h2 { font: 700 28px/32px var(--head); text-transform: uppercase; }
.sm-h3 { font: 700 28px/32px var(--head); text-transform: uppercase; letter-spacing: .25px; }
.sm-lead { font-size: 16px; line-height: 26px; color: var(--muted); max-width: 65ch; }
.sm-text { font: 400 14px/22px var(--body); color: var(--muted); }
.sm-label { font: 500 12px/16px var(--mono); letter-spacing: .7px; color: var(--muted); text-transform: uppercase; }
.sm-mono { font: 500 12px/16px var(--mono); }
.sm-muted { color: var(--muted); }
.sm-badge { display: inline-block; padding: 2px 8px; background: var(--accent); color: var(--on-accent); border-radius: 2px; font: 500 12px/16px var(--mono); text-transform: uppercase; }
.sm-self-start { align-self: flex-start; }

.sm-logo { width: 56px; height: 56px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--surface); border: 1px dashed var(--accent); border-radius: 2px; color: var(--accent); }
.sm-logo svg { width: 24px; height: 24px; }
.sm-logo span { font: 9px/1 var(--mono); color: var(--muted); letter-spacing: 1px; }

.sm-btn { padding: 8px 24px; border: 1px solid transparent; border-radius: 2px; font: 600 13px/18px var(--mono); letter-spacing: .8px; text-transform: uppercase; text-decoration: none; }
.sm-btn-primary { background: var(--accent); color: var(--on-accent); }
.sm-btn-primary:hover { opacity: .9; }
.sm-btn-secondary { background: var(--surface); color: var(--text); border-color: var(--line-2); }
.sm-btn-secondary:hover { background: var(--surface-2); }

.sm-frame { padding: 8px; background: var(--surface); border: 1px solid var(--accent); border-radius: 2px; }
.sm-frame img { height: 320px; }
.sm-frame-cap { display: flex; justify-content: space-between; padding: 8px 4px 0; }

.sm-duo, .sm-cards { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
.sm-card { display: flex; flex-direction: column; gap: 8px; padding: 24px; background: var(--surface); border: 1px solid var(--line); border-radius: 2px; }
.sm-card-sm { padding: 12px; }
.sm-page .sm-equip { height: 192px; }
.sm-page .sm-portrait { aspect-ratio: 3 / 4; }

.sm-table-wrap { overflow-x: auto; background: var(--surface); border: 1px solid var(--line); border-radius: 2px; }
table { width: 100%; border-collapse: collapse; text-align: left; }
th { padding: 8px 16px; background: var(--surface-2); font: 500 12px/16px var(--mono); color: var(--muted); text-transform: uppercase; text-align: left; }
td { padding: 16px; border-top: 1px solid var(--line); }

.sm-stepper { display: flex; align-items: center; gap: 4px; padding: 4px; background: var(--surface); border: 1px solid var(--line); border-radius: 2px; }
.sm-stepper button, .sm-stepper select { padding: 4px 8px; font: 500 12px/16px var(--mono); color: var(--text); border-radius: 2px; cursor: pointer; }
.sm-stepper button { background: transparent; border: 0; color: var(--muted); }
.sm-stepper select { background: var(--bg); border: 1px solid var(--line); text-transform: uppercase; }
.sm-rail { display: flex; gap: 4px; overflow-x: auto; padding-bottom: 4px; }
.sm-tab { flex: none; padding: 4px 16px; background: var(--surface); color: var(--muted); border: 1px solid var(--line); border-radius: 2px; font: 500 12px/16px var(--mono); cursor: pointer; }
.sm-tab:hover { color: var(--text); }
.sm-tab.on { background: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.sm-page button:focus-visible, .sm-page select:focus-visible, .sm-page a:focus-visible { outline: 2px solid var(--text); }

.sm-aside-head { padding-bottom: 4px; border-bottom: 1px solid var(--line); }
.sm-list { margin: 0; padding: 0; list-style: none; font: 500 12px/16px var(--mono); }
.sm-list li { padding: 4px 0; }
.sm-list li + li { border-top: 1px solid var(--line); }

.sm-footer { background: var(--bg); border-top: 1px solid var(--accent); }
.sm-footer-inner { max-width: 1440px; margin: 0 auto; padding: 24px 32px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }

.ss-list {
  background: var(--surface);
  border: 1px solid var(--outline-v);
  border-radius: 2px;
}
.ss-list > div + div { border-top: 1px solid var(--outline-v); }

.ss-surface { color: var(--surface-2); }


@media (min-width: 640px) {
  .sm-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 768px) {
  .sm-main { padding-inline: 32px; }
  .sm-duo { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
}
@media (min-width: 1024px) {
  .sm-grid { grid-template-columns: repeat(12, minmax(0, 1fr)); }
  .sm-col-4 { grid-column: span 4; }
  .sm-col-5 { grid-column: span 5; }
  .sm-col-7 { grid-column: span 7; }
  .sm-col-8 { grid-column: span 8; }
  .sm-display { font-size: 72px; line-height: 72px; }
  .sm-h2 { font-size: 40px; line-height: 44px; }
}

.sm-accent { color: var(--accent); }
.sm-page .sm-badge, .sm-page th, .sm-dispatch { background: var(--surface-2); color: var(--text); }
.sm-card, .sm-table-wrap, .sm-stepper, .sm-stepper select, .sm-tab { border-color: var(--line-2); }
.sm-tab.on { border-color: var(--accent); }
.sm-page .sm-team-img { height: 224px; }
.sm-dispatch { flex-wrap: wrap; padding: 8px 16px; border-radius: 2px; font: 500 12px/16px var(--mono); }
.sm-footer .sm-label:first-child { color: var(--accent); }
</style>