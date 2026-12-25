<template>
      <div ref="root" class="ag-root">
    <!-- NAV -->
    <header class="ag-header">
      <div class="ag-header-inner">
        <a href="/" class="ag-brand">
          <!-- <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect x="2" y="2" width="28" height="28" stroke="currentColor" stroke-width="2" />
            <path d="M9 24L16 8L23 24H19.5L16 15.5L12.5 24H9Z" fill="currentColor" />
          </svg> -->
          <!-- semua logo dimuat sejak awal agar pergantian langsung -->
          <img
            v-for="n in navItems"
            :key="n.no"
            v-show="selectedMenu === n.no"
            class="ag-brand-logo"
            :src="logos[n.no]"
            :alt="`Logo ${n.label}`"
          />
          <span class="t-headline-md" :class="`status-${selectedMenu}`" >{{ labelActv }}</span>
        </a>

        <button
          type="button"
          class="ag-menu-toggle"
          :aria-expanded="menuOpen"
          aria-controls="ag-menu"
          :aria-label="menuOpen ? 'Tutup menu' : 'Buka menu'"
          @click="menuOpen = !menuOpen"
        >
          <i class="bi" :class="menuOpen ? 'bi-x-lg' : 'bi-list'" aria-hidden="true"></i>
        </button>

        <nav v-if="navMode === 'a'" id="ag-menu" class="ag-nav-text" :class="{ open: menuOpen }" aria-label="Primary Text Navigation">
          <a
            v-for="n in navItems"
            :key="n.no"
            class="ag-nav-link"
            :class="[n.tone, { active: selectedMenu === n.no }]"
            tabindex="0"
            @click="selectMenu(n)"
            @keydown.enter="selectMenu(n)"
          >
            <span class="t-label-sm">{{ n.no }}</span>
            <span class="t-headline-md">{{ n.label }}</span>
          </a>
        </nav>

      </div>
    </header>
    <!-- <main> -->
        <!-- DASHBOARD -->
       <Transition name="page" mode="out-in">
  <section v-if="selectedMenu === '01'" key="home">
    <HomeA/>
  </section>

  <section v-else-if="selectedMenu === '02'" key="wanted">
    <DashboardX/>
  </section>

  <section v-else-if="selectedMenu === '03'" key="nobodies">
    <DashboardNobo/>
  </section>

  <section v-else-if="selectedMenu === '04'" key="summit">
    <DashboardSso/>
  </section>
</Transition>
    <!-- </main> -->
    <footer class="ag-footer">
      <div class="ag-footer-inner">
        <span class="t-label-sm muted">© 2026 ARGOZA TEAM</span>
        <span class="t-label-sm muted">SYS VER 4.2.0 // MONOCHROME SHELL</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import Home from './home.vue';
import HomeA from './home-a.vue';
import DashboardX from '@/xwan/dashboardX.vue';
import DashboardNobo from '@/nobodies/dashboardNobo.vue';
import DashboardSso from '@/sso/dashboardSso.vue';
import { ref, onMounted, onUnmounted } from 'vue'
import { useMotion } from './useMotion'

const root = ref(null)
useMotion(root)

const logos = {
  '01': '/images/nav/argoza-logo.png',
  '02': '/images/nav/logo-xwan.png',
  '03': '/images/nav/logo-nobodies.png',
  '04': '/images/nav/logo-sso.png',
}

const menuOpen = ref(false)
const closeOnEscape = (e) => { if (e.key === 'Escape') menuOpen.value = false }
onMounted(() => window.addEventListener('keydown', closeOnEscape))
onUnmounted(() => window.removeEventListener('keydown', closeOnEscape))

const navMode = ref('a') // 'a' = teks, 'b' = logo

// ganti href dengan route aplikasi kamu (atau pakai <RouterLink :to>)
const navItems = [
  { no: '01', label: 'HOME', short: 'HOME', href: '/', tone: '', active: true,
    icon: '<polygon points="12,3 21,20 3,20" stroke="currentColor" stroke-width="2"/><line x1="7" y1="15" x2="17" y2="15" stroke="currentColor" stroke-width="2"/>' },
  { no: '02', label: 'X-WANTED', short: 'X-WANTED', href: '/x-wanted', tone: 'tone-wanted',
    icon: '<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2"/><line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" stroke-width="2"/>' },
  { no: '03', label: 'NOBODIES', short: 'NOBODIES', href: '/nobodies', tone: 'tone-nobodies',
    icon: '<rect x="4" y="4" width="16" height="16" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/>' },
  { no: '04', label: 'SUMMIT SPEC-OPS', short: 'SUMMIT', href: '/summit-spec-ops', tone: 'tone-summit',
    icon: '<path d="M3 19L9.5 7L14 14L17 10L21 19H3Z" stroke="currentColor" stroke-width="2"/>' },
]


const selectedMenu = ref('01')
const labelActv = ref('ARGOZA')
const tone = ref('')
const selectMenu = (menu) => {
    selectedMenu.value = menu.no
    labelActv.value = menu.no === '01' ? 'ARGOZA' : menu.label
    tone.value = menu.tone
    menuOpen.value = false
    window.scrollTo({ top: 0 })
}

const menus = [
    { nama: 'Home', icon: '', logo: '' },
    { nama: 'X-Wanted', icon: '', logo: '' },
    { nama: 'Summit Spec-Ops', icon: '', logo: '' },
    { nama: 'Nobodies', icon: '', logo: '' }
]
</script>

<style scoped>
/* PAGE TRANSITION */
.page-enter-active,
.page-leave-active {
  transition:
    opacity .25s ease,
    transform .25s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>