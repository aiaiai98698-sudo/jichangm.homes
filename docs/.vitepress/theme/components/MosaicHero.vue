<script setup lang="ts">
import { onMounted, ref } from 'vue';

const activeNode = ref('guangsuyun');

const nodes = [
  { id: 'guangsuyun', label: '品牌研究（34家）', x: 105, y: 72, tag: 'M-Alliance', href: '/brands/' },
  { id: 'matrix', label: '套餐权益矩阵', x: 355, y: 72, tag: 'M-Matrix', href: '/matrix/' },
  { id: 'clients', label: '客户端（28份）', x: 105, y: 218, tag: 'M-Connect', href: '/clients/' },
  { id: 'evidence', label: '实测与来源证据', x: 355, y: 218, tag: 'M-Evidence', href: '/evidence/' }
];

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
});
</script>

<template>
  <section class="hero-section">
    <div class="hero-grid">
      <div class="hero-copy">
        <div class="hero-eyebrow">
          <span class="mosaic-badge">中文网络服务研究门户</span>
          <span class="mosaic-badge mosaic-badge-amber">汇聚知识 · 非商业联盟担保</span>
        </div>
        <h1>机场推荐与品牌对比：机场排行榜、套餐价格及网络服务研究</h1>
        <p class="hero-slogan">汇聚网络知识，连接更多选择。</p>
        <p class="hero-sub">
          汇集 34 家机场品牌资料、231 条原始套餐记录、28 份客户端与 24 份实测截图证据，从跨品牌权益矩阵、实体知识图谱与透明组合预算中核查不同服务的真实选择条件。
        </p>
        <div class="hero-cta-row">
          <a href="/brands/guangsuyun/" class="mosaic-btn mosaic-btn-primary">查看光速云旗舰评测</a>
          <a href="/matrix/" class="mosaic-btn">进入跨品牌权益矩阵</a>
          <a href="/graph/" class="mosaic-btn">探索知识关系图谱</a>
        </div>
      </div>

      <div class="hero-visual">
        <div class="visual-head">
          <span>网络知识矩阵概念图（结构示意 · 非实时节点监控）</span>
          <a href="/graph/">打开真实交互图谱 →</a>
        </div>
        <svg
          width="460"
          height="290"
          viewBox="0 0 460 290"
          fill="none"
          role="img"
          aria-label="机场盟网络知识矩阵结构概念图"
          class="matrix-svg"
        >
          <rect x="1" y="1" width="458" height="288" rx="4" fill="#FFFFFF" stroke="#DCE2EB" />
          <path d="M0 72H460M0 145H460M0 218H460M115 0V290M230 0V290M345 0V290" stroke="#EDF1F8" stroke-width="1" />

          <!-- Connecting lines -->
          <path d="M105 72L230 145L355 72M105 218L230 145L355 218" stroke="#314D86" stroke-width="1.5" stroke-dasharray="4 3" class="pulse-line" />
          <path d="M105 72L355 72M105 218L355 218M105 72L105 218M355 72L355 218" stroke="#D5DFEF" stroke-width="1.2" />

          <!-- Center Alliance Node -->
          <g>
            <rect x="176" y="119" width="108" height="52" rx="4" fill="#263B64" />
            <text x="230" y="142" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">M-Graph 中枢</text>
            <text x="230" y="160" text-anchor="middle" fill="#D5DFEF" font-size="10.5">276 实体 · 216 关系</text>
          </g>

          <!-- 4 Quadrant Modules -->
          <g v-for="n in nodes" :key="n.id" style="cursor: pointer;" @mouseenter="activeNode = n.id">
            <rect
              :x="n.x - 82"
              :y="n.y - 30"
              width="164"
              height="60"
              rx="3"
              :fill="activeNode === n.id ? '#EDF1F8' : '#FFFFFF'"
              :stroke="activeNode === n.id ? '#314D86' : '#DCE2EB'"
              stroke-width="1.5"
            />
            <rect :x="n.x - 74" :y="n.y - 22" width="8" height="8" rx="1" :fill="n.id === 'evidence' ? '#D48754' : '#314D86'" />
            <text :x="n.x - 60" :y="n.y - 14" fill="#52617B" font-size="10" font-weight="600">{{ n.tag }}</text>
            <text :x="n.x - 74" :y="n.y + 10" fill="#263550" font-size="13" font-weight="700">{{ n.label }}</text>
          </g>
        </svg>
        <div class="visual-foot">
          <span>图内连线代表文档资料与实体关系索引，不代表品牌间存在合作或共享物理线路。</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  background: #FFFFFF;
  border: 1px solid var(--mosaic-border);
  border-radius: 4px;
  padding: 28px;
  margin-bottom: 24px;
}
.hero-grid {
  display: grid;
  grid-template-columns: 1.18fr 0.82fr;
  gap: 28px;
  align-items: center;
}
.hero-eyebrow {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.hero-copy h1 {
  margin: 0 0 10px;
  font-size: clamp(1.5rem, 2.7vw, 2.2rem);
  line-height: 1.28;
  color: var(--mosaic-ink);
}
.hero-slogan {
  margin: 0 0 8px;
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--mosaic-primary);
}
.hero-sub {
  margin: 0 0 18px;
  font-size: 14.5px;
  color: var(--mosaic-muted);
}
.hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.hero-visual {
  background: var(--mosaic-bg);
  border: 1px solid var(--mosaic-border);
  border-radius: 4px;
  padding: 12px;
}
.visual-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--mosaic-muted);
  margin-bottom: 8px;
}
.matrix-svg {
  width: 100%;
  height: auto;
  display: block;
}
.pulse-line {
  animation: dashFlow 18s linear infinite;
}
@keyframes dashFlow {
  to {
    stroke-dashoffset: -140;
  }
}
.visual-foot {
  margin-top: 8px;
  font-size: 11.5px;
  color: var(--mosaic-muted);
}
@media (max-width: 920px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }
}
@media (max-width: 480px) {
  .hero-section {
    padding: 18px 14px;
  }
}
</style>
