import { a as __toESM } from "./rolldown-runtime-7_rZTKki.js";
import { Et as require_react, Tt as ArrowLeft, _t as ChevronLeft, gt as ChevronRight, n as X } from "./icons-vendor-0J5S00vq.js";
import { r as require_react_dom, t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
import { a as acquireBodyScrollLock, i as normalizePublicAssetUrl, r as ResponsiveImage } from "./index-Baxv0GSD.js";
//#region src/components/Lightbox.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var toPersianDigits = (num) => String(num).padStart(2, "0").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
var Lightbox = ({ data, onClose }) => {
	const closeBtnRef = (0, import_react.useRef)(null);
	const swipeStartX = (0, import_react.useRef)(null);
	const preloadedRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const slides = data?.gallery && data.gallery.length > 0 ? data.gallery : data ? [{
		src: data.src,
		caption: data.title
	}] : [];
	const total = slides.length;
	const hasAlbum = total > 1;
	const [currentIndex, setCurrentIndex] = (0, import_react.useState)(() => Math.min(Math.max(0, data?.initialIndex ?? 0), Math.max(0, total - 1)));
	(0, import_react.useEffect)(() => {
		if (!data) return;
		const len = data.gallery?.length || 1;
		setCurrentIndex(Math.min(Math.max(0, data.initialIndex ?? 0), len - 1));
	}, [data]);
	const goPrev = (0, import_react.useCallback)(() => {
		if (!hasAlbum) return;
		setCurrentIndex((prev) => (prev - 1 + total) % total);
	}, [hasAlbum, total]);
	const goNext = (0, import_react.useCallback)(() => {
		if (!hasAlbum) return;
		setCurrentIndex((prev) => (prev + 1) % total);
	}, [hasAlbum, total]);
	(0, import_react.useEffect)(() => {
		if (!hasAlbum || typeof Image === "undefined") return;
		[slides[(currentIndex + 1) % total]?.src, slides[(currentIndex - 1 + total) % total]?.src].forEach((rawSrc) => {
			if (!rawSrc) return;
			const resolved = normalizePublicAssetUrl(rawSrc) || rawSrc;
			if (preloadedRef.current.has(resolved)) return;
			preloadedRef.current.add(resolved);
			const img = new Image();
			img.decoding = "async";
			img.src = resolved;
		});
	}, [
		currentIndex,
		hasAlbum,
		slides,
		total
	]);
	(0, import_react.useEffect)(() => {
		if (!data) return;
		const releaseScroll = acquireBodyScrollLock();
		const handleKeyDown = (e) => {
			if (e.key === "Escape") onClose();
			else if (hasAlbum && e.key === "ArrowLeft") goNext();
			else if (hasAlbum && e.key === "ArrowRight") goPrev();
		};
		window.addEventListener("keydown", handleKeyDown);
		const focusTimer = window.setTimeout(() => {
			closeBtnRef.current?.focus();
		}, 50);
		return () => {
			window.clearTimeout(focusTimer);
			window.removeEventListener("keydown", handleKeyDown);
			releaseScroll();
		};
	}, [
		data,
		onClose,
		hasAlbum,
		goNext,
		goPrev
	]);
	const handlePointerDown = (e) => {
		if (!hasAlbum) return;
		swipeStartX.current = e.clientX;
	};
	const handlePointerUp = (e) => {
		if (!hasAlbum || swipeStartX.current === null) return;
		const deltaX = e.clientX - swipeStartX.current;
		swipeStartX.current = null;
		if (Math.abs(deltaX) < 42) return;
		if (deltaX > 0) goNext();
		else goPrev();
	};
	if (!data || typeof document === "undefined") return null;
	const activeSlide = slides[currentIndex] || {
		src: data.src,
		caption: data.title
	};
	const activeCaption = hasAlbum ? activeSlide.caption || data.title : data.title;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		dir: "rtl",
		"aria-label": `نمایش بزرگ‌نمایی تصویر ${data.title}`,
		className: "fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6 bg-black/94 transition-opacity duration-200 cursor-zoom-out select-none",
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative max-w-[94vw] max-h-[95dvh] w-full sm:w-auto flex flex-col items-center cursor-default",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					ref: closeBtnRef,
					type: "button",
					onClick: onClose,
					"aria-label": "بستن پنجره بزرگ‌نمایی تصویر",
					title: "بستن (Esc)",
					className: "absolute top-2.5 left-2.5 sm:-top-4 sm:-left-4 z-50 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/85 sm:bg-[#141414] hover:bg-white text-white hover:text-[#141414] border border-white/30 shadow-2xl flex items-center justify-center active:scale-95 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onPointerDown: handlePointerDown,
					onPointerUp: handlePointerUp,
					onPointerCancel: () => {
						swipeStartX.current = null;
					},
					className: "relative rounded-xl overflow-hidden shadow-2xl border border-white/15 bg-black max-h-[64dvh] sm:max-h-[70dvh] flex items-center justify-center touch-pan-y",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveImage, {
						src: activeSlide.src,
						alt: activeCaption,
						priority: true,
						width: 1200,
						height: 800,
						sizes: "(max-width: 640px) 94vw, (max-width: 1024px) 90vw, 1200px",
						className: "w-auto h-auto max-w-[92vw] max-h-[64dvh] sm:max-h-[70dvh] object-contain select-none"
					}, activeSlide.src), hasAlbum && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goPrev,
						"aria-label": "تصویر قبلی",
						className: "absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/75 hover:bg-[#BF1C2C] text-white border border-white/25 flex items-center justify-center transition-colors active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goNext,
						"aria-label": "تصویر بعدی",
						className: "absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/75 hover:bg-[#BF1C2C] text-white border border-white/25 flex items-center justify-center transition-colors active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5" })
					})] })]
				}),
				hasAlbum && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex items-center gap-2 overflow-x-auto max-w-[92vw] py-1 px-1",
					role: "tablist",
					"aria-label": "تصاویر این آلبوم",
					children: slides.map((slide, idx) => {
						const isActive = idx === currentIndex;
						const thumbSrc = normalizePublicAssetUrl(slide.thumb || slide.src) || slide.src;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": isActive,
							"aria-label": `نمایش تصویر ${toPersianDigits(idx + 1)} از ${toPersianDigits(total)}`,
							onClick: () => setCurrentIndex(idx),
							className: `relative w-14 h-10 sm:w-16 sm:h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all duration-150 cursor-pointer ${isActive ? "border-[#E5C787] opacity-100 scale-105" : "border-white/20 opacity-55 hover:opacity-90"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: thumbSrc,
								alt: "",
								loading: "lazy",
								decoding: "async",
								referrerPolicy: "no-referrer",
								className: "w-full h-full object-cover"
							})
						}, slide.id || `${slide.src}-${idx}`);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 w-full max-w-2xl bg-[#141414]/96 border border-white/15 rounded-xl p-4 text-[#FCFCFB] shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 mb-1 flex-wrap",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-[15.5px] sm:text-[17px] font-bold text-white leading-snug",
									children: data.title
								}),
								hasAlbum && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[12px] text-[#E5C787] font-bold tabular-nums",
									children: [
										"· ",
										toPersianDigits(currentIndex + 1),
										" / ",
										toPersianDigits(total)
									]
								}),
								data.badge && !hasAlbum && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[12px] text-[#E5C787] font-bold",
									children: ["· ", data.badge]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[13px] sm:text-[13.5px] text-[#D8D3CC] leading-relaxed",
							children: hasAlbum && activeSlide.caption && activeSlide.caption !== data.title ? activeSlide.caption : data.subtitle || activeCaption
						})]
					}), data.actionText && data.onAction && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							const action = data.onAction;
							onClose();
							action?.();
						},
						className: "w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#BF1C2C] hover:bg-[#9E1523] active:scale-95 text-white text-[13px] font-bold rounded-lg transition-all shrink-0 cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: data.actionText }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" })]
					})]
				})
			]
		})
	}), document.body);
};
//#endregion
export { Lightbox };
