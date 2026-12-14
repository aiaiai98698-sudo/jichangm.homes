<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import plansRaw from '../../../../data/ui-plans-lite.json';

interface SelectedItem {
  id: string;
  brandName: string;
  planName: string;
  billingCycle: '月付' | '年付' | '一次性付费';
  price: number;
  currency: 'CNY' | 'USD';
  trafficGb: number;
  multiplier: number;
}

const candidatePlans = (plansRaw as any[])
  .filter((p) => p.price !== null && p.trafficAmountGb !== null && !p.saleStatus.includes('历史档案'))
  .slice(0, 45);

const items = ref<SelectedItem[]>([
  {
    id: 'preset-gsy-99',
    brandName: '光速云',
    planName: '轻量版',
    billingCycle: '年付',
    price: 99,
    currency: 'CNY',
    trafficGb: 69,
    multiplier: 1
  }
]);

const pickPlanId = ref(candidatePlans[0]?.planId || '');
const customBrand = ref('');
const customName = ref('');
const customCycle = ref<'月付' | '年付' | '一次性付费'>('月付');
const customPrice = ref(25);
const customCurrency = ref<'CNY' | 'USD'>('CNY');
const customGb = ref(168);
const customMult = ref(1);

const STORAGE_KEY = 'jichangm_portfolio_local_v1';

onMounted(() => {
  if (typeof localStorage === 'undefined') return;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length) items.value = parsed;
    }
  } catch {
    // ignore invalid localStorage
  }
});

watch(
  items,
  (val) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
    }
  },
  { deep: true }
);

function addCatalogPlan() {
  const p = candidatePlans.find((x) => x.planId === pickPlanId.value);
  if (!p) return;
  const cycle: '月付' | '年付' | '一次性付费' =
    p.billingCategory === 'annual' ? '年付' : p.isOneTime ? '一次性付费' : '月付';
  items.value.push({
    id: `${p.planId}-${Date.now()}`,
    brandName: p.brandName,
    planName: p.planName,
    billingCycle: cycle,
    price: Number(p.price),
    currency: 'CNY',
    trafficGb: Number(p.trafficAmountGb),
    multiplier: 1
  });
}

function addCustomPlan() {
  if (!customName.value.trim()) return;
  items.value.push({
    id: `custom-${Date.now()}`,
    brandName: customBrand.value.trim() || '自定义方案',
    planName: customName.value.trim(),
    billingCycle: customCycle.value,
    price: Math.max(0, Number(customPrice.value) || 0),
    currency: customCurrency.value,
    trafficGb: Math.max(1, Number(customGb.value) || 1),
    multiplier: Math.max(0.1, Number(customMult.value) || 1)
  });
  customName.value = '';
}

function removeItem(id: string) {
  items.value = items.value.filter((x) => x.id !== id);
}

const statsByCurrency = computed(() => {
  const currencies: ('CNY' | 'USD')[] = ['CNY', 'USD'];
  return currencies
    .map((cur) => {
      const sub = items.value.filter((x) => x.currency === cur);
      if (!sub.length) return null;
      const initialPay = sub.reduce((acc, x) => acc + x.price, 0);
      const monthlyRecurring = sub.filter((x) => x.billingCycle === '月付').reduce((acc, x) => acc + x.price, 0);
      const annualPlanPay = sub.filter((x) => x.billingCycle === '年付').reduce((acc, x) => acc + x.price, 0);
      const oneTimePay = sub.filter((x) => x.billingCycle === '一次性付费').reduce((acc, x) => acc + x.price, 0);
      // 透明公式：年付金额 + 月付×12 + 一次性实付（绝不重复计入首月预付款与折算月价）
      const annualProjectedTotal = monthlyRecurring * 12 + annualPlanPay + oneTimePay;
      const annualMonthlyEq = Number((annualPlanPay / 12).toFixed(2));
      return {
        currency: cur,
        initialPay: Number(initialPay.toFixed(2)),
        monthlyRecurring: Number(monthlyRecurring.toFixed(2)),
        annualPlanPay: Number(annualPlanPay.toFixed(2)),
        annualMonthlyEq,
        oneTimePay: Number(oneTimePay.toFixed(2)),
        annualProjectedTotal: Number(annualProjectedTotal.toFixed(2))
      };
    })
    .filter(Boolean) as any[];
});
</script>

<template>
  <section class="portfolio-box" aria-label="网络方案组合与透明预算计算器">
    <div class="pf-add-grid">
      <div class="mosaic-panel">
        <h3 style="margin: 0 0 10px;">从资料库添加真实套餐</h3>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <select v-model="pickPlanId" class="pf-input" style="flex: 1; min-width: 200px;" aria-label="选择资料库套餐">
            <option v-for="p in candidatePlans" :key="p.planId" :value="p.planId">
              {{ p.brandName }} · {{ p.planName }}（¥{{ p.price }} / {{ p.billingCycle }} / {{ p.trafficAmountGb }}GB）
            </option>
          </select>
          <button type="button" class="mosaic-btn mosaic-btn-primary" @click="addCatalogPlan">加入核算列表</button>
        </div>
      </div>

      <div class="mosaic-panel">
        <h3 style="margin: 0 0 10px;">添加自定义套餐或已有订阅</h3>
        <div class="pf-custom-form">
          <input v-model="customBrand" class="pf-input" placeholder="品牌（选填）" />
          <input v-model="customName" class="pf-input" placeholder="套餐名称（必填）" />
          <select v-model="customCycle" class="pf-input">
            <option value="月付">月付</option>
            <option value="年付">年付</option>
            <option value="一次性付费">一次性付费</option>
          </select>
          <select v-model="customCurrency" class="pf-input">
            <option value="CNY">CNY (¥)</option>
            <option value="USD">USD ($)</option>
          </select>
          <input v-model.number="customPrice" type="number" min="0" step="0.1" class="pf-input" placeholder="实付金额" />
          <input v-model.number="customGb" type="number" min="1" class="pf-input" placeholder="标称流量 GB" />
          <input v-model.number="customMult" type="number" min="0.1" step="0.1" class="pf-input" placeholder="默认倍率" />
          <button type="button" class="mosaic-btn" @click="addCustomPlan">添加自定义项</button>
        </div>
      </div>
    </div>

    <!-- Selected Plans Table (Independent Traffic Pools) -->
    <div class="mosaic-table-scroll">
      <table class="mosaic-table">
        <thead>
          <tr>
            <th>品牌与套餐</th>
            <th>付款周期</th>
            <th>实际付款</th>
            <th>独立流量池（不跨品牌合并）</th>
            <th>一次性/名义单价参考</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td><strong>{{ item.brandName }}</strong> · {{ item.planName }}</td>
            <td>{{ item.billingCycle }}</td>
            <td>{{ item.currency }} {{ item.price }}</td>
            <td>
              {{ item.trafficGb }}GB
              <span class="mosaic-muted">
                （{{ item.billingCycle === '一次性付费' ? '一次性总流量池' : '周期额度，非跨品牌共用' }} · 假定倍率 {{ item.multiplier }}×）
              </span>
            </td>
            <td>
              <span v-if="item.billingCycle === '一次性付费'">
                {{ item.currency }} {{ (item.price / item.trafficGb).toFixed(3) }}/GB（总流量口径）
              </span>
              <span v-else-if="item.billingCycle === '年付'">
                折合 {{ item.currency }} {{ (item.price / 12).toFixed(2) }}/月（实际一次性付清）
              </span>
              <span v-else>
                {{ item.currency }} {{ (item.price / item.trafficGb).toFixed(3) }}/GB（单月名义额度）
              </span>
            </td>
            <td>
              <button type="button" class="mosaic-btn" @click="removeItem(item.id)">移除</button>
            </td>
          </tr>
          <tr v-if="!items.length">
            <td colspan="6" style="text-align: center; color: var(--mosaic-muted);">尚未加入任何套餐，请从上方添加后查看透明汇总。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Currency-Separated Totals -->
    <div v-for="st in statsByCurrency" :key="st.currency" class="pf-summary">
      <div class="pf-stat">
        <span>当前初始实际付款（{{ st.currency }}）</span>
        <strong>{{ st.currency }} {{ st.initialPay }}</strong>
      </div>
      <div class="pf-stat">
        <span>月付周期持续支出（月付项）</span>
        <strong>{{ st.currency }} {{ st.monthlyRecurring }}/月</strong>
      </div>
      <div class="pf-stat">
        <span>年付折合月均（仅展示，不重复计费）</span>
        <strong>{{ st.currency }} {{ st.annualMonthlyEq }}/月</strong>
      </div>
      <div class="pf-stat">
        <span>年度预计总支出（假设价格不变连续 12 个月）</span>
        <strong>{{ st.currency }} {{ st.annualProjectedTotal }}/年</strong>
      </div>
    </div>

    <p style="font-size: 12.5px; color: var(--mosaic-muted); margin-top: 10px;">
      治理声明：组合状态仅保存在您的浏览器 <code>localStorage</code>，绝不上传服务器或要求提供订阅链接。不同品牌流量池相互独立，严禁将其简单相加视为同一账户可用总流量，亦不代表多个品牌必然具备独立物理线路冗余。
    </p>
  </section>
</template>

<style scoped>
.pf-add-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 14px;
  margin-bottom: 16px;
}
@media (max-width: 860px) {
  .pf-add-grid {
    grid-template-columns: 1fr;
  }
}
.pf-custom-form {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}
@media (max-width: 600px) {
  .pf-custom-form {
    grid-template-columns: 1fr 1fr;
  }
}
.pf-input {
  padding: 7px 9px;
  border: 1px solid var(--mosaic-border);
  border-radius: 2px;
  font-size: 13px;
  background: #FFFFFF;
  color: var(--mosaic-ink);
  min-width: 0;
}
.pf-summary {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 14px;
}
@media (max-width: 820px) {
  .pf-summary {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 480px) {
  .pf-summary {
    grid-template-columns: 1fr;
  }
}
.pf-stat {
  background: var(--mosaic-fog);
  border: 1px solid var(--mosaic-slate);
  border-radius: 3px;
  padding: 12px 14px;
}
.pf-stat span {
  display: block;
  font-size: 12px;
  color: var(--mosaic-muted);
  margin-bottom: 4px;
}
.pf-stat strong {
  font-size: 1.25rem;
  color: var(--mosaic-flagship);
  font-variant-numeric: tabular-nums;
}
</style>
