<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vitepress';
import { NAV_GROUPS } from '../nav';

const route = useRoute();
const mobileOpen = ref(false);

const emit = defineEmits<{ (e: 'open-search'): void }>();

function isActive(link: string): boolean {
  return route.path.startsWith(link);
}
</script>

<template>
  <header class="mosaic-header" data-pagefind-ignore>
    <div class="mosaic-container mosaic-header-inner">
      <a href="/" class="mosaic-brand-link" aria-label="机场盟首页">
        <picture>
          <source media="(max-width: 480px)" srcset="/brand/logo-mobile.svg" width="112" height="32" />
          <img src="/brand/logo.svg" alt="机场盟 Logo" width="192" height="36" />
        </picture>
      </a>

      <nav class="mosaic-nav" aria-label="主导航">
        <div v-for="group in NAV_GROUPS" :key="group.link" class="mosaic-nav-item">
          <a
            :href="group.link"
            class="mosaic-nav-link"
            :class="{ active: isActive(group.link) }"
          >
            {{ group.text }}
          </a>
          <div class="mosaic-dropdown">
            <a v-for="item in group.items" :key="item.link" :href="item.link">
              {{ item.text }}
            </a>
          </div>
        </div>
      </nav>

      <div class="mosaic-header-actions">
        <button
          type="button"
          class="mosaic-btn"
          aria-label="打开站内全文搜索"
          @click="emit('open-search')"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <span>搜索</span>
        </button>

        <button
          type="button"
          class="mosaic-btn mosaic-mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-label="展开或收起菜单"
          @click="mobileOpen = !mobileOpen"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path v-if="!mobileOpen" d="M3 6h18M3 12h18M3 18h18" />
            <path v-else d="M6 6l12 12M6 18L18 6" />
          </svg>
          <span>菜单</span>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="mosaic-mobile-drawer">
      <div v-for="group in NAV_GROUPS" :key="group.link" class="mosaic-mobile-group">
        <a :href="group.link" class="mosaic-mobile-group-title" @click="mobileOpen = false">
          {{ group.text }}
        </a>
        <div class="mosaic-mobile-sublinks">
          <a
            v-for="item in group.items"
            :key="item.link"
            :href="item.link"
            @click="mobileOpen = false"
          >
            {{ item.text }}
          </a>
        </div>
      </div>
    </div>
  </header>
</template>
