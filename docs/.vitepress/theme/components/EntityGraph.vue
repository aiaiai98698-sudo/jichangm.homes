<script setup lang="ts">
import { ref, computed } from 'vue';
import entitiesRaw from '../../../../data/entities.json';
import relationsRaw from '../../../../data/entity-relations.json';
import sourcesRaw from '../../../../data/sources.json';

const entities = entitiesRaw as any[];
const relations = relationsRaw as any[];
const sources = sourcesRaw as any[];

const searchQuery = ref('光速云');
const selectedEntityId = ref('brand-guangsuyun');
const relationFilter = ref('全部');
const zoomLevel = ref(1);
const selectedRelId = ref<string | null>(null);
const mobileViewMode = ref<'list' | 'graph'>('list');

const relationTypes = computed(() => ['全部', ...Array.from(new Set(relations.map((r) => r.relationType)))]);

const quickEntities = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  const pool = entities.filter((e) => ['Brand', 'Client', 'Protocol', 'Route', 'Core'].includes(e.type));
  if (!q) return pool.slice(0, 18);
  return pool.filter((e) => e.name.toLowerCase().includes(q) || (e.summary || '').toLowerCase().includes(q)).slice(0, 18);
});

const centerEntity = computed(() => entities.find((e) => e.entityId === selectedEntityId.value) || entities[0]);

const connectedRelations = computed(() => {
  const cid = centerEntity.value?.entityId;
  return relations.filter((r) => {
    const touches = r.fromEntityId === cid || r.toEntityId === cid;
    if (!touches) return false;
    if (relationFilter.value !== '全部' && r.relationType !== relationFilter.value) return false;
    return true;
  });
});

const graphLayout = computed(() => {
  const cx = 360;
  const cy = 220;
  const maxNodes = connectedRelations.value.slice(0, 14);
  const items = maxNodes.map((rel, i) => {
    const isOutgoing = rel.fromEntityId === centerEntity.value.entityId;
    const neighborId = isOutgoing ? rel.toEntityId : rel.fromEntityId;
    const neighbor = entities.find((e) => e.entityId === neighborId) || { entityId: neighborId, name: neighborId, type: 'Entity' };
    const angle = (Math.PI * 2 * i) / Math.max(1, maxNodes.length) - Math.PI / 2;
    const radius = i % 2 === 0 ? 156 : 185;
    return {
      rel,
      neighbor,
      isOutgoing,
      x: Math.round(cx + Math.cos(angle) * radius),
      y: Math.round(cy + Math.sin(angle) * radius)
    };
  });
  return { cx, cy, items };
});

const activeRelation = computed(() => {
  if (selectedRelId.value) {
    return connectedRelations.value.find((r) => r.relationId === selectedRelId.value) || connectedRelations.value[0] || null;
  }
  return connectedRelations.value[0] || null;
});

function getEntityName(id: string): string {
  return entities.find((e) => e.entityId === id)?.name || id;
}

function getSourceTitle(sourceId: string): string {
  return sources.find((s) => s.sourceId === sourceId)?.title || sourceId;
}

function resetGraph() {
  selectedEntityId.value = 'brand-guangsuyun';
  relationFilter.value = '全部';
  zoomLevel.value = 1;
  selectedRelId.value = null;
  searchQuery.value = '';
}
</script>

<template>
  <section class="mgraph-wrap" aria-label="M-Graph 网络实体知识关系图谱">
    <div class="mgraph-toolbar">
      <input
        v-model="searchQuery"
        type="search"
        class="mg-input"
        placeholder="搜索实体：光速云、Clash Verge Rev、VLESS、IEPL…"
        aria-label="搜索图谱实体"
      />
      <select v-model="relationFilter" class="mg-select" aria-label="按关系类型过滤">
        <option v-for="rt in relationTypes" :key="rt" :value="rt">{{ rt }}</option>
      </select>
      <div class="mg-zoom-btns">
        <button type="button" class="mosaic-btn" @click="zoomLevel = Math.min(1.4, Number((zoomLevel + 0.15).toFixed(2)))">放大</button>
        <button type="button" class="mosaic-btn" @click="zoomLevel = Math.max(0.7, Number((zoomLevel - 0.15).toFixed(2)))">缩小</button>
        <button type="button" class="mosaic-btn" @click="resetGraph">重置</button>
      </div>
    </div>

    <div class="mg-chips" role="list" aria-label="候选焦点实体">
      <button
        v-for="item in quickEntities"
        :key="item.entityId"
        type="button"
        class="mg-chip"
        :class="{ active: selectedEntityId === item.entityId }"
        @click="selectedEntityId = item.entityId; selectedRelId = null"
      >
        <span>{{ item.name }}</span>
        <small>{{ item.type }}</small>
      </button>
    </div>

    <div class="mg-mobile-switch">
      <button type="button" class="mosaic-btn" :class="{ 'mosaic-btn-primary': mobileViewMode === 'list' }" @click="mobileViewMode = 'list'">
        可展开关系列表（默认）
      </button>
      <button type="button" class="mosaic-btn" :class="{ 'mosaic-btn-primary': mobileViewMode === 'graph' }" @click="mobileViewMode = 'graph'">
        交互式 SVG 图谱视图
      </button>
    </div>

    <div class="mg-grid">
      <!-- SVG Visual Canvas -->
      <div class="mg-canvas-box" :class="{ 'hide-on-mobile': mobileViewMode !== 'graph' }">
        <div class="mg-canvas-head">
          <strong>一阶实体邻域图谱：{{ centerEntity.name }}</strong>
          <span>共 {{ connectedRelations.length }} 条有源关系（仅显示有资料记载的连接）</span>
        </div>
        <div class="mg-svg-scroll">
          <svg
            width="720"
            height="440"
            viewBox="0 0 720 440"
            role="img"
            :aria-label="`${centerEntity.name} 实体知识关系图谱`"
            class="mg-svg"
            :style="{ transform: `scale(${zoomLevel})`, transformOrigin: 'center center' }"
          >
            <rect width="720" height="440" fill="#F9FAFC" stroke="#DCE2EB" />
            <g v-for="item in graphLayout.items" :key="item.rel.relationId">
              <line
                :x1="graphLayout.cx"
                :y1="graphLayout.cy"
                :x2="item.x"
                :y2="item.y"
                :stroke="activeRelation?.relationId === item.rel.relationId ? '#D48754' : '#314D86'"
                :stroke-width="activeRelation?.relationId === item.rel.relationId ? 2.6 : 1.5"
                style="cursor: pointer;"
                @click="selectedRelId = item.rel.relationId"
              />
              <rect
                :x="(graphLayout.cx + item.x) / 2 - 42"
                :y="(graphLayout.cy + item.y) / 2 - 10"
                width="84"
                height="20"
                rx="2"
                fill="#FFFFFF"
                stroke="#D5DFEF"
                style="cursor: pointer;"
                @click="selectedRelId = item.rel.relationId"
              />
              <text
                :x="(graphLayout.cx + item.x) / 2"
                :y="(graphLayout.cy + item.y) / 2 + 4"
                text-anchor="middle"
                font-size="10"
                fill="#52617B"
                style="cursor: pointer;"
                @click="selectedRelId = item.rel.relationId"
              >
                {{ item.rel.relationType.slice(0, 7) }}
              </text>

              <g style="cursor: pointer;" tabindex="0" @click="selectedEntityId = item.neighbor.entityId; selectedRelId = null" @keydown.enter="selectedEntityId = item.neighbor.entityId">
                <rect
                  :x="item.x - 66"
                  :y="item.y - 20"
                  width="132"
                  height="40"
                  rx="3"
                  fill="#FFFFFF"
                  stroke="#314D86"
                  stroke-width="1.4"
                />
                <text :x="item.x" :y="item.y - 2" text-anchor="middle" font-size="11.5" font-weight="700" fill="#263550">
                  {{ item.neighbor.name.slice(0, 11) }}
                </text>
                <text :x="item.x" :y="item.y + 13" text-anchor="middle" font-size="9.5" fill="#52617B">
                  {{ item.neighbor.type }}
                </text>
              </g>
            </g>

            <g>
              <rect :x="graphLayout.cx - 72" :y="graphLayout.cy - 26" width="144" height="52" rx="4" fill="#263B64" />
              <text :x="graphLayout.cx" :y="graphLayout.cy - 3" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">
                {{ centerEntity.name.slice(0, 12) }}
              </text>
              <text :x="graphLayout.cx" :y="graphLayout.cy + 15" text-anchor="middle" font-size="10" fill="#D5DFEF">
                {{ centerEntity.type }}
              </text>
            </g>
          </svg>
        </div>
        <p class="mg-note">
          水合图谱说明：点击连线可查看该条关系的事实来源、适用套餐与限制；点击外围节点可跳转焦点并继续探索。
        </p>
      </div>

      <!-- Right Detail & Evidence Drawer + Mobile List -->
      <div class="mg-side">
        <div class="mosaic-panel" style="margin-bottom: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px;">
            <span class="mosaic-badge">{{ centerEntity.type }}</span>
            <a v-if="centerEntity.canonicalUrl" :href="centerEntity.canonicalUrl" style="font-size: 13px; font-weight: 600;">打开档案页面 →</a>
          </div>
          <h3 style="margin: 0 0 6px;">{{ centerEntity.name }}</h3>
          <p style="margin: 0; font-size: 13.5px; color: var(--mosaic-muted);">{{ centerEntity.summary }}</p>
        </div>

        <div v-if="activeRelation" class="mosaic-panel" style="border-left: 3px solid var(--mosaic-amber); margin-bottom: 12px;">
          <h3 style="margin: 0 0 8px; font-size: 14.5px;">选中关系证据核验（{{ activeRelation.relationId }}）</h3>
          <p style="margin: 0 0 6px; font-size: 13.5px;">
            <strong>{{ getEntityName(activeRelation.fromEntityId) }}</strong>
            → <span class="mosaic-badge">{{ activeRelation.relationType }}</span> →
            <strong>{{ getEntityName(activeRelation.toEntityId) }}</strong>
          </p>
          <p style="margin: 0 0 4px; font-size: 12.5px;"><strong>核验状态：</strong>{{ activeRelation.verificationStatus }}</p>
          <p style="margin: 0 0 4px; font-size: 12.5px;"><strong>适用条件：</strong>{{ activeRelation.conditions }}</p>
          <p style="margin: 0 0 4px; font-size: 12.5px;"><strong>资料来源：</strong>{{ getSourceTitle(activeRelation.sourceId) }}（{{ activeRelation.sourceDate }}）</p>
          <p style="margin: 0; font-size: 12.5px; color: var(--mosaic-muted);"><strong>边界限制：</strong>{{ activeRelation.limitations }}</p>
        </div>

        <div class="mosaic-panel" :class="{ 'hide-on-desktop-when-needed': false }">
          <h3 style="margin: 0 0 8px; font-size: 14.5px;">当前焦点关系清单（{{ connectedRelations.length }} 条）</h3>
          <ul class="mg-rel-list">
            <li v-for="rel in connectedRelations.slice(0, 16)" :key="rel.relationId">
              <button type="button" class="mg-rel-btn" :class="{ selected: activeRelation?.relationId === rel.relationId }" @click="selectedRelId = rel.relationId">
                <span>{{ getEntityName(rel.fromEntityId) }} → {{ rel.relationType }} → {{ getEntityName(rel.toEntityId) }}</span>
                <small>{{ rel.verificationStatus }}</small>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mgraph-wrap {
  margin: 18px 0 26px;
}
.mgraph-toolbar {
  display: grid;
  grid-template-columns: 1.4fr 1fr auto;
  gap: 10px;
  margin-bottom: 10px;
}
.mg-input,
.mg-select {
  padding: 8px 10px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  background: #FFFFFF;
  color: var(--mosaic-ink);
  font-size: 13.5px;
}
.mg-zoom-btns {
  display: flex;
  gap: 6px;
}
.mg-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.mg-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  font-size: 12.5px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  background: #FFFFFF;
  color: var(--mosaic-ink);
  cursor: pointer;
}
.mg-chip small {
  color: var(--mosaic-muted);
  font-size: 11px;
}
.mg-chip.active {
  background: var(--mosaic-primary);
  border-color: var(--mosaic-primary);
  color: #FFFFFF;
}
.mg-chip.active small {
  color: #D5DFEF;
}
.mg-mobile-switch {
  display: none;
  gap: 8px;
  margin-bottom: 12px;
}
.mg-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 14px;
  align-items: start;
}
.mg-canvas-box {
  background: #FFFFFF;
  border: 1px solid var(--mosaic-border);
  border-radius: 4px;
  padding: 12px;
}
.mg-canvas-head {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 13px;
  margin-bottom: 8px;
}
.mg-svg-scroll {
  overflow: auto;
  border: 1px solid var(--mosaic-fog);
}
.mg-svg {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 0.2s ease;
}
.mg-note {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--mosaic-muted);
}
.mg-rel-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 280px;
  overflow-y: auto;
}
.mg-rel-btn {
  width: 100%;
  text-align: left;
  padding: 7px 9px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  background: var(--mosaic-bg);
  color: var(--mosaic-ink);
  font-size: 12.5px;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
}
.mg-rel-btn.selected {
  background: var(--mosaic-fog);
  border-color: var(--mosaic-primary);
}
@media (max-width: 960px) {
  .mgraph-toolbar {
    grid-template-columns: 1fr;
  }
  .mg-grid {
    grid-template-columns: 1fr;
  }
  .mg-mobile-switch {
    display: flex;
    flex-wrap: wrap;
  }
  .hide-on-mobile {
    display: none;
  }
}
</style>
