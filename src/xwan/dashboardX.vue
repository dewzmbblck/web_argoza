

<template>
  <main class="ag-main">
    <!-- Hero & Underground Network Intro -->
    <section class="ag-hero">
      <div class="ag-hero-text">
        <div class="ag-row-wrap">
          <span role="status" class="xw-badge">
            <span class="t-label-sm">UNREGISTERED SYNDICATE // UNIT 01</span>
          </span>
          <span class="badge-off-ledger">OFF-LEDGER</span>
        </div>

        <h1 class="t-display-lg">X-WANTED</h1>

        <p class="t-body-lg muted ag-prose">
          We are not investigators, informants, or state contractors. X-Wanted is a sovereign
          underground collective of wanted operatives, extraction specialists, and black-market
          brokers operating across forty-eight unindexed cells.
        </p>

        <div class="ag-row-wrap">
          <a href="#wanted-records" class="btn-wanted-primary">View Wanted Records</a>
          <a href="#contact-drop" class="btn-wanted-secondary">Encrypted Drop</a>
        </div>
      </div>

      <div class="ag-hero-media">
        <div class="xw-frame">
          <img src="/images/image_1_xwan.png" alt="Underground concrete bunker terminal lit by harsh yellow sodium light" />
          <div class="ag-frame-cap">
            <span class="t-label-sm xw-yellow">RELAY // SUB-LEVEL 09</span>
            <span class="t-label-sm muted">[LOCATION REDACTED]</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 1. ABOUT & 6. MOTTO & PHILOSOPHY -->
    <section class="ag-section">
      <div class="row g-4">
        <div class="col-12 col-lg-7">
          <div class="wanted-about-card h-100">
            <span class="t-label-md">01 // ABOUT &amp; ORIGINS</span>
            <h2 class="t-headline-lg">Born Outside Every Jurisdiction</h2>
            <p class="t-body-md muted">
              X-Wanted was formed and created in the midst of the increasing crime rate in the world. And from here, Argoza agreed to realize criminal acts into the realm of roleplayers with the aim of forming a trainee soul that is brave, manipulative and also never gives up.
            </p>
            <div class="row g-3 pt-2 xw-divider-top">
              <div class="col-4">
                <span class="t-headline-md xw-yellow">48</span>
                <p class="t-label-sm muted">ACTIVE CELLS</p>
              </div>
              <div class="col-4">
                <span class="t-headline-md xw-yellow">00</span>
                <p class="t-label-sm muted">STATE COMPROMISES</p>
              </div>
              <div class="col-4">
                <span class="t-headline-md xw-yellow">2023</span>
                <p class="t-label-sm muted">FOUNDING YEAR</p>
              </div>
            </div>
          </div>
        </div>

        <div class="col-12 col-lg-5">
          <div class="xw-card xw-border-red h-100 justify-content-between">
            <div>
              <span class="xw-tag xw-tag-red">02 // MOTTO &amp; IDEOLOGY</span>
              <h2 class="t-display-md xw-yellow mt-3">Silence or Be Killed</h2>
            </div>
            <p class="t-body-md muted">
              Loyalty is enforced by mutual exposure, not contracts. Every member enters with a
              severed legal identity and answers only to the cell council.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. MEMBERS (Criminal Profiles) -->
    <section class="ag-section">
      <div class="ag-section-head">
        <div>
          <span class="t-label-md xw-yellow">03 // MEMBERS</span>
          <h2 class="t-headline-lg">Active Syndicate Operatives</h2>
        </div>
        <span class="t-label-sm muted">IDENTITY CLEARANCE: ANONYMOUS</span>
      </div>

      <div class="row g-4">
        <div class="col-12 col-md-6" v-for="(person, i) in founders" :key="i">
          <article class="xw-card h-100">
            <div class="row g-4 align-items-center">
              <div class="col-12 col-sm-5">
                <img src="/images/anonym.png" alt="Anonymous operative" class="xw-portrait" />
              </div>
              <div class="col-12 col-sm-7 d-flex flex-column gap-2">
                <div class="d-flex align-items-center justify-content-between gap-2">
                  <span class="t-label-sm xw-yellow">ALIAS: {{ person.role }}</span>
                  <span class="xw-tag xw-tag-red">TIER {{ person.tier }}</span>
                </div>
                <h3 class="t-headline-md text-uppercase">{{ person.name }}</h3>
                <p class="t-body-md muted">
                  {{ person.bio }}
                </p>
                <span class="t-label-sm muted">ORIGIN: [REDACTED] // CELL: NORTH-{{ i+1 }}</span>
              </div>
            </div>
          </article>
        </div>

        
      </div>
    </section>

    <!-- 3. ACTIVITIES & 4. WANTED RECORDS -->
    <section id="wanted-records" class="ag-section">
      <!-- <div class="row g-4"> -->
        <!-- <div class="col-12 col-lg-6 d-flex flex-column gap-3"> -->
          <span class="t-label-md xw-yellow">04 // ACTIVITIES &amp; INCIDENT LOG</span>
          <h2 class="t-headline-lg">Historical Operations</h2>
          <div class="xw-list">
            <div class="p-3" v-for="(item, index) in logs" :key="index">
              <span class="t-label-sm xw-yellow">{{item.tahun}} // {{ `BATCH ${item.gen}` }}</span>
              <h3 class="xw-title-md mt-1">{{ item.nama }}</h3>
              <p class="t-body-md muted mt-1">
                {{ item.description }}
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

    <!-- 5. ORGANIZATION & 7. CONTACT -->
    <section id="contact-drop" class="ag-section">
      <div class="row g-4">
        <div class="col-12 col-lg-6">
          <div class="xw-card h-100">
            <span class="t-label-md xw-yellow">05 // ORGANIZATION STRUCTURE</span>
            <h2 class="t-headline-md text-uppercase">Cell Hierarchy</h2>
            <p class="t-body-md muted">
              Composed of six individuals operating under a unified structure.
              Each member carries a distinct responsibility, contributing to a
              coordinated system built on strategy, creativity, and discretion.
              Different roles, one collective operation.
            </p>
          </div>
        </div>

        <div class="col-12 col-lg-6">
          <div class="xw-card xw-border-yellow-1 h-100">
            <span class="t-label-md xw-yellow">06 // ANONYMOUS CONTACT</span>
            <h2 class="t-headline-md text-uppercase">Encrypted Dead-Drop</h2>
            <p class="t-body-md muted">
              Transmissions are PGP-signed and routed through onion relays. Unverified inquiries are
              dropped without response.
            </p>
            <div class="xw-key t-label-md">DROP KEY: 0x9F4A-772B-XWANTED-RELAY</div>
          </div>
        </div>
      </div>
    </section>

   <section id="gallery" class="ag-section">
    <div class="xw-head">
      <div class="xw-heading">
        <span class="t-label-md xw-yellow">07 // OPERATIVE GALLERY</span>
        <h2 class="t-headline-lg">
          Generational Archive (GEN 01 – {{ pad(roster.length) }})
        </h2>
      </div>

      <div class="xw-stepper">
        <button type="button" class="xw-step-btn t-label-sm" aria-label="Previous generation" @click="step(-1)">‹</button>
        <select v-model.number="activeIndex" class="xw-select t-label-sm" aria-label="Select X-WANTED generation">
          <option v-for="(item, i) in roster" :key="item.gen" :value="i">GEN {{ pad(item.gen) }}</option>
        </select>
        <button type="button" class="xw-step-btn t-label-sm" aria-label="Next generation" @click="step(1)">›</button>
        <span class="xw-counter t-label-sm muted">{{ pad(activeIndex + 1) }} / {{ pad(roster.length) }}</span>
      </div>
    </div>

    <div class="xw-rail" role="group" aria-label="X-WANTED Generations">
      <button
        v-for="(item, i) in roster"
        :key="item.gen"
        type="button"
        class="xw-tab t-label-sm"
        :class="{ on: i === activeIndex }"
        :aria-pressed="i === activeIndex"
        @click="activeIndex = i"
      >
        GEN {{ pad(item.gen) }}
      </button>
    </div>

    <div :key="activeIndex" class="xw-layout">
      <div class="xw-cards">
        <article v-for="member in featured" :key="`${member.rank}-${member.name}`" class="xw-card">
          <img :src="member.photo" :alt="member.name">
          <span class="t-label-sm xw-yellow">{{ member.rank }}</span>
          <h3 class="t-headline-md">{{ member.name }}</h3>
        </article>
      </div>

      <aside class="xw-aside">
        <div class="xw-aside-head">
          <span class="t-label-sm xw-yellow">OTHER GEN {{ pad(active.gen) }} MEMBERS</span>
          <span class="t-label-sm muted">{{ pad(others.length) }} LISTED</span>
        </div>
        <ul class="xw-roster t-label-sm">
          <li v-for="member in others" :key="`${member.rank}-${member.name}`" class="xw-row">
            <span class="muted">{{ member.rank }}</span>
            <span>{{ member.name }}</span>
          </li>
        </ul>
      </aside>
    </div>
  </section>
  </main>

  <footer class="xw-footer">
    <div class="ag-footer-inner">
      <span class="t-label-sm xw-yellow">X-WANTED SYNDICATE // UNIT 01 OF ARGOZA</span>
      <span class="t-label-sm muted">NO LOGS RETAINED</span>
    </div>
  </footer>
</template>

<script setup>
import {ref, computed} from 'vue'
const logs = [
  {
    nama: 'ASSASSIN',
    gen: 1,
    tahun: '2023',
    description: 'A world of silent contracts, hidden targets, and calculated eliminations where every decision could be your last.'
  },
  {
    nama: 'HUMAN TRAFFICKING',
    gen: 2,
    tahun: '2023',
    description: 'Behind closed doors lies a dark network of human exploitation, where identities are traded and freedom comes at a price.'
  },
  {
    nama: 'DRUGS DEALER',
    gen: 3,
    tahun: '2023',
    description: 'An underground empire of illegal trades, secret transactions, and dangerous alliances where trust is the rarest commodity.'
  },
  {
    nama: 'MANSION HEIST',
    gen: 4,
    tahun: '2023',
    description: 'A high-stakes operation inside a mansion of secrets, where deception, precision, and timing determine the perfect heist.'
  },
  {
    nama: 'HUMAN EXPERIMENT',
    gen: 5,
    tahun: '2023',
    description: 'A forbidden research program pushes the boundaries of human nature, leaving behind unanswered questions and disturbing discoveries.'
  },
  {
    nama: 'ART OF DECEPTION',
    gen: 6,
    tahun: '2026',
    description: 'A game of manipulation and false identities where nothing is as it seems, and the truth is merely another carefully crafted illusion.'
  },
  {
    nama: 'GAMBLING CHAOS',
    gen: 7,
    tahun: '2026',
    description: 'A ruthless game of chance, risk, and strategy where fortunes are made, loyalties are tested, and one wrong move can cost everything.'
  },
]

const teams = [
  { nama: '', jab: '' },
  { nama: '', jab: '' },
  { nama: '', jab: '' },
  { nama: '', jab: '' },
  { nama: '', jab: '' },
  { nama: '', jab: '' },
]

const founders = [
  { img: '', alt: 'Algebrazga Deepradjie', role: 'SUPREME', name: 'Mr. A-D', tier: 'SS',
    bio: "Be the best version of you." },
  { img: '', alt: 'Alzeyvara Florencia', role: 'REVENANT', name: 'Ms. A-F', tier: 'S',
    bio: 'Kutang merah : Kuat Pantang Menyerah.' },
  { img: '', alt: 'Kadjesa Oslabia', role: 'NOCTURNE', name: 'Ms. K-O',tier: 'S',
    bio: 'Unapologetically free, living on my own terms.' },
  { img: '', alt: 'Benjamin A. Schumacher', role: 'SPECTER', name: 'Mr. B-S',tier: 'S',
    bio: 'As free as a bird, as neat as a word.' },
  { img: '', alt: 'Eunice Zieflawzavya', role: 'REAPHER', name: 'Ms. E-Z', tier: 'S',
    bio: 'Too rare to be replicated, too free to be controlled' },
  { img: '', alt: 'Galileo', role: 'LEVIATHAN', name: 'Mr. G',tier: 'S',
    bio: 'Go after everything.' },
]

const sample = Array.from({ length: 12 }, (_, g) => ({
  gen: g + 1,
  members: Array.from({ length: 11 }, (_, m) => ({
    rank: `Top ${m + 1}`,
    name: `Nama ${m + 1}`,
    photo: m < 3 ? `/images/gen${g + 1}-${m + 1}.jpg` : ''
  }))
}))

// const props = defineProps({
//   generations: { type: Array, default: null }
// })

const generations = [
  {
    "gen": 1,
    "members": [
      {
        "rank": "Top 1",
        "name": "Alexandry Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 2",
        "name": "Artclev Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 3",
        "name": "Aylie Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 4",
        "name": "Hario Cazador",
        "photo": ""
      },
      {
        "rank": "Top 5",
        "name": "Jarves Cazador",
        "photo": ""
      },
      {
        "rank": "Top 6",
        "name": "Jav Cazador",
        "photo": ""
      },
      {
        "rank": "Top 7",
        "name": "Kanaya Cazador",
        "photo": ""
      },
      {
        "rank": "Top 8",
        "name": "Kyfine Cazador",
        "photo": ""
      },
      {
        "rank": "Top 9",
        "name": "Lion Cazador",
        "photo": ""
      },
      {
        "rank": "Top 10",
        "name": "Ombe Cazador",
        "photo": ""
      },
      {
        "rank": "Top 11",
        "name": "Phiy Cazador",
        "photo": ""
      },
      {
        "rank": "Top 12",
        "name": "Raib Cazador",
        "photo": ""
      },
      {
        "rank": "Top 13",
        "name": "Resa Cazador",
        "photo": ""
      },
      {
        "rank": "Top 14",
        "name": "Ryuzee Cazador",
        "photo": ""
      },
      {
        "rank": "Top 15",
        "name": "Sadewa Cazador",
        "photo": ""
      },
      {
        "rank": "Top 16",
        "name": "Sherron Cazador",
        "photo": ""
      },
      {
        "rank": "Top 17",
        "name": "Zivescha Cazador",
        "photo": ""
      }
    ]
  },
  {
    "gen": 2,
    "members": [
      {
        "rank": "Top 1",
        "name": "Artclev Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 2",
        "name": "Axlyn Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 3",
        "name": "Baskara Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 4",
        "name": "Erlangit Cazador",
        "photo": ""
      },
      {
        "rank": "Top 5",
        "name": "Flowie Cazador",
        "photo": ""
      },
      {
        "rank": "Top 6",
        "name": "Kylie Cazador",
        "photo": ""
      },
      {
        "rank": "Top 7",
        "name": "Reyna Cazador",
        "photo": ""
      },
      {
        "rank": "Top 8",
        "name": "Sadewa Cazador",
        "photo": ""
      }
    ]
  },
  {
    "gen": 3,
    "members": [
      {
        "rank": "Top 1",
        "name": "Alexandry Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 2",
        "name": "Arnelle Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 3",
        "name": "Aryan Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 4",
        "name": "Azreal Cazador",
        "photo": ""
      },
      {
        "rank": "Top 5",
        "name": "Dexza Cazador",
        "photo": ""
      },
      {
        "rank": "Top 6",
        "name": "Eien Cazador",
        "photo": ""
      },
      {
        "rank": "Top 7",
        "name": "Jason Cazador",
        "photo": ""
      },
      {
        "rank": "Top 8",
        "name": "Liosa Cazador",
        "photo": ""
      },
      {
        "rank": "Top 9",
        "name": "Phiy Cazador",
        "photo": ""
      },
      {
        "rank": "Top 10",
        "name": "Rafa Cazador",
        "photo": ""
      },
      {
        "rank": "Top 11",
        "name": "Raib Cazador",
        "photo": ""
      },
      {
        "rank": "Top 12",
        "name": "Vanzho Cazador",
        "photo": ""
      },
      {
        "rank": "Top 13",
        "name": "Xionrd Cazador",
        "photo": ""
      }
    ]
  },
  {
    "gen": 4,
    "members": [
      {
        "rank": "Top 1",
        "name": "Altair Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 2",
        "name": "Arvenssa Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 3",
        "name": "Ayya Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 4",
        "name": "Darrel Cazador",
        "photo": ""
      },
      {
        "rank": "Top 5",
        "name": "Dava Cazador",
        "photo": ""
      },
      {
        "rank": "Top 6",
        "name": "East Cazador",
        "photo": ""
      },
      {
        "rank": "Top 7",
        "name": "Edrigo Cazador",
        "photo": ""
      },
      {
        "rank": "Top 8",
        "name": "Gebii Cazador",
        "photo": ""
      },
      {
        "rank": "Top 9",
        "name": "Gisefda Cazador",
        "photo": ""
      },
      {
        "rank": "Top 10",
        "name": "Hari Cazador",
        "photo": ""
      },
      {
        "rank": "Top 11",
        "name": "Hiffy Cazador",
        "photo": ""
      },
      {
        "rank": "Top 12",
        "name": "Jayden Cazador",
        "photo": ""
      },
      {
        "rank": "Top 13",
        "name": "Karzo Cazador",
        "photo": ""
      },
      {
        "rank": "Top 14",
        "name": "Morgen Cazador",
        "photo": ""
      },
      {
        "rank": "Top 15",
        "name": "Naykara Cazador",
        "photo": ""
      },
      {
        "rank": "Top 16",
        "name": "Radikal Cazador",
        "photo": ""
      },
      {
        "rank": "Top 17",
        "name": "Rayyana Cazador",
        "photo": ""
      },
      {
        "rank": "Top 18",
        "name": "Rere Cazador",
        "photo": ""
      },
      {
        "rank": "Top 19",
        "name": "Reyna Cazador",
        "photo": ""
      },
      {
        "rank": "Top 20",
        "name": "Sehan Cazador",
        "photo": ""
      },
      {
        "rank": "Top 21",
        "name": "Shevan Cazador",
        "photo": ""
      },
      {
        "rank": "Top 22",
        "name": "Valin Cazador",
        "photo": ""
      },
      {
        "rank": "Top 23",
        "name": "Zafid Cazador",
        "photo": ""
      },
      {
        "rank": "Top 24",
        "name": "Zakari Cazador",
        "photo": ""
      }
    ]
  },
  {
    "gen": 5,
    "members": [
      {
        "rank": "Top 1",
        "name": "Aerlyn Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 2",
        "name": "Aizaa Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 3",
        "name": "Aqua Cazador",
        "photo": "/images/person.png"
      },
      {
        "rank": "Top 4",
        "name": "Arsha Cazador",
        "photo": ""
      },
      {
        "rank": "Top 5",
        "name": "Arthalan Cazador",
        "photo": ""
      },
      {
        "rank": "Top 6",
        "name": "Dax Cazador",
        "photo": ""
      },
      {
        "rank": "Top 7",
        "name": "Jessica Cazador",
        "photo": ""
      },
      {
        "rank": "Top 8",
        "name": "Jourrey Cazador",
        "photo": ""
      },
      {
        "rank": "Top 9",
        "name": "Kaven Cazador",
        "photo": ""
      },
      {
        "rank": "Top 10",
        "name": "Kendra Cazador",
        "photo": ""
      },
      {
        "rank": "Top 11",
        "name": "Miciella Cazador",
        "photo": ""
      },
      {
        "rank": "Top 12",
        "name": "Putra Cazador",
        "photo": ""
      },
      {
        "rank": "Top 13",
        "name": "Ries Cazador",
        "photo": ""
      },
      {
        "rank": "Top 14",
        "name": "Tami Cazador",
        "photo": ""
      },
      {
        "rank": "Top 15",
        "name": "Vyera Cazador",
        "photo": ""
      },
      {
        "rank": "Top 16",
        "name": "Xiaoya Cazador",
        "photo": ""
      },
      {
        "rank": "Top 17",
        "name": "Yelena Cazador",
        "photo": ""
      }
    ]
  },
  {
    "gen": 6,
    "members": [
      {
        "rank": "Top 1",
        "name": "Charvi Ahilya",
        "photo": "/images/charvi.jpg"
      },
      {
        "rank": "Top 2",
        "name": "Darrel Alvaro",
        "photo": "/images/darrel.jpg"
      },
      {
        "rank": "Top 3",
        "name": "Ginnade Isauri",
        "photo": "/images/ginnade.jpg"
      },
      {
        "rank": "Top 4",
        "name": "Jijeysha Aelrish",
        "photo": ""
      },
      {
        "rank": "Top 5",
        "name": "Lunara Chiyana",
        "photo": ""
      },
      {
        "rank": "Top 6",
        "name": "Dortnh Bartholomeo",
        "photo": ""
      },
      {
        "rank": "Top 7",
        "name": "Shevara Acy",
        "photo": ""
      },
      {
        "rank": "Top 8",
        "name": "Bertje Balthazar",
        "photo": ""
      },
      {
        "rank": "Top 9",
        "name": "Zephyros Thalassophile",
        "photo": ""
      },
      {
        "rank": "Top 10",
        "name": "Radels Llyr",
        "photo": ""
      },
      {
        "rank": "Top 11",
        "name": "Cahaya Agnajiwa",
        "photo": ""
      },
      {
        "rank": "Top 12",
        "name": "Nymara Rachelle",
        "photo": ""
      },
      {
        "rank": "Top 13",
        "name": "Senizya Elsie",
        "photo": ""
      }
    ]
  },
  {
    "gen": 7,
    "members": [
      {
        "rank": "Top 1",
        "name": "Charvi Ahilya Langkara",
        "photo": "/images/charvi 1.jpg"
      },
      {
        "rank": "Top 2",
        "name": "Bertje Balthazar",
        "photo": "/images/bertje.jpg"
      },
      {
        "rank": "Top 3",
        "name": "Draxen Aliandra Aldgrouise",
        "photo": "/images/draxen.jpg"
      },
      {
        "rank": "Top 4",
        "name": "Geneviève Noëlle",
        "photo": ""
      },
      {
        "rank": "Top 5",
        "name": "Cahaya Agnajiwa",
        "photo": ""
      },
      {
        "rank": "Top 6",
        "name": "Yesabine Peonelyrámine",
        "photo": ""
      },
      {
        "rank": "Top 7",
        "name": "Seint Blue",
        "photo": ""
      },
      {
        "rank": "Top 8",
        "name": "Shevara Acy",
        "photo": ""
      },
      {
        "rank": "Top 9",
        "name": "Rexvier Ducan",
        "photo": ""
      },
      {
        "rank": "Top 10",
        "name": "Marcelo Baskara",
        "photo": ""
      },
      {
        "rank": "Top 11",
        "name": "Lexie Versh",
        "photo": ""
      },
      {
        "rank": "Top 12",
        "name": "Dortnh Bartholomeo",
        "photo": ""
      },
      {
        "rank": "Top 13",
        "name": "Venezhia Amara",
        "photo": ""
      },
      {
        "rank": "Top 14",
        "name": "Kauz Fritz",
        "photo": ""
      },
      {
        "rank": "Top 15",
        "name": "Kaeri Macree",
        "photo": ""
      },
      {
        "rank": "Top 16",
        "name": "Drigalz Domaza",
        "photo": ""
      },
      {
        "rank": "Top 17",
        "name": "Ghevira Artesa",
        "photo": ""
      },
      {
        "rank": "Top 18",
        "name": "Isana Noka",
        "photo": ""
      },
      {
        "rank": "Top 19",
        "name": "Jastvn Leonarth",
        "photo": ""
      },
      {
        "rank": "Top 20",
        "name": "Cherielle La'Hattie",
        "photo": ""
      },
      {
        "rank": "Top 21",
        "name": "Fredasya Cheska",
        "photo": ""
      },
      {
        "rank": "Top 22",
        "name": "Jiethyasa Lacbecca",
        "photo": ""
      },
      {
        "rank": "Top 23",
        "name": "Raina Evyandra",
        "photo": ""
      },
      {
        "rank": "Top 24",
        "name": "Edward Visconti",
        "photo": ""
      },
      {
        "rank": "Top 25",
        "name": "Bimandra Laskarmana",
        "photo": ""
      }
    ]
  }
]

const roster = computed(() => generations ?? sample)
const activeIndex = ref(0)

const active = computed(() => roster.value[activeIndex.value] ?? { gen: 0, members: [] })
const featured = computed(() => active.value.members.filter((m) => m.photo))
const others = computed(() => active.value.members.filter((m) => !m.photo))

const pad = (n) => String(n).padStart(2, '0')

function step (direction) {
  const total = roster.value.length
  if (total) activeIndex.value = (activeIndex.value + direction + total) % total
}
</script>

<style scoped>
.xw-yellow { color: var(--wanted-yellow); }

.xw-card {
  display: flex;
  flex-direction: column;
  gap: var(--md);
  padding: var(--lg);
  background: var(--wanted-surface);
  border: 1px solid var(--outline-v);
  border-radius: 2px;
}
.xw-card-sm { gap: var(--sm); padding: var(--md); }
.xw-border-red { border-color: var(--wanted-red); }
.xw-border-red-2 { border: 2px solid var(--wanted-red); }
.xw-border-yellow { border: 2px solid var(--wanted-yellow); }
.xw-border-yellow-1 { border-color: var(--wanted-yellow); }

.wanted-about-card { border-color: var(--outline-v); }
.xw-divider-top { border-top: 1px solid var(--outline-v); }

.xw-tag {
  display: inline-block;
  padding: var(--xs) var(--sm);
  border-radius: 2px;
  font: 500 12px/14px var(--font-label);
  letter-spacing: .8px;
  text-transform: uppercase;
}
.xw-tag-red { background: var(--wanted-red); color: var(--on-wanted-red); }
.xw-tag-yellow { background: var(--wanted-yellow); color: var(--on-wanted-yellow); }

.xw-portrait {
  width: 100%;
  height: 256px;
  object-fit: cover;
  border-radius: 2px;
}

.xw-list {
  background: var(--wanted-surface);
  border: 1px solid var(--outline-v);
  border-radius: 2px;
}
.xw-list > div + div { border-top: 1px solid var(--outline-v); }
.xw-title-md { font: 700 18px/24px var(--font-body); }

.xw-key {
  padding: var(--md);
  background: var(--wanted-bg);
  border: 1px solid var(--outline-v);
  border-radius: 2px;
  color: var(--wanted-yellow);
  overflow-wrap: anywhere;
}

.xw-footer {
  background: var(--wanted-bg);
  border-top: 1px solid var(--wanted-yellow);
}

/* menimpa aturan ".ag-root a { color: inherit }" */
.btn-wanted-primary { color: var(--on-wanted-yellow); }
.btn-wanted-secondary:hover { background: var(--c-high); }

/* ---------- X-WANTED GALLERY ---------- */
.xw-yellow { color: var(--wanted-yellow); }

.xw-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: var(--md); }
.xw-heading { display: flex; flex-direction: column; gap: var(--xs); }
.ag-root .xw-heading h2 { margin: 0; }

.xw-stepper { display: flex; align-items: center; gap: var(--xs); padding: var(--xs); background: var(--wanted-surface); border: 1px solid var(--outline-v); border-radius: 2px; }
.xw-step-btn { padding: var(--xs) var(--sm); background: transparent; color: var(--muted); border: 0; border-radius: 2px; cursor: pointer; }
.xw-step-btn:hover { color: var(--on-surface); }
.xw-select { padding: var(--xs) var(--sm); background: var(--wanted-bg); color: var(--wanted-yellow); border: 1px solid var(--outline-v); border-radius: 2px; }
.xw-select:focus { outline: none; border-color: var(--wanted-yellow); }
.ag-root .xw-select:focus-visible { outline: 2px solid var(--primary); }
.xw-counter { padding: 0 var(--sm); }

.xw-rail { display: flex; align-items: center; gap: var(--xs); overflow-x: auto; padding-bottom: var(--xs); }

.xw-layout { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--lg); align-items: start; }
.xw-cards { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--md); }
.xw-aside { grid-column: 1 / -1; display: flex; flex-direction: column; gap: var(--sm); padding: var(--md); background: var(--wanted-surface); border: 1px solid var(--outline-v); border-radius: 2px; }
.xw-aside-head { display: flex; align-items: center; justify-content: space-between; gap: var(--sm); padding-bottom: var(--xs); border-bottom: 1px solid var(--outline-v); }
.xw-list { margin: 0; padding: 0; list-style: none; }
.xw-list > li + li { border-top: 1px solid var(--outline-v); }

.xw-roster { margin: 0; padding: 0; list-style: none; }
.xw-roster > li + li { border-top: 1px solid var(--outline-v); }

.xw-tab { flex: none; padding: var(--xs) var(--sm); background: var(--wanted-surface); color: var(--muted); border: 1px solid var(--outline-v); border-radius: 2px; cursor: pointer; }
.xw-tab.on { background: var(--wanted-yellow); color: var(--on-wanted-yellow); border-color: var(--wanted-yellow); }
.xw-cards img { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 2px; }
.xw-row { display: flex; justify-content: space-between; gap: var(--sm); padding: var(--sm) 0; }

@media (min-width: 640px) {
  .xw-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
  .xw-cards { grid-column: span 8; }
  .xw-aside { grid-column: span 4; }
}
</style>