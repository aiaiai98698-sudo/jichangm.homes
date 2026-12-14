<script setup lang="ts">
import { ref } from 'vue';
import plans from '../../../../data/ui-plans-lite.json';

const copied = ref(false);
const flagshipPlans = (plans as any[])
  .filter((p) => p.brandSlug === 'guangsuyun' && p.homepageFixedSlot !== null)
  .sort((a, b) => a.homepageFixedSlot - b.homepageFixedSlot);

function copyCoupon() {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText('AMM').catch(() => {});
  }
  copied.value = true;
  setTimeout(() => (copied.value = false), 2200);
}
</script>

<template>
  <section class="flagship-box" aria-labelledby="flagship-title">
    <div class="flagship-head">
      <div>
        <div class="flagship-tags">
          <span class="f-pill f-pill-amber">第一主推商业精选</span>
          <span class="f-pill">2020 年运营资料记载</span>
          <span class="f-pill">IEPL / 部分套餐 IPLC / VLESS</span>
        </div>
        <h2 id="flagship-title">光速云旗舰商业推荐与四档固定代表套餐</h2>
        <p class="flagship-desc">
          兼顾自研客户端与 Clash / Shadowrocket 第三方订阅。首页按「月付 → 年付 → 一次性」固定顺序展示 4 档代表方案；全部 7 档完整套餐（含流光版、无界版及 680 元定制套餐）与 6 份 2026-08 实测/解锁截图请在旗舰深度评测查看。
        </p>
      </div>
      <div class="flagship-actions">
        <div class="coupon-box">
          <span>新人优惠码：<strong>AMM</strong></span>
          <button type="button" class="copy-btn" @click="copyCoupon">
            {{ copied ? '已复制' : '复制优惠码' }}
          </button>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;">
          <a
            href="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="mosaic-btn mosaic-btn-amber"
          >
            前往光速云注册入口
          </a>
          <a href="/brands/guangsuyun/" class="mosaic-btn" style="background: rgba(255,255,255,0.12); color: #FFFFFF; border-color: rgba(255,255,255,0.28);">
            阅读完整 7 档深评
          </a>
        </div>
      </div>
    </div>

    <div class="flagship-plans">
      <article v-for="p in flagshipPlans" :key="p.planId" class="f-plan-card">
        <div class="f-plan-top">
          <span class="f-cycle">{{ p.billingCycle }}</span>
          <span class="f-status">{{ p.verificationStatus }}</span>
        </div>
        <h3>{{ p.planName }}</h3>
        <div class="f-price">
          <strong>¥{{ p.price }}</strong>
          <span>/ {{ p.billingCategory === 'annual' ? '年' : p.isOneTime ? '次' : '月' }}</span>
        </div>
        <p class="f-traffic">
          流量额度：<strong>{{ p.trafficAmountGb }}GB</strong>（{{ p.trafficCycle }}）
        </p>
        <p v-if="p.billingCategory === 'annual'" class="f-note">
          折合 ¥8.25/月（实际一次性年付 ¥99，原文注明不打折）
        </p>
        <p v-else-if="p.isOneTime" class="f-note">
          247GB 为一次性总量（原文：不过期），非每月重置；原文注明不打折
        </p>
        <p v-else class="f-note">
          {{ p.routeInfo }} · {{ p.deviceLimit }}
        </p>
      </article>
    </div>

    <p class="flagship-disclosure">
      商业关系披露：上方「前往光速云注册入口」含推广链接，通过链接注册可能为本站带来佣金。商业主推顺序固定且独立于客观测试结论，不承诺长期速度或无限流量。
    </p>
  </section>
</template>

<style scoped>
.flagship-box {
  background: var(--mosaic-flagship);
  color: #FFFFFF;
  border-radius: 4px;
  padding: 26px;
  margin-bottom: 26px;
}
.flagship-head {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.flagship-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.f-pill {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.12);
  color: #D5DFEF;
}
.f-pill-amber {
  background: var(--mosaic-amber);
  color: #FFFFFF;
  font-weight: 700;
}
.flagship-head h2 {
  margin: 0 0 8px;
  font-size: 1.45rem;
  color: #FFFFFF;
  border: none;
  padding: 0;
}
.flagship-desc {
  margin: 0;
  max-width: 680px;
  font-size: 14px;
  color: #D5DFEF;
}
.coupon-box {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: rgba(16, 24, 39, 0.45);
  border: 1px solid rgba(213, 223, 239, 0.25);
  padding: 6px 10px;
  border-radius: 2px;
  font-size: 13.5px;
}
.copy-btn {
  background: #FFFFFF;
  color: var(--mosaic-ink);
  border: none;
  border-radius: 2px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.flagship-plans {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}
@media (max-width: 960px) {
  .flagship-plans {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 540px) {
  .flagship-plans {
    grid-template-columns: 1fr;
  }
  .flagship-box {
    padding: 18px 14px;
  }
}
.f-plan-card {
  background: #FFFFFF;
  color: var(--mosaic-ink);
  border-radius: 3px;
  padding: 16px;
  border-top: 3px solid var(--mosaic-amber);
}
.f-plan-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
}
.f-cycle {
  font-size: 12px;
  font-weight: 700;
  color: var(--mosaic-primary);
  background: var(--mosaic-fog);
  padding: 2px 7px;
  border-radius: 2px;
}
.f-status {
  font-size: 11.5px;
  color: var(--mosaic-muted);
}
.f-plan-card h3 {
  margin: 0 0 6px;
  font-size: 15.5px;
  color: var(--mosaic-ink);
}
.f-price {
  margin-bottom: 6px;
  font-variant-numeric: tabular-nums;
}
.f-price strong {
  font-size: 1.55rem;
  color: var(--mosaic-flagship);
}
.f-traffic {
  margin: 0 0 6px;
  font-size: 13.5px;
}
.f-note {
  margin: 0;
  font-size: 12px;
  color: var(--mosaic-muted);
  line-height: 1.5;
}
.flagship-disclosure {
  margin: 14px 0 0;
  font-size: 12.5px;
  color: #D5DFEF;
}
</style>
