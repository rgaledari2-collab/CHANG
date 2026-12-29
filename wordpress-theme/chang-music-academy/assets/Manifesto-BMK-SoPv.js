import "./rolldown-runtime-7_rZTKki.js";
import { Et as require_react, _ as Settings2 } from "./icons-vendor-0J5S00vq.js";
import { t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
import { c as useSiteConfig, l as useSiteConfigActions, n as useRevealOnScroll } from "./index-Baxv0GSD.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var Manifesto = () => {
	const config = useSiteConfig();
	const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
	const cms = config.manifestoCMS;
	const sectionRef = useRevealOnScroll();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref: sectionRef,
		className: "py-16 sm:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] select-none transition-colors",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-3 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "reveal-on-scroll text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]",
						children: cms.eyebrow
					}), isAdminLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => openCmsTab("story"),
						className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ویرایش منشور آموزشی" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
					className: "reveal-on-scroll reveal-delay-1 text-[20px] sm:text-3xl lg:text-[34px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.58] sm:leading-[1.4] mb-6 [text-wrap:balance] max-w-4xl mx-auto px-1",
					children: [
						"«",
						cms.leadQuote,
						"»"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "editorial-rule editorial-rule-center reveal-delay-2 w-14 h-[2px] bg-[#BF1C2C] dark:bg-[#E04858] mx-auto mb-8" }),
				cms.pillars && cms.pillars.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-5 text-right mt-6",
					children: cms.pillars.map((pillar, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `manifesto-pillar-card reveal-on-scroll reveal-delay-${Math.min(6, idx + 1)} p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[12px] font-mono font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1",
								children: [
									pillar.num,
									" · ",
									pillar.subtitle
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[16.5px] sm:text-[17px] font-extrabold text-[#141414] dark:text-white leading-[1.45] mb-2",
								children: pillar.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13.5px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-[1.82]",
								children: pillar.description
							})
						]
					}, pillar.id || idx))
				})
			]
		})
	});
};
//#endregion
export { Manifesto };
