module.exports = [
"[project]/styles/layout.module.css [ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "layout": "layout-module__tIeA0q__layout",
  "subtitle": "layout-module__tIeA0q__subtitle",
  "title": "layout-module__tIeA0q__title",
});
}),
"[project]/components/layout.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Layout
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$layout$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/styles/layout.module.css [ssr] (css module)");
;
;
function Layout(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$layout$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].layout,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$layout$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].title,
                children: "AI Financial Analyst"
            }, void 0, false, {
                fileName: "[project]/components/layout.js",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$layout$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].subtitle,
                children: "Powered by CrewAI — 3 AI analysts working in parallel"
            }, void 0, false, {
                fileName: "[project]/components/layout.js",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            props.children
        ]
    }, void 0, true, {
        fileName: "[project]/components/layout.js",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
}),
"[project]/styles/analysis-form.module.css [ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "analyzeBtn": "analysis-form-module__aD519G__analyzeBtn",
  "companySelect": "analysis-form-module__aD519G__companySelect",
  "errorText": "analysis-form-module__aD519G__errorText",
  "formContainer": "analysis-form-module__aD519G__formContainer",
  "inputRow": "analysis-form-module__aD519G__inputRow",
  "loadingText": "analysis-form-module__aD519G__loadingText",
});
}),
"[project]/components/analysis-form.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AnalysisForm
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$form$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/styles/analysis-form.module.css [ssr] (css module)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
;
;
;
const COMPANIES = [
    "NovaTech Solutions",
    "RetailMax Corp",
    "SteadyBank Financial"
];
function AnalysisForm({ onNewAnalysis }) {
    const [selectedCompany, setSelectedCompany] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(COMPANIES[0]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    async function handleAnalyze() {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(("TURBOPACK compile-time value", "http://localhost:8000") + "/analyses", {
                method: "POST",
                body: JSON.stringify({
                    company: selectedCompany
                }),
                headers: {
                    "Content-Type": "application/json"
                }
            });
            if (res.ok) {
                const json = await res.json();
                onNewAnalysis(json);
            } else {
                setError("Analysis failed. Please try again.");
            }
        } catch (err) {
            setError("Cannot connect to the backend. Is it running?");
        }
        setLoading(false);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$form$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].formContainer,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$form$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].inputRow,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$form$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].companySelect,
                        value: selectedCompany,
                        onChange: (e)=>setSelectedCompany(e.target.value),
                        disabled: loading,
                        children: COMPANIES.map((company)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                value: company,
                                children: company
                            }, company, false, {
                                fileName: "[project]/components/analysis-form.js",
                                lineNumber: 52,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/analysis-form.js",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$form$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].analyzeBtn,
                        onClick: handleAnalyze,
                        disabled: loading,
                        children: loading ? "Analyzing..." : "Analyze"
                    }, void 0, false, {
                        fileName: "[project]/components/analysis-form.js",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/analysis-form.js",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$form$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].loadingText,
                children: "3 AI analysts are working in parallel... This takes about 1 minute."
            }, void 0, false, {
                fileName: "[project]/components/analysis-form.js",
                lineNumber: 66,
                columnNumber: 9
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$form$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].errorText,
                children: error
            }, void 0, false, {
                fileName: "[project]/components/analysis-form.js",
                lineNumber: 70,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/analysis-form.js",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
}),
"[project]/styles/analysis-list.module.css [ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "empty": "analysis-list-module__khc-na__empty",
  "list": "analysis-list-module__khc-na__list",
  "listTitle": "analysis-list-module__khc-na__listTitle",
  "loading": "analysis-list-module__khc-na__loading",
});
}),
"[project]/styles/analysis-card.module.css [ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "badge": "analysis-card-module__LXZDAW__badge",
  "buy": "analysis-card-module__LXZDAW__buy",
  "card": "analysis-card-module__LXZDAW__card",
  "companyName": "analysis-card-module__LXZDAW__companyName",
  "date": "analysis-card-module__LXZDAW__date",
  "deleteBtn": "analysis-card-module__LXZDAW__deleteBtn",
  "header": "analysis-card-module__LXZDAW__header",
  "hold": "analysis-card-module__LXZDAW__hold",
  "list": "analysis-card-module__LXZDAW__list",
  "overviewRow": "analysis-card-module__LXZDAW__overviewRow",
  "riskList": "analysis-card-module__LXZDAW__riskList",
  "scoreBar": "analysis-card-module__LXZDAW__scoreBar",
  "scoreFill": "analysis-card-module__LXZDAW__scoreFill",
  "scoreLabel": "analysis-card-module__LXZDAW__scoreLabel",
  "scoreRow": "analysis-card-module__LXZDAW__scoreRow",
  "scoreValue": "analysis-card-module__LXZDAW__scoreValue",
  "scores": "analysis-card-module__LXZDAW__scores",
  "section": "analysis-card-module__LXZDAW__section",
  "sectionTitle": "analysis-card-module__LXZDAW__sectionTitle",
  "sell": "analysis-card-module__LXZDAW__sell",
  "strongBuy": "analysis-card-module__LXZDAW__strongBuy",
  "strongSell": "analysis-card-module__LXZDAW__strongSell",
});
}),
"[project]/components/analysis-card.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AnalysisCard
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/styles/analysis-card.module.css [ssr] (css module)");
;
;
// Maps recommendation text to a CSS class for color-coding
function getRecommendationClass(recommendation) {
    const lower = recommendation.toLowerCase();
    if (lower.includes("strong buy")) return __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].strongBuy;
    if (lower.includes("buy")) return __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].buy;
    if (lower.includes("hold")) return __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].hold;
    if (lower.includes("strong sell")) return __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].strongSell;
    if (lower.includes("sell")) return __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].sell;
    return __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].hold;
}
function AnalysisCard({ analysis, onDelete }) {
    const date = new Date(analysis.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].card,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].header,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].companyName,
                                children: analysis.company
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].date,
                                children: date
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].badge} ${getRecommendationClass(analysis.recommendation)}`,
                        children: analysis.recommendation
                    }, void 0, false, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/analysis-card.js",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].overviewRow,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        children: [
                            "Confidence: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                children: analysis.confidence_level
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 42,
                                columnNumber: 27
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        children: [
                            "Overall Score: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                children: [
                                    analysis.overall_score,
                                    "/100"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 43,
                                columnNumber: 30
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/analysis-card.js",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scores,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreRow,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreLabel,
                                children: "Fundamental"
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreBar,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreFill,
                                    style: {
                                        width: `${analysis.fundamental_score}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/analysis-card.js",
                                    lineNumber: 51,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreValue,
                                children: analysis.fundamental_score
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreRow,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreLabel,
                                children: "Technical"
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 61,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreBar,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreFill,
                                    style: {
                                        width: `${analysis.technical_score}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/analysis-card.js",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreValue,
                                children: analysis.technical_score
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreRow,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreLabel,
                                children: "Sentiment"
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreBar,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreFill,
                                    style: {
                                        width: `${analysis.sentiment_score}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/analysis-card.js",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 74,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].scoreValue,
                                children: analysis.sentiment_score
                            }, void 0, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 80,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/analysis-card.js",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].section,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h4", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].sectionTitle,
                        children: "Reasoning"
                    }, void 0, false, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].list,
                        children: analysis.reasoning.map((reason, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                children: reason
                            }, i, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 91,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/analysis-card.js",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].section,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h4", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].sectionTitle,
                        children: "Risk Factors"
                    }, void 0, false, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 98,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].riskList,
                        children: analysis.risk_factors.map((risk, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                children: risk
                            }, i, false, {
                                fileName: "[project]/components/analysis-card.js",
                                lineNumber: 101,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/analysis-card.js",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/analysis-card.js",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$card$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].deleteBtn,
                onClick: ()=>onDelete(analysis.id),
                children: "Delete"
            }, void 0, false, {
                fileName: "[project]/components/analysis-card.js",
                lineNumber: 107,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/analysis-card.js",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/analysis-list.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AnalysisList
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$list$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/styles/analysis-list.module.css [ssr] (css module)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$analysis$2d$card$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/analysis-card.js [ssr] (ecmascript)");
;
;
;
function AnalysisList({ analyses, onDelete }) {
    if (!analyses) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$list$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].loading,
            children: "Loading past analyses..."
        }, void 0, false, {
            fileName: "[project]/components/analysis-list.js",
            lineNumber: 6,
            columnNumber: 12
        }, this);
    }
    if (analyses.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$list$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].empty,
            children: 'No analyses yet. Select a company and click "Analyze" to get started!'
        }, void 0, false, {
            fileName: "[project]/components/analysis-list.js",
            lineNumber: 11,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$list$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].list,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$styles$2f$analysis$2d$list$2e$module$2e$css__$5b$ssr$5d$__$28$css__module$29$__["default"].listTitle,
                children: "Past Analyses"
            }, void 0, false, {
                fileName: "[project]/components/analysis-list.js",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            analyses.map((analysis)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$analysis$2d$card$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                    analysis: analysis,
                    onDelete: onDelete
                }, analysis.id, false, {
                    fileName: "[project]/components/analysis-list.js",
                    lineNumber: 21,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/components/analysis-list.js",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),
"[project]/pages/index.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/head.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/layout.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$analysis$2d$form$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/analysis-form.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$analysis$2d$list$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/analysis-list.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
;
;
;
;
;
;
function Home() {
    const [analyses, setAnalyses] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const didFetchRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    // Fetch past analyses when the page loads (runs once)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (didFetchRef.current === false) {
            didFetchRef.current = true;
            fetchAnalyses();
        }
    }, []);
    // Fetch all past analyses from the backend
    async function fetchAnalyses() {
        const res = await fetch(("TURBOPACK compile-time value", "http://localhost:8000") + "/analyses");
        const json = await res.json();
        setAnalyses(json);
    }
    // Called when a new analysis is completed
    function handleNewAnalysis(newAnalysis) {
        setAnalyses([
            newAnalysis,
            ...analyses || []
        ]);
    }
    // Called when an analysis is deleted
    async function handleDelete(id) {
        const res = await fetch(("TURBOPACK compile-time value", "http://localhost:8000") + `/analyses/${id}`, {
            method: "DELETE"
        });
        if (res.ok || res.status === 404) {
            // Remove from UI. We also handle 404 because the in-memory
            // backend loses data on server restart — if the item is already
            // gone from the backend, we still remove it from the frontend.
            setAnalyses(analyses.filter((a)=>a.id !== id));
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("title", {
                        children: "CrewAI Financial Analysis"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "description",
                        content: "AI-Powered Financial Analysis"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("link", {
                        rel: "icon",
                        href: "/favicon.ico"
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/index.js",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$layout$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$analysis$2d$form$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        onNewAnalysis: handleNewAnalysis
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$analysis$2d$list$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        analyses: analyses,
                        onDelete: handleDelete
                    }, void 0, false, {
                        fileName: "[project]/pages/index.js",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/index.js",
                lineNumber: 52,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/index.js",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__3d13a1ec._.js.map