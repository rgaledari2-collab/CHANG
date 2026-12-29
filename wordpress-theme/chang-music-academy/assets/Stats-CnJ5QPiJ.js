import { a as __toESM } from "./rolldown-runtime-7_rZTKki.js";
import { Et as require_react, _ as Settings2 } from "./icons-vendor-0J5S00vq.js";
import { t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
import { c as useSiteConfig, l as useSiteConfigActions, n as useRevealOnScroll } from "./index-Baxv0GSD.js";
//#region src/components/Stats.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function formatPersianNumber(value) {
	const persianDigits = [
		"۰",
		"۱",
		"۲",
		"۳",
		"۴",
		"۵",
		"۶",
		"۷",
		"۸",
		"۹"
	];
	return Math.floor(value).toLocaleString("en-US").replace(/\d/g, (d) => persianDigits[parseInt(d, 10)]).replace(/,/g, "،");
}
var CounterColumn = ({ item, index }) => {
	const [currentValue, setCurrentValue] = (0, import_react.useState)(0);
	const [isVisible, setIsVisible] = (0, import_react.useState)(false);
	const colRef = (0, import_react.useRef)(null);
	const hasAnimatedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const el = colRef.current;
		if (!el) return;
		if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setIsVisible(true);
			setCurrentValue(item.targetValue);
			return;
		}
		let rafId = null;
		let isCancelled = false;
		const startCounterAnimation = () => {
			if (hasAnimatedRef.current || isCancelled) return;
			hasAnimatedRef.current = true;
			setIsVisible(true);
			const duration = 1700;
			let startTimestamp = null;
			const endValue = item.targetValue;
			const startDelay = index * 90;
			const step = (timestamp) => {
				if (isCancelled) return;
				if (!startTimestamp) startTimestamp = timestamp + startDelay;
				if (timestamp < startTimestamp) {
					rafId = requestAnimationFrame(step);
					return;
				}
				const elapsed = timestamp - startTimestamp;
				const progress = Math.min(elapsed / duration, 1);
				const easeOut = 1 - Math.pow(1 - progress, 4);
				const next = Math.floor(endValue * easeOut);
				setCurrentValue(next);
				if (progress < 1) rafId = requestAnimationFrame(step);
				else {
					setCurrentValue(endValue);
					rafId = null;
				}
			};
			rafId = requestAnimationFrame(step);
		};
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting && !hasAnimatedRef.current) {
					startCounterAnimation();
					observer.unobserve(entry.target);
				}
			});
		}, { threshold: .12 });
		observer.observe(el);
		return () => {
			isCancelled = true;
			if (rafId !== null) cancelAnimationFrame(rafId);
			observer.disconnect();
		};
	}, [item.targetValue, index]);
	const progressScale = Math.max(.14, Math.min(currentValue / Math.max(1, item.targetValue), 1));
	const isCrimson = index % 2 === 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		ref: colRef,
		style: { transitionDelay: `${index * 70}ms` },
		className: `group relative pt-6 pb-8 lg:pb-6 lg:pl-7 border-t border-[#ECEBE8] dark:border-white/10 flex flex-col justify-between transition-[opacity,transform] duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)] text-right ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3.5"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: `absolute -top-[1px] right-0 left-0 h-[2px] origin-right transition-transform duration-150 ${isCrimson ? "bg-[#BF1C2C] dark:bg-[#E04858]" : "bg-[#C29B53] dark:bg-[#E5C787]"}`,
				style: { transform: `scaleX(${progressScale})` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between mb-6 text-[11px] font-bold tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: isCrimson ? "text-[#BF1C2C] dark:text-[#E04858]" : "text-[#9A7A3A] dark:text-[#E5C787]",
						children: ["شاخص ", item.stepNumber]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[#525250]/75 dark:text-[#B8B0A6]/75",
						children: "آرشیو رسمی"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-baseline gap-2 flex-wrap",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[44px] sm:text-[52px] lg:text-[56px] font-black leading-none text-[#141414] dark:text-[#f5f0ea] tabular-nums",
						"aria-live": "polite",
						children: formatPersianNumber(currentValue)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-[20px] sm:text-[22px] font-black ${isCrimson ? "text-[#BF1C2C] dark:text-[#E04858]" : "text-[#9A7A3A] dark:text-[#E5C787]"}`,
						children: item.suffix
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-[17px] sm:text-[18px] font-extrabold text-[#141414] dark:text-[#f5f0ea] mb-2 leading-[1.45]",
					children: item.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[13.5px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85]",
					children: item.description
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 pt-3.5 border-t border-[#ECEBE8]/80 dark:border-white/10 text-[12px] text-[#525250] dark:text-[#B8B0A6]",
				children: item.note
			})
		]
	});
};
var Stats = () => {
	const config = useSiteConfig();
	const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
	const cms = config.statsCMS;
	const sectionRef = useRevealOnScroll();
	const persianIndices = [
		"۰۱",
		"۰۲",
		"۰۳",
		"۰۴",
		"۰۵",
		"۰۶"
	];
	const displayItems = cms.items.map((item, idx) => ({
		id: item.id || `stat-${idx}`,
		targetValue: Number(item.target) || 10,
		suffix: item.suffix ?? item.prefix ?? "",
		title: item.label,
		description: item.subtext,
		stepNumber: persianIndices[idx] || String(idx + 1),
		note: cms.itemNote?.trim() || "ثبت‌شده در کارنامه آموزشی چنگ"
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "stats",
		ref: sectionRef,
		className: "py-14 sm:py-20 lg:py-24 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-x-clip",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "reveal-on-scroll pb-8 sm:pb-10 lg:pb-12 mb-10 sm:mb-14 border-b border-[#ECEBE8] dark:border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] tabular-nums",
									children: "۰۴ · کارنامه رسمی"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "editorial-rule reveal-delay-1 hidden sm:inline-block w-10 h-px bg-[#C29B53]/70" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline text-[12px] text-[#525250] dark:text-[#B8B0A6]",
									children: cms.eyebrow
								})
							]
						}), isAdminLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openCmsTab("stats"),
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ویرایش اعداد و آمار" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-8 text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-[26px] sm:text-[36px] lg:text-[46px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.35] sm:leading-[1.22] lg:leading-[1.18] [text-wrap:balance]",
								children: cms.title
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-4 text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85] sm:leading-[1.78]",
								children: cms.subtitle
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10",
					children: displayItems.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CounterColumn, {
						item,
						index
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "mt-14 sm:mt-16 pt-6 pb-6 border-t border-b border-[#ECEBE8] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#525250] dark:text-[#B8B0A6] reveal-on-scroll reveal-delay-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cms.colophonRight?.trim() || "گزارش عملکرد مستند شعب خرمشهر و آبادان · بازبینی سالانه تا ۱۴۰۴" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold text-[#141414] dark:text-[#f5f0ea] tabular-nums",
						children: cms.colophonLeft?.trim() || "مجوز رسمی وزارت فرهنگ و ارشاد اسلامی"
					})]
				})
			]
		})
	});
};
//#endregion
export { Stats };
