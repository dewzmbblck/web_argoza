<script setup>

const directives = [
  { no: '01', title: 'Our Vision', text: 'To become an innovative team that creates extraordinary mission experiences, challenges conventional thinking, and develops analytical minds through creativity and strategy.' },
  { no: '02', title: 'Our Mission', text: 'To design extraordinary missions through unconventional themes and engaging systems, while cultivating participants analytical thinking and problem-solving skills.' },
//   { no: '03', title: 'Philosophy', text: 'Form follows function under pressure. We strip away decorative noise in favor of verifiable records, disciplined execution, and unambiguous identity.' },
]

const founders = [
  { img: '/images/alge.png', alt: 'Algebrazga Deepradjie', role: 'CO-FOUNDER // EXECUTIVE DIRECTOR', name: 'Algebrazga Deepradjie',
    bio: "Be the best version of you." },
  { img: '/images/alzeyvara.png', alt: 'Alzeyvara Florencia', role: 'CO-FOUNDER // CHIEF OF OPERATIONS', name: 'Alzeyvara Florencia',
    bio: 'Do it my way, own it either way.' },
  { img: '/images/kadjesa.png', alt: 'Kadjesa Oslabia', role: 'CO-FOUNDER // CHIEF OF OPERATIONS', name: 'Kadjesa Oslabia',
    bio: 'Unapologetically free, living on my own terms.' },
  { img: '/images/benjamin.png', alt: 'Benjamin A. Schumacher', role: 'CO-FOUNDER // CHIEF OF OPERATIONS', name: 'Benjamin A. Schumacher',
    bio: 'As free as a bird, as neat as a word.' },
  { img: '/images/flezea.png', alt: 'Eunice Zieflawzavya', role: 'CO-FOUNDER // CHIEF OF OPERATIONS', name: 'Eunice Zieflawzavya',
    bio: 'Too rare to be replicated, too free to be controlled' },
  { img: '/images/gali.png', alt: 'Galileo', role: 'CO-FOUNDER // CHIEF OF OPERATIONS', name: 'Galileo',
    bio: 'Go after everything.' },
]

const projects = [
  { name: 'X-WANTED', href: '/x-wanted', tone: 'tone-wanted', tag: 'DIV 02 // OUTLAW NETWORK', meta: '48 CELLS', status: 'CLEARANCE: CLASS-I', cta: 'Enter Network',
    desc: 'Underground criminal syndication operating outside state ledgers. Houses active fugitives, black-market brokers, and anonymous field cells.' },
  { name: 'NOBODIES', href: '/nobodies', tone: 'tone-nobodies', tag: 'DIV 03 // BIOHAZARD', meta: '24/7 DISPATCH', status: 'STATUS: UNTRACEABLE', cta: 'View Operations',
    desc: 'Discreet crime scene remediation, forensic site restoration, and Class-IV hazardous material containment operating behind closed doors.' },
  { name: 'SUMMIT SPEC-OPS', href: '/summit-spec-ops', tone: 'tone-summit', tag: 'DIV 04 // ALPINE', meta: '8,000M+', status: 'BASE: KATHMANDU', cta: 'Open Telemetry',
    desc: 'High-altitude expeditionary force specializing in 8,000-meter ascents, extreme-weather mountain rescue, and alpine telemetry.' },
]

const contacts = [
  { label: 'ARGOZA BASE', value: 'ROLEPLAYER', mono: false },
  { label: 'DIRECT DISPATCH', value: 'argozacrews@gmail.com', mono: true },
  { label: 'SECURE LINE', value: '+62 877 1455 9820', mono: true },
]
</script>

<template>


    <main class="ag-main">
      <!-- HERO -->
      <section class="ag-hero">
        <div class="ag-hero-text">
          <div class="ag-row-wrap">
            <span role="status" class="ag-badge">GOD // PARENT</span>
            <span class="t-label-sm muted">EST. 2023 — ZURICH / LONDON</span>
          </div>
          <h1 class="t-display-lg">ARGOZA TEAM</h1>
          <p class="t-body-lg muted ag-prose">
           ARGOZA is a working team that comes together from all walks of life to form a strategic pattern that is different from the main one. We were formed with a cruel criminal soul, but we can make many people addicted to solving every series of missions that we create
          </p>
          <div class="ag-row-wrap">
            <a href="#projects" class="ag-btn ag-btn-primary" style="color: #131316;">
              <i class="bi bi-arrow-down" aria-hidden="true"></i> Explore Divisions
            </a>
            <!-- <a href="#nav-comparison" class="ag-btn ag-btn-secondary">Compare Nav Systems</a> -->
          </div>
        </div>

        <div class="ag-hero-media">
          <div class="ag-frame">
            <img src="/images/image_1.png" alt="Argoza monochrome brutalist headquarters atrium" />
            <div class="ag-frame-cap">
              <span class="t-label-sm muted">HQ SECTOR 01 — ATRIUM</span>
              <span class="t-label-sm muted">47.3769° N, 8.5417° E</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ABOUT -->
      <section class="ag-section ag-about">
        <div class="ag-about-intro">
          <span class="t-label-md muted">01 // ABOUT ARGOZA</span>
          <h2 class="t-headline-lg">Unit Foundation</h2>
        <div class="t-body-md muted" style="text-align: justify;">
        <p class="mb-3">
            Established in 2023, ARGOZA began its journey with its first group,
            <strong>X-WANTED</strong>. Since then, the team has continued to grow
            and evolve, bringing together individuals with different perspectives
            and abilities. Today, ARGOZA consists of six members, working together
            under one identity and a shared purpose.
        </p>

        <p class="mb-3">
            Behind our work lies a ruthless criminal spirit—not merely to create
            missions, but to construct experiences that draw people deeper into
            every challenge. We design interconnected missions, hidden clues,
            and intricate scenarios that keep participants curious, engaged,
            and constantly seeking what comes next.
        </p>

        <p class="mb-3">
            We don't simply create challenges. We create a world where every
            detail has a purpose, every move holds a meaning, and every solution
            leads to another question.
        </p>

        <p>Welcome to ARGOZA.</p>
        </div>
        </div>
        <div class="ag-cards-3">
          <article v-for="d in directives" :key="d.no" class="ag-card">
            <header>
              <span class="t-label-sm muted">DIRECTIVE {{ d.no }}</span>
              <h3 class="t-headline-md">{{ d.title }}</h3>
            </header>
            <p class="t-body-md muted">{{ d.text }}</p>
          </article>
        </div>
      </section>

      <!-- FOUNDERS -->
      <section class="ag-section">
        <div class="ag-section-head">
          <div>
            <span class="t-label-md muted">02 // LEADERSHIP</span>
            <h2 class="t-headline-lg">Team</h2>
          </div>
          <!-- <span class="t-label-sm muted">BOARD REGISTRY // 02 PRINCIPALS</span> -->
        </div>
        <div class="ag-founders">
          <article v-for="f in founders" :key="f.name" class="ag-founder">
            <img :src="f.img" :alt="f.alt" />
            <div class="ag-founder-body">
              <!-- <span class="t-label-sm muted">{{ f.role }}</span> -->
              <h3 class="t-headline-md">{{ f.name }}</h3>
              <p class="t-body-md muted">{{ f.bio }}</p>
              <span class="t-label-sm">STATUS : ACTIVE</span>
            </div>
          </article>
        </div>
      </section>

      <!-- NAV COMPARISON -->
      <!-- <section id="nav-comparison" class="ag-section">
        <div>
          <span class="t-label-md muted">03 // INTERFACE ARCHITECTURE</span>
          <h2 class="t-headline-lg">Navigation System Comparison</h2>
        </div>
        <div class="ag-compare">
          <div class="ag-panel">
            <div class="ag-panel-head">
              <span class="t-label-md">OPTION A // TYPOGRAPHIC INDEX</span>
              <button type="button" class="ag-btn-sm" @click="navMode = 'a'">Activate in Header</button>
            </div>
            <div class="ag-demo">
              <span v-for="n in navItems" :key="n.no" class="t-headline-md demo-a" :class="[n.tone, { active: n.active }]">{{ n.no }} {{ n.short }}</span>
            </div>
            <p class="t-body-md muted">Uses condensed editorial typography paired with tabular numeric indices for rapid, text-first archival scanning.</p>
          </div>
          <div class="ag-panel">
            <div class="ag-panel-head">
              <span class="t-label-md">OPTION B // SYMBOLIC EMBLEMS</span>
              <button type="button" class="ag-btn-sm" @click="navMode = 'b'">Activate in Header</button>
            </div>
            <div class="ag-demo">
              <div v-for="n in navItems" :key="n.no" class="demo-b" :class="n.tone">
                <svg viewBox="0 0 24 24" fill="none" v-html="n.icon" />
                <span class="t-label-sm">{{ n.short }}</span>
              </div>
            </div>
            <p class="t-body-md muted">Pairs each division's custom geometric insignia with compact tactical labels for immediate visual recognition.</p>
          </div>
        </div>
      </section> -->

      <!-- PROJECTS -->
     <!-- <section id="projects" class="ag-section">
        <div>
          <span class="t-label-md muted">03 // OUR UNITS</span>
          <h2 class="t-headline-lg">Autonomous Organizations</h2>
        </div>
        <div class="ag-cards-3">
          <article v-for="p in projects" :key="p.name" class="ag-project" :class="p.tone">
            <div class="ag-project-top">
              <div class="ag-between">
                <span class="ag-tag">{{ p.tag }}</span>
                <span class="t-label-sm ag-meta">{{ p.meta }}</span>
              </div>
              <h3 class="t-display-md ag-project-title">{{ p.name }}</h3>
              <p class="t-body-md ag-project-desc">{{ p.desc }}</p>
            </div>
            <footer class="ag-between ag-project-foot">
              <span class="t-label-sm ag-status">{{ p.status }}</span>
              <a :href="p.href" class="ag-project-btn">{{ p.cta }}</a>
            </footer>
          </article>
        </div>
      </section> -->

      <!-- CONTACT -->
      <section class="ag-section ag-contact">
        <div class="ag-contact-intro">
          <span class="t-label-md muted">04 // CONTACT</span>
          <h2 class="t-headline-lg">Headquarters &amp; Dispatch</h2>
          <p class="t-body-md muted">Direct institutional inquiries for Argoza and All Units. Unit-specific requests should be routed through their respective terminals.</p>
        </div>
        <div class="ag-contact-grid">
          <div v-for="c in contacts" :key="c.label" class="ag-contact-item">
            <span class="t-label-sm muted">{{ c.label }}</span>
            <span :class="c.mono ? 't-label-md' : 't-body-md'">{{ c.value }}</span>
          </div>
        </div>
      </section>
    </main>

    
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@700;800&family=Alatsi&family=Red+Hat+Mono:wght@500;600&display=swap');
</style>

<style scoped>

</style>