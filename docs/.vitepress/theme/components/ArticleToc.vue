<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { useData } from 'vitepress';

interface HeaderNode {
  level: number;
  title: string;
  slug: string;
  children?: HeaderNode[];
}

const props = withDefaults(defineProps<{ variant?: 'desktop' | 'mobile' }>(), {
  variant: 'desktop'
});

const { page } = useData();
const activeSlug = ref('');

const flatHeaders = computed(() => {
  const out: { level: number; title: string; slug: string }[] = [];
  const walk = (nodes: HeaderNode[] | undefined) => {
    if (!nodes) return;
    for (const n of nodes) {
      if (n.level === 2 || n.level === 3) {
        out.push({ level: n.level, title: n.title, slug: n.slug });
      }
      if (n.children?.length) walk(n.children);
    }
  };
  walk(page.value.headers as HeaderNode[] | undefined);
  return out;
});

function updateActive() {
  if (typeof window === 'undefined' || !flatHeaders.value.length) return;
  const scrollY = window.scrollY + 110;
  let current = flatHeaders.value[0]?.slug || '';
  for (const h of flatHeaders.value) {
    const el = document.getElementById(h.slug);
    if (el && el.offsetTop <= scrollY) {
      current = h.slug;
    }
  }
  activeSlug.value = current;
}

onMounted(() => {
  updateActive();
  window.addEventListener('scroll', updateActive, { passive: true });
});

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', updateActive);
  }
});
</script>

<template>
  <template v-if="flatHeaders.length">
    <nav v-if="variant === 'desktop'" class="toc-aside" data-pagefind-ignore aria-label="本页章节目录">
      <div class="toc-title">本页章节目录</div>
      <ul class="toc-list">
        <li
          v-for="h in flatHeaders"
          :key="h.slug"
          :class="[h.level === 3 ? 'toc-h3' : 'toc-h2', { active: activeSlug === h.slug }]"
        >
          <a :href="`#${h.slug}`">{{ h.title }}</a>
        </li>
      </ul>
    </nav>

    <details v-else class="toc-mobile" data-pagefind-ignore aria-label="展开本文目录">
      <summary>展开本文章节目录（共 {{ flatHeaders.length }} 节）</summary>
      <ul class="toc-list" style="margin-top: 8px;">
        <li
          v-for="h in flatHeaders"
          :key="h.slug"
          :class="[h.level === 3 ? 'toc-h3' : 'toc-h2']"
        >
          <a :href="`#${h.slug}`">{{ h.title }}</a>
        </li>
      </ul>
    </details>
  </template>
</template>

<style scoped>
.toc-aside {
  max-height: calc(100vh - 96px);
  overflow-y: auto;
  background: var(--mosaic-surface);
  border: 1px solid var(--mosaic-border);
  border-radius: 4px;
  padding: 14px;
}
.toc-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--mosaic-ink);
  padding-bottom: 8px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--mosaic-border);
}
.toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.toc-h2 a {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--mosaic-ink);
  line-height: 1.45;
  padding: 2px 6px;
  border-left: 2px solid transparent;
}
.toc-h3 a {
  display: block;
  font-size: 12px;
  color: var(--mosaic-muted);
  line-height: 1.4;
  padding: 2px 6px 2px 14px;
  border-left: 2px solid transparent;
}
.toc-list li.active > a,
.toc-list a:hover {
  color: var(--mosaic-primary);
  border-left-color: var(--mosaic-primary);
  background: var(--mosaic-fog);
  text-decoration: none;
}
.toc-mobile {
  background: var(--mosaic-bg);
  border: 1px solid var(--mosaic-border);
  border-radius: 3px;
  padding: 10px 12px;
  margin-bottom: 16px;
  font-size: 13.5px;
}
.toc-mobile summary {
  font-weight: 700;
  color: var(--mosaic-primary);
  cursor: pointer;
}
</style>
