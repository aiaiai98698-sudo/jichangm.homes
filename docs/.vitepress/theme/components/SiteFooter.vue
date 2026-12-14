<script setup lang="ts">
import { NAV_GROUPS, FOOTER_TRUST_LINKS, FOOTER_BOTTOM_SEVEN } from '../nav';
</script>

<template>
  <footer class="mosaic-footer" data-pagefind-ignore>
    <div class="mosaic-container">
      <div class="mosaic-footer-cols">
        <div>
          <div style="margin-bottom: 12px;">
            <img src="/brand/logo-dark.svg" alt="机场盟深色标志" width="192" height="36" />
          </div>
          <p style="margin: 0 0 8px; font-weight: 600; color: #FFFFFF;">
            汇聚网络知识，连接更多选择。
          </p>
          <p style="margin: 0 0 10px; font-size: 13.5px; color: #B4C2D9; line-height: 1.6;">
            机场盟（jichangm.homes）定位为中文机场推荐与多品牌网络服务研究门户。「盟」代表产品、套餐、客户端与技术实体的结构化连接，不代表本站与收录品牌存在真实商业联盟、官方合作、认证或授权关系。
          </p>
          <p style="margin: 0; font-size: 13px; color: #D5DFEF;">
            Telegram 联系：<a href="https://t.me/XXFF555333" target="_blank" rel="noopener noreferrer">@XXFF555333</a>
          </p>
        </div>

        <div>
          <h2 style="font-size: 14.5px; color: #FFFFFF; margin: 0 0 12px; border: none; padding: 0;">核心研究导航</h2>
          <ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 12px; font-size: 13.5px;">
            <li v-for="group in NAV_GROUPS" :key="group.link">
              <a :href="group.link">{{ group.text }}</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 style="font-size: 14.5px; color: #FFFFFF; margin: 0 0 12px; border: none; padding: 0;">知识方法与合规治理</h2>
          <ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 12px; font-size: 13.5px;">
            <li v-for="item in FOOTER_TRUST_LINKS" :key="item.link">
              <a :href="item.link">{{ item.text }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="mosaic-footer-bottom">
        <div>
          © 2026 机场盟（jichangm.homes）｜ 仅提供结构化网络信息与消费口径研究，不承诺任何第三方服务质量或可用性。
        </div>
        <div class="mosaic-footer-links-inline">
          <a v-for="item in FOOTER_BOTTOM_SEVEN" :key="item.link" :href="item.link">
            {{ item.text }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
