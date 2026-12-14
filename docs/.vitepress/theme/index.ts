import { defineAsyncComponent } from 'vue';
import type { Theme } from 'vitepress';
import './styles/tokens.css';
import './styles/mosaic.css';
import MosaicLayout from './layouts/MosaicLayout.vue';
import MosaicHero from './components/MosaicHero.vue';
import FeaturedBrand from './components/FeaturedBrand.vue';

const theme: Theme = {
  Layout: MosaicLayout,
  enhanceApp({ app }) {
    app.component('MosaicHero', MosaicHero);
    app.component('FeaturedBrand', FeaturedBrand);
    app.component('BrandDirectory', defineAsyncComponent(() => import('./components/BrandDirectory.vue')));
    app.component('EntityGraph', defineAsyncComponent(() => import('./components/EntityGraph.vue')));
    app.component('EntitlementMatrix', defineAsyncComponent(() => import('./components/EntitlementMatrix.vue')));
    app.component('PortfolioBuilder', defineAsyncComponent(() => import('./components/PortfolioBuilder.vue')));
    app.component('ShortDramaCost', defineAsyncComponent(() => import('./components/ShortDramaCost.vue')));
    app.component('CompatibilityMatrix', defineAsyncComponent(() => import('./components/CompatibilityMatrix.vue')));
    app.component('BrandCompare', defineAsyncComponent(() => import('./components/BrandCompare.vue')));
    app.component('EvidencePanel', defineAsyncComponent(() => import('./components/EvidencePanel.vue')));
    app.component('SvgCharts', defineAsyncComponent(() => import('./components/SvgCharts.vue')));
    app.component('PageSearchBox', defineAsyncComponent(() => import('./components/PageSearchBox.vue')));
  }
};

export default theme;
