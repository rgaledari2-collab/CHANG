import { a as __toESM } from "./rolldown-runtime-7_rZTKki.js";
import { C as Receipt, Et as require_react, L as MapPin, Tt as ArrowLeft, X as GraduationCap, ct as CreditCard, dt as Clock, ft as CircleCheck, h as ShieldCheck, xt as CalendarCheck } from "./icons-vendor-0J5S00vq.js";
import { t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
import { c as useSiteConfig, f as motion, p as AnimatePresence, s as useBranchData, t as BranchSwitcher } from "./index-Baxv0GSD.js";
//#region src/components/PaymentGatewayHall.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PaymentGatewayHall = ({ onOpenPayment }) => {
	const config = useSiteConfig();
	const { activeBranch, setActiveBranch, branchCourses, khorramshahrCourses, abadanCourses, currentBranchInfo } = useBranchData();
	const [gatewayMode, setGatewayMode] = (0, import_react.useState)("tuition");
	const [selectedCourseId, setSelectedCourseId] = (0, import_react.useState)("");
	const [receipts, setReceipts] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		try {
			const saved = JSON.parse(localStorage.getItem("chang_payment_receipts") || "[]");
			if (Array.isArray(saved)) setReceipts(saved.slice(0, 5));
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		if (branchCourses.length > 0) {
			if (!branchCourses.some((c) => c.id === selectedCourseId)) setSelectedCourseId(branchCourses[0].id);
		}
	}, [branchCourses, selectedCourseId]);
	const placementFee = config.pricing?.placementDeposit || 15e4;
	const branchLabel = currentBranchInfo?.name || (activeBranch === "abadan" ? "شعبه آبادان" : "شعبه خرمشهر");
	const payCms = config.paymentCMS;
	const selectedCourse = branchCourses.find((c) => c.id === selectedCourseId) || branchCourses[0];
	const handleStartPlacementPayment = () => {
		onOpenPayment(selectedCourse || {
			id: `placement-${activeBranch}`,
			title: `تعیین سطح حضوری (${branchLabel})`,
			category: "مشاوره و تعیین سطح",
			branch: activeBranch,
			shortDesc: `رزرو نوبت تعیین سطح حضوری در ${branchLabel}`,
			description: `رزرو نوبت تعیین سطح حضوری در ${branchLabel}`,
			image: "images/course-piano.webp",
			tuitionFee: placementFee,
			sessionCount: 1,
			ageGroup: "همه سنین",
			instrumentType: "keyboard",
			level: "تعیین سطح",
			milestones: [],
			bullets: [],
			audience: "همه سنین",
			instruments: [],
			syllabus: []
		}, "placement_deposit");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "gateway",
		className: "py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-x-clip",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: payCms?.eyebrow || "پرداخت آنلاین رسمی · دو شعبه آبادان و خرمشهر" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-[22px] sm:text-[30px] lg:text-[36px] font-black leading-[1.45] sm:leading-[1.32] lg:leading-[1.24] [text-wrap:balance]",
								children: [
									payCms?.titleLine1 || "پرداخت آنلاین",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#BF1C2C] dark:text-[#E04858] underline decoration-[#C29B53] decoration-[3px] underline-offset-8",
										children: payCms?.titleAccent || "شهریه و رزرو"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] mt-3.5 leading-[1.85] sm:leading-[1.72]",
								children: payCms?.description || "ابتدا شعبه خود را انتخاب کنید، سپس می‌توانید شهریه ترم دوره‌های همان شعبه یا بیعانه رزرو جلسه تعیین سطح را به‌صورت آنلاین پرداخت نمایید."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 px-4 py-2.5 rounded-xl shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "صدور آنی کد پیگیری و رسید رسمی" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BranchSwitcher, {
					activeBranch,
					onBranchChange: setActiveBranch,
					khorramshahrCount: khorramshahrCourses.length,
					abadanCount: abadanCourses.length,
					countUnitLabel: "دوره",
					khorramshahrDescription: config.coursesCMS.khorramshahrBio,
					abadanDescription: config.coursesCMS.abadanBio,
					sectionLabel: "پرداخت آنلاین"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex w-full sm:w-auto sm:inline-flex p-1.5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 mb-8 gap-1.5",
					children: [{
						id: "tuition",
						label: "پرداخت شهریه ترم",
						icon: GraduationCap
					}, {
						id: "placement_deposit",
						label: "رزرو تعیین سطح حضوری",
						icon: CalendarCheck
					}].map((tab) => {
						const Icon = tab.icon;
						const isActive = gatewayMode === tab.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setGatewayMode(tab.id),
							className: `relative flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-5 py-2.5 rounded-xl text-[11.5px] sm:text-[14px] font-bold text-center leading-snug transition-colors cursor-pointer ${isActive ? "text-white" : "text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white"}`,
							children: [
								isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									layoutId: "gateway-mode-pill",
									transition: {
										type: "spring",
										stiffness: 420,
										damping: 34
									},
									className: "absolute inset-0 rounded-xl bg-[#141414] dark:bg-[#BF1C2C]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "relative z-10 w-4 h-4 shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "relative z-10",
									children: tab.label
								})
							]
						}, tab.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: gatewayMode === "tuition" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							y: 12
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -8
						},
						transition: {
							duration: .28,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5",
						children: branchCourses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] dark:hover:border-[#E04858] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.06)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2 text-[11px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: course.category }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#525250] dark:text-[#B8B0A6]",
											children: branchLabel
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-[18px] font-black text-[#141414] dark:text-[#f5f0ea] mb-1.5",
										children: course.title
									}),
									course.instructorName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[12.5px] text-[#525250] dark:text-[#B8B0A6]",
										children: ["مدرس: ", course.instructorName]
									}),
									course.branchSchedule && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 text-[12px] text-[#525250] dark:text-[#B8B0A6] mt-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-[#C29B53] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: course.branchSchedule })]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-4 border-t border-[#ECEBE8] dark:border-white/10 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] text-[#525250] dark:text-[#B8B0A6] block",
										children: [
											"شهریه ",
											(course.sessionCount || 10).toLocaleString("fa-IR"),
											" جلسه"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[17px] font-black text-[#141414] dark:text-[#f5f0ea] tabular-nums",
										children: [
											(course.tuitionFee || 245e4).toLocaleString("fa-IR"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-normal text-[#525250] dark:text-[#B8B0A6]",
												children: "تومان"
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onOpenPayment(course, "tuition"),
									className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] active:scale-97 text-white text-[12.5px] font-bold transition-all cursor-pointer whitespace-nowrap shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "پرداخت شهریه" })]
								})]
							})]
						}, course.id))
					}, `tuition-${activeBranch}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 12
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -8
						},
						transition: {
							duration: .28,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-7 text-right space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-2 text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										branchLabel,
										" — ",
										currentBranchInfo.address
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-xl sm:text-2xl font-black text-[#141414] dark:text-[#f5f0ea]",
									children: ["رزرو آنلاین جلسه معارفه و تعیین سطح در ", branchLabel]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed",
									children: payCms?.placementDesc || "مبلغ بیعانه تعیین سطح پس از ثبت‌نام قطعی به‌طور کامل از شهریه ترم اول شما کسر می‌شود. ساز یا دوره مدنظرتان را انتخاب کنید و مبلغ را آنلاین پرداخت کنید."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-md pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										htmlFor: "gateway-course-select",
										className: "block text-[12px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-2",
										children: ["انتخاب دوره یا ساز در ", branchLabel]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										id: "gateway-course-select",
										value: selectedCourseId,
										onChange: (e) => setSelectedCourseId(e.target.value),
										className: "w-full px-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] focus:outline-none text-[14px] font-bold text-[#141414] dark:text-[#f5f0ea]",
										children: branchCourses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: c.id,
											children: c.title
										}, c.id))
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-5 bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 rounded-2xl p-6 text-right space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-[#ECEBE8] dark:border-white/10 pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[13px] font-bold text-[#525250] dark:text-[#B8B0A6]",
										children: "بیعانه رزرو تعیین سطح"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-2xl font-black text-[#141414] dark:text-[#f5f0ea] tabular-nums",
										children: [
											placementFee.toLocaleString("fa-IR"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[12px] font-normal text-[#525250] dark:text-[#B8B0A6]",
												children: "تومان"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "space-y-2 text-[13px] text-[#525250] dark:text-[#B8B0A6]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#BF1C2C] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قابل کسر کامل از شهریه ترم نخست" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#BF1C2C] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ارزیابی شنیداری و فیزیک دست توسط استاد شعبه" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#BF1C2C] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "صدور رسید دیجیتال و کد پیگیری آنی" })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleStartPlacementPayment,
									className: "w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] active:scale-98 text-white text-[14px] font-bold transition-all cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ادامه و پرداخت آنلاین" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })
									]
								})
							]
						})]
					}, `placement-${activeBranch}`)
				}),
				receipts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 pt-8 border-t border-[#ECEBE8] dark:border-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-[14px] font-black text-[#141414] dark:text-[#f5f0ea] mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "سوابق پرداخت‌های اخیر در این دستگاه" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3",
						children: receipts.map((rec, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-4 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 text-right flex flex-col gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[12px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#141414] dark:text-[#f5f0ea] truncate",
									children: rec.courseTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#BF1C2C] dark:text-[#E04858] font-mono font-bold tabular-nums shrink-0 mr-2",
									children: rec.trackingCode
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[11.5px] text-[#525250] dark:text-[#B8B0A6]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									rec.branch || branchLabel,
									" · ",
									rec.date
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-bold text-[#141414] dark:text-[#f5f0ea] tabular-nums",
									children: [Number(rec.amount || 0).toLocaleString("fa-IR"), " تومان"]
								})]
							})]
						}, rec.refId || idx))
					})]
				})
			]
		})
	});
};
//#endregion
export { PaymentGatewayHall };
