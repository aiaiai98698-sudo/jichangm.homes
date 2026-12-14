<script setup lang="ts">
import { ref, computed } from 'vue';
import evidenceRaw from '../../../../data/evidence.json';

const props = withDefaults(defineProps<{ brandSlug?: string; limit?: number }>(), {
  brandSlug: '',
  limit: 24
});

const batchFilter = ref('全部');
const kwFilter = ref('');
const activeEv = ref<any | null>(null);
const dialogRef = ref<HTMLDialogElement | null>(null);

const baseItems = computed(() =>
  (evidenceRaw as any[]).filter((e) => !props.brandSlug || e.brandSlug === props.brandSlug)
);

const items = computed(() => {
  return baseItems.value
    .filter((e) => {
      if (batchFilter.value === '2026-08-11 批次' && e.category !== 'speedtest-batch-2026-08-11') return false;
      if (batchFilter.value === '光速云 2026-08-19' && e.category !== 'guangsuyun-supplemental-2026-08-19') return false;
      if (batchFilter.value === '待补充批次复核' && e.category !== 'unlisted-user-supplied') return false;
      if (kwFilter.value.trim()) {
        const q = kwFilter.value.trim().toLowerCase();
        if (!e.brandName.toLowerCase().includes(q) && !e.protocolDisplayed.toLowerCase().includes(q) && !e.caption.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    })
    .slice(0, props.limit);
});

const BATCH_TABS = ['全部', '2026-08-11 批次', '光速云 2026-08-19', '待补充批次复核'];

function openLightbox(ev: any) {
  activeEv.value = ev;
  if (dialogRef.value && typeof dialogRef.value.showModal === 'function') {
    dialogRef.value.showModal();
  }
}

function closeLightbox() {
  if (dialogRef.value && typeof dialogRef.value.close === 'function' && dialogRef.value.open) {
    dialogRef.value.close();
  }
  activeEv.value = null;
}

function formatKb(bytes?: number): string {
  if (!bytes) return '';
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(2)} MB` : `${Math.round(bytes / 1024)} KB`;
}
</script>

<template>
  <section class="mosaic-report-panel" aria-label="原始测速与解锁证据面板">
    <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
      <div>
        <h3 style="margin: 0 0 4px;">原始测速与解锁证据档案（{{ items.length }} 份）</h3>
        <p class="mosaic-muted" style="margin: 0; font-size: 13px;">
          严格区分「实测截图支持」与品牌文字宣传。页面采用轻量 WebP 展示版加速加载，点击任意截图可打开灯箱核对无损原始文件与局限说明。
        </p>
      </div>
      <span class="mosaic-badge">水印归属：机场盟 · jichangm.homes</span>
    </div>

    <div v-if="!brandSlug" class="ev-toolbar">
      <div class="ev-tabs">
        <button
          v-for="tab in BATCH_TABS"
          :key="tab"
          type="button"
          class="ev-tab"
          :class="{ active: batchFilter === tab }"
          @click="batchFilter = tab"
        >
          {{ tab }}
        </button>
      </div>
      <input
        v-model="kwFilter"
        type="search"
        class="ev-search"
        placeholder="筛选品牌或协议（如 VLESS、光速云）…"
        aria-label="筛选实测截图"
      />
    </div>

    <div class="ev-grid">
      <figure v-for="ev in items" :key="ev.evidenceId" class="ev-card">
        <div class="ev-head">
          <strong>{{ ev.brandName }}</strong>
          <div style="display: flex; gap: 6px; align-items: center;">
            <span class="mosaic-badge" :class="ev.reviewStatus === '待补充批次复核' ? 'mosaic-badge-amber' : ''">
              {{ ev.reviewStatus }}
            </span>
            <button type="button" class="ev-zoom-btn" @click="openLightbox(ev)">放大原图</button>
          </div>
        </div>
        <button type="button" class="ev-img-btn" :aria-label="`放大查看 ${ev.brandName} 实测原图`" @click="openLightbox(ev)">
          <picture>
            <source v-if="ev.webpPath" :srcset="ev.webpPath" type="image/webp" />
            <img
              :src="ev.publicPath"
              :alt="ev.alt"
              :width="ev.width"
              :height="ev.height"
              loading="lazy"
              class="ev-img"
            />
          </picture>
        </button>
        <figcaption class="ev-cap">
          <div style="color: #FFFFFF; margin-bottom: 4px;">{{ ev.caption }}</div>
          <div class="mosaic-muted" style="font-size: 12px;">
            协议显示：{{ ev.protocolDisplayed }} ｜ 工具环境：{{ ev.toolFamily }}
            <span v-if="ev.webpBytes"> ｜ 展示版 {{ formatKb(ev.webpBytes) }}（无损原图 {{ formatKb(ev.origBytes) }}）</span>
          </div>
        </figcaption>
      </figure>
    </div>

    <dialog ref="dialogRef" class="ev-dialog" aria-label="实测证据原图核验灯箱" @click.self="closeLightbox" @cancel.prevent="closeLightbox">
      <div v-if="activeEv" class="ev-dialog-inner">
        <div class="ev-dialog-head">
          <div>
            <strong style="font-size: 16px;">{{ activeEv.brandName }} — 无损原始证据核验</strong>
            <div style="font-size: 12.5px; color: #B4C2D9;">
              {{ activeEv.displayDateTime }} ｜ {{ activeEv.protocolDisplayed }} ｜ {{ activeEv.width }}×{{ activeEv.height }}px
            </div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center;">
            <a :href="activeEv.publicPath" target="_blank" rel="noopener noreferrer" class="mosaic-btn">新窗口打开原图</a>
            <button type="button" class="mosaic-btn mosaic-btn-amber" @click="closeLightbox">关闭</button>
          </div>
        </div>
        <div class="ev-dialog-body">
          <img
            :src="activeEv.publicPath"
            :alt="activeEv.alt"
            :width="activeEv.width"
            :height="activeEv.height"
            class="ev-dialog-img"
          />
          <div class="ev-dialog-meta">
            <p style="margin: 0 0 6px;"><strong>环境与工具：</strong>{{ activeEv.toolFamily }}</p>
            <p style="margin: 0 0 6px;"><strong>测试口径说明：</strong>{{ activeEv.caption }}</p>
            <ul style="margin: 0; padding-left: 18px; font-size: 12.5px; color: #D5DFEF;">
              <li v-for="lim in activeEv.limitations" :key="lim">{{ lim }}</li>
            </ul>
          </div>
        </div>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.ev-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}
.ev-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ev-tab {
  padding: 5px 10px;
  font-size: 12.5px;
  border: 1px solid #2A3A58;
  border-radius: 2px;
  background: #182235;
  color: #D5DFEF;
  cursor: pointer;
}
.ev-tab.active {
  background: var(--mosaic-amber);
  border-color: var(--mosaic-amber);
  color: #FFFFFF;
  font-weight: 700;
}
.ev-search {
  padding: 6px 10px;
  min-width: 220px;
  background: #182235;
  border: 1px solid #2A3A58;
  border-radius: 2px;
  color: #FFFFFF;
  font-size: 13px;
}
.ev-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
@media (max-width: 780px) {
  .ev-grid {
    grid-template-columns: 1fr;
  }
}
.ev-card {
  margin: 0;
  background: #182235;
  border: 1px solid #2A3A58;
  border-radius: 3px;
  padding: 12px;
}
.ev-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.ev-zoom-btn {
  padding: 2px 8px;
  font-size: 12px;
  border: 1px solid #3C537C;
  background: #263B64;
  color: #FFFFFF;
  border-radius: 2px;
  cursor: pointer;
}
.ev-img-btn {
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: transparent;
  cursor: zoom-in;
}
.ev-img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 2px;
  background: #0B111E;
}
.ev-cap {
  margin-top: 8px;
  font-size: 12.5px;
  line-height: 1.55;
}
.ev-dialog {
  width: min(94vw, 980px);
  max-height: 90vh;
  padding: 0;
  border: 1px solid #3C537C;
  border-radius: 4px;
  background: #101827;
  color: #F9FAFC;
}
.ev-dialog::backdrop {
  background: rgba(10, 16, 28, 0.82);
}
.ev-dialog-inner {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ev-dialog-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  border-bottom: 1px solid #24324B;
  padding-bottom: 10px;
}
.ev-dialog-body {
  overflow-y: auto;
  max-height: calc(90vh - 96px);
}
.ev-dialog-img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 2px;
  margin-bottom: 12px;
}
.ev-dialog-meta {
  background: #182235;
  border: 1px solid #2A3A58;
  border-radius: 3px;
  padding: 12px;
  font-size: 13px;
}
</style>
