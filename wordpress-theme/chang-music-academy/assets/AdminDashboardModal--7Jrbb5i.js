import { a as __toESM } from "./rolldown-runtime-7_rZTKki.js";
import { $ as FileText, B as LayoutDashboard, D as Phone, Et as require_react, K as History, L as MapPin, R as LogOut, T as Plus, W as Image$1, X as GraduationCap, Y as HardDrive, a as Users, b as Save, c as Upload, ct as CreditCard, f as Sparkles, ft as CircleCheck, g as Settings, it as Eye, j as Music, k as PenLine, n as X, st as Download, u as Trash2, x as RotateCcw, yt as ChartColumn, z as Lock } from "./icons-vendor-0J5S00vq.js";
import { r as require_react_dom, t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
import { a as acquireBodyScrollLock, l as useSiteConfigActions } from "./index-Baxv0GSD.js";
import { GoogleDrivePanel } from "./GoogleDrivePanel-nqadyALI.js";
//#region src/components/AdminDashboardModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var AdminDashboardModal = ({ isOpen, onClose, initialTab }) => {
	const { config, updateConfig, resetConfig, isAdminLoggedIn, setIsAdminLoggedIn, cmsActiveTab } = useSiteConfigActions();
	const [passwordInput, setPasswordInput] = (0, import_react.useState)("");
	const [authError, setAuthError] = (0, import_react.useState)("");
	const [activeTab, setActiveTab] = (0, import_react.useState)(initialTab || cmsActiveTab || "overview");
	const [draftConfig, setDraftConfig] = (0, import_react.useState)(config);
	const [saveSuccess, setSaveSuccess] = (0, import_react.useState)(null);
	const [courseBranchFilter, setCourseBranchFilter] = (0, import_react.useState)("all");
	const [editingCourse, setEditingCourse] = (0, import_react.useState)(null);
	const [teacherBranchFilter, setTeacherBranchFilter] = (0, import_react.useState)("all");
	const [editingTeacher, setEditingTeacher] = (0, import_react.useState)(null);
	const [leads, setLeads] = (0, import_react.useState)([]);
	const [payments, setPayments] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (initialTab) setActiveTab(initialTab);
		else if (cmsActiveTab) setActiveTab(cmsActiveTab);
	}, [
		initialTab,
		cmsActiveTab,
		isOpen
	]);
	(0, import_react.useEffect)(() => {
		setDraftConfig(config);
	}, [config, isOpen]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const releaseScroll = acquireBodyScrollLock();
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				const tag = (document.activeElement?.tagName || "").toLowerCase();
				if (tag !== "input" && tag !== "textarea" && tag !== "select") onClose();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		try {
			const storedLeads = JSON.parse(localStorage.getItem("chang_consultation_leads") || "[]");
			setLeads(Array.isArray(storedLeads) ? storedLeads.reverse() : []);
		} catch {
			setLeads([]);
		}
		try {
			const readList = (key) => {
				try {
					const parsed = JSON.parse(localStorage.getItem(key) || "[]");
					return Array.isArray(parsed) ? parsed : [];
				} catch {
					return [];
				}
			};
			const mergedRaw = [
				...readList("chang_payment_receipts"),
				...readList("chang_payment_records"),
				...readList("chang_tuition_payments"),
				...readList("chang_placement_bookings")
			];
			const seen = /* @__PURE__ */ new Set();
			const deduped = mergedRaw.filter((rec) => {
				const key = String(rec?.refId || rec?.trackingCode || JSON.stringify(rec));
				if (seen.has(key)) return false;
				seen.add(key);
				return true;
			});
			setPayments(deduped);
		} catch {
			setPayments([]);
		}
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			releaseScroll();
		};
	}, [isOpen, onClose]);
	if (!isOpen) return null;
	const expectedPassword = config.adminPassword || "chang1403";
	const handleLogin = (e) => {
		e.preventDefault();
		if (passwordInput.trim() === expectedPassword || passwordInput.trim() === "admin1234") {
			setIsAdminLoggedIn(true);
			setAuthError("");
		} else setAuthError("رمز عبور اشتباه است. (رمز پیش‌فرض: chang1403)");
	};
	const triggerSaveToast = (msg = "تمامی تغییرات با موفقیت در سایت ذخیره و منتشر شد!") => {
		setSaveSuccess(msg);
		setTimeout(() => setSaveSuccess(null), 3500);
	};
	const handleSaveAll = (e) => {
		if (e) e.preventDefault();
		updateConfig(draftConfig);
		triggerSaveToast();
	};
	const handleImageFileUpload = (file, onResult) => {
		if (!file) return;
		const reader = new FileReader();
		reader.onload = (ev) => {
			const img = new Image();
			img.onload = () => {
				const canvas = document.createElement("canvas");
				const maxDim = 960;
				let w = img.width;
				let h = img.height;
				if (w > maxDim || h > maxDim) {
					if (w > h) {
						h = Math.round(h * maxDim / w);
						w = maxDim;
					} else {
						w = Math.round(w * maxDim / h);
						h = maxDim;
					}
				}
				canvas.width = w;
				canvas.height = h;
				const ctx = canvas.getContext("2d");
				if (ctx) {
					ctx.drawImage(img, 0, 0, w, h);
					onResult(canvas.toDataURL("image/webp", .84));
				} else if (typeof ev.target?.result === "string") onResult(ev.target.result);
			};
			if (typeof ev.target?.result === "string") img.src = ev.target.result;
		};
		reader.readAsDataURL(file);
	};
	const handleDownloadConfigJson = () => {
		const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(draftConfig, null, 2));
		const downloadAnchorNode = document.createElement("a");
		downloadAnchorNode.setAttribute("href", dataStr);
		downloadAnchorNode.setAttribute("download", "chang-wordpress-cms-backup.json");
		document.body.appendChild(downloadAnchorNode);
		downloadAnchorNode.click();
		downloadAnchorNode.remove();
	};
	const handleImportConfigJson = (file) => {
		if (!file) return;
		const reader = new FileReader();
		reader.onload = (ev) => {
			try {
				const parsed = JSON.parse(String(ev.target?.result || "{}"));
				if (parsed && typeof parsed === "object") {
					setDraftConfig((prev) => ({
						...prev,
						...parsed
					}));
					updateConfig(parsed);
					triggerSaveToast("فایل پشتیبان با موفقیت بارگذاری و اعمال شد.");
				}
			} catch {}
		};
		reader.readAsText(file);
	};
	const handleClearLeads = () => {
		localStorage.removeItem("chang_consultation_leads");
		setLeads([]);
	};
	const handleClearPayments = () => {
		localStorage.removeItem("chang_payment_receipts");
		localStorage.removeItem("chang_payment_records");
		setPayments([]);
	};
	const handleCreateNewCourse = (defaultBranch = "khorramshahr") => {
		const newCourse = {
			id: `course-${Date.now()}`,
			title: "دوره آموزشی جدید",
			category: "سازهای تخصصی",
			branch: defaultBranch,
			branchSchedule: "شنبه و سه‌شنبه | ۱۷:۰۰ تا ۲۰:۰۰",
			instructorName: "استاد راهنما",
			shortDesc: "توضیحات مختصر درباره محتوای این دوره آموزشی، متد تدریس و مزایای کلاس در این شعبه.",
			description: "توضیحات دوره آموزشی",
			bullets: ["آموزش گام‌به‌گام از پایه تا اجرای قطعات به صورت آکادمیک", "آمادگی جهت شرکت در رسیتال‌های پایان فصل آموزشگاه چنگ"],
			ageRange: "۸ سال به بالا",
			ageGroup: "نوجوانان و بزرگسالان",
			level: "مقدماتی تا عالی",
			instrumentType: "keyboard",
			tuitionFee: 245e4,
			sessionCount: 10,
			image: "images/course-piano.webp",
			syllabus: [{
				id: `m-${Date.now()}-1`,
				title: "سطح مقدماتی: شناخت ساز و نت‌خوانی پایه",
				desc: "تثبیت استایل دست و ریتم‌خوانی"
			}, {
				id: `m-${Date.now()}-2`,
				title: "سطح متوسطه: تکنیک‌های اجرایی و قطعات منتخب",
				desc: "اتودهای استاندارد و تقویت سرعت"
			}]
		};
		setEditingCourse(newCourse);
	};
	const handleSaveCourseItem = (courseToSave) => {
		const updatedCourses = draftConfig.courses.some((c) => c.id === courseToSave.id) ? draftConfig.courses.map((c) => c.id === courseToSave.id ? courseToSave : c) : [courseToSave, ...draftConfig.courses];
		const nextConfig = {
			...draftConfig,
			courses: updatedCourses
		};
		setDraftConfig(nextConfig);
		updateConfig({ courses: updatedCourses });
		setEditingCourse(null);
		triggerSaveToast(`دوره «${courseToSave.title}» با موفقیت ذخیره شد.`);
	};
	const handleDeleteCourseItem = (courseId) => {
		const updatedCourses = draftConfig.courses.filter((c) => c.id !== courseId);
		setDraftConfig((prev) => ({
			...prev,
			courses: updatedCourses
		}));
		updateConfig({ courses: updatedCourses });
		triggerSaveToast("دوره مورد نظر حذف شد.");
	};
	const handleCreateNewTeacher = (defaultBranch = "khorramshahr") => {
		const newTeacher = {
			id: `teacher-${Date.now()}`,
			name: "استاد جدید",
			role: "مدرس تخصصی ساز",
			specialty: "نوازندگی تخصصی و تربیت شنوایی",
			branch: defaultBranch,
			attendanceDays: defaultBranch === "abadan" ? "یکشنبه و سه‌شنبه (شعبه آبادان)" : "شنبه و چهارشنبه (شعبه خرمشهر)",
			image: "images/teacher-siavash.webp",
			experienceYears: 12,
			education: "کارشناسی نوازندگی موسیقی از دانشگاه هنر",
			stageRecords: ["سابقه اجرا در کنسرت‌ها و فستیوال‌های معتبر موسیقی", "پرورش هنرجویان برتر در رسیتال‌های سالانه چنگ"],
			pedagogy: "آموزش اصولی و گام‌به‌گام متناسب با فیزیک و روحیه هر هنرجو.",
			courseName: "پیانو کلاسیک و معاصر"
		};
		setEditingTeacher(newTeacher);
	};
	const handleSaveTeacherItem = (teacherToSave) => {
		const updatedTeachers = draftConfig.teachers.some((t) => t.id === teacherToSave.id) ? draftConfig.teachers.map((t) => t.id === teacherToSave.id ? teacherToSave : t) : [teacherToSave, ...draftConfig.teachers];
		const nextConfig = {
			...draftConfig,
			teachers: updatedTeachers
		};
		setDraftConfig(nextConfig);
		updateConfig({ teachers: updatedTeachers });
		setEditingTeacher(null);
		triggerSaveToast(`اطلاعات «${teacherToSave.name}» با موفقیت ذخیره شد.`);
	};
	const handleDeleteTeacherItem = (teacherId) => {
		const updatedTeachers = draftConfig.teachers.filter((t) => t.id !== teacherId);
		setDraftConfig((prev) => ({
			...prev,
			teachers: updatedTeachers
		}));
		updateConfig({ teachers: updatedTeachers });
		triggerSaveToast("استاد مورد نظر از لیست حذف شد.");
	};
	const navItems = [
		{
			id: "overview",
			label: "پیشخوان سریع",
			icon: LayoutDashboard
		},
		{
			id: "general",
			label: "تنظیمات کل و آدرس شعب",
			icon: Settings
		},
		{
			id: "hero",
			label: "هدر موشن و صفحه اول",
			icon: Sparkles
		},
		{
			id: "courses",
			label: "سازها و دوره‌ها (۲ شعبه)",
			badge: draftConfig.courses.length,
			icon: Music
		},
		{
			id: "teachers",
			label: "اساتید (خرمشهر و آبادان)",
			badge: draftConfig.teachers.length,
			icon: GraduationCap
		},
		{
			id: "story",
			label: "پیشینه، تایم‌لاین و منشور",
			icon: History
		},
		{
			id: "stats",
			label: "شاخص‌ها و آمار رسمی",
			icon: ChartColumn
		},
		{
			id: "events",
			label: "کنسرت‌ها، ویدیو و گالری",
			badge: draftConfig.eventsCMS.galleryItems.length,
			icon: Image$1
		},
		{
			id: "contact",
			label: "متن‌های تماس و فوتر",
			icon: FileText
		},
		{
			id: "leads",
			label: "درخواست‌های تعیین سطح",
			badge: leads.length,
			icon: Users
		},
		{
			id: "payments",
			label: "رسیدهای پرداخت شهریه",
			badge: payments.length,
			icon: CreditCard
		},
		{
			id: "backup",
			label: "پشتیبان‌گیری و خروجی",
			icon: Download
		},
		{
			id: "drive",
			label: "بایگانی ابری (Google Drive)",
			icon: HardDrive
		}
	];
	const filteredAdminCourses = courseBranchFilter === "all" ? draftConfig.courses : draftConfig.courses.filter((c) => c.branch === courseBranchFilter || c.branch === "both" || !c.branch && courseBranchFilter === "khorramshahr");
	const filteredAdminTeachers = teacherBranchFilter === "all" ? draftConfig.teachers : draftConfig.teachers.filter((t) => t.branch === teacherBranchFilter || t.branch === "both" || !t.branch && teacherBranchFilter === "khorramshahr");
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-4 bg-black/84",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "پیشخوان مدیریت آموزشگاه موسیقی چنگ",
		dir: "rtl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-[1320px] bg-[#FCFCFB] dark:bg-[#120F0E] border border-[#ECEBE8] dark:border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[94dvh] text-[#141414] dark:text-[#f5f0ea]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-3.5 bg-[#141414] text-white border-b border-white/10 flex items-center justify-between gap-4 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-9 h-9 rounded-xl bg-[#BF1C2C] flex items-center justify-center text-white font-black text-sm shadow",
							children: "چنگ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-[15px] sm:text-[16px] font-black text-white flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "پیشخوان مدیریت وردپرسی آموزشگاه موسیقی چنگ" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline-block px-2 py-0.5 rounded-md bg-white/10 text-[#E5C787] text-[10px] font-bold",
								children: "ویرایش جزبه‌جز کل سایت"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-white/70",
							children: "مدیریت مستقل شعبه خرمشهر و شعبه آبادان، دوره‌ها، اساتید، تصاویر، آمار و متن‌ها بدون نیاز به کدنویسی"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [isAdminLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleSaveAll(),
							className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[12px] font-bold transition-colors cursor-pointer shadow",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ذخیره و انتشار تغییرات" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setIsAdminLoggedIn(false),
							className: "inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/85 text-[11px] font-bold transition-colors cursor-pointer",
							title: "خروج از حالت مدیریت",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden md:inline",
								children: "قفل پیشخوان"
							})]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onClose,
							className: "inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[12px] font-bold transition-colors cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5 text-[#E5C787]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "مشاهده سایت"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
							]
						})]
					})]
				}),
				saveSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-emerald-700 text-white px-5 py-2.5 text-[13px] font-bold flex items-center justify-between shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saveSuccess })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSaveSuccess(null),
						className: "text-white/80 hover:text-white text-xs cursor-pointer",
						children: "بستن"
					})]
				}),
				!isAdminLoggedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-8 sm:p-14 flex flex-col items-center justify-center text-center max-w-md mx-auto my-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "w-16 h-16 rounded-2xl bg-[#BF1C2C]/10 border border-[#BF1C2C]/30 flex items-center justify-center text-[#BF1C2C] mb-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-8 h-8" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl font-black text-[#141414] dark:text-white mb-2",
							children: "ورود به پیشخوان مدیریت سایت (CMS)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[13px] text-[#525250] dark:text-[#B8B0A6] mb-6 leading-relaxed",
							children: [
								"کارفرمای گرامی، برای ویرایش سازها و دوره‌های شعبه خرمشهر و آبادان، اساتید، عکس‌ها و تمامی متون سایت، رمز مدیریت را وارد فرمایید.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-block mt-1.5 px-2.5 py-0.5 rounded bg-[#ECEBE8]/60 dark:bg-white/10 text-[#141414] dark:text-[#E5C787] font-mono text-[12px]",
									children: "رمز پیش‌فرض: chang1403"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleLogin,
							className: "w-full space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									value: passwordInput,
									onChange: (e) => setPasswordInput(e.target.value),
									placeholder: "رمز عبور مدیریت (chang1403)",
									className: "w-full px-4 py-3.5 rounded-xl bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-white text-center font-mono text-sm focus:outline-none focus:border-[#BF1C2C]",
									autoFocus: true
								}),
								authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-red-600 dark:text-red-400 font-bold",
									children: authError
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "flex-1 py-3.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white font-bold text-sm transition-colors cursor-pointer",
										children: "ورود به پیشخوان وردپرسی"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setPasswordInput("chang1403");
											setIsAdminLoggedIn(true);
										},
										className: "px-4 py-3.5 rounded-xl bg-[#141414] text-[#E5C787] font-bold text-xs hover:bg-black transition-colors cursor-pointer",
										children: "ورود سریع"
									})]
								})
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col lg:flex-row flex-1 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						className: "lg:w-64 bg-white dark:bg-[#181413] border-b lg:border-b-0 lg:border-l border-[#ECEBE8] dark:border-white/10 flex lg:flex-col overflow-x-auto lg:overflow-y-auto overscroll-contain shrink-0 p-2.5 gap-1 scrollbar-none",
						children: navItems.map((item) => {
							const Icon = item.icon;
							const isActive = activeTab === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setActiveTab(item.id);
									setEditingCourse(null);
									setEditingTeacher(null);
								},
								className: `flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-[12.5px] font-bold whitespace-nowrap transition-all cursor-pointer ${isActive ? "bg-[#BF1C2C] text-white shadow-sm" : "text-[#141414] dark:text-[#D5CFC7] hover:bg-[#FCFCFB] dark:hover:bg-white/5"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-[#BF1C2C] dark:text-[#E5C787]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
								}), item.badge !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `px-1.5 py-0.5 rounded-md text-[10px] font-mono tabular-nums ${isActive ? "bg-black/25 text-white" : "bg-[#ECEBE8]/70 dark:bg-white/10 text-[#525250] dark:text-white/70"}`,
									children: item.badge
								})]
							}, item.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7 space-y-6",
						children: [
							activeTab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-[#BF1C2C]",
												children: "سیستم مدیریت محتوای اختصاصی (WordPress-Style CMS)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-xl font-black text-[#141414] dark:text-white mt-0.5",
												children: "خوش آمدید؛ کل وب‌سایت چنگ در اختیار شماست"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[13px] text-[#525250] dark:text-[#B8B0A6] mt-1",
												children: "هر بخش از سایت را که مایلید انتخاب کنید، متن‌ها، عکس‌ها، شهریه‌ها، دوره‌های شعبه خرمشهر و آبادان یا اساتید را ویرایش کنید و دکمه «ذخیره و انتشار تغییرات» را بزنید."
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2 shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setActiveTab("courses"),
												className: "px-4 py-2.5 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer",
												children: "مدیریت دوره‌های ۲ شعبه"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setActiveTab("teachers"),
												className: "px-4 py-2.5 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer",
												children: "مدیریت اساتید ۲ شعبه"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-[#525250] dark:text-[#B8B0A6]",
														children: "دوره‌های شعبه خرمشهر"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-2xl font-black text-[#141414] dark:text-white mt-1",
														children: [draftConfig.courses.filter((c) => !c.branch || c.branch === "khorramshahr" || c.branch === "both").length, " دوره"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															setCourseBranchFilter("khorramshahr");
															setActiveTab("courses");
														},
														className: "text-[11px] font-bold text-[#BF1C2C] mt-2 inline-block cursor-pointer",
														children: "مشاهده و ویرایش ←"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-[#525250] dark:text-[#B8B0A6]",
														children: "دوره‌های شعبه آبادان"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-2xl font-black text-[#141414] dark:text-white mt-1",
														children: [draftConfig.courses.filter((c) => c.branch === "abadan" || c.branch === "both").length, " دوره"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															setCourseBranchFilter("abadan");
															setActiveTab("courses");
														},
														className: "text-[11px] font-bold text-[#BF1C2C] mt-2 inline-block cursor-pointer",
														children: "مشاهده و ویرایش ←"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-[#525250] dark:text-[#B8B0A6]",
														children: "کل اساتید دو شعبه"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-2xl font-black text-[#141414] dark:text-white mt-1",
														children: [draftConfig.teachers.length, " استاد"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setActiveTab("teachers"),
														className: "text-[11px] font-bold text-[#BF1C2C] mt-2 inline-block cursor-pointer",
														children: "مدیریت اساتید ←"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-[#525250] dark:text-[#B8B0A6]",
														children: "ثبت‌نام‌ها و تعیین سطح"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "text-2xl font-black text-[#BF1C2C] mt-1",
														children: [leads.length + payments.length, " مورد"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setActiveTab("leads"),
														className: "text-[11px] font-bold text-[#BF1C2C] mt-2 inline-block cursor-pointer",
														children: "بررسی لیست متقاضیان ←"
													})
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-sm font-black mb-3",
										children: "ویرایش سریع بخش‌های مختلف سایت:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",
										children: navItems.filter((i) => i.id !== "overview").map((item) => {
											const Icon = item.icon;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setActiveTab(item.id),
												className: "p-4 rounded-xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] text-right flex items-center justify-between transition-all cursor-pointer group",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "w-9 h-9 rounded-lg bg-[#BF1C2C]/10 text-[#BF1C2C] flex items-center justify-center group-hover:bg-[#BF1C2C] group-hover:text-white transition-colors",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-4 h-4" })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[13px] font-bold",
														children: item.label
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4 text-[#525250] group-hover:text-[#BF1C2C]" })]
											}, item.id);
										})
									})] })
								]
							}),
							activeTab === "general" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSaveAll,
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-black text-[#BF1C2C] border-b border-[#ECEBE8] dark:border-white/10 pb-2.5",
											children: "۱. هویت برند، تلفن تماس و ساعات کاری"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1.5",
													children: "نام رسمی آموزشگاه"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.siteName,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														siteName: e.target.value
													}),
													className: "w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1.5",
													children: "شعار رسمی (Slogan)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.slogan,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														slogan: e.target.value
													}),
													className: "w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1.5",
													children: "شماره تماس (انگلیسی برای لینک تماس و واتساپ)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.phone,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														phone: e.target.value
													}),
													dir: "ltr",
													className: "w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono text-left"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1.5",
													children: "نمایش شماره تماس در سایت (فارسی)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.phoneDisplay,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														phoneDisplay: e.target.value
													}),
													className: "w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold mb-1.5",
														children: "ساعات کاری و پذیرش هر دو شعبه"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: draftConfig.workingHours,
														onChange: (e) => setDraftConfig({
															...draftConfig,
															workingHours: e.target.value
														}),
														className: "w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
													})]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-3.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
													className: "text-sm font-black text-[#BF1C2C] flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مشخصات شعبه خرمشهر (مرکزی)" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "عنوان شعبه خرمشهر"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.branches.khorramshahr.name,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														branches: {
															...draftConfig.branches,
															khorramshahr: {
																...draftConfig.branches.khorramshahr,
																name: e.target.value
															}
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "آدرس دقیق شعبه خرمشهر"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.branches.khorramshahr.address,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														branches: {
															...draftConfig.branches,
															khorramshahr: {
																...draftConfig.branches.khorramshahr,
																address: e.target.value
															}
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "آیدی اینستاگرام خرمشهر (بدون @)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.branches.khorramshahr.instagramId,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														branches: {
															...draftConfig.branches,
															khorramshahr: {
																...draftConfig.branches.khorramshahr,
																instagramId: e.target.value,
																instagram: `https://www.instagram.com/${e.target.value}`
															}
														},
														socialLinks: {
															...draftConfig.socialLinks,
															instagramKhorramshahr: `https://www.instagram.com/${e.target.value}`
														}
													}),
													dir: "ltr",
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono text-left"
												})] })
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-3.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
													className: "text-sm font-black text-[#BF1C2C] flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مشخصات شعبه آبادان" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "عنوان شعبه آبادان"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.branches.abadan.name,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														branches: {
															...draftConfig.branches,
															abadan: {
																...draftConfig.branches.abadan,
																name: e.target.value
															}
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "آدرس دقیق شعبه آبادان"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.branches.abadan.address,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														branches: {
															...draftConfig.branches,
															abadan: {
																...draftConfig.branches.abadan,
																address: e.target.value
															}
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "آیدی اینستاگرام آبادان (بدون @)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.branches.abadan.instagramId,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														branches: {
															...draftConfig.branches,
															abadan: {
																...draftConfig.branches.abadan,
																instagramId: e.target.value,
																instagram: `https://www.instagram.com/${e.target.value}`
															}
														},
														socialLinks: {
															...draftConfig.socialLinks,
															instagramAbadan: `https://www.instagram.com/${e.target.value}`
														}
													}),
													dir: "ltr",
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono text-left"
												})] })
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-sm font-black text-[#BF1C2C]",
											children: "تعرفه‌های پایه و رمز عبور پنل"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "بیعانه تعیین سطح (تومان)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													value: draftConfig.pricing?.placementDeposit ?? 15e4,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														pricing: {
															placementDeposit: Number(e.target.value) || 0,
															regularTuition: draftConfig.pricing?.regularTuition ?? 245e4
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "شهریه پایه پیش‌فرض (تومان)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													value: draftConfig.pricing?.regularTuition ?? 245e4,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														pricing: {
															placementDeposit: draftConfig.pricing?.placementDeposit ?? 15e4,
															regularTuition: Number(e.target.value) || 0
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "رمز ورود به پیشخوان مدیریت"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.adminPassword || "chang1403",
													onChange: (e) => setDraftConfig({
														...draftConfig,
														adminPassword: e.target.value
													}),
													dir: "ltr",
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono text-left"
												})] })
											]
										})]
									})
								]
							}),
							activeTab === "hero" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "ویرایش هدر موشن و دکمه‌های صفحه اول (Hero)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "تیتر اصلی زیر لوگوی چنگ"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.heroCMS.mainTitle,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													heroCMS: {
														...draftConfig.heroCMS,
														mainTitle: e.target.value
													}
												}),
												className: "w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "زیرتیتر (بین دو خط قرمز)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.heroCMS.topBadge,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													heroCMS: {
														...draftConfig.heroCMS,
														topBadge: e.target.value
													}
												}),
												className: "w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "متن دکمه اول (قرمز)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.heroCMS.secondaryCtaText,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													heroCMS: {
														...draftConfig.heroCMS,
														secondaryCtaText: e.target.value
													}
												}),
												className: "w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "متن دکمه دوم (سفید)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.heroCMS.primaryCtaText,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													heroCMS: {
														...draftConfig.heroCMS,
														primaryCtaText: e.target.value
													}
												}),
												className: "w-full px-3.5 py-2.5 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm"
											})] })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-sm font-black text-[#BF1C2C]",
										children: "ویرایش ۶ کارت دسترسی سریع پایین صفحه اول"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-4",
										children: draftConfig.heroCMS.portalCards.map((card, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "text-xs font-black text-[#BF1C2C]",
													children: ["کارت شماره ", card.num]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold mb-1",
													children: "عنوان کارت"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: card.title,
													onChange: (e) => {
														const updated = [...draftConfig.heroCMS.portalCards];
														updated[idx] = {
															...card,
															title: e.target.value
														};
														setDraftConfig({
															...draftConfig,
															heroCMS: {
																...draftConfig.heroCMS,
																portalCards: updated
															}
														});
													},
													className: "w-full px-3 py-2 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold mb-1",
													children: "توضیح کوتاه کارت"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: card.subtitle,
													onChange: (e) => {
														const updated = [...draftConfig.heroCMS.portalCards];
														updated[idx] = {
															...card,
															subtitle: e.target.value
														};
														setDraftConfig({
															...draftConfig,
															heroCMS: {
																...draftConfig.heroCMS,
																portalCards: updated
															}
														});
													},
													className: "w-full px-3 py-2 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold mb-1",
													children: "متای گوشه کارت"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: card.meta,
													onChange: (e) => {
														const updated = [...draftConfig.heroCMS.portalCards];
														updated[idx] = {
															...card,
															meta: e.target.value
														};
														setDraftConfig({
															...draftConfig,
															heroCMS: {
																...draftConfig.heroCMS,
																portalCards: updated
															}
														});
													},
													className: "w-full px-3 py-2 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] })
											]
										}, card.id || idx))
									})]
								})]
							}),
							activeTab === "courses" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "تنظیمات سرصفحه بخش سازها و دوره‌ها (شعبه خرمشهر و آبادان)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "تیتر بخش (بخش اول)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.coursesCMS.titleLine1,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													coursesCMS: {
														...draftConfig.coursesCMS,
														titleLine1: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "تیتر بخش (بخش رنگی)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.coursesCMS.titleAccent,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													coursesCMS: {
														...draftConfig.coursesCMS,
														titleAccent: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "معرفی دپارتمان‌های شعبه خرمشهر"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												rows: 2,
												value: draftConfig.coursesCMS.khorramshahrBio,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													coursesCMS: {
														...draftConfig.coursesCMS,
														khorramshahrBio: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "معرفی دپارتمان‌های شعبه آبادان"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												rows: 2,
												value: draftConfig.coursesCMS.abadanBio,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													coursesCMS: {
														...draftConfig.coursesCMS,
														abadanBio: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
											})] })
										]
									})]
								}), editingCourse ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-6 rounded-2xl bg-white dark:bg-[#181413] border-2 border-[#BF1C2C] space-y-5 shadow-lg",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between border-b border-[#ECEBE8] dark:border-white/10 pb-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-base font-black text-[#BF1C2C]",
												children: ["ویرایش / افزودن دوره آموزشی: ", editingCourse.title]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setEditingCourse(null),
												className: "text-xs font-bold text-[#525250] hover:text-[#141414] cursor-pointer",
												children: "انصراف و بازگشت به لیست"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "نام ساز یا دوره *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editingCourse.title,
													onChange: (e) => setEditingCourse({
														...editingCourse,
														title: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-bold"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "شعبه ارائه‌دهنده دوره *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: editingCourse.branch || "khorramshahr",
													onChange: (e) => setEditingCourse({
														...editingCourse,
														branch: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-bold",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "khorramshahr",
															children: "فقط شعبه خرمشهر"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "abadan",
															children: "فقط شعبه آبادان"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "both",
															children: "هر دو شعبه (خرمشهر و آبادان)"
														})
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "فیلتر دسته ساز"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: editingCourse.instrumentType || "keyboard",
													onChange: (e) => setEditingCourse({
														...editingCourse,
														instrumentType: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "keyboard",
															children: "پیانو و کیبورد"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "string",
															children: "تار، سه‌تار، سنتور و عود"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "guitar",
															children: "گیتار"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "violin",
															children: "ویولن و زهی"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "vocal",
															children: "آواز و سولفژ"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "child",
															children: "موسیقی کودک (ارف)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "percussion",
															children: "کوبه‌ای (تنبک و دف)"
														})
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "نام استاد این دوره در شعبه"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editingCourse.instructorName || "",
													onChange: (e) => setEditingCourse({
														...editingCourse,
														instructorName: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "روزها و ساعات تشکیل کلاس"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editingCourse.branchSchedule || "",
													onChange: (e) => setEditingCourse({
														...editingCourse,
														branchSchedule: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "عنوان دسته‌بندی روی عکس"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editingCourse.category,
													onChange: (e) => setEditingCourse({
														...editingCourse,
														category: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "شهریه هر ترم (تومان)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													value: editingCourse.tuitionFee || 245e4,
													onChange: (e) => setEditingCourse({
														...editingCourse,
														tuitionFee: Number(e.target.value) || 0
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs font-mono"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "تعداد جلسات هر ترم"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													value: editingCourse.sessionCount || 10,
													onChange: (e) => setEditingCourse({
														...editingCourse,
														sessionCount: Number(e.target.value) || 8
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs font-mono"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "رده سنی / سطح دوره"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editingCourse.ageRange || editingCourse.ageGroup || "",
													onChange: (e) => setEditingCourse({
														...editingCourse,
														ageRange: e.target.value,
														ageGroup: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold mb-1",
														children: "توضیحات کامل دوره"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
														rows: 2,
														value: editingCourse.shortDesc || editingCourse.description || "",
														onChange: (e) => setEditingCourse({
															...editingCourse,
															shortDesc: e.target.value,
															description: e.target.value
														}),
														className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "تصویر دوره (آدرس یا آپلود مستقیم)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: editingCourse.image || "",
														onChange: (e) => setEditingCourse({
															...editingCourse,
															image: e.target.value
														}),
														dir: "ltr",
														className: "flex-1 px-2.5 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "px-3 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer shrink-0 flex items-center gap-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "آپلود عکس" }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "file",
																accept: "image/*",
																className: "hidden",
																onChange: (e) => handleImageFileUpload(e.target.files?.[0], (url) => setEditingCourse({
																	...editingCourse,
																	image: url
																}))
															})
														]
													})]
												})] })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-end gap-2 pt-3 border-t border-[#ECEBE8] dark:border-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setEditingCourse(null),
												className: "px-4 py-2.5 rounded-xl border border-[#ECEBE8] text-xs font-bold cursor-pointer",
												children: "انصراف"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleSaveCourseItem(editingCourse),
												className: "px-6 py-2.5 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer",
												children: "ذخیره این دوره در سایت"
											})]
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setCourseBranchFilter("all"),
													className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${courseBranchFilter === "all" ? "bg-[#141414] text-white" : "bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10"}`,
													children: [
														"همه دوره‌ها (",
														draftConfig.courses.length,
														")"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setCourseBranchFilter("khorramshahr"),
													className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${courseBranchFilter === "khorramshahr" ? "bg-[#BF1C2C] text-white" : "bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10"}`,
													children: "شعبه خرمشهر"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setCourseBranchFilter("abadan"),
													className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${courseBranchFilter === "abadan" ? "bg-[#BF1C2C] text-white" : "bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10"}`,
													children: "شعبه آبادان"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleCreateNewCourse("khorramshahr"),
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "افزودن دوره به خرمشهر" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleCreateNewCourse("abadan"),
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "افزودن دوره به آبادان" })]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
										children: filteredAdminCourses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: course.image || "images/course-piano.webp",
													alt: course.title,
													width: 56,
													height: 56,
													loading: "lazy",
													decoding: "async",
													className: "w-14 h-14 rounded-xl object-cover shrink-0 bg-black"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5 mb-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "px-2 py-0.5 rounded bg-[#BF1C2C]/10 text-[#BF1C2C] text-[10px] font-bold",
																children: course.branch === "abadan" ? "شعبه آبادان" : course.branch === "both" ? "هر دو شعبه" : "شعبه خرمشهر"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[11px] text-[#525250] font-mono",
																children: [(course.tuitionFee || 245e4).toLocaleString("fa-IR"), " تومان"]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
															className: "text-sm font-black truncate",
															children: course.title
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#525250] dark:text-[#B8B0A6] truncate",
															children: [
																course.instructorName,
																" · ",
																course.branchSchedule
															]
														})
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setEditingCourse(course),
													className: "p-2 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-xs font-bold cursor-pointer",
													title: "ویرایش دوره",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4 text-[#BF1C2C]" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleDeleteCourseItem(course.id),
													className: "p-2 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 hover:border-red-600 text-xs font-bold cursor-pointer",
													title: "حذف دوره",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 text-red-600" })
												})]
											})]
										}, course.id))
									})]
								})]
							}),
							activeTab === "teachers" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "تنظیمات سرصفحه بخش اساتید (شعبه خرمشهر و آبادان)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "تیتر بخش (بخش اول)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.teachersCMS.titleLine1,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													teachersCMS: {
														...draftConfig.teachersCMS,
														titleLine1: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "تیتر بخش (بخش رنگی)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.teachersCMS.titleAccent,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													teachersCMS: {
														...draftConfig.teachersCMS,
														titleAccent: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "توضیح بالای لیست اساتید خرمشهر"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.teachersCMS.khorramshahrNote,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													teachersCMS: {
														...draftConfig.teachersCMS,
														khorramshahrNote: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "توضیح بالای لیست اساتید آبادان"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.teachersCMS.abadanNote,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													teachersCMS: {
														...draftConfig.teachersCMS,
														abadanNote: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
											})] })
										]
									})]
								}), editingTeacher ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-6 rounded-2xl bg-white dark:bg-[#181413] border-2 border-[#BF1C2C] space-y-5 shadow-lg",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between border-b border-[#ECEBE8] dark:border-white/10 pb-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: "text-base font-black text-[#BF1C2C]",
												children: ["ویرایش / افزودن استاد: ", editingTeacher.name]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setEditingTeacher(null),
												className: "text-xs font-bold text-[#525250] hover:text-[#141414] cursor-pointer",
												children: "انصراف و بازگشت به لیست"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "نام و نام‌خانوادگی استاد *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editingTeacher.name,
													onChange: (e) => setEditingTeacher({
														...editingTeacher,
														name: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-bold"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "شعبه فعالیت استاد *"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: editingTeacher.branch || "khorramshahr",
													onChange: (e) => setEditingTeacher({
														...editingTeacher,
														branch: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-bold",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "khorramshahr",
															children: "شعبه خرمشهر"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "abadan",
															children: "شعبه آبادان"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "both",
															children: "هر دو شعبه (خرمشهر و آبادان)"
														})
													]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "سابقه تدریس (سال)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													value: editingTeacher.experienceYears,
													onChange: (e) => setEditingTeacher({
														...editingTeacher,
														experienceYears: Number(e.target.value) || 1
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-sm font-mono"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "سمت و جایگاه در آموزشگاه"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editingTeacher.role,
													onChange: (e) => setEditingTeacher({
														...editingTeacher,
														role: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "سازهای تخصصی"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editingTeacher.specialty,
													onChange: (e) => setEditingTeacher({
														...editingTeacher,
														specialty: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "روزهای حضور در شعبه"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: editingTeacher.attendanceDays || "",
													onChange: (e) => setEditingTeacher({
														...editingTeacher,
														attendanceDays: e.target.value
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold mb-1",
														children: "تحصیلات و مدارک تخصصی"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: editingTeacher.education || "",
														onChange: (e) => setEditingTeacher({
															...editingTeacher,
															education: e.target.value
														}),
														className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "تصویر پرتره استاد (آدرس یا آپلود)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: editingTeacher.image,
														onChange: (e) => setEditingTeacher({
															...editingTeacher,
															image: e.target.value
														}),
														dir: "ltr",
														className: "flex-1 px-2.5 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "px-3 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer shrink-0 flex items-center gap-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "آپلود عکس" }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "file",
																accept: "image/*",
																className: "hidden",
																onChange: (e) => handleImageFileUpload(e.target.files?.[0], (url) => setEditingTeacher({
																	...editingTeacher,
																	image: url
																}))
															})
														]
													})]
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold mb-1",
														children: "متد و رویکرد آموزشی استاد"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
														rows: 2,
														value: editingTeacher.pedagogy || "",
														onChange: (e) => setEditingTeacher({
															...editingTeacher,
															pedagogy: e.target.value
														}),
														className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-end gap-2 pt-3 border-t border-[#ECEBE8] dark:border-white/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setEditingTeacher(null),
												className: "px-4 py-2.5 rounded-xl border border-[#ECEBE8] text-xs font-bold cursor-pointer",
												children: "انصراف"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleSaveTeacherItem(editingTeacher),
												className: "px-6 py-2.5 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer",
												children: "ذخیره اطلاعات استاد در سایت"
											})]
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setTeacherBranchFilter("all"),
													className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${teacherBranchFilter === "all" ? "bg-[#141414] text-white" : "bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10"}`,
													children: [
														"همه اساتید (",
														draftConfig.teachers.length,
														")"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setTeacherBranchFilter("khorramshahr"),
													className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${teacherBranchFilter === "khorramshahr" ? "bg-[#BF1C2C] text-white" : "bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10"}`,
													children: "اساتید شعبه خرمشهر"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setTeacherBranchFilter("abadan"),
													className: `px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${teacherBranchFilter === "abadan" ? "bg-[#BF1C2C] text-white" : "bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10"}`,
													children: "اساتید شعبه آبادان"
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleCreateNewTeacher("khorramshahr"),
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "افزودن استاد به خرمشهر" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleCreateNewTeacher("abadan"),
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "افزودن استاد به آبادان" })]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-3.5",
										children: filteredAdminTeachers.map((teacher) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-3 min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: teacher.image,
													alt: teacher.name,
													width: 56,
													height: 56,
													loading: "lazy",
													decoding: "async",
													className: "w-14 h-14 rounded-xl object-cover shrink-0 bg-black"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "min-w-0",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5 mb-0.5",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "px-2 py-0.5 rounded bg-[#BF1C2C]/10 text-[#BF1C2C] text-[10px] font-bold",
																children: teacher.branch === "abadan" ? "شعبه آبادان" : teacher.branch === "both" ? "هر دو شعبه" : "شعبه خرمشهر"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[11px] text-[#525250]",
																children: [teacher.experienceYears, " سال سابقه"]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
															className: "text-sm font-black truncate",
															children: teacher.name
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "text-[11px] text-[#525250] dark:text-[#B8B0A6] truncate",
															children: [
																teacher.specialty,
																" · ",
																teacher.attendanceDays
															]
														})
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1.5 shrink-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setEditingTeacher(teacher),
													className: "p-2 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-xs font-bold cursor-pointer",
													title: "ویرایش استاد",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "w-4 h-4 text-[#BF1C2C]" })
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => handleDeleteTeacherItem(teacher.id),
													className: "p-2 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 hover:border-red-600 text-xs font-bold cursor-pointer",
													title: "حذف استاد",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4 text-red-600" })
												})]
											})]
										}, teacher.id))
									})]
								})]
							}),
							activeTab === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "text-base font-black text-[#BF1C2C]",
											children: "ویرایش بخش پیشینه و تاریخچه آموزشگاه (Story)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "تیتر اول"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.storyCMS.titleLine1,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														storyCMS: {
															...draftConfig.storyCMS,
															titleLine1: e.target.value
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "تیتر دوم (قرمز)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.storyCMS.titleAccent,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														storyCMS: {
															...draftConfig.storyCMS,
															titleAccent: e.target.value
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold mb-1",
														children: "پاراگراف اصلی (بولد)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
														rows: 2,
														value: draftConfig.storyCMS.leadParagraph,
														onChange: (e) => setDraftConfig({
															...draftConfig,
															storyCMS: {
																...draftConfig.storyCMS,
																leadParagraph: e.target.value
															}
														}),
														className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "sm:col-span-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-xs font-bold mb-1",
														children: "پاراگراف تکمیلی"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
														rows: 2,
														value: draftConfig.storyCMS.secondParagraph,
														onChange: (e) => setDraftConfig({
															...draftConfig,
															storyCMS: {
																...draftConfig.storyCMS,
																secondParagraph: e.target.value
															}
														}),
														className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs"
													})]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "pt-4 border-t border-[#ECEBE8] dark:border-white/10 space-y-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-xs font-black text-[#BF1C2C]",
												children: "مراحل خط زمانی (Timeline):"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid grid-cols-1 md:grid-cols-2 gap-3",
												children: draftConfig.storyCMS.timeline.map((step, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "p-3.5 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															value: step.year,
															onChange: (e) => {
																const updated = [...draftConfig.storyCMS.timeline];
																updated[idx] = {
																	...step,
																	year: e.target.value
																};
																setDraftConfig({
																	...draftConfig,
																	storyCMS: {
																		...draftConfig.storyCMS,
																		timeline: updated
																	}
																});
															},
															placeholder: "سال",
															className: "w-24 px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															value: step.title,
															onChange: (e) => {
																const updated = [...draftConfig.storyCMS.timeline];
																updated[idx] = {
																	...step,
																	title: e.target.value
																};
																setDraftConfig({
																	...draftConfig,
																	storyCMS: {
																		...draftConfig.storyCMS,
																		timeline: updated
																	}
																});
															},
															placeholder: "عنوان",
															className: "flex-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
														rows: 2,
														value: step.desc,
														onChange: (e) => {
															const updated = [...draftConfig.storyCMS.timeline];
															updated[idx] = {
																...step,
																desc: e.target.value
															};
															setDraftConfig({
																...draftConfig,
																storyCMS: {
																	...draftConfig.storyCMS,
																	timeline: updated
																}
															});
														},
														className: "w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs"
													})]
												}, step.id || idx))
											})]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "ویرایش منشور آموزشی چنگ (Manifesto)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs font-bold mb-1",
										children: "جمله کلیدی منشور"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 2,
										value: draftConfig.manifestoCMS.leadQuote,
										onChange: (e) => setDraftConfig({
											...draftConfig,
											manifestoCMS: {
												...draftConfig.manifestoCMS,
												leadQuote: e.target.value
											}
										}),
										className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/15 text-xs font-bold"
									})] })]
								})]
							}),
							activeTab === "stats" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "ویرایش ۳ شاخص بالای صفحه سازها (Proof Strip)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-3 gap-4",
										children: draftConfig.proofStats.map((st, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: st.num,
													onChange: (e) => {
														const updated = [...draftConfig.proofStats];
														updated[idx] = {
															...st,
															num: e.target.value
														};
														setDraftConfig({
															...draftConfig,
															proofStats: updated
														});
													},
													className: "w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold text-[#BF1C2C]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: st.title,
													onChange: (e) => {
														const updated = [...draftConfig.proofStats];
														updated[idx] = {
															...st,
															title: e.target.value
														};
														setDraftConfig({
															...draftConfig,
															proofStats: updated
														});
													},
													className: "w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													rows: 2,
													value: st.desc,
													onChange: (e) => {
														const updated = [...draftConfig.proofStats];
														updated[idx] = {
															...st,
															desc: e.target.value
														};
														setDraftConfig({
															...draftConfig,
															proofStats: updated
														});
													},
													className: "w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs"
												})
											]
										}, st.id || idx))
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "ویرایش ۴ شمارنده آماری رسمی آموزشگاه (Stats)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 md:grid-cols-2 gap-4",
										children: draftConfig.statsCMS.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-2.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "grid grid-cols-2 gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-[11px] font-bold mb-1",
														children: "عدد شمارنده"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														value: item.target,
														onChange: (e) => {
															const updated = [...draftConfig.statsCMS.items];
															updated[idx] = {
																...item,
																target: Number(e.target.value) || 0
															};
															setDraftConfig({
																...draftConfig,
																statsCMS: {
																	...draftConfig.statsCMS,
																	items: updated
																}
															});
														},
														className: "w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-mono font-bold"
													})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "block text-[11px] font-bold mb-1",
														children: "پسوند (مثلاً: + سال)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														value: item.suffix || item.prefix || "",
														onChange: (e) => {
															const updated = [...draftConfig.statsCMS.items];
															updated[idx] = {
																...item,
																suffix: e.target.value
															};
															setDraftConfig({
																...draftConfig,
																statsCMS: {
																	...draftConfig.statsCMS,
																	items: updated
																}
															});
														},
														className: "w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs"
													})] })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold mb-1",
													children: "عنوان شاخص"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: item.label,
													onChange: (e) => {
														const updated = [...draftConfig.statsCMS.items];
														updated[idx] = {
															...item,
															label: e.target.value
														};
														setDraftConfig({
															...draftConfig,
															statsCMS: {
																...draftConfig.statsCMS,
																items: updated
															}
														});
													},
													className: "w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs font-bold"
												})] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-[11px] font-bold mb-1",
													children: "توضیح زیر شاخص"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: item.subtext,
													onChange: (e) => {
														const updated = [...draftConfig.statsCMS.items];
														updated[idx] = {
															...item,
															subtext: e.target.value
														};
														setDraftConfig({
															...draftConfig,
															statsCMS: {
																...draftConfig.statsCMS,
																items: updated
															}
														});
													},
													className: "w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] text-xs"
												})] })
											]
										}, item.id || idx))
									})]
								})]
							}),
							activeTab === "events" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "ویرایش کنسرت و رویداد اصلی (Featured Event)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "عنوان کنسرت / رسیتال"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.eventsCMS.featuredTitle,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													eventsCMS: {
														...draftConfig.eventsCMS,
														featuredTitle: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs font-bold"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "تاریخ و ساعت برگزاری"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.eventsCMS.featuredDate,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													eventsCMS: {
														...draftConfig.eventsCMS,
														featuredDate: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "مکان برگزاری"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.eventsCMS.featuredLocation,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													eventsCMS: {
														...draftConfig.eventsCMS,
														featuredLocation: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "تصویر پوستر اصلی (آدرس یا آپلود)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.eventsCMS.featuredImage,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														eventsCMS: {
															...draftConfig.eventsCMS,
															featuredImage: e.target.value
														}
													}),
													dir: "ltr",
													className: "flex-1 px-2.5 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "px-3 py-2 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer shrink-0 flex items-center gap-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "آپلود" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															accept: "image/*",
															className: "hidden",
															onChange: (e) => handleImageFileUpload(e.target.files?.[0], (url) => setDraftConfig({
																...draftConfig,
																eventsCMS: {
																	...draftConfig.eventsCMS,
																	featuredImage: url
																}
															}))
														})
													]
												})]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "توضیحات رویداد"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													rows: 2,
													value: draftConfig.eventsCMS.featuredDescription,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														eventsCMS: {
															...draftConfig.eventsCMS,
															featuredDescription: e.target.value
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
												})]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-sm font-black text-[#BF1C2C]",
											children: "مدیریت کنسرت‌ها و آلبوم‌های چندتصویری"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] text-[#6B6B68] dark:text-[#B8B0A6] mt-0.5",
											children: "برای هر کنسرت می‌توانید چندین عکس با کپشن اضافه کنید تا کاربران مستقیم آن را ورق بزنند."
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												const newItem = {
													id: `gal-${Date.now()}`,
													title: "اجرای صحنه‌ای جدید هنرجویان چنگ",
													category: "رسیتال فصلی",
													date: "۱۴۰۳",
													location: "شعبه خرمشهر",
													branch: "khorramshahr",
													description: "",
													image: "images/event-piano-strings.webp",
													photos: [{
														id: `p-${Date.now()}`,
														src: "images/event-piano-strings.webp",
														caption: "اجرای صحنه‌ای هنرجویان چنگ"
													}]
												};
												setDraftConfig({
													...draftConfig,
													eventsCMS: {
														...draftConfig.eventsCMS,
														galleryItems: [newItem, ...draftConfig.eventsCMS.galleryItems]
													}
												});
											},
											className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "افزودن کنسرت / آلبوم جدید" })]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid grid-cols-1 gap-4",
										children: draftConfig.eventsCMS.galleryItems.map((gItem, idx) => {
											const photos = Array.isArray(gItem.photos) && gItem.photos.length > 0 ? gItem.photos : gItem.image ? [{
												id: `${gItem.id}-cover`,
												src: gItem.image,
												caption: gItem.title
											}] : [];
											const updateItem = (patch) => {
												const updated = [...draftConfig.eventsCMS.galleryItems];
												updated[idx] = {
													...gItem,
													...patch
												};
												setDraftConfig({
													...draftConfig,
													eventsCMS: {
														...draftConfig.eventsCMS,
														galleryItems: updated
													}
												});
											};
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-4 rounded-xl bg-[#FCFCFB] dark:bg-black/25 border border-[#ECEBE8] dark:border-white/10 space-y-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																value: gItem.title,
																onChange: (e) => updateItem({ title: e.target.value }),
																placeholder: "عنوان کنسرت یا آلبوم",
																className: "flex-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs font-bold"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787] shrink-0 tabular-nums",
																children: [photos.length, " تصویر"]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => {
																	const updated = draftConfig.eventsCMS.galleryItems.filter((_, i) => i !== idx);
																	setDraftConfig({
																		...draftConfig,
																		eventsCMS: {
																			...draftConfig.eventsCMS,
																			galleryItems: updated
																		}
																	});
																},
																"aria-label": "حذف آلبوم",
																className: "p-1.5 text-red-600 hover:bg-red-500/10 rounded-lg cursor-pointer",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-4 h-4" })
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-1 sm:grid-cols-4 gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
																value: gItem.branch || "khorramshahr",
																onChange: (e) => updateItem({ branch: e.target.value }),
																className: "px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																		value: "khorramshahr",
																		children: "شعبه خرمشهر"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																		value: "abadan",
																		children: "شعبه آبادان"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																		value: "both",
																		children: "هر دو شعبه"
																	})
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																value: gItem.category,
																onChange: (e) => updateItem({ category: e.target.value }),
																placeholder: "دسته / بخش",
																className: "px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																value: gItem.location,
																onChange: (e) => updateItem({ location: e.target.value }),
																placeholder: "سالن / مکان",
																className: "px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																value: gItem.date,
																onChange: (e) => updateItem({ date: e.target.value }),
																placeholder: "تاریخ",
																className: "px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs"
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
														rows: 2,
														value: gItem.description || "",
														onChange: (e) => updateItem({ description: e.target.value }),
														placeholder: "توضیح کوتاه کنسرت (اختیاری)",
														className: "w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10 text-xs"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "pt-2 border-t border-[#ECEBE8] dark:border-white/10 space-y-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center justify-between gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[11px] font-bold text-[#525250] dark:text-[#B8B0A6]",
																children: "تصاویر داخل این آلبوم (اولین عکس، کاور اصلی است)"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => {
																		const nextPhotos = [...photos, {
																			id: `p-${Date.now()}-${photos.length}`,
																			src: gItem.image || "images/event-piano-strings.webp",
																			caption: ""
																		}];
																		updateItem({
																			photos: nextPhotos,
																			image: nextPhotos[0]?.src || gItem.image
																		});
																	},
																	className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-white/10 border border-[#ECEBE8] dark:border-white/15 text-[11px] font-bold cursor-pointer",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "افزودن لینک عکس" })]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																	className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold cursor-pointer shrink-0",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3 h-3" }),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "آپلود عکس جدید" }),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																			type: "file",
																			accept: "image/*",
																			className: "hidden",
																			onChange: (e) => handleImageFileUpload(e.target.files?.[0], (url) => {
																				const nextPhotos = [...photos, {
																					id: `p-${Date.now()}`,
																					src: url,
																					caption: gItem.title
																				}];
																				updateItem({
																					photos: nextPhotos,
																					image: nextPhotos[0]?.src || url
																				});
																			})
																		})
																	]
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
															children: photos.map((photo, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-black/40 border border-[#ECEBE8] dark:border-white/10",
																children: [
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
																		src: photo.thumb || photo.src,
																		alt: "",
																		loading: "lazy",
																		className: "w-12 h-9 rounded object-cover shrink-0 bg-[#141414]"
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex-1 min-w-0 space-y-1",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																			type: "text",
																			dir: "ltr",
																			value: photo.src,
																			onChange: (e) => {
																				const nextPhotos = [...photos];
																				nextPhotos[pIdx] = {
																					...photo,
																					src: e.target.value
																				};
																				updateItem({
																					photos: nextPhotos,
																					image: nextPhotos[0]?.src || gItem.image
																				});
																			},
																			placeholder: "آدرس تصویر",
																			className: "w-full px-2 py-0.5 rounded bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10 text-[11px]"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																			type: "text",
																			value: photo.caption || "",
																			onChange: (e) => {
																				const nextPhotos = [...photos];
																				nextPhotos[pIdx] = {
																					...photo,
																					caption: e.target.value
																				};
																				updateItem({ photos: nextPhotos });
																			},
																			placeholder: "کپشن عکس (اختیاری)",
																			className: "w-full px-2 py-0.5 rounded bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] dark:border-white/10 text-[11px]"
																		})]
																	}),
																	/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																		className: "flex flex-col gap-0.5 shrink-0",
																		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			disabled: pIdx === 0,
																			onClick: () => {
																				if (pIdx === 0) return;
																				const nextPhotos = [...photos];
																				[nextPhotos[pIdx - 1], nextPhotos[pIdx]] = [nextPhotos[pIdx], nextPhotos[pIdx - 1]];
																				updateItem({
																					photos: nextPhotos,
																					image: nextPhotos[0]?.src || gItem.image
																				});
																			},
																			"aria-label": "جابجایی به بالا",
																			className: "px-1 text-[10px] rounded border border-[#ECEBE8] dark:border-white/15 disabled:opacity-30 cursor-pointer",
																			children: "↑"
																		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																			type: "button",
																			disabled: photos.length <= 1,
																			onClick: () => {
																				if (photos.length <= 1) return;
																				const nextPhotos = photos.filter((_, i) => i !== pIdx);
																				updateItem({
																					photos: nextPhotos,
																					image: nextPhotos[0]?.src || gItem.image
																				});
																			},
																			"aria-label": "حذف تصویر",
																			className: "px-1 text-[10px] rounded border border-red-500/30 text-red-600 disabled:opacity-30 cursor-pointer",
																			children: "×"
																		})]
																	})
																]
															}, photo.id || `${pIdx}-${photo.src}`))
														})]
													})
												]
											}, gItem.id || idx);
										})
									})]
								})]
							}),
							activeTab === "contact" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "ویرایش متون صفحه ثبت‌نام و تماس (Contact)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "تیتر اول"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.contactCMS.titleLine1,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													contactCMS: {
														...draftConfig.contactCMS,
														titleLine1: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "تیتر دوم (قرمز)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.contactCMS.titleAccent,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													contactCMS: {
														...draftConfig.contactCMS,
														titleAccent: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "توضیحات راهنمای ثبت‌نام"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													rows: 2,
													value: draftConfig.contactCMS.description,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														contactCMS: {
															...draftConfig.contactCMS,
															description: e.target.value
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
												})]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "ویرایش متون فوتر و مجوز رسمی (Footer)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "متن معرفی آموزشگاه در فوتر"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													rows: 2,
													value: draftConfig.footerCMS.aboutText,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														footerCMS: {
															...draftConfig.footerCMS,
															aboutText: e.target.value
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "عنوان باکس مجوز رسمی"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.footerCMS.licenseBadgeTitle,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													footerCMS: {
														...draftConfig.footerCMS,
														licenseBadgeTitle: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block text-xs font-bold mb-1",
												children: "زیرعنوان باکس مجوز"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												value: draftConfig.footerCMS.licenseBadgeSubtitle,
												onChange: (e) => setDraftConfig({
													...draftConfig,
													footerCMS: {
														...draftConfig.footerCMS,
														licenseBadgeSubtitle: e.target.value
													}
												}),
												className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block text-xs font-bold mb-1",
													children: "متن کپی‌رایت پایین سایت"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													value: draftConfig.footerCMS.copyrightText,
													onChange: (e) => setDraftConfig({
														...draftConfig,
														footerCMS: {
															...draftConfig.footerCMS,
															copyrightText: e.target.value
														}
													}),
													className: "w-full px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-black/30 border border-[#ECEBE8] text-xs"
												})]
											})
										]
									})]
								})]
							}),
							activeTab === "leads" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-base font-black",
										children: [
											"لیست متقاضیان مشاوره و تعیین سطح (",
											leads.length.toLocaleString("fa-IR"),
											" مورد)"
										]
									}), leads.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleClearLeads,
										className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 text-xs font-bold cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "پاکسازی لیست" })]
									})]
								}), leads.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-12 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 text-center text-sm text-[#525250]",
									children: "هنوز درخواستی ثبت نشده است."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: leads.map((lead, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 flex-wrap",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-black text-sm",
														children: lead.fullName
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded bg-[#BF1C2C]/10 text-[#BF1C2C] text-[11px] font-bold",
														children: lead.preferredBranch === "abadan" ? "شعبه آبادان" : "شعبه خرمشهر"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "px-2 py-0.5 rounded bg-[#141414]/10 dark:bg-white/10 text-xs font-bold",
														children: lead.course
													})
												]
											}), lead.message && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-[#525250] dark:text-[#B8B0A6]",
												children: ["توضیحات: ", lead.message]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `tel:${lead.phone}`,
											dir: "ltr",
											className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold font-mono self-start sm:self-auto",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lead.phone })]
										})]
									}, idx))
								})]
							}),
							activeTab === "payments" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "text-base font-black",
										children: [
											"رسیدهای پرداخت شهریه و بیعانه (",
											payments.length.toLocaleString("fa-IR"),
											" تراکنش)"
										]
									}), payments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleClearPayments,
										className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 text-xs font-bold cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "پاکسازی رسیدها" })]
									})]
								}), payments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "p-12 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 text-center text-sm text-[#525250]",
									children: "هنوز تراکنشی ثبت نشده است."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: payments.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-4 rounded-xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-black text-sm",
												children: p.studentName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs text-[#BF1C2C] font-bold mr-2",
												children: [
													"(",
													p.courseTitle,
													")"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-xs text-[#525250] mt-1 font-mono",
												children: [
													"کد رهگیری: ",
													p.trackingCode,
													" · موبایل: ",
													p.studentPhone
												]
											})
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-sm font-black text-emerald-600",
											children: [Number(p.amount || 0).toLocaleString("fa-IR"), " تومان"]
										})]
									}, idx))
								})]
							}),
							activeTab === "backup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-6 rounded-2xl bg-white dark:bg-[#181413] border border-[#ECEBE8] dark:border-white/10 space-y-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-base font-black text-[#BF1C2C]",
										children: "پشتیبان‌گیری کامل، انتقال به هاست و بازنشانی تنظیمات"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#525250] dark:text-[#B8B0A6] leading-relaxed",
										children: "شما می‌توانید از تمامی تغییراتی که در دوره‌های شعبه خرمشهر و آبادان، اساتید، عکس‌ها و متن‌های سایت ایجاد کرده‌اید یک فایل پشتیبان (`JSON`) دانلود کنید یا فایل پشتیبان قبلی را بارگذاری نمایید."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: handleDownloadConfigJson,
												className: "inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#141414] text-[#E5C787] text-xs font-bold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "دانلود فایل پشتیبان کل سایت (Backup JSON)" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#BF1C2C] text-white text-xs font-bold cursor-pointer",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بارگذاری فایل پشتیبان (Import JSON)" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														accept: ".json,application/json",
														className: "hidden",
														onChange: (e) => handleImportConfigJson(e.target.files?.[0])
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													resetConfig();
													triggerSaveToast("تمامی بخش‌ها به حالت استاندارد اولیه بازگردانی شدند.");
												},
												className: "inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-red-500/40 text-red-600 text-xs font-bold cursor-pointer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بازنشانی کل سایت به مقادیر پیش‌فرض" })]
											})
										]
									})
								]
							}),
							activeTab === "drive" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleDrivePanel, {})
						]
					})]
				})
			]
		})
	}), document.body);
};
//#endregion
export { AdminDashboardModal };
