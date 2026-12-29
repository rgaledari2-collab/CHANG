import { a as __toESM } from "./rolldown-runtime-7_rZTKki.js";
import { A as Pause, E as Play, Et as require_react, L as MapPin, U as Images, _ as Settings2, _t as ChevronLeft, gt as ChevronRight, i as Volume2, r as VolumeX, t as ZoomIn } from "./icons-vendor-0J5S00vq.js";
import { t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
import { c as useSiteConfig, f as motion, i as normalizePublicAssetUrl, l as useSiteConfigActions, n as useRevealOnScroll, r as ResponsiveImage, s as useBranchData } from "./index-Baxv0GSD.js";
//#region src/components/Events.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var toPersianDigits = (num) => String(num).padStart(2, "0").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
function resolveAlbumPhotos(item) {
	if (Array.isArray(item.photos) && item.photos.length > 0) return item.photos.filter((p) => p && p.src && p.src.trim().length > 0);
	return item.image ? [{
		src: item.image,
		caption: item.title
	}] : [];
}
function resolveItemBranch(item) {
	if (item.branch === "khorramshahr" || item.branch === "abadan" || item.branch === "both") return item.branch;
	const loc = item.location || "";
	const hasKh = loc.includes("خرمشهر");
	const hasAb = loc.includes("آبادان");
	if (hasKh && hasAb) return "both";
	if (hasAb) return "abadan";
	return "khorramshahr";
}
var ConcertAlbumCard = ({ item, plateNum, isBranchMatch, revealIndex, preloadedRef, onOpenAlbum }) => {
	const photos = (0, import_react.useMemo)(() => resolveAlbumPhotos(item), [item]);
	const total = photos.length;
	const hasMultiple = total > 1;
	const [slideIndex, setSlideIndex] = (0, import_react.useState)(0);
	const swipeStartX = (0, import_react.useRef)(null);
	const didSwipeRef = (0, import_react.useRef)(false);
	const safeIndex = Math.min(slideIndex, Math.max(0, total - 1));
	const activePhoto = photos[safeIndex] || {
		src: item.image,
		caption: item.title
	};
	const preloadNeighbors = (0, import_react.useCallback)((centerIdx) => {
		if (!hasMultiple || typeof Image === "undefined") return;
		[photos[(centerIdx + 1) % total]?.src, photos[(centerIdx - 1 + total) % total]?.src].forEach((raw) => {
			if (!raw) return;
			const url = normalizePublicAssetUrl(raw) || raw;
			if (preloadedRef.current.has(url)) return;
			preloadedRef.current.add(url);
			const img = new Image();
			img.decoding = "async";
			img.src = url;
		});
	}, [
		hasMultiple,
		photos,
		total,
		preloadedRef
	]);
	const handlePrev = (e) => {
		e.stopPropagation();
		const nextIdx = (safeIndex - 1 + total) % total;
		setSlideIndex(nextIdx);
		preloadNeighbors(nextIdx);
	};
	const handleNext = (e) => {
		e.stopPropagation();
		const nextIdx = (safeIndex + 1) % total;
		setSlideIndex(nextIdx);
		preloadNeighbors(nextIdx);
	};
	const handlePointerDown = (e) => {
		if (!hasMultiple) return;
		swipeStartX.current = e.clientX;
		didSwipeRef.current = false;
		preloadNeighbors(safeIndex);
	};
	const handlePointerUp = (e) => {
		if (!hasMultiple || swipeStartX.current === null) return;
		const deltaX = e.clientX - swipeStartX.current;
		swipeStartX.current = null;
		if (Math.abs(deltaX) < 38) return;
		didSwipeRef.current = true;
		const nextIdx = deltaX > 0 ? (safeIndex + 1) % total : (safeIndex - 1 + total) % total;
		setSlideIndex(nextIdx);
		preloadNeighbors(nextIdx);
	};
	const openLightbox = () => {
		if (didSwipeRef.current) {
			didSwipeRef.current = false;
			return;
		}
		onOpenAlbum(item, plateNum, safeIndex);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: `group text-right editorial-plate reveal-delay-${Math.min(6, revealIndex + 1)}`,
		onMouseEnter: () => preloadNeighbors(safeIndex),
		onFocus: () => preloadNeighbors(safeIndex),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [hasMultiple && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute -top-1.5 -left-1.5 right-2 bottom-2 border border-[#C29B53]/35 bg-[#F4F1EB] dark:bg-[#1A1513] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `relative bg-white dark:bg-[#141110] border p-2.5 transition-colors ${isBranchMatch ? "border-[#C29B53]/55 hover:border-[#BF1C2C]/70" : "border-[#ECEBE8] dark:border-white/10 hover:border-[#C29B53]/70"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onPointerDown: handlePointerDown,
					onPointerUp: handlePointerUp,
					onPointerCancel: () => {
						swipeStartX.current = null;
					},
					onClick: openLightbox,
					role: "button",
					tabIndex: 0,
					onKeyDown: (e) => {
						if (e.key === "Enter" || e.key === " ") {
							e.preventDefault();
							openLightbox();
						} else if (hasMultiple && e.key === "ArrowLeft") {
							e.preventDefault();
							const nextIdx = (safeIndex + 1) % total;
							setSlideIndex(nextIdx);
							preloadNeighbors(nextIdx);
						} else if (hasMultiple && e.key === "ArrowRight") {
							e.preventDefault();
							const nextIdx = (safeIndex - 1 + total) % total;
							setSlideIndex(nextIdx);
							preloadNeighbors(nextIdx);
						}
					},
					"aria-label": `باز کردن آلبوم ${item.title} — تصویر ${toPersianDigits(safeIndex + 1)} از ${toPersianDigits(total)}`,
					className: "editorial-plate-media relative aspect-[16/10] w-full overflow-hidden bg-[#141414] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C] touch-pan-y select-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveImage, {
							src: activePhoto.src,
							alt: activePhoto.caption || item.title,
							width: 960,
							height: 600,
							aspectRatio: "16/10",
							sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px",
							referrerPolicy: "no-referrer",
							containerClassName: "w-full h-full",
							className: "w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
						}, activePhoto.src),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" }),
						hasMultiple && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute top-2.5 right-2.5 flex items-center gap-1.5 text-[11px] font-bold text-white/95 tabular-nums pointer-events-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Images, { className: "w-3.5 h-3.5 text-[#E5C787]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								toPersianDigits(safeIndex + 1),
								" / ",
								toPersianDigits(total)
							] })]
						}),
						hasMultiple && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handlePrev,
							"aria-label": "عکس قبلی آلبوم",
							className: "absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-[#BF1C2C] text-white border border-white/25 flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleNext,
							"aria-label": "عکس بعدی آلبوم",
							className: "absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-[#BF1C2C] text-white border border-white/25 flex items-center justify-center sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-200 cursor-pointer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4" })
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute bottom-2.5 right-3 left-3 flex items-center justify-between gap-3 pointer-events-none",
							children: [hasMultiple ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1 flex-1 max-w-[140px]",
								children: photos.map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-[2px] flex-1 transition-all duration-300 ${idx === safeIndex ? "bg-[#E5C787]" : "bg-white/35"}` }, idx))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-7 h-7 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-[#BF1C2C] transition-colors shrink-0",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-3.5 h-3.5" })
							})]
						})
					]
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
			className: "mt-3.5 pb-3.5 border-b border-[#ECEBE8] dark:border-white/10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-2 text-[11px] font-bold mb-1 tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[#525250] dark:text-[#B8B0A6]",
						children: [item.location, isBranchMatch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[#BF1C2C] dark:text-[#E04858]",
							children: [" ", "· شعبه منتخب"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[#9A7A3A] dark:text-[#E5C787] shrink-0",
						children: [
							"آلبوم ",
							plateNum,
							" · ",
							item.date
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					onClick: openLightbox,
					className: "text-[15px] sm:text-[15.5px] font-extrabold text-[#141414] dark:text-white group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors leading-[1.48] cursor-pointer",
					children: item.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-[12.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed",
					children: [item.category, hasMultiple && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: " · "
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "tabular-nums",
						children: [toPersianDigits(total), " تصویر"]
					})] })]
				}),
				item.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-[12px] text-[#6B6B68] dark:text-[#9E958C] leading-[1.7] line-clamp-2",
					children: item.description
				})
			]
		})]
	});
};
var Events = ({ onOpenLightbox }) => {
	const config = useSiteConfig();
	const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
	const { currentBranchInfo } = useBranchData();
	const cms = config.eventsCMS;
	const [branchFilter, setBranchFilter] = (0, import_react.useState)("all");
	const [isInViewport, setIsInViewport] = (0, import_react.useState)(false);
	const [isPlayingVideo, setIsPlayingVideo] = (0, import_react.useState)(false);
	const [isVideoMuted, setIsVideoMuted] = (0, import_react.useState)(true);
	const preloadedRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const isCompactMobile = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(max-width: 639px)").matches;
	const resolvedVideoPoster = cms.videoPosterImage && cms.videoPosterImage !== "IMG_0549_1100.webp" ? normalizePublicAssetUrl(cms.videoPosterImage) || cms.videoPosterImage : normalizePublicAssetUrl(isCompactMobile ? "IMG_0549_640.webp" : "IMG_0549_1100.webp");
	const directVideoUrl = (0, import_react.useMemo)(() => {
		const raw = (cms.videoEmbedUrl || "").trim();
		if (raw && /\.(mp4|webm|ogg)(\?.*)?$/i.test(raw)) return normalizePublicAssetUrl(raw) || raw;
		return "";
	}, [cms.videoEmbedUrl]);
	const sectionRef = useRevealOnScroll();
	const videoRef = (0, import_react.useRef)(null);
	const allItems = (0, import_react.useMemo)(() => cms.galleryItems || [], [cms.galleryItems]);
	const branchCounts = (0, import_react.useMemo)(() => {
		let kh = 0;
		let ab = 0;
		allItems.forEach((it) => {
			const b = resolveItemBranch(it);
			if (b === "khorramshahr" || b === "both") kh += 1;
			if (b === "abadan" || b === "both") ab += 1;
		});
		return {
			all: allItems.length,
			khorramshahr: kh,
			abadan: ab
		};
	}, [allItems]);
	const visibleGalleryItems = (0, import_react.useMemo)(() => {
		return [...branchFilter === "all" ? allItems : allItems.filter((it) => {
			const b = resolveItemBranch(it);
			return b === "both" || b === branchFilter;
		})].sort((a, b) => {
			return ((a.location || "").includes(currentBranchInfo.city) ? 0 : 1) - ((b.location || "").includes(currentBranchInfo.city) ? 0 : 1);
		});
	}, [
		allItems,
		branchFilter,
		currentBranchInfo.city
	]);
	(0, import_react.useEffect)(() => {
		if (!("IntersectionObserver" in window)) {
			setIsInViewport(true);
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					setIsInViewport(true);
					observer.disconnect();
				}
			});
		}, {
			rootMargin: "250px 0px",
			threshold: .01
		});
		if (sectionRef.current) observer.observe(sectionRef.current);
		return () => observer.disconnect();
	}, []);
	const handleOpenEventLightbox = () => {
		const featuredAlbum = allItems.find((it) => it.image === cms.featuredImage || it.title === cms.featuredTitle);
		const gallery = featuredAlbum ? resolveAlbumPhotos(featuredAlbum) : void 0;
		onOpenLightbox?.({
			src: cms.featuredImage || "IMG_0549_1600.webp",
			title: cms.featuredTitle,
			subtitle: `${cms.featuredDate} · ${cms.featuredLocation} · ${config.siteName}`,
			badge: cms.featuredBadge1,
			gallery,
			initialIndex: 0
		});
	};
	const handleOpenAlbumLightbox = (0, import_react.useCallback)((item, plateNum, startIndex) => {
		const gallery = resolveAlbumPhotos(item);
		onOpenLightbox?.({
			src: gallery[startIndex]?.src || item.image,
			title: item.title,
			subtitle: `${item.date} · ${item.location} · ${item.category}`,
			badge: `آلبوم ${plateNum} · آرشیو رسیتال‌های چنگ`,
			gallery,
			initialIndex: startIndex
		});
	}, [onOpenLightbox]);
	const toggleVideoPlay = () => {
		const vid = videoRef.current;
		if (!vid) return;
		if (vid.paused) vid.play().then(() => setIsPlayingVideo(true)).catch(() => {});
		else {
			vid.pause();
			setIsPlayingVideo(false);
		}
	};
	const toggleVideoMute = (e) => {
		e.stopPropagation();
		const vid = videoRef.current;
		if (!vid) return;
		vid.muted = !vid.muted;
		setIsVideoMuted(vid.muted);
	};
	const filterOptions = [
		{
			id: "all",
			label: "همه اجراها",
			count: branchCounts.all
		},
		{
			id: "khorramshahr",
			label: config.branches.khorramshahr.name || "شعبه خرمشهر",
			count: branchCounts.khorramshahr
		},
		{
			id: "abadan",
			label: config.branches.abadan.name || "شعبه آبادان",
			count: branchCounts.abadan
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref: sectionRef,
		id: "events",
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
									children: "۰۵ · صحنه و اجراها"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "editorial-rule hidden sm:inline-block w-10 h-px bg-[#C29B53]/70" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline text-[12px] text-[#525250] dark:text-[#B8B0A6]",
									children: cms.eyebrow
								})
							]
						}), isAdminLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openCmsTab("events"),
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ویرایش کنسرت‌ها و آلبوم‌ها" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-8 text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-[26px] sm:text-[36px] lg:text-[46px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.35] sm:leading-[1.22] lg:leading-[1.18] [text-wrap:balance]",
								children: [
									cms.titleLine1,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#BF1C2C] dark:text-[#E04858]",
										children: cms.titleAccent
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-4 text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85] sm:leading-[1.78]",
								children: cms.description
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "mb-16 sm:mb-20 lg:mb-24",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
						className: "group editorial-plate reveal-delay-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleOpenEventLightbox,
							className: "block w-full text-right bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 sm:p-3 transition-colors hover:border-[#C29B53]/70 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]",
							"aria-label": `بزرگ‌نمایی ${cms.featuredTitle}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "editorial-plate-media aspect-[16/8.5] sm:aspect-[16/7] w-full overflow-hidden bg-[#141414] relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveImage, {
										src: cms.featuredImage || "IMG_0549_1600.webp",
										alt: cms.featuredTitle,
										width: 1600,
										height: 765,
										sizes: "(max-width: 640px) 94vw, (max-width: 1024px) 94vw, 1296px",
										referrerPolicy: "no-referrer",
										rootMargin: "250px 0px",
										containerClassName: "w-full h-full",
										className: "w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute bottom-3.5 right-4 left-4 flex items-center justify-between text-[12px] text-white/95 font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"برنامه ویژه فصل ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											" ",
											cms.featuredBadge2
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 h-8 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#BF1C2C] transition-colors",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-4 h-4" })
										})]
									})
								]
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "reveal-on-scroll reveal-delay-2 mt-6 pt-6 pb-7 border-b border-[#ECEBE8] dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start lg:items-center text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-4 lg:border-l lg:border-[#ECEBE8] dark:lg:border-white/10 lg:pl-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787] mb-1",
									children: cms.featuredBadge1
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[22px] sm:text-[26px] font-black text-[#BF1C2C] dark:text-[#E04858] leading-tight tabular-nums",
									children: cms.featuredDate
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#525250] dark:text-[#B8B0A6]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cms.featuredLocation })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[20px] sm:text-[24px] font-black text-[#141414] dark:text-white leading-[1.4] mb-2 hover:text-[#BF1C2C] dark:hover:text-[#E04858] cursor-pointer transition-colors [text-wrap:balance]",
								onClick: handleOpenEventLightbox,
								children: cms.featuredTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85]",
								children: cms.featuredDescription
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "reveal-on-scroll flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-5 border-b border-[#ECEBE8] dark:border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1.5",
							children: cms.galleryEyebrow
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-[22px] sm:text-[28px] lg:text-[32px] font-black text-[#141414] dark:text-white leading-[1.3]",
							children: cms.galleryTitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-[13px] text-[#525250] dark:text-[#B8B0A6]",
							children: cms.gallerySubtitle || "عکس‌های هر کنسرت را با دکمه یا کشیدن انگشت ورق بزنید و برای نمای کامل روی آن بزنید."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": "فیلتر آلبوم‌های کنسرت بر اساس شعبه",
						className: "flex items-center gap-5 border-b border-transparent overflow-x-auto pb-0.5 shrink-0",
						children: filterOptions.map((opt) => {
							const isActive = branchFilter === opt.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": isActive,
								onClick: () => setBranchFilter(opt.id),
								className: `relative pb-2 text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${isActive ? "text-[#BF1C2C] dark:text-[#E5C787]" : "text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mr-1.5 text-[11px] opacity-75 tabular-nums",
										children: [
											"(",
											toPersianDigits(opt.count),
											")"
										]
									}),
									isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
										layoutId: "events-branch-underline",
										className: "absolute bottom-0 right-0 left-0 h-[2px] bg-[#BF1C2C] dark:bg-[#E5C787]",
										transition: {
											duration: .25,
											ease: [
												.16,
												1,
												.3,
												1
											]
										}
									})
								]
							}, opt.id);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "lg:col-span-5 group lg:sticky lg:top-28 editorial-plate reveal-delay-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 sm:p-3 transition-colors hover:border-[#C29B53]/70",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onClick: toggleVideoPlay,
								role: "button",
								tabIndex: 0,
								onKeyDown: (e) => {
									if (e.key === "Enter" || e.key === " ") {
										e.preventDefault();
										toggleVideoPlay();
									}
								},
								className: "relative aspect-[16/10] sm:aspect-[4/3] w-full bg-[#141414] overflow-hidden cursor-pointer",
								children: [
									isInViewport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
										ref: videoRef,
										poster: resolvedVideoPoster,
										muted: isVideoMuted,
										loop: true,
										playsInline: true,
										preload: "metadata",
										onPlay: () => setIsPlayingVideo(true),
										onPause: () => setIsPlayingVideo(false),
										className: "w-full h-full object-cover",
										children: directVideoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", { src: directVideoUrl }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
											src: normalizePublicAssetUrl("chang_hero_video.webm"),
											type: "video/webm"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("source", {
											src: normalizePublicAssetUrl("chang_hero_video.mp4"),
											type: "video/mp4"
										})] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: toggleVideoMute,
										className: "absolute top-3 left-3 w-9 h-9 rounded-full bg-black/75 hover:bg-black/95 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer z-20",
										"aria-label": isVideoMuted ? "پخش صدای ویدیو" : "قطع صدای ویدیو",
										children: isVideoMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "w-4 h-4 text-white/85" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-4 h-4 text-[#E5C787]" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-0 flex items-center justify-center pointer-events-none",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-14 h-14 rounded-full bg-[#BF1C2C] text-white flex items-center justify-center shadow-lg transition-transform duration-300 ${isPlayingVideo ? "scale-90 opacity-75 group-hover:opacity-100" : "scale-100 group-hover:scale-105"}`,
											children: isPlayingVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "w-6 h-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "w-6 h-6 translate-x-0.5" })
										})
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
							className: "mt-4 pb-4 border-b border-[#ECEBE8] dark:border-white/10 text-right",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 text-[11.5px] font-bold mb-1.5 tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#BF1C2C] dark:text-[#E04858]",
										children: cms.videoBadge
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#9A7A3A] dark:text-[#E5C787]",
										children: cms.videoDuration
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-[17px] font-extrabold text-[#141414] dark:text-white mb-1 leading-[1.45]",
									children: cms.videoTitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[13.5px] text-[#525250] dark:text-[#B8B0A6] leading-[1.82]",
									children: cms.videoSubtitle
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10",
						children: visibleGalleryItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2 py-12 text-center border border-dashed border-[#ECEBE8] dark:border-white/15",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14px] font-bold text-[#525250] dark:text-[#B8B0A6]",
								children: "هنوز آلبومی برای این شعبه ثبت نشده است."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setBranchFilter("all"),
								className: "mt-3 text-[13px] font-bold text-[#BF1C2C] dark:text-[#E5C787] hover:underline cursor-pointer",
								children: "نمایش همه اجراها"
							})]
						}) : visibleGalleryItems.map((item, idx) => {
							const isBranchMatch = (item.location || "").includes(currentBranchInfo.city);
							const plateNum = toPersianDigits(idx + 1);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConcertAlbumCard, {
								item,
								plateNum,
								isBranchMatch,
								revealIndex: idx,
								preloadedRef,
								onOpenAlbum: handleOpenAlbumLightbox
							}, item.id || idx);
						})
					})]
				})] })
			]
		})
	});
};
//#endregion
export { Events };
