import { onMounted, onUnmounted } from 'vue'

// Animasi: section muncul saat digulir, foto memudar masuk saat selesai dimuat.
export function useMotion(root) {
  let sections, mutations

  const showImage = (img) => img.classList.remove('img-loading')

  const prepareImage = (img) => {
    if (img.classList.contains('ag-brand-logo')) return
    img.classList.add('img-fade', 'img-loading')
    if (img.complete) requestAnimationFrame(() => requestAnimationFrame(() => showImage(img)))
  }

  const onImageDone = (e) => {
    if (e.target.tagName === 'IMG') showImage(e.target)
  }

  const scan = (node) => {
    if (!(node instanceof Element)) return
    const find = (selector) => [
      ...(node.matches(selector) ? [node] : []),
      ...node.querySelectorAll(selector),
    ]
    find('img').forEach(prepareImage)
    find('main > section').forEach((el) => {
      el.classList.add('reveal')
      sections.observe(el)
    })
  }

  onMounted(() => {
    if (!('IntersectionObserver' in window)) return

    sections = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('reveal-in')
        sections.unobserve(entry.target)
      }),
      { rootMargin: '0px 0px -48px 0px' },
    )
    mutations = new MutationObserver((list) => list.forEach((m) => {
      if (m.type === 'attributes') {
        if (m.target.tagName === 'IMG') prepareImage(m.target)
      } else {
        m.addedNodes.forEach(scan)
      }
    }))

    root.value.addEventListener('load', onImageDone, true)
    root.value.addEventListener('error', onImageDone, true)
    scan(root.value)
    mutations.observe(root.value, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] })
  })

  onUnmounted(() => {
    sections?.disconnect()
    mutations?.disconnect()
    root.value?.removeEventListener('load', onImageDone, true)
    root.value?.removeEventListener('error', onImageDone, true)
  })
}
