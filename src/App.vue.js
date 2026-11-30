import { computed, onBeforeUnmount, onMounted } from 'vue';
import { useGameStore } from './stores/useGameStore';
const game = useGameStore();
const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
const compactMoney = (value) => `Rp ${(value / 1_000_000_000).toFixed(2).replace('.', ',')} M`;
const compactNumber = (value) => new Intl.NumberFormat('id-ID').format(value);
const trafficLine = computed(() => game.trafficHistory.map((value, index) => `${(index / (game.trafficHistory.length - 1)) * 100},${100 - value / 1.5}`).join(' '));
const satisfactionLine = computed(() => game.satisfactionHistory.map((value, index) => `${(index / (game.satisfactionHistory.length - 1)) * 100},${100 - value}`).join(' '));
const activeServiceCount = computed(() => game.services.filter((service) => service.status === 'online').length);
function keyHandler(event) {
    if (event.code === 'Space' && event.target.tagName !== 'BUTTON') {
        event.preventDefault();
        game.setSpeed(game.speed === 0 ? 1 : 0);
    }
}
onMounted(() => window.addEventListener('keydown', keyHandler));
onBeforeUnmount(() => {
    window.removeEventListener('keydown', keyHandler);
    game.setSpeed(0);
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
void __VLS_ctx, __VLS_components, __VLS_intrinsics, __VLS_directives;
const __VLS_template = () => {
    __VLS_withDotValue(game, {});
    __VLS_withDotValue(rupiah, {});
    __VLS_asFunctionalElement1(__VLS_intrinsics.main, __VLS_intrinsics.main)({
        ...{ class: "app-shell" },
    });
    /** @type {__VLS_StyleScopedClasses['app-shell']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.aside, __VLS_intrinsics.aside)({
        ...{ class: "sidebar" },
    });
    /** @type {__VLS_StyleScopedClasses['sidebar']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        ...{ class: "brand" },
        href: "#overview",
        'aria-label': "GovTech Tycoon beranda",
    });
    /** @type {__VLS_StyleScopedClasses['brand']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "brand-mark" },
    });
    /** @type {__VLS_StyleScopedClasses['brand-mark']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
        viewBox: "0 0 32 32",
        'aria-hidden': "true",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
        d: "M16 3 27 9.5v13L16 29 5 22.5v-13L16 3Z",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
        d: "M16 9v14M9.8 12.5l12.4 7M22.2 12.5l-12.4 7",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "brand-text" },
    });
    /** @type {__VLS_StyleScopedClasses['brand-text']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "workspace-label" },
    });
    /** @type {__VLS_StyleScopedClasses['workspace-label']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.nav, __VLS_intrinsics.nav)({
        ...{ class: "main-nav" },
        'aria-label': "Navigasi utama",
    });
    /** @type {__VLS_StyleScopedClasses['main-nav']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        ...{ class: "nav-link active" },
        href: "#overview",
    });
    /** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
    /** @type {__VLS_StyleScopedClasses['active']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "nav-icon" },
    });
    /** @type {__VLS_StyleScopedClasses['nav-icon']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "nav-current" },
    });
    /** @type {__VLS_StyleScopedClasses['nav-current']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        ...{ class: "nav-link" },
        href: "#topology",
    });
    /** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "nav-icon" },
    });
    /** @type {__VLS_StyleScopedClasses['nav-icon']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        ...{ class: "nav-link" },
        href: "#services",
    });
    /** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "nav-icon" },
    });
    /** @type {__VLS_StyleScopedClasses['nav-icon']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        ...{ class: "nav-link" },
        href: "#incidents",
    });
    /** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "nav-icon" },
    });
    /** @type {__VLS_StyleScopedClasses['nav-icon']} */ ;
    if (game.value.incidents.length) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "nav-badge" },
        });
        /** @type {__VLS_StyleScopedClasses['nav-badge']} */ ;
        (game.value.incidents.length);
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        ...{ class: "nav-link" },
        href: "#reports",
    });
    /** @type {__VLS_StyleScopedClasses['nav-link']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "nav-icon" },
    });
    /** @type {__VLS_StyleScopedClasses['nav-icon']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "sidebar-bottom" },
    });
    /** @type {__VLS_StyleScopedClasses['sidebar-bottom']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "season-card" },
    });
    /** @type {__VLS_StyleScopedClasses['season-card']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "season-head" },
    });
    /** @type {__VLS_StyleScopedClasses['season-head']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "season-dot" },
    });
    /** @type {__VLS_StyleScopedClasses['season-dot']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "season-progress" },
    });
    /** @type {__VLS_StyleScopedClasses['season-progress']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ style: ({ width: `${(game.value.day % 90) / 90 * 100}%` }) },
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "season-meta" },
    });
    /** @type {__VLS_StyleScopedClasses['season-meta']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (game.value.day);
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (Math.round((game.value.day % 90) / 90 * 100));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "user-profile" },
    });
    /** @type {__VLS_StyleScopedClasses['user-profile']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "avatar" },
    });
    /** @type {__VLS_StyleScopedClasses['avatar']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "profile-menu" },
    });
    /** @type {__VLS_StyleScopedClasses['profile-menu']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "main-column" },
        id: "overview",
    });
    /** @type {__VLS_StyleScopedClasses['main-column']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
        ...{ class: "topbar" },
    });
    /** @type {__VLS_StyleScopedClasses['topbar']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "breadcrumb" },
    });
    /** @type {__VLS_StyleScopedClasses['breadcrumb']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "topbar-right" },
    });
    /** @type {__VLS_StyleScopedClasses['topbar-right']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "environment" },
    });
    /** @type {__VLS_StyleScopedClasses['environment']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "top-divider" },
    });
    /** @type {__VLS_StyleScopedClasses['top-divider']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "date-display" },
    });
    /** @type {__VLS_StyleScopedClasses['date-display']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "calendar-icon" },
    });
    /** @type {__VLS_StyleScopedClasses['calendar-icon']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "date-chevron" },
    });
    /** @type {__VLS_StyleScopedClasses['date-chevron']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ class: "icon-button" },
        'aria-label': "Notifikasi",
    });
    /** @type {__VLS_StyleScopedClasses['icon-button']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "content" },
    });
    /** @type {__VLS_StyleScopedClasses['content']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "welcome-row" },
    });
    /** @type {__VLS_StyleScopedClasses['welcome-row']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "eyebrow" },
    });
    /** @type {__VLS_StyleScopedClasses['eyebrow']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "eyebrow-line" },
    });
    /** @type {__VLS_StyleScopedClasses['eyebrow-line']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "eyebrow-sep" },
    });
    /** @type {__VLS_StyleScopedClasses['eyebrow-sep']} */ ;
    (String(Math.floor((game.value.day - 1) / 90) + 1).padStart(2, '0'));
    __VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "welcome-actions" },
    });
    /** @type {__VLS_StyleScopedClasses['welcome-actions']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ class: "outline-button" },
    });
    /** @type {__VLS_StyleScopedClasses['outline-button']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ onClick: (...[$event]) => {
                void $event;
                return (game.value.integrateService('perizinan'));
                // @ts-ignore
                [game, game, game, game, game, game, game,];
            } },
        ...{ class: "primary-button" },
    });
    /** @type {__VLS_StyleScopedClasses['primary-button']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "metrics-grid" },
        'aria-label': "Metrik utama",
    });
    /** @type {__VLS_StyleScopedClasses['metrics-grid']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "metric-card satisfaction-card" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-card']} */ ;
    /** @type {__VLS_StyleScopedClasses['satisfaction-card']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-top" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-top']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "metric-label" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-label']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "metric-symbol" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-symbol']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-value" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-value']} */ ;
    (game.value.satisfaction);
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "trend positive" },
    });
    /** @type {__VLS_StyleScopedClasses['trend']} */ ;
    /** @type {__VLS_StyleScopedClasses['positive']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-foot" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-foot']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "status-pill healthy" },
    });
    /** @type {__VLS_StyleScopedClasses['status-pill']} */ ;
    /** @type {__VLS_StyleScopedClasses['healthy']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
        ...{ class: "sparkline green" },
        viewBox: "0 0 100 38",
        preserveAspectRatio: "none",
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['sparkline']} */ ;
    /** @type {__VLS_StyleScopedClasses['green']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.polyline)({
        points: (__VLS_unwrap(satisfactionLine, {})),
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "metric-card budget-card" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-card']} */ ;
    /** @type {__VLS_StyleScopedClasses['budget-card']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-top" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-top']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "metric-label" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-label']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "metric-symbol" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-symbol']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-value money" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-value']} */ ;
    /** @type {__VLS_StyleScopedClasses['money']} */ ;
    (__VLS_unwrap(compactMoney, {})(game.value.budgetBalance));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-foot" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-foot']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "trend positive" },
    });
    /** @type {__VLS_StyleScopedClasses['trend']} */ ;
    /** @type {__VLS_StyleScopedClasses['positive']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "budget-bar" },
    });
    /** @type {__VLS_StyleScopedClasses['budget-bar']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ style: ({ width: `${Math.max(12, game.value.budgetBalance / 30_000_000_000 * 100)}%` }) },
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "budget-caption" },
    });
    /** @type {__VLS_StyleScopedClasses['budget-caption']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (rupiah.value.format(game.value.dailyOperatingCost));
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "metric-card traffic-card" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-card']} */ ;
    /** @type {__VLS_StyleScopedClasses['traffic-card']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-top" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-top']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "metric-label" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-label']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "live-label" },
    });
    /** @type {__VLS_StyleScopedClasses['live-label']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-value" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-value']} */ ;
    (__VLS_unwrap(compactNumber, {})(game.value.totalRequests));
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "trend positive" },
    });
    /** @type {__VLS_StyleScopedClasses['trend']} */ ;
    /** @type {__VLS_StyleScopedClasses['positive']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-foot" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-foot']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "metric-note" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-note']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
        ...{ class: "sparkline blue" },
        viewBox: "0 0 100 38",
        preserveAspectRatio: "none",
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['sparkline']} */ ;
    /** @type {__VLS_StyleScopedClasses['blue']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.polyline)({
        points: (__VLS_unwrap(trafficLine, {})),
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "metric-card availability-card" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-card']} */ ;
    /** @type {__VLS_StyleScopedClasses['availability-card']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-top" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-top']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "metric-label" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-label']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "metric-symbol" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-symbol']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-value" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-value']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "trend positive" },
    });
    /** @type {__VLS_StyleScopedClasses['trend']} */ ;
    /** @type {__VLS_StyleScopedClasses['positive']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "metric-foot" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-foot']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "metric-note" },
    });
    /** @type {__VLS_StyleScopedClasses['metric-note']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "status-pill healthy" },
    });
    /** @type {__VLS_StyleScopedClasses['status-pill']} */ ;
    /** @type {__VLS_StyleScopedClasses['healthy']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "uptime-bars" },
    });
    /** @type {__VLS_StyleScopedClasses['uptime-bars']} */ ;
    const __VLS_0 = __VLS_tryAsConstant((30));
    for (const [n] of __VLS_vFor(__VLS_nonNull(__VLS_0))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
            key: (n),
            ...{ class: (n === 8 || n === 21 ? 'uptime-warn' : '') },
        });
        // @ts-ignore
        [game, game, game, game, game, satisfactionLine, compactMoney, rupiah, compactNumber, trafficLine,];
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "middle-grid" },
    });
    /** @type {__VLS_StyleScopedClasses['middle-grid']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "panel topology-panel" },
        id: "topology",
    });
    /** @type {__VLS_StyleScopedClasses['panel']} */ ;
    /** @type {__VLS_StyleScopedClasses['topology-panel']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "panel-heading" },
    });
    /** @type {__VLS_StyleScopedClasses['panel-heading']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "section-kicker" },
    });
    /** @type {__VLS_StyleScopedClasses['section-kicker']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ class: "panel-menu" },
        'aria-label': "Opsi topologi",
    });
    /** @type {__VLS_StyleScopedClasses['panel-menu']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "topology-legend" },
    });
    /** @type {__VLS_StyleScopedClasses['topology-legend']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "legend-dot green-dot" },
    });
    /** @type {__VLS_StyleScopedClasses['legend-dot']} */ ;
    /** @type {__VLS_StyleScopedClasses['green-dot']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "legend-dot amber-dot" },
    });
    /** @type {__VLS_StyleScopedClasses['legend-dot']} */ ;
    /** @type {__VLS_StyleScopedClasses['amber-dot']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "legend-live" },
    });
    /** @type {__VLS_StyleScopedClasses['legend-live']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "topology-canvas" },
    });
    /** @type {__VLS_StyleScopedClasses['topology-canvas']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "grid-glow" },
    });
    /** @type {__VLS_StyleScopedClasses['grid-glow']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.svg, __VLS_intrinsics.svg)({
        ...{ class: "network-lines" },
        viewBox: "0 0 700 280",
        preserveAspectRatio: "none",
        'aria-hidden': "true",
    });
    /** @type {__VLS_StyleScopedClasses['network-lines']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.defs, __VLS_intrinsics.defs)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.linearGradient, __VLS_intrinsics.linearGradient)({
        id: "flow",
        x1: "0",
        x2: "1",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.stop)({
        'stop-color': "#24384a",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.stop)({
        offset: ".5",
        'stop-color': "#42e5af",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.stop)({
        offset: "1",
        'stop-color': "#24384a",
    });
    __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
        ...{ class: "wire" },
        d: "M350 140 132 60M350 140 130 140M350 140 134 221M350 140 566 60M350 140 570 140M350 140 566 221",
    });
    /** @type {__VLS_StyleScopedClasses['wire']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
        ...{ class: "wire-active" },
        d: "M350 140 132 60M350 140 570 140M350 140 566 221",
    });
    /** @type {__VLS_StyleScopedClasses['wire-active']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.path)({
        ...{ class: "wire-dash" },
        d: "M350 140 130 140M350 140 134 221M350 140 566 60",
    });
    /** @type {__VLS_StyleScopedClasses['wire-dash']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "network-node agency-node node-duk" },
    });
    /** @type {__VLS_StyleScopedClasses['network-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['agency-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['node-duk']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-symbol" },
    });
    /** @type {__VLS_StyleScopedClasses['node-symbol']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-name" },
    });
    /** @type {__VLS_StyleScopedClasses['node-name']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "node-state" },
    });
    /** @type {__VLS_StyleScopedClasses['node-state']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "network-node agency-node node-health" },
    });
    /** @type {__VLS_StyleScopedClasses['network-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['agency-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['node-health']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-symbol" },
    });
    /** @type {__VLS_StyleScopedClasses['node-symbol']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-name" },
    });
    /** @type {__VLS_StyleScopedClasses['node-name']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "node-state" },
    });
    /** @type {__VLS_StyleScopedClasses['node-state']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "network-node agency-node node-permit" },
    });
    /** @type {__VLS_StyleScopedClasses['network-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['agency-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['node-permit']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-symbol" },
    });
    /** @type {__VLS_StyleScopedClasses['node-symbol']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-name" },
    });
    /** @type {__VLS_StyleScopedClasses['node-name']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "node-state warn" },
    });
    /** @type {__VLS_StyleScopedClasses['node-state']} */ ;
    /** @type {__VLS_StyleScopedClasses['warn']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "network-node agency-node node-social" },
    });
    /** @type {__VLS_StyleScopedClasses['network-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['agency-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['node-social']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-symbol" },
    });
    /** @type {__VLS_StyleScopedClasses['node-symbol']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-name" },
    });
    /** @type {__VLS_StyleScopedClasses['node-name']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "node-state" },
    });
    /** @type {__VLS_StyleScopedClasses['node-state']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "network-node agency-node node-transport" },
    });
    /** @type {__VLS_StyleScopedClasses['network-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['agency-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['node-transport']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-symbol" },
    });
    /** @type {__VLS_StyleScopedClasses['node-symbol']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-name" },
    });
    /** @type {__VLS_StyleScopedClasses['node-name']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "node-state" },
    });
    /** @type {__VLS_StyleScopedClasses['node-state']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "network-node agency-node node-tax" },
    });
    /** @type {__VLS_StyleScopedClasses['network-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['agency-node']} */ ;
    /** @type {__VLS_StyleScopedClasses['node-tax']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-symbol" },
    });
    /** @type {__VLS_StyleScopedClasses['node-symbol']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "node-name" },
    });
    /** @type {__VLS_StyleScopedClasses['node-name']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "node-state" },
    });
    /** @type {__VLS_StyleScopedClasses['node-state']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "hub-node" },
    });
    /** @type {__VLS_StyleScopedClasses['hub-node']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "hub-orbit orbit-one" },
    });
    /** @type {__VLS_StyleScopedClasses['hub-orbit']} */ ;
    /** @type {__VLS_StyleScopedClasses['orbit-one']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "hub-orbit orbit-two" },
    });
    /** @type {__VLS_StyleScopedClasses['hub-orbit']} */ ;
    /** @type {__VLS_StyleScopedClasses['orbit-two']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "hub-core" },
    });
    /** @type {__VLS_StyleScopedClasses['hub-core']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "canvas-caption" },
    });
    /** @type {__VLS_StyleScopedClasses['canvas-caption']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "topology-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['topology-footer']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "footer-pulse" },
    });
    /** @type {__VLS_StyleScopedClasses['footer-pulse']} */ ;
    (game.value.formattedTime);
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ class: "text-action" },
    });
    /** @type {__VLS_StyleScopedClasses['text-action']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "panel incident-panel" },
        id: "incidents",
    });
    /** @type {__VLS_StyleScopedClasses['panel']} */ ;
    /** @type {__VLS_StyleScopedClasses['incident-panel']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "panel-heading" },
    });
    /** @type {__VLS_StyleScopedClasses['panel-heading']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "section-kicker" },
    });
    /** @type {__VLS_StyleScopedClasses['section-kicker']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "count-badge" },
    });
    /** @type {__VLS_StyleScopedClasses['count-badge']} */ ;
    (game.value.incidents.length);
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ class: "text-action all-incidents" },
    });
    /** @type {__VLS_StyleScopedClasses['text-action']} */ ;
    /** @type {__VLS_StyleScopedClasses['all-incidents']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    if (game.value.incidents.length) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "incident-list" },
        });
        /** @type {__VLS_StyleScopedClasses['incident-list']} */ ;
        const __VLS_1 = __VLS_tryAsConstant((game.value.incidents));
        for (const [incident] of __VLS_vFor(__VLS_nonNull(__VLS_1))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                key: (incident.id),
                ...{ class: "incident-item critical-item" },
            });
            /** @type {__VLS_StyleScopedClasses['incident-item']} */ ;
            /** @type {__VLS_StyleScopedClasses['critical-item']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
                ...{ class: "incident-icon" },
            });
            /** @type {__VLS_StyleScopedClasses['incident-icon']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
                ...{ class: "incident-copy" },
            });
            /** @type {__VLS_StyleScopedClasses['incident-copy']} */ ;
            __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
            (incident.title);
            __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
            (incident.description);
            __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
            (incident.severity);
            (incident.timeRemainingTicks);
            __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
                ...{ onClick: (...[$event]) => {
                        void $event;
                        if (!(game.value.incidents.length))
                            throw 0;
                        return (game.value.resolveIncident(incident.id));
                        // @ts-ignore
                        [game, game, game, game, game,];
                    } },
                ...{ class: "resolve-button" },
            });
            /** @type {__VLS_StyleScopedClasses['resolve-button']} */ ;
            // @ts-ignore
            [];
        }
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "incident-list" },
        });
        /** @type {__VLS_StyleScopedClasses['incident-list']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "incident-item warning-item" },
        });
        /** @type {__VLS_StyleScopedClasses['incident-item']} */ ;
        /** @type {__VLS_StyleScopedClasses['warning-item']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "incident-icon" },
        });
        /** @type {__VLS_StyleScopedClasses['incident-icon']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "incident-copy" },
        });
        /** @type {__VLS_StyleScopedClasses['incident-copy']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
            ...{ class: "item-more" },
            'aria-label': "Detail insiden",
        });
        /** @type {__VLS_StyleScopedClasses['item-more']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "incident-item info-item" },
        });
        /** @type {__VLS_StyleScopedClasses['incident-item']} */ ;
        /** @type {__VLS_StyleScopedClasses['info-item']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "incident-icon" },
        });
        /** @type {__VLS_StyleScopedClasses['incident-icon']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "incident-copy" },
        });
        /** @type {__VLS_StyleScopedClasses['incident-copy']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
            ...{ class: "item-more" },
            'aria-label': "Detail insiden",
        });
        /** @type {__VLS_StyleScopedClasses['item-more']} */ ;
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "incident-summary" },
    });
    /** @type {__VLS_StyleScopedClasses['incident-summary']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "summary-icon" },
    });
    /** @type {__VLS_StyleScopedClasses['summary-icon']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "summary-chevron" },
    });
    /** @type {__VLS_StyleScopedClasses['summary-chevron']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "incident-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['incident-footer']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "status-indicator" },
    });
    /** @type {__VLS_StyleScopedClasses['status-indicator']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "bottom-grid" },
        id: "services",
    });
    /** @type {__VLS_StyleScopedClasses['bottom-grid']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "panel services-panel" },
    });
    /** @type {__VLS_StyleScopedClasses['panel']} */ ;
    /** @type {__VLS_StyleScopedClasses['services-panel']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "panel-heading" },
    });
    /** @type {__VLS_StyleScopedClasses['panel-heading']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "section-kicker" },
    });
    /** @type {__VLS_StyleScopedClasses['section-kicker']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "service-total" },
    });
    /** @type {__VLS_StyleScopedClasses['service-total']} */ ;
    (String(game.value.services.length).padStart(2, '0'));
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ class: "text-action" },
    });
    /** @type {__VLS_StyleScopedClasses['text-action']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "service-table" },
    });
    /** @type {__VLS_StyleScopedClasses['service-table']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "table-head" },
    });
    /** @type {__VLS_StyleScopedClasses['table-head']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    const __VLS_2 = __VLS_tryAsConstant((game.value.services));
    for (const [service] of __VLS_vFor(__VLS_nonNull(__VLS_2))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            key: (service.id),
            ...{ class: "service-row" },
        });
        /** @type {__VLS_StyleScopedClasses['service-row']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "agency-cell" },
        });
        /** @type {__VLS_StyleScopedClasses['agency-cell']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "agency-avatar" },
            ...{ class: (`avatar-${service.id}`) },
        });
        /** @type {__VLS_StyleScopedClasses['agency-avatar']} */ ;
        (service.acronym.slice(0, 1));
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
        (service.name);
        __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
        (service.category);
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "table-status" },
            ...{ class: (service.status) },
        });
        /** @type {__VLS_StyleScopedClasses['table-status']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({});
        (service.status === 'online' ? 'Online' : service.status === 'warning' ? 'Waspada' : 'Kritis');
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "score-cell" },
        });
        /** @type {__VLS_StyleScopedClasses['score-cell']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
        (service.satisfactionScore);
        __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "mini-progress" },
        });
        /** @type {__VLS_StyleScopedClasses['mini-progress']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
            ...{ style: ({ width: `${service.satisfactionScore}%` }) },
        });
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "traffic-cell" },
        });
        /** @type {__VLS_StyleScopedClasses['traffic-cell']} */ ;
        (__VLS_unwrap(compactNumber, {})(service.demandRps));
        __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "integration-status" },
            ...{ class: (service.isIntegrated ? 'connected' : 'disconnected') },
        });
        /** @type {__VLS_StyleScopedClasses['integration-status']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({});
        (service.isIntegrated ? 'Terhubung' : 'Belum terhubung');
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        if (!service.isIntegrated) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
                ...{ onClick: (...[$event]) => {
                        void $event;
                        if (!(!service.isIntegrated))
                            throw 0;
                        return (game.value.integrateService(service.id));
                        // @ts-ignore
                        [game, game, game, compactNumber,];
                    } },
                ...{ class: "connect-button" },
            });
            /** @type {__VLS_StyleScopedClasses['connect-button']} */ ;
        }
        else {
            __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
                ...{ class: "row-menu" },
                'aria-label': "Opsi layanan",
            });
            /** @type {__VLS_StyleScopedClasses['row-menu']} */ ;
        }
        // @ts-ignore
        [];
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.article, __VLS_intrinsics.article)({
        ...{ class: "panel activity-panel" },
        id: "reports",
    });
    /** @type {__VLS_StyleScopedClasses['panel']} */ ;
    /** @type {__VLS_StyleScopedClasses['activity-panel']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "panel-heading" },
    });
    /** @type {__VLS_StyleScopedClasses['panel-heading']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "section-kicker" },
    });
    /** @type {__VLS_StyleScopedClasses['section-kicker']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h2, __VLS_intrinsics.h2)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ class: "panel-menu" },
        'aria-label': "Opsi aktivitas",
    });
    /** @type {__VLS_StyleScopedClasses['panel-menu']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "activity-list" },
    });
    /** @type {__VLS_StyleScopedClasses['activity-list']} */ ;
    const __VLS_3 = __VLS_tryAsConstant((game.value.log.slice(0, 4)));
    for (const [entry] of __VLS_vFor(__VLS_nonNull(__VLS_3))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            key: (entry.id),
            ...{ class: "activity-item" },
        });
        /** @type {__VLS_StyleScopedClasses['activity-item']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "activity-dot" },
            ...{ class: (entry.type) },
        });
        /** @type {__VLS_StyleScopedClasses['activity-dot']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "activity-time" },
        });
        /** @type {__VLS_StyleScopedClasses['activity-time']} */ ;
        (entry.time);
        __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
        (entry.message);
        // @ts-ignore
        [game,];
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ class: "activity-link" },
    });
    /** @type {__VLS_StyleScopedClasses['activity-link']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.footer, __VLS_intrinsics.footer)({
        ...{ class: "page-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['page-footer']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (game.value.formattedTime);
    __VLS_asFunctionalElement1(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
    (game.value.day);
    __VLS_asFunctionalElement1(__VLS_intrinsics.b, __VLS_intrinsics.b)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.aside, __VLS_intrinsics.aside)({
        ...{ class: "right-rail" },
    });
    /** @type {__VLS_StyleScopedClasses['right-rail']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rail-top" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-top']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "rail-label" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-label']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "simulation-clock" },
    });
    /** @type {__VLS_StyleScopedClasses['simulation-clock']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "clock-dot" },
        ...{ class: ({ paused: game.value.speed === 0 }) },
    });
    /** @type {__VLS_StyleScopedClasses['clock-dot']} */ ;
    /** @type {__VLS_StyleScopedClasses['paused']} */ ;
    (game.value.speed === 0 ? 'DIJEDA' : 'BERJALAN');
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "clock-display" },
    });
    /** @type {__VLS_StyleScopedClasses['clock-display']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    (game.value.formattedTime);
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "game-date" },
    });
    /** @type {__VLS_StyleScopedClasses['game-date']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    (String(game.value.day).padStart(2, '0'));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "speed-control" },
    });
    /** @type {__VLS_StyleScopedClasses['speed-control']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "control-label" },
    });
    /** @type {__VLS_StyleScopedClasses['control-label']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "speed-buttons" },
    });
    /** @type {__VLS_StyleScopedClasses['speed-buttons']} */ ;
    const __VLS_4 = __VLS_tryAsConstant([0, 1, 2, 4]);
    for (const [option] of __VLS_vFor(__VLS_nonNull(__VLS_4))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
            ...{ onClick: (...[$event]) => {
                    void $event;
                    return (game.value.setSpeed(option));
                    // @ts-ignore
                    [game, game, game, game, game, game, game,];
                } },
            key: (option),
            ...{ class: ({ selected: game.value.speed === option }) },
        });
        /** @type {__VLS_StyleScopedClasses['selected']} */ ;
        (option === 0 ? 'Ⅱ' : `${option}×`);
        // @ts-ignore
        [game,];
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rail-divider" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-divider']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rail-status" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-status']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rail-section-title" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-section-title']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "status-row" },
    });
    /** @type {__VLS_StyleScopedClasses['status-row']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "status-bullet green-bullet" },
    });
    /** @type {__VLS_StyleScopedClasses['status-bullet']} */ ;
    /** @type {__VLS_StyleScopedClasses['green-bullet']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    (__VLS_unwrap(activeServiceCount, {}));
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    (game.value.services.length);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "status-row" },
    });
    /** @type {__VLS_StyleScopedClasses['status-row']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "status-bullet blue-bullet" },
    });
    /** @type {__VLS_StyleScopedClasses['status-bullet']} */ ;
    /** @type {__VLS_StyleScopedClasses['blue-bullet']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    (game.value.servers.length);
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "status-row" },
    });
    /** @type {__VLS_StyleScopedClasses['status-row']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "status-bullet amber-bullet" },
    });
    /** @type {__VLS_StyleScopedClasses['status-bullet']} */ ;
    /** @type {__VLS_StyleScopedClasses['amber-bullet']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    (game.value.incidents.length.toString().padStart(2, '0'));
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rail-divider" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-divider']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "capacity-section" },
    });
    /** @type {__VLS_StyleScopedClasses['capacity-section']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rail-section-title" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-section-title']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    const __VLS_5 = __VLS_tryAsConstant((game.value.servers));
    for (const [server] of __VLS_vFor(__VLS_nonNull(__VLS_5))) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            key: (server.id),
            ...{ class: "capacity-item" },
        });
        /** @type {__VLS_StyleScopedClasses['capacity-item']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "capacity-head" },
        });
        /** @type {__VLS_StyleScopedClasses['capacity-head']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
            ...{ class: "server-indicator" },
            ...{ class: (server.currentLoad > 75 ? 'warn' : '') },
        });
        /** @type {__VLS_StyleScopedClasses['server-indicator']} */ ;
        (server.name);
        __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
        (server.currentLoad);
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "capacity-bar" },
        });
        /** @type {__VLS_StyleScopedClasses['capacity-bar']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
            ...{ class: (server.currentLoad > 75 ? 'bar-warn' : '') },
            ...{ style: ({ width: `${server.currentLoad}%` }) },
        });
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "capacity-meta" },
        });
        /** @type {__VLS_StyleScopedClasses['capacity-meta']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        (server.location);
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
        (server.health);
        // @ts-ignore
        [game, game, game, game, activeServiceCount,];
    }
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "capacity-note" },
    });
    /** @type {__VLS_StyleScopedClasses['capacity-note']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    (__VLS_unwrap(compactNumber, {})(game.value.servers.reduce((sum, server) => sum + server.capacityRps, 0) - game.value.totalRequests));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rail-divider" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-divider']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "budget-rail" },
    });
    /** @type {__VLS_StyleScopedClasses['budget-rail']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rail-section-title" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-section-title']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "budget-rail-main" },
    });
    /** @type {__VLS_StyleScopedClasses['budget-rail-main']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    (__VLS_unwrap(compactMoney, {})(game.value.budgetBalance));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "budget-rail-item" },
    });
    /** @type {__VLS_StyleScopedClasses['budget-rail-item']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({
        ...{ class: "expense" },
    });
    /** @type {__VLS_StyleScopedClasses['expense']} */ ;
    (__VLS_unwrap(compactMoney, {})(game.value.dailyOperatingCost));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "budget-rail-item" },
    });
    /** @type {__VLS_StyleScopedClasses['budget-rail-item']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.strong, __VLS_intrinsics.strong)({});
    (__VLS_unwrap(compactMoney, {})(Math.max(0, game.value.budgetBalance - game.value.dailyOperatingCost * (90 - (game.value.day % 90)))));
    __VLS_asFunctionalElement1(__VLS_intrinsics.button, __VLS_intrinsics.button)({
        ...{ class: "budget-detail" },
    });
    /** @type {__VLS_StyleScopedClasses['budget-detail']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "rail-footer" },
    });
    /** @type {__VLS_StyleScopedClasses['rail-footer']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
        ...{ class: "secure-badge" },
    });
    /** @type {__VLS_StyleScopedClasses['secure-badge']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.small, __VLS_intrinsics.small)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.i, __VLS_intrinsics.i)({
        ...{ class: "secure-dot" },
    });
    /** @type {__VLS_StyleScopedClasses['secure-dot']} */ ;
    // @ts-ignore
    [game, game, game, game, game, game, game, compactMoney, compactMoney, compactMoney, compactNumber,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
