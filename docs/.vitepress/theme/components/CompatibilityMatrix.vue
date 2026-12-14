<script setup lang="ts">
import { ref, computed } from 'vue';
import clientsRaw from '../../../../data/clients.json';

const clients = clientsRaw as any[];
const platform = ref('全部');
const kw = ref('');

const PLATFORMS = ['全部', 'Windows', 'macOS', 'Android', 'iOS/iPadOS', 'Linux', 'OpenWrt'];

const filtered = computed(() => {
  return clients.filter((c) => {
    if (platform.value !== '全部' && !c.platforms.includes(platform.value)) return false;
    if (kw.value.trim()) {
      const q = kw.value.trim().toLowerCase();
      if (!c.name.toLowerCase().includes(q) && !c.coresAndProtocols.toLowerCase().includes(q) && !c.answerFirst.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });
});
</script>

<template>
  <section class="compat-box" aria-label="客户端与内核协议关系查询">
    <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;">
      <input v-model="kw" type="search" class="c-input" placeholder="筛选客户端名称或内核（如 Mihomo、sing-box、Xray）…" aria-label="筛选客户端" />
      <div style="display: flex; flex-wrap: wrap; gap: 6px;">
        <button
          v-for="p in PLATFORMS"
          :key="p"
          type="button"
          class="c-pill"
          :class="{ active: platform === p }"
          @click="platform = p"
        >
          {{ p }}
        </button>
      </div>
    </div>

    <div class="mosaic-table-scroll">
      <table class="mosaic-table">
        <thead>
          <tr>
            <th>客户端名称</th>
            <th>覆盖平台</th>
            <th>核心与功能资料</th>
            <th>官方项目 / 商店来源</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filtered" :key="c.clientId">
            <td><strong>{{ c.name }}</strong></td>
            <td>{{ c.platforms.join(' / ') }}</td>
            <td>{{ c.coresAndProtocols }}</td>
            <td>
              <template v-for="(u, i) in c.officialUrls" :key="u">
                <span v-if="i > 0"> · </span>
                <a :href="u" target="_blank" rel="noopener noreferrer">官方入口{{ i + 1 }}</a>
              </template>
              <span v-if="!c.officialUrls.length" class="mosaic-muted">详见说明</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.c-input {
  flex: 1;
  min-width: 220px;
  padding: 7px 10px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  font-size: 13.5px;
}
.c-pill {
  padding: 5px 10px;
  font-size: 12.5px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  background: #FFFFFF;
  color: var(--mosaic-ink);
  cursor: pointer;
}
.c-pill.active {
  background: var(--mosaic-primary);
  border-color: var(--mosaic-primary);
  color: #FFFFFF;
}
</style>
