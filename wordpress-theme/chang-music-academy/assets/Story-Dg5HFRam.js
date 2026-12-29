import "./rolldown-runtime-7_rZTKki.js";
import { Et as require_react, J as HeartHandshake, _ as Settings2, t as ZoomIn } from "./icons-vendor-0J5S00vq.js";
import { t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
import { c as useSiteConfig, l as useSiteConfigActions, n as useRevealOnScroll, r as ResponsiveImage } from "./index-Baxv0GSD.js";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var PERSIAN_INDICES = [
	"۰۱",
	"۰۲",
	"۰۳",
	"۰۴",
	"۰۵",
	"۰۶"
];
var ARCHIVE_PLATES = {
	hall: "images/story-archive-hall.webp",
	manuscript: "images/story-archive-manuscript.webp",
	ensemble: "images/story-archive-ensemble.webp"
};
var Story = ({ onOpenLightbox }) => {
	const config = useSiteConfig();
	const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
	const cms = config.storyCMS;
	const sectionRef = useRevealOnScroll();
	const primaryImageSrc = cms.mainImage && cms.mainImage !== "story_instruments.webp" ? cms.mainImage : ARCHIVE_PLATES.hall;
	const plate2ImageSrc = cms.plate2Image?.trim() || ARCHIVE_PLATES.manuscript;
	const plate2Caption = cms.plate2Caption?.trim() || "دست‌نویس نت، مترونوم برنجی و مضراب چوبی";
	const plate3ImageSrc = cms.plate3Image?.trim() || ARCHIVE_PLATES.ensemble;
	const primaryCaption = cms.imageCaptionTitle?.trim() || "بازسازی تصویری پلاتوی مرکزی، پیانو دیواری و سازهای ایرانی";
	const ensembleCaption = cms.imageCaptionSub?.trim() || "نشست تمرین همنوازی استاد و هنرجویان در تالار آکوستیک آموزشگاه موسیقی چنگ";
	const eraStart = cms.eraStart?.trim() || "۱۳۸۵";
	const eraEnd = cms.eraEnd?.trim() || "۱۴۰۴";
	const eraCaption = cms.eraCaption?.trim() || "گاه‌شمار رسمی آموزش موسیقی · خرمشهر و آبادان";
	const pullQuote = cms.pullQuote?.trim() || "موسیقی در چنگ تنها نواختن نت نیست؛ تربیت گوش، صبر و حافظه فرهنگی یک نسل است.";
	const pullQuoteAuthor = cms.pullQuoteAuthor?.trim() || "منش آموزشی آکادمی چنگ از نخستین روز تأسیس";
	const commitmentTitle = cms.commitmentTitle?.trim() || "تعهد مستمر به اصالت آموزش";
	const openPlate = (src, title, subtitle, badge) => {
		onOpenLightbox?.({
			src,
			title,
			subtitle,
			badge
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "story",
		ref: sectionRef,
		className: "py-14 sm:py-20 lg:py-24 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-x-clip",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "reveal-on-scroll pb-8 sm:pb-10 lg:pb-12 mb-10 sm:mb-14 lg:mb-16 border-b border-[#ECEBE8] dark:border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] tabular-nums",
									children: "۰۳ · پیشینه و آرشیو"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "editorial-rule reveal-delay-1 hidden sm:inline-block w-10 h-px bg-[#C29B53]/70" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline text-[12px] text-[#525250] dark:text-[#B8B0A6]",
									children: cms.eyebrow
								})
							]
						}), isAdminLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openCmsTab("story"),
							className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ویرایش پیشینه و تایم‌لاین" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-8 text-right",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-[26px] sm:text-[36px] lg:text-[48px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.35] sm:leading-[1.22] lg:leading-[1.16] [text-wrap:balance]",
								children: [
									cms.titleLine1,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#BF1C2C] dark:text-[#E04858]",
										children: cms.titleAccent
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-4 text-right border-t border-[#ECEBE8] dark:border-white/10 pt-5 lg:border-t-0 lg:pt-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-end gap-3.5 tabular-nums text-[#141414] dark:text-[#f5f0ea]",
								dir: "ltr",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[28px] sm:text-[34px] font-black leading-none",
										children: eraStart
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-9 h-[1.5px] bg-[#C29B53]" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[28px] sm:text-[34px] font-black leading-none text-[#BF1C2C] dark:text-[#E04858]",
										children: eraEnd
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2.5 text-[12px] text-[#525250] dark:text-[#B8B0A6]",
								children: eraCaption
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "lg:col-span-5 text-right reveal-on-scroll reveal-delay-1 lg:sticky lg:top-28",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787] mb-3.5",
								children: "یادداشت بنیان‌گذاری · آرشیو آموزشی چنگ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[16px] sm:text-[18.5px] lg:text-[19.5px] text-[#141414] dark:text-[#f5f0ea] font-bold leading-[1.9] sm:leading-[1.82] mb-5 max-w-[54ch]",
								children: cms.leadParagraph
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14.5px] sm:text-[15.5px] text-[#525250] dark:text-[#B8B0A6] leading-[1.95] sm:leading-[1.88] mb-8 max-w-[56ch]",
								children: cms.secondParagraph
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
								className: "my-8 py-6 border-t border-b border-[#ECEBE8] dark:border-white/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[17px] sm:text-[20px] font-extrabold text-[#141414] dark:text-[#f5f0ea] leading-[1.72] [text-wrap:balance]",
									children: [
										"«",
										pullQuote,
										"»"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
									className: "mt-3 text-[12px] text-[#525250] dark:text-[#B8B0A6] flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-5 h-px bg-[#BF1C2C] dark:bg-[#E04858]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: pullQuoteAuthor })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 divide-x divide-x-reverse divide-[#ECEBE8] dark:divide-white/10 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pl-3 sm:pl-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[22px] sm:text-[26px] font-black tabular-nums text-[#141414] dark:text-white leading-tight",
											children: "۱۳۸۵"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 text-[11.5px] sm:text-[12px] text-[#525250] dark:text-[#B8B0A6]",
											children: "سال بنیان‌گذاری"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-3 sm:px-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[22px] sm:text-[26px] font-black tabular-nums text-[#BF1C2C] dark:text-[#E04858] leading-tight",
											children: "۲ شعبه"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 text-[11.5px] sm:text-[12px] text-[#525250] dark:text-[#B8B0A6]",
											children: "خرمشهر و آبادان"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "pr-3 sm:pr-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[22px] sm:text-[26px] font-black tabular-nums text-[#141414] dark:text-white leading-tight",
											children: "۱۹ سال"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 text-[11.5px] sm:text-[12px] text-[#525250] dark:text-[#B8B0A6]",
											children: "تداوم رسمی"
										})]
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-7 reveal-on-scroll",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-start",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
									className: "sm:col-span-7 group editorial-plate reveal-delay-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openPlate(primaryImageSrc, primaryCaption, "نسخه ترمیم‌شده از فضای کلاس‌های کلاسیک و سنتی آموزشگاه موسیقی چنگ", "لوح ۰۱ · آرشیو چنگ"),
										className: "block w-full text-right bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 sm:p-3 transition-colors hover:border-[#C29B53]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]",
										"aria-label": `بزرگ‌نمایی ${primaryCaption}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "editorial-plate-media relative aspect-[3/4] overflow-hidden bg-[#1C1814]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveImage, {
												src: primaryImageSrc,
												alt: primaryCaption,
												width: 900,
												height: 1200,
												aspectRatio: "3/4",
												sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 54vw, 440px",
												containerClassName: "w-full h-full",
												className: "w-full h-full object-cover sepia-[0.08] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute bottom-3 left-3 w-8 h-8 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-4 h-4" })
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
										className: "mt-3 flex items-baseline justify-between gap-4 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5 text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[12.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed",
											children: primaryCaption
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-[#BF1C2C] dark:text-[#E04858] tabular-nums shrink-0",
											children: "لوح ۰۱"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-5 flex flex-col gap-6 sm:pt-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
										className: "group editorial-plate reveal-delay-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => openPlate(plate2ImageSrc, plate2Caption, "جزئیات آرشیوی از ابزار آموزش کلاسیک و ردیف‌نوازی در کلاس‌های نخستین چنگ", "لوح ۰۲ · آرشیو ابزار"),
											className: "block w-full text-right bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 transition-colors hover:border-[#C29B53]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]",
											"aria-label": `بزرگ‌نمایی ${plate2Caption}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "editorial-plate-media relative aspect-[4/3] overflow-hidden bg-[#1C1814]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveImage, {
													src: plate2ImageSrc,
													alt: plate2Caption,
													width: 960,
													height: 720,
													aspectRatio: "4/3",
													sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 38vw, 320px",
													containerClassName: "w-full h-full",
													className: "w-full h-full object-cover sepia-[0.06] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "absolute bottom-2.5 left-2.5 w-7 h-7 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300",
													"aria-hidden": "true",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-3.5 h-3.5" })
												})]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
											className: "mt-2.5 flex items-baseline justify-between gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2 text-right",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[12px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed",
												children: plate2Caption
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787] tabular-nums shrink-0",
												children: "لوح ۰۲"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
										className: "divide-y divide-[#ECEBE8] dark:divide-white/10 border-t border-b border-[#ECEBE8] dark:border-white/10 text-[12.5px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-2.5 flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-[#525250] dark:text-[#B8B0A6]",
													children: "محدوده فعالیت"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "font-bold text-[#141414] dark:text-[#f5f0ea]",
													children: "خرمشهر و آبادان"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-2.5 flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-[#525250] dark:text-[#B8B0A6]",
													children: "اسناد تصویری"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "font-bold text-[#141414] dark:text-[#f5f0ea] tabular-nums",
													children: "ترمیم‌شده · ۱۳۸۵—۱۴۰۴"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "py-2.5 flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
													className: "text-[#525250] dark:text-[#B8B0A6]",
													children: "مجوز آموزشی"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "font-bold text-[#141414] dark:text-[#f5f0ea]",
													children: "فرهنگ و ارشاد اسلامی"
												})]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
									className: "sm:col-span-12 group pt-1 editorial-plate reveal-delay-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => openPlate(plate3ImageSrc, "نشست همنوازی سنتی در تالار آکوستیک چنگ", ensembleCaption, "لوح ۰۳ · آرشیو همنوازی"),
										className: "block w-full text-right bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 p-2.5 sm:p-3 transition-colors hover:border-[#C29B53]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]",
										"aria-label": "بزرگ‌نمایی نشست همنوازی سنتی چنگ",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "editorial-plate-media relative aspect-[16/9] overflow-hidden bg-[#1C1814]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveImage, {
												src: plate3ImageSrc,
												alt: ensembleCaption,
												width: 1280,
												height: 720,
												aspectRatio: "16/9",
												sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 92vw, 760px",
												containerClassName: "w-full h-full",
												className: "w-full h-full object-cover object-center sepia-[0.06] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute bottom-3 left-3 w-8 h-8 rounded-full bg-[#141414]/80 text-[#FCFCFB] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "w-4 h-4" })
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
										className: "mt-3 flex items-baseline justify-between gap-4 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5 text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[12.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed",
											children: ensembleCaption
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold text-[#BF1C2C] dark:text-[#E04858] tabular-nums shrink-0",
											children: "لوح ۰۳"
										})]
									})]
								})
							]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-16 sm:mt-20 lg:mt-24 pt-12 sm:pt-14 border-t border-[#ECEBE8] dark:border-white/10 reveal-on-scroll reveal-delay-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-2",
							children: cms.timelineEyebrow || "خط زمانی و نقاط عطف"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-[22px] sm:text-[28px] lg:text-[32px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.35] [text-wrap:balance]",
							children: cms.timelineTitle
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[13px] sm:text-[13.5px] text-[#525250] dark:text-[#B8B0A6] max-w-[44ch] text-right",
							children: "مرور چهار نقطه عطف از آغاز فعالیت در خرمشهر تا شکل‌گیری دو شعبه تخصصی"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10",
						children: cms.timeline.map((step, idx) => {
							const isCrimson = idx % 2 === 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: `group relative pt-5 border-t border-[#ECEBE8] dark:border-white/10 text-right reveal-on-scroll reveal-delay-${Math.min(6, idx + 1)}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: `editorial-rule reveal-delay-${Math.min(6, idx + 1)} absolute -top-[1px] right-0 h-[2px] w-10 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-20 ${isCrimson ? "bg-[#BF1C2C] dark:bg-[#E04858]" : "bg-[#C29B53] dark:bg-[#E5C787]"}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between gap-2 mb-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[30px] sm:text-[34px] font-black tabular-nums leading-none ${isCrimson ? "text-[#141414] dark:text-[#f5f0ea]" : "text-[#141414] dark:text-[#f5f0ea]"}`,
											children: step.year
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-bold tabular-nums text-[#525250]/80 dark:text-[#B8B0A6]/80",
											children: ["فصل ", PERSIAN_INDICES[idx] || idx + 1]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-[15.5px] sm:text-[16px] font-extrabold text-[#141414] dark:text-white leading-[1.52] mb-2",
										children: step.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[13.5px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85]",
										children: step.desc
									})
								]
							}, step.id || idx);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-14 sm:mt-16 pt-8 pb-8 border-t border-b border-[#ECEBE8] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 reveal-on-scroll reveal-delay-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start sm:items-center gap-4 text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "w-11 h-11 rounded-full border border-[#ECEBE8] dark:border-white/15 bg-white dark:bg-[#141110] flex items-center justify-center shrink-0 text-[#BF1C2C] dark:text-[#E04858]",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeartHandshake, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-[15px] sm:text-[16px] font-extrabold text-[#141414] dark:text-white",
							children: commitmentTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[13.5px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed mt-0.5",
							children: cms.timelineSubtitle
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[12px] font-bold text-[#9A7A3A] dark:text-[#E5C787] tabular-nums text-right shrink-0",
						children: "چنگ · خرمشهر / آبادان"
					})]
				})
			]
		})
	});
};
//#endregion
export { Story };
