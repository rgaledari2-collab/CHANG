import { a as __toESM } from "./rolldown-runtime-7_rZTKki.js";
import { D as Phone, Et as require_react, H as Instagram, L as MapPin, M as Music2, O as PhoneCall, P as MessageSquare, St as Building2, Tt as ArrowLeft, _ as Settings2, bt as Calendar, ct as CreditCard, dt as Clock, ft as CircleCheck, h as ShieldCheck, mt as CircleAlert, o as User, v as Send, wt as ArrowUpRight, xt as CalendarCheck } from "./icons-vendor-0J5S00vq.js";
import { t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
import { c as useSiteConfig, d as COURSES_DATA, l as useSiteConfigActions, s as useBranchData, u as isWordPressConnected } from "./index-Baxv0GSD.js";
//#region src/components/ContactForm.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var ContactForm = ({ selectedCourse, onOpenPayment }) => {
	const config = useSiteConfig();
	const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
	const { activeBranch, setActiveBranch, currentBranchInfo } = useBranchData();
	const { phone: configPhone, phoneDisplay, workingHours, branches, contactCMS } = config;
	const availableCourses = config.courses && config.courses.length > 0 ? config.courses : COURSES_DATA;
	const [activeTab, setActiveTab] = (0, import_react.useState)("registration");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [course, setCourse] = (0, import_react.useState)(selectedCourse || "");
	const [studentAge, setStudentAge] = (0, import_react.useState)("");
	const [preferredBranch, setPreferredBranch] = (0, import_react.useState)(activeBranch);
	const [message, setMessage] = (0, import_react.useState)("");
	const [paymentChoice, setPaymentChoice] = (0, import_react.useState)("tuition");
	const [nameError, setNameError] = (0, import_react.useState)("");
	const [phoneError, setPhoneError] = (0, import_react.useState)("");
	const [formStatus, setFormStatus] = (0, import_react.useState)(null);
	const [isSubmitting, setIsSubmitting] = (0, import_react.useState)(false);
	const nameInputRef = (0, import_react.useRef)(null);
	const phoneInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setPreferredBranch(activeBranch);
	}, [activeBranch]);
	(0, import_react.useEffect)(() => {
		if (selectedCourse) setCourse(selectedCourse);
	}, [selectedCourse]);
	const toEnglishDigits = (str) => {
		return str.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString()).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d).toString());
	};
	const cleanWaPhone = toEnglishDigits(configPhone).replace(/\D/g, "").replace(/^0/, "98");
	const branchCourses = availableCourses.filter((c) => !c.branch || c.branch === "both" || c.branch === preferredBranch);
	const otherBranchCourses = availableCourses.filter((c) => c.branch && c.branch !== "both" && c.branch !== preferredBranch);
	const selectedCourseObj = availableCourses.find((c) => c.title === course) || branchCourses[0] || availableCourses[0];
	const placementDepositAmount = config.pricing?.placementDeposit || 15e4;
	const activeTuitionAmount = selectedCourseObj?.tuitionFee || config.pricing?.regularTuition || 245e4;
	const activeSessionCount = selectedCourseObj?.sessionCount || 10;
	const handleBranchChange = (branch) => {
		setPreferredBranch(branch);
		setActiveBranch(branch);
		if (course) {
			const currentObj = availableCourses.find((c) => c.title === course);
			if (currentObj && currentObj.branch && currentObj.branch !== "both" && currentObj.branch !== branch) setCourse("");
		}
	};
	const orderedBranches = preferredBranch === "abadan" ? ["abadan", "khorramshahr"] : ["khorramshahr", "abadan"];
	const handleSubmit = (e) => {
		e.preventDefault();
		setNameError("");
		setPhoneError("");
		setFormStatus(null);
		let hasError = false;
		if (!fullName.trim()) {
			setNameError("لطفاً نام و نام‌خانوادگی خود را وارد کنید.");
			hasError = true;
			nameInputRef.current?.focus();
		}
		const normalizedPhone = toEnglishDigits(phone.trim()).replace(/\s|-/g, "");
		const phonePattern = /^09\d{9}$/;
		if (!phone.trim()) {
			setPhoneError("لطفاً شماره موبایل را وارد کنید.");
			if (!hasError) {
				hasError = true;
				phoneInputRef.current?.focus();
			}
		} else if (!phonePattern.test(normalizedPhone)) {
			setPhoneError("شماره موبایل نامعتبر است. نمونه صحیح: ۰۹۳۵۹۳۵۲۷۳۸");
			if (!hasError) {
				hasError = true;
				phoneInputRef.current?.focus();
			}
		}
		if (hasError) return;
		setIsSubmitting(true);
		const branchName = preferredBranch === "abadan" ? branches.abadan.name : branches.khorramshahr.name;
		const leadPayload = {
			fullName: fullName.trim(),
			phone: normalizedPhone,
			course: course || "مشاوره و تعیین سطح کلی",
			studentAge,
			preferredBranch,
			type: activeTab,
			paymentChoice,
			message: message.trim(),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		try {
			const storedLeads = JSON.parse(localStorage.getItem("chang_consultation_leads") || "[]");
			storedLeads.push(leadPayload);
			localStorage.setItem("chang_consultation_leads", JSON.stringify(storedLeads));
		} catch {}
		if (isWordPressConnected()) try {
			const wpLeadsEndpoint = typeof window !== "undefined" && window.CHANG_WP_LEADS_URL ? window.CHANG_WP_LEADS_URL : "/wp-json/chang/v1/leads";
			fetch(wpLeadsEndpoint, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(leadPayload)
			}).catch(() => {});
		} catch {}
		setTimeout(() => {
			setIsSubmitting(false);
			if (paymentChoice !== "none" && onOpenPayment && selectedCourseObj) {
				setFormStatus({
					success: true,
					text: `اطلاعات هنرجو ${fullName.trim()} با موفقیت ثبت شد. در حال انتقال به صفحه پرداخت آنلاین جهت ${paymentChoice === "tuition" ? "پرداخت شهریه دوره" : "واریز بیعانه رزرو نوبت تعیین سطح"}...`,
					isPaymentTriggered: true
				});
				setTimeout(() => {
					onOpenPayment(selectedCourseObj, paymentChoice);
				}, 600);
			} else setFormStatus({
				success: true,
				text: `درخواست ${activeTab === "registration" ? "رزرو کلاس و پیش‌ثبت‌نام" : "مشاوره و تعیین سطح"} برای ${fullName.trim()} جهت ${branchName} (${course || "تعیین سطح کلی"}) با موفقیت ثبت گردید. کارشناسان آموزشگاه به زودی با شما تماس خواهند گرفت.`
			});
			setFullName("");
			setPhone("");
			setStudentAge("");
			setMessage("");
		}, 600);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] transition-colors overflow-x-clip",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5 text-right",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]",
								children: ["۰۶ · ", contactCMS.eyebrow]
							}), isAdminLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openCmsTab("contact"),
								className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ویرایش بخش تماس و شعب" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-[22px] sm:text-[30px] lg:text-[36px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.42] sm:leading-[1.3] lg:leading-[1.24] mb-3.5 [text-wrap:balance]",
							children: [
								contactCMS.titleLine1,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#BF1C2C] dark:text-[#E04858]",
									children: contactCMS.titleAccent
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] leading-[1.85] sm:leading-[1.72] mb-8",
							children: contactCMS.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 flex flex-col gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-10 h-10 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-[12px] text-[#525250] dark:text-[#B8B0A6] font-medium mb-0.5",
												children: "شماره تماس مستقیم و مشاوره"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
												className: "text-[17px] sm:text-[18px] font-black text-[#141414] dark:text-white flex flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: `tel:${configPhone}`,
													dir: "ltr",
													className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors font-mono tabular-nums",
													children: phoneDisplay
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: `tel:${configPhone}`,
													className: "inline-flex items-center gap-1 text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] hover:underline whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تماس تلفنی" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5" })]
												})]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "pt-3.5 border-t border-[#ECEBE8] dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5",
										children: orderedBranches.map((bKey) => {
											const branch = branches[bKey];
											const isSelected = preferredBranch === bKey;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `https://wa.me/${cleanWaPhone}?text=${encodeURIComponent(`سلام، برای مشاوره ثبت‌نام و تعیین سطح در آموزشگاه موسیقی چنگ (${branch.name}) پیام می‌دهم.`)}`,
												target: "_blank",
												rel: "noopener noreferrer",
												className: `inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-[12px] font-bold text-center leading-snug transition-colors ${isSelected ? "bg-[#BF1C2C]/8 dark:bg-[#BF1C2C]/15 border-[#BF1C2C] text-[#141414] dark:text-white" : "bg-[#FCFCFB] dark:bg-[#0B0909] border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[#141414] dark:text-white"}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-3.5 h-3.5 text-[#BF1C2C] shrink-0" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["واتساپ مشاور ", branch.city] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3.5 h-3.5 text-[#525250] shrink-0" })
												]
											}, bKey);
										})
									})]
								}),
								orderedBranches.map((bKey) => {
									const branch = branches[bKey];
									const isSelected = preferredBranch === bKey;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `p-5 rounded-2xl bg-white dark:bg-[#141110] border flex items-start gap-3.5 transition-colors ${isSelected ? "border-[#BF1C2C] dark:border-[#E04858]" : "border-[#ECEBE8] dark:border-white/10"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isSelected ? "bg-[#BF1C2C] text-white" : "bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858]"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(bKey === "khorramshahr" ? MapPin : Building2, { className: "w-5 h-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between mb-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
														className: "text-[13px] font-extrabold text-[#BF1C2C] dark:text-[#E04858]",
														children: branch.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `text-[11px] font-bold ${isSelected ? "text-[#BF1C2C] dark:text-[#E04858]" : "text-[#525250] dark:text-[#B8B0A6]"}`,
														children: isSelected ? "شعبه فعال انتخابی" : branch.isMain ? "دفتر مرکزی" : "شعبه فعال"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
													className: "text-[14px] font-bold text-[#141414] dark:text-white leading-relaxed mb-2.5",
													children: branch.address
												}),
												branch.instagram && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: branch.instagram,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "inline-flex items-center gap-1.5 text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] hover:text-[#BF1C2C] dark:hover:text-[#E04858]",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "w-3.5 h-3.5" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"اینستاگرام ",
															branch.city,
															" (",
															branch.instagramId,
															"@)"
														] }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3.5 h-3.5" })
													]
												})
											]
										})]
									}, bKey);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 flex items-center gap-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-10 h-10 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-[12px] text-[#525250] dark:text-[#B8B0A6] font-medium mb-0.5",
										children: "ساعات فعالیت و پذیرش"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-[14px] font-bold text-[#141414] dark:text-white",
										children: workingHours
									})] })]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 rounded-2xl p-5 sm:p-8 lg:p-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 p-1.5 bg-[#FCFCFB] dark:bg-[#0B0909] rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 border border-[#ECEBE8] dark:border-white/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveTab("registration");
								setPaymentChoice("tuition");
							},
							className: `flex-1 py-2.5 px-3 rounded-lg text-[12.5px] sm:text-[14px] font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${activeTab === "registration" ? "bg-[#BF1C2C] text-white" : "text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ثبت‌نام دوره و شهریه" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveTab("consultation");
								setPaymentChoice("placement_deposit");
							},
							className: `flex-1 py-2.5 px-3 rounded-lg text-[12.5px] sm:text-[14px] font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${activeTab === "consultation" ? "bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414]" : "text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رزرو تعیین سطح و بیعانه" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						noValidate: true,
						className: "space-y-4 sm:space-y-5 text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-[14px] font-bold text-[#141414] dark:text-white mb-2",
								children: ["انتخاب شعبه مورد نظر برای هماهنگی و کلاس ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#BF1C2C]",
									children: "*"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3",
								role: "radiogroup",
								"aria-label": "انتخاب شعبه",
								children: ["abadan", "khorramshahr"].map((bKey) => {
									const branch = branches[bKey];
									const isSelected = preferredBranch === bKey;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "radio",
										"aria-checked": isSelected,
										onClick: () => handleBranchChange(bKey),
										className: `p-3.5 rounded-xl border text-right transition-colors flex flex-col justify-between cursor-pointer ${isSelected ? "border-[#BF1C2C] bg-[#BF1C2C]/5 dark:bg-[#BF1C2C]/15 text-[#141414] dark:text-white" : "border-[#ECEBE8] dark:border-white/10 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#525250] dark:text-[#B8B0A6]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between w-full mb-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[14px]",
												children: branch.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${isSelected ? "border-[#BF1C2C] bg-[#BF1C2C]" : "border-[#525250]"}`,
												children: isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-1.5 h-1.5 rounded-full bg-white" })
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-[#525250] dark:text-[#B8B0A6]",
											children: branch.address
										})]
									}, bKey);
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "full-name",
									className: "block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5",
									children: ["نام و نام‌خانوادگی هنرجو ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#BF1C2C]",
										children: "*"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#525250] dark:text-[#B8B0A6]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										ref: nameInputRef,
										id: "full-name",
										type: "text",
										autoComplete: "name",
										enterKeyHint: "next",
										value: fullName,
										onChange: (e) => setFullName(e.target.value),
										placeholder: "مثلاً: مریم احمدی",
										className: `w-full pr-10 pl-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border text-[15px] text-[#141414] dark:text-white transition-colors focus:outline-none focus:ring-2 ${nameError ? "border-red-500 focus:ring-red-500/20" : "border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] focus:ring-[#BF1C2C]/20"}`,
										required: true
									})]
								}),
								nameError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1.5 text-[13px] text-red-600 flex items-center gap-1 font-medium",
									"aria-live": "polite",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: nameError })]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "phone",
									className: "block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5",
									children: ["شماره موبایل برای تماس و هماهنگی ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#BF1C2C]",
										children: "*"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#525250] dark:text-[#B8B0A6]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										ref: phoneInputRef,
										id: "phone",
										type: "tel",
										inputMode: "tel",
										autoComplete: "tel",
										enterKeyHint: "next",
										dir: "ltr",
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: "09359352738",
										className: `w-full pr-10 pl-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border text-[15px] text-right text-[#141414] dark:text-white transition-colors focus:outline-none focus:ring-2 ${phoneError ? "border-red-500 focus:ring-red-500/20" : "border-[#ECEBE8] dark:border-white/15 focus:border-[#BF1C2C] focus:ring-[#BF1C2C]/20"}`,
										required: true
									})]
								}),
								phoneError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1.5 text-[13px] text-red-600 flex items-center gap-1 font-medium",
									"aria-live": "polite",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: phoneError })]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "course-select",
									className: "block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5",
									children: "ساز یا دوره مورد نظر"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#525250] dark:text-[#B8B0A6]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										id: "course-select",
										value: course,
										onChange: (e) => setCourse(e.target.value),
										className: "w-full pr-10 pl-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C] focus:ring-2 focus:ring-[#BF1C2C]/20",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: "",
												children: [
													"هنوز تصمیم نگرفته‌ام (مشاوره کلی ",
													currentBranchInfo.name,
													")"
												]
											}),
											branchCourses.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
												label: `دوره‌های ${preferredBranch === "abadan" ? branches.abadan.name : branches.khorramshahr.name}`,
												children: branchCourses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: c.title,
													children: [
														c.title,
														" (شهریه: ",
														(c.tuitionFee || config.pricing?.regularTuition || 245e4).toLocaleString("fa-IR"),
														" تومان)"
													]
												}, c.id))
											}),
											otherBranchCourses.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
												label: `دوره‌های ${preferredBranch === "abadan" ? branches.khorramshahr.name : branches.abadan.name}`,
												children: otherBranchCourses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: c.title,
													children: [
														c.title,
														" — ",
														c.branch === "abadan" ? branches.abadan.name : branches.khorramshahr.name,
														" (",
														(c.tuitionFee || config.pricing?.regularTuition || 245e4).toLocaleString("fa-IR"),
														" تومان)"
													]
												}, c.id))
											})
										]
									})]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "student-age",
									className: "block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5",
									children: "سن هنرجو (سال)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-[#525250] dark:text-[#B8B0A6]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "student-age",
										type: "number",
										inputMode: "numeric",
										enterKeyHint: "next",
										min: "3",
										max: "99",
										value: studentAge,
										onChange: (e) => setStudentAge(e.target.value),
										placeholder: "مثلاً: ۱۲",
										className: "w-full pr-10 pl-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C] focus:ring-2 focus:ring-[#BF1C2C]/20"
									})]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-2xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[13px] font-bold text-[#141414] dark:text-white",
									children: "شیوه ثبت درخواست و پرداخت در شاپرک:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											onClick: () => setPaymentChoice("tuition"),
											className: `cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-colors ${paymentChoice === "tuition" ? "border-[#BF1C2C] bg-white dark:bg-[#141110]" : "border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]/50"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `w-4 h-4 rounded-full border flex items-center justify-center ${paymentChoice === "tuition" ? "border-[#BF1C2C]" : "border-[#525250]"}`,
													children: paymentChoice === "tuition" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-[#BF1C2C]" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[13px] font-bold text-[#141414] dark:text-white block",
													children: "پرداخت مستقیم شهریه دوره (ثبت‌نام قطعی)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[11px] text-[#525250] dark:text-[#B8B0A6]",
													children: [
														"شهریه مصوب ترم ",
														activeSessionCount.toLocaleString("fa-IR"),
														" جلسه‌ای"
													]
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-black text-[14px] text-[#BF1C2C] dark:text-[#E04858] tabular-nums",
												children: [activeTuitionAmount.toLocaleString("fa-IR"), " تومان"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											onClick: () => setPaymentChoice("placement_deposit"),
											className: `cursor-pointer p-3.5 rounded-xl border flex items-center justify-between transition-colors ${paymentChoice === "placement_deposit" ? "border-[#BF1C2C] bg-white dark:bg-[#141110]" : "border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]/50"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `w-4 h-4 rounded-full border flex items-center justify-center ${paymentChoice === "placement_deposit" ? "border-[#BF1C2C]" : "border-[#525250]"}`,
													children: paymentChoice === "placement_deposit" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-[#BF1C2C]" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[13px] font-bold text-[#141414] dark:text-white block",
													children: "بیعانه رزرو نوبت تعیین سطح تخصصی"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] text-[#525250] dark:text-[#B8B0A6]",
													children: "کسر کامل از شهریه پس از ثبت‌نام"
												})] })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-black text-[14px] text-[#141414] dark:text-white tabular-nums",
												children: [placementDepositAmount.toLocaleString("fa-IR"), " تومان"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											onClick: () => setPaymentChoice("none"),
											className: `cursor-pointer p-3 rounded-xl border flex items-center gap-2.5 transition-colors ${paymentChoice === "none" ? "border-[#141414] dark:border-white bg-white dark:bg-[#141110]" : "border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]/50"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `w-4 h-4 rounded-full border flex items-center justify-center ${paymentChoice === "none" ? "border-[#141414] dark:border-white" : "border-[#525250]"}`,
												children: paymentChoice === "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-2 h-2 rounded-full bg-[#141414] dark:bg-white" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[12px] text-[#525250] dark:text-[#B8B0A6]",
												children: "فقط تماس تلفنی و هماهنگی حضوری (بدون پرداخت آنلاین در این مرحله)"
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "user-message",
								className: "block text-[14px] font-bold text-[#141414] dark:text-white mb-1.5",
								children: "پرسش یا توضیحات تکمیلی (اختیاری)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "user-message",
								rows: 2,
								value: message,
								onChange: (e) => setMessage(e.target.value),
								placeholder: "تجربه قبلی موسیقی، زمان ترجیحی تماس یا کلاس و...",
								className: "w-full px-4 py-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C] focus:ring-2 focus:ring-[#BF1C2C]/20 resize-y"
							})] }),
							formStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 rounded-xl flex items-start gap-3 bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-white border border-[#BF1C2C]",
								role: "status",
								"aria-live": "polite",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-5 h-5 text-[#BF1C2C] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[14px] leading-relaxed font-medium",
									children: formStatus.text
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: isSubmitting,
								className: "w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-[15px] font-bold text-white bg-[#BF1C2C] hover:bg-[#9E1523] transition-colors disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer",
								children: isSubmitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "در حال پردازش و ثبت..." }) : paymentChoice !== "none" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: paymentChoice === "tuition" ? "انتقال به صفحه پرداخت زرین‌پال" : `واریز بیعانه ${placementDepositAmount.toLocaleString("fa-IR")} تومانی تعیین سطح در شاپرک` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ثبت درخواست مشاوره و تعیین سطح" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" })] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-2 pt-2 text-[12px] text-[#525250] dark:text-[#B8B0A6]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-[#BF1C2C]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "اطلاعات تماس شما به صورت محرمانه نزد آموزشگاه چنگ محفوظ است." })]
							})
						]
					})]
				})]
			})
		})
	});
};
//#endregion
export { ContactForm };
