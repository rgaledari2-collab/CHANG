import { a as __toESM } from "./rolldown-runtime-7_rZTKki.js";
import { Et as require_react, S as RefreshCw, Tt as ArrowLeft, V as Key, X as GraduationCap, at as EyeOff, ct as CreditCard, dt as Clock, f as Sparkles, ft as CircleCheck, h as ShieldCheck, it as Eye, mt as CircleAlert, n as X, pt as CircleCheckBig, s as UserCheck, w as Printer, xt as CalendarCheck, z as Lock } from "./icons-vendor-0J5S00vq.js";
import { r as require_react_dom, t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
import { a as acquireBodyScrollLock, c as useSiteConfig, o as normalizeDigits, s as useBranchData } from "./index-Baxv0GSD.js";
//#region src/components/ZarinPalGatewaySimulator.tsx
var import_react_dom = require_react_dom();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var ZarinPalGatewaySimulator = ({ amount, courseTitle, studentName, phone, branchName = "آموزشگاه موسیقی چنگ", providerName = "زرین‌پال شاپرک", onSuccess, onCancel }) => {
	const [cardNumber, setCardNumber] = (0, import_react.useState)("");
	const [cvv2, setCvv2] = (0, import_react.useState)("");
	const [expMonth, setExpMonth] = (0, import_react.useState)("");
	const [expYear, setExpYear] = (0, import_react.useState)("");
	const [pin2, setPin2] = (0, import_react.useState)("");
	const [captchaInput, setCaptchaInput] = (0, import_react.useState)("");
	const [captchaCode, setCaptchaCode] = (0, import_react.useState)("74281");
	const [showPin, setShowPin] = (0, import_react.useState)(false);
	const [isRequestingOtp, setIsRequestingOtp] = (0, import_react.useState)(false);
	const [otpSent, setOtpSent] = (0, import_react.useState)(false);
	const [otpTimer, setOtpTimer] = (0, import_react.useState)(120);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [isProcessing, setIsProcessing] = (0, import_react.useState)(false);
	const [remainingTime, setRemainingTime] = (0, import_react.useState)(600);
	const otpTimeoutRef = (0, import_react.useRef)(null);
	const processTimeoutRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			if (otpTimeoutRef.current !== null) window.clearTimeout(otpTimeoutRef.current);
			if (processTimeoutRef.current !== null) window.clearTimeout(processTimeoutRef.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => {
			setRemainingTime((prev) => {
				if (prev <= 1) {
					window.clearInterval(timer);
					onCancel();
					return 0;
				}
				return prev - 1;
			});
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [onCancel]);
	(0, import_react.useEffect)(() => {
		if (!otpSent || otpTimer <= 0) return;
		const timer = window.setInterval(() => {
			setOtpTimer((t) => Math.max(0, t - 1));
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [otpSent, otpTimer]);
	const generateCaptcha = () => {
		const rand = Math.floor(1e4 + Math.random() * 9e4).toString();
		setCaptchaCode(rand);
		setCaptchaInput("");
	};
	const handleCardChange = (e) => {
		const raw = normalizeDigits(e.target.value).replace(/\D/g, "").slice(0, 16);
		const parts = raw.match(/.{1,4}/g);
		setCardNumber(parts ? parts.join(" - ") : raw);
	};
	const handleRequestOtp = () => {
		if (normalizeDigits(cardNumber).replace(/\D/g, "").length < 16) {
			setErrorMsg("ابتدا شماره کارت ۱۶ رقمی را به صورت کامل وارد کنید.");
			return;
		}
		setIsRequestingOtp(true);
		setErrorMsg(null);
		if (otpTimeoutRef.current !== null) window.clearTimeout(otpTimeoutRef.current);
		otpTimeoutRef.current = window.setTimeout(() => {
			otpTimeoutRef.current = null;
			setIsRequestingOtp(false);
			setOtpSent(true);
			setOtpTimer(120);
			setPin2("492815");
		}, 850);
	};
	const fillQuickDemoCard = () => {
		setCardNumber("6037 - 9919 - 8452 - 1928");
		setCvv2("384");
		setExpMonth("08");
		setExpYear("06");
		setPin2("492815");
		setCaptchaInput(captchaCode);
		setErrorMsg(null);
	};
	const handleSubmitPayment = (e) => {
		e.preventDefault();
		const cleanCard = normalizeDigits(cardNumber).replace(/\D/g, "");
		const cleanCvv = normalizeDigits(cvv2).replace(/\D/g, "");
		const cleanMonth = normalizeDigits(expMonth).replace(/\D/g, "");
		const cleanYear = normalizeDigits(expYear).replace(/\D/g, "");
		const cleanPin = normalizeDigits(pin2).replace(/\D/g, "");
		const cleanCaptcha = normalizeDigits(captchaInput).trim();
		if (cleanCard.length !== 16) {
			setErrorMsg("شماره کارت بانکی نامعتبر است (باید ۱۶ رقم باشد).");
			return;
		}
		if (cleanCvv.length < 3 || cleanCvv.length > 4) {
			setErrorMsg("کد CVV2 را به‌درستی وارد نمایید (۳ یا ۴ رقم).");
			return;
		}
		const monthNum = parseInt(cleanMonth, 10);
		if (!cleanMonth || Number.isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
			setErrorMsg("ماه انقضای کارت باید عددی بین ۰۱ تا ۱۲ باشد.");
			return;
		}
		if (cleanYear.length !== 2) {
			setErrorMsg("سال انقضای کارت را ۲ رقمی وارد نمایید (مثال: ۰۶).");
			return;
		}
		if (cleanPin.length < 5) {
			setErrorMsg("رمز پویا / دوم اینترنتی نامعتبر است.");
			return;
		}
		if (cleanCaptcha !== captchaCode) {
			setErrorMsg("کد امنیتی تصویر به درستی وارد نشده است.");
			generateCaptcha();
			return;
		}
		setErrorMsg(null);
		setIsProcessing(true);
		if (processTimeoutRef.current !== null) window.clearTimeout(processTimeoutRef.current);
		processTimeoutRef.current = window.setTimeout(() => {
			processTimeoutRef.current = null;
			setIsProcessing(false);
			const maskedCard = `${cleanCard.slice(0, 4)}***${cleanCard.slice(12)}`;
			onSuccess({
				refId: "ZP-" + Math.floor(1e8 + Math.random() * 9e8).toString(),
				cardPan: maskedCard,
				trackingCode: "TRK-" + Math.floor(1e5 + Math.random() * 9e5).toString()
			});
		}, 1400);
	};
	const minutes = Math.floor(remainingTime / 60);
	const seconds = remainingTime % 60;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "bg-[#F8F9FA] text-[#212529] overflow-hidden font-sans text-right select-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-l from-[#19407e] to-[#12284c] text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-b-4 border-[#F39200]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-10 h-10 rounded-xl bg-[#F39200] text-white font-extrabold flex items-center justify-center text-[18px] shrink-0",
						children: "Z"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 flex-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-[15px] sm:text-[17px] font-black text-white",
								children: ["صفحه پرداخت اینترنتی ", providerName]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold text-amber-300",
								children: "شاپرک امن"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] sm:text-[12px] text-gray-300 truncate",
							children: "شبیه‌ساز آموزشی پرداخت الکترونیک · بدون کسر وجه واقعی"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-lg text-[12px] font-mono text-amber-300 tabular-nums",
						dir: "ltr",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							String(minutes).padStart(2, "0"),
							":",
							String(seconds).padStart(2, "0")
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onCancel,
						"aria-label": "انصراف و بازگشت",
						className: "w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer",
						title: "انصراف و بازگشت",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white border-b border-[#E9ECEF] p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-[12.5px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-x-5 gap-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gray-500 ml-1",
							children: "پذیرنده:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-gray-900",
							children: branchName
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gray-500 ml-1",
							children: "دوره:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-[#19407e]",
							children: courseTitle
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gray-500 ml-1",
							children: "هنرجو:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-gray-800",
							children: [
								studentName,
								" (",
								phone,
								")"
							]
						})] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 bg-[#FFF8E7] text-[#9A6700] border border-[#FFE8A3] px-3 py-1.5 rounded-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11.5px]",
							children: "مبلغ:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[16px] font-black text-[#BF1C2C] font-mono tabular-nums",
							children: amount.toLocaleString("fa-IR")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11.5px]",
							children: "تومان"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-6 max-w-xl mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[12px] flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 text-amber-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "محیط آزمایشی پرداخت؛ می‌توانید از کارت نمونه استفاده کنید:" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: fillQuickDemoCard,
							className: "px-3 py-1.5 rounded-lg bg-[#F39200] hover:bg-[#DE8400] text-white font-bold text-[11px] shrink-0 transition-colors cursor-pointer",
							children: "تکمیل خودکار کارت تست"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmitPayment,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-[13px] font-bold text-gray-700 mb-1.5 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-4 h-4 text-[#19407e]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "شماره کارت ۱۶ رقمی بانکی *" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-gray-400 font-normal",
									children: "عضو شتاب"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									inputMode: "numeric",
									required: true,
									dir: "ltr",
									maxLength: 25,
									value: cardNumber,
									onChange: handleCardChange,
									placeholder: "____ - ____ - ____ - ____",
									className: "w-full h-11 px-4 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] focus:ring-2 focus:ring-[#19407e]/20 text-[15px] font-mono font-bold tracking-widest text-center text-gray-800"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-4 h-4 text-gray-400 absolute right-3 top-3.5 pointer-events-none" })]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-[13px] font-bold text-gray-700 mb-1.5 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "کد CVV2 *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] text-gray-400",
										children: "۳ یا ۴ رقم"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									inputMode: "numeric",
									required: true,
									dir: "ltr",
									maxLength: 4,
									value: cvv2,
									onChange: (e) => setCvv2(normalizeDigits(e.target.value).replace(/\D/g, "").slice(0, 4)),
									placeholder: "•••",
									className: "w-full h-11 px-3 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] focus:ring-2 focus:ring-[#19407e]/20 text-[15px] font-mono text-center"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[13px] font-bold text-gray-700 mb-1.5",
									children: "تاریخ انقضای کارت (ماه / سال) *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									dir: "ltr",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											inputMode: "numeric",
											required: true,
											maxLength: 2,
											value: expMonth,
											onChange: (e) => setExpMonth(normalizeDigits(e.target.value).replace(/\D/g, "").slice(0, 2)),
											placeholder: "MM",
											className: "w-1/2 h-11 px-3 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] text-[14px] font-mono text-center"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-gray-400 font-bold",
											children: "/"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											inputMode: "numeric",
											required: true,
											maxLength: 2,
											value: expYear,
											onChange: (e) => setExpYear(normalizeDigits(e.target.value).replace(/\D/g, "").slice(0, 2)),
											placeholder: "YY",
											className: "w-1/2 h-11 px-3 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] text-[14px] font-mono text-center"
										})
									]
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-[13px] font-bold text-gray-700 mb-1.5 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رمز اینترنتی / رمز پویا (OTP) *" }), otpSent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-emerald-700 font-mono tabular-nums",
									children: [
										"اعتبار رمز: ",
										otpTimer,
										" ثانیه"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showPin ? "text" : "password",
										inputMode: "numeric",
										required: true,
										dir: "ltr",
										maxLength: 8,
										value: pin2,
										onChange: (e) => setPin2(normalizeDigits(e.target.value).replace(/\D/g, "").slice(0, 8)),
										placeholder: "رمز پویا",
										className: "w-full h-11 px-3 pl-9 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] focus:ring-2 focus:ring-[#19407e]/20 text-[15px] font-mono text-center"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPin(!showPin),
										"aria-label": showPin ? "مخفی کردن رمز" : "نمایش رمز",
										className: "absolute left-3 top-3 text-gray-400 hover:text-gray-700 cursor-pointer",
										children: showPin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-4 h-4" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isRequestingOtp,
									onClick: handleRequestOtp,
									className: "h-11 px-4 rounded-xl bg-[#19407e] hover:bg-[#133263] text-white text-[12px] font-bold shrink-0 transition-colors disabled:opacity-50 cursor-pointer",
									children: isRequestingOtp ? "در حال ارسال..." : otpSent ? "ارسال مجدد" : "دریافت رمز پویا"
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[13px] font-bold text-gray-700 mb-1.5",
								children: "کد امنیتی *"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									inputMode: "numeric",
									required: true,
									dir: "ltr",
									maxLength: 6,
									value: captchaInput,
									onChange: (e) => setCaptchaInput(normalizeDigits(e.target.value).slice(0, 6)),
									placeholder: "کد تصویر",
									className: "flex-1 h-11 px-3 rounded-xl bg-white border border-gray-300 focus:border-[#19407e] text-[14px] font-mono text-center"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: generateCaptcha,
									className: "w-32 h-11 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-xl border border-gray-300 flex items-center justify-center cursor-pointer select-none relative overflow-hidden group",
									title: "کلیک برای تولید کد جدید",
									"aria-label": "تولید کد امنیتی جدید",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-[19px] font-black tracking-widest text-[#19407e] line-through italic",
										children: captchaCode
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-3.5 h-3.5 text-gray-500 absolute right-1.5 bottom-1.5 group-hover:text-gray-800" })]
								})]
							})] }),
							errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[12px] flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: isProcessing,
									className: "py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[14px] transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer",
									children: isProcessing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "w-4 h-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "در حال پردازش..." })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تکمیل پرداخت آزمایشی" })] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isProcessing,
									onClick: onCancel,
									className: "py-3 px-4 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold text-[14px] transition-colors cursor-pointer",
									children: "بازگشت و انصراف"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 pt-4 border-t border-gray-200 flex items-center gap-2 text-[11px] text-gray-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "شبیه‌ساز امن محیط پرداخت آنلاین — هیچ اطلاعات بانکی واقعی ارسال یا ذخیره نمی‌شود." })]
					})
				]
			})
		]
	});
};
//#endregion
//#region src/components/ConfettiCelebration.tsx
var ConfettiCelebration = () => {
	const [pieces, setPieces] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const colors = [
			"#B92B3A",
			"#F39200",
			"#10B981",
			"#3B82F6",
			"#EC4899",
			"#F59E0B",
			"#8B5CF6"
		];
		const shapes = [
			"circle",
			"square",
			"ribbon",
			"note"
		];
		const initialPieces = Array.from({ length: 70 }, (_, i) => ({
			id: i,
			x: Math.random() * 100,
			y: -10 - Math.random() * 20,
			size: 6 + Math.random() * 10,
			color: colors[Math.floor(Math.random() * colors.length)],
			rotation: Math.random() * 360,
			rotationSpeed: (Math.random() - .5) * 15,
			speedX: (Math.random() - .5) * 2.5,
			speedY: 2.5 + Math.random() * 4,
			opacity: .95,
			shape: shapes[Math.floor(Math.random() * shapes.length)]
		}));
		setPieces(initialPieces);
		let animationFrameId;
		let startTime = Date.now();
		const updateConfetti = () => {
			if (Date.now() - startTime > 4500) {
				setPieces([]);
				return;
			}
			setPieces((prev) => prev.map((p) => ({
				...p,
				y: p.y + p.speedY * .4,
				x: p.x + p.speedX * .2,
				rotation: p.rotation + p.rotationSpeed,
				opacity: p.y > 75 ? Math.max(0, p.opacity - .02) : p.opacity
			})).filter((p) => p.y < 110 && p.opacity > 0));
			animationFrameId = requestAnimationFrame(updateConfetti);
		};
		animationFrameId = requestAnimationFrame(updateConfetti);
		return () => cancelAnimationFrame(animationFrameId);
	}, []);
	if (pieces.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 pointer-events-none overflow-hidden z-50 select-none",
		"aria-hidden": "true",
		children: pieces.map((p) => {
			if (p.shape === "note") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					position: "absolute",
					left: `${p.x}%`,
					top: `${p.y}%`,
					transform: `rotate(${p.rotation}deg)`,
					opacity: p.opacity,
					color: p.color,
					fontSize: `${p.size + 4}px`,
					fontWeight: "bold",
					transition: "opacity 0.2s linear"
				},
				children: "♪"
			}, p.id);
			if (p.shape === "ribbon") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
				position: "absolute",
				left: `${p.x}%`,
				top: `${p.y}%`,
				width: `${p.size * .5}px`,
				height: `${p.size * 2}px`,
				backgroundColor: p.color,
				borderRadius: "2px",
				transform: `rotate(${p.rotation}deg)`,
				opacity: p.opacity,
				boxShadow: "0 2px 4px rgba(0,0,0,0.15)"
			} }, p.id);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: {
				position: "absolute",
				left: `${p.x}%`,
				top: `${p.y}%`,
				width: `${p.size}px`,
				height: `${p.size}px`,
				backgroundColor: p.color,
				borderRadius: p.shape === "circle" ? "50%" : "2px",
				transform: `rotate(${p.rotation}deg)`,
				opacity: p.opacity,
				boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
			} }, p.id);
		})
	});
};
//#endregion
//#region src/components/PaymentModal.tsx
var PaymentModal = ({ isOpen, onClose, course, mode = "tuition", onSuccess }) => {
	const config = useSiteConfig();
	const { activeBranch } = useBranchData();
	const [currentMode, setCurrentMode] = (0, import_react.useState)(mode);
	const [step, setStep] = (0, import_react.useState)("info");
	const [studentName, setStudentName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [branch, setBranch] = (0, import_react.useState)(activeBranch === "abadan" ? "آبادان" : "خرمشهر");
	const [preferredDate, setPreferredDate] = (0, import_react.useState)("عصر (۱۷:۰۰ تا ۲۱:۰۰)");
	const [selectedGateway, setSelectedGateway] = (0, import_react.useState)("zarinpal");
	const [merchantCode, setMerchantCode] = (0, import_react.useState)("");
	const [showConfig, setShowConfig] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [receipt, setReceipt] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setCurrentMode(mode);
	}, [mode]);
	(0, import_react.useEffect)(() => {
		if (isOpen) {
			setBranch(activeBranch === "abadan" ? "آبادان" : "خرمشهر");
			setStep("info");
			setError(null);
			setReceipt(null);
		}
	}, [isOpen, activeBranch]);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const releaseScroll = acquireBodyScrollLock();
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				if (step === "gateway") setStep("info");
				else onClose();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			releaseScroll();
		};
	}, [
		isOpen,
		onClose,
		step
	]);
	if (!isOpen) return null;
	const fullTuition = course?.tuitionFee || config.pricing?.regularTuition || 165e4;
	const placementDepositFee = config.pricing?.placementDeposit || 15e4;
	const payableAmount = currentMode === "tuition" ? fullTuition : placementDepositFee;
	const sessions = course?.sessionCount || 8;
	const targetTitle = course?.title || "مشاوره و تعیین سطح تخصصی موسیقی";
	const gatewayLabel = selectedGateway === "zibal" ? "زیبال / سداد" : "زرین‌پال شاپرک";
	const handleStartPayment = (e) => {
		e.preventDefault();
		if (!studentName.trim() || studentName.trim().length < 3) {
			setError("لطفاً نام و نام خانوادگی هنرجو را وارد نمایید.");
			return;
		}
		const cleanPhone = normalizeDigits(phone).replace(/[^0-9]/g, "");
		if (!cleanPhone.startsWith("09") || cleanPhone.length !== 11) {
			setError("شماره موبایل وارد شده باید ۱۱ رقمی باشد (مانند ۰۹۳۵۹۳۵۲۷۳۸).");
			return;
		}
		setError(null);
		setStep("gateway");
	};
	const handleGatewaySuccess = (details) => {
		const cleanPhone = normalizeDigits(phone).replace(/[^0-9]/g, "");
		const generatedReceipt = {
			refId: details.refId,
			trackingCode: details.trackingCode,
			cardPan: details.cardPan,
			courseTitle: targetTitle,
			amount: payableAmount,
			date: new Intl.DateTimeFormat("fa-IR", {
				dateStyle: "medium",
				timeStyle: "short"
			}).format(/* @__PURE__ */ new Date()),
			studentName: studentName.trim(),
			phone: cleanPhone || phone.trim(),
			gateway: selectedGateway,
			flowType: currentMode,
			branch,
			preferredTime: currentMode === "placement_deposit" ? preferredDate : void 0
		};
		try {
			const storageKey = currentMode === "tuition" ? "chang_tuition_payments" : "chang_placement_bookings";
			const records = JSON.parse(localStorage.getItem(storageKey) || "[]");
			const nextRecords = Array.isArray(records) ? [...records, generatedReceipt] : [generatedReceipt];
			localStorage.setItem(storageKey, JSON.stringify(nextRecords));
			const unified = JSON.parse(localStorage.getItem("chang_payment_receipts") || "[]");
			const nextUnified = Array.isArray(unified) ? [generatedReceipt, ...unified] : [generatedReceipt];
			localStorage.setItem("chang_payment_receipts", JSON.stringify(nextUnified));
		} catch {}
		setReceipt(generatedReceipt);
		setStep("result");
		onSuccess(generatedReceipt);
	};
	const handlePrintReceipt = () => {
		window.print();
	};
	if (typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		dir: "rtl",
		className: "fixed inset-0 z-[80] flex items-end sm:items-center justify-center sm:p-4 bg-black/78 animate-fade-in",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": currentMode === "tuition" ? "پرداخت قطعی شهریه ترم" : "رزرو نوبت تعیین سطح حضوری و بیعانه",
		onClick: (e) => {
			if (e.target === e.currentTarget && step !== "gateway") onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `relative bg-[#FCFCFB] dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] rounded-t-3xl sm:rounded-2xl border-t sm:border border-[#ECEBE8] dark:border-white/10 shadow-2xl w-full max-h-[92dvh] overflow-hidden flex flex-col transition-all ${step === "gateway" ? "sm:max-w-2xl" : "sm:max-w-xl"}`,
			children: [
				step === "result" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfettiCelebration, {}),
				step !== "gateway" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-5 py-4 sm:p-5 bg-white dark:bg-[#0B0909] border-b border-[#ECEBE8] dark:border-white/10 flex items-center justify-between gap-3 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-white flex items-center justify-center shrink-0 ${currentMode === "tuition" ? "bg-[#BF1C2C]" : "bg-[#19407e]"}`,
							children: currentMode === "tuition" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-5 h-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-5 h-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-[16px] sm:text-[18px] font-black text-[#141414] dark:text-white leading-snug truncate",
								children: currentMode === "tuition" ? "پرداخت آنلاین شهریه ترم" : "رزرو تعیین سطح و پرداخت بیعانه"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[12px] text-[#BF1C2C] dark:text-[#E04858] font-bold truncate",
								children: [
									targetTitle,
									" ",
									currentMode === "tuition" ? `· دوره ${sessions.toLocaleString("fa-IR")} جلسه‌ای` : "· خرمشهر و آبادان"
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "w-9 h-9 rounded-xl bg-[#FCFCFB] dark:bg-[#141110] hover:border-[#BF1C2C] border border-[#ECEBE8] dark:border-white/15 flex items-center justify-center text-[#141414] dark:text-white transition-colors shrink-0 cursor-pointer",
						"aria-label": "بستن پنجره پرداخت",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
					})]
				}),
				step === "info" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 sm:px-6 pt-4 pb-1 bg-[#FCFCFB] dark:bg-[#141110] shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 p-1 bg-white dark:bg-[#0B0909] rounded-xl border border-[#ECEBE8] dark:border-white/10 text-[12px] sm:text-[13px] font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrentMode("tuition"),
							className: `py-2 px-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${currentMode === "tuition" ? "bg-[#BF1C2C] text-white" : "text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "شهریه کامل ترم" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCurrentMode("placement_deposit"),
							className: `py-2 px-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${currentMode === "placement_deposit" ? "bg-[#19407e] text-white" : "text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بیعانه تعیین سطح" })]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `flex-1 min-h-0 overflow-y-auto overscroll-contain text-right ${step === "gateway" ? "p-0" : "px-5 py-4 sm:p-6 pb-[max(1.25rem,env(safe-area-inset-bottom))]"}`,
					children: [
						step === "info" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleStartPayment,
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 flex flex-wrap items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[12px] text-[#525250] dark:text-[#B8B0A6] block",
										children: currentMode === "tuition" ? "مبلغ شهریه دوره انتخابی:" : "مبلغ بیعانه تثبیت وقت ارزیابی:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline gap-1.5 mt-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[22px] font-black text-[#BF1C2C] dark:text-[#E04858] tabular-nums",
											children: payableAmount.toLocaleString("fa-IR")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[12.5px] text-[#525250] dark:text-[#B8B0A6]",
											children: "تومان"
										})]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-[11.5px] font-bold ${currentMode === "tuition" ? "text-[#BF1C2C] dark:text-[#E04858]" : "text-[#19407e] dark:text-sky-300"}`,
										children: currentMode === "tuition" ? `دوره ${sessions.toLocaleString("fa-IR")} جلسه‌ای · ثبت‌نام نهایی` : "کسر کامل از شهریه پس از ثبت‌نام"
									})]
								}),
								currentMode === "placement_deposit" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/40 text-[12px] text-blue-900 dark:text-blue-200 flex items-start gap-2 leading-relaxed",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-4 h-4 text-blue-600 dark:text-sky-300 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"این مبلغ جهت ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "رزرو قطعی وقت استاد و اتاق آزمون تعیین سطح" }),
										" است و در صورت ثبت‌نام در دوره‌های چنگ، تماماً از شهریه شما کسر می‌شود."
									] })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 text-[12px] text-emerald-900 dark:text-emerald-200 flex items-start gap-2 leading-relaxed",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"ثبت‌نام رسمی در دپارتمان ",
										targetTitle,
										". بلافاصله پس از پرداخت رسید صادر شده و کارشناس آموزش هماهنگی جلسات را با شما انجام می‌دهد."
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-1.5",
										children: "شعبه مورد نظر *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: branch,
										onChange: (e) => setBranch(e.target.value),
										className: "w-full h-11 px-3 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[13px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "خرمشهر",
											children: config.branches.khorramshahr.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "آبادان",
											children: config.branches.abadan.name
										})]
									})] }), currentMode === "placement_deposit" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-1.5 flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-[#19407e] dark:text-sky-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بازه زمانی ترجیحی حضور" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: preferredDate,
										onChange: (e) => setPreferredDate(e.target.value),
										className: "w-full h-11 px-3 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[13px] text-[#141414] dark:text-white focus:outline-none focus:border-[#19407e]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "عصر (۱۷:۰۰ تا ۲۱:۰۰)",
												children: "شیفت عصر (۱۷:۰۰ تا ۲۱:۰۰)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "صبح (۱۰:۰۰ تا ۱۳:۰۰)",
												children: "شیفت صبح (۱۰:۰۰ تا ۱۳:۰۰)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "پنج‌شنبه‌ها",
												children: "روزهای پنج‌شنبه"
											})
										]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-1.5",
									children: "نام و نام خانوادگی هنرجو *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: studentName,
									onChange: (e) => setStudentName(e.target.value),
									placeholder: "مثال: پارسا ناصری",
									className: "w-full h-11 px-4 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-1.5",
									children: "شماره موبایل جهت ارسال تایید و رسید *"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									required: true,
									inputMode: "tel",
									dir: "ltr",
									value: phone,
									onChange: (e) => setPhone(e.target.value),
									placeholder: "09359352738",
									className: "w-full h-11 px-4 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[14px] text-[#141414] dark:text-white focus:outline-none focus:border-[#BF1C2C] text-right font-mono tabular-nums"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[12.5px] font-bold text-[#141414] dark:text-[#f5f0ea] mb-2",
									children: "انتخاب سرویس پرداخت آنلاین شاپرک:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedGateway("zarinpal"),
										className: `cursor-pointer p-3 rounded-xl border flex items-center justify-between transition-all ${selectedGateway === "zarinpal" ? "border-[#F39200] bg-amber-500/10 ring-1 ring-[#F39200]/30" : "border-[#ECEBE8] dark:border-white/10 bg-white dark:bg-[#0B0909]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-4 h-4 rounded-full border border-[#F39200] flex items-center justify-center shrink-0",
												children: selectedGateway === "zarinpal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#F39200]" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[12.5px] font-bold text-[#141414] dark:text-white",
												children: "زرین‌پال"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10.5px] text-amber-700 dark:text-amber-300 font-mono font-bold",
											children: "ZarinPal"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSelectedGateway("zibal"),
										className: `cursor-pointer p-3 rounded-xl border flex items-center justify-between transition-all ${selectedGateway === "zibal" ? "border-[#BF1C2C] bg-[#BF1C2C]/8 ring-1 ring-[#BF1C2C]/30" : "border-[#ECEBE8] dark:border-white/10 bg-white dark:bg-[#0B0909]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-4 h-4 rounded-full border border-[#BF1C2C] flex items-center justify-center shrink-0",
												children: selectedGateway === "zibal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#BF1C2C]" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[12.5px] font-bold text-[#141414] dark:text-white",
												children: "زیبال / سداد"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10.5px] text-[#19407e] dark:text-sky-300 font-mono font-bold",
											children: "Zibal"
										})]
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowConfig(!showConfig),
										className: "text-[11.5px] text-[#525250] dark:text-[#B8B0A6] hover:text-[#BF1C2C] flex items-center gap-1 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Key, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تنظیم مرچنت‌کد پرداخت آموزشگاه (اختیاری)" })]
									}), showConfig && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											dir: "ltr",
											value: merchantCode,
											onChange: (e) => setMerchantCode(e.target.value),
											placeholder: "e.g. 71839201-4920-4102-9901",
											className: "w-full h-10 px-3 rounded-lg border border-[#ECEBE8] dark:border-white/15 bg-white dark:bg-[#0B0909] font-mono text-[12px] text-right"
										})
									})]
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 text-red-700 dark:text-red-300 text-[12.5px] flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: `w-full py-3.5 px-6 rounded-xl active:scale-[0.99] text-white text-[14.5px] font-bold transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer ${currentMode === "tuition" ? "bg-[#BF1C2C] hover:bg-[#9E1523]" : "bg-[#19407e] hover:bg-[#133263]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ادامه و انتقال به صفحه پرداخت ", gatewayLabel] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" })]
								})
							]
						}),
						step === "gateway" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZarinPalGatewaySimulator, {
							amount: payableAmount,
							courseTitle: currentMode === "tuition" ? targetTitle : `بیعانه نوبت تعیین سطح (${targetTitle})`,
							studentName,
							phone: normalizeDigits(phone).replace(/[^0-9]/g, "") || phone,
							branchName: `آموزشگاه موسیقی چنگ — شعبه ${branch}`,
							providerName: gatewayLabel,
							onSuccess: handleGatewaySuccess,
							onCancel: () => setStep("info")
						}),
						step === "result" && receipt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-5 text-center py-2 relative z-10 animate-fade-in",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center ring-4 ring-emerald-500/20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, { className: "w-9 h-9" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-[19px] sm:text-[21px] font-black text-emerald-700 dark:text-emerald-400 mb-1",
									children: receipt.flowType === "tuition" ? "پرداخت شهریه با موفقیت انجام شد" : "رزرو نوبت تعیین سطح قطعی شد"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[13px] text-[#525250] dark:text-[#B8B0A6]",
									children: "رسید دیجیتال ثبت‌نام در سیستم آموزشگاه چنگ صادر گردید."
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 sm:p-5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 text-right space-y-2.5 text-[13px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#525250] dark:text-[#B8B0A6]",
												children: "نوع تراکنش:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#141414] dark:text-white",
												children: receipt.flowType === "tuition" ? "پرداخت کامل شهریه ترم" : "بیعانه رزرو تعیین سطح"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#525250] dark:text-[#B8B0A6]",
												children: "عنوان دوره / ارزیابی:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#BF1C2C] dark:text-[#E04858]",
												children: receipt.courseTitle
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#525250] dark:text-[#B8B0A6]",
												children: "شماره پیگیری (RRN):"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-bold text-[#141414] dark:text-white tabular-nums",
												dir: "ltr",
												children: receipt.trackingCode
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#525250] dark:text-[#B8B0A6]",
												children: "شناسه مرجع (RefId):"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono font-bold text-[#19407e] dark:text-sky-300 tabular-nums",
												dir: "ltr",
												children: receipt.refId
											})]
										}),
										receipt.branch && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#525250] dark:text-[#B8B0A6]",
												children: "شعبه آموزشگاه:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-[#141414] dark:text-white",
												children: ["شعبه ", receipt.branch]
											})]
										}),
										receipt.preferredTime && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#525250] dark:text-[#B8B0A6]",
												children: "بازه زمانی:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#141414] dark:text-white",
												children: receipt.preferredTime
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#525250] dark:text-[#B8B0A6]",
												children: "هنرجو:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-[#141414] dark:text-white",
												children: [
													receipt.studentName,
													" (",
													receipt.phone,
													")"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center gap-3 border-b border-[#ECEBE8] dark:border-white/10 pb-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#525250] dark:text-[#B8B0A6]",
												children: "مبلغ پرداخت شده:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-black text-[15.5px] text-[#BF1C2C] dark:text-[#E04858] tabular-nums",
												children: [receipt.amount.toLocaleString("fa-IR"), " تومان"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#525250] dark:text-[#B8B0A6]",
												children: "زمان ثبت تراکنش:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#141414] dark:text-white font-mono text-[12px] tabular-nums",
												children: receipt.date
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handlePrintReceipt,
										className: "px-4 py-2.5 rounded-xl border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] flex items-center justify-center gap-1.5 transition-colors cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "چاپ / ذخیره رسید" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: onClose,
											className: "py-2.5 px-5 rounded-xl bg-[#BF1C2C] text-white font-bold text-[13px] hover:bg-[#9E1523] transition-colors cursor-pointer",
											children: "تایید و بستن"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#contact",
											onClick: onClose,
											className: "py-2.5 px-4 rounded-xl bg-[#141414] dark:bg-white text-white dark:text-[#141414] font-bold text-[13px] hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "هماهنگی زمان کلاس" })]
										})]
									})]
								})
							]
						})
					]
				})
			]
		})
	}), document.body);
};
//#endregion
export { PaymentModal };
