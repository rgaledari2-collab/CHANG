const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Story-Dg5HFRam.js","./rolldown-runtime-7_rZTKki.js","./icons-vendor-0J5S00vq.js","./react-vendor-CrrEpezO.js","./Stats-CnJ5QPiJ.js","./Teachers-BUPZNHsD.js","./Manifesto-BMK-SoPv.js","./Events-BmaYvS7z.js","./ContactForm-CH5Ab56H.js","./PaymentGatewayHall-Bog-QpCr.js","./Lightbox-BsbmzY3z.js","./PaymentModal-SL-jUhkC.js","./AdminDashboardModal--7Jrbb5i.js","./GoogleDrivePanel-nqadyALI.js"])))=>i.map(i=>d[i]);
import { a as __toESM, i as __toCommonJS, n as __esmMin, r as __exportAll } from "./rolldown-runtime-7_rZTKki.js";
import { D as Phone, Et as require_react, F as MessageCircle, G as House, H as Instagram, I as Menu, K as History, L as MapPin, N as Moon, O as PhoneCall, Tt as ArrowLeft, X as GraduationCap, Y as HardDrive, _ as Settings2, _t as ChevronLeft, bt as Calendar, ct as CreditCard, d as Sun, dt as Clock, f as Sparkles, ft as CircleCheck, gt as ChevronRight, ht as ChevronUp, i as Volume2, j as Music, lt as Compass, n as X, ot as ExternalLink, p as Smile, q as Heart, s as UserCheck, vt as ChevronDown, wt as ArrowUpRight, x as RotateCcw, xt as CalendarCheck, yt as ChartColumn, z as Lock } from "./icons-vendor-0J5S00vq.js";
import { n as require_client, r as require_react_dom, t as require_jsx_runtime } from "./react-vendor-CrrEpezO.js";
//#region \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
//#endregion
//#region node_modules/framer-motion/dist/es/context/LayoutGroupContext.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var LayoutGroupContext = (0, import_react.createContext)({});
//#endregion
//#region node_modules/framer-motion/dist/es/utils/use-constant.mjs
/**
* Creates a constant value over the lifecycle of a component.
*
* Even if `useMemo` is provided an empty array as its final argument, it doesn't offer
* a guarantee that it won't re-run for performance reasons later on. By using `useConstant`
* you can ensure that initialisers don't execute twice or more.
*/
function useConstant(init) {
	const ref = (0, import_react.useRef)(null);
	if (ref.current === null) ref.current = init();
	return ref.current;
}
//#endregion
//#region node_modules/framer-motion/dist/es/utils/use-isomorphic-effect.mjs
var useIsomorphicLayoutEffect = typeof window !== "undefined" ? import_react.useLayoutEffect : import_react.useEffect;
//#endregion
//#region node_modules/framer-motion/dist/es/context/PresenceContext.mjs
/**
* @public
*/
var PresenceContext = /* @__PURE__ */ (0, import_react.createContext)(null);
//#endregion
//#region node_modules/motion-utils/dist/es/array.mjs
function addUniqueItem(arr, item) {
	if (arr.indexOf(item) === -1) arr.push(item);
}
function removeItem(arr, item) {
	const index = arr.indexOf(item);
	if (index > -1) arr.splice(index, 1);
}
//#endregion
//#region node_modules/motion-utils/dist/es/clamp.mjs
var clamp = (min, max, v) => {
	if (v > max) return max;
	if (v < min) return min;
	return v;
};
//#endregion
//#region node_modules/motion-utils/dist/es/global-config.mjs
var MotionGlobalConfig = {};
//#endregion
//#region node_modules/motion-utils/dist/es/is-numerical-string.mjs
/**
* Check if value is a numerical string, ie a string that is purely a number eg "100" or "-100.1"
*/
var isNumericalString = (v) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(v);
//#endregion
//#region node_modules/motion-utils/dist/es/is-object.mjs
var isObject = (value) => typeof value === "object" && value !== null;
//#endregion
//#region node_modules/motion-utils/dist/es/is-zero-value-string.mjs
/**
* Check if the value is a zero value string like "0px" or "0%"
*/
var isZeroValueString = (v) => /^0[^.\s]+$/u.test(v);
//#endregion
//#region node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function memo(callback) {
	let result;
	return () => {
		if (result === void 0) result = callback();
		return result;
	};
}
//#endregion
//#region node_modules/motion-utils/dist/es/noop.mjs
var noop = /* @__NO_SIDE_EFFECTS__ */ (any) => any;
//#endregion
//#region node_modules/motion-utils/dist/es/pipe.mjs
/**
* Pipe
* Compose other transformers to run linearily
* pipe(min(20), max(40))
* @param  {...functions} transformers
* @return {function}
*/
var pipe = (...transformers) => transformers.reduce((a, b) => (v) => b(a(v)));
//#endregion
//#region node_modules/motion-utils/dist/es/progress.mjs
var progress = /* @__NO_SIDE_EFFECTS__ */ (from, to, value) => {
	const range = to - from;
	return range ? (value - from) / range : 1;
};
//#endregion
//#region node_modules/motion-utils/dist/es/subscription-manager.mjs
var SubscriptionManager = class {
	constructor() {
		this.subscriptions = [];
	}
	add(handler) {
		addUniqueItem(this.subscriptions, handler);
		return () => removeItem(this.subscriptions, handler);
	}
	notify(a, b, c) {
		const numSubscriptions = this.subscriptions.length;
		if (!numSubscriptions) return;
		if (numSubscriptions === 1)
 /**
		* If there's only a single handler we can just call it without invoking a loop.
		*/
		this.subscriptions[0](a, b, c);
		else for (let i = 0; i < numSubscriptions; i++) {
			/**
			* Check whether the handler exists before firing as it's possible
			* the subscriptions were modified during this loop running.
			*/
			const handler = this.subscriptions[i];
			handler && handler(a, b, c);
		}
	}
	getSize() {
		return this.subscriptions.length;
	}
	clear() {
		this.subscriptions.length = 0;
	}
};
//#endregion
//#region node_modules/motion-utils/dist/es/time-conversion.mjs
/**
* Converts seconds to milliseconds
*
* @param seconds - Time in seconds.
* @return milliseconds - Converted time in milliseconds.
*/
var secondsToMilliseconds = /* @__NO_SIDE_EFFECTS__ */ (seconds) => seconds * 1e3;
var millisecondsToSeconds = /* @__NO_SIDE_EFFECTS__ */ (milliseconds) => milliseconds / 1e3;
//#endregion
//#region node_modules/motion-utils/dist/es/velocity-per-second.mjs
var velocityPerSecond = /* @__NO_SIDE_EFFECTS__ */ (velocity, frameDuration) => frameDuration ? velocity * (1e3 / frameDuration) : 0;
//#endregion
//#region node_modules/motion-utils/dist/es/easing/cubic-bezier.mjs
var calcBezier = (t, a1, a2) => (((1 - 3 * a2 + 3 * a1) * t + (3 * a2 - 6 * a1)) * t + 3 * a1) * t;
var subdivisionPrecision = 1e-7;
var subdivisionMaxIterations = 12;
function binarySubdivide(x, lowerBound, upperBound, mX1, mX2) {
	let currentX;
	let currentT;
	let i = 0;
	do {
		currentT = lowerBound + (upperBound - lowerBound) / 2;
		currentX = calcBezier(currentT, mX1, mX2) - x;
		if (currentX > 0) upperBound = currentT;
		else lowerBound = currentT;
	} while (Math.abs(currentX) > subdivisionPrecision && ++i < subdivisionMaxIterations);
	return currentT;
}
/*#__NO_SIDE_EFFECTS__*/
function cubicBezier(mX1, mY1, mX2, mY2) {
	if (mX1 === mY1 && mX2 === mY2) return noop;
	const getTForX = (aX) => binarySubdivide(aX, 0, 1, mX1, mX2);
	return (t) => t === 0 || t === 1 ? t : calcBezier(getTForX(t), mY1, mY2);
}
//#endregion
//#region node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var mirrorEasing = /* @__NO_SIDE_EFFECTS__ */ (easing) => (p) => p <= .5 ? easing(2 * p) / 2 : (2 - easing(2 * (1 - p))) / 2;
//#endregion
//#region node_modules/motion-utils/dist/es/easing/modifiers/reverse.mjs
var reverseEasing = /* @__NO_SIDE_EFFECTS__ */ (easing) => (p) => 1 - easing(1 - p);
//#endregion
//#region node_modules/motion-utils/dist/es/easing/back.mjs
var backOut = /*@__PURE__*/ cubicBezier(.33, 1.53, .69, .99);
var backIn = /*@__PURE__*/ reverseEasing(backOut);
var backInOut = /*@__PURE__*/ mirrorEasing(backIn);
//#endregion
//#region node_modules/motion-utils/dist/es/easing/anticipate.mjs
var anticipate = (p) => p >= 1 ? 1 : (p *= 2) < 1 ? .5 * backIn(p) : .5 * (2 - Math.pow(2, -10 * (p - 1)));
//#endregion
//#region node_modules/motion-utils/dist/es/easing/circ.mjs
var circIn = (p) => 1 - Math.sin(Math.acos(p));
var circOut = /* @__PURE__ */ reverseEasing(circIn);
var circInOut = /* @__PURE__ */ mirrorEasing(circIn);
//#endregion
//#region node_modules/motion-utils/dist/es/easing/ease.mjs
var easeIn = /*@__PURE__*/ cubicBezier(.42, 0, 1, 1);
var easeOut = /*@__PURE__*/ cubicBezier(0, 0, .58, 1);
var easeInOut = /*@__PURE__*/ cubicBezier(.42, 0, .58, 1);
//#endregion
//#region node_modules/motion-utils/dist/es/easing/utils/is-easing-array.mjs
var isEasingArray = /* @__NO_SIDE_EFFECTS__ */ (ease) => {
	return Array.isArray(ease) && typeof ease[0] !== "number";
};
//#endregion
//#region node_modules/motion-utils/dist/es/easing/utils/is-bezier-definition.mjs
var isBezierDefinition = /* @__NO_SIDE_EFFECTS__ */ (easing) => Array.isArray(easing) && typeof easing[0] === "number";
//#endregion
//#region node_modules/motion-utils/dist/es/easing/utils/map.mjs
var easingLookup = {
	linear: noop,
	easeIn,
	easeInOut,
	easeOut,
	circIn,
	circInOut,
	circOut,
	backIn,
	backInOut,
	backOut,
	anticipate
};
var isValidEasing = (easing) => {
	return typeof easing === "string";
};
var easingDefinitionToFunction = (definition) => {
	if (/* @__PURE__ */ isBezierDefinition(definition)) {
		definition.length;
		const [x1, y1, x2, y2] = definition;
		return /* @__PURE__ */ cubicBezier(x1, y1, x2, y2);
	} else if (isValidEasing(definition)) {
		easingLookup[definition], `${definition}`;
		return easingLookup[definition];
	}
	return definition;
};
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/order.mjs
var stepsOrder = [
	"setup",
	"read",
	"resolveKeyframes",
	"preUpdate",
	"update",
	"preRender",
	"render",
	"postRender"
];
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/render-step.mjs
function createRenderStep(runNextFrame) {
	/**
	* We create and reuse two queues, one to queue jobs for the current frame
	* and one for the next. We reuse to avoid triggering GC after x frames.
	*/
	let thisFrame = /* @__PURE__ */ new Set();
	let nextFrame = /* @__PURE__ */ new Set();
	/**
	* Track whether we're currently processing jobs in this step. This way
	* we can decide whether to schedule new jobs for this frame or next.
	*/
	let isProcessing = false;
	let flushNextFrame = false;
	/**
	* A set of processes which were marked keepAlive when scheduled.
	*/
	const toKeepAlive = /* @__PURE__ */ new WeakSet();
	let latestFrameData = {
		delta: 0,
		timestamp: 0,
		isProcessing: false
	};
	function triggerCallback(callback) {
		if (toKeepAlive.has(callback)) {
			step.schedule(callback);
			runNextFrame();
		}
		callback(latestFrameData);
	}
	const step = {
		/**
		* Schedule a process to run on the next frame.
		*/
		schedule: (callback, keepAlive = false, immediate = false) => {
			const queue = immediate && isProcessing ? thisFrame : nextFrame;
			if (keepAlive) toKeepAlive.add(callback);
			queue.add(callback);
			return callback;
		},
		/**
		* Cancel the provided callback from running on the next frame.
		*/
		cancel: (callback) => {
			nextFrame.delete(callback);
			toKeepAlive.delete(callback);
		},
		/**
		* Execute all schedule callbacks.
		*/
		process: (frameData) => {
			latestFrameData = frameData;
			/**
			* If we're already processing we've probably been triggered by a flushSync
			* inside an existing process. Instead of executing, mark flushNextFrame
			* as true and ensure we flush the following frame at the end of this one.
			*/
			if (isProcessing) {
				flushNextFrame = true;
				return;
			}
			isProcessing = true;
			const prevFrame = thisFrame;
			thisFrame = nextFrame;
			nextFrame = prevFrame;
			thisFrame.forEach(triggerCallback);
			thisFrame.clear();
			isProcessing = false;
			if (flushNextFrame) {
				flushNextFrame = false;
				step.process(frameData);
			}
		}
	};
	return step;
}
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/batcher.mjs
var maxElapsed$1 = 40;
function createRenderBatcher(scheduleNextBatch, allowKeepAlive) {
	let runNextFrame = false;
	let useDefaultElapsed = true;
	const state = {
		delta: 0,
		timestamp: 0,
		isProcessing: false
	};
	const flagRunNextFrame = () => runNextFrame = true;
	const steps = stepsOrder.reduce((acc, key) => {
		acc[key] = createRenderStep(flagRunNextFrame);
		return acc;
	}, {});
	const { setup, read, resolveKeyframes, preUpdate, update, preRender, render, postRender } = steps;
	const processBatch = () => {
		const useManualTiming = MotionGlobalConfig.useManualTiming;
		const timestamp = useManualTiming ? state.timestamp : performance.now();
		runNextFrame = false;
		if (!useManualTiming) state.delta = useDefaultElapsed ? 1e3 / 60 : Math.max(Math.min(timestamp - state.timestamp, maxElapsed$1), 1);
		state.timestamp = timestamp;
		state.isProcessing = true;
		setup.process(state);
		read.process(state);
		resolveKeyframes.process(state);
		preUpdate.process(state);
		update.process(state);
		preRender.process(state);
		render.process(state);
		postRender.process(state);
		state.isProcessing = false;
		if (runNextFrame && allowKeepAlive) {
			useDefaultElapsed = false;
			scheduleNextBatch(processBatch);
		}
	};
	const wake = () => {
		runNextFrame = true;
		useDefaultElapsed = true;
		if (!state.isProcessing) scheduleNextBatch(processBatch);
	};
	const schedule = stepsOrder.reduce((acc, key) => {
		const step = steps[key];
		acc[key] = (process, keepAlive = false, immediate = false) => {
			if (!runNextFrame) wake();
			return step.schedule(process, keepAlive, immediate);
		};
		return acc;
	}, {});
	const cancel = (process) => {
		for (let i = 0; i < stepsOrder.length; i++) steps[stepsOrder[i]].cancel(process);
	};
	return {
		schedule,
		cancel,
		state,
		steps
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/frame.mjs
var { schedule: frame, cancel: cancelFrame, state: frameData, steps: frameSteps } = /* @__PURE__ */ createRenderBatcher(typeof requestAnimationFrame !== "undefined" ? requestAnimationFrame : noop, true);
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/sync-time.mjs
var now;
function clearTime() {
	now = void 0;
}
/**
* An eventloop-synchronous alternative to performance.now().
*
* Ensures that time measurements remain consistent within a synchronous context.
* Usually calling performance.now() twice within the same synchronous context
* will return different values which isn't useful for animations when we're usually
* trying to sync animations to the same frame.
*/
var time = {
	now: () => {
		if (now === void 0) time.set(frameData.isProcessing || MotionGlobalConfig.useManualTiming ? frameData.timestamp : performance.now());
		return now;
	},
	set: (newTime) => {
		now = newTime;
		queueMicrotask(clearTime);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/is-css-variable.mjs
var checkStringStartsWith = (token) => (key) => typeof key === "string" && key.startsWith(token);
var isCSSVariableName = /*@__PURE__*/ checkStringStartsWith("--");
var startsAsVariableToken = /*@__PURE__*/ checkStringStartsWith("var(--");
var isCSSVariableToken = (value) => {
	if (!startsAsVariableToken(value)) return false;
	return singleCssVariableRegex.test(value.split("/*")[0].trim());
};
var singleCssVariableRegex = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
/**
* Check if a value contains a CSS variable anywhere (e.g. inside calc()).
* Unlike isCSSVariableToken which checks if the value IS a var() token,
* this checks if the value CONTAINS var() somewhere in the string.
*/
function containsCSSVariable(value) {
	if (typeof value !== "string") return false;
	return value.split("/*")[0].includes("var(--");
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var number = {
	test: (v) => typeof v === "number",
	parse: parseFloat,
	transform: (v) => v
};
var alpha = {
	...number,
	transform: (v) => clamp(0, 1, v)
};
var scale = {
	...number,
	default: 1
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/sanitize.mjs
var sanitize = (v) => Math.round(v * 1e5) / 1e5;
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/float-regex.mjs
var floatRegex = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/is-nullish.mjs
function isNullish(v) {
	return v == null;
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
var singleColorRegex = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/color/utils.mjs
/**
* Returns true if the provided string is a color, ie rgba(0,0,0,0) or #000,
* but false if a number or multiple colors
*/
var isColorString = (type, testProp) => (v) => {
	return Boolean(typeof v === "string" && singleColorRegex.test(v) && v.startsWith(type) || testProp && !isNullish(v) && Object.prototype.hasOwnProperty.call(v, testProp));
};
var splitColor = (aName, bName, cName) => (v) => {
	if (typeof v !== "string") return v;
	const [a, b, c, alpha] = v.match(floatRegex);
	return {
		[aName]: parseFloat(a),
		[bName]: parseFloat(b),
		[cName]: parseFloat(c),
		alpha: alpha !== void 0 ? parseFloat(alpha) : 1
	};
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/color/rgba.mjs
var clampRgbUnit = (v) => clamp(0, 255, v);
var rgbUnit = {
	...number,
	transform: (v) => Math.round(clampRgbUnit(v))
};
var rgba = {
	test: /*@__PURE__*/ isColorString("rgb", "red"),
	parse: /*@__PURE__*/ splitColor("red", "green", "blue"),
	transform: ({ red, green, blue, alpha: alpha$1 = 1 }) => "rgba(" + rgbUnit.transform(red) + ", " + rgbUnit.transform(green) + ", " + rgbUnit.transform(blue) + ", " + sanitize(alpha.transform(alpha$1)) + ")"
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/color/hex.mjs
function parseHex(v) {
	let r = "";
	let g = "";
	let b = "";
	let a = "";
	if (v.length > 5) {
		r = v.substring(1, 3);
		g = v.substring(3, 5);
		b = v.substring(5, 7);
		a = v.substring(7, 9);
	} else {
		r = v.substring(1, 2);
		g = v.substring(2, 3);
		b = v.substring(3, 4);
		a = v.substring(4, 5);
		r += r;
		g += g;
		b += b;
		a += a;
	}
	return {
		red: parseInt(r, 16),
		green: parseInt(g, 16),
		blue: parseInt(b, 16),
		alpha: a ? parseInt(a, 16) / 255 : 1
	};
}
var hex = {
	test: /*@__PURE__*/ isColorString("#"),
	parse: parseHex,
	transform: rgba.transform
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/numbers/units.mjs
var createUnitType = /* @__NO_SIDE_EFFECTS__ */ (unit) => ({
	test: (v) => typeof v === "string" && v.endsWith(unit) && v.split(" ").length === 1,
	parse: parseFloat,
	transform: (v) => `${v}${unit}`
});
var degrees = /*@__PURE__*/ createUnitType("deg");
var percent = /*@__PURE__*/ createUnitType("%");
var px = /*@__PURE__*/ createUnitType("px");
var vh = /*@__PURE__*/ createUnitType("vh");
var vw = /*@__PURE__*/ createUnitType("vw");
var progressPercentage = /*@__PURE__*/ (() => ({
	...percent,
	parse: (v) => percent.parse(v) / 100,
	transform: (v) => percent.transform(v * 100)
}))();
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/color/hsla.mjs
var hsla = {
	test: /*@__PURE__*/ isColorString("hsl", "hue"),
	parse: /*@__PURE__*/ splitColor("hue", "saturation", "lightness"),
	transform: ({ hue, saturation, lightness, alpha: alpha$1 = 1 }) => {
		return "hsla(" + Math.round(hue) + ", " + percent.transform(sanitize(saturation)) + ", " + percent.transform(sanitize(lightness)) + ", " + sanitize(alpha.transform(alpha$1)) + ")";
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/color/index.mjs
var color = {
	test: (v) => rgba.test(v) || hex.test(v) || hsla.test(v),
	parse: (v) => {
		if (rgba.test(v)) return rgba.parse(v);
		else if (hsla.test(v)) return hsla.parse(v);
		else return hex.parse(v);
	},
	transform: (v) => {
		return typeof v === "string" ? v : v.hasOwnProperty("red") ? rgba.transform(v) : hsla.transform(v);
	},
	getAnimatableNone: (v) => {
		const parsed = color.parse(v);
		parsed.alpha = 0;
		return color.transform(parsed);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/color-regex.mjs
var colorRegex = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/complex/index.mjs
function test(v) {
	return isNaN(v) && typeof v === "string" && (v.match(floatRegex)?.length || 0) + (v.match(colorRegex)?.length || 0) > 0;
}
var NUMBER_TOKEN = "number";
var COLOR_TOKEN = "color";
var VAR_TOKEN = "var";
var VAR_FUNCTION_TOKEN = "var(";
var SPLIT_TOKEN = "${}";
var complexRegex = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function analyseComplexValue(value) {
	const originalValue = value.toString();
	const values = [];
	const indexes = {
		color: [],
		number: [],
		var: []
	};
	const types = [];
	let i = 0;
	return {
		values,
		split: originalValue.replace(complexRegex, (parsedValue) => {
			if (color.test(parsedValue)) {
				indexes.color.push(i);
				types.push(COLOR_TOKEN);
				values.push(color.parse(parsedValue));
			} else if (parsedValue.startsWith(VAR_FUNCTION_TOKEN)) {
				indexes.var.push(i);
				types.push(VAR_TOKEN);
				values.push(parsedValue);
			} else {
				indexes.number.push(i);
				types.push(NUMBER_TOKEN);
				values.push(parseFloat(parsedValue));
			}
			++i;
			return SPLIT_TOKEN;
		}).split(SPLIT_TOKEN),
		indexes,
		types
	};
}
function parseComplexValue(v) {
	return analyseComplexValue(v).values;
}
function buildTransformer({ split, types }) {
	const numSections = split.length;
	return (v) => {
		let output = "";
		for (let i = 0; i < numSections; i++) {
			output += split[i];
			if (v[i] !== void 0) {
				const type = types[i];
				if (type === NUMBER_TOKEN) output += sanitize(v[i]);
				else if (type === COLOR_TOKEN) output += color.transform(v[i]);
				else output += v[i];
			}
		}
		return output;
	};
}
function createTransformer(source) {
	return buildTransformer(analyseComplexValue(source));
}
var convertNumbersToZero = (v) => typeof v === "number" ? 0 : color.test(v) ? color.getAnimatableNone(v) : v;
/**
* Convert a parsed value to its zero equivalent, but preserve numbers
* that act as divisors in CSS calc() expressions.
*
* analyseComplexValue extracts numbers from CSS strings and puts the
* surrounding text into a `split` template array. For example:
*   "calc(var(--gap) / 5)"  →  values: [var(--gap), 5]
*                               split:  ["calc(", " / ", ")"]
*
* When building a zero-equivalent for animation, naively zeroing all
* numbers turns the divisor into 0 → "calc(var(--gap) / 0)" → NaN.
* We detect this by checking whether the text preceding a number
* (split[i]) ends with "/" — the CSS calc division operator.
*/
var convertToZero = (value, splitBefore) => {
	if (typeof value === "number") return splitBefore?.trim().endsWith("/") ? value : 0;
	return convertNumbersToZero(value);
};
function getAnimatableNone$1(v) {
	const info = analyseComplexValue(v);
	return buildTransformer(info)(info.values.map((value, i) => convertToZero(value, info.split[i])));
}
var complex = {
	test,
	parse: parseComplexValue,
	createTransformer,
	getAnimatableNone: getAnimatableNone$1
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function hueToRgb(p, q, t) {
	if (t < 0) t += 1;
	if (t > 1) t -= 1;
	if (t < 1 / 6) return p + (q - p) * 6 * t;
	if (t < 1 / 2) return q;
	if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
	return p;
}
function hslaToRgba({ hue, saturation, lightness, alpha }) {
	hue /= 360;
	saturation /= 100;
	lightness /= 100;
	let red = 0;
	let green = 0;
	let blue = 0;
	if (!saturation) red = green = blue = lightness;
	else {
		const q = lightness < .5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
		const p = 2 * lightness - q;
		red = hueToRgb(p, q, hue + 1 / 3);
		green = hueToRgb(p, q, hue);
		blue = hueToRgb(p, q, hue - 1 / 3);
	}
	return {
		red: Math.round(red * 255),
		green: Math.round(green * 255),
		blue: Math.round(blue * 255),
		alpha
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function mixImmediate(a, b) {
	return (p) => p > 0 ? b : a;
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/mix/number.mjs
var mixNumber$1 = (from, to, progress) => {
	return from + (to - from) * progress;
};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/mix/color.mjs
var mixLinearColor = (from, to, v) => {
	const fromExpo = from * from;
	const expo = v * (to * to - fromExpo) + fromExpo;
	return expo < 0 ? 0 : Math.sqrt(expo);
};
var colorTypes = [
	hex,
	rgba,
	hsla
];
var getColorType = (v) => colorTypes.find((type) => type.test(v));
function asRGBA(color) {
	const type = getColorType(color);
	`${color}`;
	if (!Boolean(type)) return false;
	let model = type.parse(color);
	if (type === hsla) model = hslaToRgba(model);
	return model;
}
var mixColor = (from, to) => {
	const fromRGBA = asRGBA(from);
	const toRGBA = asRGBA(to);
	if (!fromRGBA || !toRGBA) return mixImmediate(from, to);
	const blended = { ...fromRGBA };
	return (v) => {
		blended.red = mixLinearColor(fromRGBA.red, toRGBA.red, v);
		blended.green = mixLinearColor(fromRGBA.green, toRGBA.green, v);
		blended.blue = mixLinearColor(fromRGBA.blue, toRGBA.blue, v);
		blended.alpha = mixNumber$1(fromRGBA.alpha, toRGBA.alpha, v);
		return rgba.transform(blended);
	};
};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/mix/visibility.mjs
var invisibleValues = /* @__PURE__ */ new Set(["none", "hidden"]);
/**
* Returns a function that, when provided a progress value between 0 and 1,
* will return the "none" or "hidden" string only when the progress is that of
* the origin or target.
*/
function mixVisibility(origin, target) {
	if (invisibleValues.has(origin)) return (p) => p <= 0 ? origin : target;
	else return (p) => p >= 1 ? target : origin;
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function mixNumber(a, b) {
	return (p) => mixNumber$1(a, b, p);
}
function getMixer(a) {
	if (typeof a === "number") return mixNumber;
	else if (typeof a === "string") return isCSSVariableToken(a) ? mixImmediate : color.test(a) ? mixColor : mixComplex;
	else if (Array.isArray(a)) return mixArray;
	else if (typeof a === "object") return color.test(a) ? mixColor : mixObject;
	return mixImmediate;
}
function mixArray(a, b) {
	const output = [...a];
	const numValues = output.length;
	const blendValue = a.map((v, i) => getMixer(v)(v, b[i]));
	return (p) => {
		for (let i = 0; i < numValues; i++) output[i] = blendValue[i](p);
		return output;
	};
}
function mixObject(a, b) {
	const output = {
		...a,
		...b
	};
	const blendValue = {};
	for (const key in output) if (a[key] !== void 0 && b[key] !== void 0) blendValue[key] = getMixer(a[key])(a[key], b[key]);
	return (v) => {
		for (const key in blendValue) output[key] = blendValue[key](v);
		return output;
	};
}
function matchOrder(origin, target) {
	const orderedOrigin = [];
	const pointers = {
		color: 0,
		var: 0,
		number: 0
	};
	for (let i = 0; i < target.values.length; i++) {
		const type = target.types[i];
		const originIndex = origin.indexes[type][pointers[type]];
		const originValue = origin.values[originIndex] ?? 0;
		orderedOrigin[i] = originValue;
		pointers[type]++;
	}
	return orderedOrigin;
}
var mixComplex = (origin, target) => {
	const template = complex.createTransformer(target);
	const originStats = analyseComplexValue(origin);
	const targetStats = analyseComplexValue(target);
	if (originStats.indexes.var.length === targetStats.indexes.var.length && originStats.indexes.color.length === targetStats.indexes.color.length && originStats.indexes.number.length >= targetStats.indexes.number.length) {
		if (invisibleValues.has(origin) && !targetStats.values.length || invisibleValues.has(target) && !originStats.values.length) return mixVisibility(origin, target);
		return pipe(mixArray(matchOrder(originStats, targetStats), targetStats.values), template);
	} else {
		`${origin}${target}`;
		return mixImmediate(origin, target);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/mix/index.mjs
function mix(from, to, p) {
	if (typeof from === "number" && typeof to === "number" && typeof p === "number") return mixNumber$1(from, to, p);
	return getMixer(from)(from, to);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/drivers/frame.mjs
var frameloopDriver = (update) => {
	const passTimestamp = ({ timestamp }) => update(timestamp);
	return {
		start: (keepAlive = true) => frame.update(passTimestamp, keepAlive),
		stop: () => cancelFrame(passTimestamp),
		/**
		* If we're processing this frame we can use the
		* framelocked timestamp to keep things in sync.
		*/
		now: () => frameData.isProcessing ? frameData.timestamp : time.now()
	};
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/utils/linear.mjs
var generateLinearEasing = (easing, duration, resolution = 10) => {
	let points = "";
	const numPoints = Math.max(Math.round(duration / resolution), 2);
	for (let i = 0; i < numPoints; i++) points += Math.round(easing(i / (numPoints - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${points.substring(0, points.length - 2)})`;
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/utils/calc-duration.mjs
/**
* Implement a practical max duration for keyframe generation
* to prevent infinite loops
*/
var maxGeneratorDuration = 2e4;
function calcGeneratorDuration(generator) {
	let duration = 0;
	const timeStep = 50;
	let state = generator.next(duration);
	while (!state.done && duration < 2e4) {
		duration += timeStep;
		state = generator.next(duration);
	}
	return duration >= 2e4 ? Infinity : duration;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
/**
* Create a progress => progress easing function from a generator.
*/
function createGeneratorEasing(options, scale = 100, createGenerator) {
	const generator = createGenerator({
		...options,
		keyframes: [0, scale]
	});
	const duration = Math.min(calcGeneratorDuration(generator), maxGeneratorDuration);
	return {
		type: "keyframes",
		ease: (progress) => {
			return generator.next(duration * progress).value / scale;
		},
		duration: /* @__PURE__ */ millisecondsToSeconds(duration)
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var springDefaults = {
	stiffness: 100,
	damping: 10,
	mass: 1,
	velocity: 0,
	duration: 800,
	bounce: .3,
	visualDuration: .3,
	restSpeed: {
		granular: .01,
		default: 2
	},
	restDelta: {
		granular: .005,
		default: .5
	},
	minDuration: .01,
	maxDuration: 10,
	minDamping: .05,
	maxDamping: 1
};
function calcAngularFreq(undampedFreq, dampingRatio) {
	return undampedFreq * Math.sqrt(1 - dampingRatio * dampingRatio);
}
var rootIterations = 12;
function approximateRoot(envelope, derivative, initialGuess) {
	let result = initialGuess;
	for (let i = 1; i < rootIterations; i++) result = result - envelope(result) / derivative(result);
	return result;
}
/**
* This is ported from the Framer implementation of duration-based spring resolution.
*/
var safeMin = .001;
function findSpring({ duration = springDefaults.duration, bounce = springDefaults.bounce, velocity = springDefaults.velocity, mass = springDefaults.mass }) {
	let envelope;
	let derivative;
	springDefaults.maxDuration;
	let dampingRatio = 1 - bounce;
	/**
	* Restrict dampingRatio and duration to within acceptable ranges.
	*/
	dampingRatio = clamp(springDefaults.minDamping, springDefaults.maxDamping, dampingRatio);
	duration = clamp(springDefaults.minDuration, springDefaults.maxDuration, /* @__PURE__ */ millisecondsToSeconds(duration));
	if (dampingRatio < 1) {
		/**
		* Underdamped spring
		*/
		envelope = (undampedFreq) => {
			const exponentialDecay = undampedFreq * dampingRatio;
			const delta = exponentialDecay * duration;
			const a = exponentialDecay - velocity;
			const b = calcAngularFreq(undampedFreq, dampingRatio);
			const c = Math.exp(-delta);
			return safeMin - a / b * c;
		};
		derivative = (undampedFreq) => {
			const delta = undampedFreq * dampingRatio * duration;
			const d = delta * velocity + velocity;
			const e = Math.pow(dampingRatio, 2) * Math.pow(undampedFreq, 2) * duration;
			const f = Math.exp(-delta);
			const g = calcAngularFreq(Math.pow(undampedFreq, 2), dampingRatio);
			return (-envelope(undampedFreq) + safeMin > 0 ? -1 : 1) * ((d - e) * f) / g;
		};
	} else {
		/**
		* Critically-damped spring
		*/
		envelope = (undampedFreq) => {
			return -.001 + Math.exp(-undampedFreq * duration) * ((undampedFreq - velocity) * duration + 1);
		};
		derivative = (undampedFreq) => {
			return Math.exp(-undampedFreq * duration) * ((velocity - undampedFreq) * (duration * duration));
		};
	}
	const initialGuess = 5 / duration;
	const undampedFreq = approximateRoot(envelope, derivative, initialGuess);
	duration = /* @__PURE__ */ secondsToMilliseconds(duration);
	if (isNaN(undampedFreq)) return {
		stiffness: springDefaults.stiffness,
		damping: springDefaults.damping,
		duration
	};
	else {
		const stiffness = Math.pow(undampedFreq, 2) * mass;
		return {
			stiffness,
			damping: dampingRatio * 2 * Math.sqrt(mass * stiffness),
			duration
		};
	}
}
var durationKeys = ["duration", "bounce"];
var physicsKeys = [
	"stiffness",
	"damping",
	"mass"
];
function isSpringType(options, keys) {
	return keys.some((key) => options[key] !== void 0);
}
function getSpringOptions(options) {
	let springOptions = {
		velocity: springDefaults.velocity,
		stiffness: springDefaults.stiffness,
		damping: springDefaults.damping,
		mass: springDefaults.mass,
		isResolvedFromDuration: false,
		...options
	};
	if (!isSpringType(options, physicsKeys) && isSpringType(options, durationKeys)) {
		springOptions.velocity = 0;
		if (options.visualDuration) {
			const visualDuration = options.visualDuration;
			const root = 2 * Math.PI / (visualDuration * 1.2);
			const stiffness = root * root;
			const damping = 2 * clamp(.05, 1, 1 - (options.bounce || 0)) * Math.sqrt(stiffness);
			springOptions = {
				...springOptions,
				mass: springDefaults.mass,
				stiffness,
				damping
			};
		} else {
			const derived = findSpring({
				...options,
				velocity: 0
			});
			springOptions = {
				...springOptions,
				...derived,
				mass: springDefaults.mass
			};
			springOptions.isResolvedFromDuration = true;
		}
	}
	return springOptions;
}
function spring(optionsOrVisualDuration = springDefaults.visualDuration, bounce = springDefaults.bounce) {
	const options = typeof optionsOrVisualDuration !== "object" ? {
		visualDuration: optionsOrVisualDuration,
		keyframes: [0, 1],
		bounce
	} : optionsOrVisualDuration;
	let { restSpeed, restDelta } = options;
	const origin = options.keyframes[0];
	const target = options.keyframes[options.keyframes.length - 1];
	/**
	* This is the Iterator-spec return value. We ensure it's mutable rather than using a generator
	* to reduce GC during animation.
	*/
	const state = {
		done: false,
		value: origin
	};
	const { stiffness, damping, mass, duration, velocity, isResolvedFromDuration } = getSpringOptions({
		...options,
		velocity: -/* @__PURE__ */ millisecondsToSeconds(options.velocity || 0)
	});
	const initialVelocity = velocity || 0;
	const dampingRatio = damping / (2 * Math.sqrt(stiffness * mass));
	const initialDelta = target - origin;
	const undampedAngularFreq = /* @__PURE__ */ millisecondsToSeconds(Math.sqrt(stiffness / mass));
	/**
	* If we're working on a granular scale, use smaller defaults for determining
	* when the spring is finished.
	*
	* These defaults have been selected emprically based on what strikes a good
	* ratio between feeling good and finishing as soon as changes are imperceptible.
	*/
	const isGranularScale = Math.abs(initialDelta) < 5;
	restSpeed || (restSpeed = isGranularScale ? springDefaults.restSpeed.granular : springDefaults.restSpeed.default);
	restDelta || (restDelta = isGranularScale ? springDefaults.restDelta.granular : springDefaults.restDelta.default);
	let resolveSpring;
	let resolveVelocity;
	let angularFreq;
	let A;
	let sinCoeff;
	let cosCoeff;
	if (dampingRatio < 1) {
		angularFreq = calcAngularFreq(undampedAngularFreq, dampingRatio);
		A = (initialVelocity + dampingRatio * undampedAngularFreq * initialDelta) / angularFreq;
		resolveSpring = (t) => {
			const envelope = Math.exp(-dampingRatio * undampedAngularFreq * t);
			return target - envelope * (A * Math.sin(angularFreq * t) + initialDelta * Math.cos(angularFreq * t));
		};
		sinCoeff = dampingRatio * undampedAngularFreq * A + initialDelta * angularFreq;
		cosCoeff = dampingRatio * undampedAngularFreq * initialDelta - A * angularFreq;
		resolveVelocity = (t) => {
			return Math.exp(-dampingRatio * undampedAngularFreq * t) * (sinCoeff * Math.sin(angularFreq * t) + cosCoeff * Math.cos(angularFreq * t));
		};
	} else if (dampingRatio === 1) {
		resolveSpring = (t) => target - Math.exp(-undampedAngularFreq * t) * (initialDelta + (initialVelocity + undampedAngularFreq * initialDelta) * t);
		const C = initialVelocity + undampedAngularFreq * initialDelta;
		resolveVelocity = (t) => Math.exp(-undampedAngularFreq * t) * (undampedAngularFreq * C * t - initialVelocity);
	} else {
		const dampedAngularFreq = undampedAngularFreq * Math.sqrt(dampingRatio * dampingRatio - 1);
		resolveSpring = (t) => {
			const envelope = Math.exp(-dampingRatio * undampedAngularFreq * t);
			const freqForT = Math.min(dampedAngularFreq * t, 300);
			return target - envelope * ((initialVelocity + dampingRatio * undampedAngularFreq * initialDelta) * Math.sinh(freqForT) + dampedAngularFreq * initialDelta * Math.cosh(freqForT)) / dampedAngularFreq;
		};
		const P = (initialVelocity + dampingRatio * undampedAngularFreq * initialDelta) / dampedAngularFreq;
		const sinhCoeff = dampingRatio * undampedAngularFreq * P - initialDelta * dampedAngularFreq;
		const coshCoeff = dampingRatio * undampedAngularFreq * initialDelta - P * dampedAngularFreq;
		resolveVelocity = (t) => {
			const envelope = Math.exp(-dampingRatio * undampedAngularFreq * t);
			const freqForT = Math.min(dampedAngularFreq * t, 300);
			return envelope * (sinhCoeff * Math.sinh(freqForT) + coshCoeff * Math.cosh(freqForT));
		};
	}
	const generator = {
		calculatedDuration: isResolvedFromDuration ? duration || null : null,
		velocity: (t) => /* @__PURE__ */ secondsToMilliseconds(resolveVelocity(t)),
		next: (t) => {
			/**
			* For underdamped physics springs we need both position and
			* velocity each tick. Compute shared trig values once to avoid
			* duplicate Math.exp/sin/cos calls on the hot path.
			*/
			if (!isResolvedFromDuration && dampingRatio < 1) {
				const envelope = Math.exp(-dampingRatio * undampedAngularFreq * t);
				const sin = Math.sin(angularFreq * t);
				const cos = Math.cos(angularFreq * t);
				const current = target - envelope * (A * sin + initialDelta * cos);
				const currentVelocity = /* @__PURE__ */ secondsToMilliseconds(envelope * (sinCoeff * sin + cosCoeff * cos));
				state.done = Math.abs(currentVelocity) <= restSpeed && Math.abs(target - current) <= restDelta;
				state.value = state.done ? target : current;
				return state;
			}
			const current = resolveSpring(t);
			if (!isResolvedFromDuration) {
				const currentVelocity = /* @__PURE__ */ secondsToMilliseconds(resolveVelocity(t));
				state.done = Math.abs(currentVelocity) <= restSpeed && Math.abs(target - current) <= restDelta;
			} else state.done = t >= duration;
			state.value = state.done ? target : current;
			return state;
		},
		toString: () => {
			const calculatedDuration = Math.min(calcGeneratorDuration(generator), maxGeneratorDuration);
			const easing = generateLinearEasing((progress) => generator.next(calculatedDuration * progress).value, calculatedDuration, 30);
			return calculatedDuration + "ms " + easing;
		},
		toTransition: () => {}
	};
	return generator;
}
spring.applyToOptions = (options) => {
	const generatorOptions = createGeneratorEasing(options, 100, spring);
	options.ease = generatorOptions.ease;
	options.duration = /* @__PURE__ */ secondsToMilliseconds(generatorOptions.duration);
	options.type = "keyframes";
	return options;
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/utils/velocity.mjs
var velocitySampleDuration = 5;
function getGeneratorVelocity(resolveValue, t, current) {
	const prevT = Math.max(t - velocitySampleDuration, 0);
	return /* @__PURE__ */ velocityPerSecond(current - resolveValue(prevT), t - prevT);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function inertia({ keyframes, velocity = 0, power = .8, timeConstant = 325, bounceDamping = 10, bounceStiffness = 500, modifyTarget, min, max, restDelta = .5, restSpeed }) {
	const origin = keyframes[0];
	const state = {
		done: false,
		value: origin
	};
	const isOutOfBounds = (v) => min !== void 0 && v < min || max !== void 0 && v > max;
	const nearestBoundary = (v) => {
		if (min === void 0) return max;
		if (max === void 0) return min;
		return Math.abs(min - v) < Math.abs(max - v) ? min : max;
	};
	let amplitude = power * velocity;
	const ideal = origin + amplitude;
	const target = modifyTarget === void 0 ? ideal : modifyTarget(ideal);
	/**
	* If the target has changed we need to re-calculate the amplitude, otherwise
	* the animation will start from the wrong position.
	*/
	if (target !== ideal) amplitude = target - origin;
	const calcDelta = (t) => -amplitude * Math.exp(-t / timeConstant);
	const calcLatest = (t) => target + calcDelta(t);
	const applyFriction = (t) => {
		const delta = calcDelta(t);
		const latest = calcLatest(t);
		state.done = Math.abs(delta) <= restDelta;
		state.value = state.done ? target : latest;
	};
	/**
	* Ideally this would resolve for t in a stateless way, we could
	* do that by always precalculating the animation but as we know
	* this will be done anyway we can assume that spring will
	* be discovered during that.
	*/
	let timeReachedBoundary;
	let spring$1;
	const checkCatchBoundary = (t) => {
		if (!isOutOfBounds(state.value)) return;
		timeReachedBoundary = t;
		spring$1 = spring({
			keyframes: [state.value, nearestBoundary(state.value)],
			velocity: getGeneratorVelocity(calcLatest, t, state.value),
			damping: bounceDamping,
			stiffness: bounceStiffness,
			restDelta,
			restSpeed
		});
	};
	checkCatchBoundary(0);
	return {
		calculatedDuration: null,
		next: (t) => {
			/**
			* We need to resolve the friction to figure out if we need a
			* spring but we don't want to do this twice per frame. So here
			* we flag if we updated for this frame and later if we did
			* we can skip doing it again.
			*/
			let hasUpdatedFrame = false;
			if (!spring$1 && timeReachedBoundary === void 0) {
				hasUpdatedFrame = true;
				applyFriction(t);
				checkCatchBoundary(t);
			}
			/**
			* If we have a spring and the provided t is beyond the moment the friction
			* animation crossed the min/max boundary, use the spring.
			*/
			if (timeReachedBoundary !== void 0 && t >= timeReachedBoundary) return spring$1.next(t - timeReachedBoundary);
			else {
				!hasUpdatedFrame && applyFriction(t);
				return state;
			}
		}
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/interpolate.mjs
function createMixers(output, ease, customMixer) {
	const mixers = [];
	const mixerFactory = customMixer || MotionGlobalConfig.mix || mix;
	const numMixers = output.length - 1;
	for (let i = 0; i < numMixers; i++) {
		let mixer = mixerFactory(output[i], output[i + 1]);
		if (ease) mixer = pipe(Array.isArray(ease) ? ease[i] || noop : ease, mixer);
		mixers.push(mixer);
	}
	return mixers;
}
/**
* Create a function that maps from a numerical input array to a generic output array.
*
* Accepts:
*   - Numbers
*   - Colors (hex, hsl, hsla, rgb, rgba)
*   - Complex (combinations of one or more numbers or strings)
*
* ```jsx
* const mixColor = interpolate([0, 1], ['#fff', '#000'])
*
* mixColor(0.5) // 'rgba(128, 128, 128, 1)'
* ```
*
* TODO Revisit this approach once we've moved to data models for values,
* probably not needed to pregenerate mixer functions.
*
* @public
*/
function interpolate(input, output, { clamp: isClamp = true, ease, mixer } = {}) {
	const inputLength = input.length;
	output.length;
	/**
	* If we're only provided a single input, we can just make a function
	* that returns the output.
	*/
	if (inputLength === 1) return () => output[0];
	if (inputLength === 2 && output[0] === output[1]) return () => output[1];
	const isZeroDeltaRange = input[0] === input[1];
	if (input[0] > input[inputLength - 1]) {
		input = [...input].reverse();
		output = [...output].reverse();
	}
	const mixers = createMixers(output, ease, mixer);
	const numMixers = mixers.length;
	const interpolator = (v) => {
		if (isZeroDeltaRange && v < input[0]) return output[0];
		let i = 0;
		if (numMixers > 1) {
			for (; i < input.length - 2; i++) if (v < input[i + 1]) break;
		}
		const progressInRange = /* @__PURE__ */ progress(input[i], input[i + 1], v);
		return mixers[i](progressInRange);
	};
	return isClamp ? (v) => interpolator(clamp(input[0], input[inputLength - 1], v)) : interpolator;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function fillOffset(offset, remaining) {
	const min = offset[offset.length - 1];
	for (let i = 1; i <= remaining; i++) {
		const offsetProgress = /* @__PURE__ */ progress(0, remaining, i);
		offset.push(mixNumber$1(min, 1, offsetProgress));
	}
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function defaultOffset$1(arr) {
	const offset = [0];
	fillOffset(offset, arr.length - 1);
	return offset;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function convertOffsetToTimes(offset, duration) {
	return offset.map((o) => o * duration);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function defaultEasing(values, easing) {
	return values.map(() => easing || easeInOut).splice(0, values.length - 1);
}
function keyframes({ duration = 300, keyframes: keyframeValues, times, ease = "easeInOut" }) {
	/**
	* Easing functions can be externally defined as strings. Here we convert them
	* into actual functions.
	*/
	const easingFunctions = /* @__PURE__ */ isEasingArray(ease) ? ease.map(easingDefinitionToFunction) : easingDefinitionToFunction(ease);
	/**
	* This is the Iterator-spec return value. We ensure it's mutable rather than using a generator
	* to reduce GC during animation.
	*/
	const state = {
		done: false,
		value: keyframeValues[0]
	};
	const mapTimeToKeyframe = interpolate(convertOffsetToTimes(times && times.length === keyframeValues.length ? times : defaultOffset$1(keyframeValues), duration), keyframeValues, { ease: Array.isArray(easingFunctions) ? easingFunctions : defaultEasing(keyframeValues, easingFunctions) });
	return {
		calculatedDuration: duration,
		next: (t) => {
			state.value = mapTimeToKeyframe(t);
			state.done = t >= duration;
			return state;
		}
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
var isNotNull = (value) => value !== null;
function getFinalKeyframe(keyframes, { repeat, repeatType = "loop" }, finalKeyframe, speed = 1) {
	const resolvedKeyframes = keyframes.filter(isNotNull);
	const index = speed < 0 || repeat && repeatType !== "loop" && repeat % 2 === 1 ? 0 : resolvedKeyframes.length - 1;
	return !index || finalKeyframe === void 0 ? resolvedKeyframes[index] : finalKeyframe;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var transitionTypeMap = {
	decay: inertia,
	inertia,
	tween: keyframes,
	keyframes,
	spring
};
function replaceTransitionType(transition) {
	if (typeof transition.type === "string") transition.type = transitionTypeMap[transition.type];
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var WithPromise = class {
	constructor() {
		this.updateFinished();
	}
	get finished() {
		return this._finished;
	}
	updateFinished() {
		this._finished = new Promise((resolve) => {
			this.resolve = resolve;
		});
	}
	notifyFinished() {
		this.resolve();
	}
	/**
	* Allows the animation to be awaited.
	*
	* @deprecated Use `finished` instead.
	*/
	then(onResolve, onReject) {
		return this.finished.then(onResolve, onReject);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/JSAnimation.mjs
var percentToProgress = (percent) => percent / 100;
var JSAnimation = class extends WithPromise {
	constructor(options) {
		super();
		this.state = "idle";
		this.startTime = null;
		this.isStopped = false;
		/**
		* The current time of the animation.
		*/
		this.currentTime = 0;
		/**
		* The time at which the animation was paused.
		*/
		this.holdTime = null;
		/**
		* Playback speed as a factor. 0 would be stopped, -1 reverse and 2 double speed.
		*/
		this.playbackSpeed = 1;
		/**
		* Reusable state object for the delay phase to avoid
		* allocating a new object every frame.
		*/
		this.delayState = {
			done: false,
			value: void 0
		};
		/**
		* This method is bound to the instance to fix a pattern where
		* animation.stop is returned as a reference from a useEffect.
		*/
		this.stop = () => {
			const { motionValue } = this.options;
			if (motionValue && motionValue.updatedAt !== time.now()) this.tick(time.now());
			this.isStopped = true;
			if (this.state === "idle") return;
			this.teardown();
			this.options.onStop?.();
		};
		this.options = options;
		this.initAnimation();
		this.play();
		if (options.autoplay === false) this.pause();
	}
	initAnimation() {
		const { options } = this;
		replaceTransitionType(options);
		const { type = keyframes, repeat = 0, repeatDelay = 0, repeatType, velocity = 0 } = options;
		let { keyframes: keyframes$1 } = options;
		const generatorFactory = type || keyframes;
		if (generatorFactory !== keyframes && typeof keyframes$1[0] !== "number") {
			this.mixKeyframes = pipe(percentToProgress, mix(keyframes$1[0], keyframes$1[1]));
			keyframes$1 = [0, 100];
		}
		const generator = generatorFactory({
			...options,
			keyframes: keyframes$1
		});
		/**
		* If we have a mirror repeat type we need to create a second generator that outputs the
		* mirrored (not reversed) animation and later ping pong between the two generators.
		*/
		if (repeatType === "mirror") this.mirroredGenerator = generatorFactory({
			...options,
			keyframes: [...keyframes$1].reverse(),
			velocity: -velocity
		});
		/**
		* If duration is undefined and we have repeat options,
		* we need to calculate a duration from the generator.
		*
		* We set it to the generator itself to cache the duration.
		* Any timeline resolver will need to have already precalculated
		* the duration by this step.
		*/
		if (generator.calculatedDuration === null) generator.calculatedDuration = calcGeneratorDuration(generator);
		const { calculatedDuration } = generator;
		this.calculatedDuration = calculatedDuration;
		this.resolvedDuration = calculatedDuration + repeatDelay;
		this.totalDuration = this.resolvedDuration * (repeat + 1) - repeatDelay;
		this.generator = generator;
	}
	updateTime(timestamp) {
		const animationTime = Math.round(timestamp - this.startTime) * this.playbackSpeed;
		if (this.holdTime !== null) this.currentTime = this.holdTime;
		else this.currentTime = animationTime;
	}
	tick(timestamp, sample = false) {
		const { generator, totalDuration, mixKeyframes, mirroredGenerator, resolvedDuration, calculatedDuration } = this;
		if (this.startTime === null) return generator.next(0);
		const { delay = 0, keyframes, repeat, repeatType, repeatDelay, type, onUpdate, finalKeyframe } = this.options;
		/**
		* requestAnimationFrame timestamps can come through as lower than
		* the startTime as set by performance.now(). Here we prevent this,
		* though in the future it could be possible to make setting startTime
		* a pending operation that gets resolved here.
		*/
		if (this.speed > 0) this.startTime = Math.min(this.startTime, timestamp);
		else if (this.speed < 0) this.startTime = Math.min(timestamp - totalDuration / this.speed, this.startTime);
		if (sample) this.currentTime = timestamp;
		else this.updateTime(timestamp);
		const timeWithoutDelay = this.currentTime - delay * (this.playbackSpeed >= 0 ? 1 : -1);
		const isInDelayPhase = this.playbackSpeed >= 0 ? timeWithoutDelay < 0 : timeWithoutDelay > totalDuration;
		this.currentTime = Math.max(timeWithoutDelay, 0);
		if (this.state === "finished" && this.holdTime === null) this.currentTime = totalDuration;
		let elapsed = this.currentTime;
		let frameGenerator = generator;
		if (repeat) {
			/**
			* Get the current progress (0-1) of the animation. If t is >
			* than duration we'll get values like 2.5 (midway through the
			* third iteration)
			*/
			const progress = Math.min(this.currentTime, totalDuration) / resolvedDuration;
			/**
			* Get the current iteration (0 indexed). For instance the floor of
			* 2.5 is 2.
			*/
			let currentIteration = Math.floor(progress);
			/**
			* Get the current progress of the iteration by taking the remainder
			* so 2.5 is 0.5 through iteration 2
			*/
			let iterationProgress = progress % 1;
			/**
			* If iteration progress is 1 we count that as the end
			* of the previous iteration.
			*/
			if (!iterationProgress && progress >= 1) iterationProgress = 1;
			iterationProgress === 1 && currentIteration--;
			currentIteration = Math.min(currentIteration, repeat + 1);
			if (Boolean(currentIteration % 2)) {
				if (repeatType === "reverse") {
					iterationProgress = 1 - iterationProgress;
					if (repeatDelay) iterationProgress -= repeatDelay / resolvedDuration;
				} else if (repeatType === "mirror") frameGenerator = mirroredGenerator;
			}
			elapsed = clamp(0, 1, iterationProgress) * resolvedDuration;
		}
		/**
		* If we're in negative time, set state as the initial keyframe.
		* This prevents delay: x, duration: 0 animations from finishing
		* instantly.
		*/
		let state;
		if (isInDelayPhase) {
			this.delayState.value = keyframes[0];
			state = this.delayState;
		} else state = frameGenerator.next(elapsed);
		if (mixKeyframes && !isInDelayPhase) state.value = mixKeyframes(state.value);
		let { done } = state;
		if (!isInDelayPhase && calculatedDuration !== null) done = this.playbackSpeed >= 0 ? this.currentTime >= totalDuration : this.currentTime <= 0;
		const isAnimationFinished = this.holdTime === null && (this.state === "finished" || this.state === "running" && done);
		if (isAnimationFinished && type !== inertia) state.value = getFinalKeyframe(keyframes, this.options, finalKeyframe, this.speed);
		if (onUpdate) onUpdate(state.value);
		if (isAnimationFinished) this.finish();
		return state;
	}
	/**
	* Allows the returned animation to be awaited or promise-chained. Currently
	* resolves when the animation finishes at all but in a future update could/should
	* reject if its cancels.
	*/
	then(resolve, reject) {
		return this.finished.then(resolve, reject);
	}
	get duration() {
		return /* @__PURE__ */ millisecondsToSeconds(this.calculatedDuration);
	}
	get iterationDuration() {
		const { delay = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ millisecondsToSeconds(delay);
	}
	get time() {
		return /* @__PURE__ */ millisecondsToSeconds(this.currentTime);
	}
	set time(newTime) {
		newTime = /* @__PURE__ */ secondsToMilliseconds(newTime);
		this.currentTime = newTime;
		if (this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0) this.holdTime = newTime;
		else if (this.driver) this.startTime = this.driver.now() - newTime / this.playbackSpeed;
		if (this.driver) this.driver.start(false);
		else {
			this.startTime = 0;
			this.state = "paused";
			this.holdTime = newTime;
			this.tick(newTime);
		}
	}
	/**
	* Returns the generator's velocity at the current time in units/second.
	* Uses the analytical derivative when available (springs), avoiding
	* the MotionValue's frame-dependent velocity estimation.
	*/
	getGeneratorVelocity() {
		const t = this.currentTime;
		if (t <= 0) return this.options.velocity || 0;
		if (this.generator.velocity) return this.generator.velocity(t);
		const current = this.generator.next(t).value;
		return getGeneratorVelocity((s) => this.generator.next(s).value, t, current);
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(newSpeed) {
		const hasChanged = this.playbackSpeed !== newSpeed;
		if (hasChanged && this.driver) this.updateTime(time.now());
		this.playbackSpeed = newSpeed;
		if (hasChanged && this.driver) this.time = /* @__PURE__ */ millisecondsToSeconds(this.currentTime);
	}
	play() {
		if (this.isStopped) return;
		const { driver = frameloopDriver, startTime } = this.options;
		if (!this.driver) this.driver = driver((timestamp) => this.tick(timestamp));
		this.options.onPlay?.();
		const now = this.driver.now();
		if (this.state === "finished") {
			this.updateFinished();
			this.startTime = now;
		} else if (this.holdTime !== null) this.startTime = now - this.holdTime;
		else if (!this.startTime) this.startTime = startTime ?? now;
		if (this.state === "finished" && this.speed < 0) this.startTime += this.calculatedDuration;
		this.holdTime = null;
		/**
		* Set playState to running only after we've used it in
		* the previous logic.
		*/
		this.state = "running";
		this.driver.start();
	}
	pause() {
		this.state = "paused";
		this.updateTime(time.now());
		this.holdTime = this.currentTime;
	}
	complete() {
		if (this.state !== "running") this.play();
		this.state = "finished";
		this.holdTime = null;
	}
	finish() {
		this.notifyFinished();
		this.teardown();
		this.state = "finished";
		this.options.onComplete?.();
	}
	cancel() {
		this.holdTime = null;
		this.startTime = 0;
		this.tick(0);
		this.teardown();
		this.options.onCancel?.();
	}
	teardown() {
		this.state = "idle";
		this.stopDriver();
		this.startTime = this.holdTime = null;
	}
	stopDriver() {
		if (!this.driver) return;
		this.driver.stop();
		this.driver = void 0;
	}
	sample(sampleTime) {
		this.startTime = 0;
		return this.tick(sampleTime, true);
	}
	attachTimeline(timeline) {
		if (this.options.allowFlatten) {
			this.options.type = "keyframes";
			this.options.ease = "linear";
			this.initAnimation();
		}
		this.driver?.stop();
		return timeline.observe(this);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function fillWildcards(keyframes) {
	for (let i = 1; i < keyframes.length; i++) keyframes[i] ?? (keyframes[i] = keyframes[i - 1]);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
var radToDeg = (rad) => rad * 180 / Math.PI;
var rotate = (v) => {
	return rebaseAngle(radToDeg(Math.atan2(v[1], v[0])));
};
var matrix2dParsers = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scale: (v) => (Math.abs(v[0]) + Math.abs(v[3])) / 2,
	rotate,
	rotateZ: rotate,
	skewX: (v) => radToDeg(Math.atan(v[1])),
	skewY: (v) => radToDeg(Math.atan(v[2])),
	skew: (v) => (Math.abs(v[1]) + Math.abs(v[2])) / 2
};
var rebaseAngle = (angle) => {
	angle = angle % 360;
	if (angle < 0) angle += 360;
	return angle;
};
var rotateZ = rotate;
var scaleX = (v) => Math.sqrt(v[0] * v[0] + v[1] * v[1]);
var scaleY = (v) => Math.sqrt(v[4] * v[4] + v[5] * v[5]);
var matrix3dParsers = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX,
	scaleY,
	scale: (v) => (scaleX(v) + scaleY(v)) / 2,
	rotateX: (v) => rebaseAngle(radToDeg(Math.atan2(v[6], v[5]))),
	rotateY: (v) => rebaseAngle(radToDeg(Math.atan2(-v[2], v[0]))),
	rotateZ,
	rotate: rotateZ,
	skewX: (v) => radToDeg(Math.atan(v[4])),
	skewY: (v) => radToDeg(Math.atan(v[1])),
	skew: (v) => (Math.abs(v[1]) + Math.abs(v[4])) / 2
};
function defaultTransformValue(name) {
	return name.includes("scale") ? 1 : 0;
}
function parseValueFromTransform(transform, name) {
	if (!transform || transform === "none") return defaultTransformValue(name);
	const matrix3dMatch = transform.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
	let parsers;
	let match;
	if (matrix3dMatch) {
		parsers = matrix3dParsers;
		match = matrix3dMatch;
	} else {
		const matrix2dMatch = transform.match(/^matrix\(([-\d.e\s,]+)\)$/u);
		parsers = matrix2dParsers;
		match = matrix2dMatch;
	}
	if (!match) return defaultTransformValue(name);
	const valueParser = parsers[name];
	const values = match[1].split(",").map(convertTransformToNumber);
	return typeof valueParser === "function" ? valueParser(values) : values[valueParser];
}
var readTransformValue = (instance, name) => {
	const { transform = "none" } = getComputedStyle(instance);
	return parseValueFromTransform(transform, name);
};
function convertTransformToNumber(value) {
	return parseFloat(value.trim());
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs
/**
* Generate a list of every possible transform key.
*/
var transformPropOrder = [
	"transformPerspective",
	"x",
	"y",
	"z",
	"translateX",
	"translateY",
	"translateZ",
	"scale",
	"scaleX",
	"scaleY",
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"skew",
	"skewX",
	"skewY"
];
/**
* A quick lookup for transform props.
*
* `pathRotation` is a transform for routing purposes (skipped from raw
* style application, wired to the transform composite, flags transform
* dirty) but is intentionally NOT in `transformPropOrder` — it is
* composed onto `rotate` at the build sites, not serialized in its own
* slot, and must stay out of the order-array consumers (parse-transform,
* unit-conversion, keys-position).
*/
var transformProps = /*@__PURE__*/ (() => /* @__PURE__ */ new Set([...transformPropOrder, "pathRotation"]))();
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/utils/unit-conversion.mjs
var isNumOrPxType = (v) => v === number || v === px;
var transformKeys = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]);
var nonTranslationalTransformKeys = transformPropOrder.filter((key) => !transformKeys.has(key));
function removeNonTranslationalTransform(visualElement) {
	const removedTransforms = [];
	nonTranslationalTransformKeys.forEach((key) => {
		const value = visualElement.getValue(key);
		if (value !== void 0) {
			removedTransforms.push([key, value.get()]);
			value.set(key.startsWith("scale") ? 1 : 0);
		}
	});
	return removedTransforms;
}
var positionalValues = {
	width: ({ x }, { paddingLeft = "0", paddingRight = "0", boxSizing }) => {
		const width = x.max - x.min;
		return boxSizing === "border-box" ? width : width - parseFloat(paddingLeft) - parseFloat(paddingRight);
	},
	height: ({ y }, { paddingTop = "0", paddingBottom = "0", boxSizing }) => {
		const height = y.max - y.min;
		return boxSizing === "border-box" ? height : height - parseFloat(paddingTop) - parseFloat(paddingBottom);
	},
	top: (_bbox, { top }) => parseFloat(top),
	left: (_bbox, { left }) => parseFloat(left),
	bottom: ({ y }, { top }) => parseFloat(top) + (y.max - y.min),
	right: ({ x }, { left }) => parseFloat(left) + (x.max - x.min),
	x: (_bbox, { transform }) => parseValueFromTransform(transform, "x"),
	y: (_bbox, { transform }) => parseValueFromTransform(transform, "y")
};
positionalValues.translateX = positionalValues.x;
positionalValues.translateY = positionalValues.y;
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs
var toResolve = /* @__PURE__ */ new Set();
var isScheduled = false;
var anyNeedsMeasurement = false;
var isForced = false;
function measureAllKeyframes() {
	if (anyNeedsMeasurement) {
		const resolversToMeasure = Array.from(toResolve).filter((resolver) => resolver.needsMeasurement);
		const elementsToMeasure = new Set(resolversToMeasure.map((resolver) => resolver.element));
		const transformsToRestore = /* @__PURE__ */ new Map();
		/**
		* Write pass
		* If we're measuring elements we want to remove bounding box-changing transforms.
		*/
		elementsToMeasure.forEach((element) => {
			const removedTransforms = removeNonTranslationalTransform(element);
			if (!removedTransforms.length) return;
			transformsToRestore.set(element, removedTransforms);
			element.render();
		});
		resolversToMeasure.forEach((resolver) => resolver.measureInitialState());
		elementsToMeasure.forEach((element) => {
			element.render();
			const restore = transformsToRestore.get(element);
			if (restore) restore.forEach(([key, value]) => {
				element.getValue(key)?.set(value);
			});
		});
		resolversToMeasure.forEach((resolver) => resolver.measureEndState());
		resolversToMeasure.forEach((resolver) => {
			if (resolver.suspendedScrollY !== void 0) window.scrollTo(0, resolver.suspendedScrollY);
		});
	}
	anyNeedsMeasurement = false;
	isScheduled = false;
	toResolve.forEach((resolver) => resolver.complete(isForced));
	toResolve.clear();
}
function readAllKeyframes() {
	toResolve.forEach((resolver) => {
		resolver.readKeyframes();
		if (resolver.needsMeasurement) anyNeedsMeasurement = true;
	});
}
function flushKeyframeResolvers() {
	isForced = true;
	readAllKeyframes();
	measureAllKeyframes();
	isForced = false;
}
var KeyframeResolver = class {
	constructor(unresolvedKeyframes, onComplete, name, motionValue, element, isAsync = false) {
		this.state = "pending";
		/**
		* Track whether this resolver is async. If it is, it'll be added to the
		* resolver queue and flushed in the next frame. Resolvers that aren't going
		* to trigger read/write thrashing don't need to be async.
		*/
		this.isAsync = false;
		/**
		* Track whether this resolver needs to perform a measurement
		* to resolve its keyframes.
		*/
		this.needsMeasurement = false;
		this.unresolvedKeyframes = [...unresolvedKeyframes];
		this.onComplete = onComplete;
		this.name = name;
		this.motionValue = motionValue;
		this.element = element;
		this.isAsync = isAsync;
	}
	scheduleResolve() {
		this.state = "scheduled";
		if (this.isAsync) {
			toResolve.add(this);
			if (!isScheduled) {
				isScheduled = true;
				frame.read(readAllKeyframes);
				frame.resolveKeyframes(measureAllKeyframes);
			}
		} else {
			this.readKeyframes();
			this.complete();
		}
	}
	readKeyframes() {
		const { unresolvedKeyframes, name, element, motionValue } = this;
		if (unresolvedKeyframes[0] === null) {
			const currentValue = motionValue?.get();
			const finalKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
			if (currentValue !== void 0) unresolvedKeyframes[0] = currentValue;
			else if (element && name) {
				const valueAsRead = element.readValue(name, finalKeyframe);
				if (valueAsRead !== void 0 && valueAsRead !== null) unresolvedKeyframes[0] = valueAsRead;
			}
			if (unresolvedKeyframes[0] === void 0) unresolvedKeyframes[0] = finalKeyframe;
			if (motionValue && currentValue === void 0) motionValue.set(unresolvedKeyframes[0]);
		}
		fillWildcards(unresolvedKeyframes);
	}
	setFinalKeyframe() {}
	measureInitialState() {}
	renderEndStyles() {}
	measureEndState() {}
	complete(isForcedComplete = false) {
		this.state = "complete";
		this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, isForcedComplete);
		toResolve.delete(this);
	}
	cancel() {
		if (this.state === "scheduled") {
			toResolve.delete(this);
			this.state = "pending";
		}
	}
	resume() {
		if (this.state === "pending") this.scheduleResolve();
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/render/dom/is-css-var.mjs
var isCSSVar = (name) => name.startsWith("--");
//#endregion
//#region node_modules/motion-dom/dist/es/render/dom/style-set.mjs
function setStyle(element, name, value) {
	isCSSVar(name) ? element.style.setProperty(name, value) : element.style[name] = value;
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/supports/flags.mjs
/**
* Add the ability for test suites to manually set support flags
* to better test more environments.
*/
var supportsFlags = {};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function memoSupports(callback, supportsFlag) {
	const memoized = /* @__PURE__ */ memo(callback);
	return () => supportsFlags[supportsFlag] ?? memoized();
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var supportsScrollTimeline = /* @__PURE__ */ memoSupports(() => window.ScrollTimeline !== void 0, "scrollTimeline");
var supportsViewTimeline = /* @__PURE__ */ memoSupports(() => window.ViewTimeline !== void 0, "viewTimeline");
//#endregion
//#region node_modules/motion-dom/dist/es/utils/supports/linear-easing.mjs
var supportsLinearEasing = /*@__PURE__*/ memoSupports(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch (e) {
		return false;
	}
	return true;
}, "linearEasing");
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/easing/cubic-bezier.mjs
var cubicBezierAsString = ([a, b, c, d]) => `cubic-bezier(${a}, ${b}, ${c}, ${d})`;
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/easing/supported.mjs
var supportedWaapiEasing = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ cubicBezierAsString([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ cubicBezierAsString([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ cubicBezierAsString([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ cubicBezierAsString([
		.33,
		1.53,
		.69,
		.99
	])
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function mapEasingToNativeEasing(easing, duration) {
	if (!easing) return;
	else if (typeof easing === "function") return supportsLinearEasing() ? generateLinearEasing(easing, duration) : "ease-out";
	else if (/* @__PURE__ */ isBezierDefinition(easing)) return cubicBezierAsString(easing);
	else if (Array.isArray(easing)) return easing.map((segmentEasing) => mapEasingToNativeEasing(segmentEasing, duration) || supportedWaapiEasing.easeOut);
	else return supportedWaapiEasing[easing];
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function startWaapiAnimation(element, valueName, keyframes, { delay = 0, duration = 300, repeat = 0, repeatType = "loop", ease = "easeOut", times } = {}, pseudoElement = void 0) {
	const keyframeOptions = { [valueName]: keyframes };
	if (times) keyframeOptions.offset = times;
	const easing = mapEasingToNativeEasing(ease, duration);
	/**
	* If this is an easing array, apply to keyframes, not animation as a whole
	*/
	if (Array.isArray(easing)) keyframeOptions.easing = easing;
	const options = {
		delay,
		duration,
		easing: !Array.isArray(easing) ? easing : "linear",
		fill: "both",
		iterations: repeat + 1,
		direction: repeatType === "reverse" ? "alternate" : "normal"
	};
	if (pseudoElement) options.pseudoElement = pseudoElement;
	return element.animate(keyframeOptions, options);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function isGenerator(type) {
	return typeof type === "function" && "applyToOptions" in type;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function applyGeneratorOptions({ type, ...options }) {
	if (isGenerator(type) && supportsLinearEasing()) return type.applyToOptions(options);
	else {
		options.duration ?? (options.duration = 300);
		options.ease ?? (options.ease = "easeOut");
	}
	return options;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
/**
* NativeAnimation implements AnimationPlaybackControls for the browser's Web Animations API.
*/
var NativeAnimation = class extends WithPromise {
	constructor(options) {
		super();
		this.finishedTime = null;
		this.isStopped = false;
		/**
		* Tracks a manually-set start time that takes precedence over WAAPI's
		* dynamic startTime. This is cleared when play() or time setter is called,
		* allowing WAAPI to take over timing.
		*/
		this.manualStartTime = null;
		if (!options) return;
		const { element, name, keyframes, pseudoElement, allowFlatten = false, finalKeyframe, onComplete } = options;
		this.isPseudoElement = Boolean(pseudoElement);
		this.allowFlatten = allowFlatten;
		this.options = options;
		options.type;
		const transition = applyGeneratorOptions(options);
		this.animation = startWaapiAnimation(element, name, keyframes, transition, pseudoElement);
		if (transition.autoplay === false) this.animation.pause();
		this.animation.onfinish = () => {
			this.finishedTime = this.time;
			if (!pseudoElement) {
				const keyframe = getFinalKeyframe(keyframes, this.options, finalKeyframe, this.speed);
				if (this.updateMotionValue) this.updateMotionValue(keyframe);
				/**
				* If we can, we want to commit the final style as set by the user,
				* rather than the computed keyframe value supplied by the animation.
				* We always do this, even when a motion value is present, to prevent
				* a visual flash in Firefox where the WAAPI animation's fill is removed
				* during cancel() before the scheduled render can apply the correct value.
				*/
				setStyle(element, name, keyframe);
				this.animation.cancel();
			}
			onComplete?.();
			this.notifyFinished();
		};
	}
	play() {
		if (this.isStopped) return;
		this.manualStartTime = null;
		this.animation.play();
		if (this.state === "finished") this.updateFinished();
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.animation.finish?.();
	}
	cancel() {
		try {
			this.animation.cancel();
		} catch (e) {}
	}
	stop() {
		if (this.isStopped) return;
		this.isStopped = true;
		const { state } = this;
		if (state === "idle" || state === "finished") return;
		if (this.updateMotionValue) this.updateMotionValue();
		else this.commitStyles();
		if (!this.isPseudoElement) this.cancel();
	}
	/**
	* WAAPI doesn't natively have any interruption capabilities.
	*
	* In this method, we commit styles back to the DOM before cancelling
	* the animation.
	*
	* This is designed to be overridden by NativeAnimationExtended, which
	* will create a renderless JS animation and sample it twice to calculate
	* its current value, "previous" value, and therefore allow
	* Motion to also correctly calculate velocity for any subsequent animation
	* while deferring the commit until the next animation frame.
	*/
	commitStyles() {
		const element = this.options?.element;
		if (!this.isPseudoElement && element?.isConnected) this.animation.commitStyles?.();
	}
	get duration() {
		const duration = this.animation.effect?.getComputedTiming?.().duration || 0;
		return /* @__PURE__ */ millisecondsToSeconds(Number(duration));
	}
	get iterationDuration() {
		const { delay = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ millisecondsToSeconds(delay);
	}
	get time() {
		return /* @__PURE__ */ millisecondsToSeconds(Number(this.animation.currentTime) || 0);
	}
	set time(newTime) {
		const wasFinished = this.finishedTime !== null;
		this.manualStartTime = null;
		this.finishedTime = null;
		this.animation.currentTime = /* @__PURE__ */ secondsToMilliseconds(newTime);
		if (wasFinished) this.animation.pause();
	}
	/**
	* The playback speed of the animation.
	* 1 = normal speed, 2 = double speed, 0.5 = half speed.
	*/
	get speed() {
		return this.animation.playbackRate;
	}
	set speed(newSpeed) {
		if (newSpeed < 0) this.finishedTime = null;
		this.animation.playbackRate = newSpeed;
	}
	get state() {
		return this.finishedTime !== null ? "finished" : this.animation.playState;
	}
	get startTime() {
		return this.manualStartTime ?? Number(this.animation.startTime);
	}
	set startTime(newStartTime) {
		this.manualStartTime = this.animation.startTime = newStartTime;
	}
	/**
	* Attaches a timeline to the animation, for instance the `ScrollTimeline`.
	*/
	attachTimeline({ timeline, rangeStart, rangeEnd, observe }) {
		if (this.allowFlatten) this.animation.effect?.updateTiming({ easing: "linear" });
		this.animation.onfinish = null;
		if (timeline && supportsScrollTimeline()) {
			this.animation.timeline = timeline;
			if (rangeStart) this.animation.rangeStart = rangeStart;
			if (rangeEnd) this.animation.rangeEnd = rangeEnd;
			return noop;
		} else return observe(this);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/utils/unsupported-easing.mjs
var unsupportedEasingFunctions = {
	anticipate,
	backInOut,
	circInOut
};
function isUnsupportedEase(key) {
	return key in unsupportedEasingFunctions;
}
function replaceStringEasing(transition) {
	if (typeof transition.ease === "string" && isUnsupportedEase(transition.ease)) transition.ease = unsupportedEasingFunctions[transition.ease];
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/NativeAnimationExtended.mjs
/**
* 10ms is chosen here as it strikes a balance between smooth
* results (more than one keyframe per frame at 60fps) and
* keyframe quantity.
*/
var sampleDelta = 10;
var NativeAnimationExtended = class extends NativeAnimation {
	constructor(options) {
		/**
		* The base NativeAnimation function only supports a subset
		* of Motion easings, and WAAPI also only supports some
		* easing functions via string/cubic-bezier definitions.
		*
		* This function replaces those unsupported easing functions
		* with a JS easing function. This will later get compiled
		* to a linear() easing function.
		*/
		replaceStringEasing(options);
		/**
		* Ensure we replace the transition type with a generator function
		* before passing to WAAPI.
		*
		* TODO: Does this have a better home? It could be shared with
		* JSAnimation.
		*/
		replaceTransitionType(options);
		super(options);
		/**
		* Only set startTime when the animation should autoplay.
		* Setting startTime on a paused WAAPI animation unpauses it
		* (per the WAAPI spec), which breaks autoplay: false.
		*/
		if (options.startTime !== void 0 && options.autoplay !== false) this.startTime = options.startTime;
		this.options = options;
	}
	/**
	* WAAPI doesn't natively have any interruption capabilities.
	*
	* Rather than read committed styles back out of the DOM, we can
	* create a renderless JS animation and sample it twice to calculate
	* its current value, "previous" value, and therefore allow
	* Motion to calculate velocity for any subsequent animation.
	*/
	updateMotionValue(value) {
		const { motionValue, onUpdate, onComplete, element, ...options } = this.options;
		if (!motionValue) return;
		if (value !== void 0) {
			motionValue.set(value);
			return;
		}
		const sampleAnimation = new JSAnimation({
			...options,
			autoplay: false
		});
		/**
		* Use wall-clock elapsed time for sampling.
		* Under CPU load, WAAPI's currentTime may not reflect actual
		* elapsed time, causing incorrect sampling and visual jumps.
		*/
		const sampleTime = Math.max(sampleDelta, time.now() - this.startTime);
		const delta = clamp(0, sampleDelta, sampleTime - sampleDelta);
		const current = sampleAnimation.sample(sampleTime).value;
		/**
		* Write the estimated value to inline style so it persists
		* after cancel(), covering the async gap before the next
		* animation starts.
		*/
		const { name } = this.options;
		if (element && name) setStyle(element, name, current);
		motionValue.setWithVelocity(sampleAnimation.sample(Math.max(0, sampleTime - delta)).value, current, delta);
		sampleAnimation.stop();
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/is-animatable.mjs
/**
* Check if a value is animatable. Examples:
*
* ✅: 100, "100px", "#fff"
* ❌: "block", "url(2.jpg)"
* @param value
*
* @internal
*/
var isAnimatable = (value, name) => {
	if (name === "zIndex") return false;
	if (typeof value === "number" || Array.isArray(value)) return true;
	if (typeof value === "string" && (complex.test(value) || value === "0") && !value.startsWith("url(")) return true;
	return false;
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function hasKeyframesChanged(keyframes) {
	const current = keyframes[0];
	if (keyframes.length === 1) return true;
	for (let i = 0; i < keyframes.length; i++) if (keyframes[i] !== current) return true;
}
function canAnimate(keyframes, name, type, velocity) {
	/**
	* Check if we're able to animate between the start and end keyframes,
	* and throw a warning if we're attempting to animate between one that's
	* animatable and another that isn't.
	*/
	const originKeyframe = keyframes[0];
	if (originKeyframe === null) return false;
	/**
	* These aren't traditionally animatable but we do support them.
	* In future we could look into making this more generic or replacing
	* this function with mix() === mixImmediate
	*/
	if (name === "display" || name === "visibility") return true;
	const targetKeyframe = keyframes[keyframes.length - 1];
	const isOriginAnimatable = isAnimatable(originKeyframe, name);
	const isTargetAnimatable = isAnimatable(targetKeyframe, name);
	`${name}${originKeyframe}${targetKeyframe}${isOriginAnimatable ? targetKeyframe : originKeyframe}`;
	if (!isOriginAnimatable || !isTargetAnimatable) return false;
	return hasKeyframesChanged(keyframes) || (type === "spring" || isGenerator(type)) && velocity;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function makeAnimationInstant(options) {
	options.duration = 0;
	options.type = "keyframes";
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
/**
* A list of values that can be hardware-accelerated.
*/
var acceleratedValues = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform",
	"backgroundColor"
]);
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/utils/is-browser-color.mjs
var browserColorFunctions = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function hasBrowserOnlyColors(keyframes) {
	for (let i = 0; i < keyframes.length; i++) if (typeof keyframes[i] === "string" && browserColorFunctions.test(keyframes[i])) return true;
	return false;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs
var colorProperties = /* @__PURE__ */ new Set([
	"color",
	"backgroundColor",
	"outlineColor",
	"fill",
	"stroke",
	"borderColor",
	"borderTopColor",
	"borderRightColor",
	"borderBottomColor",
	"borderLeftColor"
]);
var supportsWaapi = /*@__PURE__*/ memo(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function supportsBrowserAnimation(options) {
	const { motionValue, name, repeatDelay, repeatType, damping, type, keyframes } = options;
	const subject = motionValue?.owner?.current;
	/**
	* We use instanceof checks instead of isHTMLElement()/isSVGElement()
	* because we explicitly **don't** want elements in different timing
	* contexts (i.e. popups) to be accelerated, as it's not possible to sync
	* these animations properly with those driven from the main window
	* frameloop.
	*/
	if (!(subject instanceof HTMLElement) && !(subject instanceof SVGElement)) return false;
	const { onUpdate, transformTemplate } = motionValue.owner.getProps();
	return supportsWaapi() && name && (acceleratedValues.has(name) || colorProperties.has(name) && hasBrowserOnlyColors(keyframes)) && (name !== "transform" || !transformTemplate) && !onUpdate && !repeatDelay && repeatType !== "mirror" && damping !== 0 && type !== "inertia";
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/AsyncMotionValueAnimation.mjs
/**
* Maximum time allowed between an animation being created and it being
* resolved for us to use the latter as the start time.
*
* This is to ensure that while we prefer to "start" an animation as soon
* as it's triggered, we also want to avoid a visual jump if there's a big delay
* between these two moments.
*/
var MAX_RESOLVE_DELAY = 40;
var AsyncMotionValueAnimation = class extends WithPromise {
	constructor({ autoplay = true, delay = 0, type = "keyframes", repeat = 0, repeatDelay = 0, repeatType = "loop", keyframes, name, motionValue, element, ...options }) {
		super();
		/**
		* Bound to support return animation.stop pattern
		*/
		this.stop = () => {
			if (this._animation) {
				this._animation.stop();
				this.stopTimeline?.();
			}
			this.keyframeResolver?.cancel();
		};
		this.createdAt = time.now();
		const optionsWithDefaults = {
			autoplay,
			delay,
			type,
			repeat,
			repeatDelay,
			repeatType,
			name,
			motionValue,
			element,
			...options
		};
		const KeyframeResolver$1 = element?.KeyframeResolver || KeyframeResolver;
		this.keyframeResolver = new KeyframeResolver$1(keyframes, (resolvedKeyframes, finalKeyframe, forced) => this.onKeyframesResolved(resolvedKeyframes, finalKeyframe, optionsWithDefaults, !forced), name, motionValue, element);
		this.keyframeResolver?.scheduleResolve();
	}
	onKeyframesResolved(keyframes, finalKeyframe, options, sync) {
		this.keyframeResolver = void 0;
		const { name, type, velocity, delay, isHandoff, onUpdate } = options;
		this.resolvedAt = time.now();
		/**
		* If we can't animate this value with the resolved keyframes
		* then we should complete it immediately.
		*/
		let canAnimateValue = true;
		if (!canAnimate(keyframes, name, type, velocity)) {
			canAnimateValue = false;
			if (MotionGlobalConfig.instantAnimations || !delay) onUpdate?.(getFinalKeyframe(keyframes, options, finalKeyframe));
			keyframes[0] = keyframes[keyframes.length - 1];
			makeAnimationInstant(options);
			options.repeat = 0;
		}
		const resolvedOptions = {
			startTime: sync ? !this.resolvedAt ? this.createdAt : this.resolvedAt - this.createdAt > MAX_RESOLVE_DELAY ? this.resolvedAt : this.createdAt : void 0,
			finalKeyframe,
			...options,
			keyframes
		};
		/**
		* Animate via WAAPI if possible. If this is a handoff animation, the optimised animation will be running via
		* WAAPI. Therefore, this animation must be JS to ensure it runs "under" the
		* optimised animation.
		*
		* Also skip WAAPI when keyframes aren't animatable, as the resolved
		* values may not be valid CSS and would trigger browser warnings.
		*/
		const useWaapi = canAnimateValue && !isHandoff && supportsBrowserAnimation(resolvedOptions);
		const element = resolvedOptions.motionValue?.owner?.current;
		let animation;
		if (useWaapi) try {
			animation = new NativeAnimationExtended({
				...resolvedOptions,
				element
			});
		} catch {
			animation = new JSAnimation(resolvedOptions);
		}
		else animation = new JSAnimation(resolvedOptions);
		animation.finished.then(() => {
			this.notifyFinished();
		}).catch(noop);
		if (this.pendingTimeline) {
			this.stopTimeline = animation.attachTimeline(this.pendingTimeline);
			this.pendingTimeline = void 0;
		}
		this._animation = animation;
	}
	get finished() {
		if (!this._animation) return this._finished;
		else return this.animation.finished;
	}
	then(onResolve, _onReject) {
		return this.finished.finally(onResolve).then(() => {});
	}
	get animation() {
		if (!this._animation) {
			this.keyframeResolver?.resume();
			flushKeyframeResolvers();
		}
		return this._animation;
	}
	get duration() {
		return this.animation.duration;
	}
	get iterationDuration() {
		return this.animation.iterationDuration;
	}
	get time() {
		return this.animation.time;
	}
	set time(newTime) {
		this.animation.time = newTime;
	}
	get speed() {
		return this.animation.speed;
	}
	get state() {
		return this.animation.state;
	}
	set speed(newSpeed) {
		this.animation.speed = newSpeed;
	}
	get startTime() {
		return this.animation.startTime;
	}
	attachTimeline(timeline) {
		if (this._animation) this.stopTimeline = this.animation.attachTimeline(timeline);
		else this.pendingTimeline = timeline;
		return () => this.stop();
	}
	play() {
		this.animation.play();
	}
	pause() {
		this.animation.pause();
	}
	complete() {
		this.animation.complete();
	}
	cancel() {
		if (this._animation) this.animation.cancel();
		this.keyframeResolver?.cancel();
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs
function calcChildStagger(children, child, delayChildren, staggerChildren = 0, staggerDirection = 1) {
	const index = Array.from(children).sort((a, b) => a.sortNodePosition(b)).indexOf(child);
	const numChildren = children.size;
	const maxStaggerDuration = (numChildren - 1) * staggerChildren;
	return typeof delayChildren === "function" ? delayChildren(index, numChildren) : staggerDirection === 1 ? index * staggerChildren : maxStaggerDuration - index * staggerChildren;
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/index.mjs
/**
* Maximum time between the value of two frames, beyond which we
* assume the velocity has since been 0.
*/
var MAX_VELOCITY_DELTA = 30;
var isFloat = (value) => {
	return !isNaN(parseFloat(value));
};
var collectMotionValues = { current: void 0 };
/**
* `MotionValue` is used to track the state and velocity of motion values.
*
* @public
*/
var MotionValue = class {
	/**
	* @param init - The initiating value
	* @param config - Optional configuration options
	*
	* -  `transformer`: A function to transform incoming values with.
	*/
	constructor(init, options = {}) {
		/**
		* Tracks whether this value can output a velocity. Currently this is only true
		* if the value is numerical, but we might be able to widen the scope here and support
		* other value types.
		*
		* @internal
		*/
		this.canTrackVelocity = null;
		/**
		* An object containing a SubscriptionManager for each active event.
		*/
		this.events = {};
		this.updateAndNotify = (v) => {
			const currentTime = time.now();
			/**
			* If we're updating the value during another frame or eventloop
			* than the previous frame, then the we set the previous frame value
			* to current.
			*/
			if (this.updatedAt !== currentTime) this.setPrevFrameValue();
			this.prev = this.current;
			this.setCurrent(v);
			if (this.current !== this.prev) {
				this.events.change?.notify(this.current);
				if (this.dependents) for (const dependent of this.dependents) dependent.dirty();
			}
		};
		this.hasAnimated = false;
		this.setCurrent(init);
		this.owner = options.owner;
	}
	setCurrent(current) {
		this.current = current;
		this.updatedAt = time.now();
		if (this.canTrackVelocity === null && current !== void 0) this.canTrackVelocity = isFloat(this.current);
	}
	setPrevFrameValue(prevFrameValue = this.current) {
		this.prevFrameValue = prevFrameValue;
		this.prevUpdatedAt = this.updatedAt;
	}
	/**
	* Adds a function that will be notified when the `MotionValue` is updated.
	*
	* It returns a function that, when called, will cancel the subscription.
	*
	* When calling `onChange` inside a React component, it should be wrapped with the
	* `useEffect` hook. As it returns an unsubscribe function, this should be returned
	* from the `useEffect` function to ensure you don't add duplicate subscribers..
	*
	* ```jsx
	* export const MyComponent = () => {
	*   const x = useMotionValue(0)
	*   const y = useMotionValue(0)
	*   const opacity = useMotionValue(1)
	*
	*   useEffect(() => {
	*     function updateOpacity() {
	*       const maxXY = Math.max(x.get(), y.get())
	*       const newOpacity = transform(maxXY, [0, 100], [1, 0])
	*       opacity.set(newOpacity)
	*     }
	*
	*     const unsubscribeX = x.on("change", updateOpacity)
	*     const unsubscribeY = y.on("change", updateOpacity)
	*
	*     return () => {
	*       unsubscribeX()
	*       unsubscribeY()
	*     }
	*   }, [])
	*
	*   return <motion.div style={{ x }} />
	* }
	* ```
	*
	* @param subscriber - A function that receives the latest value.
	* @returns A function that, when called, will cancel this subscription.
	*
	* @deprecated
	*/
	onChange(subscription) {
		return this.on("change", subscription);
	}
	on(eventName, callback) {
		if (!this.events[eventName]) this.events[eventName] = new SubscriptionManager();
		const unsubscribe = this.events[eventName].add(callback);
		if (eventName === "change") return () => {
			unsubscribe();
			/**
			* If we have no more change listeners by the start
			* of the next frame, stop active animations.
			*/
			frame.read(() => {
				if (!this.events.change.getSize()) this.stop();
			});
		};
		return unsubscribe;
	}
	clearListeners() {
		for (const eventManagers in this.events) this.events[eventManagers].clear();
	}
	/**
	* Attaches a passive effect to the `MotionValue`.
	*/
	attach(passiveEffect, stopPassiveEffect) {
		this.passiveEffect = passiveEffect;
		this.stopPassiveEffect = stopPassiveEffect;
	}
	/**
	* Sets the state of the `MotionValue`.
	*
	* @remarks
	*
	* ```jsx
	* const x = useMotionValue(0)
	* x.set(10)
	* ```
	*
	* @param latest - Latest value to set.
	* @param render - Whether to notify render subscribers. Defaults to `true`
	*
	* @public
	*/
	set(v) {
		if (!this.passiveEffect) this.updateAndNotify(v);
		else this.passiveEffect(v, this.updateAndNotify);
	}
	setWithVelocity(prev, current, delta) {
		this.set(current);
		this.prev = void 0;
		this.prevFrameValue = prev;
		this.prevUpdatedAt = this.updatedAt - delta;
	}
	/**
	* Set the state of the `MotionValue`, stopping any active animations,
	* effects, and resets velocity to `0`.
	*/
	jump(v, endAnimation = true) {
		this.updateAndNotify(v);
		this.prev = v;
		this.prevUpdatedAt = this.prevFrameValue = void 0;
		endAnimation && this.stop();
		if (this.stopPassiveEffect) this.stopPassiveEffect();
	}
	dirty() {
		this.events.change?.notify(this.current);
	}
	addDependent(dependent) {
		if (!this.dependents) this.dependents = /* @__PURE__ */ new Set();
		this.dependents.add(dependent);
	}
	removeDependent(dependent) {
		if (this.dependents) this.dependents.delete(dependent);
	}
	/**
	* Returns the latest state of `MotionValue`
	*
	* @returns - The latest state of `MotionValue`
	*
	* @public
	*/
	get() {
		if (collectMotionValues.current) collectMotionValues.current.push(this);
		return this.current;
	}
	/**
	* @public
	*/
	getPrevious() {
		return this.prev;
	}
	/**
	* Returns the latest velocity of `MotionValue`
	*
	* @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
	*
	* @public
	*/
	getVelocity() {
		const currentTime = time.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || currentTime - this.updatedAt > MAX_VELOCITY_DELTA) return 0;
		const delta = Math.min(this.updatedAt - this.prevUpdatedAt, MAX_VELOCITY_DELTA);
		return /* @__PURE__ */ velocityPerSecond(parseFloat(this.current) - parseFloat(this.prevFrameValue), delta);
	}
	/**
	* Registers a new animation to control this `MotionValue`. Only one
	* animation can drive a `MotionValue` at one time.
	*
	* ```jsx
	* value.start()
	* ```
	*
	* @param animation - A function that starts the provided animation
	*/
	start(startAnimation) {
		this.stop();
		return new Promise((resolve) => {
			this.hasAnimated = true;
			this.animation = startAnimation(resolve);
			if (this.events.animationStart) this.events.animationStart.notify();
		}).then(() => {
			if (this.events.animationComplete) this.events.animationComplete.notify();
			this.clearAnimation();
		});
	}
	/**
	* Stop the currently active animation.
	*
	* @public
	*/
	stop() {
		if (this.animation) {
			this.animation.stop();
			if (this.events.animationCancel) this.events.animationCancel.notify();
		}
		this.clearAnimation();
	}
	/**
	* Returns `true` if this value is currently animating.
	*
	* @public
	*/
	isAnimating() {
		return !!this.animation;
	}
	clearAnimation() {
		delete this.animation;
	}
	/**
	* Destroy and clean up subscribers to this `MotionValue`.
	*
	* The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
	* handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
	* created a `MotionValue` via the `motionValue` function.
	*
	* @public
	*/
	destroy() {
		this.dependents?.clear();
		this.events.destroy?.notify();
		this.clearListeners();
		this.stop();
		if (this.stopPassiveEffect) this.stopPassiveEffect();
	}
};
function motionValue(init, options) {
	return new MotionValue(init, options);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
/**
* If `transition` has `inherit: true`, shallow-merge it with
* `parentTransition` (child keys win) and strip the `inherit` key.
* Otherwise return `transition` unchanged.
*/
function resolveTransition(transition, parentTransition) {
	if (transition?.inherit && parentTransition) {
		const { inherit: _, ...rest } = transition;
		return {
			...parentTransition,
			...rest
		};
	}
	return transition;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function getValueTransition(transition, key) {
	const valueTransition = transition?.[key] ?? transition?.["default"] ?? transition;
	if (valueTransition !== transition) return resolveTransition(valueTransition, transition);
	return valueTransition;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var underDampedSpring = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
};
var criticallyDampedSpring = (target) => ({
	type: "spring",
	stiffness: 550,
	damping: target === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
});
var keyframesTransition = {
	type: "keyframes",
	duration: .8
};
/**
* Default easing curve is a slightly shallower version of
* the default browser easing curve.
*/
var ease = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
};
var getDefaultTransition = (valueKey, { keyframes }) => {
	if (keyframes.length > 2) return keyframesTransition;
	else if (transformProps.has(valueKey)) return valueKey.startsWith("scale") ? criticallyDampedSpring(keyframes[1]) : underDampedSpring;
	return ease;
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/is-transition-defined.mjs
var orchestrationKeys = /* @__PURE__ */ new Set([
	"when",
	"delay",
	"delayChildren",
	"staggerChildren",
	"staggerDirection",
	"repeat",
	"repeatType",
	"repeatDelay",
	"from",
	"elapsed"
]);
/**
* Decide whether a transition is defined on a given Transition.
* This filters out orchestration options and returns true
* if any options are left.
*/
function isTransitionDefined(transition) {
	for (const key in transition) if (!orchestrationKeys.has(key)) return true;
	return false;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
var animateMotionValue = (name, value, target, transition = {}, element, isHandoff) => (onComplete) => {
	const valueTransition = getValueTransition(transition, name) || {};
	/**
	* Most transition values are currently completely overwritten by value-specific
	* transitions. In the future it'd be nicer to blend these transitions. But for now
	* delay actually does inherit from the root transition if not value-specific.
	*/
	const delay = valueTransition.delay || transition.delay || 0;
	/**
	* Elapsed isn't a public transition option but can be passed through from
	* optimized appear effects in milliseconds.
	*/
	let { elapsed = 0 } = transition;
	elapsed = elapsed - /* @__PURE__ */ secondsToMilliseconds(delay);
	const options = {
		keyframes: Array.isArray(target) ? target : [null, target],
		ease: "easeOut",
		velocity: value.getVelocity(),
		...valueTransition,
		delay: -elapsed,
		onUpdate: (v) => {
			value.set(v);
			valueTransition.onUpdate && valueTransition.onUpdate(v);
		},
		onComplete: () => {
			onComplete();
			valueTransition.onComplete && valueTransition.onComplete();
		},
		name,
		motionValue: value,
		element: isHandoff ? void 0 : element
	};
	/**
	* If there's no transition defined for this value, we can generate
	* unique transition settings for this value.
	*/
	if (!isTransitionDefined(valueTransition)) Object.assign(options, getDefaultTransition(name, options));
	/**
	* Both WAAPI and our internal animation functions use durations
	* as defined by milliseconds, while our external API defines them
	* as seconds.
	*/
	options.duration && (options.duration = /* @__PURE__ */ secondsToMilliseconds(options.duration));
	options.repeatDelay && (options.repeatDelay = /* @__PURE__ */ secondsToMilliseconds(options.repeatDelay));
	/**
	* Support deprecated way to set initial value. Prefer keyframe syntax.
	*/
	if (options.from !== void 0) options.keyframes[0] = options.from;
	let shouldSkip = false;
	if (options.type === false || options.duration === 0 && !options.repeatDelay) {
		makeAnimationInstant(options);
		if (options.delay === 0) shouldSkip = true;
	}
	if (MotionGlobalConfig.instantAnimations || MotionGlobalConfig.skipAnimations || element?.shouldSkipAnimations || valueTransition.skipAnimations) {
		shouldSkip = true;
		makeAnimationInstant(options);
		options.delay = 0;
	}
	/**
	* If the transition type or easing has been explicitly set by the user
	* then we don't want to allow flattening the animation.
	*/
	options.allowFlatten = !valueTransition.type && !valueTransition.ease;
	/**
	* If we can or must skip creating the animation, and apply only
	* the final keyframe, do so. We also check once keyframes are resolved but
	* this early check prevents the need to create an animation at all.
	*/
	if (shouldSkip && !isHandoff && value.get() !== void 0) {
		const finalKeyframe = getFinalKeyframe(options.keyframes, valueTransition);
		if (finalKeyframe !== void 0) {
			frame.update(() => {
				options.onUpdate(finalKeyframe);
				options.onComplete();
			});
			return;
		}
	}
	return valueTransition.isSync ? new JSAnimation(options) : new AsyncMotionValueAnimation(options);
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/css-variables-conversion.mjs
/**
* Parse Framer's special CSS variable format into a CSS token and a fallback.
*
* ```
* `var(--foo, #fff)` => [`--foo`, '#fff']
* ```
*
* @param current
*/
var splitCSSVariableRegex = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function parseCSSVariable(current) {
	const match = splitCSSVariableRegex.exec(current);
	if (!match) return [,];
	const [, token1, token2, fallback] = match;
	return [`--${token1 ?? token2}`, fallback];
}
function getVariableValue(current, element, depth = 1) {
	`${current}`;
	const [token, fallback] = parseCSSVariable(current);
	if (!token) return;
	const resolved = window.getComputedStyle(element).getPropertyValue(token);
	if (resolved) {
		const trimmed = resolved.trim();
		return isNumericalString(trimmed) ? parseFloat(trimmed) : trimmed;
	}
	return isCSSVariableToken(fallback) ? getVariableValue(fallback, element, depth + 1) : fallback;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs
function getValueState(visualElement) {
	const state = [{}, {}];
	visualElement?.values.forEach((value, key) => {
		state[0][key] = value.get();
		state[1][key] = value.getVelocity();
	});
	return state;
}
function resolveVariantFromProps(props, definition, custom, visualElement) {
	/**
	* If the variant definition is a function, resolve.
	*/
	if (typeof definition === "function") {
		const [current, velocity] = getValueState(visualElement);
		definition = definition(custom !== void 0 ? custom : props.custom, current, velocity);
	}
	/**
	* If the variant definition is a variant label, or
	* the function returned a variant label, resolve.
	*/
	if (typeof definition === "string") definition = props.variants && props.variants[definition];
	/**
	* At this point we've resolved both functions and variant labels,
	* but the resolved variant label might itself have been a function.
	* If so, resolve. This can only have returned a valid target object.
	*/
	if (typeof definition === "function") {
		const [current, velocity] = getValueState(visualElement);
		definition = definition(custom !== void 0 ? custom : props.custom, current, velocity);
	}
	return definition;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs
function resolveVariant(visualElement, definition, custom) {
	const props = visualElement.getProps();
	return resolveVariantFromProps(props, definition, custom !== void 0 ? custom : props.custom, visualElement);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var positionalKeys = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...transformPropOrder
]);
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/is-keyframes-target.mjs
var isKeyframesTarget = (v) => {
	return Array.isArray(v);
};
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/setters.mjs
/**
* Set VisualElement's MotionValue, creating a new MotionValue for it if
* it doesn't exist.
*/
function setMotionValue(visualElement, key, value) {
	if (visualElement.hasValue(key)) visualElement.getValue(key).set(value);
	else visualElement.addValue(key, motionValue(value));
}
function resolveFinalValueInKeyframes(v) {
	return isKeyframesTarget(v) ? v[v.length - 1] || 0 : v;
}
function setTarget(visualElement, definition) {
	let { transitionEnd = {}, transition = {}, ...target } = resolveVariant(visualElement, definition) || {};
	target = {
		...target,
		...transitionEnd
	};
	for (const key in target) setMotionValue(visualElement, key, resolveFinalValueInKeyframes(target[key]));
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
var isMotionValue = (value) => Boolean(value && value.getVelocity);
//#endregion
//#region node_modules/motion-dom/dist/es/value/will-change/is.mjs
function isWillChangeMotionValue(value) {
	return Boolean(isMotionValue(value) && value.add);
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs
function addValueToWillChange(visualElement, key) {
	const willChange = visualElement.getValue("willChange");
	/**
	* It could be that a user has set willChange to a regular MotionValue,
	* in which case we can't add the value to it.
	*/
	if (isWillChangeMotionValue(willChange)) return willChange.add(key);
	else if (!willChange && MotionGlobalConfig.WillChange) {
		const newWillChange = new MotionGlobalConfig.WillChange("auto");
		visualElement.addValue("willChange", newWillChange);
		newWillChange.add(key);
	}
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function camelToDash(str) {
	return str.replace(/([A-Z])/g, (match) => `-${match.toLowerCase()}`);
}
var optimizedAppearDataAttribute = "data-" + camelToDash("framerAppearId");
//#endregion
//#region node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs
function getOptimisedAppearId(visualElement) {
	return visualElement.props[optimizedAppearDataAttribute];
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs
/**
* Decide whether we should block this animation. Previously, we achieved this
* just by checking whether the key was listed in protectedKeys, but this
* posed problems if an animation was triggered by afterChildren and protectedKeys
* had been set to true in the meantime.
*/
function shouldBlockAnimation({ protectedKeys, needsAnimating }, key) {
	const shouldBlock = protectedKeys.hasOwnProperty(key) && needsAnimating[key] !== true;
	needsAnimating[key] = false;
	return shouldBlock;
}
function animateTarget(visualElement, targetAndTransition, { delay = 0, transitionOverride, type } = {}) {
	let { transition, transitionEnd, ...target } = targetAndTransition;
	const defaultTransition = visualElement.getDefaultTransition();
	transition = transition ? resolveTransition(transition, defaultTransition) : defaultTransition;
	const reduceMotion = transition?.reduceMotion;
	const skipAnimations = transition?.skipAnimations;
	if (transitionOverride) transition = transitionOverride;
	const animations = [];
	const animationTypeState = type && visualElement.animationState && visualElement.animationState.getState()[type];
	const path = transition?.path;
	if (path) path.animateVisualElement(visualElement, target, transition, delay, animations);
	for (const key in target) {
		const value = visualElement.getValue(key, visualElement.latestValues[key] ?? null);
		const valueTarget = target[key];
		if (valueTarget === void 0 || animationTypeState && shouldBlockAnimation(animationTypeState, key)) continue;
		const valueTransition = {
			delay,
			...getValueTransition(transition || {}, key)
		};
		if (skipAnimations) valueTransition.skipAnimations = true;
		/**
		* If the value is already at the defined target, skip the animation.
		* We still re-assert the value via frame.update to take precedence
		* over any stale transitionEnd callbacks from previous animations.
		*/
		const currentValue = value.get();
		if (currentValue !== void 0 && !value.isAnimating() && !Array.isArray(valueTarget) && valueTarget === currentValue && !valueTransition.velocity) {
			frame.update(() => value.set(valueTarget));
			continue;
		}
		/**
		* If this is the first time a value is being animated, check
		* to see if we're handling off from an existing animation.
		*/
		let isHandoff = false;
		if (window.MotionHandoffAnimation) {
			const appearId = getOptimisedAppearId(visualElement);
			if (appearId) {
				const startTime = window.MotionHandoffAnimation(appearId, key, frame);
				if (startTime !== null) {
					valueTransition.startTime = startTime;
					isHandoff = true;
				}
			}
		}
		addValueToWillChange(visualElement, key);
		const shouldReduceMotion = reduceMotion ?? visualElement.shouldReduceMotion;
		value.start(animateMotionValue(key, value, valueTarget, shouldReduceMotion && positionalKeys.has(key) ? { type: false } : valueTransition, visualElement, isHandoff));
		const animation = value.animation;
		if (animation) animations.push(animation);
	}
	if (transitionEnd) {
		const applyTransitionEnd = () => frame.update(() => {
			transitionEnd && setTarget(visualElement, transitionEnd);
		});
		if (animations.length) Promise.all(animations).then(applyTransitionEnd);
		else applyTransitionEnd();
	}
	return animations;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs
function animateVariant(visualElement, variant, options = {}) {
	const resolved = resolveVariant(visualElement, variant, options.type === "exit" ? visualElement.presenceContext?.custom : void 0);
	let { transition = visualElement.getDefaultTransition() || {} } = resolved || {};
	if (options.transitionOverride) transition = options.transitionOverride;
	/**
	* If we have a variant, create a callback that runs it as an animation.
	* Otherwise, we resolve a Promise immediately for a composable no-op.
	*/
	const getAnimation = resolved ? () => Promise.all(animateTarget(visualElement, resolved, options)) : () => Promise.resolve();
	/**
	* If we have children, create a callback that runs all their animations.
	* Otherwise, we resolve a Promise immediately for a composable no-op.
	*/
	const getChildAnimations = visualElement.variantChildren && visualElement.variantChildren.size ? (forwardDelay = 0) => {
		const { delayChildren = 0, staggerChildren, staggerDirection } = transition;
		return animateChildren(visualElement, variant, forwardDelay, delayChildren, staggerChildren, staggerDirection, options);
	} : () => Promise.resolve();
	/**
	* If the transition explicitly defines a "when" option, we need to resolve either
	* this animation or all children animations before playing the other.
	*/
	const { when } = transition;
	if (when) {
		const [first, last] = when === "beforeChildren" ? [getAnimation, getChildAnimations] : [getChildAnimations, getAnimation];
		return first().then(() => last());
	} else return Promise.all([getAnimation(), getChildAnimations(options.delay)]);
}
function animateChildren(visualElement, variant, delay = 0, delayChildren = 0, staggerChildren = 0, staggerDirection = 1, options) {
	const animations = [];
	for (const child of visualElement.variantChildren) {
		child.notify("AnimationStart", variant);
		animations.push(animateVariant(child, variant, {
			...options,
			delay: delay + (typeof delayChildren === "function" ? 0 : delayChildren) + calcChildStagger(visualElement.variantChildren, child, delayChildren, staggerChildren, staggerDirection)
		}).then(() => child.notify("AnimationComplete", variant)));
	}
	return Promise.all(animations);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs
function animateVisualElement(visualElement, definition, options = {}) {
	visualElement.notify("AnimationStart", definition);
	let animation;
	if (Array.isArray(definition)) {
		const animations = definition.map((variant) => animateVariant(visualElement, variant, options));
		animation = Promise.all(animations);
	} else if (typeof definition === "string") animation = animateVariant(visualElement, definition, options);
	else {
		const resolvedDefinition = typeof definition === "function" ? resolveVariant(visualElement, definition, options.custom) : definition;
		animation = Promise.all(animateTarget(visualElement, resolvedDefinition, options));
	}
	return animation.then(() => {
		visualElement.notify("AnimationComplete", definition);
	});
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/auto.mjs
/**
* ValueType for "auto"
*/
var auto = {
	test: (v) => v === "auto",
	parse: (v) => v
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/test.mjs
/**
* Tests a provided value against a ValueType
*/
var testValueType = (v) => (type) => type.test(v);
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/dimensions.mjs
/**
* A list of value types commonly used for dimensions
*/
var dimensionValueTypes = [
	number,
	px,
	percent,
	degrees,
	vw,
	vh,
	auto
];
/**
* Tests a dimensional value against the list of dimension ValueTypes
*/
var findDimensionValueType = (v) => dimensionValueTypes.find(testValueType(v));
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function isNone(value) {
	if (typeof value === "number") return value === 0;
	else if (value !== null) return value === "none" || value === "0" || isZeroValueString(value);
	else return true;
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/complex/filter.mjs
/**
* Properties that should default to 1 or 100%
*/
var maxDefaults = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function applyDefaultFilter(v) {
	const [name, value] = v.slice(0, -1).split("(");
	if (name === "drop-shadow") return v;
	const [number] = value.match(floatRegex) || [];
	if (!number) return v;
	const unit = value.replace(number, "");
	let defaultValue = maxDefaults.has(name) ? 1 : 0;
	if (number !== value) defaultValue *= 100;
	return name + "(" + defaultValue + unit + ")";
}
var functionRegex = /\b([a-z-]*)\(.*?\)/gu;
var filter = {
	...complex,
	getAnimatableNone: (v) => {
		const functions = v.match(functionRegex);
		return functions ? functions.map(applyDefaultFilter).join(" ") : v;
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/complex/mask.mjs
var mask = {
	...complex,
	getAnimatableNone: (v) => {
		const parsed = complex.parse(v);
		return complex.createTransformer(v)(parsed.map((v) => typeof v === "number" ? 0 : typeof v === "object" ? {
			...v,
			alpha: 1
		} : v));
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/int.mjs
var int = {
	...number,
	transform: Math.round
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/maps/number.mjs
var numberValueTypes = {
	borderWidth: px,
	borderTopWidth: px,
	borderRightWidth: px,
	borderBottomWidth: px,
	borderLeftWidth: px,
	borderRadius: px,
	borderTopLeftRadius: px,
	borderTopRightRadius: px,
	borderBottomRightRadius: px,
	borderBottomLeftRadius: px,
	width: px,
	maxWidth: px,
	height: px,
	maxHeight: px,
	top: px,
	right: px,
	bottom: px,
	left: px,
	inset: px,
	insetBlock: px,
	insetBlockStart: px,
	insetBlockEnd: px,
	insetInline: px,
	insetInlineStart: px,
	insetInlineEnd: px,
	padding: px,
	paddingTop: px,
	paddingRight: px,
	paddingBottom: px,
	paddingLeft: px,
	paddingBlock: px,
	paddingBlockStart: px,
	paddingBlockEnd: px,
	paddingInline: px,
	paddingInlineStart: px,
	paddingInlineEnd: px,
	margin: px,
	marginTop: px,
	marginRight: px,
	marginBottom: px,
	marginLeft: px,
	marginBlock: px,
	marginBlockStart: px,
	marginBlockEnd: px,
	marginInline: px,
	marginInlineStart: px,
	marginInlineEnd: px,
	fontSize: px,
	backgroundPositionX: px,
	backgroundPositionY: px,
	rotate: degrees,
	/**
	* Internal channel for `transition.path` orientToPath. Composed onto
	* `rotate` at the transform-build sites so the user's `rotate` is
	* never read or overwritten. Not part of `transformPropOrder`.
	*/
	pathRotation: degrees,
	rotateX: degrees,
	rotateY: degrees,
	rotateZ: degrees,
	scale,
	scaleX: scale,
	scaleY: scale,
	scaleZ: scale,
	skew: degrees,
	skewX: degrees,
	skewY: degrees,
	distance: px,
	translateX: px,
	translateY: px,
	translateZ: px,
	x: px,
	y: px,
	z: px,
	perspective: px,
	transformPerspective: px,
	opacity: alpha,
	originX: progressPercentage,
	originY: progressPercentage,
	originZ: px,
	zIndex: int,
	fillOpacity: alpha,
	strokeOpacity: alpha,
	numOctaves: int
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/maps/defaults.mjs
/**
* A map of default value types for common values
*/
var defaultValueTypes = {
	...numberValueTypes,
	color,
	backgroundColor: color,
	outlineColor: color,
	fill: color,
	stroke: color,
	borderColor: color,
	borderTopColor: color,
	borderRightColor: color,
	borderBottomColor: color,
	borderLeftColor: color,
	filter,
	WebkitFilter: filter,
	mask,
	WebkitMask: mask
};
/**
* Gets the default ValueType for the provided value key
*/
var getDefaultValueType = (key) => defaultValueTypes[key];
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/animatable-none.mjs
var customTypes = /*@__PURE__*/ new Set([filter, mask]);
function getAnimatableNone(key, value) {
	let defaultValueType = getDefaultValueType(key);
	if (!customTypes.has(defaultValueType)) defaultValueType = complex;
	return defaultValueType.getAnimatableNone ? defaultValueType.getAnimatableNone(value) : void 0;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
/**
* If we encounter keyframes like "none" or "0" and we also have keyframes like
* "#fff" or "200px 200px" we want to find a keyframe to serve as a template for
* the "none" keyframes. In this case "#fff" or "200px 200px" - then these get turned into
* zero equivalents, i.e. "#fff0" or "0px 0px".
*/
var invalidTemplates = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function makeNoneKeyframesAnimatable(unresolvedKeyframes, noneKeyframeIndexes, name) {
	let i = 0;
	let animatableTemplate = void 0;
	while (i < unresolvedKeyframes.length && !animatableTemplate) {
		const keyframe = unresolvedKeyframes[i];
		if (typeof keyframe === "string" && !invalidTemplates.has(keyframe) && analyseComplexValue(keyframe).values.length) animatableTemplate = unresolvedKeyframes[i];
		i++;
	}
	if (animatableTemplate && name) for (const noneIndex of noneKeyframeIndexes) unresolvedKeyframes[noneIndex] = getAnimatableNone(name, animatableTemplate);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var DOMKeyframesResolver = class extends KeyframeResolver {
	constructor(unresolvedKeyframes, onComplete, name, motionValue, element) {
		super(unresolvedKeyframes, onComplete, name, motionValue, element, true);
	}
	readKeyframes() {
		const { unresolvedKeyframes, element, name } = this;
		if (!element || !element.current) return;
		super.readKeyframes();
		/**
		* If any keyframe is a CSS variable, we need to find its value by sampling the element
		*/
		for (let i = 0; i < unresolvedKeyframes.length; i++) {
			let keyframe = unresolvedKeyframes[i];
			if (typeof keyframe === "string") {
				keyframe = keyframe.trim();
				if (isCSSVariableToken(keyframe)) {
					const resolved = getVariableValue(keyframe, element.current);
					if (resolved !== void 0) unresolvedKeyframes[i] = resolved;
					if (i === unresolvedKeyframes.length - 1) this.finalKeyframe = keyframe;
				}
			}
		}
		/**
		* Resolve "none" values. We do this potentially twice - once before and once after measuring keyframes.
		* This could be seen as inefficient but it's a trade-off to avoid measurements in more situations, which
		* have a far bigger performance impact.
		*/
		this.resolveNoneKeyframes();
		/**
		* Check to see if unit type has changed. If so schedule jobs that will
		* temporarily set styles to the destination keyframes.
		* Skip if we have more than two keyframes or this isn't a positional value.
		* TODO: We can throw if there are multiple keyframes and the value type changes.
		*/
		if (!positionalKeys.has(name) || unresolvedKeyframes.length !== 2) return;
		const [origin, target] = unresolvedKeyframes;
		const originType = findDimensionValueType(origin);
		const targetType = findDimensionValueType(target);
		if (containsCSSVariable(origin) !== containsCSSVariable(target) && positionalValues[name]) {
			this.needsMeasurement = true;
			return;
		}
		/**
		* Either we don't recognise these value types or we can animate between them.
		*/
		if (originType === targetType) return;
		/**
		* If both values are numbers or pixels, we can animate between them by
		* converting them to numbers.
		*/
		if (isNumOrPxType(originType) && isNumOrPxType(targetType)) for (let i = 0; i < unresolvedKeyframes.length; i++) {
			const value = unresolvedKeyframes[i];
			if (typeof value === "string") unresolvedKeyframes[i] = parseFloat(value);
		}
		else if (positionalValues[name])
 /**
		* Else, the only way to resolve this is by measuring the element.
		*/
		this.needsMeasurement = true;
	}
	resolveNoneKeyframes() {
		const { unresolvedKeyframes, name } = this;
		const noneKeyframeIndexes = [];
		for (let i = 0; i < unresolvedKeyframes.length; i++) if (unresolvedKeyframes[i] === null || isNone(unresolvedKeyframes[i])) noneKeyframeIndexes.push(i);
		if (noneKeyframeIndexes.length) makeNoneKeyframesAnimatable(unresolvedKeyframes, noneKeyframeIndexes, name);
	}
	measureInitialState() {
		const { element, unresolvedKeyframes, name } = this;
		if (!element || !element.current) return;
		if (name === "height") this.suspendedScrollY = window.pageYOffset;
		this.measuredOrigin = positionalValues[name](element.measureViewportBox(), window.getComputedStyle(element.current));
		unresolvedKeyframes[0] = this.measuredOrigin;
		const measureKeyframe = unresolvedKeyframes[unresolvedKeyframes.length - 1];
		if (measureKeyframe !== void 0) element.getValue(name, measureKeyframe).jump(measureKeyframe, false);
	}
	measureEndState() {
		const { element, name, unresolvedKeyframes } = this;
		if (!element || !element.current) return;
		const value = element.getValue(name);
		value && value.jump(this.measuredOrigin, false);
		const finalKeyframeIndex = unresolvedKeyframes.length - 1;
		const finalKeyframe = unresolvedKeyframes[finalKeyframeIndex];
		unresolvedKeyframes[finalKeyframeIndex] = positionalValues[name](element.measureViewportBox(), window.getComputedStyle(element.current));
		if (finalKeyframe !== null && this.finalKeyframe === void 0) this.finalKeyframe = finalKeyframe;
		if (this.removedTransforms?.length) this.removedTransforms.forEach(([unsetTransformName, unsetTransformValue]) => {
			element.getValue(unsetTransformName).set(unsetTransformValue);
		});
		this.resolveNoneKeyframes();
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/border-radius.mjs
/**
* The four corner-radius longhands. Shared so the projection mixer, scale
* corrector, WAAPI px-value set and view-transition crop pass don't each carry
* their own copy. Order is irrelevant - every consumer mixes/corrects/animates
* each corner independently.
*/
var cornerRadiusProps = [
	"borderTopLeftRadius",
	"borderTopRightRadius",
	"borderBottomRightRadius",
	"borderBottomLeftRadius"
];
//#endregion
//#region node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function resolveElements(elementOrSelector, scope, selectorCache) {
	if (elementOrSelector == null) return [];
	if (elementOrSelector instanceof EventTarget) return [elementOrSelector];
	else if (typeof elementOrSelector === "string") {
		let root = document;
		if (scope) root = scope.current;
		const elements = selectorCache?.[elementOrSelector] ?? root.querySelectorAll(elementOrSelector);
		return elements ? Array.from(elements) : [];
	}
	return Array.from(elementOrSelector).filter((element) => element != null);
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
/**
* Provided a value and a ValueType, returns the value as that value type.
*/
var getValueAsType = (value, type) => {
	return type && typeof value === "number" ? type.transform(value) : value;
};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/is-html-element.mjs
/**
* Checks if an element is an HTML element in a way
* that works across iframes
*/
function isHTMLElement(element) {
	return isObject(element) && "offsetHeight" in element && !("ownerSVGElement" in element);
}
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/microtask.mjs
var { schedule: microtask, cancel: cancelMicrotask } = /* @__PURE__ */ createRenderBatcher(queueMicrotask, false);
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/drag/state/is-active.mjs
var isDragging = {
	x: false,
	y: false
};
function isDragActive() {
	return isDragging.x || isDragging.y;
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/drag/state/set-active.mjs
function setDragLock(axis) {
	if (axis === "x" || axis === "y") {
		if (isDragging[axis]) return null;
		else {
			isDragging[axis] = true;
			return () => {
				isDragging[axis] = false;
			};
		}
	} else if (isDragging.x || isDragging.y) return null;
	else {
		isDragging.x = isDragging.y = true;
		return () => {
			isDragging.x = isDragging.y = false;
		};
	}
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/utils/setup.mjs
function setupGesture(elementOrSelector, options) {
	const elements = resolveElements(elementOrSelector);
	const gestureAbortController = new AbortController();
	const eventOptions = {
		passive: true,
		...options,
		signal: gestureAbortController.signal
	};
	const cancel = () => gestureAbortController.abort();
	return [
		elements,
		eventOptions,
		cancel
	];
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/hover.mjs
function isValidHover(event) {
	return !(event.pointerType === "touch" || isDragActive());
}
/**
* Create a hover gesture. hover() is different to .addEventListener("pointerenter")
* in that it has an easier syntax, filters out polyfilled touch events, interoperates
* with drag gestures, and automatically removes the "pointerennd" event listener when the hover ends.
*
* @public
*/
function hover(elementOrSelector, onHoverStart, options = {}) {
	const [elements, eventOptions, cancel] = setupGesture(elementOrSelector, options);
	elements.forEach((element) => {
		let isPressed = false;
		let deferredHoverEnd = false;
		let hoverEndCallback;
		const removePointerLeave = () => {
			element.removeEventListener("pointerleave", onPointerLeave);
		};
		const endHover = (event) => {
			if (hoverEndCallback) {
				hoverEndCallback(event);
				hoverEndCallback = void 0;
			}
			removePointerLeave();
		};
		const onPointerUp = (event) => {
			isPressed = false;
			window.removeEventListener("pointerup", onPointerUp);
			window.removeEventListener("pointercancel", onPointerUp);
			if (deferredHoverEnd) {
				deferredHoverEnd = false;
				endHover(event);
			}
		};
		const onPointerDown = () => {
			isPressed = true;
			window.addEventListener("pointerup", onPointerUp, eventOptions);
			window.addEventListener("pointercancel", onPointerUp, eventOptions);
		};
		const onPointerLeave = (leaveEvent) => {
			if (leaveEvent.pointerType === "touch") return;
			if (isPressed) {
				deferredHoverEnd = true;
				return;
			}
			endHover(leaveEvent);
		};
		const onPointerEnter = (enterEvent) => {
			if (!isValidHover(enterEvent)) return;
			deferredHoverEnd = false;
			const onHoverEnd = onHoverStart(element, enterEvent);
			if (typeof onHoverEnd !== "function") return;
			hoverEndCallback = onHoverEnd;
			element.addEventListener("pointerleave", onPointerLeave, eventOptions);
		};
		element.addEventListener("pointerenter", onPointerEnter, eventOptions);
		element.addEventListener("pointerdown", onPointerDown, eventOptions);
	});
	return cancel;
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs
/**
* Recursively traverse up the tree to check whether the provided child node
* is the parent or a descendant of it.
*
* @param parent - Element to find
* @param child - Element to test against parent
*/
var isNodeOrChild = (parent, child) => {
	if (!child) return false;
	else if (parent === child) return true;
	else return isNodeOrChild(parent, child.parentElement);
};
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/utils/is-primary-pointer.mjs
var isPrimaryPointer = (event) => {
	if (event.pointerType === "mouse") return typeof event.button !== "number" || event.button <= 0;
	else
 /**
	* isPrimary is true for all mice buttons, whereas every touch point
	* is regarded as its own input. So subsequent concurrent touch points
	* will be false.
	*
	* Specifically match against false here as incomplete versions of
	* PointerEvents in very old browser might have it set as undefined.
	*/
	return event.isPrimary !== false;
};
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/press/utils/is-keyboard-accessible.mjs
var keyboardAccessibleElements = /* @__PURE__ */ new Set([
	"BUTTON",
	"INPUT",
	"SELECT",
	"TEXTAREA",
	"A"
]);
/**
* Checks if an element is natively keyboard accessible (focusable).
* Used by the press gesture to determine if we need to add tabIndex.
*/
function isElementKeyboardAccessible(element) {
	return keyboardAccessibleElements.has(element.tagName) || element.isContentEditable === true;
}
var textInputElements = /* @__PURE__ */ new Set([
	"INPUT",
	"SELECT",
	"TEXTAREA"
]);
/**
* Checks if an element has text selection or direct interaction behavior
* that should block drag gestures from starting.
*
* This specifically targets form controls where the user might want to select
* text or interact with the control (e.g., sliders, dropdowns).
*
* Buttons and links are NOT included because they don't have click-and-move
* actions of their own - they only respond to click events, so dragging
* should still work when initiated from these elements.
*/
function isElementTextInput(element) {
	return textInputElements.has(element.tagName) || element.isContentEditable === true;
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/press/utils/state.mjs
var isPressing = /* @__PURE__ */ new WeakSet();
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs
/**
* Filter out events that are not "Enter" keys.
*/
function filterEvents(callback) {
	return (event) => {
		if (event.key !== "Enter") return;
		callback(event);
	};
}
function firePointerEvent(target, type) {
	target.dispatchEvent(new PointerEvent("pointer" + type, {
		isPrimary: true,
		bubbles: true
	}));
}
var enableKeyboardPress = (focusEvent, eventOptions) => {
	const element = focusEvent.currentTarget;
	if (!element) return;
	const handleKeydown = filterEvents(() => {
		if (isPressing.has(element)) return;
		firePointerEvent(element, "down");
		const handleKeyup = filterEvents(() => {
			firePointerEvent(element, "up");
		});
		const handleBlur = () => firePointerEvent(element, "cancel");
		element.addEventListener("keyup", handleKeyup, eventOptions);
		element.addEventListener("blur", handleBlur, eventOptions);
	});
	element.addEventListener("keydown", handleKeydown, eventOptions);
	/**
	* Add an event listener that fires on blur to remove the keydown events.
	*/
	element.addEventListener("blur", () => element.removeEventListener("keydown", handleKeydown), eventOptions);
};
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/press/index.mjs
/**
* Filter out events that are not primary pointer events, or are triggering
* while a Motion gesture is active.
*/
function isValidPressEvent(event) {
	return isPrimaryPointer(event) && !isDragActive();
}
var claimedPointerDownEvents = /* @__PURE__ */ new WeakSet();
/**
* Create a press gesture.
*
* Press is different to `"pointerdown"`, `"pointerup"` in that it
* automatically filters out secondary pointer events like right
* click and multitouch.
*
* It also adds accessibility support for keyboards, where
* an element with a press gesture will receive focus and
*  trigger on Enter `"keydown"` and `"keyup"` events.
*
* This is different to a browser's `"click"` event, which does
* respond to keyboards but only for the `"click"` itself, rather
* than the press start and end/cancel. The element also needs
* to be focusable for this to work, whereas a press gesture will
* make an element focusable by default.
*
* @public
*/
function press(targetOrSelector, onPressStart, options = {}) {
	const [targets, eventOptions, cancelEvents] = setupGesture(targetOrSelector, options);
	const startPress = (startEvent) => {
		const target = startEvent.currentTarget;
		if (!isValidPressEvent(startEvent)) return;
		if (claimedPointerDownEvents.has(startEvent)) return;
		isPressing.add(target);
		if (options.stopPropagation) claimedPointerDownEvents.add(startEvent);
		const onPressEnd = onPressStart(target, startEvent);
		/**
		* End listeners run in the capture phase so a descendant calling
		* stopPropagation() in its own pointerup handler can't prevent the
		* press gesture from ending. This also keeps the gesture-end
		* ordering consistent with the drag gesture. See #2794.
		*/
		const endEventOptions = {
			...eventOptions,
			capture: true
		};
		const onPointerEnd = (endEvent, success) => {
			window.removeEventListener("pointerup", onPointerUp, endEventOptions);
			window.removeEventListener("pointercancel", onPointerCancel, endEventOptions);
			if (isPressing.has(target)) isPressing.delete(target);
			if (!isValidPressEvent(endEvent)) return;
			if (typeof onPressEnd === "function") onPressEnd(endEvent, { success });
		};
		const onPointerUp = (upEvent) => {
			onPointerEnd(upEvent, target === window || target === document || options.useGlobalTarget || isNodeOrChild(target, upEvent.target));
		};
		const onPointerCancel = (cancelEvent) => {
			onPointerEnd(cancelEvent, false);
		};
		window.addEventListener("pointerup", onPointerUp, endEventOptions);
		window.addEventListener("pointercancel", onPointerCancel, endEventOptions);
	};
	targets.forEach((target) => {
		(options.useGlobalTarget ? window : target).addEventListener("pointerdown", startPress, eventOptions);
		if (isHTMLElement(target)) {
			target.addEventListener("focus", (event) => enableKeyboardPress(event, eventOptions));
			if (!isElementKeyboardAccessible(target) && !target.hasAttribute("tabindex")) target.tabIndex = 0;
		}
	});
	return cancelEvents;
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
/**
* Checks if an element is an SVG element in a way
* that works across iframes
*/
function isSVGElement(element) {
	return isObject(element) && "ownerSVGElement" in element;
}
//#endregion
//#region node_modules/motion-dom/dist/es/resize/handle-element.mjs
var resizeHandlers = /* @__PURE__ */ new WeakMap();
var observer;
var getSize = (borderBoxAxis, svgAxis, htmlAxis) => (target, borderBoxSize) => {
	if (borderBoxSize && borderBoxSize[0]) return borderBoxSize[0][borderBoxAxis + "Size"];
	else if (isSVGElement(target) && "getBBox" in target) return target.getBBox()[svgAxis];
	else return target[htmlAxis];
};
var getWidth = /*@__PURE__*/ getSize("inline", "width", "offsetWidth");
var getHeight = /*@__PURE__*/ getSize("block", "height", "offsetHeight");
function notifyTarget({ target, borderBoxSize }) {
	resizeHandlers.get(target)?.forEach((handler) => {
		handler(target, {
			get width() {
				return getWidth(target, borderBoxSize);
			},
			get height() {
				return getHeight(target, borderBoxSize);
			}
		});
	});
}
function notifyAll(entries) {
	entries.forEach(notifyTarget);
}
function createResizeObserver() {
	if (typeof ResizeObserver === "undefined") return;
	observer = new ResizeObserver(notifyAll);
}
function resizeElement(target, handler) {
	if (!observer) createResizeObserver();
	const elements = resolveElements(target);
	elements.forEach((element) => {
		let elementHandlers = resizeHandlers.get(element);
		if (!elementHandlers) {
			elementHandlers = /* @__PURE__ */ new Set();
			resizeHandlers.set(element, elementHandlers);
		}
		elementHandlers.add(handler);
		observer?.observe(element);
	});
	return () => {
		elements.forEach((element) => {
			const elementHandlers = resizeHandlers.get(element);
			elementHandlers?.delete(handler);
			if (!elementHandlers?.size) observer?.unobserve(element);
		});
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/resize/handle-window.mjs
var windowCallbacks = /* @__PURE__ */ new Set();
var windowResizeHandler;
function createWindowResizeHandler() {
	windowResizeHandler = () => {
		const info = {
			get width() {
				return window.innerWidth;
			},
			get height() {
				return window.innerHeight;
			}
		};
		windowCallbacks.forEach((callback) => callback(info));
	};
	window.addEventListener("resize", windowResizeHandler);
}
function resizeWindow(callback) {
	windowCallbacks.add(callback);
	if (!windowResizeHandler) createWindowResizeHandler();
	return () => {
		windowCallbacks.delete(callback);
		if (!windowCallbacks.size && typeof windowResizeHandler === "function") {
			window.removeEventListener("resize", windowResizeHandler);
			windowResizeHandler = void 0;
		}
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/resize/index.mjs
function resize(a, b) {
	return typeof a === "function" ? resizeWindow(a) : resizeElement(a, b);
}
//#endregion
//#region node_modules/motion-dom/dist/es/scroll/observe.mjs
function observeTimeline(update, timeline) {
	let prevProgress;
	const onFrame = () => {
		const { currentTime } = timeline;
		const progress = (currentTime === null ? 0 : currentTime.value) / 100;
		if (prevProgress !== progress) update(progress);
		prevProgress = progress;
	};
	frame.preUpdate(onFrame, true);
	return () => cancelFrame(onFrame);
}
//#endregion
//#region node_modules/motion-dom/dist/es/stats/buffer.mjs
var statsBuffer = {
	value: null,
	addProjectionMetrics: null
};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/is-svg-svg-element.mjs
/**
* Checks if an element is specifically an SVGSVGElement (the root SVG element)
* in a way that works across iframes
*/
function isSVGSVGElement(element) {
	return isSVGElement(element) && element.tagName === "svg";
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/transform.mjs
function transform(...args) {
	const useImmediate = !Array.isArray(args[0]);
	const argOffset = useImmediate ? 0 : -1;
	const inputValue = args[0 + argOffset];
	const inputRange = args[1 + argOffset];
	const outputRange = args[2 + argOffset];
	const options = args[3 + argOffset];
	const interpolator = interpolate(inputRange, outputRange, options);
	return useImmediate ? interpolator(inputValue) : interpolator;
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/follow-value.mjs
/**
* Attach an animation to a MotionValue that will animate whenever the value changes.
* Similar to attachSpring but supports any transition type (spring, tween, inertia, etc.)
*
* @param value - The MotionValue to animate
* @param source - Initial value or MotionValue to track
* @param options - Animation transition options
* @returns Cleanup function
*
* @public
*/
function attachFollow(value, source, options = {}) {
	const initialValue = value.get();
	let activeAnimation = null;
	let latestValue = initialValue;
	let latestSetter;
	const unit = typeof initialValue === "string" ? initialValue.replace(/[\d.-]/g, "") : void 0;
	const stopAnimation = () => {
		if (activeAnimation) {
			activeAnimation.stop();
			activeAnimation = null;
		}
		value.animation = void 0;
	};
	const startAnimation = () => {
		const currentValue = asNumber$1(value.get());
		const targetValue = asNumber$1(latestValue);
		if (currentValue === targetValue) {
			stopAnimation();
			return;
		}
		const velocity = activeAnimation ? activeAnimation.getGeneratorVelocity() : value.getVelocity();
		stopAnimation();
		activeAnimation = new JSAnimation({
			keyframes: [currentValue, targetValue],
			velocity,
			type: "spring",
			restDelta: .001,
			restSpeed: .01,
			...options,
			onUpdate: latestSetter
		});
	};
	const scheduleAnimation = () => {
		startAnimation();
		value.animation = activeAnimation ?? void 0;
		value["events"].animationStart?.notify();
		activeAnimation?.then(() => {
			value.animation = void 0;
			value["events"].animationComplete?.notify();
		});
	};
	value.attach((v, set) => {
		latestValue = v;
		latestSetter = (latest) => set(parseValue(latest, unit));
		frame.postRender(scheduleAnimation);
	}, stopAnimation);
	if (isMotionValue(source)) {
		let skipNextAnimation = options.skipInitialAnimation === true;
		const removeSourceOnChange = source.on("change", (v) => {
			if (skipNextAnimation) {
				skipNextAnimation = false;
				value.jump(parseValue(v, unit), false);
			} else value.set(parseValue(v, unit));
		});
		const removeValueOnDestroy = value.on("destroy", removeSourceOnChange);
		return () => {
			removeSourceOnChange();
			removeValueOnDestroy();
		};
	}
	return stopAnimation;
}
function parseValue(v, unit) {
	return unit ? v + unit : v;
}
function asNumber$1(v) {
	return typeof v === "number" ? v : parseFloat(v);
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/find.mjs
/**
* A list of all ValueTypes
*/
var valueTypes = [
	...dimensionValueTypes,
	color,
	complex
];
/**
* Tests a value against the list of ValueTypes
*/
var findValueType = (v) => valueTypes.find(testValueType(v));
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var createAxisDelta = () => ({
	translate: 0,
	scale: 1,
	origin: 0,
	originPoint: 0
});
var createDelta = () => ({
	x: createAxisDelta(),
	y: createAxisDelta()
});
var createAxis = () => ({
	min: 0,
	max: 0
});
var createBox = () => ({
	x: createAxis(),
	y: createAxis()
});
//#endregion
//#region node_modules/motion-dom/dist/es/render/store.mjs
var visualElementStore = /* @__PURE__ */ new WeakMap();
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs
function isAnimationControls(v) {
	return v !== null && typeof v === "object" && typeof v.start === "function";
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs
/**
* Decides if the supplied variable is variant label
*/
function isVariantLabel(v) {
	return typeof v === "string" || Array.isArray(v);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/variant-props.mjs
var variantPriorityOrder = [
	"animate",
	"whileInView",
	"whileFocus",
	"whileHover",
	"whileTap",
	"whileDrag",
	"exit"
];
var variantProps = ["initial", ...variantPriorityOrder];
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs
function isControllingVariants(props) {
	return isAnimationControls(props.animate) || variantProps.some((name) => isVariantLabel(props[name]));
}
function isVariantNode(props) {
	return Boolean(isControllingVariants(props) || props.variants);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/motion-values.mjs
/**
* Updates motion values from props changes.
* Uses `any` type for element to avoid circular dependencies with VisualElement.
*/
function updateMotionValuesFromProps(element, next, prev) {
	for (const key in next) {
		const nextValue = next[key];
		const prevValue = prev[key];
		if (isMotionValue(nextValue))
 /**
		* If this is a motion value found in props or style, we want to add it
		* to our visual element's motion value map.
		*/
		element.addValue(key, nextValue);
		else if (isMotionValue(prevValue))
 /**
		* If we're swapping from a motion value to a static value,
		* create a new motion value from that
		*/
		element.addValue(key, motionValue(nextValue, { owner: element }));
		else if (prevValue !== nextValue) {
			/**
			* If this is a flat value that has changed, update the motion value
			* or create one if it doesn't exist. We only want to do this if we're
			* not handling the value with our animation state.
			*/
			if (element.hasValue(key)) {
				const existingValue = element.getValue(key);
				if (existingValue.liveStyle === true) existingValue.jump(nextValue);
				else if (!existingValue.hasAnimated) existingValue.set(nextValue);
			} else {
				const latestValue = element.getStaticValue(key);
				element.addValue(key, motionValue(latestValue !== void 0 ? latestValue : nextValue, { owner: element }));
			}
		}
	}
	for (const key in prev) if (next[key] === void 0) element.removeValue(key);
	return next;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs
var prefersReducedMotion = { current: null };
var hasReducedMotionListener = { current: false };
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/reduced-motion/index.mjs
var isBrowser = typeof window !== "undefined";
function initPrefersReducedMotion() {
	hasReducedMotionListener.current = true;
	if (!isBrowser) return;
	if (window.matchMedia) {
		const motionMediaQuery = window.matchMedia("(prefers-reduced-motion)");
		const setReducedMotionPreferences = () => prefersReducedMotion.current = motionMediaQuery.matches;
		motionMediaQuery.addEventListener("change", setReducedMotionPreferences);
		setReducedMotionPreferences();
	} else prefersReducedMotion.current = false;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/VisualElement.mjs
var propEventHandlers = [
	"AnimationStart",
	"AnimationComplete",
	"Update",
	"BeforeLayoutMeasure",
	"LayoutMeasure",
	"LayoutAnimationStart",
	"LayoutAnimationComplete"
];
/**
* Static feature definitions - can be injected by framework layer
*/
var featureDefinitions = {};
/**
* Set feature definitions for all VisualElements.
* This should be called by the framework layer (e.g., framer-motion) during initialization.
*/
function setFeatureDefinitions(definitions) {
	featureDefinitions = definitions;
}
/**
* Get the current feature definitions
*/
function getFeatureDefinitions() {
	return featureDefinitions;
}
/**
* A VisualElement is an imperative abstraction around UI elements such as
* HTMLElement, SVGElement, Three.Object3D etc.
*/
var VisualElement = class {
	/**
	* This method takes React props and returns found MotionValues. For example, HTML
	* MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
	*
	* This isn't an abstract method as it needs calling in the constructor, but it is
	* intended to be one.
	*/
	scrapeMotionValuesFromProps(_props, _prevProps, _visualElement) {
		return {};
	}
	constructor({ parent, props, presenceContext, reducedMotionConfig, skipAnimations, blockInitialAnimation, visualState }, options = {}) {
		/**
		* A reference to the current underlying Instance, e.g. a HTMLElement
		* or Three.Mesh etc.
		*/
		this.current = null;
		/**
		* A set containing references to this VisualElement's children.
		*/
		this.children = /* @__PURE__ */ new Set();
		/**
		* Determine what role this visual element should take in the variant tree.
		*/
		this.isVariantNode = false;
		this.isControllingVariants = false;
		/**
		* Decides whether this VisualElement should animate in reduced motion
		* mode.
		*
		* TODO: This is currently set on every individual VisualElement but feels
		* like it could be set globally.
		*/
		this.shouldReduceMotion = null;
		/**
		* Decides whether animations should be skipped for this VisualElement.
		* Useful for E2E tests and visual regression testing.
		*/
		this.shouldSkipAnimations = false;
		/**
		* A map of all motion values attached to this visual element. Motion
		* values are source of truth for any given animated value. A motion
		* value might be provided externally by the component via props.
		*/
		this.values = /* @__PURE__ */ new Map();
		this.KeyframeResolver = KeyframeResolver;
		/**
		* Cleanup functions for active features (hover/tap/exit etc)
		*/
		this.features = {};
		/**
		* A map of every subscription that binds the provided or generated
		* motion values onChange listeners to this visual element.
		*/
		this.valueSubscriptions = /* @__PURE__ */ new Map();
		/**
		* A reference to the previously-provided motion values as returned
		* from scrapeMotionValuesFromProps. We use the keys in here to determine
		* if any motion values need to be removed after props are updated.
		*/
		this.prevMotionValues = {};
		/**
		* Track whether this element has been mounted before, to detect
		* remounts after Suspense unmount/remount cycles.
		*/
		this.hasBeenMounted = false;
		/**
		* An object containing a SubscriptionManager for each active event.
		*/
		this.events = {};
		/**
		* An object containing an unsubscribe function for each prop event subscription.
		* For example, every "Update" event can have multiple subscribers via
		* VisualElement.on(), but only one of those can be defined via the onUpdate prop.
		*/
		this.propEventSubscriptions = {};
		this.notifyUpdate = () => this.notify("Update", this.latestValues);
		this.render = () => {
			if (!this.current) return;
			this.triggerBuild();
			this.renderInstance(this.current, this.renderState, this.props.style, this.projection);
		};
		this.renderScheduledAt = 0;
		this.scheduleRender = () => {
			const now = time.now();
			if (this.renderScheduledAt < now) {
				this.renderScheduledAt = now;
				frame.render(this.render, false, true);
			}
		};
		const { latestValues, renderState } = visualState;
		this.latestValues = latestValues;
		this.baseTarget = { ...latestValues };
		this.initialValues = props.initial ? { ...latestValues } : {};
		this.renderState = renderState;
		this.parent = parent;
		this.props = props;
		this.presenceContext = presenceContext;
		this.depth = parent ? parent.depth + 1 : 0;
		this.reducedMotionConfig = reducedMotionConfig;
		this.skipAnimationsConfig = skipAnimations;
		this.options = options;
		this.blockInitialAnimation = Boolean(blockInitialAnimation);
		this.isControllingVariants = isControllingVariants(props);
		this.isVariantNode = isVariantNode(props);
		if (this.isVariantNode) this.variantChildren = /* @__PURE__ */ new Set();
		this.manuallyAnimateOnMount = Boolean(parent && parent.current);
		/**
		* Any motion values that are provided to the element when created
		* aren't yet bound to the element, as this would technically be impure.
		* However, we iterate through the motion values and set them to the
		* initial values for this component.
		*
		* TODO: This is impure and we should look at changing this to run on mount.
		* Doing so will break some tests but this isn't necessarily a breaking change,
		* more a reflection of the test.
		*/
		const { willChange, ...initialMotionValues } = this.scrapeMotionValuesFromProps(props, {}, this);
		for (const key in initialMotionValues) {
			const value = initialMotionValues[key];
			if (latestValues[key] !== void 0 && isMotionValue(value)) value.set(latestValues[key]);
		}
	}
	mount(instance) {
		/**
		* If this element has been mounted before (e.g. after a Suspense
		* unmount/remount), reset motion values to their initial state
		* so animations replay correctly from initial → animate.
		*/
		if (this.hasBeenMounted) for (const key in this.initialValues) {
			this.values.get(key)?.jump(this.initialValues[key]);
			this.latestValues[key] = this.initialValues[key];
		}
		this.current = instance;
		visualElementStore.set(instance, this);
		if (this.projection && !this.projection.instance) this.projection.mount(instance);
		if (this.parent && this.isVariantNode && !this.isControllingVariants) this.removeFromVariantTree = this.parent.addVariantChild(this);
		this.values.forEach((value, key) => this.bindToMotionValue(key, value));
		/**
		* Determine reduced motion preference. Only initialize the matchMedia
		* listener if we actually need the dynamic value (i.e., when config
		* is neither "never" nor "always").
		*/
		if (this.reducedMotionConfig === "never") this.shouldReduceMotion = false;
		else if (this.reducedMotionConfig === "always") this.shouldReduceMotion = true;
		else {
			if (!hasReducedMotionListener.current) initPrefersReducedMotion();
			this.shouldReduceMotion = prefersReducedMotion.current;
		}
		/**
		* Set whether animations should be skipped based on the config.
		*/
		this.shouldSkipAnimations = this.skipAnimationsConfig ?? false;
		this.parent?.addChild(this);
		this.update(this.props, this.presenceContext);
		this.hasBeenMounted = true;
	}
	unmount() {
		this.projection && this.projection.unmount();
		cancelFrame(this.notifyUpdate);
		cancelFrame(this.render);
		this.valueSubscriptions.forEach((remove) => remove());
		this.valueSubscriptions.clear();
		this.removeFromVariantTree && this.removeFromVariantTree();
		this.parent?.removeChild(this);
		for (const key in this.events) this.events[key].clear();
		for (const key in this.features) {
			const feature = this.features[key];
			if (feature) {
				feature.unmount();
				feature.isMounted = false;
			}
		}
		this.current = null;
	}
	addChild(child) {
		this.children.add(child);
		this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set());
		this.enteringChildren.add(child);
	}
	removeChild(child) {
		this.children.delete(child);
		this.enteringChildren && this.enteringChildren.delete(child);
	}
	bindToMotionValue(key, value) {
		if (this.valueSubscriptions.has(key)) this.valueSubscriptions.get(key)();
		if (value.accelerate && acceleratedValues.has(key) && this.current instanceof HTMLElement) {
			const { factory, keyframes, times, ease, duration } = value.accelerate;
			const animation = new NativeAnimation({
				element: this.current,
				name: key,
				keyframes,
				times,
				ease,
				duration: /* @__PURE__ */ secondsToMilliseconds(duration)
			});
			const cleanup = factory(animation);
			this.valueSubscriptions.set(key, () => {
				cleanup();
				animation.cancel();
			});
			return;
		}
		const valueIsTransform = transformProps.has(key);
		if (valueIsTransform && this.onBindTransform) this.onBindTransform();
		const removeOnChange = value.on("change", (latestValue) => {
			this.latestValues[key] = latestValue;
			this.props.onUpdate && frame.preRender(this.notifyUpdate);
			if (valueIsTransform && this.projection) this.projection.isTransformDirty = true;
			this.scheduleRender();
		});
		let removeSyncCheck;
		if (typeof window !== "undefined" && window.MotionCheckAppearSync) removeSyncCheck = window.MotionCheckAppearSync(this, key, value);
		this.valueSubscriptions.set(key, () => {
			removeOnChange();
			if (removeSyncCheck) removeSyncCheck();
		});
	}
	sortNodePosition(other) {
		/**
		* If these nodes aren't even of the same type we can't compare their depth.
		*/
		if (!this.current || !this.sortInstanceNodePosition || this.type !== other.type) return 0;
		return this.sortInstanceNodePosition(this.current, other.current);
	}
	updateFeatures() {
		let key = "animation";
		for (key in featureDefinitions) {
			const featureDefinition = featureDefinitions[key];
			if (!featureDefinition) continue;
			const { isEnabled, Feature: FeatureConstructor } = featureDefinition;
			/**
			* If this feature is enabled but not active, make a new instance.
			*/
			if (!this.features[key] && FeatureConstructor && isEnabled(this.props)) this.features[key] = new FeatureConstructor(this);
			/**
			* If we have a feature, mount or update it.
			*/
			if (this.features[key]) {
				const feature = this.features[key];
				if (feature.isMounted) feature.update();
				else {
					feature.mount();
					feature.isMounted = true;
				}
			}
		}
	}
	triggerBuild() {
		this.build(this.renderState, this.latestValues, this.props);
	}
	/**
	* Measure the current viewport box with or without transforms.
	* Only measures axis-aligned boxes, rotate and skew must be manually
	* removed with a re-render to work.
	*/
	measureViewportBox() {
		return this.current ? this.measureInstanceViewportBox(this.current, this.props) : createBox();
	}
	getStaticValue(key) {
		return this.latestValues[key];
	}
	setStaticValue(key, value) {
		this.latestValues[key] = value;
	}
	/**
	* Update the provided props. Ensure any newly-added motion values are
	* added to our map, old ones removed, and listeners updated.
	*/
	update(props, presenceContext) {
		if (props.transformTemplate || this.props.transformTemplate) this.scheduleRender();
		this.prevProps = this.props;
		this.props = props;
		this.prevPresenceContext = this.presenceContext;
		this.presenceContext = presenceContext;
		/**
		* Update prop event handlers ie onAnimationStart, onAnimationComplete
		*/
		for (let i = 0; i < propEventHandlers.length; i++) {
			const key = propEventHandlers[i];
			if (this.propEventSubscriptions[key]) {
				this.propEventSubscriptions[key]();
				delete this.propEventSubscriptions[key];
			}
			const listener = props["on" + key];
			if (listener) this.propEventSubscriptions[key] = this.on(key, listener);
		}
		this.prevMotionValues = updateMotionValuesFromProps(this, this.scrapeMotionValuesFromProps(props, this.prevProps || {}, this), this.prevMotionValues);
		if (this.handleChildMotionValue) this.handleChildMotionValue();
	}
	getProps() {
		return this.props;
	}
	/**
	* Returns the variant definition with a given name.
	*/
	getVariant(name) {
		return this.props.variants ? this.props.variants[name] : void 0;
	}
	/**
	* Returns the defined default transition on this component.
	*/
	getDefaultTransition() {
		return this.props.transition;
	}
	getTransformPagePoint() {
		return this.props.transformPagePoint;
	}
	getClosestVariantNode() {
		return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
	}
	/**
	* Add a child visual element to our set of children.
	*/
	addVariantChild(child) {
		const closestVariantNode = this.getClosestVariantNode();
		if (closestVariantNode) {
			closestVariantNode.variantChildren && closestVariantNode.variantChildren.add(child);
			return () => closestVariantNode.variantChildren.delete(child);
		}
	}
	/**
	* Add a motion value and bind it to this visual element.
	*/
	addValue(key, value) {
		const existingValue = this.values.get(key);
		if (value !== existingValue) {
			if (existingValue) this.removeValue(key);
			this.bindToMotionValue(key, value);
			this.values.set(key, value);
			this.latestValues[key] = value.get();
		}
	}
	/**
	* Remove a motion value and unbind any active subscriptions.
	*/
	removeValue(key) {
		this.values.delete(key);
		const unsubscribe = this.valueSubscriptions.get(key);
		if (unsubscribe) {
			unsubscribe();
			this.valueSubscriptions.delete(key);
		}
		delete this.latestValues[key];
		this.removeValueFromRenderState(key, this.renderState);
	}
	/**
	* Check whether we have a motion value for this key
	*/
	hasValue(key) {
		return this.values.has(key);
	}
	getValue(key, defaultValue) {
		if (this.props.values && this.props.values[key]) return this.props.values[key];
		let value = this.values.get(key);
		if (value === void 0 && defaultValue !== void 0) {
			value = motionValue(defaultValue === null ? void 0 : defaultValue, { owner: this });
			this.addValue(key, value);
		}
		return value;
	}
	/**
	* If we're trying to animate to a previously unencountered value,
	* we need to check for it in our state and as a last resort read it
	* directly from the instance (which might have performance implications).
	*/
	readValue(key, target) {
		let value = this.latestValues[key] !== void 0 || !this.current ? this.latestValues[key] : this.getBaseTargetFromProps(this.props, key) ?? this.readValueFromInstance(this.current, key, this.options);
		if (value !== void 0 && value !== null) {
			if (typeof value === "string" && (isNumericalString(value) || isZeroValueString(value))) value = parseFloat(value);
			else if (!findValueType(value) && complex.test(target)) value = getAnimatableNone(key, target);
			this.setBaseTarget(key, isMotionValue(value) ? value.get() : value);
		}
		return isMotionValue(value) ? value.get() : value;
	}
	/**
	* Set the base target to later animate back to. This is currently
	* only hydrated on creation and when we first read a value.
	*/
	setBaseTarget(key, value) {
		this.baseTarget[key] = value;
	}
	/**
	* Find the base target for a value thats been removed from all animation
	* props.
	*/
	getBaseTarget(key) {
		const { initial } = this.props;
		let valueFromInitial;
		if (typeof initial === "string" || typeof initial === "object") {
			const variant = resolveVariantFromProps(this.props, initial, this.presenceContext?.custom);
			if (variant) valueFromInitial = variant[key];
		}
		/**
		* If this value still exists in the current initial variant, read that.
		*/
		if (initial && valueFromInitial !== void 0) return valueFromInitial;
		/**
		* Alternatively, if this VisualElement config has defined a getBaseTarget
		* so we can read the value from an alternative source, try that.
		*/
		const target = this.getBaseTargetFromProps(this.props, key);
		if (target !== void 0 && !isMotionValue(target)) return target;
		/**
		* If the value was initially defined on initial, but it doesn't any more,
		* return undefined. Otherwise return the value as initially read from the DOM.
		*/
		return this.initialValues[key] !== void 0 && valueFromInitial === void 0 ? void 0 : this.baseTarget[key];
	}
	on(eventName, callback) {
		if (!this.events[eventName]) this.events[eventName] = new SubscriptionManager();
		return this.events[eventName].add(callback);
	}
	notify(eventName, ...args) {
		if (this.events[eventName]) this.events[eventName].notify(...args);
	}
	scheduleRenderMicrotask() {
		microtask.render(this.render);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/render/dom/DOMVisualElement.mjs
var DOMVisualElement = class extends VisualElement {
	constructor() {
		super(...arguments);
		this.KeyframeResolver = DOMKeyframesResolver;
	}
	sortInstanceNodePosition(a, b) {
		/**
		* compareDocumentPosition returns a bitmask, by using the bitwise &
		* we're returning true if 2 in that bitmask is set to true. 2 is set
		* to true if b preceeds a.
		*/
		return a.compareDocumentPosition(b) & 2 ? 1 : -1;
	}
	getBaseTargetFromProps(props, key) {
		const style = props.style;
		return style ? style[key] : void 0;
	}
	removeValueFromRenderState(key, { vars, style }) {
		delete vars[key];
		delete style[key];
	}
	handleChildMotionValue() {
		if (this.childSubscription) {
			this.childSubscription();
			delete this.childSubscription;
		}
		const { children } = this.props;
		if (isMotionValue(children)) this.childSubscription = children.on("change", (latest) => {
			if (this.current) this.current.textContent = `${latest}`;
		});
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/render/Feature.mjs
/**
* Feature base class for extending VisualElement functionality.
* Features are plugins that can be mounted/unmounted to add behavior
* like gestures, animations, or layout tracking.
*/
var Feature = class {
	constructor(node) {
		this.isMounted = false;
		this.node = node;
	}
	update() {}
};
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
/**
* Bounding boxes tend to be defined as top, left, right, bottom. For various operations
* it's easier to consider each axis individually. This function returns a bounding box
* as a map of single-axis min/max values.
*/
function convertBoundingBoxToBox({ top, left, right, bottom }) {
	return {
		x: {
			min: left,
			max: right
		},
		y: {
			min: top,
			max: bottom
		}
	};
}
function convertBoxToBoundingBox({ x, y }) {
	return {
		top: y.min,
		right: x.max,
		bottom: y.max,
		left: x.min
	};
}
/**
* Applies a TransformPoint function to a bounding box. TransformPoint is usually a function
* provided by Framer to allow measured points to be corrected for device scaling. This is used
* when measuring DOM elements and DOM event points.
*/
function transformBoxPoints(point, transformPoint) {
	if (!transformPoint) return point;
	const topLeft = transformPoint({
		x: point.left,
		y: point.top
	});
	const bottomRight = transformPoint({
		x: point.right,
		y: point.bottom
	});
	return {
		top: topLeft.y,
		left: topLeft.x,
		bottom: bottomRight.y,
		right: bottomRight.x
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/utils/has-transform.mjs
function isIdentityScale(scale) {
	return scale === void 0 || scale === 1;
}
function hasScale({ scale, scaleX, scaleY }) {
	return !isIdentityScale(scale) || !isIdentityScale(scaleX) || !isIdentityScale(scaleY);
}
function hasTransform(values) {
	return hasScale(values) || has2DTranslate(values) || values.z || values.rotate || values.rotateX || values.rotateY || values.skewX || values.skewY;
}
function has2DTranslate(values) {
	return is2DTranslate(values.x) || is2DTranslate(values.y);
}
function is2DTranslate(value) {
	return value && value !== "0%";
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/delta-apply.mjs
/**
* Scales a point based on a factor and an originPoint
*/
function scalePoint(point, scale, originPoint) {
	return originPoint + scale * (point - originPoint);
}
/**
* Applies a translate/scale delta to a point
*/
function applyPointDelta(point, translate, scale, originPoint, boxScale) {
	if (boxScale !== void 0) point = scalePoint(point, boxScale, originPoint);
	return scalePoint(point, scale, originPoint) + translate;
}
/**
* Applies a translate/scale delta to an axis
*/
function applyAxisDelta(axis, translate = 0, scale = 1, originPoint, boxScale) {
	axis.min = applyPointDelta(axis.min, translate, scale, originPoint, boxScale);
	axis.max = applyPointDelta(axis.max, translate, scale, originPoint, boxScale);
}
/**
* Applies a translate/scale delta to a box
*/
function applyBoxDelta(box, { x, y }) {
	applyAxisDelta(box.x, x.translate, x.scale, x.originPoint);
	applyAxisDelta(box.y, y.translate, y.scale, y.originPoint);
}
var TREE_SCALE_SNAP_MIN = .999999999999;
var TREE_SCALE_SNAP_MAX = 1.0000000000001;
/**
* Apply a tree of deltas to a box. We do this to calculate the effect of all the transforms
* in a tree upon our box before then calculating how to project it into our desired viewport-relative box
*
* This is the final nested loop within updateLayoutDelta for future refactoring
*/
function applyTreeDeltas(box, treeScale, treePath, isSharedTransition = false) {
	const treeLength = treePath.length;
	if (!treeLength) return;
	treeScale.x = treeScale.y = 1;
	let node;
	let delta;
	for (let i = 0; i < treeLength; i++) {
		node = treePath[i];
		delta = node.projectionDelta;
		/**
		* TODO: Prefer to remove this, but currently we have motion components with
		* display: contents in Framer.
		*/
		const { visualElement } = node.options;
		if (visualElement && visualElement.props.style && visualElement.props.style.display === "contents") continue;
		if (isSharedTransition && node.options.layoutScroll && node.scroll && node !== node.root) {
			translateAxis(box.x, -node.scroll.offset.x);
			translateAxis(box.y, -node.scroll.offset.y);
		}
		if (delta) {
			treeScale.x *= delta.x.scale;
			treeScale.y *= delta.y.scale;
			applyBoxDelta(box, delta);
		}
		if (isSharedTransition && hasTransform(node.latestValues)) transformBox(box, node.latestValues, node.layout?.layoutBox);
	}
	/**
	* Snap tree scale back to 1 if it's within a non-perceivable threshold.
	* This will help reduce useless scales getting rendered.
	*/
	if (treeScale.x < TREE_SCALE_SNAP_MAX && treeScale.x > TREE_SCALE_SNAP_MIN) treeScale.x = 1;
	if (treeScale.y < TREE_SCALE_SNAP_MAX && treeScale.y > TREE_SCALE_SNAP_MIN) treeScale.y = 1;
}
function translateAxis(axis, distance) {
	axis.min += distance;
	axis.max += distance;
}
/**
* Apply a transform to an axis from the latest resolved motion values.
* This function basically acts as a bridge between a flat motion value map
* and applyAxisDelta
*/
function transformAxis(axis, axisTranslate, axisScale, boxScale, axisOrigin = .5) {
	applyAxisDelta(axis, axisTranslate, axisScale, mixNumber$1(axis.min, axis.max, axisOrigin), boxScale);
}
function resolveAxisTranslate(value, axis) {
	if (typeof value === "string") return parseFloat(value) / 100 * (axis.max - axis.min);
	return value;
}
/**
* Apply a transform to a box from the latest resolved motion values.
*/
function transformBox(box, transform, sourceBox) {
	const resolveBox = sourceBox ?? box;
	transformAxis(box.x, resolveAxisTranslate(transform.x, resolveBox.x), transform.scaleX, transform.scale, transform.originX);
	transformAxis(box.y, resolveAxisTranslate(transform.y, resolveBox.y), transform.scaleY, transform.scale, transform.originY);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function measureViewportBox(instance, transformPoint) {
	return convertBoundingBoxToBox(transformBoxPoints(instance.getBoundingClientRect(), transformPoint));
}
function measurePageBox(element, rootProjectionNode, transformPagePoint) {
	const viewportBox = measureViewportBox(element, transformPagePoint);
	const { scroll } = rootProjectionNode;
	if (scroll) {
		translateAxis(viewportBox.x, scroll.offset.x);
		translateAxis(viewportBox.y, scroll.offset.y);
	}
	return viewportBox;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs
var translateAlias = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
};
var numTransforms = transformPropOrder.length;
/**
* Build a CSS transform style from individual x/y/scale etc properties.
*
* This outputs with a default order of transforms/scales/rotations, this can be customised by
* providing a transformTemplate function.
*/
function buildTransform(latestValues, transform, transformTemplate) {
	let transformString = "";
	let transformIsDefault = true;
	/**
	* Loop over all possible transforms in order, adding the ones that
	* are present to the transform string.
	*/
	for (let i = 0; i < numTransforms; i++) {
		const key = transformPropOrder[i];
		const value = latestValues[key];
		if (value === void 0) continue;
		let valueIsDefault = true;
		if (typeof value === "number") valueIsDefault = value === (key.startsWith("scale") ? 1 : 0);
		else {
			const parsed = parseFloat(value);
			valueIsDefault = key.startsWith("scale") ? parsed === 1 : parsed === 0;
		}
		if (!valueIsDefault || transformTemplate) {
			const valueAsType = getValueAsType(value, numberValueTypes[key]);
			if (!valueIsDefault) {
				transformIsDefault = false;
				const transformName = translateAlias[key] || key;
				transformString += `${transformName}(${valueAsType}) `;
			}
			if (transformTemplate) transform[key] = valueAsType;
		}
	}
	const pathRotation = latestValues.pathRotation;
	if (pathRotation) {
		transformIsDefault = false;
		transformString += `rotate(${getValueAsType(pathRotation, numberValueTypes.pathRotation)}) `;
	}
	transformString = transformString.trim();
	if (transformTemplate) transformString = transformTemplate(transform, transformIsDefault ? "" : transformString);
	else if (transformIsDefault) transformString = "none";
	return transformString;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs
function buildHTMLStyles(state, latestValues, transformTemplate) {
	const { style, vars, transformOrigin } = state;
	let hasTransform = false;
	let hasTransformOrigin = false;
	/**
	* Loop over all our latest animated values and decide whether to handle them
	* as a style or CSS variable.
	*
	* Transforms and transform origins are kept separately for further processing.
	*/
	for (const key in latestValues) {
		const value = latestValues[key];
		if (transformProps.has(key)) {
			hasTransform = true;
			continue;
		} else if (isCSSVariableName(key)) {
			vars[key] = value;
			continue;
		} else {
			const valueAsType = getValueAsType(value, numberValueTypes[key]);
			if (key.startsWith("origin")) {
				hasTransformOrigin = true;
				transformOrigin[key] = valueAsType;
			} else style[key] = valueAsType;
		}
	}
	if (!latestValues.transform) {
		if (hasTransform || transformTemplate) style.transform = buildTransform(latestValues, state.transform, transformTemplate);
		else if (style.transform)
 /**
		* If we have previously created a transform but currently don't have any,
		* reset transform style to none.
		*/
		style.transform = "none";
	}
	/**
	* Build a transformOrigin style. Uses the same defaults as the browser for
	* undefined origins.
	*/
	if (hasTransformOrigin) {
		const { originX = "50%", originY = "50%", originZ = 0 } = transformOrigin;
		style.transformOrigin = `${originX} ${originY} ${originZ}`;
	}
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/utils/render.mjs
function renderHTML(element, { style, vars }, styleProp, projection) {
	const elementStyle = element.style;
	let key;
	for (key in style) elementStyle[key] = style[key];
	projection?.applyProjectionStyles(elementStyle, styleProp);
	for (key in vars) elementStyle.setProperty(key, vars[key]);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/styles/scale-border-radius.mjs
function pixelsToPercent(pixels, axis) {
	if (axis.max === axis.min) return 0;
	return pixels / (axis.max - axis.min) * 100;
}
/**
* We always correct borderRadius as a percentage rather than pixels to reduce paints.
* For example, if you are projecting a box that is 100px wide with a 10px borderRadius
* into a box that is 200px wide with a 20px borderRadius, that is actually a 10%
* borderRadius in both states. If we animate between the two in pixels that will trigger
* a paint each time. If we animate between the two in percentage we'll avoid a paint.
*/
var correctBorderRadius = { correct: (latest, node) => {
	if (!node.target) return latest;
	/**
	* If latest is a string, if it's a percentage we can return immediately as it's
	* going to be stretched appropriately. Otherwise, if it's a pixel, convert it to a number.
	*/
	if (typeof latest === "string") {
		if (px.test(latest)) latest = parseFloat(latest);
		else return latest;
	}
	return `${pixelsToPercent(latest, node.target.x)}% ${pixelsToPercent(latest, node.target.y)}%`;
} };
//#endregion
//#region node_modules/motion-dom/dist/es/projection/styles/scale-box-shadow.mjs
var correctBoxShadow = { correct: (latest, { treeScale, projectionDelta }) => {
	const original = latest;
	const shadow = complex.parse(latest);
	if (shadow.length > 5) return original;
	const template = complex.createTransformer(latest);
	const offset = typeof shadow[0] !== "number" ? 1 : 0;
	const xScale = projectionDelta.x.scale * treeScale.x;
	const yScale = projectionDelta.y.scale * treeScale.y;
	shadow[0 + offset] /= xScale;
	shadow[1 + offset] /= yScale;
	/**
	* Ideally we'd correct x and y scales individually, but because blur and
	* spread apply to both we have to take a scale average and apply that instead.
	* We could potentially improve the outcome of this by incorporating the ratio between
	* the two scales.
	*/
	const averageScale = mixNumber$1(xScale, yScale, .5);
	if (typeof shadow[2 + offset] === "number") shadow[2 + offset] /= averageScale;
	if (typeof shadow[3 + offset] === "number") shadow[3 + offset] /= averageScale;
	return template(shadow);
} };
//#endregion
//#region node_modules/motion-dom/dist/es/projection/styles/scale-correction.mjs
var scaleCorrectors = {
	borderRadius: {
		...correctBorderRadius,
		applyTo: [...cornerRadiusProps]
	},
	borderTopLeftRadius: correctBorderRadius,
	borderTopRightRadius: correctBorderRadius,
	borderBottomLeftRadius: correctBorderRadius,
	borderBottomRightRadius: correctBorderRadius,
	boxShadow: correctBoxShadow
};
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs
function isForcedMotionValue(key, { layout, layoutId }) {
	return transformProps.has(key) || key.startsWith("origin") || (layout || layoutId !== void 0) && (!!scaleCorrectors[key] || key === "opacity");
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs
function scrapeMotionValuesFromProps$1(props, prevProps, visualElement) {
	const style = props.style;
	const prevStyle = prevProps?.style;
	const newValues = {};
	if (!style) return newValues;
	for (const key in style) if (isMotionValue(style[key]) || prevStyle && isMotionValue(prevStyle[key]) || isForcedMotionValue(key, props) || visualElement?.getValue(key)?.liveStyle !== void 0) newValues[key] = style[key];
	return newValues;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs
function getComputedStyle$1(element) {
	return window.getComputedStyle(element);
}
var HTMLVisualElement = class extends DOMVisualElement {
	constructor() {
		super(...arguments);
		this.type = "html";
		this.renderInstance = renderHTML;
	}
	mount(instance) {
		/**
		* If a custom component forwards its ref to something other than a
		* HTML/SVG element (a class instance, an imperative handle) there's
		* nothing for Motion to style, measure or attach gestures to. #2777
		*/
		Boolean(instance.style);
		super.mount(instance);
	}
	readValueFromInstance(instance, key) {
		if (transformProps.has(key)) return this.projection?.isProjecting ? defaultTransformValue(key) : readTransformValue(instance, key);
		else {
			const computedStyle = getComputedStyle$1(instance);
			const value = (isCSSVariableName(key) ? computedStyle.getPropertyValue(key) : computedStyle[key]) || 0;
			return typeof value === "string" ? value.trim() : value;
		}
	}
	measureInstanceViewportBox(instance, { transformPagePoint }) {
		return measureViewportBox(instance, transformPagePoint);
	}
	build(renderState, latestValues, props) {
		buildHTMLStyles(renderState, latestValues, props.transformTemplate);
	}
	scrapeMotionValuesFromProps(props, prevProps, visualElement) {
		return scrapeMotionValuesFromProps$1(props, prevProps, visualElement);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/path.mjs
var dashKeys = {
	offset: "stroke-dashoffset",
	array: "stroke-dasharray"
};
var camelKeys = {
	offset: "strokeDashoffset",
	array: "strokeDasharray"
};
/**
* Build SVG path properties. Uses the path's measured length to convert
* our custom pathLength, pathSpacing and pathOffset into stroke-dashoffset
* and stroke-dasharray attributes.
*
* This function is mutative to reduce per-frame GC.
*
* Note: We use unitless values for stroke-dasharray and stroke-dashoffset
* because Safari incorrectly scales px values when the page is zoomed.
*/
function buildSVGPath(attrs, length, spacing = 1, offset = 0, useDashCase = true) {
	attrs.pathLength = 1;
	const keys = useDashCase ? dashKeys : camelKeys;
	attrs[keys.offset] = `${-offset}`;
	attrs[keys.array] = `${length} ${spacing}`;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
/**
* CSS Motion Path properties that should remain as CSS styles on SVG elements.
*/
var cssMotionPathProperties = [
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
];
/**
* Build SVG visual attributes, like cx and style.transform
*/
function buildSVGAttrs(state, { attrX, attrY, attrScale, pathLength, pathSpacing = 1, pathOffset = 0, ...latest }, isSVGTag, transformTemplate, styleProp) {
	buildHTMLStyles(state, latest, transformTemplate);
	/**
	* For svg tags we just want to make sure viewBox is animatable and treat all the styles
	* as normal HTML tags.
	*/
	if (isSVGTag) {
		if (state.style.viewBox) state.attrs.viewBox = state.style.viewBox;
		return;
	}
	state.attrs = state.style;
	state.style = {};
	const { attrs, style } = state;
	/**
	* However, we apply transforms as CSS transforms.
	* So if we detect a transform, transformOrigin we take it from attrs and copy it into style.
	*/
	if (attrs.transform) {
		style.transform = attrs.transform;
		delete attrs.transform;
	}
	if (style.transform || attrs.transformOrigin) {
		style.transformOrigin = attrs.transformOrigin ?? "50% 50%";
		delete attrs.transformOrigin;
	}
	if (style.transform) {
		/**
		* SVG's element transform-origin uses its own median as a reference.
		* Therefore, transformBox becomes a fill-box
		*/
		style.transformBox = styleProp?.transformBox ?? "fill-box";
		delete attrs.transformBox;
	}
	for (const key of cssMotionPathProperties) if (attrs[key] !== void 0) {
		style[key] = attrs[key];
		delete attrs[key];
	}
	if (attrX !== void 0) attrs.x = attrX;
	if (attrY !== void 0) attrs.y = attrY;
	if (attrScale !== void 0) attrs.scale = attrScale;
	if (pathLength !== void 0) buildSVGPath(attrs, pathLength, pathSpacing, pathOffset, false);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/camel-case-attrs.mjs
/**
* A set of attribute names that are always read/written as camel case.
*/
var camelCaseAttributes = /* @__PURE__ */ new Set([
	"baseFrequency",
	"diffuseConstant",
	"kernelMatrix",
	"kernelUnitLength",
	"keySplines",
	"keyTimes",
	"limitingConeAngle",
	"markerHeight",
	"markerWidth",
	"numOctaves",
	"targetX",
	"targetY",
	"surfaceScale",
	"specularConstant",
	"specularExponent",
	"stdDeviation",
	"tableValues",
	"viewBox",
	"gradientTransform",
	"pathLength",
	"startOffset",
	"textLength",
	"lengthAdjust"
]);
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/is-svg-tag.mjs
var isSVGTag = (tag) => typeof tag === "string" && tag.toLowerCase() === "svg";
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/render.mjs
function renderSVG(element, renderState, _styleProp, projection) {
	renderHTML(element, renderState, void 0, projection);
	for (const key in renderState.attrs) element.setAttribute(!camelCaseAttributes.has(key) ? camelToDash(key) : key, renderState.attrs[key]);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs
function scrapeMotionValuesFromProps(props, prevProps, visualElement) {
	const newValues = scrapeMotionValuesFromProps$1(props, prevProps, visualElement);
	for (const key in props) if (isMotionValue(props[key]) || isMotionValue(prevProps[key])) {
		const targetKey = transformPropOrder.indexOf(key) !== -1 ? "attr" + key.charAt(0).toUpperCase() + key.substring(1) : key;
		newValues[targetKey] = props[key];
	}
	return newValues;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs
var SVGVisualElement = class extends DOMVisualElement {
	constructor() {
		super(...arguments);
		this.type = "svg";
		this.isSVGTag = false;
		this.measureInstanceViewportBox = createBox;
	}
	getBaseTargetFromProps(props, key) {
		return props[key];
	}
	readValueFromInstance(instance, key) {
		if (transformProps.has(key)) {
			const defaultType = getDefaultValueType(key);
			return defaultType ? defaultType.default || 0 : 0;
		}
		key = !camelCaseAttributes.has(key) ? camelToDash(key) : key;
		return instance.getAttribute(key);
	}
	scrapeMotionValuesFromProps(props, prevProps, visualElement) {
		return scrapeMotionValuesFromProps(props, prevProps, visualElement);
	}
	build(renderState, latestValues, props) {
		buildSVGAttrs(renderState, latestValues, this.isSVGTag, props.transformTemplate, props.style);
	}
	renderInstance(instance, renderState, styleProp, projection) {
		renderSVG(instance, renderState, styleProp, projection);
	}
	mount(instance) {
		this.isSVGTag = isSVGTag(instance.tagName);
		super.mount(instance);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/get-variant-context.mjs
var numVariantProps = variantProps.length;
/**
* Get variant context from a visual element's parent chain.
* Uses `any` type for visualElement to avoid circular dependencies.
*/
function getVariantContext(visualElement) {
	if (!visualElement) return void 0;
	if (!visualElement.isControllingVariants) {
		const context = visualElement.parent ? getVariantContext(visualElement.parent) || {} : {};
		if (visualElement.props.initial !== void 0) context.initial = visualElement.props.initial;
		return context;
	}
	const context = {};
	for (let i = 0; i < numVariantProps; i++) {
		const name = variantProps[i];
		const prop = visualElement.props[name];
		if (isVariantLabel(prop) || prop === false) context[name] = prop;
	}
	return context;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs
function shallowCompare(next, prev) {
	if (!Array.isArray(prev)) return false;
	const prevLength = prev.length;
	if (prevLength !== next.length) return false;
	for (let i = 0; i < prevLength; i++) if (prev[i] !== next[i]) return false;
	return true;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/animation-state.mjs
var reversePriorityOrder = [...variantPriorityOrder].reverse();
var numAnimationTypes = variantPriorityOrder.length;
function createAnimateFunction(visualElement) {
	return (animations) => {
		return Promise.all(animations.map(({ animation, options }) => animateVisualElement(visualElement, animation, options)));
	};
}
function createAnimationState(visualElement) {
	let animate = createAnimateFunction(visualElement);
	let state = createState();
	let isInitialRender = true;
	/**
	* Track whether the animation state has been reset (e.g. via StrictMode
	* double-invocation or Suspense unmount/remount). On the first
	* animateChanges() call after a reset we need to behave like the initial
	* render for variant-inheritance checks, even though isInitialRender is
	* already false.
	*/
	let wasReset = false;
	/**
	* This function will be used to reduce the animation definitions for
	* each active animation type into an object of resolved values for it.
	*/
	const buildResolvedTypeValues = (type) => (acc, definition) => {
		const resolved = resolveVariant(visualElement, definition, type === "exit" ? visualElement.presenceContext?.custom : void 0);
		if (resolved) {
			const { transition, transitionEnd, ...target } = resolved;
			acc = {
				...acc,
				...target,
				...transitionEnd
			};
		}
		return acc;
	};
	/**
	* This just allows us to inject mocked animation functions
	* @internal
	*/
	function setAnimateFunction(makeAnimator) {
		animate = makeAnimator(visualElement);
	}
	/**
	* When we receive new props, we need to:
	* 1. Create a list of protected keys for each type. This is a directory of
	*    value keys that are currently being "handled" by types of a higher priority
	*    so that whenever an animation is played of a given type, these values are
	*    protected from being animated.
	* 2. Determine if an animation type needs animating.
	* 3. Determine if any values have been removed from a type and figure out
	*    what to animate those to.
	*/
	function animateChanges(changedActiveType) {
		const { props } = visualElement;
		const context = getVariantContext(visualElement.parent) || {};
		/**
		* A list of animations that we'll build into as we iterate through the animation
		* types. This will get executed at the end of the function.
		*/
		const animations = [];
		/**
		* Keep track of which values have been removed. Then, as we hit lower priority
		* animation types, we can check if they contain removed values and animate to that.
		*/
		const removedKeys = /* @__PURE__ */ new Set();
		/**
		* A dictionary of all encountered keys. This is an object to let us build into and
		* copy it without iteration. Each time we hit an animation type we set its protected
		* keys - the keys its not allowed to animate - to the latest version of this object.
		*/
		let encounteredKeys = {};
		/**
		* If a variant has been removed at a given index, and this component is controlling
		* variant animations, we want to ensure lower-priority variants are forced to animate.
		*/
		let removedVariantIndex = Infinity;
		/**
		* Iterate through all animation types in reverse priority order. For each, we want to
		* detect which values it's handling and whether or not they've changed (and therefore
		* need to be animated). If any values have been removed, we want to detect those in
		* lower priority props and flag for animation.
		*/
		for (let i = 0; i < numAnimationTypes; i++) {
			const type = reversePriorityOrder[i];
			const typeState = state[type];
			const prop = props[type] !== void 0 ? props[type] : context[type];
			const propIsVariant = isVariantLabel(prop);
			/**
			* If this type has *just* changed isActive status, set activeDelta
			* to that status. Otherwise set to null.
			*/
			const activeDelta = type === changedActiveType ? typeState.isActive : null;
			if (activeDelta === false) removedVariantIndex = i;
			/**
			* If this prop is an inherited variant, rather than been set directly on the
			* component itself, we want to make sure we allow the parent to trigger animations.
			*
			* TODO: Can probably change this to a !isControllingVariants check
			*/
			let isInherited = prop === context[type] && prop !== props[type] && propIsVariant;
			if (isInherited && (isInitialRender || wasReset) && visualElement.manuallyAnimateOnMount) isInherited = false;
			/**
			* Set all encountered keys so far as the protected keys for this type. This will
			* be any key that has been animated or otherwise handled by active, higher-priortiy types.
			*/
			typeState.protectedKeys = { ...encounteredKeys };
			if (!typeState.isActive && activeDelta === null || !prop && !typeState.prevProp || isAnimationControls(prop) || typeof prop === "boolean") continue;
			/**
			* If exit is already active and wasn't just activated, skip
			* re-processing to prevent interrupting running exit animations.
			* Re-resolving exit with a changed custom value can start new
			* value animations that stop the originals, leaving the exit
			* animation promise unresolved and the component stuck in the DOM.
			*/
			if (type === "exit" && typeState.isActive && activeDelta !== true) {
				if (typeState.prevResolvedValues) encounteredKeys = {
					...encounteredKeys,
					...typeState.prevResolvedValues
				};
				continue;
			}
			/**
			* As we go look through the values defined on this type, if we detect
			* a changed value or a value that was removed in a higher priority, we set
			* this to true and add this prop to the animation list.
			*/
			const variantDidChange = checkVariantsDidChange(typeState.prevProp, prop);
			let shouldAnimateType = variantDidChange || type === changedActiveType && typeState.isActive && !isInherited && propIsVariant || i > removedVariantIndex && propIsVariant;
			let handledRemovedValues = false;
			/**
			* As animations can be set as variant lists, variants or target objects, we
			* coerce everything to an array if it isn't one already
			*/
			const definitionList = Array.isArray(prop) ? prop : [prop];
			/**
			* Build an object of all the resolved values. We'll use this in the subsequent
			* animateChanges calls to determine whether a value has changed.
			*/
			let resolvedValues = definitionList.reduce(buildResolvedTypeValues(type), {});
			if (activeDelta === false) resolvedValues = {};
			/**
			* Now we need to loop through all the keys in the prev prop and this prop,
			* and decide:
			* 1. If the value has changed, and needs animating
			* 2. If it has been removed, and needs adding to the removedKeys set
			* 3. If it has been removed in a higher priority type and needs animating
			* 4. If it hasn't been removed in a higher priority but hasn't changed, and
			*    needs adding to the type's protectedKeys list.
			*/
			const { prevResolvedValues = {} } = typeState;
			const allKeys = {
				...prevResolvedValues,
				...resolvedValues
			};
			const markToAnimate = (key) => {
				shouldAnimateType = true;
				if (removedKeys.has(key)) {
					handledRemovedValues = true;
					removedKeys.delete(key);
				}
				typeState.needsAnimating[key] = true;
				const motionValue = visualElement.getValue(key);
				if (motionValue) motionValue.liveStyle = false;
			};
			for (const key in allKeys) {
				const next = resolvedValues[key];
				const prev = prevResolvedValues[key];
				if (encounteredKeys.hasOwnProperty(key)) continue;
				/**
				* If the value has changed, we probably want to animate it.
				*/
				let valueHasChanged = false;
				if (isKeyframesTarget(next) && isKeyframesTarget(prev)) valueHasChanged = !shallowCompare(next, prev) || variantDidChange;
				else valueHasChanged = next !== prev;
				if (valueHasChanged) {
					if (next !== void 0 && next !== null) markToAnimate(key);
					else removedKeys.add(key);
				} else if (next !== void 0 && removedKeys.has(key))
 /**
				* If next hasn't changed and it isn't undefined, we want to check if it's
				* been removed by a higher priority
				*/
				markToAnimate(key);
				else
 /**
				* If it hasn't changed, we add it to the list of protected values
				* to ensure it doesn't get animated.
				*/
				typeState.protectedKeys[key] = true;
			}
			/**
			* Update the typeState so next time animateChanges is called we can compare the
			* latest prop and resolvedValues to these.
			*/
			typeState.prevProp = prop;
			typeState.prevResolvedValues = resolvedValues;
			if (typeState.isActive) encounteredKeys = {
				...encounteredKeys,
				...resolvedValues
			};
			if ((isInitialRender || wasReset) && visualElement.blockInitialAnimation) shouldAnimateType = false;
			/**
			* If this is an inherited prop we want to skip this animation
			* unless the inherited variants haven't changed on this render.
			*/
			const willAnimateViaParent = isInherited && variantDidChange;
			if (shouldAnimateType && (!willAnimateViaParent || handledRemovedValues)) animations.push(...definitionList.map((animation) => {
				const options = { type };
				/**
				* If we're performing the initial animation, but we're not
				* rendering at the same time as the variant-controlling parent,
				* we want to use the parent's transition to calculate the stagger.
				*/
				if (typeof animation === "string" && (isInitialRender || wasReset) && !willAnimateViaParent && visualElement.manuallyAnimateOnMount && visualElement.parent) {
					const { parent } = visualElement;
					const parentVariant = resolveVariant(parent, animation);
					if (parent.enteringChildren && parentVariant) {
						const { delayChildren } = parentVariant.transition || {};
						options.delay = calcChildStagger(parent.enteringChildren, visualElement, delayChildren);
					}
				}
				return {
					animation,
					options
				};
			}));
		}
		/**
		* If there are some removed value that haven't been dealt with,
		* we need to create a new animation that falls back either to the value
		* defined in the style prop, or the last read value.
		*/
		if (removedKeys.size) {
			const fallbackAnimation = {};
			/**
			* If the initial prop contains a transition we can use that, otherwise
			* allow the animation function to use the visual element's default.
			*/
			if (typeof props.initial !== "boolean") {
				const initialTransition = resolveVariant(visualElement, Array.isArray(props.initial) ? props.initial[0] : props.initial);
				if (initialTransition && initialTransition.transition) fallbackAnimation.transition = initialTransition.transition;
			}
			removedKeys.forEach((key) => {
				const fallbackTarget = visualElement.getBaseTarget(key);
				const motionValue = visualElement.getValue(key);
				if (motionValue) motionValue.liveStyle = true;
				fallbackAnimation[key] = fallbackTarget ?? null;
			});
			animations.push({ animation: fallbackAnimation });
		}
		let shouldAnimate = Boolean(animations.length);
		if (isInitialRender && (props.initial === false || props.initial === props.animate) && !visualElement.manuallyAnimateOnMount) shouldAnimate = false;
		isInitialRender = false;
		wasReset = false;
		return shouldAnimate ? animate(animations) : Promise.resolve();
	}
	/**
	* Change whether a certain animation type is active.
	*/
	function setActive(type, isActive) {
		if (state[type].isActive === isActive) return Promise.resolve();
		visualElement.variantChildren?.forEach((child) => child.animationState?.setActive(type, isActive));
		state[type].isActive = isActive;
		const animations = animateChanges(type);
		for (const key in state) state[key].protectedKeys = {};
		return animations;
	}
	return {
		animateChanges,
		setActive,
		setAnimateFunction,
		getState: () => state,
		reset: () => {
			state = createState();
			wasReset = true;
		}
	};
}
function checkVariantsDidChange(prev, next) {
	if (typeof next === "string") return next !== prev;
	else if (Array.isArray(next)) return !shallowCompare(next, prev);
	return false;
}
function createTypeState(isActive = false) {
	return {
		isActive,
		protectedKeys: {},
		needsAnimating: {},
		prevResolvedValues: {}
	};
}
function createState() {
	return {
		animate: createTypeState(true),
		whileInView: createTypeState(),
		whileHover: createTypeState(),
		whileTap: createTypeState(),
		whileDrag: createTypeState(),
		whileFocus: createTypeState(),
		exit: createTypeState()
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/copy.mjs
/**
* Reset an axis to the provided origin box.
*
* This is a mutative operation.
*/
function copyAxisInto(axis, originAxis) {
	axis.min = originAxis.min;
	axis.max = originAxis.max;
}
/**
* Reset a box to the provided origin box.
*
* This is a mutative operation.
*/
function copyBoxInto(box, originBox) {
	copyAxisInto(box.x, originBox.x);
	copyAxisInto(box.y, originBox.y);
}
/**
* Reset a delta to the provided origin box.
*
* This is a mutative operation.
*/
function copyAxisDeltaInto(delta, originDelta) {
	delta.translate = originDelta.translate;
	delta.scale = originDelta.scale;
	delta.originPoint = originDelta.originPoint;
	delta.origin = originDelta.origin;
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/delta-calc.mjs
var SCALE_MIN = .9999;
var SCALE_MAX = 1.0001;
var TRANSLATE_MIN = -.01;
var TRANSLATE_MAX = .01;
function calcLength(axis) {
	return axis.max - axis.min;
}
function isNear(value, target, maxDistance) {
	return Math.abs(value - target) <= maxDistance;
}
function calcAxisDelta(delta, source, target, origin = .5) {
	delta.origin = origin;
	delta.originPoint = mixNumber$1(source.min, source.max, delta.origin);
	delta.scale = calcLength(target) / calcLength(source);
	delta.translate = mixNumber$1(target.min, target.max, delta.origin) - delta.originPoint;
	if (delta.scale >= SCALE_MIN && delta.scale <= SCALE_MAX || isNaN(delta.scale)) delta.scale = 1;
	if (delta.translate >= TRANSLATE_MIN && delta.translate <= TRANSLATE_MAX || isNaN(delta.translate)) delta.translate = 0;
}
function calcBoxDelta(delta, source, target, origin) {
	calcAxisDelta(delta.x, source.x, target.x, origin ? origin.originX : void 0);
	calcAxisDelta(delta.y, source.y, target.y, origin ? origin.originY : void 0);
}
function calcRelativeAxis(target, relative, parent, anchor = 0) {
	target.min = (anchor ? mixNumber$1(parent.min, parent.max, anchor) : parent.min) + relative.min;
	target.max = target.min + calcLength(relative);
}
function calcRelativeBox(target, relative, parent, anchor) {
	calcRelativeAxis(target.x, relative.x, parent.x, anchor?.x);
	calcRelativeAxis(target.y, relative.y, parent.y, anchor?.y);
}
function calcRelativeAxisPosition(target, layout, parent, anchor = 0) {
	const anchorPoint = anchor ? mixNumber$1(parent.min, parent.max, anchor) : parent.min;
	target.min = layout.min - anchorPoint;
	target.max = target.min + calcLength(layout);
}
function calcRelativePosition(target, layout, parent, anchor) {
	calcRelativeAxisPosition(target.x, layout.x, parent.x, anchor?.x);
	calcRelativeAxisPosition(target.y, layout.y, parent.y, anchor?.y);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/delta-remove.mjs
/**
* Remove a delta from a point. This is essentially the steps of applyPointDelta in reverse
*/
function removePointDelta(point, translate, scale, originPoint, boxScale) {
	point -= translate;
	point = scalePoint(point, 1 / scale, originPoint);
	if (boxScale !== void 0) point = scalePoint(point, 1 / boxScale, originPoint);
	return point;
}
/**
* Remove a delta from an axis. This is essentially the steps of applyAxisDelta in reverse
*/
function removeAxisDelta(axis, translate = 0, scale = 1, origin = .5, boxScale, originAxis = axis, sourceAxis = axis) {
	if (percent.test(translate)) {
		translate = parseFloat(translate);
		translate = mixNumber$1(sourceAxis.min, sourceAxis.max, translate / 100) - sourceAxis.min;
	}
	if (typeof translate !== "number") return;
	let originPoint = mixNumber$1(originAxis.min, originAxis.max, origin);
	if (axis === originAxis) originPoint -= translate;
	axis.min = removePointDelta(axis.min, translate, scale, originPoint, boxScale);
	axis.max = removePointDelta(axis.max, translate, scale, originPoint, boxScale);
}
/**
* Remove a transforms from an axis. This is essentially the steps of applyAxisTransforms in reverse
* and acts as a bridge between motion values and removeAxisDelta
*/
function removeAxisTransforms(axis, transforms, [key, scaleKey, originKey], origin, sourceAxis) {
	removeAxisDelta(axis, transforms[key], transforms[scaleKey], transforms[originKey], transforms.scale, origin, sourceAxis);
}
/**
* The names of the motion values we want to apply as translation, scale and origin.
*/
var xKeys = [
	"x",
	"scaleX",
	"originX"
];
var yKeys = [
	"y",
	"scaleY",
	"originY"
];
/**
* Remove a transforms from an box. This is essentially the steps of applyAxisBox in reverse
* and acts as a bridge between motion values and removeAxisDelta
*/
function removeBoxTransforms(box, transforms, originBox, sourceBox) {
	removeAxisTransforms(box.x, transforms, xKeys, originBox ? originBox.x : void 0, sourceBox ? sourceBox.x : void 0);
	removeAxisTransforms(box.y, transforms, yKeys, originBox ? originBox.y : void 0, sourceBox ? sourceBox.y : void 0);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/utils.mjs
function isAxisDeltaZero(delta) {
	return delta.translate === 0 && delta.scale === 1;
}
function isDeltaZero(delta) {
	return isAxisDeltaZero(delta.x) && isAxisDeltaZero(delta.y);
}
function axisEquals(a, b) {
	return a.min === b.min && a.max === b.max;
}
function boxEquals(a, b) {
	return axisEquals(a.x, b.x) && axisEquals(a.y, b.y);
}
function axisEqualsRounded(a, b) {
	return Math.round(a.min) === Math.round(b.min) && Math.round(a.max) === Math.round(b.max);
}
function boxEqualsRounded(a, b) {
	return axisEqualsRounded(a.x, b.x) && axisEqualsRounded(a.y, b.y);
}
function aspectRatio(box) {
	return calcLength(box.x) / calcLength(box.y);
}
function axisDeltaEquals(a, b) {
	return a.translate === b.translate && a.scale === b.scale && a.originPoint === b.originPoint;
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/utils/each-axis.mjs
function eachAxis(callback) {
	return [callback("x"), callback("y")];
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/styles/transform.mjs
function buildProjectionTransform(delta, treeScale, latestTransform) {
	let transform = "";
	/**
	* The translations we use to calculate are always relative to the viewport coordinate space.
	* But when we apply scales, we also scale the coordinate space of an element and its children.
	* For instance if we have a treeScale (the culmination of all parent scales) of 0.5 and we need
	* to move an element 100 pixels, we actually need to move it 200 in within that scaled space.
	*/
	const xTranslate = delta.x.translate / treeScale.x;
	const yTranslate = delta.y.translate / treeScale.y;
	const zTranslate = latestTransform?.z || 0;
	if (xTranslate || yTranslate || zTranslate) transform = `translate3d(${xTranslate}px, ${yTranslate}px, ${zTranslate}px) `;
	/**
	* Apply scale correction for the tree transform.
	* This will apply scale to the screen-orientated axes.
	*/
	if (treeScale.x !== 1 || treeScale.y !== 1) transform += `scale(${1 / treeScale.x}, ${1 / treeScale.y}) `;
	if (latestTransform) {
		const { transformPerspective, rotate, pathRotation, rotateX, rotateY, skewX, skewY } = latestTransform;
		if (transformPerspective) transform = `perspective(${transformPerspective}px) ${transform}`;
		if (rotate) transform += `rotate(${rotate}deg) `;
		if (pathRotation) transform += `rotate(${pathRotation}deg) `;
		if (rotateX) transform += `rotateX(${rotateX}deg) `;
		if (rotateY) transform += `rotateY(${rotateY}deg) `;
		if (skewX) transform += `skewX(${skewX}deg) `;
		if (skewY) transform += `skewY(${skewY}deg) `;
	}
	/**
	* Apply scale to match the size of the element to the size we want it.
	* This will apply scale to the element-orientated axes.
	*/
	const elementScaleX = delta.x.scale * treeScale.x;
	const elementScaleY = delta.y.scale * treeScale.y;
	if (elementScaleX !== 1 || elementScaleY !== 1) transform += `scale(${elementScaleX}, ${elementScaleY})`;
	return transform || "none";
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/animation/mix-values.mjs
var numBorders = cornerRadiusProps.length;
var asNumber = (value) => typeof value === "string" ? parseFloat(value) : value;
var isPx = (value) => typeof value === "number" || px.test(value);
function mixValues(target, follow, lead, progress, shouldCrossfadeOpacity, isOnlyMember) {
	if (shouldCrossfadeOpacity) {
		target.opacity = mixNumber$1(0, lead.opacity ?? 1, easeCrossfadeIn(progress));
		target.opacityExit = mixNumber$1(follow.opacity ?? 1, 0, easeCrossfadeOut(progress));
	} else if (isOnlyMember) target.opacity = mixNumber$1(follow.opacity ?? 1, lead.opacity ?? 1, progress);
	/**
	* Mix border radius
	*/
	for (let i = 0; i < numBorders; i++) {
		const borderLabel = cornerRadiusProps[i];
		let followRadius = getRadius(follow, borderLabel);
		let leadRadius = getRadius(lead, borderLabel);
		if (followRadius === void 0 && leadRadius === void 0) continue;
		followRadius || (followRadius = 0);
		leadRadius || (leadRadius = 0);
		if (followRadius === 0 || leadRadius === 0 || isPx(followRadius) === isPx(leadRadius)) {
			target[borderLabel] = Math.max(mixNumber$1(asNumber(followRadius), asNumber(leadRadius), progress), 0);
			if (percent.test(leadRadius) || percent.test(followRadius)) target[borderLabel] += "%";
		} else target[borderLabel] = leadRadius;
	}
	/**
	* Mix rotation
	*/
	if (follow.rotate || lead.rotate) target.rotate = mixNumber$1(follow.rotate || 0, lead.rotate || 0, progress);
}
function getRadius(values, radiusName) {
	return values[radiusName] !== void 0 ? values[radiusName] : values.borderRadius;
}
var easeCrossfadeIn = /*@__PURE__*/ compress(0, .5, circOut);
var easeCrossfadeOut = /*@__PURE__*/ compress(.5, .95, noop);
function compress(min, max, easing) {
	return (p) => {
		if (p < min) return 0;
		if (p > max) return 1;
		return easing(/* @__PURE__ */ progress(min, max, p));
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function animateSingleValue(value, keyframes, options) {
	const motionValue$1 = isMotionValue(value) ? value : motionValue(value);
	motionValue$1.start(animateMotionValue("", motionValue$1, keyframes, options));
	return motionValue$1.animation;
}
//#endregion
//#region node_modules/motion-dom/dist/es/events/add-dom-event.mjs
function addDomEvent(target, eventName, handler, options = { passive: true }) {
	target.addEventListener(eventName, handler, options);
	return () => target.removeEventListener(eventName, handler, options);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/utils/compare-by-depth.mjs
var compareByDepth = (a, b) => a.depth - b.depth;
//#endregion
//#region node_modules/motion-dom/dist/es/projection/utils/flat-tree.mjs
var FlatTree = class {
	constructor() {
		this.children = [];
		this.isDirty = false;
	}
	add(child) {
		addUniqueItem(this.children, child);
		this.isDirty = true;
	}
	remove(child) {
		removeItem(this.children, child);
		this.isDirty = true;
	}
	forEach(callback) {
		this.isDirty && this.children.sort(compareByDepth);
		this.isDirty = false;
		this.children.forEach(callback);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/delay.mjs
/**
* Timeout defined in ms
*/
function delay(callback, timeout) {
	const start = time.now();
	const checkElapsed = ({ timestamp }) => {
		const elapsed = timestamp - start;
		if (elapsed >= timeout) {
			cancelFrame(checkElapsed);
			callback(elapsed - timeout);
		}
	};
	frame.setup(checkElapsed, true);
	return () => cancelFrame(checkElapsed);
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/utils/resolve-motion-value.mjs
/**
* If the provided value is a MotionValue, this returns the actual value, otherwise just the value itself
*/
function resolveMotionValue(value) {
	return isMotionValue(value) ? value.get() : value;
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/shared/stack.mjs
var NodeStack = class {
	constructor() {
		this.members = [];
	}
	add(node) {
		addUniqueItem(this.members, node);
		for (let i = this.members.length - 1; i >= 0; i--) {
			const member = this.members[i];
			if (member === node || member === this.lead || member === this.prevLead) continue;
			const inst = member.instance;
			if ((!inst || inst.isConnected === false) && !member.snapshot) {
				removeItem(this.members, member);
				member.unmount();
			}
		}
		node.scheduleRender();
	}
	remove(node) {
		removeItem(this.members, node);
		if (node === this.prevLead) this.prevLead = void 0;
		if (node === this.lead) {
			const prevLead = this.members[this.members.length - 1];
			if (prevLead) this.promote(prevLead);
		}
	}
	relegate(node) {
		for (let i = this.members.indexOf(node) - 1; i >= 0; i--) {
			const member = this.members[i];
			if (member.isPresent !== false && member.instance?.isConnected !== false) {
				this.promote(member);
				return true;
			}
		}
		return false;
	}
	promote(node, preserveFollowOpacity) {
		const prevLead = this.lead;
		if (node === prevLead) return;
		this.prevLead = prevLead;
		this.lead = node;
		node.show();
		if (prevLead) {
			prevLead.updateSnapshot();
			node.scheduleRender();
			const { layoutDependency: prevDep } = prevLead.options;
			const { layoutDependency: nextDep } = node.options;
			if (prevDep === void 0 || prevDep !== nextDep) {
				node.resumeFrom = prevLead;
				if (preserveFollowOpacity) prevLead.preserveOpacity = true;
				if (prevLead.snapshot) {
					node.snapshot = prevLead.snapshot;
					node.snapshot.latestValues = prevLead.animationValues || prevLead.latestValues;
				}
				if (node.root?.isUpdating) node.isLayoutDirty = true;
			}
			if (node.options.crossfade === false) prevLead.hide();
		}
	}
	exitAnimationComplete() {
		this.members.forEach((member) => {
			member.options.onExitComplete?.();
			member.resumingFrom?.options.onExitComplete?.();
		});
	}
	scheduleRender() {
		this.members.forEach((member) => member.instance && member.scheduleRender(false));
	}
	removeLeadSnapshot() {
		if (this.lead?.snapshot) this.lead.snapshot = void 0;
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/projection/node/state.mjs
/**
* This should only ever be modified on the client otherwise it'll
* persist through server requests. If we need instanced states we
* could lazy-init via root.
*/
var globalProjectionState = {
	/**
	* Global flag as to whether the tree has animated since the last time
	* we resized the window
	*/
	hasAnimatedSinceResize: true,
	/**
	* We set this to true once, on the first update. Any nodes added to the tree beyond that
	* update will be given a `data-projection-id` attribute.
	*/
	hasEverUpdated: false
};
//#endregion
//#region node_modules/motion-dom/dist/es/projection/node/create-projection-node.mjs
var metrics = {
	nodes: 0,
	calculatedTargetDeltas: 0,
	calculatedProjections: 0
};
var transformAxes = [
	"",
	"X",
	"Y",
	"Z"
];
/**
* We use 1000 as the animation target as 0-1000 maps better to pixels than 0-1
* which has a noticeable difference in spring animations
*/
var animationTarget = 1e3;
var id$1 = 0;
function resetDistortingTransform(key, visualElement, values, sharedAnimationValues) {
	const { latestValues } = visualElement;
	if (latestValues[key]) {
		values[key] = latestValues[key];
		visualElement.setStaticValue(key, 0);
		if (sharedAnimationValues) sharedAnimationValues[key] = 0;
	}
}
function cancelTreeOptimisedTransformAnimations(projectionNode) {
	projectionNode.hasCheckedOptimisedAppear = true;
	if (projectionNode.root === projectionNode) return;
	const { visualElement } = projectionNode.options;
	if (!visualElement) return;
	const appearId = getOptimisedAppearId(visualElement);
	if (window.MotionHasOptimisedAnimation(appearId, "transform")) {
		const { layout, layoutId } = projectionNode.options;
		window.MotionCancelOptimisedAnimation(appearId, "transform", frame, !(layout || layoutId));
	}
	const { parent } = projectionNode;
	if (parent && !parent.hasCheckedOptimisedAppear) cancelTreeOptimisedTransformAnimations(parent);
}
function createProjectionNode$1({ attachResizeListener, defaultParent, measureScroll, checkIsScrollRoot, resetTransform }) {
	return class ProjectionNode {
		constructor(latestValues = {}, parent = defaultParent?.()) {
			/**
			* A unique ID generated for every projection node.
			*/
			this.id = id$1++;
			/**
			* An id that represents a unique session instigated by startUpdate.
			*/
			this.animationId = 0;
			this.animationCommitId = 0;
			/**
			* A Set containing all this component's children. This is used to iterate
			* through the children.
			*
			* TODO: This could be faster to iterate as a flat array stored on the root node.
			*/
			this.children = /* @__PURE__ */ new Set();
			/**
			* Options for the node. We use this to configure what kind of layout animations
			* we should perform (if any).
			*/
			this.options = {};
			/**
			* We use this to detect when its safe to shut down part of a projection tree.
			* We have to keep projecting children for scale correction and relative projection
			* until all their parents stop performing layout animations.
			*/
			this.isTreeAnimating = false;
			this.isAnimationBlocked = false;
			/**
			* Flag to true if we think this layout has been changed. We can't always know this,
			* currently we set it to true every time a component renders, or if it has a layoutDependency
			* if that has changed between renders. Additionally, components can be grouped by LayoutGroup
			* and if one node is dirtied, they all are.
			*/
			this.isLayoutDirty = false;
			/**
			* Flag to true if we think the projection calculations for this node needs
			* recalculating as a result of an updated transform or layout animation.
			*/
			this.isProjectionDirty = false;
			/**
			* Flag to true if the layout *or* transform has changed. This then gets propagated
			* throughout the projection tree, forcing any element below to recalculate on the next frame.
			*/
			this.isSharedProjectionDirty = false;
			/**
			* Flag transform dirty. This gets propagated throughout the whole tree but is only
			* respected by shared nodes.
			*/
			this.isTransformDirty = false;
			/**
			* Block layout updates for instant layout transitions throughout the tree.
			*/
			this.updateManuallyBlocked = false;
			this.updateBlockedByResize = false;
			/**
			* Set to true between the start of the first `willUpdate` call and the end of the `didUpdate`
			* call.
			*/
			this.isUpdating = false;
			/**
			* If this is an SVG element we currently disable projection transforms
			*/
			this.isSVG = false;
			/**
			* Flag to true (during promotion) if a node doing an instant layout transition needs to reset
			* its projection styles.
			*/
			this.needsReset = false;
			/**
			* Flags whether this node should have its transform reset prior to measuring.
			*/
			this.shouldResetTransform = false;
			/**
			* Store whether this node has been checked for optimised appear animations. As
			* effects fire bottom-up, and we want to look up the tree for appear animations,
			* this makes sure we only check each path once, stopping at nodes that
			* have already been checked.
			*/
			this.hasCheckedOptimisedAppear = false;
			/**
			* An object representing the calculated contextual/accumulated/tree scale.
			* This will be used to scale calculcated projection transforms, as these are
			* calculated in screen-space but need to be scaled for elements to layoutly
			* make it to their calculated destinations.
			*
			* TODO: Lazy-init
			*/
			this.treeScale = {
				x: 1,
				y: 1
			};
			/**
			*
			*/
			this.eventHandlers = /* @__PURE__ */ new Map();
			this.hasTreeAnimated = false;
			this.layoutVersion = 0;
			this.updateScheduled = false;
			this.scheduleUpdate = () => this.update();
			this.projectionUpdateScheduled = false;
			this.checkUpdateFailed = () => {
				if (this.isUpdating) {
					this.isUpdating = false;
					this.clearAllSnapshots();
				}
			};
			/**
			* This is a multi-step process as shared nodes might be of different depths. Nodes
			* are sorted by depth order, so we need to resolve the entire tree before moving to
			* the next step.
			*/
			this.updateProjection = () => {
				this.projectionUpdateScheduled = false;
				/**
				* Reset debug counts. Manually resetting rather than creating a new
				* object each frame.
				*/
				if (statsBuffer.value) metrics.nodes = metrics.calculatedTargetDeltas = metrics.calculatedProjections = 0;
				this.nodes.forEach(propagateDirtyNodes);
				this.nodes.forEach(resolveTargetDelta);
				this.nodes.forEach(calcProjection);
				this.nodes.forEach(cleanDirtyNodes);
				if (statsBuffer.addProjectionMetrics) statsBuffer.addProjectionMetrics(metrics);
			};
			/**
			* Frame calculations
			*/
			this.resolvedRelativeTargetAt = 0;
			this.linkedParentVersion = 0;
			this.hasProjected = false;
			this.isVisible = true;
			this.animationProgress = 0;
			/**
			* Shared layout
			*/
			this.sharedNodes = /* @__PURE__ */ new Map();
			this.latestValues = latestValues;
			this.root = parent ? parent.root || parent : this;
			this.path = parent ? [...parent.path, parent] : [];
			this.parent = parent;
			this.depth = parent ? parent.depth + 1 : 0;
			for (let i = 0; i < this.path.length; i++) this.path[i].shouldResetTransform = true;
			if (this.root === this) this.nodes = new FlatTree();
		}
		addEventListener(name, handler) {
			if (!this.eventHandlers.has(name)) this.eventHandlers.set(name, new SubscriptionManager());
			return this.eventHandlers.get(name).add(handler);
		}
		notifyListeners(name, ...args) {
			const subscriptionManager = this.eventHandlers.get(name);
			subscriptionManager && subscriptionManager.notify(...args);
		}
		hasListeners(name) {
			return this.eventHandlers.has(name);
		}
		/**
		* Lifecycles
		*/
		mount(instance) {
			if (this.instance) return;
			this.isSVG = isSVGElement(instance) && !isSVGSVGElement(instance);
			this.instance = instance;
			const { layoutId, layout, visualElement } = this.options;
			if (visualElement && !visualElement.current) visualElement.mount(instance);
			this.root.nodes.add(this);
			this.parent && this.parent.children.add(this);
			if (this.root.hasTreeAnimated && (layout || layoutId)) this.isLayoutDirty = true;
			if (attachResizeListener) {
				let cancelDelay;
				let innerWidth = 0;
				const resizeUnblockUpdate = () => this.root.updateBlockedByResize = false;
				frame.read(() => {
					innerWidth = window.innerWidth;
				});
				attachResizeListener(instance, () => {
					const newInnerWidth = window.innerWidth;
					if (newInnerWidth === innerWidth) return;
					innerWidth = newInnerWidth;
					this.root.updateBlockedByResize = true;
					cancelDelay && cancelDelay();
					cancelDelay = delay(resizeUnblockUpdate, 250);
					if (globalProjectionState.hasAnimatedSinceResize) {
						globalProjectionState.hasAnimatedSinceResize = false;
						this.nodes.forEach(finishAnimation);
					}
				});
			}
			if (layoutId) this.root.registerSharedNode(layoutId, this);
			if (this.options.animate !== false && visualElement && (layoutId || layout)) this.addEventListener("didUpdate", ({ delta, hasLayoutChanged, hasRelativeLayoutChanged, layout: newLayout }) => {
				if (this.isTreeAnimationBlocked()) {
					this.target = void 0;
					this.relativeTarget = void 0;
					return;
				}
				const layoutTransition = this.options.transition || visualElement.getDefaultTransition() || defaultLayoutTransition;
				const { onLayoutAnimationStart, onLayoutAnimationComplete } = visualElement.getProps();
				/**
				* The target layout of the element might stay the same,
				* but its position relative to its parent has changed.
				*/
				const hasTargetChanged = !this.targetLayout || !boxEqualsRounded(this.targetLayout, newLayout);
				/**
				* If the layout hasn't seemed to have changed, it might be that the
				* element is visually in the same place in the document but its position
				* relative to its parent has indeed changed. So here we check for that.
				*/
				const hasOnlyRelativeTargetChanged = !hasLayoutChanged && hasRelativeLayoutChanged;
				if (this.options.layoutRoot || this.resumeFrom || hasOnlyRelativeTargetChanged || hasLayoutChanged && (hasTargetChanged || !this.currentAnimation)) {
					if (this.resumeFrom) {
						this.resumingFrom = this.resumeFrom;
						this.resumingFrom.resumingFrom = void 0;
					}
					const animationOptions = {
						...getValueTransition(layoutTransition, "layout"),
						onPlay: onLayoutAnimationStart,
						onComplete: onLayoutAnimationComplete
					};
					if (visualElement.shouldReduceMotion || this.options.layoutRoot) {
						animationOptions.delay = 0;
						animationOptions.type = false;
					}
					this.startAnimation(animationOptions);
					/**
					* Set animation origin after starting animation to avoid layout jump
					* caused by stopping previous layout animation
					*/
					this.setAnimationOrigin(delta, hasOnlyRelativeTargetChanged, animationOptions.path);
				} else {
					/**
					* If the layout hasn't changed and we have an animation that hasn't started yet,
					* finish it immediately. Otherwise it will be animating from a location
					* that was probably never committed to screen and look like a jumpy box.
					*/
					if (!hasLayoutChanged) finishAnimation(this);
					if (this.isLead() && this.options.onExitComplete) this.options.onExitComplete();
				}
				this.targetLayout = newLayout;
			});
		}
		unmount() {
			this.options.layoutId && this.willUpdate();
			this.root.nodes.remove(this);
			const stack = this.getStack();
			stack && stack.remove(this);
			this.parent && this.parent.children.delete(this);
			this.instance = void 0;
			this.eventHandlers.clear();
			cancelFrame(this.updateProjection);
		}
		blockUpdate() {
			this.updateManuallyBlocked = true;
		}
		unblockUpdate() {
			this.updateManuallyBlocked = false;
		}
		isUpdateBlocked() {
			return this.updateManuallyBlocked || this.updateBlockedByResize;
		}
		isTreeAnimationBlocked() {
			return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || false;
		}
		startUpdate() {
			if (this.isUpdateBlocked()) return;
			this.isUpdating = true;
			this.nodes && this.nodes.forEach(resetSkewAndRotation);
			this.animationId++;
		}
		getTransformTemplate() {
			const { visualElement } = this.options;
			return visualElement && visualElement.getProps().transformTemplate;
		}
		willUpdate(shouldNotifyListeners = true) {
			this.root.hasTreeAnimated = true;
			if (this.root.isUpdateBlocked()) {
				this.options.onExitComplete && this.options.onExitComplete();
				return;
			}
			/**
			* If we're running optimised appear animations then these must be
			* cancelled before measuring the DOM. This is so we can measure
			* the true layout of the element rather than the WAAPI animation
			* which will be unaffected by the resetSkewAndRotate step.
			*
			* Note: This is a DOM write. Worst case scenario is this is sandwiched
			* between other snapshot reads which will cause unnecessary style recalculations.
			* This has to happen here though, as we don't yet know which nodes will need
			* snapshots in startUpdate(), but we only want to cancel optimised animations
			* if a layout animation measurement is actually going to be affected by them.
			*/
			if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear) cancelTreeOptimisedTransformAnimations(this);
			!this.root.isUpdating && this.root.startUpdate();
			if (this.isLayoutDirty) return;
			this.isLayoutDirty = true;
			for (let i = 0; i < this.path.length; i++) {
				const node = this.path[i];
				node.shouldResetTransform = true;
				/**
				* Percentage translates resolve against layoutBox dimensions,
				* so ancestors with them must be re-measured after transform reset.
				*/
				if (typeof node.latestValues.x === "string" || typeof node.latestValues.y === "string") node.isLayoutDirty = true;
				node.updateScroll("snapshot");
				if (node.options.layoutRoot) node.willUpdate(false);
			}
			const { layoutId, layout } = this.options;
			if (layoutId === void 0 && !layout) return;
			const transformTemplate = this.getTransformTemplate();
			this.prevTransformTemplateValue = transformTemplate ? transformTemplate(this.latestValues, "") : void 0;
			this.updateSnapshot();
			shouldNotifyListeners && this.notifyListeners("willUpdate");
		}
		update() {
			this.updateScheduled = false;
			if (this.isUpdateBlocked()) {
				const wasBlockedByResize = this.updateBlockedByResize;
				this.unblockUpdate();
				this.updateBlockedByResize = false;
				this.clearAllSnapshots();
				/**
				* When blocked by resize, still measure layouts so
				* callbacks like onLayoutMeasure fire (e.g. Reorder).
				* Skip notifyLayoutUpdate to prevent animations.
				*/
				if (wasBlockedByResize) this.nodes.forEach(forceLayoutMeasure);
				this.nodes.forEach(clearMeasurements);
				return;
			}
			/**
			* If this is a repeat of didUpdate then ignore the animation.
			*/
			if (this.animationId <= this.animationCommitId) {
				this.nodes.forEach(clearIsLayoutDirty);
				return;
			}
			this.animationCommitId = this.animationId;
			if (!this.isUpdating) this.nodes.forEach(clearIsLayoutDirty);
			else {
				this.isUpdating = false;
				/**
				* Ensure animation-blocked nodes (e.g. during drag)
				* get measured even when memoized (willUpdate skipped).
				*/
				this.nodes.forEach(ensureDraggedNodesSnapshotted);
				/**
				* Write
				*/
				this.nodes.forEach(resetTransformStyle);
				/**
				* Read ==================
				*/
				this.nodes.forEach(updateLayout);
				/**
				* Write
				*/
				this.nodes.forEach(notifyLayoutUpdate);
			}
			this.clearAllSnapshots();
			/**
			* Manually flush any pending updates. Ideally
			* we could leave this to the following requestAnimationFrame but this seems
			* to leave a flash of incorrectly styled content.
			*/
			const now = time.now();
			frameData.delta = clamp(0, 1e3 / 60, now - frameData.timestamp);
			frameData.timestamp = now;
			frameData.isProcessing = true;
			frameSteps.update.process(frameData);
			frameSteps.preRender.process(frameData);
			frameSteps.render.process(frameData);
			frameData.isProcessing = false;
		}
		didUpdate() {
			if (!this.updateScheduled) {
				this.updateScheduled = true;
				microtask.read(this.scheduleUpdate);
			}
		}
		clearAllSnapshots() {
			this.nodes.forEach(clearSnapshot);
			this.sharedNodes.forEach(removeLeadSnapshots);
		}
		scheduleUpdateProjection() {
			if (!this.projectionUpdateScheduled) {
				this.projectionUpdateScheduled = true;
				frame.preRender(this.updateProjection, false, true);
			}
		}
		scheduleCheckAfterUnmount() {
			/**
			* If the unmounting node is in a layoutGroup and did trigger a willUpdate,
			* we manually call didUpdate to give a chance to the siblings to animate.
			* Otherwise, cleanup all snapshots to prevents future nodes from reusing them.
			*/
			frame.postRender(() => {
				if (this.isLayoutDirty) this.root.didUpdate();
				else this.root.checkUpdateFailed();
			});
		}
		/**
		* Update measurements
		*/
		updateSnapshot() {
			if (this.snapshot || !this.instance) return;
			this.snapshot = this.measure();
			if (this.snapshot && !calcLength(this.snapshot.measuredBox.x) && !calcLength(this.snapshot.measuredBox.y)) this.snapshot = void 0;
		}
		updateLayout() {
			if (!this.instance) return;
			this.updateScroll();
			if (!(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty) return;
			/**
			* When a node is mounted, it simply resumes from the prevLead's
			* snapshot instead of taking a new one, but the ancestors scroll
			* might have updated while the prevLead is unmounted. We need to
			* update the scroll again to make sure the layout we measure is
			* up to date.
			*/
			if (this.resumeFrom && !this.resumeFrom.instance) for (let i = 0; i < this.path.length; i++) this.path[i].updateScroll();
			const prevLayout = this.layout;
			this.layout = this.measure(false);
			this.layoutVersion++;
			if (!this.layoutCorrected) this.layoutCorrected = createBox();
			this.isLayoutDirty = false;
			this.projectionDelta = void 0;
			this.notifyListeners("measure", this.layout.layoutBox);
			const { visualElement } = this.options;
			visualElement && visualElement.notify("LayoutMeasure", this.layout.layoutBox, prevLayout ? prevLayout.layoutBox : void 0);
		}
		updateScroll(phase = "measure") {
			let needsMeasurement = Boolean(this.options.layoutScroll && this.instance);
			if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === phase) needsMeasurement = false;
			if (needsMeasurement && this.instance) {
				const isRoot = checkIsScrollRoot(this.instance);
				this.scroll = {
					animationId: this.root.animationId,
					phase,
					isRoot,
					offset: measureScroll(this.instance),
					wasRoot: this.scroll ? this.scroll.isRoot : isRoot
				};
			}
		}
		resetTransform() {
			if (!resetTransform) return;
			const isResetRequested = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
			const hasProjection = this.projectionDelta && !isDeltaZero(this.projectionDelta);
			const transformTemplate = this.getTransformTemplate();
			const transformTemplateValue = transformTemplate ? transformTemplate(this.latestValues, "") : void 0;
			const transformTemplateHasChanged = transformTemplateValue !== this.prevTransformTemplateValue;
			if (isResetRequested && this.instance && (hasProjection || hasTransform(this.latestValues) || transformTemplateHasChanged)) {
				resetTransform(this.instance, transformTemplateValue);
				this.shouldResetTransform = false;
				this.scheduleRender();
			}
		}
		measure(removeTransform = true) {
			const pageBox = this.measurePageBox();
			let layoutBox = this.removeElementScroll(pageBox);
			/**
			* Measurements taken during the pre-render stage
			* still have transforms applied so we remove them
			* via calculation.
			*/
			if (removeTransform) layoutBox = this.removeTransform(layoutBox);
			roundBox(layoutBox);
			return {
				animationId: this.root.animationId,
				measuredBox: pageBox,
				layoutBox,
				latestValues: {},
				source: this.id
			};
		}
		measurePageBox() {
			const { visualElement } = this.options;
			if (!visualElement) return createBox();
			const box = visualElement.measureViewportBox();
			if (!(this.scroll?.wasRoot || this.path.some(checkNodeWasScrollRoot))) {
				const { scroll } = this.root;
				if (scroll) {
					translateAxis(box.x, scroll.offset.x);
					translateAxis(box.y, scroll.offset.y);
				}
			}
			return box;
		}
		removeElementScroll(box) {
			const boxWithoutScroll = createBox();
			copyBoxInto(boxWithoutScroll, box);
			if (this.scroll?.wasRoot) return boxWithoutScroll;
			/**
			* Performance TODO: Keep a cumulative scroll offset down the tree
			* rather than loop back up the path.
			*/
			for (let i = 0; i < this.path.length; i++) {
				const node = this.path[i];
				const { scroll, options } = node;
				if (node !== this.root && scroll && options.layoutScroll) {
					/**
					* If this is a new scroll root, we want to remove all previous scrolls
					* from the viewport box.
					*/
					if (scroll.wasRoot) copyBoxInto(boxWithoutScroll, box);
					translateAxis(boxWithoutScroll.x, scroll.offset.x);
					translateAxis(boxWithoutScroll.y, scroll.offset.y);
				}
			}
			return boxWithoutScroll;
		}
		applyTransform(box, transformOnly = false, output) {
			const withTransforms = output || createBox();
			copyBoxInto(withTransforms, box);
			for (let i = 0; i < this.path.length; i++) {
				const node = this.path[i];
				if (!transformOnly && node.options.layoutScroll && node.scroll && node !== node.root) {
					translateAxis(withTransforms.x, -node.scroll.offset.x);
					translateAxis(withTransforms.y, -node.scroll.offset.y);
				}
				if (!hasTransform(node.latestValues)) continue;
				transformBox(withTransforms, node.latestValues, node.layout?.layoutBox);
			}
			if (hasTransform(this.latestValues)) transformBox(withTransforms, this.latestValues, this.layout?.layoutBox);
			return withTransforms;
		}
		removeTransform(box) {
			const boxWithoutTransform = createBox();
			copyBoxInto(boxWithoutTransform, box);
			for (let i = 0; i < this.path.length; i++) {
				const node = this.path[i];
				if (!hasTransform(node.latestValues)) continue;
				let sourceBox;
				if (node.instance) {
					hasScale(node.latestValues) && node.updateSnapshot();
					sourceBox = createBox();
					copyBoxInto(sourceBox, node.measurePageBox());
				}
				removeBoxTransforms(boxWithoutTransform, node.latestValues, node.snapshot?.layoutBox, sourceBox);
			}
			if (hasTransform(this.latestValues)) removeBoxTransforms(boxWithoutTransform, this.latestValues);
			return boxWithoutTransform;
		}
		setTargetDelta(delta) {
			this.targetDelta = delta;
			this.root.scheduleUpdateProjection();
			this.isProjectionDirty = true;
		}
		setOptions(options) {
			this.options = {
				...this.options,
				...options,
				crossfade: options.crossfade !== void 0 ? options.crossfade : true
			};
		}
		clearMeasurements() {
			this.scroll = void 0;
			this.layout = void 0;
			this.snapshot = void 0;
			this.prevTransformTemplateValue = void 0;
			this.targetDelta = void 0;
			this.target = void 0;
			this.isLayoutDirty = false;
		}
		forceRelativeParentToResolveTarget() {
			if (!this.relativeParent) return;
			/**
			* If the parent target isn't up-to-date, force it to update.
			* This is an unfortunate de-optimisation as it means any updating relative
			* projection will cause all the relative parents to recalculate back
			* up the tree.
			*/
			if (this.relativeParent.resolvedRelativeTargetAt !== frameData.timestamp) this.relativeParent.resolveTargetDelta(true);
		}
		resolveTargetDelta(forceRecalculation = false) {
			/**
			* Once the dirty status of nodes has been spread through the tree, we also
			* need to check if we have a shared node of a different depth that has itself
			* been dirtied.
			*/
			const lead = this.getLead();
			this.isProjectionDirty || (this.isProjectionDirty = lead.isProjectionDirty);
			this.isTransformDirty || (this.isTransformDirty = lead.isTransformDirty);
			this.isSharedProjectionDirty || (this.isSharedProjectionDirty = lead.isSharedProjectionDirty);
			const isShared = Boolean(this.resumingFrom) || this !== lead;
			if (!(forceRecalculation || isShared && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
			const { layout, layoutId } = this.options;
			/**
			* If we have no layout, we can't perform projection, so early return
			*/
			if (!this.layout || !(layout || layoutId)) return;
			this.resolvedRelativeTargetAt = frameData.timestamp;
			const relativeParent = this.getClosestProjectingParent();
			if (relativeParent && this.linkedParentVersion !== relativeParent.layoutVersion && !relativeParent.options.layoutRoot) this.removeRelativeTarget();
			/**
			* If we don't have a targetDelta but do have a layout, we can attempt to resolve
			* a relativeParent. This will allow a component to perform scale correction
			* even if no animation has started.
			*/
			if (!this.targetDelta && !this.relativeTarget) {
				if (this.options.layoutAnchor !== false && relativeParent && relativeParent.layout) this.createRelativeTarget(relativeParent, this.layout.layoutBox, relativeParent.layout.layoutBox);
				else this.removeRelativeTarget();
			}
			/**
			* If we have no relative target or no target delta our target isn't valid
			* for this frame.
			*/
			if (!this.relativeTarget && !this.targetDelta) return;
			/**
			* Lazy-init target data structure
			*/
			if (!this.target) {
				this.target = createBox();
				this.targetWithTransforms = createBox();
			}
			/**
			* If we've got a relative box for this component, resolve it into a target relative to the parent.
			*/
			if (this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) {
				this.forceRelativeParentToResolveTarget();
				calcRelativeBox(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0);
			} else if (this.targetDelta) {
				if (Boolean(this.resumingFrom)) this.applyTransform(this.layout.layoutBox, false, this.target);
				else copyBoxInto(this.target, this.layout.layoutBox);
				applyBoxDelta(this.target, this.targetDelta);
			} else
 /**
			* If no target, use own layout as target
			*/
			copyBoxInto(this.target, this.layout.layoutBox);
			/**
			* If we've been told to attempt to resolve a relative target, do so.
			*/
			if (this.attemptToResolveRelativeTarget) {
				this.attemptToResolveRelativeTarget = false;
				if (this.options.layoutAnchor !== false && relativeParent && Boolean(relativeParent.resumingFrom) === Boolean(this.resumingFrom) && !relativeParent.options.layoutScroll && relativeParent.target && this.animationProgress !== 1) this.createRelativeTarget(relativeParent, this.target, relativeParent.target);
				else this.relativeParent = this.relativeTarget = void 0;
			}
			/**
			* Increase debug counter for resolved target deltas
			*/
			if (statsBuffer.value) metrics.calculatedTargetDeltas++;
		}
		getClosestProjectingParent() {
			if (!this.parent || hasScale(this.parent.latestValues) || has2DTranslate(this.parent.latestValues)) return;
			if (this.parent.isProjecting()) return this.parent;
			else return this.parent.getClosestProjectingParent();
		}
		isProjecting() {
			return Boolean((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
		}
		createRelativeTarget(relativeParent, layout, parentLayout) {
			this.relativeParent = relativeParent;
			this.linkedParentVersion = relativeParent.layoutVersion;
			this.forceRelativeParentToResolveTarget();
			this.relativeTarget = createBox();
			this.relativeTargetOrigin = createBox();
			calcRelativePosition(this.relativeTargetOrigin, layout, parentLayout, this.options.layoutAnchor || void 0);
			copyBoxInto(this.relativeTarget, this.relativeTargetOrigin);
		}
		removeRelativeTarget() {
			this.relativeParent = this.relativeTarget = void 0;
		}
		calcProjection() {
			const lead = this.getLead();
			const isShared = Boolean(this.resumingFrom) || this !== lead;
			let canSkip = true;
			/**
			* If this is a normal layout animation and neither this node nor its nearest projecting
			* is dirty then we can't skip.
			*/
			if (this.isProjectionDirty || this.parent?.isProjectionDirty) canSkip = false;
			/**
			* If this is a shared layout animation and this node's shared projection is dirty then
			* we can't skip.
			*/
			if (isShared && (this.isSharedProjectionDirty || this.isTransformDirty)) canSkip = false;
			/**
			* If we have resolved the target this frame we must recalculate the
			* projection to ensure it visually represents the internal calculations.
			*/
			if (this.resolvedRelativeTargetAt === frameData.timestamp) canSkip = false;
			if (canSkip) return;
			const { layout, layoutId } = this.options;
			/**
			* If this section of the tree isn't animating we can
			* delete our target sources for the following frame.
			*/
			this.isTreeAnimating = Boolean(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation);
			if (!this.isTreeAnimating) this.targetDelta = this.relativeTarget = void 0;
			if (!this.layout || !(layout || layoutId)) return;
			/**
			* Reset the corrected box with the latest values from box, as we're then going
			* to perform mutative operations on it.
			*/
			copyBoxInto(this.layoutCorrected, this.layout.layoutBox);
			/**
			* Record previous tree scales before updating.
			*/
			const prevTreeScaleX = this.treeScale.x;
			const prevTreeScaleY = this.treeScale.y;
			/**
			* Apply all the parent deltas to this box to produce the corrected box. This
			* is the layout box, as it will appear on screen as a result of the transforms of its parents.
			*/
			applyTreeDeltas(this.layoutCorrected, this.treeScale, this.path, isShared);
			/**
			* If this layer needs to perform scale correction but doesn't have a target,
			* use the layout as the target.
			*/
			if (lead.layout && !lead.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1)) {
				lead.target = lead.layout.layoutBox;
				lead.targetWithTransforms = createBox();
			}
			const { target } = lead;
			if (!target) {
				/**
				* If we don't have a target to project into, but we were previously
				* projecting, we want to remove the stored transform and schedule
				* a render to ensure the elements reflect the removed transform.
				*/
				if (this.prevProjectionDelta) {
					this.createProjectionDeltas();
					this.scheduleRender();
				}
				return;
			}
			if (!this.projectionDelta || !this.prevProjectionDelta) this.createProjectionDeltas();
			else {
				copyAxisDeltaInto(this.prevProjectionDelta.x, this.projectionDelta.x);
				copyAxisDeltaInto(this.prevProjectionDelta.y, this.projectionDelta.y);
			}
			/**
			* Update the delta between the corrected box and the target box before user-set transforms were applied.
			* This will allow us to calculate the corrected borderRadius and boxShadow to compensate
			* for our layout reprojection, but still allow them to be scaled correctly by the user.
			* It might be that to simplify this we may want to accept that user-set scale is also corrected
			* and we wouldn't have to keep and calc both deltas, OR we could support a user setting
			* to allow people to choose whether these styles are corrected based on just the
			* layout reprojection or the final bounding box.
			*/
			calcBoxDelta(this.projectionDelta, this.layoutCorrected, target, this.latestValues);
			if (this.treeScale.x !== prevTreeScaleX || this.treeScale.y !== prevTreeScaleY || !axisDeltaEquals(this.projectionDelta.x, this.prevProjectionDelta.x) || !axisDeltaEquals(this.projectionDelta.y, this.prevProjectionDelta.y)) {
				this.hasProjected = true;
				this.scheduleRender();
				this.notifyListeners("projectionUpdate", target);
			}
			/**
			* Increase debug counter for recalculated projections
			*/
			if (statsBuffer.value) metrics.calculatedProjections++;
		}
		hide() {
			this.isVisible = false;
		}
		show() {
			this.isVisible = true;
		}
		scheduleRender(notifyAll = true) {
			this.options.visualElement?.scheduleRender();
			if (notifyAll) {
				const stack = this.getStack();
				stack && stack.scheduleRender();
			}
			if (this.resumingFrom && !this.resumingFrom.instance) this.resumingFrom = void 0;
		}
		createProjectionDeltas() {
			this.prevProjectionDelta = createDelta();
			this.projectionDelta = createDelta();
			this.projectionDeltaWithTransform = createDelta();
		}
		setAnimationOrigin(delta, hasOnlyRelativeTargetChanged = false, pathFn) {
			const snapshot = this.snapshot;
			const snapshotLatestValues = snapshot ? snapshot.latestValues : {};
			const mixedValues = { ...this.latestValues };
			const targetDelta = createDelta();
			if (!this.relativeParent || !this.relativeParent.options.layoutRoot) this.relativeTarget = this.relativeTargetOrigin = void 0;
			this.attemptToResolveRelativeTarget = !hasOnlyRelativeTargetChanged;
			const relativeLayout = createBox();
			const isSharedLayoutAnimation = (snapshot ? snapshot.source : void 0) !== (this.layout ? this.layout.source : void 0);
			const stack = this.getStack();
			const isOnlyMember = !stack || stack.members.length <= 1;
			const shouldCrossfadeOpacity = Boolean(isSharedLayoutAnimation && !isOnlyMember && this.options.crossfade === true && !this.path.some(hasOpacityCrossfade));
			this.animationProgress = 0;
			let prevRelativeTarget;
			const interpolate = pathFn?.interpolateProjection(delta);
			this.mixTargetDelta = (latest) => {
				const progress = latest / 1e3;
				const point = interpolate?.(progress);
				if (point) {
					targetDelta.x.translate = point.x;
					targetDelta.x.scale = mixNumber$1(delta.x.scale, 1, progress);
					targetDelta.x.origin = delta.x.origin;
					targetDelta.x.originPoint = delta.x.originPoint;
					targetDelta.y.translate = point.y;
					targetDelta.y.scale = mixNumber$1(delta.y.scale, 1, progress);
					targetDelta.y.origin = delta.y.origin;
					targetDelta.y.originPoint = delta.y.originPoint;
				} else {
					mixAxisDeltaLinear(targetDelta.x, delta.x, progress);
					mixAxisDeltaLinear(targetDelta.y, delta.y, progress);
				}
				this.setTargetDelta(targetDelta);
				if (this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
					calcRelativePosition(relativeLayout, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0);
					mixBox(this.relativeTarget, this.relativeTargetOrigin, relativeLayout, progress);
					/**
					* If this is an unchanged relative target we can consider the
					* projection not dirty.
					*/
					if (prevRelativeTarget && boxEquals(this.relativeTarget, prevRelativeTarget)) this.isProjectionDirty = false;
					if (!prevRelativeTarget) prevRelativeTarget = createBox();
					copyBoxInto(prevRelativeTarget, this.relativeTarget);
				}
				if (isSharedLayoutAnimation) {
					this.animationValues = mixedValues;
					mixValues(mixedValues, snapshotLatestValues, this.latestValues, progress, shouldCrossfadeOpacity, isOnlyMember);
				}
				if (point && point.rotate !== void 0) {
					if (!this.animationValues) this.animationValues = mixedValues;
					this.animationValues.pathRotation = point.rotate;
				}
				this.root.scheduleUpdateProjection();
				this.scheduleRender();
				this.animationProgress = progress;
			};
			this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
		}
		startAnimation(options) {
			this.notifyListeners("animationStart");
			this.currentAnimation?.stop();
			this.resumingFrom?.currentAnimation?.stop();
			if (this.pendingAnimation) {
				cancelFrame(this.pendingAnimation);
				this.pendingAnimation = void 0;
			}
			/**
			* Start the animation in the next frame to have a frame with progress 0,
			* where the target is the same as when the animation started, so we can
			* calculate the relative positions correctly for instant transitions.
			*/
			this.pendingAnimation = frame.update(() => {
				globalProjectionState.hasAnimatedSinceResize = true;
				this.motionValue || (this.motionValue = motionValue(0));
				this.motionValue.jump(0, false);
				this.currentAnimation = animateSingleValue(this.motionValue, [0, 1e3], {
					...options,
					velocity: 0,
					isSync: true,
					onUpdate: (latest) => {
						this.mixTargetDelta(latest);
						options.onUpdate && options.onUpdate(latest);
					},
					onComplete: () => {
						options.onComplete && options.onComplete();
						this.completeAnimation();
					}
				});
				if (this.resumingFrom) this.resumingFrom.currentAnimation = this.currentAnimation;
				this.pendingAnimation = void 0;
			});
		}
		completeAnimation() {
			if (this.resumingFrom) {
				this.resumingFrom.currentAnimation = void 0;
				this.resumingFrom.preserveOpacity = void 0;
			}
			const stack = this.getStack();
			stack && stack.exitAnimationComplete();
			this.resumingFrom = this.currentAnimation = this.animationValues = void 0;
			this.notifyListeners("animationComplete");
		}
		finishAnimation() {
			if (this.currentAnimation) {
				this.mixTargetDelta && this.mixTargetDelta(animationTarget);
				this.currentAnimation.stop();
			}
			this.completeAnimation();
		}
		applyTransformsToTarget() {
			const lead = this.getLead();
			let { targetWithTransforms, target, layout, latestValues } = lead;
			if (!targetWithTransforms || !target || !layout) return;
			/**
			* If we're only animating position, and this element isn't the lead element,
			* then instead of projecting into the lead box we instead want to calculate
			* a new target that aligns the two boxes but maintains the layout shape.
			*/
			if (this !== lead && this.layout && layout && shouldAnimatePositionOnly(this.options.animationType, this.layout.layoutBox, layout.layoutBox)) {
				target = this.target || createBox();
				const xLength = calcLength(this.layout.layoutBox.x);
				target.x.min = lead.target.x.min;
				target.x.max = target.x.min + xLength;
				const yLength = calcLength(this.layout.layoutBox.y);
				target.y.min = lead.target.y.min;
				target.y.max = target.y.min + yLength;
			}
			copyBoxInto(targetWithTransforms, target);
			/**
			* Apply the latest user-set transforms to the targetBox to produce the targetBoxFinal.
			* This is the final box that we will then project into by calculating a transform delta and
			* applying it to the corrected box.
			*/
			transformBox(targetWithTransforms, latestValues);
			/**
			* Update the delta between the corrected box and the final target box, after
			* user-set transforms are applied to it. This will be used by the renderer to
			* create a transform style that will reproject the element from its layout layout
			* into the desired bounding box.
			*/
			calcBoxDelta(this.projectionDeltaWithTransform, this.layoutCorrected, targetWithTransforms, latestValues);
		}
		registerSharedNode(layoutId, node) {
			if (!this.sharedNodes.has(layoutId)) this.sharedNodes.set(layoutId, new NodeStack());
			this.sharedNodes.get(layoutId).add(node);
			const config = node.options.initialPromotionConfig;
			node.promote({
				transition: config ? config.transition : void 0,
				preserveFollowOpacity: config && config.shouldPreserveFollowOpacity ? config.shouldPreserveFollowOpacity(node) : void 0
			});
		}
		isLead() {
			const stack = this.getStack();
			return stack ? stack.lead === this : true;
		}
		getLead() {
			const { layoutId } = this.options;
			return layoutId ? this.getStack()?.lead || this : this;
		}
		getPrevLead() {
			const { layoutId } = this.options;
			return layoutId ? this.getStack()?.prevLead : void 0;
		}
		getStack() {
			const { layoutId } = this.options;
			if (layoutId) return this.root.sharedNodes.get(layoutId);
		}
		promote({ needsReset, transition, preserveFollowOpacity } = {}) {
			const stack = this.getStack();
			if (stack) stack.promote(this, preserveFollowOpacity);
			if (needsReset) {
				this.projectionDelta = void 0;
				this.needsReset = true;
			}
			if (transition) this.setOptions({ transition });
		}
		relegate() {
			const stack = this.getStack();
			if (stack) return stack.relegate(this);
			else return false;
		}
		resetSkewAndRotation() {
			const { visualElement } = this.options;
			if (!visualElement) return;
			let hasDistortingTransform = false;
			/**
			* An unrolled check for rotation values. Most elements don't have any rotation and
			* skipping the nested loop and new object creation is 50% faster.
			*/
			const { latestValues } = visualElement;
			if (latestValues.z || latestValues.rotate || latestValues.rotateX || latestValues.rotateY || latestValues.rotateZ || latestValues.skewX || latestValues.skewY) hasDistortingTransform = true;
			if (!hasDistortingTransform) return;
			const resetValues = {};
			if (latestValues.z) resetDistortingTransform("z", visualElement, resetValues, this.animationValues);
			for (let i = 0; i < transformAxes.length; i++) {
				resetDistortingTransform(`rotate${transformAxes[i]}`, visualElement, resetValues, this.animationValues);
				resetDistortingTransform(`skew${transformAxes[i]}`, visualElement, resetValues, this.animationValues);
			}
			visualElement.render();
			for (const key in resetValues) {
				visualElement.setStaticValue(key, resetValues[key]);
				if (this.animationValues) this.animationValues[key] = resetValues[key];
			}
			visualElement.scheduleRender();
		}
		applyProjectionStyles(targetStyle, styleProp) {
			if (!this.instance || this.isSVG) return;
			if (!this.isVisible) {
				targetStyle.visibility = "hidden";
				return;
			}
			const transformTemplate = this.getTransformTemplate();
			if (this.needsReset) {
				this.needsReset = false;
				targetStyle.visibility = "";
				targetStyle.opacity = "";
				targetStyle.pointerEvents = resolveMotionValue(styleProp?.pointerEvents) || "";
				targetStyle.transform = transformTemplate ? transformTemplate(this.latestValues, "") : "none";
				return;
			}
			const lead = this.getLead();
			if (!this.projectionDelta || !this.layout || !lead.target) {
				if (this.options.layoutId) {
					targetStyle.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1;
					targetStyle.pointerEvents = resolveMotionValue(styleProp?.pointerEvents) || "";
				}
				if (this.hasProjected && !hasTransform(this.latestValues)) {
					targetStyle.transform = transformTemplate ? transformTemplate({}, "") : "none";
					this.hasProjected = false;
				}
				return;
			}
			targetStyle.visibility = "";
			const valuesToRender = lead.animationValues || lead.latestValues;
			this.applyTransformsToTarget();
			let transform = buildProjectionTransform(this.projectionDeltaWithTransform, this.treeScale, valuesToRender);
			if (transformTemplate) transform = transformTemplate(valuesToRender, transform);
			targetStyle.transform = transform;
			const { x, y } = this.projectionDelta;
			targetStyle.transformOrigin = `${x.origin * 100}% ${y.origin * 100}% 0`;
			if (lead.animationValues)
 /**
			* If the lead component is animating, assign this either the entering/leaving
			* opacity
			*/
			targetStyle.opacity = lead === this ? valuesToRender.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : valuesToRender.opacityExit;
			else
 /**
			* Or we're not animating at all, set the lead component to its layout
			* opacity and other components to hidden.
			*/
			targetStyle.opacity = lead === this ? valuesToRender.opacity !== void 0 ? valuesToRender.opacity : "" : valuesToRender.opacityExit !== void 0 ? valuesToRender.opacityExit : 0;
			/**
			* Apply scale correction
			*/
			for (const key in scaleCorrectors) {
				if (valuesToRender[key] === void 0) continue;
				const { correct, applyTo, isCSSVariable } = scaleCorrectors[key];
				/**
				* Only apply scale correction to the value if we have an
				* active projection transform. Otherwise these values become
				* vulnerable to distortion if the element changes size without
				* a corresponding layout animation.
				*/
				const corrected = transform === "none" ? valuesToRender[key] : correct(valuesToRender[key], lead);
				if (applyTo) {
					const num = applyTo.length;
					for (let i = 0; i < num; i++) targetStyle[applyTo[i]] = corrected;
				} else if (isCSSVariable) this.options.visualElement.renderState.vars[key] = corrected;
				else targetStyle[key] = corrected;
			}
			/**
			* Disable pointer events on follow components. This is to ensure
			* that if a follow component covers a lead component it doesn't block
			* pointer events on the lead.
			*/
			if (this.options.layoutId) targetStyle.pointerEvents = lead === this ? resolveMotionValue(styleProp?.pointerEvents) || "" : "none";
		}
		clearSnapshot() {
			this.resumeFrom = this.snapshot = void 0;
		}
		resetTree() {
			this.root.nodes.forEach((node) => node.currentAnimation?.stop());
			this.root.nodes.forEach(clearMeasurements);
			this.root.sharedNodes.clear();
		}
	};
}
function updateLayout(node) {
	node.updateLayout();
}
function notifyLayoutUpdate(node) {
	const snapshot = node.resumeFrom?.snapshot || node.snapshot;
	if (node.isLead() && node.layout && snapshot && node.hasListeners("didUpdate")) {
		const { layoutBox: layout, measuredBox: measuredLayout } = node.layout;
		const { animationType } = node.options;
		const isShared = snapshot.source !== node.layout.source;
		if (animationType === "size") eachAxis((axis) => {
			const axisSnapshot = isShared ? snapshot.measuredBox[axis] : snapshot.layoutBox[axis];
			const length = calcLength(axisSnapshot);
			axisSnapshot.min = layout[axis].min;
			axisSnapshot.max = axisSnapshot.min + length;
		});
		else if (animationType === "x" || animationType === "y") {
			const snapAxis = animationType === "x" ? "y" : "x";
			copyAxisInto(isShared ? snapshot.measuredBox[snapAxis] : snapshot.layoutBox[snapAxis], layout[snapAxis]);
		} else if (shouldAnimatePositionOnly(animationType, snapshot.layoutBox, layout)) eachAxis((axis) => {
			const axisSnapshot = isShared ? snapshot.measuredBox[axis] : snapshot.layoutBox[axis];
			const length = calcLength(layout[axis]);
			axisSnapshot.max = axisSnapshot.min + length;
			/**
			* Ensure relative target gets resized and rerendererd
			*/
			if (node.relativeTarget && !node.currentAnimation) {
				node.isProjectionDirty = true;
				node.relativeTarget[axis].max = node.relativeTarget[axis].min + length;
			}
		});
		const layoutDelta = createDelta();
		calcBoxDelta(layoutDelta, layout, snapshot.layoutBox);
		const visualDelta = createDelta();
		if (isShared) calcBoxDelta(visualDelta, node.applyTransform(measuredLayout, true), snapshot.measuredBox);
		else calcBoxDelta(visualDelta, layout, snapshot.layoutBox);
		const hasLayoutChanged = !isDeltaZero(layoutDelta);
		let hasRelativeLayoutChanged = false;
		if (!node.resumeFrom) {
			const relativeParent = node.getClosestProjectingParent();
			/**
			* If the relativeParent is itself resuming from a different element then
			* the relative snapshot is not relavent
			*/
			if (relativeParent && !relativeParent.resumeFrom) {
				const { snapshot: parentSnapshot, layout: parentLayout } = relativeParent;
				if (parentSnapshot && parentLayout) {
					const anchor = node.options.layoutAnchor || void 0;
					const relativeSnapshot = createBox();
					calcRelativePosition(relativeSnapshot, snapshot.layoutBox, parentSnapshot.layoutBox, anchor);
					const relativeLayout = createBox();
					calcRelativePosition(relativeLayout, layout, parentLayout.layoutBox, anchor);
					if (!boxEqualsRounded(relativeSnapshot, relativeLayout)) hasRelativeLayoutChanged = true;
					if (relativeParent.options.layoutRoot) {
						node.relativeTarget = relativeLayout;
						node.relativeTargetOrigin = relativeSnapshot;
						node.relativeParent = relativeParent;
					}
				}
			}
		}
		node.notifyListeners("didUpdate", {
			layout,
			snapshot,
			delta: visualDelta,
			layoutDelta,
			hasLayoutChanged,
			hasRelativeLayoutChanged
		});
	} else if (node.isLead()) {
		const { onExitComplete } = node.options;
		onExitComplete && onExitComplete();
	}
	/**
	* Clearing transition
	* TODO: Investigate why this transition is being passed in as {type: false } from Framer
	* and why we need it at all
	*/
	node.options.transition = void 0;
}
function propagateDirtyNodes(node) {
	/**
	* Increase debug counter for nodes encountered this frame
	*/
	if (statsBuffer.value) metrics.nodes++;
	if (!node.parent) return;
	/**
	* If this node isn't projecting, propagate isProjectionDirty. It will have
	* no performance impact but it will allow the next child that *is* projecting
	* but *isn't* dirty to just check its parent to see if *any* ancestor needs
	* correcting.
	*/
	if (!node.isProjecting()) node.isProjectionDirty = node.parent.isProjectionDirty;
	/**
	* Propagate isSharedProjectionDirty and isTransformDirty
	* throughout the whole tree. A future revision can take another look at
	* this but for safety we still recalcualte shared nodes.
	*/
	node.isSharedProjectionDirty || (node.isSharedProjectionDirty = Boolean(node.isProjectionDirty || node.parent.isProjectionDirty || node.parent.isSharedProjectionDirty));
	node.isTransformDirty || (node.isTransformDirty = node.parent.isTransformDirty);
}
function cleanDirtyNodes(node) {
	node.isProjectionDirty = node.isSharedProjectionDirty = node.isTransformDirty = false;
}
function clearSnapshot(node) {
	node.clearSnapshot();
}
function clearMeasurements(node) {
	node.clearMeasurements();
}
function forceLayoutMeasure(node) {
	node.isLayoutDirty = true;
	node.updateLayout();
}
function clearIsLayoutDirty(node) {
	node.isLayoutDirty = false;
}
/**
* When a node is animation-blocked (e.g. during drag) and its component
* didn't re-render (memoized), willUpdate() is never called so there's
* no snapshot. Use the previous layout as a snapshot and mark dirty so
* resetTransform/updateLayout/notifyLayoutUpdate process it normally.
*/
function ensureDraggedNodesSnapshotted(node) {
	if (node.isAnimationBlocked && node.layout && !node.isLayoutDirty) {
		node.snapshot = node.layout;
		node.isLayoutDirty = true;
	}
}
function resetTransformStyle(node) {
	const { visualElement } = node.options;
	if (visualElement && visualElement.getProps().onBeforeLayoutMeasure) visualElement.notify("BeforeLayoutMeasure");
	node.resetTransform();
}
function finishAnimation(node) {
	node.finishAnimation();
	node.targetDelta = node.relativeTarget = node.target = void 0;
	node.isProjectionDirty = true;
}
function resolveTargetDelta(node) {
	node.resolveTargetDelta();
}
function calcProjection(node) {
	node.calcProjection();
}
function resetSkewAndRotation(node) {
	node.resetSkewAndRotation();
}
function removeLeadSnapshots(stack) {
	stack.removeLeadSnapshot();
}
function mixAxisDeltaLinear(output, delta, p) {
	output.translate = mixNumber$1(delta.translate, 0, p);
	output.scale = mixNumber$1(delta.scale, 1, p);
	output.origin = delta.origin;
	output.originPoint = delta.originPoint;
}
function mixAxis(output, from, to, p) {
	output.min = mixNumber$1(from.min, to.min, p);
	output.max = mixNumber$1(from.max, to.max, p);
}
function mixBox(output, from, to, p) {
	mixAxis(output.x, from.x, to.x, p);
	mixAxis(output.y, from.y, to.y, p);
}
function hasOpacityCrossfade(node) {
	return node.animationValues && node.animationValues.opacityExit !== void 0;
}
var defaultLayoutTransition = {
	duration: .45,
	ease: [
		.4,
		0,
		.1,
		1
	]
};
var userAgentContains = (string) => typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(string);
/**
* Measured bounding boxes must be rounded in Safari and
* left untouched in Chrome, otherwise non-integer layouts within scaled-up elements
* can appear to jump.
*/
var roundPoint = userAgentContains("applewebkit/") && !userAgentContains("chrome/") ? Math.round : noop;
function roundAxis(axis) {
	axis.min = roundPoint(axis.min);
	axis.max = roundPoint(axis.max);
}
function roundBox(box) {
	roundAxis(box.x);
	roundAxis(box.y);
}
function shouldAnimatePositionOnly(animationType, snapshot, layout) {
	return animationType === "position" || animationType === "preserve-aspect" && !isNear(aspectRatio(snapshot), aspectRatio(layout), .2);
}
function checkNodeWasScrollRoot(node) {
	return node !== node.root && node.scroll?.wasRoot;
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/node/DocumentProjectionNode.mjs
var DocumentProjectionNode = createProjectionNode$1({
	attachResizeListener: (ref, notify) => addDomEvent(ref, "resize", notify),
	measureScroll: () => ({
		x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
		y: document.documentElement.scrollTop || document.body?.scrollTop || 0
	}),
	checkIsScrollRoot: () => true
});
//#endregion
//#region node_modules/motion-dom/dist/es/projection/node/HTMLProjectionNode.mjs
var rootProjectionNode = { current: void 0 };
var HTMLProjectionNode = createProjectionNode$1({
	measureScroll: (instance) => ({
		x: instance.scrollLeft,
		y: instance.scrollTop
	}),
	defaultParent: () => {
		if (!rootProjectionNode.current) {
			const documentNode = new DocumentProjectionNode({});
			documentNode.mount(window);
			documentNode.setOptions({ layoutScroll: true });
			rootProjectionNode.current = documentNode;
		}
		return rootProjectionNode.current;
	},
	resetTransform: (instance, value) => {
		instance.style.transform = value !== void 0 ? value : "none";
	},
	checkIsScrollRoot: (instance) => Boolean(window.getComputedStyle(instance).position === "fixed")
});
//#endregion
//#region node_modules/framer-motion/dist/es/context/MotionConfigContext.mjs
/**
* @public
*/
var MotionConfigContext = (0, import_react.createContext)({
	transformPagePoint: (p) => p,
	isStatic: false,
	reducedMotion: "never"
});
//#endregion
//#region node_modules/framer-motion/dist/es/utils/use-composed-ref.mjs
/**
* Taken from https://github.com/radix-ui/primitives/blob/main/packages/react/compose-refs/src/compose-refs.tsx
*/
/**
* Set a given ref to a given value
* This utility takes care of different types of refs: callback refs and RefObject(s)
*/
function setRef(ref, value) {
	if (typeof ref === "function") return ref(value);
	else if (ref !== null && ref !== void 0) ref.current = value;
}
/**
* A utility to compose multiple refs together
* Accepts callback refs and RefObject(s)
*/
function composeRefs(...refs) {
	return (node) => {
		let hasCleanup = false;
		const cleanups = refs.map((ref) => {
			const cleanup = setRef(ref, node);
			if (!hasCleanup && typeof cleanup === "function") hasCleanup = true;
			return cleanup;
		});
		if (hasCleanup) return () => {
			for (let i = 0; i < cleanups.length; i++) {
				const cleanup = cleanups[i];
				if (typeof cleanup === "function") cleanup();
				else setRef(refs[i], null);
			}
		};
	};
}
/**
* A custom hook that composes multiple refs
* Accepts callback refs and RefObject(s)
*/
function useComposedRefs(...refs) {
	return import_react.useCallback(composeRefs(...refs), refs);
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
var import_jsx_runtime = require_jsx_runtime();
/**
* Measurement functionality has to be within a separate component
* to leverage snapshot lifecycle.
*/
var PopChildMeasure = class extends import_react.Component {
	getSnapshotBeforeUpdate(prevProps) {
		const element = this.props.childRef.current;
		if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
			const parent = element.offsetParent;
			const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
			const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
			const computedStyle = getComputedStyle(element);
			const size = this.props.sizeRef.current;
			size.height = parseFloat(computedStyle.height);
			size.width = parseFloat(computedStyle.width);
			size.top = element.offsetTop;
			size.left = element.offsetLeft;
			size.right = parentWidth - size.width - size.left;
			size.bottom = parentHeight - size.height - size.top;
			size.direction = computedStyle.direction;
		}
		return null;
	}
	/**
	* Required with getSnapshotBeforeUpdate to stop React complaining.
	*/
	componentDidUpdate() {}
	render() {
		return this.props.children;
	}
};
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
	const id = (0, import_react.useId)();
	const ref = (0, import_react.useRef)(null);
	const size = (0, import_react.useRef)({
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		direction: "ltr"
	});
	const { nonce } = (0, import_react.useContext)(MotionConfigContext);
	const composedRef = useComposedRefs(ref, pop !== false ? children.props?.ref ?? children?.ref : void 0);
	/**
	* We create and inject a style block so we can apply this explicit
	* sizing in a non-destructive manner by just deleting the style block.
	*
	* We can't apply size via render as the measurement happens
	* in getSnapshotBeforeUpdate (post-render), likewise if we apply the
	* styles directly on the DOM node, we might be overwriting
	* styles set via the style prop.
	*/
	(0, import_react.useInsertionEffect)(() => {
		const { width, height, top, left, right, bottom, direction } = size.current;
		if (isPresent || pop === false || !ref.current || !width || !height) return;
		const isRTL = direction === "rtl";
		const x = anchorX === "left" ? isRTL ? `right: ${right}` : `left: ${left}` : isRTL ? `left: ${left}` : `right: ${right}`;
		const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
		ref.current.dataset.motionPopId = id;
		const style = document.createElement("style");
		if (nonce) style.nonce = nonce;
		const parent = root ?? document.head;
		parent.appendChild(style);
		if (style.sheet) style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
		return () => {
			ref.current?.removeAttribute("data-motion-pop-id");
			if (parent.contains(style)) parent.removeChild(style);
		};
	}, [isPresent]);
	return (0, import_jsx_runtime.jsx)(PopChildMeasure, {
		isPresent,
		childRef: ref,
		sizeRef: size,
		pop,
		children: pop === false ? children : import_react.cloneElement(children, { ref: composedRef })
	});
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/PresenceChild.mjs
var PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
	const presenceChildren = useConstant(newChildrenMap);
	const id = (0, import_react.useId)();
	const isPresentRef = (0, import_react.useRef)(isPresent);
	const onExitCompleteRef = (0, import_react.useRef)(onExitComplete);
	useIsomorphicLayoutEffect(() => {
		isPresentRef.current = isPresent;
		onExitCompleteRef.current = onExitComplete;
	});
	let isReusedContext = true;
	let context = (0, import_react.useMemo)(() => {
		isReusedContext = false;
		return {
			id,
			initial,
			isPresent,
			custom,
			onExitComplete: (childId) => {
				presenceChildren.set(childId, true);
				for (const isComplete of presenceChildren.values()) if (!isComplete) return;
				onExitComplete && onExitComplete();
			},
			register: (childId) => {
				presenceChildren.set(childId, false);
				return () => {
					presenceChildren.delete(childId);
					!isPresentRef.current && !presenceChildren.size && onExitCompleteRef.current?.();
				};
			}
		};
	}, [
		isPresent,
		presenceChildren,
		onExitComplete
	]);
	/**
	* If the presence of a child affects the layout of the components around it,
	* we want to make a new context value to ensure they get re-rendered
	* so they can detect that layout change.
	*/
	if (presenceAffectsLayout && isReusedContext) context = { ...context };
	(0, import_react.useMemo)(() => {
		presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
	}, [isPresent]);
	/**
	* If there's no `motion` components to fire exit animations, we want to remove this
	* component immediately.
	*/
	import_react.useEffect(() => {
		!isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
	}, [isPresent]);
	children = (0, import_jsx_runtime.jsx)(PopChild, {
		pop: mode === "popLayout",
		isPresent,
		anchorX,
		anchorY,
		root,
		children
	});
	return (0, import_jsx_runtime.jsx)(PresenceContext.Provider, {
		value: context,
		children
	});
};
function newChildrenMap() {
	return /* @__PURE__ */ new Map();
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/use-presence.mjs
/**
* When a component is the child of `AnimatePresence`, it can use `usePresence`
* to access information about whether it's still present in the React tree.
*
* ```jsx
* import { usePresence } from "framer-motion"
*
* export const Component = () => {
*   const [isPresent, safeToRemove] = usePresence()
*
*   useEffect(() => {
*     !isPresent && setTimeout(safeToRemove, 1000)
*   }, [isPresent])
*
*   return <div />
* }
* ```
*
* If `isPresent` is `false`, it means that a component has been removed from the tree,
* but `AnimatePresence` won't really remove it until `safeToRemove` has been called.
*
* @public
*/
function usePresence(subscribe = true) {
	const context = (0, import_react.useContext)(PresenceContext);
	if (context === null) return [true, null];
	const { isPresent, onExitComplete, register } = context;
	const id = (0, import_react.useId)();
	(0, import_react.useEffect)(() => {
		if (subscribe) return register(id);
	}, [subscribe]);
	const safeToRemove = (0, import_react.useCallback)(() => subscribe && onExitComplete && onExitComplete(id), [
		id,
		onExitComplete,
		subscribe
	]);
	return !isPresent && onExitComplete ? [false, safeToRemove] : [true];
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/utils.mjs
var getChildKey = (child) => child.key || "";
function onlyElements(children) {
	const filtered = [];
	import_react.Children.forEach(children, (child) => {
		if ((0, import_react.isValidElement)(child)) filtered.push(child);
	});
	return filtered;
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs
/**
* `AnimatePresence` enables the animation of components that have been removed from the tree.
*
* When adding/removing more than a single child, every child **must** be given a unique `key` prop.
*
* Any `motion` components that have an `exit` property defined will animate out when removed from
* the tree.
*
* ```jsx
* import { motion, AnimatePresence } from 'framer-motion'
*
* export const Items = ({ items }) => (
*   <AnimatePresence>
*     {items.map(item => (
*       <motion.div
*         key={item.id}
*         initial={{ opacity: 0 }}
*         animate={{ opacity: 1 }}
*         exit={{ opacity: 0 }}
*       />
*     ))}
*   </AnimatePresence>
* )
* ```
*
* You can sequence exit animations throughout a tree using variants.
*
* If a child contains multiple `motion` components with `exit` props, it will only unmount the child
* once all `motion` components have finished animating out. Likewise, any components using
* `usePresence` all need to call `safeToRemove`.
*
* @public
*/
var AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
	const [isParentPresent, safeToRemove] = usePresence(propagate);
	/**
	* Filter any children that aren't ReactElements. We can only track components
	* between renders with a props.key.
	*/
	const presentChildren = (0, import_react.useMemo)(() => onlyElements(children), [children]);
	/**
	* Track the keys of the currently rendered children. This is used to
	* determine which children are exiting.
	*/
	const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
	/**
	* If `initial={false}` we only want to pass this to components in the first render.
	*/
	const isInitialRender = (0, import_react.useRef)(true);
	/**
	* A ref containing the currently present children. When all exit animations
	* are complete, we use this to re-render the component with the latest children
	* *committed* rather than the latest children *rendered*.
	*/
	const pendingPresentChildren = (0, import_react.useRef)(presentChildren);
	/**
	* Track which exiting children have finished animating out.
	*/
	const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
	/**
	* Track which components are currently processing exit to prevent duplicate processing.
	*/
	const exitingComponents = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	/**
	* Save children to render as React state. To ensure this component is concurrent-safe,
	* we check for exiting children via an effect.
	*/
	const [diffedChildren, setDiffedChildren] = (0, import_react.useState)(presentChildren);
	const [renderedChildren, setRenderedChildren] = (0, import_react.useState)(presentChildren);
	useIsomorphicLayoutEffect(() => {
		isInitialRender.current = false;
		pendingPresentChildren.current = presentChildren;
		/**
		* Update complete status of exiting children.
		*/
		for (let i = 0; i < renderedChildren.length; i++) {
			const key = getChildKey(renderedChildren[i]);
			if (!presentKeys.includes(key)) {
				if (exitComplete.get(key) !== true) exitComplete.set(key, false);
			} else {
				exitComplete.delete(key);
				exitingComponents.current.delete(key);
			}
		}
	}, [
		renderedChildren,
		presentKeys.length,
		presentKeys.join("-")
	]);
	const exitingChildren = [];
	if (presentChildren !== diffedChildren) {
		let nextChildren = [...presentChildren];
		/**
		* Loop through all the currently rendered components and decide which
		* are exiting.
		*/
		for (let i = 0; i < renderedChildren.length; i++) {
			const child = renderedChildren[i];
			const key = getChildKey(child);
			if (!presentKeys.includes(key)) {
				nextChildren.splice(i, 0, child);
				exitingChildren.push(child);
			}
		}
		/**
		* If we're in "wait" mode, and we have exiting children, we want to
		* only render these until they've all exited.
		*/
		if (mode === "wait" && exitingChildren.length) nextChildren = exitingChildren;
		setRenderedChildren(onlyElements(nextChildren));
		setDiffedChildren(presentChildren);
		/**
		* Early return to ensure once we've set state with the latest diffed
		* children, we can immediately re-render.
		*/
		return null;
	}
	/**
	* If we've been provided a forceRender function by the LayoutGroupContext,
	* we can use it to force a re-render amongst all surrounding components once
	* all components have finished animating out.
	*/
	const { forceRender } = (0, import_react.useContext)(LayoutGroupContext);
	return (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: renderedChildren.map((child) => {
		const key = getChildKey(child);
		const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
		const onExit = () => {
			if (exitingComponents.current.has(key)) return;
			if (exitComplete.has(key)) {
				exitingComponents.current.add(key);
				exitComplete.set(key, true);
			} else return;
			let isEveryExitComplete = true;
			exitComplete.forEach((isExitComplete) => {
				if (!isExitComplete) isEveryExitComplete = false;
			});
			if (isEveryExitComplete) {
				forceRender?.();
				setRenderedChildren(pendingPresentChildren.current);
				propagate && safeToRemove?.();
				onExitComplete && onExitComplete();
			}
		};
		return (0, import_jsx_runtime.jsx)(PresenceChild, {
			isPresent,
			initial: !isInitialRender.current || initial ? void 0 : false,
			custom,
			presenceAffectsLayout,
			mode,
			root,
			onExitComplete: isPresent ? void 0 : onExit,
			anchorX,
			anchorY,
			children: child
		}, key);
	}) });
};
//#endregion
//#region node_modules/framer-motion/dist/es/context/LazyContext.mjs
var LazyContext = (0, import_react.createContext)({ strict: false });
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/definitions.mjs
var featureProps = {
	animation: [
		"animate",
		"variants",
		"whileHover",
		"whileTap",
		"exit",
		"whileInView",
		"whileFocus",
		"whileDrag"
	],
	exit: ["exit"],
	drag: ["drag", "dragControls"],
	focus: ["whileFocus"],
	hover: [
		"whileHover",
		"onHoverStart",
		"onHoverEnd"
	],
	tap: [
		"whileTap",
		"onTap",
		"onTapStart",
		"onTapCancel"
	],
	pan: [
		"onPan",
		"onPanStart",
		"onPanSessionStart",
		"onPanEnd"
	],
	inView: [
		"whileInView",
		"onViewportEnter",
		"onViewportLeave"
	],
	layout: ["layout", "layoutId"]
};
var isInitialized = false;
/**
* Initialize feature definitions with isEnabled checks.
* This must be called before any motion components are rendered.
*/
function initFeatureDefinitions() {
	if (isInitialized) return;
	const initialFeatureDefinitions = {};
	for (const key in featureProps) initialFeatureDefinitions[key] = { isEnabled: (props) => featureProps[key].some((name) => !!props[name]) };
	setFeatureDefinitions(initialFeatureDefinitions);
	isInitialized = true;
}
/**
* Get the current feature definitions, initializing if needed.
*/
function getInitializedFeatureDefinitions() {
	initFeatureDefinitions();
	return getFeatureDefinitions();
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/load-features.mjs
function loadFeatures(features) {
	const featureDefinitions = getInitializedFeatureDefinitions();
	for (const key in features) featureDefinitions[key] = {
		...featureDefinitions[key],
		...features[key]
	};
	setFeatureDefinitions(featureDefinitions);
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/utils/valid-prop.mjs
/**
* A list of all valid MotionProps.
*
* @privateRemarks
* This doesn't throw if a `MotionProp` name is missing - it should.
*/
var validMotionProps = /* @__PURE__ */ new Set([
	"animate",
	"exit",
	"variants",
	"initial",
	"style",
	"values",
	"variants",
	"transition",
	"transformTemplate",
	"custom",
	"inherit",
	"onBeforeLayoutMeasure",
	"onAnimationStart",
	"onAnimationComplete",
	"onUpdate",
	"onDragStart",
	"onDrag",
	"onDragEnd",
	"onMeasureDragConstraints",
	"onDirectionLock",
	"onDragTransitionEnd",
	"_dragX",
	"_dragY",
	"onHoverStart",
	"onHoverEnd",
	"onViewportEnter",
	"onViewportLeave",
	"globalTapTarget",
	"propagate",
	"ignoreStrict",
	"viewport"
]);
/**
* Check whether a prop name is a valid `MotionProp` key.
*
* @param key - Name of the property to check
* @returns `true` is key is a valid `MotionProp`.
*
* @public
*/
function isValidMotionProp(key) {
	return key.startsWith("while") || key.startsWith("drag") && key !== "draggable" || key.startsWith("layout") || key.startsWith("onTap") || key.startsWith("onPan") || key.startsWith("onLayout") || validMotionProps.has(key);
}
//#endregion
//#region __vite-optional-peer-dep:@emotion/is-prop-valid:framer-motion
var is_prop_valid_framer_motion_exports = /* @__PURE__ */ __exportAll({ default: () => is_prop_valid_framer_motion_default });
var is_prop_valid_framer_motion_default;
var init_is_prop_valid_framer_motion = __esmMin((() => {
	is_prop_valid_framer_motion_default = {};
	throw new Error(`Could not resolve "@emotion/is-prop-valid" imported by "framer-motion". Is it installed?`);
}));
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs
var shouldForward = (key) => !isValidMotionProp(key);
function loadExternalIsValidProp(isValidProp) {
	if (typeof isValidProp !== "function") return;
	shouldForward = (key) => key.startsWith("on") ? !isValidMotionProp(key) : isValidProp(key);
}
/**
* Emotion and Styled Components both allow users to pass through arbitrary props to their components
* to dynamically generate CSS. They both use the `@emotion/is-prop-valid` package to determine which
* of these should be passed to the underlying DOM node.
*
* However, when styling a Motion component `styled(motion.div)`, both packages pass through *all* props
* as it's seen as an arbitrary component rather than a DOM node. Motion only allows arbitrary props
* passed through the `custom` prop so it doesn't *need* the payload or computational overhead of
* `@emotion/is-prop-valid`, however to fix this problem we need to use it.
*
* By making it an optionalDependency we can offer this functionality only in the situations where it's
* actually required.
*/
try {
	loadExternalIsValidProp((init_is_prop_valid_framer_motion(), __toCommonJS(is_prop_valid_framer_motion_exports)).default);
} catch {}
function filterProps(props, isDom, forwardMotionProps) {
	const filteredProps = {};
	for (const key in props) {
		/**
		* values is considered a valid prop by Emotion, so if it's present
		* this will be rendered out to the DOM unless explicitly filtered.
		*
		* We check the type as it could be used with the `feColorMatrix`
		* element, which we support.
		*/
		if (key === "values" && typeof props.values === "object") continue;
		if (isMotionValue(props[key])) continue;
		if (shouldForward(key) || forwardMotionProps === true && isValidMotionProp(key) || !isDom && !isValidMotionProp(key) || props["draggable"] && key.startsWith("onDrag")) filteredProps[key] = props[key];
	}
	return filteredProps;
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/MotionConfig/index.mjs
/**
* `MotionConfig` is used to set configuration options for all children `motion` components.
*
* ```jsx
* import { motion, MotionConfig } from "framer-motion"
*
* export function App() {
*   return (
*     <MotionConfig transition={{ type: "spring" }}>
*       <motion.div animate={{ x: 100 }} />
*     </MotionConfig>
*   )
* }
* ```
*
* @public
*/
function MotionConfig({ children, isValidProp, ...config }) {
	isValidProp && loadExternalIsValidProp(isValidProp);
	/**
	* Inherit props from any parent MotionConfig components
	*/
	const parentConfig = (0, import_react.useContext)(MotionConfigContext);
	config = {
		...parentConfig,
		...config
	};
	config.transition = resolveTransition(config.transition, parentConfig.transition);
	/**
	* Don't allow isStatic to change between renders as it affects how many hooks
	* motion components fire.
	*/
	config.isStatic = useConstant(() => config.isStatic);
	/**
	* Creating a new config context object will re-render every `motion` component
	* every time it renders. So we only want to create a new one sparingly.
	*/
	const context = (0, import_react.useMemo)(() => config, [
		JSON.stringify(config.transition),
		config.transformPagePoint,
		config.reducedMotion,
		config.skipAnimations
	]);
	return (0, import_jsx_runtime.jsx)(MotionConfigContext.Provider, {
		value: context,
		children
	});
}
//#endregion
//#region node_modules/framer-motion/dist/es/context/MotionContext/index.mjs
var MotionContext = /* @__PURE__ */ (0, import_react.createContext)({});
//#endregion
//#region node_modules/framer-motion/dist/es/context/MotionContext/utils.mjs
function getCurrentTreeVariants(props, context) {
	if (isControllingVariants(props)) {
		const { initial, animate } = props;
		return {
			initial: initial === false || isVariantLabel(initial) ? initial : void 0,
			animate: isVariantLabel(animate) ? animate : void 0
		};
	}
	return props.inherit !== false ? context : {};
}
//#endregion
//#region node_modules/framer-motion/dist/es/context/MotionContext/create.mjs
function useCreateMotionContext(props) {
	const { initial, animate } = getCurrentTreeVariants(props, (0, import_react.useContext)(MotionContext));
	return (0, import_react.useMemo)(() => ({
		initial,
		animate
	}), [variantLabelsAsDependency(initial), variantLabelsAsDependency(animate)]);
}
function variantLabelsAsDependency(prop) {
	return Array.isArray(prop) ? prop.join(" ") : prop;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/html/utils/create-render-state.mjs
var createHtmlRenderState = () => ({
	style: {},
	transform: {},
	transformOrigin: {},
	vars: {}
});
//#endregion
//#region node_modules/framer-motion/dist/es/render/html/use-props.mjs
function copyRawValuesOnly(target, source, props) {
	for (const key in source) if (!isMotionValue(source[key]) && !isForcedMotionValue(key, props)) target[key] = source[key];
}
function useInitialMotionValues({ transformTemplate }, visualState) {
	return (0, import_react.useMemo)(() => {
		const state = createHtmlRenderState();
		buildHTMLStyles(state, visualState, transformTemplate);
		return Object.assign({}, state.vars, state.style);
	}, [visualState]);
}
function useStyle(props, visualState) {
	const styleProp = props.style || {};
	const style = {};
	/**
	* Copy non-Motion Values straight into style
	*/
	copyRawValuesOnly(style, styleProp, props);
	Object.assign(style, useInitialMotionValues(props, visualState));
	return style;
}
function useHTMLProps(props, visualState) {
	const htmlProps = {};
	const style = useStyle(props, visualState);
	if (props.drag && props.dragListener !== false) {
		htmlProps.draggable = false;
		style.userSelect = style.WebkitUserSelect = style.WebkitTouchCallout = "none";
		style.touchAction = props.drag === true ? "none" : `pan-${props.drag === "x" ? "y" : "x"}`;
	}
	if (props.tabIndex === void 0 && (props.onTap || props.onTapStart || props.whileTap)) htmlProps.tabIndex = 0;
	htmlProps.style = style;
	return htmlProps;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/svg/utils/create-render-state.mjs
var createSvgRenderState = () => ({
	...createHtmlRenderState(),
	attrs: {}
});
//#endregion
//#region node_modules/framer-motion/dist/es/render/svg/use-props.mjs
function useSVGProps(props, visualState, _isStatic, Component) {
	const visualProps = (0, import_react.useMemo)(() => {
		const state = createSvgRenderState();
		buildSVGAttrs(state, visualState, isSVGTag(Component), props.transformTemplate, props.style);
		return {
			...state.attrs,
			style: { ...state.style }
		};
	}, [visualState]);
	if (props.style) {
		const rawStyles = {};
		copyRawValuesOnly(rawStyles, props.style, props);
		visualProps.style = {
			...rawStyles,
			...visualProps.style
		};
	}
	return visualProps;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/svg/lowercase-elements.mjs
/**
* We keep these listed separately as we use the lowercase tag names as part
* of the runtime bundle to detect SVG components
*/
var lowercaseSVGElements = [
	"animate",
	"circle",
	"defs",
	"desc",
	"ellipse",
	"g",
	"image",
	"line",
	"filter",
	"marker",
	"mask",
	"metadata",
	"path",
	"pattern",
	"polygon",
	"polyline",
	"rect",
	"stop",
	"switch",
	"symbol",
	"svg",
	"text",
	"tspan",
	"use",
	"view"
];
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/utils/is-svg-component.mjs
function isSVGComponent(Component) {
	if (typeof Component !== "string" || Component.includes("-")) return false;
	else if (lowercaseSVGElements.indexOf(Component) > -1 || /[A-Z]/u.test(Component)) return true;
	return false;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/use-render.mjs
function useRender(Component, props, ref, { latestValues }, isStatic, forwardMotionProps = false, isSVG) {
	const visualProps = (isSVG ?? isSVGComponent(Component) ? useSVGProps : useHTMLProps)(props, latestValues, isStatic, Component);
	const filteredProps = filterProps(props, typeof Component === "string", forwardMotionProps);
	const elementProps = Component !== import_react.Fragment ? {
		...filteredProps,
		...visualProps,
		ref
	} : {};
	/**
	* If component has been handed a motion value as its child,
	* memoise its initial value and render that. Subsequent updates
	* will be handled by the onChange handler
	*/
	const { children } = props;
	const renderedChildren = (0, import_react.useMemo)(() => isMotionValue(children) ? children.get() : children, [children]);
	return (0, import_react.createElement)(Component, {
		...elementProps,
		children: renderedChildren
	});
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/utils/use-visual-state.mjs
function makeState({ scrapeMotionValuesFromProps, createRenderState }, props, context, presenceContext) {
	return {
		latestValues: makeLatestValues(props, context, presenceContext, scrapeMotionValuesFromProps),
		renderState: createRenderState()
	};
}
function makeLatestValues(props, context, presenceContext, scrapeMotionValues) {
	const values = {};
	const motionValues = scrapeMotionValues(props, {});
	for (const key in motionValues) values[key] = resolveMotionValue(motionValues[key]);
	let { initial, animate } = props;
	const isControllingVariants$1 = isControllingVariants(props);
	const isVariantNode$1 = isVariantNode(props);
	if (context && isVariantNode$1 && !isControllingVariants$1 && props.inherit !== false) {
		if (initial === void 0) initial = context.initial;
		if (animate === void 0) animate = context.animate;
	}
	let isInitialAnimationBlocked = presenceContext ? presenceContext.initial === false : false;
	isInitialAnimationBlocked = isInitialAnimationBlocked || initial === false;
	const variantToSet = isInitialAnimationBlocked ? animate : initial;
	if (variantToSet && typeof variantToSet !== "boolean" && !isAnimationControls(variantToSet)) {
		const list = Array.isArray(variantToSet) ? variantToSet : [variantToSet];
		for (let i = 0; i < list.length; i++) {
			const resolved = resolveVariantFromProps(props, list[i]);
			if (resolved) {
				const { transitionEnd, transition, ...target } = resolved;
				for (const key in target) {
					let valueTarget = target[key];
					if (Array.isArray(valueTarget)) {
						/**
						* Take final keyframe if the initial animation is blocked because
						* we want to initialise at the end of that blocked animation.
						*/
						const index = isInitialAnimationBlocked ? valueTarget.length - 1 : 0;
						valueTarget = valueTarget[index];
					}
					if (valueTarget !== null) values[key] = valueTarget;
				}
				for (const key in transitionEnd) values[key] = transitionEnd[key];
			}
		}
	}
	return values;
}
var makeUseVisualState = (config) => (props, isStatic) => {
	const context = (0, import_react.useContext)(MotionContext);
	const presenceContext = (0, import_react.useContext)(PresenceContext);
	const make = () => makeState(config, props, context, presenceContext);
	return isStatic ? make() : useConstant(make);
};
//#endregion
//#region node_modules/framer-motion/dist/es/render/html/use-html-visual-state.mjs
var useHTMLVisualState = /*@__PURE__*/ makeUseVisualState({
	scrapeMotionValuesFromProps: scrapeMotionValuesFromProps$1,
	createRenderState: createHtmlRenderState
});
//#endregion
//#region node_modules/framer-motion/dist/es/render/svg/use-svg-visual-state.mjs
var useSVGVisualState = /*@__PURE__*/ makeUseVisualState({
	scrapeMotionValuesFromProps,
	createRenderState: createSvgRenderState
});
//#endregion
//#region node_modules/framer-motion/dist/es/motion/utils/symbol.mjs
var motionComponentSymbol = Symbol.for("motionComponentSymbol");
//#endregion
//#region node_modules/framer-motion/dist/es/motion/utils/use-motion-ref.mjs
/**
* Creates a ref function that, when called, hydrates the provided
* external ref and VisualElement.
*/
function useMotionRef(visualState, visualElement, externalRef) {
	/**
	* Store externalRef in a ref to avoid including it in the useCallback
	* dependency array. Including externalRef in dependencies causes issues
	* with libraries like Radix UI that create new callback refs on each render
	* when using asChild - this would cause the callback to be recreated,
	* triggering element remounts and breaking AnimatePresence exit animations.
	*/
	const externalRefContainer = (0, import_react.useRef)(externalRef);
	(0, import_react.useInsertionEffect)(() => {
		externalRefContainer.current = externalRef;
	});
	const refCleanup = (0, import_react.useRef)(null);
	return (0, import_react.useCallback)((instance) => {
		if (instance) visualState.onMount?.(instance);
		if (visualElement) instance ? visualElement.mount(instance) : visualElement.unmount();
		const ref = externalRefContainer.current;
		if (typeof ref === "function") {
			if (instance) {
				const cleanup = ref(instance);
				if (typeof cleanup === "function") refCleanup.current = cleanup;
			} else if (refCleanup.current) {
				refCleanup.current();
				refCleanup.current = null;
			} else ref(instance);
		} else if (ref) ref.current = instance;
	}, [visualElement]);
}
//#endregion
//#region node_modules/framer-motion/dist/es/context/SwitchLayoutGroupContext.mjs
/**
* Internal, exported only for usage in Framer
*/
var SwitchLayoutGroupContext = (0, import_react.createContext)({});
//#endregion
//#region node_modules/framer-motion/dist/es/utils/is-ref-object.mjs
function isRefObject(ref) {
	return ref && typeof ref === "object" && Object.prototype.hasOwnProperty.call(ref, "current");
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/utils/use-visual-element.mjs
function useVisualElement(Component, visualState, props, createVisualElement, ProjectionNodeConstructor, isSVG) {
	const { visualElement: parent } = (0, import_react.useContext)(MotionContext);
	const lazyContext = (0, import_react.useContext)(LazyContext);
	const presenceContext = (0, import_react.useContext)(PresenceContext);
	const motionConfig = (0, import_react.useContext)(MotionConfigContext);
	const reducedMotionConfig = motionConfig.reducedMotion;
	const skipAnimations = motionConfig.skipAnimations;
	const visualElementRef = (0, import_react.useRef)(null);
	/**
	* Track whether the component has been through React's commit phase.
	* Used to detect when LazyMotion features load after the component has mounted.
	*/
	const hasMountedOnce = (0, import_react.useRef)(false);
	/**
	* If we haven't preloaded a renderer, check to see if we have one lazy-loaded
	*/
	createVisualElement = createVisualElement || lazyContext.renderer;
	if (!visualElementRef.current && createVisualElement) {
		visualElementRef.current = createVisualElement(Component, {
			visualState,
			parent,
			props,
			presenceContext,
			blockInitialAnimation: presenceContext ? presenceContext.initial === false : false,
			reducedMotionConfig,
			skipAnimations,
			isSVG
		});
		/**
		* If the component has already mounted before features loaded (e.g. via
		* LazyMotion with async feature loading), we need to force the initial
		* animation to run. Otherwise state changes that occurred before features
		* loaded will be lost and the element will snap to its final state.
		*/
		if (hasMountedOnce.current && visualElementRef.current) visualElementRef.current.manuallyAnimateOnMount = true;
	}
	const visualElement = visualElementRef.current;
	/**
	* Load Motion gesture and animation features. These are rendered as renderless
	* components so each feature can optionally make use of React lifecycle methods.
	*/
	const initialLayoutGroupConfig = (0, import_react.useContext)(SwitchLayoutGroupContext);
	if (visualElement && !visualElement.projection && ProjectionNodeConstructor && (visualElement.type === "html" || visualElement.type === "svg")) createProjectionNode(visualElementRef.current, props, ProjectionNodeConstructor, initialLayoutGroupConfig);
	const isMounted = (0, import_react.useRef)(false);
	(0, import_react.useInsertionEffect)(() => {
		/**
		* Check the component has already mounted before calling
		* `update` unnecessarily. This ensures we skip the initial update.
		*/
		if (visualElement && isMounted.current) visualElement.update(props, presenceContext);
	});
	/**
	* Cache this value as we want to know whether HandoffAppearAnimations
	* was present on initial render - it will be deleted after this.
	*/
	const optimisedAppearId = props[optimizedAppearDataAttribute];
	const wantsHandoff = (0, import_react.useRef)(Boolean(optimisedAppearId) && typeof window !== "undefined" && !window.MotionHandoffIsComplete?.(optimisedAppearId) && window.MotionHasOptimisedAnimation?.(optimisedAppearId));
	useIsomorphicLayoutEffect(() => {
		/**
		* Track that this component has mounted. This is used to detect when
		* LazyMotion features load after the component has already committed.
		*/
		hasMountedOnce.current = true;
		if (!visualElement) return;
		isMounted.current = true;
		window.MotionIsMounted = true;
		visualElement.updateFeatures();
		visualElement.scheduleRenderMicrotask();
		/**
		* Ideally this function would always run in a useEffect.
		*
		* However, if we have optimised appear animations to handoff from,
		* it needs to happen synchronously to ensure there's no flash of
		* incorrect styles in the event of a hydration error.
		*
		* So if we detect a situtation where optimised appear animations
		* are running, we use useLayoutEffect to trigger animations.
		*/
		if (wantsHandoff.current && visualElement.animationState) visualElement.animationState.animateChanges();
	});
	(0, import_react.useEffect)(() => {
		if (!visualElement) return;
		if (!wantsHandoff.current && visualElement.animationState) visualElement.animationState.animateChanges();
		if (wantsHandoff.current) {
			queueMicrotask(() => {
				window.MotionHandoffMarkAsComplete?.(optimisedAppearId);
			});
			wantsHandoff.current = false;
		}
		/**
		* Now we've finished triggering animations for this element we
		* can wipe the enteringChildren set for the next render.
		*/
		visualElement.enteringChildren = void 0;
	});
	return visualElement;
}
function createProjectionNode(visualElement, props, ProjectionNodeConstructor, initialPromotionConfig) {
	const { layoutId, layout, drag, dragConstraints, layoutScroll, layoutRoot, layoutAnchor, layoutCrossfade } = props;
	visualElement.projection = new ProjectionNodeConstructor(visualElement.latestValues, props["data-framer-portal-id"] ? void 0 : getClosestProjectingNode(visualElement.parent));
	visualElement.projection.setOptions({
		layoutId,
		layout,
		alwaysMeasureLayout: Boolean(drag) || dragConstraints && isRefObject(dragConstraints),
		visualElement,
		/**
		* TODO: Update options in an effect. This could be tricky as it'll be too late
		* to update by the time layout animations run.
		* We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
		* ensuring it gets called if there's no potential layout animations.
		*
		*/
		animationType: typeof layout === "string" ? layout : "both",
		initialPromotionConfig,
		crossfade: layoutCrossfade,
		layoutScroll,
		layoutRoot,
		layoutAnchor
	});
}
function getClosestProjectingNode(visualElement) {
	if (!visualElement) return void 0;
	return visualElement.options.allowProjection !== false ? visualElement.projection : getClosestProjectingNode(visualElement.parent);
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/index.mjs
/**
* Create a `motion` component.
*
* This function accepts a Component argument, which can be either a string (ie "div"
* for `motion.div`), or an actual React component.
*
* Alongside this is a config option which provides a way of rendering the provided
* component "offline", or outside the React render cycle.
*/
function createMotionComponent(Component, { forwardMotionProps = false, type } = {}, preloadedFeatures, createVisualElement) {
	preloadedFeatures && loadFeatures(preloadedFeatures);
	/**
	* Determine whether to use SVG or HTML rendering based on:
	* 1. Explicit `type` option (highest priority)
	* 2. Auto-detection via `isSVGComponent`
	*/
	const isSVG = type ? type === "svg" : isSVGComponent(Component);
	const useVisualState = isSVG ? useSVGVisualState : useHTMLVisualState;
	function MotionDOMComponent(props, externalRef) {
		/**
		* If we need to measure the element we load this functionality in a
		* separate class component in order to gain access to getSnapshotBeforeUpdate.
		*/
		let MeasureLayout;
		const configAndProps = {
			...(0, import_react.useContext)(MotionConfigContext),
			...props,
			layoutId: useLayoutId(props)
		};
		const { isStatic } = configAndProps;
		const context = useCreateMotionContext(props);
		const visualState = useVisualState(props, isStatic);
		if (!isStatic && typeof window !== "undefined") {
			useStrictMode(configAndProps, preloadedFeatures);
			const layoutProjection = getProjectionFunctionality(configAndProps);
			MeasureLayout = layoutProjection.MeasureLayout;
			/**
			* Create a VisualElement for this component. A VisualElement provides a common
			* interface to renderer-specific APIs (ie DOM/Three.js etc) as well as
			* providing a way of rendering to these APIs outside of the React render loop
			* for more performant animations and interactions
			*/
			context.visualElement = useVisualElement(Component, visualState, configAndProps, createVisualElement, layoutProjection.ProjectionNode, isSVG);
		}
		/**
		* The mount order and hierarchy is specific to ensure our element ref
		* is hydrated by the time features fire their effects.
		*/
		return (0, import_jsx_runtime.jsxs)(MotionContext.Provider, {
			value: context,
			children: [MeasureLayout && context.visualElement ? (0, import_jsx_runtime.jsx)(MeasureLayout, {
				visualElement: context.visualElement,
				...configAndProps
			}) : null, useRender(Component, props, useMotionRef(visualState, context.visualElement, externalRef), visualState, isStatic, forwardMotionProps, isSVG)]
		});
	}
	MotionDOMComponent.displayName = `motion.${typeof Component === "string" ? Component : `create(${Component.displayName ?? Component.name ?? ""})`}`;
	const ForwardRefMotionComponent = (0, import_react.forwardRef)(MotionDOMComponent);
	ForwardRefMotionComponent[motionComponentSymbol] = Component;
	return ForwardRefMotionComponent;
}
function useLayoutId({ layoutId }) {
	const layoutGroupId = (0, import_react.useContext)(LayoutGroupContext).id;
	return layoutGroupId && layoutId !== void 0 ? layoutGroupId + "-" + layoutId : layoutId;
}
function useStrictMode(configAndProps, preloadedFeatures) {
	(0, import_react.useContext)(LazyContext).strict;
}
function getProjectionFunctionality(props) {
	const { drag, layout } = getInitializedFeatureDefinitions();
	if (!drag && !layout) return {};
	const combined = {
		...drag,
		...layout
	};
	return {
		MeasureLayout: drag?.isEnabled(props) || layout?.isEnabled(props) ? combined.MeasureLayout : void 0,
		ProjectionNode: combined.ProjectionNode
	};
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/components/create-proxy.mjs
function createMotionProxy(preloadedFeatures, createVisualElement) {
	if (typeof Proxy === "undefined") return createMotionComponent;
	/**
	* A cache of generated `motion` components, e.g `motion.div`, `motion.input` etc.
	* Rather than generating them anew every render.
	*/
	const componentCache = /* @__PURE__ */ new Map();
	const factory = (Component, options) => {
		return createMotionComponent(Component, options, preloadedFeatures, createVisualElement);
	};
	/**
	* Support for deprecated`motion(Component)` pattern
	*/
	const deprecatedFactoryFunction = (Component, options) => {
		return factory(Component, options);
	};
	return new Proxy(deprecatedFactoryFunction, { 
	/**
	* Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
	* The prop name is passed through as `key` and we can use that to generate a `motion`
	* DOM component with that name.
	*/
get: (_target, key) => {
		if (key === "create") return factory;
		/**
		* If this element doesn't exist in the component cache, create it and cache.
		*/
		if (!componentCache.has(key)) componentCache.set(key, createMotionComponent(key, void 0, preloadedFeatures, createVisualElement));
		return componentCache.get(key);
	} });
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/create-visual-element.mjs
var createDomVisualElement = (Component, options) => {
	return options.isSVG ?? isSVGComponent(Component) ? new SVGVisualElement(options) : new HTMLVisualElement(options, { allowProjection: Component !== import_react.Fragment });
};
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/animation/index.mjs
var AnimationFeature = class extends Feature {
	/**
	* We dynamically generate the AnimationState manager as it contains a reference
	* to the underlying animation library. We only want to load that if we load this,
	* so people can optionally code split it out using the `m` component.
	*/
	constructor(node) {
		super(node);
		node.animationState || (node.animationState = createAnimationState(node));
	}
	updateAnimationControlsSubscription() {
		const { animate } = this.node.getProps();
		if (isAnimationControls(animate)) this.unmountControls = animate.subscribe(this.node);
	}
	/**
	* Subscribe any provided AnimationControls to the component's VisualElement
	*/
	mount() {
		this.updateAnimationControlsSubscription();
	}
	update() {
		const { animate } = this.node.getProps();
		const { animate: prevAnimate } = this.node.prevProps || {};
		if (animate !== prevAnimate) this.updateAnimationControlsSubscription();
	}
	unmount() {
		this.node.animationState.reset();
		this.unmountControls?.();
	}
};
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/animation/exit.mjs
var id = 0;
var ExitAnimationFeature = class extends Feature {
	constructor() {
		super(...arguments);
		this.id = id++;
		this.isExitComplete = false;
	}
	update() {
		if (!this.node.presenceContext) return;
		const { isPresent, onExitComplete } = this.node.presenceContext;
		const { isPresent: prevIsPresent } = this.node.prevPresenceContext || {};
		if (!this.node.animationState || isPresent === prevIsPresent) return;
		if (isPresent && prevIsPresent === false) {
			/**
			* When re-entering, if the exit animation already completed
			* (element is at rest), reset to initial values so the enter
			* animation replays from the correct position.
			*/
			if (this.isExitComplete) {
				const { initial, custom } = this.node.getProps();
				if (typeof initial === "string" || typeof initial === "object" && initial !== null && !Array.isArray(initial)) {
					const resolved = resolveVariant(this.node, initial, custom);
					if (resolved) {
						const { transition, transitionEnd, ...target } = resolved;
						for (const key in target) this.node.getValue(key)?.jump(target[key]);
					}
				}
				this.node.animationState.reset();
				this.node.animationState.animateChanges();
			} else this.node.animationState.setActive("exit", false);
			this.isExitComplete = false;
			return;
		}
		const exitAnimation = this.node.animationState.setActive("exit", !isPresent);
		if (onExitComplete && !isPresent) exitAnimation.then(() => {
			this.isExitComplete = true;
			onExitComplete(this.id);
		});
	}
	mount() {
		const { register, onExitComplete } = this.node.presenceContext || {};
		if (onExitComplete) onExitComplete(this.id);
		if (register) this.unmount = register(this.id);
	}
	unmount() {}
};
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/animations.mjs
var animations = {
	animation: { Feature: AnimationFeature },
	exit: { Feature: ExitAnimationFeature }
};
//#endregion
//#region node_modules/framer-motion/dist/es/events/event-info.mjs
function extractEventInfo(event) {
	return { point: {
		x: event.pageX,
		y: event.pageY
	} };
}
var addPointerInfo = (handler) => (event) => isPrimaryPointer(event) && handler(event, extractEventInfo(event));
//#endregion
//#region node_modules/framer-motion/dist/es/events/add-pointer-event.mjs
function addPointerEvent(target, eventName, handler, options) {
	return addDomEvent(target, eventName, addPointerInfo(handler), options);
}
//#endregion
//#region node_modules/framer-motion/dist/es/utils/get-context-window.mjs
var getContextWindow = ({ current }) => {
	return current ? current.ownerDocument.defaultView : null;
};
//#endregion
//#region node_modules/framer-motion/dist/es/utils/distance.mjs
var distance = (a, b) => Math.abs(a - b);
function distance2D(a, b) {
	const xDelta = distance(a.x, b.x);
	const yDelta = distance(a.y, b.y);
	return Math.sqrt(xDelta ** 2 + yDelta ** 2);
}
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/pan/PanSession.mjs
var overflowStyles = /*#__PURE__*/ new Set(["auto", "scroll"]);
/**
* @internal
*/
var PanSession = class {
	constructor(event, handlers, { transformPagePoint, contextWindow = window, dragSnapToOrigin = false, distanceThreshold = 3, element } = {}) {
		/**
		* @internal
		*/
		this.startEvent = null;
		/**
		* @internal
		*/
		this.lastMoveEvent = null;
		/**
		* @internal
		*/
		this.lastMoveEventInfo = null;
		/**
		* Raw (untransformed) event info, re-transformed each frame
		* so transformPagePoint sees the current parent matrix.
		* @internal
		*/
		this.lastRawMoveEventInfo = null;
		/**
		* @internal
		*/
		this.handlers = {};
		/**
		* @internal
		*/
		this.contextWindow = window;
		/**
		* Scroll positions of scrollable ancestors and window.
		* @internal
		*/
		this.scrollPositions = /* @__PURE__ */ new Map();
		/**
		* Cleanup function for scroll listeners.
		* @internal
		*/
		this.removeScrollListeners = null;
		this.onElementScroll = (event) => {
			this.handleScroll(event.target);
		};
		this.onWindowScroll = () => {
			this.handleScroll(window);
		};
		this.updatePoint = () => {
			if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			if (this.lastRawMoveEventInfo) this.lastMoveEventInfo = transformPoint(this.lastRawMoveEventInfo, this.transformPagePoint);
			const info = getPanInfo(this.lastMoveEventInfo, this.history);
			const isPanStarted = this.startEvent !== null;
			const isDistancePastThreshold = distance2D(info.offset, {
				x: 0,
				y: 0
			}) >= this.distanceThreshold;
			if (!isPanStarted && !isDistancePastThreshold) return;
			const { point } = info;
			const { timestamp } = frameData;
			this.history.push({
				...point,
				timestamp
			});
			const { onStart, onMove } = this.handlers;
			if (!isPanStarted) {
				onStart && onStart(this.lastMoveEvent, info);
				this.startEvent = this.lastMoveEvent;
			}
			onMove && onMove(this.lastMoveEvent, info);
		};
		this.handlePointerMove = (event, info) => {
			this.lastMoveEvent = event;
			this.lastRawMoveEventInfo = info;
			this.lastMoveEventInfo = transformPoint(info, this.transformPagePoint);
			frame.update(this.updatePoint, true);
		};
		this.handlePointerUp = (event, info) => {
			this.end();
			const { onEnd, onSessionEnd, resumeAnimation } = this.handlers;
			if (this.dragSnapToOrigin || !this.startEvent) resumeAnimation && resumeAnimation();
			if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			const panInfo = getPanInfo(event.type === "pointercancel" ? this.lastMoveEventInfo : transformPoint(info, this.transformPagePoint), this.history);
			if (this.startEvent && onEnd) onEnd(event, panInfo);
			onSessionEnd && onSessionEnd(event, panInfo);
		};
		if (!isPrimaryPointer(event)) return;
		this.dragSnapToOrigin = dragSnapToOrigin;
		this.handlers = handlers;
		this.transformPagePoint = transformPagePoint;
		this.distanceThreshold = distanceThreshold;
		this.contextWindow = contextWindow || window;
		const initialInfo = transformPoint(extractEventInfo(event), this.transformPagePoint);
		const { point } = initialInfo;
		const { timestamp } = frameData;
		this.history = [{
			...point,
			timestamp
		}];
		const { onSessionStart } = handlers;
		onSessionStart && onSessionStart(event, getPanInfo(initialInfo, this.history));
		const eventOptions = {
			passive: true,
			capture: true
		};
		this.removeListeners = pipe(addPointerEvent(this.contextWindow, "pointermove", this.handlePointerMove, eventOptions), addPointerEvent(this.contextWindow, "pointerup", this.handlePointerUp, eventOptions), addPointerEvent(this.contextWindow, "pointercancel", this.handlePointerUp, eventOptions));
		if (element) this.startScrollTracking(element);
	}
	/**
	* Start tracking scroll on ancestors and window.
	*/
	startScrollTracking(element) {
		let current = element.parentElement;
		while (current) {
			const style = getComputedStyle(current);
			if (overflowStyles.has(style.overflowX) || overflowStyles.has(style.overflowY)) this.scrollPositions.set(current, {
				x: current.scrollLeft,
				y: current.scrollTop
			});
			current = current.parentElement;
		}
		this.scrollPositions.set(window, {
			x: window.scrollX,
			y: window.scrollY
		});
		window.addEventListener("scroll", this.onElementScroll, { capture: true });
		window.addEventListener("scroll", this.onWindowScroll);
		this.removeScrollListeners = () => {
			window.removeEventListener("scroll", this.onElementScroll, { capture: true });
			window.removeEventListener("scroll", this.onWindowScroll);
		};
	}
	/**
	* Handle scroll compensation during drag.
	*
	* For element scroll: adjusts history origin since pageX/pageY doesn't change.
	* For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
	*/
	handleScroll(target) {
		const initial = this.scrollPositions.get(target);
		if (!initial) return;
		const isWindow = target === window;
		const current = isWindow ? {
			x: window.scrollX,
			y: window.scrollY
		} : {
			x: target.scrollLeft,
			y: target.scrollTop
		};
		const delta = {
			x: current.x - initial.x,
			y: current.y - initial.y
		};
		if (delta.x === 0 && delta.y === 0) return;
		if (isWindow) {
			if (this.lastMoveEventInfo) {
				this.lastMoveEventInfo.point.x += delta.x;
				this.lastMoveEventInfo.point.y += delta.y;
			}
		} else if (this.history.length > 0) {
			this.history[0].x -= delta.x;
			this.history[0].y -= delta.y;
		}
		this.scrollPositions.set(target, current);
		frame.update(this.updatePoint, true);
	}
	updateHandlers(handlers) {
		this.handlers = handlers;
	}
	end() {
		this.removeListeners && this.removeListeners();
		this.removeScrollListeners && this.removeScrollListeners();
		this.scrollPositions.clear();
		cancelFrame(this.updatePoint);
	}
};
function transformPoint(info, transformPagePoint) {
	return transformPagePoint ? { point: transformPagePoint(info.point) } : info;
}
function subtractPoint(a, b) {
	return {
		x: a.x - b.x,
		y: a.y - b.y
	};
}
function getPanInfo({ point }, history) {
	return {
		point,
		delta: subtractPoint(point, lastDevicePoint(history)),
		offset: subtractPoint(point, startDevicePoint(history)),
		velocity: getVelocity(history, .1)
	};
}
function startDevicePoint(history) {
	return history[0];
}
function lastDevicePoint(history) {
	return history[history.length - 1];
}
function getVelocity(history, timeDelta) {
	if (history.length < 2) return {
		x: 0,
		y: 0
	};
	let i = history.length - 1;
	let timestampedPoint = null;
	const lastPoint = lastDevicePoint(history);
	while (i >= 0) {
		timestampedPoint = history[i];
		if (lastPoint.timestamp - timestampedPoint.timestamp > /* @__PURE__ */ secondsToMilliseconds(timeDelta)) break;
		i--;
	}
	if (!timestampedPoint) return {
		x: 0,
		y: 0
	};
	/**
	* If the selected point is the pointer-down origin (history[0]),
	* there are better movement points available, and the time gap
	* is suspiciously large (>2x timeDelta), use the next point instead.
	* This prevents stale pointer-down points from diluting velocity
	* in hold-then-flick gestures.
	*/
	if (timestampedPoint === history[0] && history.length > 2 && lastPoint.timestamp - timestampedPoint.timestamp > /* @__PURE__ */ secondsToMilliseconds(timeDelta) * 2) timestampedPoint = history[1];
	const time = /* @__PURE__ */ millisecondsToSeconds(lastPoint.timestamp - timestampedPoint.timestamp);
	if (time === 0) return {
		x: 0,
		y: 0
	};
	const currentVelocity = {
		x: (lastPoint.x - timestampedPoint.x) / time,
		y: (lastPoint.y - timestampedPoint.y) / time
	};
	if (currentVelocity.x === Infinity) currentVelocity.x = 0;
	if (currentVelocity.y === Infinity) currentVelocity.y = 0;
	return currentVelocity;
}
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/drag/utils/constraints.mjs
/**
* Apply constraints to a point. These constraints are both physical along an
* axis, and an elastic factor that determines how much to constrain the point
* by if it does lie outside the defined parameters.
*/
function applyConstraints(point, { min, max }, elastic) {
	if (min !== void 0 && point < min) point = elastic ? mixNumber$1(min, point, elastic.min) : Math.max(point, min);
	else if (max !== void 0 && point > max) point = elastic ? mixNumber$1(max, point, elastic.max) : Math.min(point, max);
	return point;
}
/**
* Calculate constraints in terms of the viewport when defined relatively to the
* measured axis. This is measured from the nearest edge, so a max constraint of 200
* on an axis with a max value of 300 would return a constraint of 500 - axis length
*/
function calcRelativeAxisConstraints(axis, min, max) {
	return {
		min: min !== void 0 ? axis.min + min : void 0,
		max: max !== void 0 ? axis.max + max - (axis.max - axis.min) : void 0
	};
}
/**
* Calculate constraints in terms of the viewport when
* defined relatively to the measured bounding box.
*/
function calcRelativeConstraints(layoutBox, { top, left, bottom, right }) {
	return {
		x: calcRelativeAxisConstraints(layoutBox.x, left, right),
		y: calcRelativeAxisConstraints(layoutBox.y, top, bottom)
	};
}
/**
* Calculate viewport constraints when defined as another viewport-relative axis
*/
function calcViewportAxisConstraints(layoutAxis, constraintsAxis) {
	let min = constraintsAxis.min - layoutAxis.min;
	let max = constraintsAxis.max - layoutAxis.max;
	if (constraintsAxis.max - constraintsAxis.min < layoutAxis.max - layoutAxis.min) [min, max] = [max, min];
	return {
		min,
		max
	};
}
/**
* Calculate viewport constraints when defined as another viewport-relative box
*/
function calcViewportConstraints(layoutBox, constraintsBox) {
	return {
		x: calcViewportAxisConstraints(layoutBox.x, constraintsBox.x),
		y: calcViewportAxisConstraints(layoutBox.y, constraintsBox.y)
	};
}
/**
* Calculate a transform origin relative to the source axis, between 0-1, that results
* in an asthetically pleasing scale/transform needed to project from source to target.
*/
function calcOrigin(source, target) {
	let origin = .5;
	const sourceLength = calcLength(source);
	const targetLength = calcLength(target);
	if (targetLength > sourceLength) origin = /* @__PURE__ */ progress(target.min, target.max - sourceLength, source.min);
	else if (sourceLength > targetLength) origin = /* @__PURE__ */ progress(source.min, source.max - targetLength, target.min);
	return clamp(0, 1, origin);
}
/**
* Rebase the calculated viewport constraints relative to the layout.min point.
*/
function rebaseAxisConstraints(layout, constraints) {
	const relativeConstraints = {};
	if (constraints.min !== void 0) relativeConstraints.min = constraints.min - layout.min;
	if (constraints.max !== void 0) relativeConstraints.max = constraints.max - layout.min;
	return relativeConstraints;
}
var defaultElastic = .35;
/**
* Accepts a dragElastic prop and returns resolved elastic values for each axis.
*/
function resolveDragElastic(dragElastic = defaultElastic) {
	if (dragElastic === false) dragElastic = 0;
	else if (dragElastic === true) dragElastic = defaultElastic;
	return {
		x: resolveAxisElastic(dragElastic, "left", "right"),
		y: resolveAxisElastic(dragElastic, "top", "bottom")
	};
}
function resolveAxisElastic(dragElastic, minLabel, maxLabel) {
	return {
		min: resolvePointElastic(dragElastic, minLabel),
		max: resolvePointElastic(dragElastic, maxLabel)
	};
}
function resolvePointElastic(dragElastic, label) {
	return typeof dragElastic === "number" ? dragElastic : dragElastic[label] || 0;
}
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/drag/VisualElementDragControls.mjs
var elementDragControls = /* @__PURE__ */ new WeakMap();
var VisualElementDragControls = class {
	constructor(visualElement) {
		this.openDragLock = null;
		this.isDragging = false;
		this.currentDirection = null;
		this.originPoint = {
			x: 0,
			y: 0
		};
		/**
		* The permitted boundaries of travel, in pixels.
		*/
		this.constraints = false;
		this.hasMutatedConstraints = false;
		/**
		* The per-axis resolved elastic values.
		*/
		this.elastic = createBox();
		/**
		* The latest pointer event. Used as fallback when the `cancel` and `stop` functions are called without arguments.
		*/
		this.latestPointerEvent = null;
		/**
		* The latest pan info. Used as fallback when the `cancel` and `stop` functions are called without arguments.
		*/
		this.latestPanInfo = null;
		this.visualElement = visualElement;
	}
	start(originEvent, { snapToCursor = false, distanceThreshold } = {}) {
		/**
		* Don't start dragging if this component is exiting
		*/
		const { presenceContext } = this.visualElement;
		if (presenceContext && presenceContext.isPresent === false) return;
		const onSessionStart = (event) => {
			if (snapToCursor) this.snapToCursor(extractEventInfo(event).point);
			this.stopAnimation();
		};
		const onStart = (event, info) => {
			const { drag, dragPropagation, onDragStart } = this.getProps();
			if (drag && !dragPropagation) {
				if (this.openDragLock) this.openDragLock();
				this.openDragLock = setDragLock(drag);
				if (!this.openDragLock) return;
			}
			this.latestPointerEvent = event;
			this.latestPanInfo = info;
			this.isDragging = true;
			this.currentDirection = null;
			this.resolveConstraints();
			if (this.visualElement.projection) {
				this.visualElement.projection.isAnimationBlocked = true;
				this.visualElement.projection.target = void 0;
			}
			/**
			* Record gesture origin and pointer offset
			*/
			eachAxis((axis) => {
				let current = this.getAxisMotionValue(axis).get() || 0;
				/**
				* If the MotionValue is a percentage value convert to px
				*/
				if (percent.test(current)) {
					const { projection } = this.visualElement;
					if (projection && projection.layout) {
						const measuredAxis = projection.layout.layoutBox[axis];
						if (measuredAxis) current = calcLength(measuredAxis) * (parseFloat(current) / 100);
					}
				}
				this.originPoint[axis] = current;
			});
			if (onDragStart) frame.update(() => onDragStart(event, info), false, true);
			addValueToWillChange(this.visualElement, "transform");
			const { animationState } = this.visualElement;
			animationState && animationState.setActive("whileDrag", true);
		};
		const onMove = (event, info) => {
			this.latestPointerEvent = event;
			this.latestPanInfo = info;
			const { dragPropagation, dragDirectionLock, onDirectionLock, onDrag } = this.getProps();
			if (!dragPropagation && !this.openDragLock) return;
			const { offset } = info;
			if (dragDirectionLock && this.currentDirection === null) {
				this.currentDirection = getCurrentDirection(offset);
				if (this.currentDirection !== null) onDirectionLock && onDirectionLock(this.currentDirection);
				return;
			}
			this.updateAxis("x", info.point, offset);
			this.updateAxis("y", info.point, offset);
			/**
			* Ideally we would leave the renderer to fire naturally at the end of
			* this frame but if the element is about to change layout as the result
			* of a re-render we want to ensure the browser can read the latest
			* bounding box to ensure the pointer and element don't fall out of sync.
			*/
			this.visualElement.render();
			/**
			* This must fire after the render call as it might trigger a state
			* change which itself might trigger a layout update.
			*/
			if (onDrag) frame.update(() => onDrag(event, info), false, true);
		};
		const onSessionEnd = (event, info) => {
			this.latestPointerEvent = event;
			this.latestPanInfo = info;
			this.stop(event, info);
			this.latestPointerEvent = null;
			this.latestPanInfo = null;
		};
		const resumeAnimation = () => {
			const { dragSnapToOrigin: snap } = this.getProps();
			if (snap || this.constraints) this.startAnimation({
				x: 0,
				y: 0
			});
		};
		const { dragSnapToOrigin } = this.getProps();
		this.panSession = new PanSession(originEvent, {
			onSessionStart,
			onStart,
			onMove,
			onSessionEnd,
			resumeAnimation
		}, {
			transformPagePoint: this.visualElement.getTransformPagePoint(),
			dragSnapToOrigin,
			distanceThreshold,
			contextWindow: getContextWindow(this.visualElement),
			element: this.visualElement.current
		});
	}
	/**
	* @internal
	*/
	stop(event, panInfo) {
		const finalEvent = event || this.latestPointerEvent;
		const finalPanInfo = panInfo || this.latestPanInfo;
		const isDragging = this.isDragging;
		this.cancel();
		if (!isDragging || !finalPanInfo || !finalEvent) return;
		const { velocity } = finalPanInfo;
		this.startAnimation(velocity);
		const { onDragEnd } = this.getProps();
		if (onDragEnd) frame.postRender(() => onDragEnd(finalEvent, finalPanInfo));
	}
	/**
	* @internal
	*/
	cancel() {
		this.isDragging = false;
		const { projection, animationState } = this.visualElement;
		if (projection) projection.isAnimationBlocked = false;
		this.endPanSession();
		const { dragPropagation } = this.getProps();
		if (!dragPropagation && this.openDragLock) {
			this.openDragLock();
			this.openDragLock = null;
		}
		animationState && animationState.setActive("whileDrag", false);
	}
	/**
	* Clean up the pan session without modifying other drag state.
	* This is used during unmount to ensure event listeners are removed
	* without affecting projection animations or drag locks.
	* @internal
	*/
	endPanSession() {
		this.panSession && this.panSession.end();
		this.panSession = void 0;
	}
	updateAxis(axis, _point, offset) {
		const { drag } = this.getProps();
		if (!offset || !shouldDrag(axis, drag, this.currentDirection)) return;
		const axisValue = this.getAxisMotionValue(axis);
		let next = this.originPoint[axis] + offset[axis];
		if (this.constraints && this.constraints[axis]) next = applyConstraints(next, this.constraints[axis], this.elastic[axis]);
		axisValue.set(next);
	}
	resolveConstraints() {
		const { dragConstraints, dragElastic } = this.getProps();
		const layout = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(false) : this.visualElement.projection?.layout;
		const prevConstraints = this.constraints;
		if (dragConstraints && isRefObject(dragConstraints)) {
			if (!this.constraints) this.constraints = this.resolveRefConstraints();
		} else if (dragConstraints && layout) this.constraints = calcRelativeConstraints(layout.layoutBox, dragConstraints);
		else this.constraints = false;
		this.elastic = resolveDragElastic(dragElastic);
		/**
		* If we're outputting to external MotionValues, we want to rebase the measured constraints
		* from viewport-relative to component-relative. This only applies to relative (non-ref)
		* constraints, as ref-based constraints from calcViewportConstraints are already in the
		* correct coordinate space for the motion value transform offset.
		*/
		if (prevConstraints !== this.constraints && !isRefObject(dragConstraints) && layout && this.constraints && !this.hasMutatedConstraints) eachAxis((axis) => {
			if (this.constraints !== false && this.getAxisMotionValue(axis)) this.constraints[axis] = rebaseAxisConstraints(layout.layoutBox[axis], this.constraints[axis]);
		});
	}
	resolveRefConstraints() {
		const { dragConstraints: constraints, onMeasureDragConstraints } = this.getProps();
		if (!constraints || !isRefObject(constraints)) return false;
		const constraintsElement = constraints.current;
		const { projection } = this.visualElement;
		if (!projection || !projection.layout) return false;
		/**
		* Refresh the root scroll offset so the constraint's viewport box
		* translates to correct page coordinates. The scroll captured at
		* drag mount can be stale if the document was scrolled afterwards —
		* e.g. via the browser restoring scroll on refresh, or an ancestor
		* layout effect running after this element's mount (#2829).
		*
		* Clear the cached scroll first so `updateScroll` bypasses its
		* per-animationId cache and re-reads the live value.
		*/
		if (projection.root) {
			projection.root.scroll = void 0;
			projection.root.updateScroll();
		}
		const constraintsBox = measurePageBox(constraintsElement, projection.root, this.visualElement.getTransformPagePoint());
		let measuredConstraints = calcViewportConstraints(projection.layout.layoutBox, constraintsBox);
		/**
		* If there's an onMeasureDragConstraints listener we call it and
		* if different constraints are returned, set constraints to that
		*/
		if (onMeasureDragConstraints) {
			const userConstraints = onMeasureDragConstraints(convertBoxToBoundingBox(measuredConstraints));
			this.hasMutatedConstraints = !!userConstraints;
			if (userConstraints) measuredConstraints = convertBoundingBoxToBox(userConstraints);
		}
		return measuredConstraints;
	}
	startAnimation(velocity) {
		const { drag, dragMomentum, dragElastic, dragTransition, dragSnapToOrigin, onDragTransitionEnd } = this.getProps();
		const constraints = this.constraints || {};
		const momentumAnimations = eachAxis((axis) => {
			if (!shouldDrag(axis, drag, this.currentDirection)) return;
			let transition = constraints && constraints[axis] || {};
			if (dragSnapToOrigin === true || dragSnapToOrigin === axis) transition = {
				min: 0,
				max: 0
			};
			/**
			* Overdamp the boundary spring if `dragElastic` is disabled. There's still a frame
			* of spring animations so we should look into adding a disable spring option to `inertia`.
			* We could do something here where we affect the `bounceStiffness` and `bounceDamping`
			* using the value of `dragElastic`.
			*/
			const bounceStiffness = dragElastic ? 200 : 1e6;
			const bounceDamping = dragElastic ? 40 : 1e7;
			const inertia = {
				type: "inertia",
				velocity: dragMomentum ? velocity[axis] : 0,
				bounceStiffness,
				bounceDamping,
				timeConstant: 750,
				restDelta: 1,
				restSpeed: 10,
				...dragTransition,
				...transition
			};
			return this.startAxisValueAnimation(axis, inertia);
		});
		return Promise.all(momentumAnimations).then(onDragTransitionEnd);
	}
	startAxisValueAnimation(axis, transition) {
		const axisValue = this.getAxisMotionValue(axis);
		addValueToWillChange(this.visualElement, axis);
		return axisValue.start(animateMotionValue(axis, axisValue, 0, transition, this.visualElement, false));
	}
	stopAnimation() {
		eachAxis((axis) => this.getAxisMotionValue(axis).stop());
	}
	/**
	* Drag works differently depending on which props are provided.
	*
	* - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
	* - Otherwise, we apply the delta to the x/y motion values.
	*/
	getAxisMotionValue(axis) {
		const dragKey = `_drag${axis.toUpperCase()}`;
		const externalMotionValue = this.visualElement.getProps()[dragKey];
		return externalMotionValue ? externalMotionValue : this.visualElement.getValue(axis, this.visualElement.latestValues[axis] ?? 0);
	}
	snapToCursor(point) {
		eachAxis((axis) => {
			const { drag } = this.getProps();
			if (!shouldDrag(axis, drag, this.currentDirection)) return;
			const { projection } = this.visualElement;
			const axisValue = this.getAxisMotionValue(axis);
			if (projection && projection.layout) {
				const { min, max } = projection.layout.layoutBox[axis];
				/**
				* The layout measurement includes the current transform value,
				* so we need to add it back to get the correct snap position.
				* This fixes an issue where elements with initial coordinates
				* would snap to the wrong position on the first drag.
				*/
				const current = axisValue.get() || 0;
				axisValue.set(point[axis] - mixNumber$1(min, max, .5) + current);
			}
		});
	}
	/**
	* When the viewport resizes we want to check if the measured constraints
	* have changed and, if so, reposition the element within those new constraints
	* relative to where it was before the resize.
	*/
	scalePositionWithinConstraints() {
		if (!this.visualElement.current) return;
		const { drag, dragConstraints } = this.getProps();
		const { projection } = this.visualElement;
		if (!isRefObject(dragConstraints) || !projection || !this.constraints) return;
		/**
		* Stop current animations as there can be visual glitching if we try to do
		* this mid-animation
		*/
		this.stopAnimation();
		/**
		* Record the relative position of the dragged element relative to the
		* constraints box and save as a progress value.
		*/
		const boxProgress = {
			x: 0,
			y: 0
		};
		eachAxis((axis) => {
			const axisValue = this.getAxisMotionValue(axis);
			if (axisValue && this.constraints !== false) {
				const latest = axisValue.get();
				boxProgress[axis] = calcOrigin({
					min: latest,
					max: latest
				}, this.constraints[axis]);
			}
		});
		/**
		* Update the layout of this element and resolve the latest drag constraints
		*/
		const { transformTemplate } = this.visualElement.getProps();
		this.visualElement.current.style.transform = transformTemplate ? transformTemplate({}, "") : "none";
		projection.root && projection.root.updateScroll();
		projection.updateLayout();
		/**
		* Reset constraints so resolveConstraints() will recalculate them
		* with the freshly measured layout rather than returning the cached value.
		*/
		this.constraints = false;
		this.resolveConstraints();
		/**
		* For each axis, calculate the current progress of the layout axis
		* within the new constraints.
		*/
		eachAxis((axis) => {
			if (!shouldDrag(axis, drag, null)) return;
			/**
			* Calculate a new transform based on the previous box progress
			*/
			const axisValue = this.getAxisMotionValue(axis);
			const { min, max } = this.constraints[axis];
			axisValue.set(mixNumber$1(min, max, boxProgress[axis]));
		});
		/**
		* Flush the updated transform to the DOM synchronously to prevent
		* a visual flash at the element's CSS layout position (0,0) when
		* the transform was stripped for measurement.
		*/
		this.visualElement.render();
	}
	addListeners() {
		if (!this.visualElement.current) return;
		elementDragControls.set(this.visualElement, this);
		const element = this.visualElement.current;
		/**
		* Attach a pointerdown event listener on this DOM element to initiate drag tracking.
		*/
		const stopPointerListener = addPointerEvent(element, "pointerdown", (event) => {
			const { drag, dragListener = true } = this.getProps();
			const target = event.target;
			/**
			* Only block drag if clicking on a text input child element
			* (input, textarea, select, contenteditable) where users might
			* want to select text or interact with the control.
			*
			* Buttons and links don't block drag since they don't have
			* click-and-move actions of their own.
			*/
			const isClickingTextInputChild = target !== element && isElementTextInput(target);
			if (drag && dragListener && !isClickingTextInputChild) this.start(event);
		});
		/**
		* If using ref-based constraints, observe both the draggable element
		* and the constraint container for size changes via ResizeObserver.
		* Setup is deferred because dragConstraints.current is null when
		* addListeners first runs (React hasn't committed the ref yet).
		*/
		let stopResizeObservers;
		const measureDragConstraints = () => {
			const { dragConstraints } = this.getProps();
			if (isRefObject(dragConstraints) && dragConstraints.current) {
				this.constraints = this.resolveRefConstraints();
				if (!stopResizeObservers) stopResizeObservers = startResizeObservers(element, dragConstraints.current, () => this.scalePositionWithinConstraints());
			}
		};
		const { projection } = this.visualElement;
		const stopMeasureLayoutListener = projection.addEventListener("measure", measureDragConstraints);
		if (projection && !projection.layout) {
			projection.root && projection.root.updateScroll();
			projection.updateLayout();
		}
		frame.read(measureDragConstraints);
		/**
		* Attach a window resize listener to scale the draggable target within its defined
		* constraints as the window resizes.
		*/
		const stopResizeListener = addDomEvent(window, "resize", () => this.scalePositionWithinConstraints());
		/**
		* If the element's layout changes, calculate the delta and apply that to
		* the drag gesture's origin point.
		*/
		const stopLayoutUpdateListener = projection.addEventListener("didUpdate", (({ delta, hasLayoutChanged }) => {
			if (this.isDragging && hasLayoutChanged) {
				eachAxis((axis) => {
					const motionValue = this.getAxisMotionValue(axis);
					if (!motionValue) return;
					this.originPoint[axis] += delta[axis].translate;
					motionValue.set(motionValue.get() + delta[axis].translate);
				});
				this.visualElement.render();
			}
		}));
		return () => {
			stopResizeListener();
			stopPointerListener();
			stopMeasureLayoutListener();
			stopLayoutUpdateListener && stopLayoutUpdateListener();
			stopResizeObservers && stopResizeObservers();
		};
	}
	getProps() {
		const props = this.visualElement.getProps();
		const { drag = false, dragDirectionLock = false, dragPropagation = false, dragConstraints = false, dragElastic = defaultElastic, dragMomentum = true } = props;
		return {
			...props,
			drag,
			dragDirectionLock,
			dragPropagation,
			dragConstraints,
			dragElastic,
			dragMomentum
		};
	}
};
function skipFirstCall(callback) {
	let isFirst = true;
	return () => {
		if (isFirst) {
			isFirst = false;
			return;
		}
		callback();
	};
}
function startResizeObservers(element, constraintsElement, onResize) {
	const stopElement = resize(element, skipFirstCall(onResize));
	const stopContainer = resize(constraintsElement, skipFirstCall(onResize));
	return () => {
		stopElement();
		stopContainer();
	};
}
function shouldDrag(direction, drag, currentDirection) {
	return (drag === true || drag === direction) && (currentDirection === null || currentDirection === direction);
}
/**
* Based on an x/y offset determine the current drag direction. If both axis' offsets are lower
* than the provided threshold, return `null`.
*
* @param offset - The x/y offset from origin.
* @param lockThreshold - (Optional) - the minimum absolute offset before we can determine a drag direction.
*/
function getCurrentDirection(offset, lockThreshold = 10) {
	let direction = null;
	if (Math.abs(offset.y) > lockThreshold) direction = "y";
	else if (Math.abs(offset.x) > lockThreshold) direction = "x";
	return direction;
}
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/drag/index.mjs
var DragGesture = class extends Feature {
	constructor(node) {
		super(node);
		this.removeGroupControls = noop;
		this.removeListeners = noop;
		this.controls = new VisualElementDragControls(node);
	}
	mount() {
		const { dragControls } = this.node.getProps();
		if (dragControls) this.removeGroupControls = dragControls.subscribe(this.controls);
		this.removeListeners = this.controls.addListeners() || noop;
	}
	update() {
		const { dragControls } = this.node.getProps();
		const { dragControls: prevDragControls } = this.node.prevProps || {};
		if (dragControls !== prevDragControls) {
			this.removeGroupControls();
			if (dragControls) this.removeGroupControls = dragControls.subscribe(this.controls);
		}
	}
	unmount() {
		this.removeGroupControls();
		this.removeListeners();
		/**
		* In React 19, during list reorder reconciliation, components may
		* briefly unmount and remount while the drag is still active. If we're
		* actively dragging, we should NOT end the pan session - it will
		* continue tracking pointer events via its window-level listeners.
		*
		* The pan session will be properly cleaned up when:
		* 1. The drag ends naturally (pointerup/pointercancel)
		* 2. The component is truly removed from the DOM
		*/
		if (!this.controls.isDragging) this.controls.endPanSession();
	}
};
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/pan/index.mjs
var asyncHandler = (handler) => (event, info) => {
	if (handler) frame.update(() => handler(event, info), false, true);
};
var PanGesture = class extends Feature {
	constructor() {
		super(...arguments);
		this.removePointerDownListener = noop;
	}
	onPointerDown(pointerDownEvent) {
		this.session = new PanSession(pointerDownEvent, this.createPanHandlers(), {
			transformPagePoint: this.node.getTransformPagePoint(),
			contextWindow: getContextWindow(this.node)
		});
	}
	createPanHandlers() {
		const { onPanSessionStart, onPanStart, onPan, onPanEnd } = this.node.getProps();
		return {
			onSessionStart: asyncHandler(onPanSessionStart),
			onStart: asyncHandler(onPanStart),
			onMove: asyncHandler(onPan),
			onEnd: (event, info) => {
				delete this.session;
				if (onPanEnd) frame.postRender(() => onPanEnd(event, info));
			}
		};
	}
	mount() {
		this.removePointerDownListener = addPointerEvent(this.node.current, "pointerdown", (event) => this.onPointerDown(event));
	}
	update() {
		this.session && this.session.updateHandlers(this.createPanHandlers());
	}
	unmount() {
		this.removePointerDownListener();
		this.session && this.session.end();
	}
};
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/layout/MeasureLayout.mjs
/**
* Track whether we've taken any snapshots yet. If not,
* we can safely skip notification of didUpdate.
*
* Difficult to capture in a test but to prevent flickering
* we must set this to true either on update or unmount.
* Running `next-env/layout-id` in Safari will show this behaviour if broken.
*/
var hasTakenAnySnapshot = false;
var MeasureLayoutWithContext = class extends import_react.Component {
	/**
	* This only mounts projection nodes for components that
	* need measuring, we might want to do it for all components
	* in order to incorporate transforms
	*/
	componentDidMount() {
		const { visualElement, layoutGroup, switchLayoutGroup, layoutId } = this.props;
		const { projection } = visualElement;
		if (projection) {
			if (layoutGroup.group) layoutGroup.group.add(projection);
			if (switchLayoutGroup && switchLayoutGroup.register && layoutId) switchLayoutGroup.register(projection);
			if (hasTakenAnySnapshot) projection.root.didUpdate();
			projection.addEventListener("animationComplete", () => {
				this.safeToRemove();
			});
			projection.setOptions({
				...projection.options,
				layoutDependency: this.props.layoutDependency,
				onExitComplete: () => this.safeToRemove()
			});
		}
		globalProjectionState.hasEverUpdated = true;
	}
	getSnapshotBeforeUpdate(prevProps) {
		const { layoutDependency, visualElement, drag, isPresent } = this.props;
		const { projection } = visualElement;
		if (!projection) return null;
		/**
		* TODO: We use this data in relegate to determine whether to
		* promote a previous element. There's no guarantee its presence data
		* will have updated by this point - if a bug like this arises it will
		* have to be that we markForRelegation and then find a new lead some other way,
		* perhaps in didUpdate
		*/
		projection.isPresent = isPresent;
		if (prevProps.layoutDependency !== layoutDependency) projection.setOptions({
			...projection.options,
			layoutDependency
		});
		hasTakenAnySnapshot = true;
		if (drag || prevProps.layoutDependency !== layoutDependency || layoutDependency === void 0 || prevProps.isPresent !== isPresent) projection.willUpdate();
		else this.safeToRemove();
		if (prevProps.isPresent !== isPresent) {
			if (isPresent) projection.promote();
			else if (!projection.relegate())
 /**
			* If there's another stack member taking over from this one,
			* it's in charge of the exit animation and therefore should
			* be in charge of the safe to remove. Otherwise we call it here.
			*/
			frame.postRender(() => {
				const stack = projection.getStack();
				if (!stack || !stack.members.length) this.safeToRemove();
			});
		}
		return null;
	}
	componentDidUpdate() {
		const { visualElement, layoutAnchor } = this.props;
		const { projection } = visualElement;
		if (projection) {
			projection.options.layoutAnchor = layoutAnchor;
			projection.root.didUpdate();
			microtask.postRender(() => {
				if (!projection.currentAnimation && projection.isLead()) this.safeToRemove();
			});
		}
	}
	componentWillUnmount() {
		const { visualElement, layoutGroup, switchLayoutGroup: promoteContext } = this.props;
		const { projection } = visualElement;
		hasTakenAnySnapshot = true;
		if (projection) {
			projection.scheduleCheckAfterUnmount();
			if (layoutGroup && layoutGroup.group) layoutGroup.group.remove(projection);
			if (promoteContext && promoteContext.deregister) promoteContext.deregister(projection);
		}
	}
	safeToRemove() {
		const { safeToRemove } = this.props;
		safeToRemove && safeToRemove();
	}
	render() {
		return null;
	}
};
function MeasureLayout(props) {
	const [isPresent, safeToRemove] = usePresence();
	const layoutGroup = (0, import_react.useContext)(LayoutGroupContext);
	return (0, import_jsx_runtime.jsx)(MeasureLayoutWithContext, {
		...props,
		layoutGroup,
		switchLayoutGroup: (0, import_react.useContext)(SwitchLayoutGroupContext),
		isPresent,
		safeToRemove
	});
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/drag.mjs
var drag = {
	pan: { Feature: PanGesture },
	drag: {
		Feature: DragGesture,
		ProjectionNode: HTMLProjectionNode,
		MeasureLayout
	}
};
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/hover.mjs
function handleHoverEvent(node, event, lifecycle) {
	const { props } = node;
	if (node.animationState && props.whileHover) node.animationState.setActive("whileHover", lifecycle === "Start");
	const callback = props["onHover" + lifecycle];
	if (callback) frame.postRender(() => callback(event, extractEventInfo(event)));
}
var HoverGesture = class extends Feature {
	mount() {
		const { current } = this.node;
		if (!current) return;
		this.unmount = hover(current, (_element, startEvent) => {
			handleHoverEvent(this.node, startEvent, "Start");
			return (endEvent) => handleHoverEvent(this.node, endEvent, "End");
		});
	}
	unmount() {}
};
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/focus.mjs
var FocusGesture = class extends Feature {
	constructor() {
		super(...arguments);
		this.isActive = false;
	}
	onFocus() {
		let isFocusVisible = false;
		/**
		* If this element doesn't match focus-visible then don't
		* apply whileHover. But, if matches throws that focus-visible
		* is not a valid selector then in that browser outline styles will be applied
		* to the element by default and we want to match that behaviour with whileFocus.
		*/
		try {
			isFocusVisible = this.node.current.matches(":focus-visible");
		} catch (e) {
			isFocusVisible = true;
		}
		if (!isFocusVisible || !this.node.animationState) return;
		this.node.animationState.setActive("whileFocus", true);
		this.isActive = true;
	}
	onBlur() {
		if (!this.isActive || !this.node.animationState) return;
		this.node.animationState.setActive("whileFocus", false);
		this.isActive = false;
	}
	mount() {
		this.unmount = pipe(addDomEvent(this.node.current, "focus", () => this.onFocus()), addDomEvent(this.node.current, "blur", () => this.onBlur()));
	}
	unmount() {}
};
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/press.mjs
function handlePressEvent(node, event, lifecycle) {
	const { props } = node;
	if (node.current instanceof HTMLButtonElement && node.current.disabled) return;
	if (node.animationState && props.whileTap) node.animationState.setActive("whileTap", lifecycle === "Start");
	const callback = props["onTap" + (lifecycle === "End" ? "" : lifecycle)];
	if (callback) frame.postRender(() => callback(event, extractEventInfo(event)));
}
var PressGesture = class extends Feature {
	mount() {
		const { current } = this.node;
		if (!current) return;
		const { globalTapTarget, propagate } = this.node.props;
		this.unmount = press(current, (_element, startEvent) => {
			handlePressEvent(this.node, startEvent, "Start");
			return (endEvent, { success }) => handlePressEvent(this.node, endEvent, success ? "End" : "Cancel");
		}, {
			useGlobalTarget: globalTapTarget,
			stopPropagation: propagate?.tap === false
		});
	}
	unmount() {}
};
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/viewport/observers.mjs
/**
* Map an IntersectionHandler callback to an element. We only ever make one handler for one
* element, so even though these handlers might all be triggered by different
* observers, we can keep them in the same map.
*/
var observerCallbacks = /* @__PURE__ */ new WeakMap();
/**
* Multiple observers can be created for multiple element/document roots. Each with
* different settings. So here we store dictionaries of observers to each root,
* using serialised settings (threshold/margin) as lookup keys.
*/
var observers = /* @__PURE__ */ new WeakMap();
var fireObserverCallback = (entry) => {
	const callback = observerCallbacks.get(entry.target);
	callback && callback(entry);
};
var fireAllObserverCallbacks = (entries) => {
	entries.forEach(fireObserverCallback);
};
function initIntersectionObserver({ root, ...options }) {
	const lookupRoot = root || document;
	/**
	* If we don't have an observer lookup map for this root, create one.
	*/
	if (!observers.has(lookupRoot)) observers.set(lookupRoot, {});
	const rootObservers = observers.get(lookupRoot);
	const key = JSON.stringify(options);
	/**
	* If we don't have an observer for this combination of root and settings,
	* create one.
	*/
	if (!rootObservers[key]) rootObservers[key] = new IntersectionObserver(fireAllObserverCallbacks, {
		root,
		...options
	});
	return rootObservers[key];
}
function observeIntersection(element, options, callback) {
	const rootInteresectionObserver = initIntersectionObserver(options);
	observerCallbacks.set(element, callback);
	rootInteresectionObserver.observe(element);
	return () => {
		observerCallbacks.delete(element);
		rootInteresectionObserver.unobserve(element);
	};
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/viewport/index.mjs
var thresholdNames = {
	some: 0,
	all: 1
};
var InViewFeature = class extends Feature {
	constructor() {
		super(...arguments);
		this.hasEnteredView = false;
		this.isInView = false;
	}
	startObserver() {
		this.stopObserver?.();
		const { viewport = {} } = this.node.getProps();
		const { root, margin: rootMargin, amount = "some", once } = viewport;
		const options = {
			root: root ? root.current : void 0,
			rootMargin,
			threshold: typeof amount === "number" ? amount : thresholdNames[amount]
		};
		const onIntersectionUpdate = (entry) => {
			const { isIntersecting } = entry;
			/**
			* If there's been no change in the viewport state, early return.
			*/
			if (this.isInView === isIntersecting) return;
			this.isInView = isIntersecting;
			/**
			* Handle hasEnteredView. If this is only meant to run once, and
			* element isn't visible, early return. Otherwise set hasEnteredView to true.
			*/
			if (once && !isIntersecting && this.hasEnteredView) return;
			else if (isIntersecting) this.hasEnteredView = true;
			if (this.node.animationState) this.node.animationState.setActive("whileInView", isIntersecting);
			/**
			* Use the latest committed props rather than the ones in scope
			* when this observer is created
			*/
			const { onViewportEnter, onViewportLeave } = this.node.getProps();
			const callback = isIntersecting ? onViewportEnter : onViewportLeave;
			callback && callback(entry);
		};
		this.stopObserver = observeIntersection(this.node.current, options, onIntersectionUpdate);
	}
	mount() {
		this.startObserver();
	}
	update() {
		if (typeof IntersectionObserver === "undefined") return;
		const { props, prevProps } = this.node;
		if ([
			"amount",
			"margin",
			"root"
		].some(hasViewportOptionChanged(props, prevProps))) this.startObserver();
	}
	unmount() {
		this.stopObserver?.();
		this.hasEnteredView = false;
		this.isInView = false;
	}
};
function hasViewportOptionChanged({ viewport = {} }, { viewport: prevViewport = {} } = {}) {
	return (name) => viewport[name] !== prevViewport[name];
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/gestures.mjs
var gestureAnimations = {
	inView: { Feature: InViewFeature },
	tap: { Feature: PressGesture },
	focus: { Feature: FocusGesture },
	hover: { Feature: HoverGesture }
};
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/layout.mjs
var layout = { layout: {
	ProjectionNode: HTMLProjectionNode,
	MeasureLayout
} };
//#endregion
//#region node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs
var motion$1 = /*@__PURE__*/ createMotionProxy({
	...animations,
	...gestureAnimations,
	...drag,
	...layout
}, createDomVisualElement);
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/utils/can-use-native-timeline.mjs
function canUseNativeTimeline(target) {
	if (typeof window === "undefined") return false;
	return target ? supportsViewTimeline() : supportsScrollTimeline();
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/info.mjs
/**
* A time in milliseconds, beyond which we consider the scroll velocity to be 0.
*/
var maxElapsed = 50;
var createAxisInfo = () => ({
	current: 0,
	offset: [],
	progress: 0,
	scrollLength: 0,
	targetOffset: 0,
	targetLength: 0,
	containerLength: 0,
	velocity: 0
});
var createScrollInfo = () => ({
	time: 0,
	x: createAxisInfo(),
	y: createAxisInfo()
});
var keys = {
	x: {
		length: "Width",
		position: "Left"
	},
	y: {
		length: "Height",
		position: "Top"
	}
};
function updateAxisInfo(element, axisName, info, time) {
	const axis = info[axisName];
	const { length, position } = keys[axisName];
	const prev = axis.current;
	const prevTime = info.time;
	axis.current = Math.abs(element[`scroll${position}`]);
	axis.scrollLength = element[`scroll${length}`] - element[`client${length}`];
	axis.offset.length = 0;
	axis.offset[0] = 0;
	axis.offset[1] = axis.scrollLength;
	axis.progress = /* @__PURE__ */ progress(0, axis.scrollLength, axis.current);
	const elapsed = time - prevTime;
	axis.velocity = elapsed > maxElapsed ? 0 : /* @__PURE__ */ velocityPerSecond(axis.current - prev, elapsed);
}
function updateScrollInfo(element, info, time) {
	updateAxisInfo(element, "x", info, time);
	updateAxisInfo(element, "y", info, time);
	info.time = time;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/offsets/inset.mjs
function calcInset(element, container) {
	const inset = {
		x: 0,
		y: 0
	};
	let current = element;
	while (current && current !== container) if (isHTMLElement(current)) {
		inset.x += current.offsetLeft;
		inset.y += current.offsetTop;
		current = current.offsetParent;
	} else if (current.tagName === "svg") {
		/**
		* This isn't an ideal approach to measuring the offset of <svg /> tags.
		* It would be preferable, given they behave like HTMLElements in most ways
		* to use offsetLeft/Top. But these don't exist on <svg />. Likewise we
		* can't use .getBBox() like most SVG elements as these provide the offset
		* relative to the SVG itself, which for <svg /> is usually 0x0.
		*/
		const svgBoundingBox = current.getBoundingClientRect();
		current = current.parentElement;
		const parentBoundingBox = current.getBoundingClientRect();
		inset.x += svgBoundingBox.left - parentBoundingBox.left;
		inset.y += svgBoundingBox.top - parentBoundingBox.top;
	} else if (current instanceof SVGGraphicsElement) {
		const { x, y } = current.getBBox();
		inset.x += x;
		inset.y += y;
		let svg = null;
		let parent = current.parentNode;
		while (!svg) {
			if (parent.tagName === "svg") svg = parent;
			parent = current.parentNode;
		}
		current = svg;
	} else break;
	return inset;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/offsets/edge.mjs
var namedEdges = {
	start: 0,
	center: .5,
	end: 1
};
function resolveEdge(edge, length, inset = 0) {
	let delta = 0;
	/**
	* If we have this edge defined as a preset, replace the definition
	* with the numerical value.
	*/
	if (edge in namedEdges) edge = namedEdges[edge];
	/**
	* Handle unit values
	*/
	if (typeof edge === "string") {
		const asNumber = parseFloat(edge);
		if (edge.endsWith("px")) delta = asNumber;
		else if (edge.endsWith("%")) edge = asNumber / 100;
		else if (edge.endsWith("vw")) delta = asNumber / 100 * document.documentElement.clientWidth;
		else if (edge.endsWith("vh")) delta = asNumber / 100 * document.documentElement.clientHeight;
		else edge = asNumber;
	}
	/**
	* If the edge is defined as a number, handle as a progress value.
	*/
	if (typeof edge === "number") delta = length * edge;
	return inset + delta;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/offsets/offset.mjs
var defaultOffset = [0, 0];
function resolveOffset(offset, containerLength, targetLength, targetInset) {
	let offsetDefinition = Array.isArray(offset) ? offset : defaultOffset;
	let targetPoint = 0;
	let containerPoint = 0;
	if (typeof offset === "number")
 /**
	* If we're provided offset: [0, 0.5, 1] then each number x should become
	* [x, x], so we default to the behaviour of mapping 0 => 0 of both target
	* and container etc.
	*/
	offsetDefinition = [offset, offset];
	else if (typeof offset === "string") {
		offset = offset.trim();
		if (offset.includes(" ")) offsetDefinition = offset.split(" ");
		else
 /**
		* If we're provided a definition like "100px" then we want to apply
		* that only to the top of the target point, leaving the container at 0.
		* Whereas a named offset like "end" should be applied to both.
		*/
		offsetDefinition = [offset, namedEdges[offset] ? offset : `0`];
	}
	targetPoint = resolveEdge(offsetDefinition[0], targetLength, targetInset);
	containerPoint = resolveEdge(offsetDefinition[1], containerLength);
	return targetPoint - containerPoint;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/offsets/presets.mjs
var ScrollOffset = {
	Enter: [[0, 1], [1, 1]],
	Exit: [[0, 0], [1, 0]],
	Any: [[1, 0], [0, 1]],
	All: [[0, 0], [1, 1]]
};
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/offsets/index.mjs
var point = {
	x: 0,
	y: 0
};
function getTargetSize(target) {
	return "getBBox" in target && target.tagName !== "svg" ? target.getBBox() : {
		width: target.clientWidth,
		height: target.clientHeight
	};
}
function resolveOffsets(container, info, options) {
	const { offset: offsetDefinition = ScrollOffset.All } = options;
	const { target = container, axis = "y" } = options;
	const lengthLabel = axis === "y" ? "height" : "width";
	const inset = target !== container ? calcInset(target, container) : point;
	/**
	* Measure the target and container. If they're the same thing then we
	* use the container's scrollWidth/Height as the target, from there
	* all other calculations can remain the same.
	*/
	const targetSize = target === container ? {
		width: container.scrollWidth,
		height: container.scrollHeight
	} : getTargetSize(target);
	const containerSize = {
		width: container.clientWidth,
		height: container.clientHeight
	};
	/**
	* Reset the length of the resolved offset array rather than creating a new one.
	* TODO: More reusable data structures for targetSize/containerSize would also be good.
	*/
	info[axis].offset.length = 0;
	/**
	* Populate the offset array by resolving the user's offset definition into
	* a list of pixel scroll offets.
	*/
	let hasChanged = !info[axis].interpolate;
	const numOffsets = offsetDefinition.length;
	for (let i = 0; i < numOffsets; i++) {
		const offset = resolveOffset(offsetDefinition[i], containerSize[lengthLabel], targetSize[lengthLabel], inset[axis]);
		if (!hasChanged && offset !== info[axis].interpolatorOffsets[i]) hasChanged = true;
		info[axis].offset[i] = offset;
	}
	/**
	* If the pixel scroll offsets have changed, create a new interpolator function
	* to map scroll value into a progress.
	*/
	if (hasChanged) {
		info[axis].interpolate = interpolate(info[axis].offset, defaultOffset$1(offsetDefinition), { clamp: false });
		info[axis].interpolatorOffsets = [...info[axis].offset];
	}
	info[axis].progress = clamp(0, 1, info[axis].interpolate(info[axis].current));
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/on-scroll-handler.mjs
function measure(container, target = container, info) {
	/**
	* Find inset of target within scrollable container
	*/
	info.x.targetOffset = 0;
	info.y.targetOffset = 0;
	if (target !== container) {
		let node = target;
		while (node && node !== container) {
			info.x.targetOffset += node.offsetLeft;
			info.y.targetOffset += node.offsetTop;
			node = node.offsetParent;
		}
	}
	info.x.targetLength = target === container ? target.scrollWidth : target.clientWidth;
	info.y.targetLength = target === container ? target.scrollHeight : target.clientHeight;
	info.x.containerLength = container.clientWidth;
	info.y.containerLength = container.clientHeight;
}
function createOnScrollHandler(element, onScroll, info, options = {}) {
	return {
		measure: (time) => {
			measure(element, options.target, info);
			updateScrollInfo(element, info, time);
			if (options.offset || options.target) resolveOffsets(element, info, options);
		},
		notify: () => onScroll(info)
	};
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/track.mjs
var scrollListeners = /* @__PURE__ */ new WeakMap();
var resizeListeners = /* @__PURE__ */ new WeakMap();
var onScrollHandlers = /* @__PURE__ */ new WeakMap();
var scrollSize = /* @__PURE__ */ new WeakMap();
var dimensionCheckProcesses = /* @__PURE__ */ new WeakMap();
var getEventTarget = (element) => element === document.scrollingElement ? window : element;
function scrollInfo(onScroll, { container = document.scrollingElement, trackContentSize = false, ...options } = {}) {
	if (!container) return noop;
	let containerHandlers = onScrollHandlers.get(container);
	/**
	* Get the onScroll handlers for this container.
	* If one isn't found, create a new one.
	*/
	if (!containerHandlers) {
		containerHandlers = /* @__PURE__ */ new Set();
		onScrollHandlers.set(container, containerHandlers);
	}
	const containerHandler = createOnScrollHandler(container, onScroll, createScrollInfo(), options);
	containerHandlers.add(containerHandler);
	/**
	* Check if there's a scroll event listener for this container.
	* If not, create one.
	*/
	if (!scrollListeners.has(container)) {
		const measureAll = () => {
			for (const handler of containerHandlers) handler.measure(frameData.timestamp);
			frame.preUpdate(notifyAll);
		};
		const notifyAll = () => {
			for (const handler of containerHandlers) handler.notify();
		};
		const listener = () => frame.read(measureAll);
		scrollListeners.set(container, listener);
		const target = getEventTarget(container);
		window.addEventListener("resize", listener);
		if (container !== document.documentElement) resizeListeners.set(container, resize(container, listener));
		target.addEventListener("scroll", listener);
		listener();
	}
	/**
	* Enable content size tracking if requested and not already enabled.
	*/
	if (trackContentSize && !dimensionCheckProcesses.has(container)) {
		const listener = scrollListeners.get(container);
		const size = {
			width: container.scrollWidth,
			height: container.scrollHeight
		};
		scrollSize.set(container, size);
		const checkScrollDimensions = () => {
			const newWidth = container.scrollWidth;
			const newHeight = container.scrollHeight;
			if (size.width !== newWidth || size.height !== newHeight) {
				listener();
				size.width = newWidth;
				size.height = newHeight;
			}
		};
		const dimensionCheckProcess = frame.read(checkScrollDimensions, true);
		dimensionCheckProcesses.set(container, dimensionCheckProcess);
	}
	const listener = scrollListeners.get(container);
	frame.read(listener, false, true);
	return () => {
		cancelFrame(listener);
		/**
		* Check if we even have any handlers for this container.
		*/
		const currentHandlers = onScrollHandlers.get(container);
		if (!currentHandlers) return;
		currentHandlers.delete(containerHandler);
		if (currentHandlers.size) return;
		/**
		* If no more handlers, remove the scroll listener too.
		*/
		const scrollListener = scrollListeners.get(container);
		scrollListeners.delete(container);
		if (scrollListener) {
			getEventTarget(container).removeEventListener("scroll", scrollListener);
			resizeListeners.get(container)?.();
			window.removeEventListener("resize", scrollListener);
		}
		const dimensionCheckProcess = dimensionCheckProcesses.get(container);
		if (dimensionCheckProcess) {
			cancelFrame(dimensionCheckProcess);
			dimensionCheckProcesses.delete(container);
		}
		scrollSize.delete(container);
	};
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/utils/offset-to-range.mjs
/**
* Maps from ProgressIntersection pairs used by Motion's preset offsets to
* ViewTimeline named ranges. Returns undefined for unrecognised patterns,
* which signals the caller to fall back to JS-based scroll tracking.
*/
var presets = [
	[ScrollOffset.Enter, "entry"],
	[ScrollOffset.Exit, "exit"],
	[ScrollOffset.Any, "cover"],
	[ScrollOffset.All, "contain"]
];
var stringToProgress = {
	start: 0,
	end: 1
};
function parseStringOffset(s) {
	const parts = s.trim().split(/\s+/);
	if (parts.length !== 2) return void 0;
	const a = stringToProgress[parts[0]];
	const b = stringToProgress[parts[1]];
	if (a === void 0 || b === void 0) return void 0;
	return [a, b];
}
function normaliseOffset(offset) {
	if (offset.length !== 2) return void 0;
	const result = [];
	for (const item of offset) if (Array.isArray(item)) result.push(item);
	else if (typeof item === "string") {
		const parsed = parseStringOffset(item);
		if (!parsed) return void 0;
		result.push(parsed);
	} else return;
	return result;
}
function matchesPreset(offset, preset) {
	const normalised = normaliseOffset(offset);
	if (!normalised) return false;
	for (let i = 0; i < 2; i++) {
		const o = normalised[i];
		const p = preset[i];
		if (o[0] !== p[0] || o[1] !== p[1]) return false;
	}
	return true;
}
function offsetToViewTimelineRange(offset) {
	if (!offset) return {
		rangeStart: "contain 0%",
		rangeEnd: "contain 100%"
	};
	for (const [preset, name] of presets) if (matchesPreset(offset, preset)) return {
		rangeStart: `${name} 0%`,
		rangeEnd: `${name} 100%`
	};
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/utils/get-timeline.mjs
var timelineCache = /* @__PURE__ */ new Map();
function scrollTimelineFallback(options) {
	const currentTime = { value: 0 };
	return {
		currentTime,
		cancel: scrollInfo((info) => {
			currentTime.value = info[options.axis].progress * 100;
		}, options)
	};
}
function getTimeline({ source, container, ...options }) {
	const { axis } = options;
	if (source) container = source;
	let containerCache = timelineCache.get(container);
	if (!containerCache) {
		containerCache = /* @__PURE__ */ new Map();
		timelineCache.set(container, containerCache);
	}
	const targetKey = options.target ?? "self";
	let targetCache = containerCache.get(targetKey);
	if (!targetCache) {
		targetCache = {};
		containerCache.set(targetKey, targetCache);
	}
	const axisKey = axis + (options.offset ?? []).join(",");
	if (!targetCache[axisKey]) {
		if (options.target && canUseNativeTimeline(options.target)) {
			if (offsetToViewTimelineRange(options.offset)) targetCache[axisKey] = new ViewTimeline({
				subject: options.target,
				axis
			});
			else targetCache[axisKey] = scrollTimelineFallback({
				container,
				...options
			});
		} else if (canUseNativeTimeline()) targetCache[axisKey] = new ScrollTimeline({
			source: container,
			axis
		});
		else targetCache[axisKey] = scrollTimelineFallback({
			container,
			...options
		});
	}
	return targetCache[axisKey];
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/attach-animation.mjs
function attachToAnimation(animation, options) {
	const timeline = getTimeline(options);
	const range = options.target ? offsetToViewTimelineRange(options.offset) : void 0;
	/**
	* Use native timeline when:
	* - No target: ScrollTimeline (existing behaviour)
	* - Target with mappable offset: ViewTimeline with named range
	* - Target with unmappable offset: fall back to JS observe
	*/
	const useNative = options.target ? canUseNativeTimeline(options.target) && !!range : canUseNativeTimeline();
	return animation.attachTimeline({
		timeline: useNative ? timeline : void 0,
		...range && useNative && {
			rangeStart: range.rangeStart,
			rangeEnd: range.rangeEnd
		},
		observe: (valueAnimation) => {
			valueAnimation.pause();
			return observeTimeline((progress) => {
				valueAnimation.time = valueAnimation.iterationDuration * progress;
			}, timeline);
		}
	});
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/utils/is-element-tracking.mjs
/**
* Currently, we only support element tracking with `scrollInfo`, though in
* the future we can also offer ViewTimeline support.
*/
function isElementTracking(options) {
	return options && (options.target || options.offset);
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/attach-function.mjs
/**
* If the onScroll function has two arguments, it's expecting
* more specific information about the scroll from scrollInfo.
*/
function isOnScrollWithInfo(onScroll) {
	return onScroll.length === 2;
}
function attachToFunction(onScroll, options) {
	if (isOnScrollWithInfo(onScroll) || isElementTracking(options)) return scrollInfo((info) => {
		onScroll(info[options.axis].progress, info);
	}, options);
	else return observeTimeline(onScroll, getTimeline(options));
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/scroll/index.mjs
function scroll(onScroll, { axis = "y", container = document.scrollingElement, ...options } = {}) {
	if (!container) return noop;
	const optionsWithDefaults = {
		axis,
		container,
		...options
	};
	return typeof onScroll === "function" ? attachToFunction(onScroll, optionsWithDefaults) : attachToAnimation(onScroll, optionsWithDefaults);
}
//#endregion
//#region node_modules/framer-motion/dist/es/value/use-scroll.mjs
var createScrollMotionValues = () => ({
	scrollX: motionValue(0),
	scrollY: motionValue(0),
	scrollXProgress: motionValue(0),
	scrollYProgress: motionValue(0)
});
var isRefPending = (ref) => {
	if (!ref) return false;
	return !ref.current;
};
function makeAccelerateConfig(axis, options, container, target) {
	return {
		factory: (animation) => {
			let cleanup;
			const start = () => {
				if (isRefPending(container) || isRefPending(target)) {
					microtask.read(start);
					return;
				}
				cleanup = scroll(animation, {
					...options,
					axis,
					container: container?.current || void 0,
					target: target?.current || void 0
				});
			};
			microtask.read(start);
			return () => {
				cancelMicrotask(start);
				cleanup?.();
			};
		},
		times: [0, 1],
		keyframes: [0, 1],
		ease: (v) => v,
		duration: 1
	};
}
function canAccelerateScroll(target, offset) {
	if (typeof window === "undefined") return false;
	return target ? supportsViewTimeline() && !!offsetToViewTimelineRange(offset) : supportsScrollTimeline();
}
function useScroll({ container, target, ...options } = {}) {
	const values = useConstant(createScrollMotionValues);
	if (canAccelerateScroll(target, options.offset)) {
		values.scrollXProgress.accelerate = makeAccelerateConfig("x", options, container, target);
		values.scrollYProgress.accelerate = makeAccelerateConfig("y", options, container, target);
	}
	const scrollAnimation = (0, import_react.useRef)(null);
	const needsStart = (0, import_react.useRef)(false);
	const start = (0, import_react.useCallback)(() => {
		scrollAnimation.current = scroll((_progress, { x, y }) => {
			values.scrollX.set(x.current);
			values.scrollXProgress.set(x.progress);
			values.scrollY.set(y.current);
			values.scrollYProgress.set(y.progress);
		}, {
			...options,
			container: container?.current || void 0,
			target: target?.current || void 0
		});
		return () => {
			scrollAnimation.current?.();
		};
	}, [
		container,
		target,
		JSON.stringify(options.offset)
	]);
	useIsomorphicLayoutEffect(() => {
		needsStart.current = false;
		if (isRefPending(container) || isRefPending(target)) {
			needsStart.current = true;
			return;
		} else return start();
	}, [start]);
	(0, import_react.useEffect)(() => {
		if (!needsStart.current) return;
		let cleanup;
		const tryStart = () => {
			const containerPending = isRefPending(container);
			const targetPending = isRefPending(target);
			if (!containerPending && !targetPending) cleanup = start();
		};
		microtask.read(tryStart);
		return () => {
			cancelMicrotask(tryStart);
			cleanup?.();
		};
	}, [start]);
	return values;
}
//#endregion
//#region node_modules/framer-motion/dist/es/value/use-motion-value.mjs
/**
* Creates a `MotionValue` to track the state and velocity of a value.
*
* Usually, these are created automatically. For advanced use-cases, like use with `useTransform`, you can create `MotionValue`s externally and pass them into the animated component via the `style` prop.
*
* ```jsx
* export const MyComponent = () => {
*   const scale = useMotionValue(1)
*
*   return <motion.div style={{ scale }} />
* }
* ```
*
* @param initial - The initial state.
*
* @public
*/
function useMotionValue(initial) {
	const value = useConstant(() => motionValue(initial));
	/**
	* If this motion value is being used in static mode, like on
	* the Framer canvas, force components to rerender when the motion
	* value is updated.
	*/
	const { isStatic } = (0, import_react.useContext)(MotionConfigContext);
	if (isStatic) {
		const [, setLatest] = (0, import_react.useState)(initial);
		(0, import_react.useEffect)(() => value.on("change", setLatest), []);
	}
	return value;
}
//#endregion
//#region node_modules/framer-motion/dist/es/value/use-combine-values.mjs
function useCombineMotionValues(values, combineValues) {
	/**
	* Initialise the returned motion value. This remains the same between renders.
	*/
	const value = useMotionValue(combineValues());
	/**
	* Create a function that will update the template motion value with the latest values.
	* This is pre-bound so whenever a motion value updates it can schedule its
	* execution in Framesync. If it's already been scheduled it won't be fired twice
	* in a single frame.
	*/
	const updateValue = () => value.set(combineValues());
	/**
	* Synchronously update the motion value with the latest values during the render.
	* This ensures that within a React render, the styles applied to the DOM are up-to-date.
	*/
	updateValue();
	/**
	* Subscribe to all motion values found within the template. Whenever any of them change,
	* schedule an update.
	*/
	useIsomorphicLayoutEffect(() => {
		const scheduleUpdate = () => frame.preRender(updateValue, false, true);
		const subscriptions = values.map((v) => v.on("change", scheduleUpdate));
		return () => {
			subscriptions.forEach((unsubscribe) => unsubscribe());
			cancelFrame(updateValue);
		};
	});
	return value;
}
//#endregion
//#region node_modules/framer-motion/dist/es/value/use-computed.mjs
function useComputed(compute) {
	/**
	* Open session of collectMotionValues. Any MotionValue that calls get()
	* will be saved into this array.
	*/
	collectMotionValues.current = [];
	compute();
	const value = useCombineMotionValues(collectMotionValues.current, compute);
	/**
	* Synchronously close session of collectMotionValues.
	*/
	collectMotionValues.current = void 0;
	return value;
}
//#endregion
//#region node_modules/framer-motion/dist/es/value/use-transform.mjs
function useTransform(input, inputRangeOrTransformer, outputRangeOrMap, options) {
	if (typeof input === "function") return useComputed(input);
	if (outputRangeOrMap !== void 0 && !Array.isArray(outputRangeOrMap) && typeof inputRangeOrTransformer !== "function") return useMapTransform(input, inputRangeOrTransformer, outputRangeOrMap, options);
	const transformer = typeof inputRangeOrTransformer === "function" ? inputRangeOrTransformer : transform(inputRangeOrTransformer, outputRangeOrMap, options);
	const result = Array.isArray(input) ? useListTransform(input, transformer) : useListTransform([input], ([latest]) => transformer(latest));
	const inputAccelerate = !Array.isArray(input) ? input.accelerate : void 0;
	if (inputAccelerate && !inputAccelerate.isTransformed && typeof inputRangeOrTransformer !== "function" && Array.isArray(outputRangeOrMap) && options?.clamp !== false) result.accelerate = {
		...inputAccelerate,
		times: inputRangeOrTransformer,
		keyframes: outputRangeOrMap,
		isTransformed: true,
		...options?.ease ? { ease: options.ease } : {}
	};
	return result;
}
function useListTransform(values, transformer) {
	const latest = useConstant(() => []);
	return useCombineMotionValues(values, () => {
		latest.length = 0;
		const numValues = values.length;
		for (let i = 0; i < numValues; i++) latest[i] = values[i].get();
		return transformer(latest);
	});
}
function useMapTransform(inputValue, inputRange, outputMap, options) {
	/**
	* Capture keys once to ensure hooks are called in consistent order.
	*/
	const keys = useConstant(() => Object.keys(outputMap));
	const output = useConstant(() => ({}));
	for (const key of keys) output[key] = useTransform(inputValue, inputRange, outputMap[key], options);
	return output;
}
//#endregion
//#region node_modules/framer-motion/dist/es/value/use-follow-value.mjs
function useFollowValue(source, options = {}) {
	const { isStatic } = (0, import_react.useContext)(MotionConfigContext);
	const getFromSource = () => isMotionValue(source) ? source.get() : source;
	if (isStatic) return useTransform(getFromSource);
	const value = useMotionValue(getFromSource());
	(0, import_react.useInsertionEffect)(() => {
		return attachFollow(value, source, options);
	}, [value, JSON.stringify(options)]);
	return value;
}
//#endregion
//#region node_modules/framer-motion/dist/es/value/use-spring.mjs
function useSpring(source, options = {}) {
	return useFollowValue(source, {
		type: "spring",
		...options
	});
}
//#endregion
//#region node_modules/motion/dist/es/react.mjs
var import_client = require_client();
var motion = motion$1;
//#endregion
//#region src/context/ThemeContext.tsx
var ThemeContext = (0, import_react.createContext)(void 0);
var THEME_STORAGE_KEY = "changh_music_theme_preference";
var ThemeProvider = ({ children }) => {
	const [theme, setThemeState] = (0, import_react.useState)(() => {
		try {
			const stored = localStorage.getItem(THEME_STORAGE_KEY);
			if (stored === "dark" || stored === "light") return stored;
			if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
		} catch {}
		return "light";
	});
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		if (theme === "dark") {
			root.classList.add("dark");
			root.setAttribute("data-theme", "dark");
			root.style.colorScheme = "dark";
		} else {
			root.classList.remove("dark");
			root.setAttribute("data-theme", "light");
			root.style.colorScheme = "light";
		}
		try {
			localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {}
	}, [theme]);
	const toggleTheme = () => {
		setThemeState((prev) => prev === "light" ? "dark" : "light");
	};
	const setTheme = (newTheme) => {
		setThemeState(newTheme);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: {
			theme,
			toggleTheme,
			setTheme,
			isDark: theme === "dark"
		},
		children
	});
};
var useTheme = () => {
	const context = (0, import_react.useContext)(ThemeContext);
	if (!context) throw new Error("useTheme must be used within a ThemeProvider");
	return context;
};
var config_default = {
	siteName: "آموزشگاه موسیقی چنگ",
	slogan: "اصالت، آموزش آکادمیک و صحنه اجرا در خرمشهر و آبادان",
	phone: "09359352738",
	phoneDisplay: "۰۹۳۵-۹۳۵-۲۷۳۸",
	workingHours: "شنبه تا پنج‌شنبه: ۹:۰۰ تا ۱۳:۰۰ و ۱۶:۰۰ تا ۲۱:۰۰",
	adminPassword: "chang",
	pricing: {
		"placementDeposit": 15e4,
		"regularTuition": 245e4
	},
	branches: {
		"khorramshahr": {
			"name": "شعبه خرمشهر",
			"isMain": true,
			"address": "میدان فرمانداری - مجتمع فرهنگی هنری خلیج فارس",
			"city": "خرمشهر",
			"province": "خوزستان",
			"instagram": "https://www.instagram.com/chang_khorramshahr?stkn=MWpvZTljd2Rya3U1cw==",
			"instagramId": "chang_khorramshahr"
		},
		"abadan": {
			"name": "شعبه آبادان",
			"isMain": false,
			"address": "سه‌راه شاملو، نبش زمین چمن",
			"city": "آبادان",
			"province": "خوزستان",
			"instagram": "https://www.instagram.com/chang_abadan?stkn=MTY1ZnhtdDVkcWZrbg==",
			"instagramId": "chang_abadan"
		}
	},
	socialLinks: {
		"instagramKhorramshahr": "https://www.instagram.com/chang_khorramshahr?stkn=MWpvZTljd2Rya3U1cw==",
		"instagramAbadan": "https://www.instagram.com/chang_abadan?stkn=MTY1ZnhtdDVkcWZrbg==",
		"eitaa": "https://eitaa.com/Changabadan",
		"eitaaId": "@Changabadan",
		"whatsapp": "https://wa.me/989359352738"
	},
	adminNotice: "تمامی بخش‌های سایت (سازها، اساتید، تاریخچه، آمار، رویدادها و اطلاعات تماس شعب خرمشهر و آبادان) از این فایل JSON و لایه SiteConfig خوانده می‌شوند و به‌سادگی قابل ویرایش هستند.",
	proofStats: [
		{
			"id": "ps-1",
			"num": "۱۹ سال",
			"title": "سابقه درخشان آموزشی (از ۱۳۸۵)",
			"desc": "نزدیک به دو دهه فعالیت مستمر و رسمی در تربیت نسل‌های پیاپی نوازندگان خرمشهر و آبادان."
		},
		{
			"id": "ps-2",
			"num": "۲ شعبه",
			"title": "حضور فعال در خرمشهر و آبادان",
			"desc": "دسترسی آسان هنرجویان هر دو شهر به پلاتوهای آکوستیک، سازهای استاندارد و کادر آموزشی مجزا."
		},
		{
			"id": "ps-3",
			"num": "+۱۲۰۰",
			"title": "هنرجوی فعال و فارغ‌التحصیل صحنه",
			"desc": "برگزاری منظم رسیتال‌های فصلی برای تجربه واقعی صحنه و دریافت گواهی پایان دوره."
		}
	],
	coursesCMS: {
		"eyebrow": "دپارتمان‌های تخصصی آموزشگاه موسیقی چنگ",
		"titleLine1": "سازها و دوره‌های",
		"titleAccent": "آموزشی به تفکیک شعبه",
		"description": "با توجه به تفاوت برنامه کلاسی و کادر اساتید در دو شعبه، لطفاً از سوئیچر زیر شعبه مورد نظر خود (شعبه خرمشهر یا شعبه آبادان) را انتخاب نمایید تا دوره‌های فعال، روزهای تشکیل کلاس و شهریه همان شعبه نمایش داده شود.",
		"khorramshahrTabLabel": "شعبه خرمشهر",
		"abadanTabLabel": "شعبه آبادان",
		"khorramshahrBio": "شعبه مرکزی خرمشهر مجهز به پلاتوی گروه‌نوازی، دپارتمان جامع سازهای ایرانی (تار، سه‌تار، سنتور، کمانچه)، پیانو آکوستیک، ویولن و کارگاه تخصصی موسیقی کودک (اُرف) است.",
		"abadanBio": "شعبه آبادان قطب تخصصی گیتار (کلاسیک، فلامنکو و پاپ)، پیانو، ویولن، سازهای کوبه‌ای (تنبک، دف، کاخون)، عود و دپارتمان موسیقی کودک است."
	},
	courses: [
		{
			"id": "kh-piano-classical",
			"title": "پیانو کلاسیک و معاصر",
			"category": "سازهای کلاویه‌ای",
			"branch": "khorramshahr",
			"branchSchedule": "شنبه، دوشنبه و چهارشنبه | ۱۶:۰۰ تا ۲۱:۰۰",
			"instructorName": "استاد سیاوش راد / استاد نیلوفر جاوید",
			"shortDesc": "آموزش جامع پیانو از تکنیک‌های پایه انگشت‌گذاری (هانون و چرنی) تا اجرای قطعات رپرتوار کلاسیک، رمانتیک و تنظیم‌های معاصر ایرانی در شعبه خرمشهر.",
			"bullets": [
				"اصلاح استایل نشستن، فرم مچ و استقلال انگشتان دو دست از جلسه نخست",
				"آموزش همزمان دشیفراژ (سایت‌ریدینگ)، سولفژ کاربردی و هارمونی پشت ساز",
				"آمادگی جهت شرکت در رسیتال‌های فصلی سالن اصلی چنگ خرمشهر"
			],
			"audience": "نوجوانان و بزرگسالان",
			"ageRange": "۸ سال به بالا",
			"instruments": ["پیانو آکوستیک", "پیانو دیجیتال"],
			"tuitionFee": 285e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: شناخت کلاویه، پوزیسیون دست و نت‌خوانی پایه در کلید سل و فا",
					"desc": "تسلط بر متدهای Beyer و Thompson به همراه تمرینات استقلال انگشتان"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: تکنیک‌های سرعت، پدال‌گیری و قطعات دوره‌ی باروک و کلاسیک",
					"desc": "اتودهای چرنی اپوس ۵۹۹، منوئت‌های باخ و سوناتین‌های کلمنتی"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: رپرتوار رمانتیک، آثار شوپن و قطعات پیانویی استاد جواد معروفی",
					"desc": "تفسیر موزیکال، کنترل داینامیک پیشرفته و اجرای صحنه‌ای در کنسرت فصلی"
				}
			],
			"description": "آموزش جامع پیانو از تکنیک‌های پایه انگشت‌گذاری تا اجرای قطعات رپرتوار کلاسیک و معاصر.",
			"image": "images/course-piano.webp",
			"ageGroup": "نوجوانان و بزرگسالان",
			"instrumentType": "keyboard",
			"level": "مقدماتی تا عالی"
		},
		{
			"id": "kh-tar-setar",
			"title": "تار و سه‌تار (مکتب اصیل ایرانی)",
			"category": "موسیقی دستگاهی ایران",
			"branch": "khorramshahr",
			"branchSchedule": "یکشنبه، سه‌شنبه و پنج‌شنبه | ۱۷:۰۰ تا ۲۱:۰۰",
			"instructorName": "استاد سهراب پورناظری‌نژاد",
			"shortDesc": "یادگیری مضراب‌نوازی اصیل، شناخت گوشه‌ها، ردیف میرزاعبدالله و بداهه‌نوازی در دستگاه‌های موسیقی ایرانی در شعبه خرمشهر.",
			"bullets": [
				"آموزش دقیق دست‌گرفتن ساز، زاویه مضراب و تکنیک‌های ریز، دراب و شلال",
				"تدریس گام‌به‌گام کتاب‌های هنرستان موسیقی ملی به همراه تجزیه و تحلیل مدال",
				"حضور در کارگاه‌های ماهانه‌ی همنوازی سازهای ایرانی شعبه خرمشهر"
			],
			"audience": "نوجوانان و بزرگسالان",
			"ageRange": "۱۰ سال به بالا",
			"instruments": ["تار", "سه‌تار"],
			"tuitionFee": 245e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: مبانی مضراب‌گیری، پوزیسیون اول و قطعات چهارمضراب و پیش‌درآمد ساده",
					"desc": "کتاب اول هنرستان و قطعات منتخب در دستگاه شور و همایون"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: شناخت دستان‌بندی کامل، انتقال پوزیسیون و تصانیف قدما",
					"desc": "آثار درویش‌خان، عارف قزوینی و علینقی وزیری"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: ردیف‌نوازی میرزاعبدالله و تکنیک‌های جواب‌آواز و بداهه‌نوازی",
					"desc": "تحلیل جمله‌بندی ردیف و آمادگی جهت تکنوازی و گروه‌نوازی"
				}
			],
			"description": "آموزش تخصصی تار و سه‌تار بر پایه متد هنرستان و ردیف‌نوازی اصیل ایرانی.",
			"image": "images/course-tar.webp",
			"ageGroup": "نوجوانان و بزرگسالان",
			"instrumentType": "string",
			"level": "مقدماتی تا عالی"
		},
		{
			"id": "kh-santoor-kamancheh",
			"title": "سنتور و کمانچه تخصصی",
			"category": "موسیقی دستگاهی ایران",
			"branch": "khorramshahr",
			"branchSchedule": "شنبه و سه‌شنبه | ۱۶:۳۰ تا ۲۰:۳۰",
			"instructorName": "استاد ارغوان رستگار",
			"shortDesc": "آموزش سنتور بر پایه دستور سنتور استاد فرامرز پایور و پشنگ کامکار، و کمانچه‌نوازی به شیوه مکتب بهاری و کلهر در شعبه خرمشهر.",
			"bullets": [
				"کوک کردن دقیق سنتور و شناخت خرک‌ها، مضراب‌گیری نرم و توازن دو دست",
				"آموزش آرشه‌کشی اصولی کمانچه، اینتوناسیون دقیق و ویبراتوی ایرانی",
				"تلفیق رپرتوار کلاسیک ایرانی با قطعات معاصر و گروهی"
			],
			"audience": "نوجوانان و بزرگسالان",
			"ageRange": "۹ سال به بالا",
			"instruments": ["سنتور", "کمانچه"],
			"tuitionFee": 245e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: دستور سنتور پایور / شیوه کمانچه‌نوازی مکتب کمال‌الزمان",
					"desc": "تثبیت استایل مضراب و آرشه، تسلط بر ریتم‌های پایه ۲/۴ و ۶/۸"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: دوره ابتدایی و متوسطه ردیف صبا و قطعات چهارمضراب",
					"desc": "اجرای قطعات استاد پایور، مشکاتیان و بهاری"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: قطعات کنسرتینو، تکنوازی پیشرفته و همنوازی ارکسترال",
					"desc": "تکنیک‌های سرعت، پاساژهای ترکیبی و اجرای صحنه‌ای"
				}
			],
			"description": "آموزش سنتور بر پایه دستور سنتور استاد پایور و کمانچه‌نوازی اصیل.",
			"image": "images/course-santoor.webp",
			"ageGroup": "نوجوانان و بزرگسالان",
			"instrumentType": "string",
			"level": "مقدماتی تا عالی"
		},
		{
			"id": "kh-violin-cello",
			"title": "ویولن و ویولنسل (کلاسیک و ایرانی)",
			"category": "سازهای زهی آرشه‌ای",
			"branch": "khorramshahr",
			"branchSchedule": "یکشنبه و چهارشنبه | ۱۶:۰۰ تا ۲۱:۰۰",
			"instructorName": "استاد کیانوش شهبازی",
			"shortDesc": "آموزش آکادمیک ویولن (متد لئوپولد اوئر و سوزوکی) و ویولنسل با تمرکز بر تربیت شنوایی دقیق (Intonation) در شعبه خرمشهر.",
			"bullets": [
				"کنترل وزن و زاویه آرشه برای تولید صدای شفاف و بدون خش از ماه اول",
				"آموزش پوزیسیون‌های ۱ تا ۷، دوبل‌نت‌ها و ویبراتوی گرم و کنترل‌شده",
				"امکان انتخاب مسیر تخصصی کلاسیک جهانی یا ویولن ایرانی (مکتب صبا و یاحقی)"
			],
			"audience": "کودکان، نوجوانان و بزرگسالان",
			"ageRange": "۷ سال به بالا",
			"instruments": ["ویولن", "ویولنسل"],
			"tuitionFee": 275e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: آناتومی دست چپ و راست، آرشه‌کشی روی سیم‌های آزاد و گام‌های یک اکتاو",
					"desc": "متد Suzuki جلد ۱ و Le Violon جلد ۱"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: اتودهای ولفارت و کایزر، تعویض پوزیسیون و کنسرتوهای ویوالدی",
					"desc": "تقویت تکنیک آرشه‌های استاکاتو، لگاتو و اسپیکاتو"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: کنسرتوهای باخ و موتسارت / ردیف ویولن ابوالحسن صبا",
					"desc": "تکنوازی با همراهی پیانو در سالن اجرای چنگ خرمشهر"
				}
			],
			"description": "آموزش آکادمیک ویولن و ویولنسل با تمرکز بر تربیت شنوایی دقیق.",
			"image": "images/course-violin.webp",
			"ageGroup": "همه سنین",
			"instrumentType": "violin",
			"level": "مقدماتی تا عالی"
		},
		{
			"id": "kh-orff-children",
			"title": "موسیقی کودک و اُرف-شول‌ورک (Orff)",
			"category": "دپارتمان تخصصی کودک",
			"branch": "khorramshahr",
			"branchSchedule": "شنبه، دوشنبه و چهارشنبه | ۱۵:۳۰ تا ۱۸:۳۰",
			"instructorName": "استاد مهسا طاهری",
			"shortDesc": "بیدار کردن هوش موسیقایی، هماهنگی عصب و عضله و پرورش ریتم و خلاقیت کودکان ۳ تا ۹ سال در فضایی شاد و استاندارد در شعبه خرمشهر.",
			"bullets": [
				"آموزش ریتم‌خوانی و نت‌خوانی از طریق بازی‌های هدفمند حرکتی، شعر و رنگ",
				"نوازندگی با بلز، زایلوفون، متالوفون، فلوت ریکوردر و سازهای کوبه‌ای ارف",
				"آماده‌سازی علمی و روان‌شناختی کودک برای انتخاب ساز تخصصی در پایان دوره"
			],
			"audience": "کودکان ۳ تا ۹ سال",
			"ageRange": "۳ تا ۹ سال",
			"instruments": [
				"بلز و زایلوفون",
				"فلوت ریکوردر",
				"سازهای کوبه‌ای کودک"
			],
			"tuitionFee": 195e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "دوره مادروکودک و ارف ۱ (۳ تا ۵ سال): درک ضرب‌آهنگ، سکوت و زیر و بمی صداها",
					"desc": "بازی‌های ریتمیک، قصه‌گویی موسیقایی و سازهای کوبه‌ای کوچک"
				},
				{
					"id": "m2",
					"title": "دوره ارف ۲ (۵ تا ۷ سال): بلزنوازی، زایلوفون و خواندن نت‌های خطوط حامل",
					"desc": "اجرای قطعات گروهی کودکانه و تقویت تمرکز و حافظه شنیداری"
				},
				{
					"id": "m3",
					"title": "دوره فلوت ریکوردر و استعدادیابی ساز تخصصی (۷ تا ۹ سال)",
					"desc": "تنفس صحیح، انگشت‌گذاری فلوت و مشاوره انتخاب ساز تخصصی آینده"
				}
			],
			"description": "آموزش تخصصی موسیقی کودک به روش کارل اُرف در شعبه خرمشهر.",
			"image": "images/course-orff.webp",
			"ageGroup": "کودکان (۳ تا ۹ سال)",
			"instrumentType": "child",
			"level": "مقدماتی تا پیشرفته کودک"
		},
		{
			"id": "kh-vocal-solfege",
			"title": "آواز ایرانی، صداسازی کلاسیک و سولفژ",
			"category": "آواز و علوم نظری",
			"branch": "khorramshahr",
			"branchSchedule": "پنج‌شنبه‌ها | ۱۶:۰۰ تا ۲۰:۳۰",
			"instructorName": "استاد بهرام یزدان‌پناه",
			"shortDesc": "تربیت حنجره، تنفس دیافراگمی، رزونانس صدا، تحریرهای آواز اصیل ایرانی و دوره‌های جامع سولفژ و تربیت شنوایی (پوزولی) در شعبه خرمشهر.",
			"bullets": [
				"تکنیک‌های علمی گرم‌کردن حنجره، گسترش وسعت صدایی و جلوگیری از خستگی تارهای صوتی",
				"آموزش ردیف آوازی استاد عبدالله دوامی و استاد محمدرضا شجریان",
				"کلاس‌های تخصصی سولفژ، دیکته موسیقی و تئوری بنیادی برای تمامی نوازندگان"
			],
			"audience": "نوجوانان و بزرگسالان",
			"ageRange": "۱۲ سال به بالا",
			"instruments": ["صداسازی و آواز", "سولفژ و تئوری"],
			"tuitionFee": 235e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: تنفس دیافراگمی، صداسازی پایه و سولفژ پارلاتی و کانتاتی",
					"desc": "شناخت رزوناتورهای صورت و سینه، ژوست‌خوانی فواصل موسیقی"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: تصنیف‌خوانی اصیل، تلفیق شعر و موسیقی و تحریرهای پایه",
					"desc": "بررسی اوزان عروضی شعر فارسی و اجرای تصانیف دوره قاجار و معاصر"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: آواز دستگاهی، مرکب‌خوانی و اجرای زنده با همراهی ساز",
					"desc": "همنوازی و جواب‌آواز زنده با اساتید تار، کمانچه و سنتور آموزشگاه"
				}
			],
			"description": "آموزش صداسازی علمی، آواز اصیل ایرانی و سولفژ تخصصی در شعبه خرمشهر.",
			"image": "images/course-vocal.webp",
			"ageGroup": "بزرگسالان و نوجوانان",
			"instrumentType": "vocal",
			"level": "مقدماتی تا عالی"
		},
		{
			"id": "ab-guitar-flamenco-pop",
			"title": "گیتار کلاسیک، فلامنکو و آکوستیک",
			"category": "سازهای زهی مضرابی",
			"branch": "abadan",
			"branchSchedule": "شنبه، دوشنبه و چهارشنبه | ۱۷:۰۰ تا ۲۱:۳۰",
			"instructorName": "استاد رامین فرهادپور",
			"shortDesc": "دپارتمان تخصصی گیتار در شعبه آبادان: آموزش آکادمیک گیتار کلاسیک، تکنیک‌های پرصلابت فلامنکو (راسگوادو، پیکادو، آلزاپوا) و آکوردنوازی پاپ.",
			"bullets": [
				"آموزش تفکیک‌شده‌ی سه سبک کلاسیک، فلامنکو و پاپ بر اساس علاقه هنرجو در شعبه آبادان",
				"تمرینات تخصصی دست راست و چپ، آرپژنوازی پیشرفته و ریتم‌شناسی کاربردی",
				"برگزاری کارگاه‌های آنسامبل گیتار در پلاتوی شعبه آبادان"
			],
			"audience": "نوجوانان و بزرگسالان",
			"ageRange": "۸ سال به بالا",
			"instruments": [
				"گیتار کلاسیک",
				"گیتار فلامنکو",
				"گیتار آکوستیک و الکتریک"
			],
			"tuitionFee": 255e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: استایل صحیح دست، نت‌خوانی در پوزیسیون اول و تکنیک‌های تیراندو و آپویاندو",
					"desc": "قطعات پایه کارکاسی، سگویا و آکوردهای اصلی"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: تکنیک‌های باره‌گیری، لگاتو، راسگوادو و دستگاه‌های پایه فلامنکو / رپرتوار کلاسیک",
					"desc": "قطعات تارگا، باخ و کمپاس‌های سولئا و بولریاس"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: اجرای قطعات کنسرتی پاکو د لوسیا، ویلالوبوس و تنظیم‌های پلی‌فونیک",
					"desc": "آمادگی کامل جهت تکنوازی و اجرای گروهی در کنسرت فصلی آبادان"
				}
			],
			"description": "آموزش تخصصی گیتار کلاسیک، فلامنکو و پاپ در شعبه آبادان.",
			"image": "images/course-guitar.webp",
			"ageGroup": "نوجوانان و بزرگسالان",
			"instrumentType": "guitar",
			"level": "مقدماتی تا عالی"
		},
		{
			"id": "ab-piano-jazz-classic",
			"title": "پیانو کلاسیک، پاپ و هارمونی کاربردی",
			"category": "سازهای کلاویه‌ای",
			"branch": "abadan",
			"branchSchedule": "یکشنبه، سه‌شنبه و پنج‌شنبه | ۱۶:۰۰ تا ۲۱:۰۰",
			"instructorName": "استاد نیلوفر جاوید",
			"shortDesc": "ویژه هنرجویان شعبه آبادان: آموزش پیانو از صفر تا سطح پیشرفته به همراه آکوردشناسی، همراهی آواز و اجرای قطعات سینمایی و کلاسیک.",
			"bullets": [
				"کلاس‌های مجهز به پیانوهای آکوستیک استاندارد در شعبه آبادان",
				"آموزش همزمان نت‌خوانی دقیق کلاسیک و مهارت آکوردگیری و تنظیم پشت پیانو",
				"برنامه‌ریزی تمرینی هفتگی اختصاصی برای هنرجویان شاغل و دانش‌آموزان آبادانی"
			],
			"audience": "کودکان، نوجوانان و بزرگسالان",
			"ageRange": "۷ سال به بالا",
			"instruments": ["پیانو آکوستیک", "پیانو دیجیتال"],
			"tuitionFee": 285e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: آشنایی با کلاویه، نت‌خوانی دو دست و قطعات ملودیک پایه",
					"desc": "متد Alfred Adult Piano / Michael Aaron به همراه تمرینات هانون"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: معکوس آکوردها، پدال ساستین و قطعات منتخب کلاسیک و نئوکلاسیک",
					"desc": "آثار یان تیرسن، لودوویکو اینائودی، بتهوون و موتسارت"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: اتودهای شوپن، قطعات ایرانی و بداهه‌نوازی بر اساس چرخه آکورد",
					"desc": "اجرای رسمی در رسیتال پیانو آموزشگاه موسیقی چنگ"
				}
			],
			"description": "آموزش تخصصی پیانو کلاسیک و معاصر در شعبه آبادان.",
			"image": "images/course-piano.webp",
			"ageGroup": "همه سنین",
			"instrumentType": "keyboard",
			"level": "مقدماتی تا عالی"
		},
		{
			"id": "ab-percussion-tonbak-daf",
			"title": "تنبک، دف، کاخون و پرکاشن",
			"category": "سازهای کوبه‌ای و ریتمیک",
			"branch": "abadan",
			"branchSchedule": "شنبه و چهارشنبه | ۱۶:۳۰ تا ۲۰:۳۰",
			"instructorName": "استاد فرزاد بهبهانی",
			"shortDesc": "مرکز تخصصی سازهای کوبه‌ای در شعبه آبادان: آموزش تنبک به شیوه استاد بهمن رجبی و حسین تهرانی، دف‌نوازی خانقاهی و معاصر، و کاخون.",
			"bullets": [
				"تسلط بر متر و ریتم‌های ساده، ترکیبی و لنگ (۵/۸، ۷/۸، ۱۰/۸) با متدهای نوین ریتم‌خوانی",
				"تقویت ریزهای پرقدرت، تکنیک‌های بشکن، پلنگ و جمله‌بندی‌های سولو",
				"حضور در گروه کوبه‌ای و دف‌نوازان شعبه آبادان جهت اجراهای صحنه‌ای"
			],
			"audience": "کودکان، نوجوانان و بزرگسالان",
			"ageRange": "۶ سال به بالا",
			"instruments": [
				"تنبک",
				"دف",
				"کاخون و هنگ‌درام"
			],
			"tuitionFee": 215e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: استایل دست‌ها، صداهای اصلی (تم، بک، چپ، راست) و ریتم‌خوانی پایه",
					"desc": "متد آموزش تنبک حسین تهرانی / شیوه دف‌نوازی بیژن کامکار"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: تکنیک ریز پر، اشاره‌ها، سنکپ و ضدضرب در ریتم‌های ایرانی و تلفیقی",
					"desc": "متد بهمن رجبی و قطعات دو نوازی و گروه‌نوازی"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: ریتم‌های لنگ ادواری، تکنوازی کنسرتی و همراهی با سازهای ملودیک",
					"desc": "آمادگی جهت اجرای صحنه‌ای در گروه کوبه‌ای چنگ"
				}
			],
			"description": "آموزش تنبک، دف و سازهای کوبه‌ای در شعبه آبادان.",
			"image": "images/course-percussion.webp",
			"ageGroup": "همه سنین",
			"instrumentType": "percussion",
			"level": "مقدماتی تا عالی"
		},
		{
			"id": "ab-violin-pop-classic",
			"title": "ویولن کلاسیک و نئوکلاسیک",
			"category": "سازهای زهی آرشه‌ای",
			"branch": "abadan",
			"branchSchedule": "دوشنبه و پنج‌شنبه | ۱۶:۰۰ تا ۲۱:۰۰",
			"instructorName": "استاد کیانوش شهبازی",
			"shortDesc": "آموزش گام‌به‌گام ویولن در شعبه آبادان با متد استاندارد جهانی، تمرکز ویژه بر ژوست‌نوازی، سونوریته شفاف و اجرای قطعات ماندگار.",
			"bullets": [
				"اصلاح کامل استایل قرارگیری ویولن روی شانه و فرم استاندارد دست راست روی آرشه",
				"تمرینات هدفمند گوش و سولفژ همزمان با نوازندگی برای رسیدن به صدای کاملاً کوک",
				"همنوازی دوئت ویولن و پیانو در کلاس‌های شعبه آبادان"
			],
			"audience": "کودکان، نوجوانان و بزرگسالان",
			"ageRange": "۷ سال به بالا",
			"instruments": ["ویولن"],
			"tuitionFee": 275e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: کنترل آرشه، انگشت‌گذاری اول تا چهارم روی چهار سیم و ملودی‌های پایه",
					"desc": "متد Suzuki ۱ و قطعات منتخب کلاسیک با بکینگ‌ترک پیانو"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: پوزیسیون سوم، تکنیک ویبراتو و اتودهای کایزر",
					"desc": "اجرای قطعات ویوالدی، باخ و آثار مشهور موسیقی فیلم"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: رپرتوار پیشرفته کلاسیک و ایرانی",
					"desc": "تکنوازی صحنه‌ای در سالن اصلی آموزشگاه چنگ"
				}
			],
			"description": "آموزش تخصصی ویولن در شعبه آبادان.",
			"image": "images/course-violin.webp",
			"ageGroup": "همه سنین",
			"instrumentType": "violin",
			"level": "مقدماتی تا عالی"
		},
		{
			"id": "ab-orff-kids",
			"title": "موسیقی کودک، بلز و استعدادیابی (شعبه آبادان)",
			"category": "دپارتمان تخصصی کودک",
			"branch": "abadan",
			"branchSchedule": "یکشنبه و سه‌شنبه | ۱۶:۰۰ تا ۱۹:۰۰",
			"instructorName": "استاد نگین درخشان",
			"shortDesc": "کلاس‌های شاد و تخصصی موسیقی کودک (ارف) ویژه خانواده‌های آبادانی؛ پرورش هوش شنیداری، ریتم، تمرکز و اعتمادبه‌نفس کودکان ۳ تا ۹ سال.",
			"bullets": [
				"فضای اختصاصی و ایمن کودک در شعبه آبادان",
				"آموزش شعرخوانی ریتمیک، بلز، زایلوفون، فلوت ریکوردر و تئاتر موزیکال کودک",
				"برگزاری جشن‌های پایان ترم و اجرای صحنه‌ای کودکان در حضور والدین"
			],
			"audience": "کودکان ۳ تا ۹ سال",
			"ageRange": "۳ تا ۹ سال",
			"instruments": [
				"بلز و زایلوفون",
				"فلوت ریکوردر",
				"پرکاشن کودک"
			],
			"tuitionFee": 195e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "سطح ۱: بازی‌های ریتمیک، شناخت رنگ‌های صوتی و هماهنگی چشم و دست",
					"desc": "ویژه سنین ۳.۵ تا ۵ سال"
				},
				{
					"id": "m2",
					"title": "سطح ۲: آموزش خطوط حامل، نت‌خوانی رنگی و نوازندگی بلز و زایلوفون",
					"desc": "ویژه سنین ۵ تا ۷ سال"
				},
				{
					"id": "m3",
					"title": "سطح ۳: فلوت ریکوردر، گروه‌نوازی ارف و هدایت به سمت ساز تخصصی",
					"desc": "ویژه سنین ۷ تا ۹ سال"
				}
			],
			"description": "دپارتمان تخصصی موسیقی کودک در شعبه آبادان.",
			"image": "images/course-orff.webp",
			"ageGroup": "کودکان (۳ تا ۹ سال)",
			"instrumentType": "child",
			"level": "مقدماتی تا پیشرفته کودک"
		},
		{
			"id": "ab-setar-oud",
			"title": "سه‌تار، عود (بربط) و موسیقی مقامی جنوب",
			"category": "موسیقی دستگاهی ایران",
			"branch": "abadan",
			"branchSchedule": "سه‌شنبه و پنج‌شنبه | ۱۷:۳۰ تا ۲۱:۰۰",
			"instructorName": "استاد سهراب پورناظری‌نژاد / استاد حامد بوشهری",
			"shortDesc": "آموزش تخصصی سه‌تار و عود (بربط) در شعبه آبادان با نگاهی ویژه به ردیف موسیقی ایرانی و نغمه‌های اصیل جنوب و خوزستان.",
			"bullets": [
				"آموزش تکنیک‌های مضراب‌گیری عود به شیوه مکتب منصور نریمان و نصیر شماع",
				"تدریس سه‌تار از مقدماتی تا ردیف‌نوازی و بداهه‌نوازی در مقام‌های ایرانی",
				"تلفیق اصالت موسیقی دستگاهی با رنگ‌آمیزی ریتمیک موسیقی جنوب ایران"
			],
			"audience": "نوجوانان و بزرگسالان",
			"ageRange": "۱۰ سال به بالا",
			"instruments": ["عود (بربط)", "سه‌تار"],
			"tuitionFee": 245e4,
			"sessionCount": 10,
			"syllabus": [
				{
					"id": "m1",
					"title": "ترم ۱ تا ۲: شناخت ساز، مضراب‌گیری صحیح و نت‌خوانی در پوزیسیون اول",
					"desc": "متد هنرستان برای عود و سه‌تار"
				},
				{
					"id": "m2",
					"title": "ترم ۳ تا ۵: دستگاه شور، همایون و اصفهان به همراه قطعات پیش‌درآمد و رنگ",
					"desc": "تکنیک‌های تزیینی، گلیساندو و جمله‌بندی ملودیک"
				},
				{
					"id": "m3",
					"title": "ترم ۶ به بالا: بداهه‌نوازی، تقاسیم عود و تکنوازی پیشرفته",
					"desc": "همنوازی در آنسامبل سنتی شعبه آبادان"
				}
			],
			"description": "آموزش تخصصی عود (بربط) و سه‌تار در شعبه آبادان.",
			"image": "images/course-oud.webp",
			"ageGroup": "نوجوانان و بزرگسالان",
			"instrumentType": "string",
			"level": "مقدماتی تا عالی"
		}
	],
	teachersCMS: {
		"eyebrow": "هیئت علمی و شورای آموزشی چنگ",
		"titleLine1": "اساتید برجسته به",
		"titleAccent": "تفکیک شعبه خرمشهر و آبادان",
		"description": "اساتید آموزشگاه موسیقی چنگ در دو شعبه خرمشهر و آبادان از میان فارغ‌التحصیلان دانشگاه‌های هنر و نوازندگان صاحب‌سبک صحنه برگزیده شده‌اند. برای مشاهده اساتید هر شهر، شعبه مورد نظر را انتخاب کنید.",
		"khorramshahrTabLabel": "شعبه خرمشهر",
		"abadanTabLabel": "شعبه آبادان",
		"khorramshahrNote": "اساتید مستقر در شعبه خرمشهر — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.",
		"abadanNote": "اساتید مستقر در شعبه آبادان — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.",
		"ctaBannerTitle": "تعیین سطح و مشاوره انتخاب استاد در شعبه دلخواه شما",
		"ctaBannerDesc": "پیش از ثبت‌نام قطعی، یک جلسه معارفه و ارزیابی فیزیک دست و استعداد شنیداری با استاد مربوطه در شعبه خرمشهر یا آبادان برای شما هماهنگ می‌شود."
	},
	teachers: [
		{
			"id": "t-kh-1",
			"name": "استاد سیاوش راد",
			"role": "سرپرست دپارتمان پیانو و هارمونی",
			"specialty": "پیانو کلاسیک، هارمونی و آهنگسازی",
			"branch": "khorramshahr",
			"attendanceDays": "شنبه، دوشنبه و چهارشنبه (شعبه خرمشهر)",
			"image": "images/teacher-siavash.webp",
			"experienceYears": 18,
			"education": "کارشناسی ارشد نوازندگی پیانو از دانشگاه هنر تهران",
			"stageRecords": [
				"تکنواز پیانو در تالار رودکی و فرهنگسرای نیاوران (۱۳۹۴ تا ۱۴۰۱)",
				"رهبر و تنظیم‌کننده ارکستر مجلسی چنگ در ۶ دوره رسیتال سالانه خرمشهر",
				"داور بخش نوازندگی کلاسیک جشنواره موسیقی فجر استان خوزستان"
			],
			"pedagogy": "تمرکز بر درک ساختار هارمونیک قطعه، رهایی عضلات دست و پرورش بیان موسیقایی منحصر‌به‌فرد در هر هنرجو بدون کپی‌برداری مکانیکی.",
			"instruments": ["پیانو کلاسیک", "هارمونی و کنترپوان"],
			"quote": "پیانو فقط فشردن کلاویه‌ها نیست؛ هنر شنیدن سکوت میان نت‌ها و تبدیل احساس به طنین است.",
			"courseName": "پیانو کلاسیک و معاصر"
		},
		{
			"id": "t-kh-2",
			"name": "استاد سهراب پورناظری‌نژاد",
			"role": "استاد ارشد دپارتمان موسیقی دستگاهی",
			"specialty": "تار، سه‌تار و ردیف‌نوازی ایرانی",
			"branch": "khorramshahr",
			"attendanceDays": "یکشنبه، سه‌شنبه و پنج‌شنبه (شعبه خرمشهر)",
			"image": "images/teacher-sohrab.webp",
			"experienceYears": 22,
			"education": "فارغ‌التحصیل ممتاز هنرستان عالی موسیقی و کارشناس نوازندگی ایرانی",
			"stageRecords": [
				"بیش از دو دهه سابقه اجرا و کنسرت‌های پژوهشی موسیقی دستگاهی در خوزستان و تهران",
				"تألیف مجموعه اتودهای مضرابی برای هنرجویان دوره متوسطه و عالی تار و سه‌تار",
				"پرورش بیش از ۴۰ هنرجوی راه‌یافته به دانشگاه‌های موسیقی و جشنواره‌های ملی جوان"
			],
			"pedagogy": "پیوند میان انضباط تکنیکی مکتب هنرستان با روح آزاد بداهه‌نوازی و شناخت عمیق ردیف موسیقی اصیل ایران.",
			"instruments": ["تار", "سه‌تار"],
			"quote": "ساز ایرانی آیینه‌ی روح نوازنده است؛ تا زخمه از دل برنخیزد، بر دل نخواهد نشست.",
			"courseName": "تار و سه‌تار (مکتب اصیل ایرانی)"
		},
		{
			"id": "t-kh-3",
			"name": "استاد ارغوان رستگار",
			"role": "مدرس تخصصی سنتور و کمانچه",
			"specialty": "سنتور، کمانچه و گروه‌نوازی ایرانی",
			"branch": "khorramshahr",
			"attendanceDays": "شنبه و سه‌شنبه (شعبه خرمشهر)",
			"image": "images/teacher-arghavan.webp",
			"experienceYears": 14,
			"education": "کارشناسی نوازندگی ساز ایرانی از دانشگاه فرهنگ و هنر",
			"stageRecords": [
				"سرپرست گروه همنوازی سازهای مضرابی و آرشه‌ای آموزشگاه موسیقی چنگ",
				"کسب مقام اول تکنوازی سنتور در جشنواره موسیقی منطقه‌ای جنوب کشور",
				"همکاری در ضبط بیش از ۱۵ اثر استودیویی و آلبوم موسیقی بی‌کلام ایرانی"
			],
			"pedagogy": "آموزش گام‌به‌گام با حوصله و دقت بالا در کوک، مضراب‌گذاری متوازن و تقویت اعتمادبه‌نفس هنرجو برای حضور در گروه‌نوازی.",
			"instruments": ["سنتور", "کمانچه"],
			"quote": "نظم در مضراب و لطافت در بیان، دو بال پرواز در موسیقی دستگاهی ایران هستند.",
			"courseName": "سنتور و کمانچه تخصصی"
		},
		{
			"id": "t-kh-4",
			"name": "استاد مهسا طاهری",
			"role": "مدیر دپارتمان تخصصی موسیقی کودک (خرمشهر)",
			"specialty": "موسیقی کودک (متد کارل اُرف)، بلز و فلوت ریکوردر",
			"branch": "khorramshahr",
			"attendanceDays": "شنبه، دوشنبه و چهارشنبه (شعبه خرمشهر)",
			"image": "images/teacher-mahsa.webp",
			"experienceYears": 11,
			"education": "دارای گواهینامه بین‌المللی پداگوژی اُرف-شول‌ورک و روان‌شناسی تربیتی کودک",
			"stageRecords": [
				"طراح و کارگردان بیش از ۲۰ کنسرت و نمایش موزیکال کودک در خرمشهر و آبادان",
				"برگزاری کارگاه‌های تخصصی «موسیقی، بازی و تکامل مغز کودک» ویژه والدین",
				"آموزش بیش از ۵۰۰ کودک و هدایت موفق آن‌ها به سازهای تخصصی پیانو، ویولن و گیتار"
			],
			"pedagogy": "آموزش بدون استرس از طریق بازی، داستان‌پردازی ریتمیک و مشارکت گروهی؛ به‌گونه‌ای که کودک عاشق کشف دنیای صداها شود.",
			"instruments": [
				"موسیقی کودک (اُرف)",
				"بلز و زایلوفون",
				"فلوت ریکوردر"
			],
			"quote": "هر کودکی با یک ریتم درونی متولد می‌شود؛ هنر ما بیدار کردن این شادی پنهان است.",
			"courseName": "موسیقی کودک و اُرف-شول‌ورک (Orff)"
		},
		{
			"id": "t-ab-1",
			"name": "استاد رامین فرهادپور",
			"role": "سرپرست دپارتمان گیتار (شعبه آبادان)",
			"specialty": "گیتار فلامنکو، کلاسیک و آکوستیک",
			"branch": "abadan",
			"attendanceDays": "شنبه، دوشنبه و چهارشنبه (شعبه آبادان)",
			"image": "images/teacher-ramin.webp",
			"experienceYears": 16,
			"education": "کارشناس موسیقی و پژوهشگر سبک‌های فلامنکو و کلاسیک اسپانیا",
			"stageRecords": [
				"بنیان‌گذار و سولیست کوارتت گیتار فلامنکو جنوب با اجراهای متعدد در آبادان، اهواز و شیراز",
				"برگزاری مسترکلاس‌های تخصصی تکنیک و کمپاس فلامنکو در آموزشگاه چنگ",
				"تنظیم ده‌ها قطعه فولکلور جنوب ایران برای دونوازی و آنسامبل گیتار"
			],
			"pedagogy": "تفکیک دقیق تکنیک دست راست و چپ، آموزش علمی ریتم و کمپاس، و رساندن هنرجو به استقلال کامل در اجرای قطعات سولو.",
			"instruments": [
				"گیتار فلامنکو",
				"گیتار کلاسیک",
				"گیتار آکوستیک"
			],
			"quote": "گیتار یک ارکستر شش‌سیمه است که در آغوش شما نفس می‌کشد.",
			"courseName": "گیتار کلاسیک، فلامنکو و آکوستیک"
		},
		{
			"id": "t-ab-2",
			"name": "استاد نیلوفر جاوید",
			"role": "استاد پیانو و سولفژ (شعبه آبادان)",
			"specialty": "پیانو کلاسیک، نئوکلاسیک و تربیت شنوایی",
			"branch": "abadan",
			"attendanceDays": "یکشنبه، سه‌شنبه و پنج‌شنبه (شعبه آبادان)",
			"image": "images/teacher-niloufar.webp",
			"experienceYears": 13,
			"education": "کارشناسی نوازندگی ساز جهانی (پیانو) از دانشگاه هنر",
			"stageRecords": [
				"آکمپانیست (همنواز پیانو) در رسیتال‌های زهی و آوازی آموزشگاه موسیقی چنگ آبادان",
				"کسب لوح تقدیر بهترین مدرس پیانو نوجوانان در فستیوال آموزشگاه‌های آزاد خوزستان",
				"اجرای رسیتال‌های دونوازی پیانو (چهار دست) بر روی آثار شوبرت و راخمانینف"
			],
			"pedagogy": "ایجاد توازن میان نت‌خوانی سریع، تکنیک نرم انگشتان و لذت بردن از اجرای قطعات زیبا از همان ماه‌های نخست آموزش.",
			"instruments": ["پیانو کلاسیک و پاپ", "سولفژ و تئوری"],
			"quote": "زیباترین لحظه تدریس، زمانی است که هنرجو برای اولین بار قطعه مورد علاقه‌اش را با چشمان بسته می‌نوازد.",
			"courseName": "پیانو کلاسیک، پاپ و هارمونی کاربردی"
		},
		{
			"id": "t-ab-3",
			"name": "استاد کیانوش شهبازی",
			"role": "سرپرست دپارتمان سازهای زهی آرشه‌ای (آبادان و خرمشهر)",
			"specialty": "ویولن کلاسیک، ویولن ایرانی و ویولنسل",
			"branch": "both",
			"attendanceDays": "دوشنبه و پنج‌شنبه (آبادان) | یکشنبه و چهارشنبه (خرمشهر)",
			"image": "images/teacher-kianoush.webp",
			"experienceYears": 19,
			"education": "کارشناسی ارشد نوازندگی ویولن و رهبری آنسامبل زهی",
			"stageRecords": [
				"کنسرت‌مایستر آنسامبل زهی خوزستان با بیش از ۵۰ اجرای صحنه‌ای رسمی",
				"سابقه همکاری با ارکستر سمفونیک و گروه‌های مجلسی معتبر کشور",
				"تربیت نسل جدید نوازندگان ویولن در آبادان و خرمشهر طی دو دهه فعالیت مستمر"
			],
			"pedagogy": "حساسیت بالا روی کوک دقیق (Intonation)، کیفیت کشش آرشه و ساختن بنیان تکنیکی استاندارد که هنرجو را تا سطوح حرفه‌ای یاری کند.",
			"instruments": [
				"ویولن کلاسیک",
				"ویولن ایرانی",
				"ویولنسل"
			],
			"quote": "در ویولن، میلی‌مترها تفاوت میان یک صدای معمولی و یک نغمه‌ی جاودانه را رقم می‌زنند.",
			"courseName": "ویولن کلاسیک و نئوکلاسیک"
		},
		{
			"id": "t-ab-4",
			"name": "استاد فرزاد بهبهانی",
			"role": "استاد سازهای کوبه‌ای و ریتم (شعبه آبادان)",
			"specialty": "تنبک، دف، کاخون و ریتم‌شناسی ادواری",
			"branch": "abadan",
			"attendanceDays": "شنبه و چهارشنبه (شعبه آبادان)",
			"image": "images/teacher-farzad.webp",
			"experienceYears": 15,
			"education": "فارغ‌التحصیل نوازندگی سازهای کوبه‌ای و شاگرد ارشد مکتب بهمن رجبی",
			"stageRecords": [
				"سرپرست گروه کوبه‌ای و دف‌نوازان چنگ در آبادان با اجراهای پرشور سالانه",
				"نوازنده پرکاشن و تنبک در فستیوال‌های موسیقی مقامی و تلفیقی جنوب ایران",
				"طراح کارگاه‌های تخصصی «تربیت حس ریتم برای تمامی نوازندگان» در شعبه آبادان"
			],
			"pedagogy": "تبدیل مفاهیم پیچیده متر و ریتم به الگوهای ملموس بدنی و شنیداری، به همراه انرژی بالا در کلاس‌های فردی و گروهی.",
			"instruments": [
				"تنبک",
				"دف",
				"کاخون"
			],
			"quote": "ریتم، ضربان قلب موسیقی است؛ بدون ریتم استوار، هیچ ملودی‌ای جان نمی‌گیرد.",
			"courseName": "تنبک، دف، کاخون و پرکاشن"
		}
	],
	storyCMS: {
		"eyebrow": "روایت نوزده سال اصالت (۱۳۸۵ – ۱۴۰۴)",
		"titleLine1": "میراث شنیداری",
		"titleAccent": "خرمشهر و آبادان",
		"leadParagraph": "آموزشگاه موسیقی چنگ در سال ۱۳۸۵ با یک رؤیای روشن در خرمشهر بنیان نهاده شد: ایجاد فضایی آکادمیک، امن و اصیل که در آن موسیقی نه به‌عنوان یک سرگرمی گذرا، بلکه به‌عنوان یک هنر والای انسانی و علمی تدریس شود.",
		"secondParagraph": "با استقبال گسترده خانواده‌ها و هنرجویان در جنوب خوزستان، فعالیت چنگ با راه‌اندازی شعبه تخصصی آبادان گسترش یافت. امروز مفتخریم که با بهره‌گیری از پلاتوهای استاندارد آکوستیک و اساتید مجزا در هر دو شهر، میزبان بیش از هزار هنرجوی عاشق موسیقی هستیم.",
		"mainImage": "images/story-archive-hall.webp",
		"imageCaptionTitle": "بازسازی تصویری پلاتوی مرکزی، پیانو دیواری و سازهای ایرانی",
		"imageCaptionSub": "نشست تمرین همنوازی استاد و هنرجویان در تالار آکوستیک آموزشگاه موسیقی چنگ",
		"timelineEyebrow": "خط زمانی و نقاط عطف",
		"timelineTitle": "مسیر تکامل آکادمی چنگ",
		"timelineSubtitle": "از نخستین کلاس‌های خرمشهر تا شکل‌گیری دو شعبه تخصصی در خرمشهر و آبادان",
		"timeline": [
			{
				"id": "tl-1",
				"year": "۱۳۸۵",
				"title": "تأسیس شعبه مرکزی چنگ در خرمشهر",
				"desc": "آغاز فعالیت رسمی با اخذ مجوز وزارت فرهنگ و ارشاد اسلامی و راه‌اندازی دپارتمان‌های سازهای ایرانی و کلاسیک."
			},
			{
				"id": "tl-2",
				"year": "۱۳۹۱",
				"title": "بنیان‌گذاری دپارتمان تخصصی موسیقی کودک (اُرف)",
				"desc": "تجهیز نخستین کارگاه استاندارد موسیقی کودک در منطقه با سازهای کامل اُرف و متدهای روز تربیت شنیداری."
			},
			{
				"id": "tl-3",
				"year": "۱۳۹۶",
				"title": "افتتاح شعبه دوم در آبادان",
				"desc": "گسترش خانواده چنگ با راه‌اندازی شعبه آبادان و جذب کادر اساتید اختصاصی برای رفاه هنرجویان آبادانی."
			},
			{
				"id": "tl-4",
				"year": "۱۴۰۳",
				"title": "برگزاری چهل‌وپنجمین رسیتال فصلی و نوسازی دیجیتال",
				"desc": "ارتقای تجهیزات آکوستیک هر دو شعبه و راه‌اندازی سامانه هوشمند تعیین سطح، استعلام شهریه و پرتال هنرجویان."
			}
		]
	},
	statsCMS: {
		"eyebrow": "کارنامه رسمی در یک نگاه",
		"title": "آمار و شاخص‌های آکادمی موسیقی چنگ",
		"subtitle": "اعدادی که حاصل ۱۹ سال اعتماد مستمر خانواده‌های خرمشهر و آبادان به کیفیت آموزشی چنگ است.",
		"items": [
			{
				"id": "st-1",
				"target": 19,
				"suffix": " سال",
				"label": "سابقه فعالیت رسمی",
				"subtext": "از سال ۱۳۸۵ تا امروز در کنار هنرمندان جنوب"
			},
			{
				"id": "st-2",
				"target": 1250,
				"prefix": "+",
				"label": "هنرجوی آموزش‌دیده",
				"subtext": "در دو شعبه فعال خرمشهر و آبادان"
			},
			{
				"id": "st-3",
				"target": 26,
				"label": "استاد و مدرس تخصصی",
				"subtext": "کادر مجزا در دپارتمان‌های ایرانی، کلاسیک و کودک"
			},
			{
				"id": "st-4",
				"target": 48,
				"label": "رسیتال و کنسرت برگزارشده",
				"subtext": "اجراهای صحنه‌ای فصلی و سالانه هنرجویان"
			}
		]
	},
	eventsCMS: {
		"eyebrow": "تقویم اجراها و آرشیو تصویری",
		"titleLine1": "کنسرت‌ها، رسیتال‌ها و",
		"titleAccent": "گالری صحنه چنگ",
		"description": "در آموزشگاه موسیقی چنگ، کلاس درس تنها نیمی از مسیر است؛ نیمه دیگر، درخشش هنرجویان بر روی صحنه‌ی کنسرت‌های فصلی خرمشهر و آبادان است.",
		"featuredBadge1": "رویداد پیش‌رو • هر دو شعبه",
		"featuredBadge2": "ظرفیت محدود سالن",
		"featuredTitle": "رسیتال بزرگ فصلی هنرجویان شعبه خرمشهر و آبادان",
		"featuredDescription": "شبی به‌یادماندنی با اجرای تکنوازی و گروه‌نوازی منتخبی از هنرجویان پیانو، ویولن، گیتار، تار، سنتور و ارکستر کودکان اُرف در حضور خانواده‌ها و اساتید برجسته استان.",
		"featuredDate": "پنج‌شنبه ۲۵ اسفند ۱۴۰۳ | ساعت ۱۸:۳۰",
		"featuredLocation": "سالن اصلی آمفی‌تئاتر خرمشهر",
		"featuredImage": "IMG_0549_1600.webp",
		"videoBadge": "ویدیوی رسمی اجراهای صحنه‌ای",
		"videoTitle": "طنین چنگ؛ گزیده‌ای از رسیتال سالانه ارکستر و تکنوازان",
		"videoSubtitle": "کیفیت صدابرداری زنده از اجرای هنرجویان دوره‌های متوسطه و عالی بر روی صحنه",
		"videoDuration": "۰۴:۱۸ دقیقه",
		"videoEmbedUrl": "https://www.aparat.com/video/video/embed/videohash/c24589x/vt/frame",
		"videoPosterImage": "IMG_0549_1100.webp",
		"galleryEyebrow": "قاب‌های ماندگار از دو شعبه",
		"galleryTitle": "آلبوم تصویری اجراها و کارگاه‌ها",
		"gallerySubtitle": "برای مشاهده تصویر در ابعاد بزرگ‌تر و جزئیات هر اجرا، روی عکس کلیک کنید.",
		"galleryItems": [
			{
				"id": "gal-1",
				"title": "رسیتال پیانو و زهی — سالن اصلی خرمشهر",
				"category": "موسیقی کلاسیک",
				"date": "پاییز ۱۴۰۳",
				"location": "شعبه خرمشهر",
				"branch": "khorramshahr",
				"description": "اجرای تکنوازی پیانو، دوئت ویولن و رسیتال هنرجویان دوره متوسطه و عالی در سالن آکوستیک خرمشهر.",
				"image": "images/event-piano-strings.webp",
				"photos": [
					{
						"id": "gal-1-p1",
						"src": "images/event-piano-strings.webp",
						"thumb": "images/event-piano-strings_480.webp",
						"caption": "اجرای صحنه‌ای بخش پیانو و زهی — سالن اصلی خرمشهر"
					},
					{
						"id": "gal-1-p2",
						"src": "images/story-archive-hall.webp",
						"thumb": "images/story-archive-hall_480.webp",
						"caption": "فضای سالن اصلی پیش از آغاز رسیتال فصلی"
					},
					{
						"id": "gal-1-p3",
						"src": "images/course-piano.webp",
						"thumb": "images/course-piano_480.webp",
						"caption": "آماده‌سازی و کوک پیانو برای تکنوازی هنرجویان"
					},
					{
						"id": "gal-1-p4",
						"src": "images/course-violin.webp",
						"thumb": "images/course-violin_480.webp",
						"caption": "بخش همنوازی زهی آرشه‌ای در پارت دوم کنسرت"
					}
				],
				"span": "md:col-span-2 md:row-span-2"
			},
			{
				"id": "gal-2",
				"title": "همنوازی تار، سنتور و کمانچه",
				"category": "موسیقی دستگاهی ایران",
				"date": "تابستان ۱۴۰۳",
				"location": "شعبه خرمشهر",
				"branch": "khorramshahr",
				"description": "شب موسیقی اصیل ایرانی با حضور آنسامبل سازهای زهی و مضرابی شعبه مرکزی خرمشهر.",
				"image": "images/event-persian-ensemble.webp",
				"photos": [
					{
						"id": "gal-2-p1",
						"src": "images/event-persian-ensemble.webp",
						"thumb": "images/event-persian-ensemble_480.webp",
						"caption": "همنوازی گروه سازهای ایرانی روی صحنه خرمشهر"
					},
					{
						"id": "gal-2-p2",
						"src": "images/course-tar.webp",
						"thumb": "images/course-tar_480.webp",
						"caption": "بخش تکنوازی تار در دستگاه شور"
					},
					{
						"id": "gal-2-p3",
						"src": "images/course-santoor.webp",
						"thumb": "images/course-santoor_480.webp",
						"caption": "اجرای قطعه‌ی گروهی سنتور و تنبک"
					},
					{
						"id": "gal-2-p4",
						"src": "images/story-archive-manuscript.webp",
						"thumb": "images/story-archive-manuscript_480.webp",
						"caption": "پارتیتور و نت‌نویسی دست‌ساز قطعات رسیتال"
					}
				],
				"span": "md:col-span-1 md:row-span-1"
			},
			{
				"id": "gal-3",
				"title": "جشنواره پایان ترم ارکستر کودکان اُرف",
				"category": "دپارتمان کودک",
				"date": "بهار ۱۴۰۳",
				"location": "شعبه آبادان و خرمشهر",
				"branch": "both",
				"description": "اجرای شاد و گروهی هنرجویان خردسال و کودک با سازهای بلز، زیلوفون و کوبه‌ای در حضور خانواده‌ها.",
				"image": "images/event-kids-orff.webp",
				"photos": [
					{
						"id": "gal-3-p1",
						"src": "images/event-kids-orff.webp",
						"thumb": "images/event-kids-orff_480.webp",
						"caption": "اجرای نهایی ارکستر کودکان اُرف دو شعبه"
					},
					{
						"id": "gal-3-p2",
						"src": "images/course-orff.webp",
						"thumb": "images/course-orff_480.webp",
						"caption": "کارگاه ریتم‌خوانی و تمرین گروهی پیش از اجرا"
					},
					{
						"id": "gal-3-p3",
						"src": "images/story-archive-ensemble.webp",
						"thumb": "images/story-archive-ensemble_640.webp",
						"caption": "قاب پایانی جشنواره به همراه اساتید دپارتمان کودک"
					}
				],
				"span": "md:col-span-1 md:row-span-1"
			},
			{
				"id": "gal-4",
				"title": "کنسرت کوارتت گیتار فلامنکو و کلاسیک",
				"category": "دپارتمان گیتار",
				"date": "زمستان ۱۴۰۲",
				"location": "شعبه آبادان",
				"branch": "abadan",
				"description": "اجرای قطعات کلاسیک و فلامنکو توسط هنرجویان برتر دپارتمان گیتار و کوبه‌ای شعبه آبادان.",
				"image": "images/event-guitar-quartet.webp",
				"photos": [
					{
						"id": "gal-4-p1",
						"src": "images/event-guitar-quartet.webp",
						"thumb": "images/event-guitar-quartet_480.webp",
						"caption": "کوارتت گیتار شعبه آبادان در پارت اصلی کنسرت"
					},
					{
						"id": "gal-4-p2",
						"src": "images/course-guitar.webp",
						"thumb": "images/course-guitar_480.webp",
						"caption": "بخش تکنوازی گیتار کلاسیک و فلامنکو"
					},
					{
						"id": "gal-4-p3",
						"src": "images/course-percussion.webp",
						"thumb": "images/course-percussion_480.webp",
						"caption": "همراهی سازهای کوبه‌ای در رپرتوار فلامنکو"
					}
				],
				"span": "md:col-span-2 md:row-span-1"
			}
		]
	}
};
//#endregion
//#region src/data.ts
var COURSES_DATA = [
	{
		id: "kh-piano-classical",
		title: "پیانو کلاسیک و معاصر",
		category: "سازهای کلاویه‌ای",
		branch: "khorramshahr",
		branchSchedule: "شنبه، دوشنبه و چهارشنبه | ۱۶:۰۰ تا ۲۱:۰۰",
		instructorName: "استاد سیاوش راد / استاد نیلوفر جاوید",
		shortDesc: "آموزش جامع پیانو از تکنیک‌های پایه انگشت‌گذاری (هانون و چرنی) تا اجرای قطعات رپرتوار کلاسیک، رمانتیک و تنظیم‌های معاصر ایرانی در شعبه مرکزی خرمشهر.",
		bullets: [
			"اصلاح استایل نشستن، فرم مچ و استقلال انگشتان دو دست از جلسه نخست",
			"آموزش همزمان دشیفراژ (سایت‌ریدینگ)، سولفژ کاربردی و هارمونی پشت ساز",
			"آمادگی جهت شرکت در رسیتال‌های فصلی سالن اصلی چنگ خرمشهر"
		],
		audience: "نوجوانان و بزرگسالان",
		ageRange: "۸ سال به بالا",
		instruments: ["پیانو آکوستیک", "پیانو دیجیتال"],
		tuitionFee: 285e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: شناخت کلاویه، پوزیسیون دست و نت‌خوانی پایه در کلید سل و فا",
				desc: "تسلط بر متدهای Beyer و Thompson به همراه تمرینات استقلال انگشتان"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: تکنیک‌های سرعت، پدال‌گیری و قطعات دوره‌ی باروک و کلاسیک",
				desc: "اتودهای چرنی اپوس ۵۹۹، منوئت‌های باخ و سوناتین‌های کلمنتی"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: رپرتوار رمانتیک، آثار شوپن و قطعات پیانویی استاد جواد معروفی",
				desc: "تفسیر موزیکال، کنترل داینامیک پیشرفته و اجرای صحنه‌ای در کنسرت فصلی"
			}
		],
		description: "آموزش جامع پیانو از تکنیک‌های پایه انگشت‌گذاری تا اجرای قطعات رپرتوار کلاسیک و معاصر.",
		image: "images/course-piano.webp",
		ageGroup: "نوجوانان و بزرگسالان",
		instrumentType: "keyboard",
		level: "مقدماتی تا عالی",
		milestones: []
	},
	{
		id: "kh-tar-setar",
		title: "تار و سه‌تار (مکتب اصیل ایرانی)",
		category: "موسیقی دستگاهی ایران",
		branch: "khorramshahr",
		branchSchedule: "یکشنبه، سه‌شنبه و پنج‌شنبه | ۱۷:۰۰ تا ۲۱:۰۰",
		instructorName: "استاد سهراب پورناظری‌نژاد",
		shortDesc: "فرصتی کم‌نظیر در شعبه خرمشهر برای یادگیری مضراب‌نوازی اصیل، شناخت گوشه‌ها، ردیف میرزاعبدالله و بداهه‌نوازی در دستگاه‌های موسیقی ایرانی.",
		bullets: [
			"آموزش دقیق دست‌گرفتن ساز، زاویه مضراب و تکنیک‌های ریز، دراب و شلال",
			"تدریس گام‌به‌گام کتاب‌های هنرستان موسیقی ملی به همراه تجزیه و تحلیل مدال",
			"حضور در کارگاه‌های ماهانه‌ی همنوازی سازهای ایرانی شعبه خرمشهر"
		],
		audience: "نوجوانان و بزرگسالان",
		ageRange: "۱۰ سال به بالا",
		instruments: ["تار", "سه‌تار"],
		tuitionFee: 245e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: مبانی مضراب‌گیری، پوزیسیون اول و قطعات چهارمضراب و پیش‌درآمد ساده",
				desc: "کتاب اول هنرستان و قطعات منتخب در دستگاه شور و همایون"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: شناخت دستان‌بندی کامل، انتقال پوزیسیون و تصانیف قدما",
				desc: "آثار درویش‌خان، عارف قزوینی و علینقی وزیری"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: ردیف‌نوازی میرزاعبدالله و تکنیک‌های جواب‌آواز و بداهه‌نوازی",
				desc: "تحلیل جمله‌بندی ردیف و آمادگی جهت تکنوازی و گروه‌نوازی"
			}
		],
		description: "آموزش تخصصی تار و سه‌تار بر پایه متد هنرستان و ردیف‌نوازی اصیل ایرانی.",
		image: "images/course-tar.webp",
		ageGroup: "نوجوانان و بزرگسالان",
		instrumentType: "string",
		level: "مقدماتی تا عالی",
		milestones: []
	},
	{
		id: "kh-santoor-kamancheh",
		title: "سنتور و کمانچه تخصصی",
		category: "موسیقی دستگاهی ایران",
		branch: "khorramshahr",
		branchSchedule: "شنبه و سه‌شنبه | ۱۶:۳۰ تا ۲۰:۳۰",
		instructorName: "استاد ارغوان رستگار",
		shortDesc: "آموزش سنتور بر پایه دستور سنتور استاد فرامرز پایور و پشنگ کامکار، و کمانچه‌نوازی به شیوه مکتب بهاری و کلهر در شعبه خرمشهر.",
		bullets: [
			"کوک کردن دقیق سنتور و شناخت خرک‌ها، مضراب‌گیری نرم و توازن دو دست",
			"آموزش آرشه‌کشی اصولی کمانچه، اینتوناسیون دقیق و ویبراتوی ایرانی",
			"تلفیق رپرتوار کلاسیک ایرانی با قطعات معاصر و گروهی"
		],
		audience: "نوجوانان و بزرگسالان",
		ageRange: "۹ سال به بالا",
		instruments: ["سنتور", "کمانچه"],
		tuitionFee: 245e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: دستور سنتور پایور / شیوه کمانچه‌نوازی مکتب کمال‌الزمان",
				desc: "تثبیت استایل مضراب و آرشه، تسلط بر ریتم‌های پایه ۲/۴ و ۶/۸"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: دوره ابتدایی و متوسطه ردیف صبا و قطعات چهارمضراب",
				desc: "اجرای قطعات استاد پایور، مشکاتیان و بهاری"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: قطعات کنسرتینو، تکنوازی پیشرفته و همنوازی ارکسترال",
				desc: "تکنیک‌های سرعت، پاساژهای ترکیبی و اجرای صحنه‌ای"
			}
		],
		description: "آموزش سنتور بر پایه دستور سنتور استاد پایور و کمانچه‌نوازی اصیل.",
		image: "images/course-santoor.webp",
		ageGroup: "نوجوانان و بزرگسالان",
		instrumentType: "string",
		level: "مقدماتی تا عالی",
		milestones: []
	},
	{
		id: "kh-violin-cello",
		title: "ویولن و ویولنسل (کلاسیک و ایرانی)",
		category: "سازهای زهی آرشه‌ای",
		branch: "khorramshahr",
		branchSchedule: "یکشنبه و چهارشنبه | ۱۶:۰۰ تا ۲۱:۰۰",
		instructorName: "استاد کیانوش شهبازی",
		shortDesc: "آموزش آکادمیک ویولن (متد لئوپولد اوئر و سوزوکی) و ویولنسل با تمرکز بر تربیت شنوایی دقیق (Intonation) در شعبه خرمشهر.",
		bullets: [
			"کنترل وزن و زاویه آرشه برای تولید صدای شفاف و بدون خش از ماه اول",
			"آموزش پوزیسیون‌های ۱ تا ۷، دوبل‌نت‌ها و ویبراتوی گرم و کنترل‌شده",
			"امکان انتخاب مسیر تخصصی کلاسیک جهانی یا ویولن ایرانی (مکتب صبا و یاحقی)"
		],
		audience: "کودکان، نوجوانان و بزرگسالان",
		ageRange: "۷ سال به بالا",
		instruments: ["ویولن", "ویولنسل"],
		tuitionFee: 275e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: آناتومی دست چپ و راست، آرشه‌کشی روی سیم‌های آزاد و گام‌های یک اکتاو",
				desc: "متد Suzuki جلد ۱ و Le Violon جلد ۱"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: اتودهای ولفارت و کایزر، تعویض پوزیسیون و کنسرتوهای ویوالدی",
				desc: "تقویت تکنیک آرشه‌های استاکاتو، لگاتو و اسپیکاتو"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: کنسرتوهای باخ و موتسارت / ردیف ویولن ابوالحسن صبا",
				desc: "تکنوازی با همراهی پیانو در سالن اجرای چنگ خرمشهر"
			}
		],
		description: "آموزش آکادمیک ویولن و ویولنسل با تمرکز بر تربیت شنوایی دقیق.",
		image: "images/course-violin.webp",
		ageGroup: "همه سنین",
		instrumentType: "violin",
		level: "مقدماتی تا عالی",
		milestones: []
	},
	{
		id: "kh-orff-children",
		title: "موسیقی کودک و اُرف-شول‌ورک (Orff)",
		category: "دپارتمان تخصصی کودک",
		branch: "khorramshahr",
		branchSchedule: "شنبه، دوشنبه و چهارشنبه | ۱۵:۳۰ تا ۱۸:۳۰",
		instructorName: "استاد مهسا طاهری",
		shortDesc: "بیدار کردن هوش موسیقایی، هماهنگی عصب و عضله و پرورش ریتم و خلاقیت کودکان ۳ تا ۹ سال در فضایی شاد و استاندارد در شعبه خرمشهر.",
		bullets: [
			"آموزش ریتم‌خوانی و نت‌خوانی از طریق بازی‌های هدفمند حرکتی، شعر و رنگ",
			"نوازندگی با بلز، زایلوفون، متالوفون، فلوت ریکوردر و سازهای کوبه‌ای ارف",
			"آماده‌سازی علمی و روان‌شناختی کودک برای انتخاب ساز تخصصی در پایان دوره"
		],
		audience: "کودکان ۳ تا ۹ سال",
		ageRange: "۳ تا ۹ سال",
		instruments: [
			"بلز و زایلوفون",
			"فلوت ریکوردر",
			"سازهای کوبه‌ای کودک"
		],
		tuitionFee: 195e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "دوره مادروکودک و ارف ۱ (۳ تا ۵ سال): درک ضرب‌آهنگ، سکوت و زیر و بمی صداها",
				desc: "بازی‌های ریتمیک، قصه‌گویی موسیقایی و سازهای کوبه‌ای کوچک"
			},
			{
				id: "m2",
				title: "دوره ارف ۲ (۵ تا ۷ سال): بلزنوازی، زایلوفون و خواندن نت‌های خطوط حامل",
				desc: "اجرای قطعات گروهی کودکانه و تقویت تمرکز و حافظه شنیداری"
			},
			{
				id: "m3",
				title: "دوره فلوت ریکوردر و استعدادیابی ساز تخصصی (۷ تا ۹ سال)",
				desc: "تنفس صحیح، انگشت‌گذاری فلوت و مشاوره انتخاب ساز تخصصی آینده"
			}
		],
		description: "آموزش تخصصی موسیقی کودک به روش کارل اُرف در شعبه خرمشهر.",
		image: "images/course-orff.webp",
		ageGroup: "کودکان (۳ تا ۹ سال)",
		instrumentType: "child",
		level: "مقدماتی تا پیشرفته کودک",
		milestones: []
	},
	{
		id: "kh-vocal-solfege",
		title: "آواز ایرانی، صداسازی کلاسیک و سولفژ",
		category: "آواز و علوم نظری",
		branch: "khorramshahr",
		branchSchedule: "پنج‌شنبه‌ها | ۱۶:۰۰ تا ۲۰:۳۰",
		instructorName: "استاد بهرام یزدان‌پناه",
		shortDesc: "تربیت حنجره، تنفس دیافراگمی، رزونانس صدا، تحریرهای آواز اصیل ایرانی و دوره‌های جامع سولفژ و تربیت شنوایی (پوزولی) در شعبه خرمشهر.",
		bullets: [
			"تکنیک‌های علمی گرم‌کردن حنجره، گسترش وسعت صدایی و جلوگیری از خستگی تارهای صوتی",
			"آموزش ردیف آوازی استاد عبدالله دوامی و استاد محمدرضا شجریان",
			"کلاس‌های تخصصی سولفژ، دیکته موسیقی و تئوری بنیادی برای تمامی نوازندگان"
		],
		audience: "نوجوانان و بزرگسالان",
		ageRange: "۱۲ سال به بالا",
		instruments: ["صداسازی و آواز", "سولفژ و تئوری"],
		tuitionFee: 235e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: تنفس دیافراگمی، صداسازی پایه و سولفژ پارلاتی و کانتاتی",
				desc: "شناخت رزوناتورهای صورت و سینه، ژوست‌خوانی فواصل موسیقی"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: تصنیف‌خوانی اصیل، تلفیق شعر و موسیقی و تحریرهای پایه",
				desc: "بررسی اوزان عروضی شعر فارسی و اجرای تصانیف دوره قاجار و معاصر"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: آواز دستگاهی، مرکب‌خوانی و اجرای زنده با همراهی ساز",
				desc: "همنوازی و جواب‌آواز زنده با اساتید تار، کمانچه و سنتور آموزشگاه"
			}
		],
		description: "آموزش صداسازی علمی، آواز اصیل ایرانی و سولفژ تخصصی در شعبه خرمشهر.",
		image: "images/course-vocal.webp",
		ageGroup: "بزرگسالان و نوجوانان",
		instrumentType: "vocal",
		level: "مقدماتی تا عالی",
		milestones: []
	},
	{
		id: "ab-guitar-flamenco-pop",
		title: "گیتار کلاسیک، فلامنکو و آکوستیک",
		category: "سازهای زهی مضرابی",
		branch: "abadan",
		branchSchedule: "شنبه، دوشنبه و چهارشنبه | ۱۷:۰۰ تا ۲۱:۳۰",
		instructorName: "استاد رامین فرهادپور",
		shortDesc: "دپارتمان تخصصی گیتار در شعبه آبادان: آموزش آکادمیک گیتار کلاسیک، تکنیک‌های پرصلابت فلامنکو (راسگوادو، پیکادو، آلزاپوا) و آکوردنوازی پاپ.",
		bullets: [
			"آموزش تفکیک‌شده‌ی سه سبک کلاسیک، فلامنکو و پاپ بر اساس علاقه هنرجو در شعبه آبادان",
			"تمرینات تخصصی دست راست و چپ، آرپژنوازی پیشرفته و ریتم‌شناسی کاربردی",
			"برگزاری کارگاه‌های آنسامبل گیتار در پلاتوی شعبه آبادان (امیری)"
		],
		audience: "نوجوانان و بزرگسالان",
		ageRange: "۸ سال به بالا",
		instruments: [
			"گیتار کلاسیک",
			"گیتار فلامنکو",
			"گیتار آکوستیک و الکتریک"
		],
		tuitionFee: 255e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: استایل صحیح دست، نت‌خوانی در پوزیسیون اول و تکنیک‌های تیراندو و آپویاندو",
				desc: "قطعات پایه کارکاسی، سگویا و آکوردهای اصلی"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: تکنیک‌های باره‌گیری، لگاتو، راسگوادو و دستگاه‌های پایه فلامنکو / رپرتوار کلاسیک",
				desc: "قطعات تارگا، باخ و کمپاس‌های سولئا و بولریاس"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: اجرای قطعات کنسرتی پاکو د لوسیا، ویلالوبوس و تنظیم‌های پلی‌فونیک",
				desc: "آمادگی کامل جهت تکنوازی و اجرای گروهی در کنسرت فصلی آبادان"
			}
		],
		description: "آموزش تخصصی گیتار کلاسیک، فلامنکو و پاپ در شعبه آبادان.",
		image: "images/course-guitar.webp",
		ageGroup: "نوجوانان و بزرگسالان",
		instrumentType: "guitar",
		level: "مقدماتی تا عالی",
		milestones: []
	},
	{
		id: "ab-piano-jazz-classic",
		title: "پیانو کلاسیک، پاپ و هارمونی کاربردی",
		category: "سازهای کلاویه‌ای",
		branch: "abadan",
		branchSchedule: "یکشنبه، سه‌شنبه و پنج‌شنبه | ۱۶:۰۰ تا ۲۱:۰۰",
		instructorName: "استاد نیلوفر جاوید / استاد مانی تجدد",
		shortDesc: "ویژه هنرجویان شعبه آبادان: آموزش پیانو از صفر تا سطح پیشرفته به همراه آکوردشناسی، همراهی آواز و اجرای قطعات سینمایی و کلاسیک.",
		bullets: [
			"کلاس‌های مجهز به پیانوهای آکوستیک استاندارد در شعبه آبادان (خیابان امیری)",
			"آموزش همزمان نت‌خوانی دقیق کلاسیک و مهارت آکوردگیری و تنظیم پشت پیانو",
			"برنامه‌ریزی تمرینی هفتگی اختصاصی برای هنرجویان شاغل و دانش‌آموزان آبادانی"
		],
		audience: "کودکان، نوجوانان و بزرگسالان",
		ageRange: "۷ سال به بالا",
		instruments: ["پیانو آکوستیک", "پیانو دیجیتال"],
		tuitionFee: 285e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: آشنایی با کلاویه، نت‌خوانی دو دست و قطعات ملودیک پایه",
				desc: "متد Alfred Adult Piano / Michael Aaron به همراه تمرینات هانون"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: معکوس آکوردها، پدال ساستین و قطعات منتخب کلاسیک و نئوکلاسیک",
				desc: "آثار یان تیرسن، لودوویکو اینائودی، بتهوون و موتسارت"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: اتودهای شوپن، قطعات ایرانی و بداهه‌نوازی بر اساس چرخه آکورد",
				desc: "اجرای رسمی در رسیتال پیانو آموزشگاه موسیقی چنگ"
			}
		],
		description: "آموزش تخصصی پیانو کلاسیک و معاصر در شعبه آبادان.",
		image: "images/course-piano.webp",
		ageGroup: "همه سنین",
		instrumentType: "keyboard",
		level: "مقدماتی تا عالی",
		milestones: []
	},
	{
		id: "ab-percussion-tonbak-daf",
		title: "تنبک، دف، کاخون و پرکاشن",
		category: "سازهای کوبه‌ای و ریتمیک",
		branch: "abadan",
		branchSchedule: "شنبه و چهارشنبه | ۱۶:۳۰ تا ۲۰:۳۰",
		instructorName: "استاد فرزاد بهبهانی",
		shortDesc: "مرکز تخصصی سازهای کوبه‌ای در شعبه آبادان: آموزش تنبک به شیوه استاد بهمن رجبی و حسین تهرانی، دف‌نوازی خانقاهی و معاصر، و کاخون.",
		bullets: [
			"تسلط بر متر و ریتم‌های ساده، ترکیبی و لنگ (۵/۸، ۷/۸، ۱۰/۸) با متدهای نوین ریتم‌خوانی",
			"تقویت ریزهای پرقدرت، تکنیک‌های بشکن، پلنگ و جمله‌بندی‌های سولو",
			"حضور در گروه کوبه‌ای و دف‌نوازان شعبه آبادان جهت اجراهای صحنه‌ای"
		],
		audience: "کودکان، نوجوانان و بزرگسالان",
		ageRange: "۶ سال به بالا",
		instruments: [
			"تنبک",
			"دف",
			"کاخون و هنگ‌درام"
		],
		tuitionFee: 215e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: استایل دست‌ها، صداهای اصلی (تم، بک، چپ، راست) و ریتم‌خوانی پایه",
				desc: "متد آموزش تنبک حسین تهرانی / شیوه دف‌نوازی بیژن کامکار"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: تکنیک ریز پر، اشاره‌ها، سنکپ و ضدضرب در ریتم‌های ایرانی و تلفیقی",
				desc: "متد بهمن رجبی و قطعات دو نوازی و گروه‌نوازی"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: ریتم‌های لنگ ادواری، تکنوازی کنسرتی و همراهی با سازهای ملودیک",
				desc: "آمادگی جهت اجرای صحنه‌ای در گروه کوبه‌ای چنگ"
			}
		],
		description: "آموزش تنبک، دف و سازهای کوبه‌ای در شعبه آبادان.",
		image: "images/course-percussion.webp",
		ageGroup: "همه سنین",
		instrumentType: "percussion",
		level: "مقدماتی تا عالی",
		milestones: []
	},
	{
		id: "ab-violin-pop-classic",
		title: "ویولن کلاسیک و نئوکلاسیک",
		category: "سازهای زهی آرشه‌ای",
		branch: "abadan",
		branchSchedule: "دوشنبه و پنج‌شنبه | ۱۶:۰۰ تا ۲۱:۰۰",
		instructorName: "استاد کیانوش شهبازی / استاد سارا مهرجو",
		shortDesc: "آموزش گام‌به‌گام ویولن در شعبه آبادان با متد استاندارد جهانی، تمرکز ویژه بر ژوست‌نوازی، سونوریته شفاف و اجرای قطعات ماندگار.",
		bullets: [
			"اصلاح کامل استایل قرارگیری ویولن روی شانه و فرم استاندارد دست راست روی آرشه",
			"تمرینات هدفمند گوش و سولفژ همزمان با نوازندگی برای رسیدن به صدای کاملاً کوک",
			"همنوازی دوئت ویولن و پیانو در کلاس‌های شعبه آبادان"
		],
		audience: "کودکان، نوجوانان و بزرگسالان",
		ageRange: "۷ سال به بالا",
		instruments: ["ویولن"],
		tuitionFee: 275e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: کنترل آرشه، انگشت‌گذاری اول تا چهارم روی چهار سیم و ملودی‌های پایه",
				desc: "متد Suzuki ۱ و قطعات منتخب کلاسیک با بکینگ‌ترک پیانو"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: پوزیسیون سوم، تکنیک ویبراتو و اتودهای کایزر",
				desc: "اجرای قطعات ویوالدی، باخ و آثار مشهور موسیقی فیلم"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: رپرتوار پیشرفته کلاسیک و ایرانی",
				desc: "تکنوازی صحنه‌ای در سالن اصلی آموزشگاه چنگ"
			}
		],
		description: "آموزش تخصصی ویولن در شعبه آبادان.",
		image: "images/course-violin.webp",
		ageGroup: "همه سنین",
		instrumentType: "violin",
		level: "مقدماتی تا عالی",
		milestones: []
	},
	{
		id: "ab-orff-kids",
		title: "موسیقی کودک، بلز و استعدادیابی (شعبه آبادان)",
		category: "دپارتمان تخصصی کودک",
		branch: "abadan",
		branchSchedule: "یکشنبه و سه‌شنبه | ۱۶:۰۰ تا ۱۹:۰۰",
		instructorName: "استاد نگین درخشان",
		shortDesc: "کلاس‌های شاد و تخصصی موسیقی کودک (ارف) ویژه خانواده‌های آبادانی؛ پرورش هوش شنیداری، ریتم، تمرکز و اعتمادبه‌نفس کودکان ۳ تا ۹ سال.",
		bullets: [
			"فضای اختصاصی و ایمن کودک در شعبه آبادان (خیابان امیری، چهارراه امیری)",
			"آموزش شعرخوانی ریتمیک، بلز، زایلوفون، فلوت ریکوردر و تئاتر موزیکال کودک",
			"برگزاری جشن‌های پایان ترم و اجرای صحنه‌ای کودکان در حضور والدین"
		],
		audience: "کودکان ۳ تا ۹ سال",
		ageRange: "۳ تا ۹ سال",
		instruments: [
			"بلز و زایلوفون",
			"فلوت ریکوردر",
			"پرکاشن کودک"
		],
		tuitionFee: 195e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "سطح ۱: بازی‌های ریتمیک، شناخت رنگ‌های صوتی و هماهنگی چشم و دست",
				desc: "ویژه سنین ۳.۵ تا ۵ سال"
			},
			{
				id: "m2",
				title: "سطح ۲: آموزش خطوط حامل، نت‌خوانی رنگی و نوازندگی بلز و زایلوفون",
				desc: "ویژه سنین ۵ تا ۷ سال"
			},
			{
				id: "m3",
				title: "سطح ۳: فلوت ریکوردر، گروه‌نوازی ارف و هدایت به سمت ساز تخصصی",
				desc: "ویژه سنین ۷ تا ۹ سال"
			}
		],
		description: "دپارتمان تخصصی موسیقی کودک در شعبه آبادان.",
		image: "images/course-orff.webp",
		ageGroup: "کودکان (۳ تا ۹ سال)",
		instrumentType: "child",
		level: "مقدماتی تا پیشرفته کودک",
		milestones: []
	},
	{
		id: "ab-setar-oud",
		title: "سه‌تار، عود (بربط) و موسیقی مقامی جنوب",
		category: "موسیقی دستگاهی ایران",
		branch: "abadan",
		branchSchedule: "سه‌شنبه و پنج‌شنبه | ۱۷:۳۰ تا ۲۱:۰۰",
		instructorName: "استاد سهراب پورناظری‌نژاد / استاد حامد بوشهری",
		shortDesc: "آموزش تخصصی سه‌تار و عود (بربط) در شعبه آبادان با نگاهی ویژه به ردیف موسیقی ایرانی و نغمه‌های اصیل جنوب و خوزستان.",
		bullets: [
			"آموزش تکنیک‌های مضراب‌گیری عود به شیوه مکتب منصور نریمان و نصیر شماع",
			"تدریس سه‌تار از مقدماتی تا ردیف‌نوازی و بداهه‌نوازی در مقام‌های ایرانی",
			"تلفیق اصالت موسیقی دستگاهی با رنگ‌آمیزی ریتمیک موسیقی جنوب ایران"
		],
		audience: "نوجوانان و بزرگسالان",
		ageRange: "۱۰ سال به بالا",
		instruments: ["عود (بربط)", "سه‌تار"],
		tuitionFee: 245e4,
		sessionCount: 10,
		syllabus: [
			{
				id: "m1",
				title: "ترم ۱ تا ۲: شناخت ساز، مضراب‌گیری صحیح و نت‌خوانی در پوزیسیون اول",
				desc: "متد هنرستان برای عود و سه‌تار"
			},
			{
				id: "m2",
				title: "ترم ۳ تا ۵: دستگاه شور، همایون و اصفهان به همراه قطعات پیش‌درآمد و رنگ",
				desc: "تکنیک‌های تزیینی، گلیساندو و جمله‌بندی ملودیک"
			},
			{
				id: "m3",
				title: "ترم ۶ به بالا: بداهه‌نوازی، تقاسیم عود و تکنوازی پیشرفته",
				desc: "همنوازی در آنسامبل سنتی شعبه آبادان"
			}
		],
		description: "آموزش تخصصی عود (بربط) و سه‌تار در شعبه آبادان.",
		image: "images/course-oud.webp",
		ageGroup: "نوجوانان و بزرگسالان",
		instrumentType: "string",
		level: "مقدماتی تا عالی",
		milestones: []
	}
];
var TEACHERS_DATA = [
	{
		id: "t-kh-1",
		name: "استاد سیاوش راد",
		role: "سرپرست دپارتمان پیانو و هارمونی",
		specialty: "پیانو کلاسیک، هارمونی و آهنگسازی",
		branch: "khorramshahr",
		attendanceDays: "شنبه، دوشنبه و چهارشنبه (شعبه خرمشهر)",
		image: "images/teacher-siavash.webp",
		experienceYears: 18,
		education: "کارشناسی ارشد نوازندگی پیانو از دانشگاه هنر تهران",
		stageRecords: [
			"تکنواز پیانو در تالار رودکی و فرهنگسرای نیاوران (۱۳۹۴ تا ۱۴۰۱)",
			"رهبر و تنظیم‌کننده ارکستر مجلسی چنگ در ۶ دوره رسیتال سالانه خرمشهر",
			"داور بخش نوازندگی کلاسیک جشنواره موسیقی فجر استان خوزستان"
		],
		pedagogy: "تمرکز بر درک ساختار هارمونیک قطعه، رهایی عضلات دست و پرورش بیان موسیقایی منحصر‌به‌فرد در هر هنرجو بدون کپی‌برداری مکانیکی.",
		instruments: ["پیانو کلاسیک", "هارمونی و کنترپوان"],
		quote: "پیانو فقط فشردن کلاویه‌ها نیست؛ هنر شنیدن سکوت میان نت‌ها و تبدیل احساس به طنین است.",
		courseName: "پیانو کلاسیک و معاصر"
	},
	{
		id: "t-kh-2",
		name: "استاد سهراب پورناظری‌نژاد",
		role: "استاد ارشد دپارتمان موسیقی دستگاهی",
		specialty: "تار، سه‌تار و ردیف‌نوازی ایرانی",
		branch: "khorramshahr",
		attendanceDays: "یکشنبه، سه‌شنبه و پنج‌شنبه (شعبه خرمشهر)",
		image: "images/teacher-sohrab.webp",
		experienceYears: 22,
		education: "فارغ‌التحصیل ممتاز هنرستان عالی موسیقی و کارشناس نوازندگی ایرانی",
		stageRecords: [
			"بیش از دو دهه سابقه اجرا و کنسرت‌های پژوهشی موسیقی دستگاهی در خوزستان و تهران",
			"تألیف مجموعه اتودهای مضرابی برای هنرجویان دوره متوسطه و عالی تار و سه‌تار",
			"پرورش بیش از ۴۰ هنرجوی راه‌یافته به دانشگاه‌های موسیقی و جشنواره‌های ملی جوان"
		],
		pedagogy: "پیوند میان انضباط تکنیکی مکتب هنرستان با روح آزاد بداهه‌نوازی و شناخت عمیق ردیف موسیقی اصیل ایران.",
		instruments: ["تار", "سه‌تار"],
		quote: "ساز ایرانی آیینه‌ی روح نوازنده است؛ تا زخمه از دل برنخیزد، بر دل نخواهد نشست.",
		courseName: "تار و سه‌تار (مکتب اصیل ایرانی)"
	},
	{
		id: "t-kh-3",
		name: "استاد ارغوان رستگار",
		role: "مدرس تخصصی سنتور و کمانچه",
		specialty: "سنتور، کمانچه و گروه‌نوازی ایرانی",
		branch: "khorramshahr",
		attendanceDays: "شنبه و سه‌شنبه (شعبه خرمشهر)",
		image: "images/teacher-arghavan.webp",
		experienceYears: 14,
		education: "کارشناسی نوازندگی ساز ایرانی از دانشگاه فرهنگ و هنر",
		stageRecords: [
			"سرپرست گروه همنوازی سازهای مضرابی و آرشه‌ای آموزشگاه موسیقی چنگ",
			"کسب مقام اول تکنوازی سنتور در جشنواره موسیقی منطقه‌ای جنوب کشور",
			"همکاری در ضبط بیش از ۱۵ اثر استودیویی و آلبوم موسیقی بی‌کلام ایرانی"
		],
		pedagogy: "آموزش گام‌به‌گام با حوصله و دقت بالا در کوک، مضراب‌گذاری متوازن و تقویت اعتمادبه‌نفس هنرجو برای حضور در گروه‌نوازی.",
		instruments: ["سنتور", "کمانچه"],
		quote: "نظم در مضراب و لطافت در بیان، دو بال پرواز در موسیقی دستگاهی ایران هستند.",
		courseName: "سنتور و کمانچه تخصصی"
	},
	{
		id: "t-kh-4",
		name: "استاد مهسا طاهری",
		role: "مدیر دپارتمان تخصصی موسیقی کودک (خرمشهر)",
		specialty: "موسیقی کودک (متد کارل اُرف)، بلز و فلوت ریکوردر",
		branch: "khorramshahr",
		attendanceDays: "شنبه، دوشنبه و چهارشنبه (شعبه خرمشهر)",
		image: "images/teacher-mahsa.webp",
		experienceYears: 11,
		education: "دارای گواهینامه بین‌المللی پداگوژی اُرف-شول‌ورک و روان‌شناسی تربیتی کودک",
		stageRecords: [
			"طراح و کارگردان بیش از ۲۰ کنسرت و نمایش موزیکال کودک در خرمشهر و آبادان",
			"برگزاری کارگاه‌های تخصصی «موسیقی، بازی و تکامل مغز کودک» ویژه والدین",
			"آموزش بیش از ۵۰۰ کودک و هدایت موفق آن‌ها به سازهای تخصصی پیانو، ویولن و گیتار"
		],
		pedagogy: "آموزش بدون استرس از طریق بازی، داستان‌پردازی ریتمیک و مشارکت گروهی؛ به‌گونه‌ای که کودک عاشق کشف دنیای صداها شود.",
		instruments: [
			"موسیقی کودک (اُرف)",
			"بلز و زایلوفون",
			"فلوت ریکوردر"
		],
		quote: "هر کودکی با یک ریتم درونی متولد می‌شود؛ هنر ما بیدار کردن این شادی پنهان است.",
		courseName: "موسیقی کودک و اُرف-شول‌ورک (Orff)"
	},
	{
		id: "t-ab-1",
		name: "استاد رامین فرهادپور",
		role: "سرپرست دپارتمان گیتار (شعبه آبادان)",
		specialty: "گیتار فلامنکو، کلاسیک و آکوستیک",
		branch: "abadan",
		attendanceDays: "شنبه، دوشنبه و چهارشنبه (شعبه آبادان)",
		image: "images/teacher-ramin.webp",
		experienceYears: 16,
		education: "کارشناس موسیقی و پژوهشگر سبک‌های فلامنکو و کلاسیک اسپانیا",
		stageRecords: [
			"بنیان‌گذار و سولیست کوارتت گیتار فلامنکو جنوب با اجراهای متعدد در آبادان، اهواز و شیراز",
			"برگزاری مسترکلاس‌های تخصصی تکنیک و کمپاس فلامنکو در آموزشگاه چنگ",
			"تنظیم ده‌ها قطعه فولکلور جنوب ایران برای دونوازی و آنسامبل گیتار"
		],
		pedagogy: "تفکیک دقیق تکنیک دست راست و چپ، آموزش علمی ریتم و کمپاس، و رساندن هنرجو به استقلال کامل در اجرای قطعات سولو.",
		instruments: [
			"گیتار فلامنکو",
			"گیتار کلاسیک",
			"گیتار آکوستیک"
		],
		quote: "گیتار یک ارکستر شش‌سیمه است که در آغوش شما نفس می‌کشد.",
		courseName: "گیتار کلاسیک، فلامنکو و آکوستیک"
	},
	{
		id: "t-ab-2",
		name: "استاد نیلوفر جاوید",
		role: "استاد پیانو و سولفژ (شعبه آبادان)",
		specialty: "پیانو کلاسیک، نئوکلاسیک و تربیت شنوایی",
		branch: "abadan",
		attendanceDays: "یکشنبه، سه‌شنبه و پنج‌شنبه (شعبه آبادان)",
		image: "images/teacher-niloufar.webp",
		experienceYears: 13,
		education: "کارشناسی نوازندگی ساز جهانی (پیانو) از دانشگاه هنر",
		stageRecords: [
			"آکمپانیست (همنواز پیانو) در رسیتال‌های زهی و آوازی آموزشگاه موسیقی چنگ آبادان",
			"کسب لوح تقدیر بهترین مدرس پیانو نوجوانان در فستیوال آموزشگاه‌های آزاد خوزستان",
			"اجرای رسیتال‌های دونوازی پیانو (چهار دست) بر روی آثار شوبرت و راخمانینف"
		],
		pedagogy: "ایجاد توازن میان نت‌خوانی سریع، تکنیک نرم انگشتان و لذت بردن از اجرای قطعات زیبا از همان ماه‌های نخست آموزش.",
		instruments: ["پیانو کلاسیک و پاپ", "سولفژ و تئوری"],
		quote: "زیباترین لحظه تدریس، زمانی است که هنرجو برای اولین بار قطعه مورد علاقه‌اش را با چشمان بسته می‌نوازد.",
		courseName: "پیانو کلاسیک، پاپ و هارمونی کاربردی"
	},
	{
		id: "t-ab-3",
		name: "استاد کیانوش شهبازی",
		role: "سرپرست دپارتمان سازهای زهی آرشه‌ای (آبادان و خرمشهر)",
		specialty: "ویولن کلاسیک، ویولن ایرانی و ویولنسل",
		branch: "abadan",
		attendanceDays: "دوشنبه و پنج‌شنبه (آبادان) | یکشنبه و چهارشنبه (خرمشهر)",
		image: "images/teacher-kianoush.webp",
		experienceYears: 19,
		education: "کارشناسی ارشد نوازندگی ویولن و رهبری آنسامبل زهی",
		stageRecords: [
			"کنسرت‌مایستر آنسامبل زهی خوزستان با بیش از ۵۰ اجرای صحنه‌ای رسمی",
			"سابقه همکاری با ارکستر سمفونیک و گروه‌های مجلسی معتبر کشور",
			"تربیت نسل جدید نوازندگان ویولن در آبادان و خرمشهر طی دو دهه فعالیت مستمر"
		],
		pedagogy: "حساسیت بالا روی کوک دقیق (Intonation)، کیفیت کشش آرشه و ساختن بنیان تکنیکی استاندارد که هنرجو را تا سطوح حرفه‌ای یاری کند.",
		instruments: [
			"ویولن کلاسیک",
			"ویولن ایرانی",
			"ویولنسل"
		],
		quote: "در ویولن، میلی‌مترها تفاوت میان یک صدای معمولی و یک نغمه‌ی جاودانه را رقم می‌زنند.",
		courseName: "ویولن کلاسیک و نئوکلاسیک"
	},
	{
		id: "t-ab-4",
		name: "استاد فرزاد بهبهانی",
		role: "استاد سازهای کوبه‌ای و ریتم (شعبه آبادان)",
		specialty: "تنبک، دف، کاخون و ریتم‌شناسی ادواری",
		branch: "abadan",
		attendanceDays: "شنبه و چهارشنبه (شعبه آبادان)",
		image: "images/teacher-farzad.webp",
		experienceYears: 15,
		education: "فارغ‌التحصیل نوازندگی سازهای کوبه‌ای و شاگرد ارشد مکتب بهمن رجبی",
		stageRecords: [
			"سرپرست گروه کوبه‌ای و دف‌نوازان چنگ در آبادان با اجراهای پرشور سالانه",
			"نوازنده پرکاشن و تنبک در فستیوال‌های موسیقی مقامی و تلفیقی جنوب ایران",
			"طراح کارگاه‌های تخصصی «تربیت حس ریتم برای تمامی نوازندگان» در شعبه آبادان"
		],
		pedagogy: "تبدیل مفاهیم پیچیده متر و ریتم به الگوهای ملموس بدنی و شنیداری، به همراه انرژی بالا در کلاس‌های فردی و گروهی.",
		instruments: [
			"تنبک",
			"دف",
			"کاخون"
		],
		quote: "ریتم، ضربان قلب موسیقی است؛ بدون ریتم استوار، هیچ ملودی‌ای جان نمی‌گیرد.",
		courseName: "تنبک، دف، کاخون و پرکاشن"
	}
];
var DEFAULT_HERO_CMS = {
	topBadge: "تأسیس ۱۳۸۵ • خرمشهر و آبادان • با مجوز رسمی درجه یک وزارت فرهنگ و ارشاد اسلامی",
	mainTitle: "آموزشگاه موسیقی چنگ",
	subTitle: "نوزده سال اصالت در آموزش آکادمیک موسیقی؛ از کشف استعداد کودک تا تسلط بر صحنه در دو شعبه تخصصی خرمشهر و آبادان.",
	primaryCtaText: "رزرو جلسه مشاوره و تعیین سطح",
	secondaryCtaText: "مشاهده سازها به تفکیک شعبه",
	portalSectionLabel: "پورتال دسترسی سریع به بخش‌های آکادمی (برای ورود کلیک کنید)",
	portalCards: [
		{
			id: "courses",
			num: "۰۱",
			title: "سازها و دوره‌های آموزشی",
			subtitle: "برنامه کلاسی مجزای شعبه خرمشهر و شعبه آبادان + استعلام شهریه",
			meta: "۱۲ دپارتمان فعال در دو شعبه",
			badge: "برنامه دو شعبه"
		},
		{
			id: "teachers",
			num: "۰۲",
			title: "اساتید و هیئت علمی",
			subtitle: "معرفی اساتید شعبه خرمشهر و شعبه آبادان، روزهای حضور و سوابق صحنه‌ای",
			meta: "۲۵+ استاد برجسته دانشگاهی",
			badge: "تفکیک شعب"
		},
		{
			id: "story",
			num: "۰۳",
			title: "پیشینه، منشور و آمار چنگ",
			subtitle: "روایت ۱۹ سال فعالیت مستمر از ۱۳۸۵ تا امروز و استانداردهای آموزشی ما",
			meta: "تأسیس ۱۳۸۵ • خرمشهر و آبادان",
			badge: "تاریخچه و منشور"
		},
		{
			id: "events",
			num: "۰۴",
			title: "کنسرت‌ها و گالری اجراها",
			subtitle: "تقویم رسیتال‌های فصلی، ویدیوی صحنه و آرشیو تصویری اجرای هنرجویان",
			meta: "بیش از ۴۵ رسیتال و کنسرت رسمی",
			badge: "آرشیو صحنه"
		},
		{
			id: "matcher",
			num: "۰۵",
			title: "هوشمندساز انتخاب ساز",
			subtitle: "پاسخ به ۳ پرسش کوتاه برای کشف ساز متناسب با سن، روحیه و تایپ شخصیتی شما",
			meta: "مشاوره هوشمند در ۶۰ ثانیه",
			badge: "تست رایگان"
		},
		{
			id: "contact",
			num: "۰۶",
			title: "ثبت‌نام، تعیین سطح و آدرس شعب",
			subtitle: "رزرو آنلاین جلسه معارفه، مسیریابی گوگل‌مپ شعب خرمشهر و آبادان و تماس مستقیم",
			meta: "پاسخگویی همه‌روزه ۱۶ تا ۲۱",
			badge: "رزرو نوبت"
		}
	]
};
var DEFAULT_PROOF_STATS = [
	{
		id: "ps-1",
		num: "۱۹ سال",
		title: "سابقه درخشان آموزشی (از ۱۳۸۵)",
		desc: "نزدیک به دو دهه فعالیت مستمر و رسمی در تربیت نسل‌های پیاپی نوازندگان خرمشهر و آبادان."
	},
	{
		id: "ps-2",
		num: "۲ شعبه",
		title: "حضور فعال در خرمشهر و آبادان",
		desc: "دسترسی آسان هنرجویان هر دو شهر به پلاتوهای آکوستیک، سازهای استاندارد و کادر آموزشی مجزا."
	},
	{
		id: "ps-3",
		num: "+۱۲۰۰",
		title: "هنرجوی فعال و فارغ‌التحصیل صحنه",
		desc: "برگزاری منظم رسیتال‌های فصلی برای تجربه واقعی صحنه و دریافت گواهی پایان دوره."
	}
];
var DEFAULT_COURSES_CMS = {
	eyebrow: "دپارتمان‌های تخصصی آموزشگاه موسیقی چنگ",
	titleLine1: "سازها و دوره‌های",
	titleAccent: "آموزشی به تفکیک شعبه",
	description: "با توجه به تفاوت برنامه کلاسی و کادر اساتید در دو شعبه، لطفاً ابتدا شعبه مورد نظر خود (خرمشهر یا آبادان) را انتخاب نمایید تا دوره‌های فعال، روزهای تشکیل کلاس و شهریه همان شعبه را مشاهده کنید.",
	khorramshahrTabLabel: "شعبه خرمشهر (مرکزی)",
	abadanTabLabel: "شعبه آبادان (امیری)",
	khorramshahrBio: "شعبه مرکزی خرمشهر مجهز به پلاتوی گروه‌نوازی، دپارتمان جامع سازهای ایرانی (تار، سه‌تار، سنتور، کمانچه)، پیانو آکوستیک، ویولن و کارگاه تخصصی موسیقی کودک (اُرف) است.",
	abadanBio: "شعبه آبادان واقع در خیابان امیری، قطب تخصصی گیتار (کلاسیک، فلامنکو و پاپ)، پیانو، ویولن، سازهای کوبه‌ای (تنبک، دف، کاخون)، عود و دپارتمان موسیقی کودک است."
};
var DEFAULT_TEACHERS_CMS = {
	eyebrow: "هیئت علمی و شورای آموزشی چنگ",
	titleLine1: "اساتید برجسته به",
	titleAccent: "تفکیک شعبه خرمشهر و آبادان",
	description: "اساتید آموزشگاه موسیقی چنگ در دو شعبه خرمشهر و آبادان از میان فارغ‌التحصیلان دانشگاه‌های هنر و نوازندگان صاحب‌سبک صحنه برگزیده شده‌اند. برای مشاهده اساتید هر شهر، شعبه مورد نظر را انتخاب کنید.",
	khorramshahrTabLabel: "اساتید شعبه خرمشهر",
	abadanTabLabel: "اساتید شعبه آبادان",
	khorramshahrNote: "اساتید مستقر در شعبه مرکزی خرمشهر (خیابان فردوسی) — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.",
	abadanNote: "اساتید مستقر در شعبه آبادان (خیابان امیری) — امکان رزرو جلسه تعیین سطح حضوری در روزهای اعلام‌شده.",
	ctaBannerTitle: "تعیین سطح و مشاوره انتخاب استاد در شعبه دلخواه شما",
	ctaBannerDesc: "پیش از ثبت‌نام قطعی، یک جلسه معارفه و ارزیابی فیزیک دست و استعداد شنیداری با استاد مربوطه در شعبه خرمشهر یا آبادان برای شما هماهنگ می‌شود."
};
var DEFAULT_STORY_CMS = {
	eyebrow: "روایت نوزده سال اصالت (۱۳۸۵ – ۱۴۰۴)",
	titleLine1: "میراث شنیداری",
	titleAccent: "خرمشهر و آبادان",
	leadParagraph: "آموزشگاه موسیقی چنگ در سال ۱۳۸۵ با یک رؤیای روشن در خرمشهر بنیان نهاده شد: ایجاد فضایی آکادمیک، امن و اصیل که در آن موسیقی نه به‌عنوان یک سرگرمی گذرا، بلکه به‌عنوان یک هنر والای انسانی و علمی تدریس شود.",
	secondParagraph: "با استقبال گسترده خانواده‌ها و هنرجویان در جنوب خوزستان، فعالیت چنگ با راه‌اندازی شعبه تخصصی آبادان گسترش یافت. امروز مفتخریم که با بهره‌گیری از پلاتوهای استاندارد آکوستیک و اساتید مجزا در هر دو شهر، میزبان بیش از هزار هنرجوی عاشق موسیقی هستیم.",
	mainImage: "images/story-archive-hall.webp",
	imageCaptionTitle: "پلاتوی مرکزی و کلاس‌های آکوستیک آموزشگاه موسیقی چنگ",
	imageCaptionSub: "طراحی‌شده بر اساس استانداردهای آکوستیک فضاهای آموزشی موسیقی",
	timelineEyebrow: "خط زمانی و نقاط عطف",
	timelineTitle: "مسیر تکامل آکادمی چنگ",
	timelineSubtitle: "از نخستین کلاس‌های خرمشهر تا شکل‌گیری دو شعبه تخصصی در خرمشهر و آبادان",
	timeline: [
		{
			id: "tl-1",
			year: "۱۳۸۵",
			title: "تأسیس شعبه مرکزی چنگ در خرمشهر",
			desc: "آغاز فعالیت رسمی با اخذ مجوز وزارت فرهنگ و ارشاد اسلامی و راه‌اندازی دپارتمان‌های سازهای ایرانی و کلاسیک."
		},
		{
			id: "tl-2",
			year: "۱۳۹۱",
			title: "بنیان‌گذاری دپارتمان تخصصی موسیقی کودک (اُرف)",
			desc: "تجهیز نخستین کارگاه استاندارد موسیقی کودک در منطقه با سازهای کامل اُرف و متدهای روز تربیت شنیداری."
		},
		{
			id: "tl-3",
			year: "۱۳۹۶",
			title: "افتتاح شعبه دوم در قلب آبادان (خیابان امیری)",
			desc: "گسترش خانواده چنگ با راه‌اندازی شعبه آبادان و جذب کادر اساتید اختصاصی برای رفاه هنرجویان آبادانی."
		},
		{
			id: "tl-4",
			year: "۱۴۰۳",
			title: "برگزاری چهل‌وپنجمین رسیتال فصلی و نوسازی دیجیتال",
			desc: "ارتقای تجهیزات آکوستیک هر دو شعبه و راه‌اندازی سامانه هوشمند تعیین سطح، استعلام شهریه و پرتال هنرجویان."
		}
	]
};
var DEFAULT_MANIFESTO_CMS = {
	eyebrow: "منشور آموزشی و فلسفه پداگوژی",
	titleLine1: "چرا چنگ انتخاب اول",
	titleAccent: "خانواده‌ها و هنرمندان است؟",
	leadQuote: "ما معتقدیم یادگیری موسیقی زمانی به ثمر می‌نشیند که سه ضلع «استاد صاحب‌سبک»، «سیلابس مدون ترمی» و «تجربه واقعی اجرای روی صحنه» در کنار هم قرار گیرند.",
	image: "images/event-piano-strings.webp",
	imageBadgeYear: "EST. 2006 • CHANG ACADEMY",
	imageCaption: "آموزش تک‌به‌تک (خصوصی) همراه با کارگاه‌های مستمر گروه‌نوازی",
	pillars: [
		{
			id: "pil-1",
			num: "۰۱",
			title: "سیلابس آموزشی مکتوب و کارنامه ترمی",
			subtitle: "مسیر شفاف از جلسه اول تا اجرای صحنه",
			description: "برخلاف آموزش‌های پراکنده و سلیقه‌ای، هر هنرجو در هر دو شعبه خرمشهر و آبادان دارای دفترچه سیلابس مشخص، اهداف ۱۰ جلسه‌ای و ارزیابی پایان ترم توسط شورای هنری است."
		},
		{
			id: "pil-2",
			num: "۰۲",
			title: "کادر اساتید مجزا و تخصصی در هر شعبه",
			subtitle: "گزینش علمی و اخلاقی مدرسان",
			description: "تمامی اساتید شعب خرمشهر و آبادان دارای تحصیلات دانشگاهی موسیقی یا سابقه برجسته صحنه‌ای بوده و متناسب با گروه سنی کودک، نوجوان یا بزرگسال انتخاب می‌شوند."
		},
		{
			id: "pil-3",
			num: "۰۳",
			title: "رسیتال‌های فصلی و تقویت اعتمادبه‌نفس",
			subtitle: "موسیقی برای شنیده شدن روی صحنه است",
			description: "هنرجویان چنگ در پایان هر فصل، در رسیتال‌های رسمی آموزشگاه روی سن می‌روند تا ترس از صحنه را کنار گذاشته و لذت واقعی نوازندگی را در حضور خانواده تجربه کنند."
		}
	]
};
var DEFAULT_STATS_CMS = {
	eyebrow: "کارنامه رسمی در یک نگاه",
	title: "آمار و شاخص‌های آکادمی موسیقی چنگ",
	subtitle: "اعدادی که حاصل ۱۹ سال اعتماد مستمر خانواده‌های خرمشهر و آبادان به کیفیت آموزشی چنگ است.",
	items: [
		{
			id: "st-1",
			target: 19,
			suffix: " سال",
			label: "سابقه فعالیت رسمی",
			subtext: "از سال ۱۳۸۵ تا امروز در کنار هنرمندان جنوب"
		},
		{
			id: "st-2",
			target: 1250,
			prefix: "+",
			label: "هنرجوی آموزش‌دیده",
			subtext: "در دو شعبه فعال خرمشهر و آبادان"
		},
		{
			id: "st-3",
			target: 26,
			label: "استاد و مدرس تخصصی",
			subtext: "کادر مجزا در دپارتمان‌های ایرانی، کلاسیک و کودک"
		},
		{
			id: "st-4",
			target: 48,
			label: "رسیتال و کنسرت برگزارشده",
			subtext: "اجراهای صحنه‌ای فصلی و سالانه هنرجویان"
		}
	]
};
var DEFAULT_EVENTS_CMS = {
	eyebrow: "تقویم اجراها و آرشیو تصویری",
	titleLine1: "کنسرت‌ها، رسیتال‌ها و",
	titleAccent: "گالری صحنه چنگ",
	description: "در آموزشگاه موسیقی چنگ، کلاس درس تنها نیمی از مسیر است؛ نیمه دیگر، درخشش هنرجویان بر روی صحنه‌ی کنسرت‌های فصلی خرمشهر و آبادان است.",
	featuredBadge1: "رویداد پیش‌رو • هر دو شعبه",
	featuredBadge2: "ظرفیت محدود سالن",
	featuredTitle: "رسیتال بزرگ فصلی هنرجویان شعبه خرمشهر و آبادان",
	featuredDescription: "شبی به‌یادماندنی با اجرای تکنوازی و گروه‌نوازی منتخبی از هنرجویان پیانو، ویولن، گیتار، تار، سنتور و ارکستر کودکان اُرف در حضور خانواده‌ها و اساتید برجسته استان.",
	featuredDate: "پنج‌شنبه ۲۵ اسفند ۱۴۰۳ | ساعت ۱۸:۳۰",
	featuredLocation: "سالن اصلی آمفی‌تئاتر خرمشهر",
	featuredImage: "IMG_0549_1600.webp",
	videoBadge: "ویدیوی رسمی اجراهای صحنه‌ای",
	videoTitle: "طنین چنگ؛ گزیده‌ای از رسیتال سالانه ارکستر و تکنوازان",
	videoSubtitle: "کیفیت صدابرداری زنده از اجرای هنرجویان دوره‌های متوسطه و عالی بر روی صحنه",
	videoDuration: "۰۴:۱۸ دقیقه",
	videoEmbedUrl: "https://www.aparat.com/video/video/embed/videohash/c24589x/vt/frame",
	videoPosterImage: "images/event-piano-strings.webp",
	galleryEyebrow: "قاب‌های ماندگار از دو شعبه",
	galleryTitle: "آلبوم تصویری اجراها و کارگاه‌ها",
	gallerySubtitle: "برای مشاهده تصویر در ابعاد بزرگ‌تر و جزئیات هر اجرا، روی عکس کلیک کنید.",
	galleryItems: [
		{
			id: "gal-1",
			title: "رسیتال پیانو و زهی — سالن اصلی خرمشهر",
			category: "موسیقی کلاسیک",
			date: "پاییز ۱۴۰۳",
			location: "شعبه خرمشهر",
			branch: "khorramshahr",
			description: "اجرای تکنوازی پیانو، دوئت ویولن و رسیتال هنرجویان دوره متوسطه و عالی در سالن آکوستیک خرمشهر.",
			image: "images/event-piano-strings.webp",
			photos: [
				{
					id: "gal-1-p1",
					src: "images/event-piano-strings.webp",
					thumb: "images/event-piano-strings_480.webp",
					caption: "اجرای صحنه‌ای بخش پیانو و زهی — سالن اصلی خرمشهر"
				},
				{
					id: "gal-1-p2",
					src: "images/story-archive-hall.webp",
					thumb: "images/story-archive-hall_480.webp",
					caption: "فضای سالن اصلی پیش از آغاز رسیتال فصلی"
				},
				{
					id: "gal-1-p3",
					src: "images/course-piano.webp",
					thumb: "images/course-piano_480.webp",
					caption: "آماده‌سازی و کوک پیانو برای تکنوازی هنرجویان"
				},
				{
					id: "gal-1-p4",
					src: "images/course-violin.webp",
					thumb: "images/course-violin_480.webp",
					caption: "بخش همنوازی زهی آرشه‌ای در پارت دوم کنسرت"
				}
			],
			span: "md:col-span-2 md:row-span-2"
		},
		{
			id: "gal-2",
			title: "همنوازی تار، سنتور و کمانچه",
			category: "موسیقی دستگاهی ایران",
			date: "تابستان ۱۴۰۳",
			location: "شعبه خرمشهر",
			branch: "khorramshahr",
			description: "شب موسیقی اصیل ایرانی با حضور آنسامبل سازهای زهی و مضرابی شعبه مرکزی خرمشهر.",
			image: "images/event-persian-ensemble.webp",
			photos: [
				{
					id: "gal-2-p1",
					src: "images/event-persian-ensemble.webp",
					thumb: "images/event-persian-ensemble_480.webp",
					caption: "همنوازی گروه سازهای ایرانی روی صحنه خرمشهر"
				},
				{
					id: "gal-2-p2",
					src: "images/course-tar.webp",
					thumb: "images/course-tar_480.webp",
					caption: "بخش تکنوازی تار در دستگاه شور"
				},
				{
					id: "gal-2-p3",
					src: "images/course-santoor.webp",
					thumb: "images/course-santoor_480.webp",
					caption: "اجرای قطعه‌ی گروهی سنتور و تنبک"
				},
				{
					id: "gal-2-p4",
					src: "images/story-archive-manuscript.webp",
					thumb: "images/story-archive-manuscript_480.webp",
					caption: "پارتیتور و نت‌نویسی دست‌ساز قطعات رسیتال"
				}
			],
			span: "md:col-span-1 md:row-span-1"
		},
		{
			id: "gal-3",
			title: "جشنواره پایان ترم ارکستر کودکان اُرف",
			category: "دپارتمان کودک",
			date: "بهار ۱۴۰۳",
			location: "شعبه آبادان و خرمشهر",
			branch: "both",
			description: "اجرای شاد و گروهی هنرجویان خردسال و کودک با سازهای بلز، زیلوفون و کوبه‌ای در حضور خانواده‌ها.",
			image: "images/event-kids-orff.webp",
			photos: [
				{
					id: "gal-3-p1",
					src: "images/event-kids-orff.webp",
					thumb: "images/event-kids-orff_480.webp",
					caption: "اجرای نهایی ارکستر کودکان اُرف دو شعبه"
				},
				{
					id: "gal-3-p2",
					src: "images/course-orff.webp",
					thumb: "images/course-orff_480.webp",
					caption: "کارگاه ریتم‌خوانی و تمرین گروهی پیش از اجرا"
				},
				{
					id: "gal-3-p3",
					src: "images/story-archive-ensemble.webp",
					thumb: "images/story-archive-ensemble_640.webp",
					caption: "قاب پایانی جشنواره به همراه اساتید دپارتمان کودک"
				}
			],
			span: "md:col-span-1 md:row-span-1"
		},
		{
			id: "gal-4",
			title: "کنسرت کوارتت گیتار فلامنکو و کلاسیک",
			category: "دپارتمان گیتار",
			date: "زمستان ۱۴۰۲",
			location: "شعبه آبادان",
			branch: "abadan",
			description: "اجرای قطعات کلاسیک و فلامنکو توسط هنرجویان برتر دپارتمان گیتار و کوبه‌ای شعبه آبادان.",
			image: "images/event-guitar-quartet.webp",
			photos: [
				{
					id: "gal-4-p1",
					src: "images/event-guitar-quartet.webp",
					thumb: "images/event-guitar-quartet_480.webp",
					caption: "کوارتت گیتار شعبه آبادان در پارت اصلی کنسرت"
				},
				{
					id: "gal-4-p2",
					src: "images/course-guitar.webp",
					thumb: "images/course-guitar_480.webp",
					caption: "بخش تکنوازی گیتار کلاسیک و فلامنکو"
				},
				{
					id: "gal-4-p3",
					src: "images/course-percussion.webp",
					thumb: "images/course-percussion_480.webp",
					caption: "همراهی سازهای کوبه‌ای در رپرتوار فلامنکو"
				}
			],
			span: "md:col-span-2 md:row-span-1"
		}
	]
};
var DEFAULT_CONTACT_CMS = {
	eyebrow: "پذیرش هنرجو در دو شعبه خرمشهر و آبادان",
	titleLine1: "رزرو جلسه مشاوره،",
	titleAccent: "تعیین سطح و ارتباط با شعب",
	description: "فرم زیر را در کمتر از یک دقیقه تکمیل کنید تا کارشناسان آموزشگاه چنگ (شعبه خرمشهر یا آبادان) برای هماهنگی روز و ساعت جلسه معارفه حضوری با شما تماس بگیرند.",
	workingHoursText: "شنبه تا پنج‌شنبه: ۱۶:۰۰ الی ۲۱:۳۰ (جمعه‌ها تعطیل)",
	formStep1Title: "گام اول: انتخاب ساز، شعبه و رده سنی هنرجو",
	formStep2Title: "گام دوم: ثبت نام و شماره تماس جهت هماهنگی تایم حضوری"
};
var DEFAULT_FOOTER_CMS = {
	slogan: "نوزده سال اصالت، تخصص و عشق به موسیقی در خرمشهر و آبادان",
	aboutText: "آموزشگاه موسیقی چنگ با مجوز رسمی وزارت فرهنگ و ارشاد اسلامی، از سال ۱۳۸۵ با دو شعبه تخصصی در خرمشهر و آبادان، مرجع آموزش آکادمیک سازهای ایرانی، کلاسیک، جهانی و موسیقی کودک (اُرف) است.",
	copyrightText: "تمامی حقوق مادی و معنوی این وب‌سایت متعلق به آموزشگاه موسیقی چنگ (خرمشهر و آبادان) می‌باشد.",
	licenseBadgeTitle: "دارای مجوز رسمی درجه یک آموزشگاه‌های آزاد هنری",
	licenseBadgeSubtitle: "تأسیس ۱۳۸۵ • تحت نظارت وزارت فرهنگ و ارشاد اسلامی استان خوزستان"
};
//#endregion
//#region src/config/siteConfig.ts
var rawJson = config_default;
var SITE_CONFIG = {
	siteName: rawJson.siteName || "آموزشگاه موسیقی چنگ",
	slogan: rawJson.slogan || "اصالت، آموزش آکادمیک و صحنه اجرا در خرمشهر و آبادان",
	phone: rawJson.phone || "09359352738",
	phoneDisplay: rawJson.phoneDisplay || "۰۹۳۵-۹۳۵-۲۷۳۸",
	workingHours: rawJson.workingHours || "شنبه تا پنج‌شنبه: ۹:۰۰ تا ۱۳:۰۰ و ۱۶:۰۰ تا ۲۱:۰۰",
	adminPassword: rawJson.adminPassword || "chang1403",
	pricing: rawJson.pricing || {
		placementDeposit: 15e4,
		regularTuition: 245e4
	},
	branches: rawJson.branches || {
		khorramshahr: {
			name: "شعبه خرمشهر",
			isMain: true,
			address: "میدان فرمانداری - مجتمع فرهنگی هنری خلیج فارس",
			city: "خرمشهر",
			province: "خوزستان",
			instagram: "https://www.instagram.com/chang_khorramshahr",
			instagramId: "chang_khorramshahr"
		},
		abadan: {
			name: "شعبه آبادان",
			isMain: false,
			address: "سه‌راه شاملو، نبش زمین چمن",
			city: "آبادان",
			province: "خوزستان",
			instagram: "https://www.instagram.com/chang_abadan",
			instagramId: "chang_abadan"
		}
	},
	socialLinks: rawJson.socialLinks || {
		instagramKhorramshahr: "https://www.instagram.com/chang_khorramshahr",
		instagramAbadan: "https://www.instagram.com/chang_abadan",
		eitaa: "https://eitaa.com/Changabadan",
		eitaaId: "@Changabadan",
		whatsapp: "https://wa.me/989359352738"
	},
	adminNotice: rawJson.adminNotice,
	courses: Array.isArray(rawJson.courses) && rawJson.courses.length > 0 ? rawJson.courses : COURSES_DATA,
	teachers: Array.isArray(rawJson.teachers) && rawJson.teachers.length > 0 ? rawJson.teachers : TEACHERS_DATA,
	proofStats: Array.isArray(rawJson.proofStats) && rawJson.proofStats.length > 0 ? rawJson.proofStats : DEFAULT_PROOF_STATS,
	heroCMS: {
		...DEFAULT_HERO_CMS,
		...rawJson.heroCMS || {}
	},
	coursesCMS: {
		...DEFAULT_COURSES_CMS,
		...rawJson.coursesCMS || {}
	},
	teachersCMS: {
		...DEFAULT_TEACHERS_CMS,
		...rawJson.teachersCMS || {}
	},
	storyCMS: {
		...DEFAULT_STORY_CMS,
		...rawJson.storyCMS || {},
		timeline: Array.isArray(rawJson.storyCMS?.timeline) && rawJson.storyCMS.timeline.length > 0 ? rawJson.storyCMS.timeline : DEFAULT_STORY_CMS.timeline
	},
	manifestoCMS: {
		...DEFAULT_MANIFESTO_CMS,
		...rawJson.manifestoCMS || {}
	},
	statsCMS: {
		...DEFAULT_STATS_CMS,
		...rawJson.statsCMS || {},
		items: Array.isArray(rawJson.statsCMS?.items) && rawJson.statsCMS.items.length > 0 ? rawJson.statsCMS.items : DEFAULT_STATS_CMS.items
	},
	eventsCMS: {
		...DEFAULT_EVENTS_CMS,
		...rawJson.eventsCMS || {},
		galleryItems: Array.isArray(rawJson.eventsCMS?.galleryItems) && rawJson.eventsCMS.galleryItems.length > 0 ? rawJson.eventsCMS.galleryItems : DEFAULT_EVENTS_CMS.galleryItems
	},
	contactCMS: {
		...DEFAULT_CONTACT_CMS,
		...rawJson.contactCMS || {}
	},
	paymentCMS: rawJson.paymentCMS || void 0,
	footerCMS: {
		...DEFAULT_FOOTER_CMS,
		...rawJson.footerCMS || {}
	}
};
/**
* Data Abstraction Layer Helpers for Branch Filtering
*/
function filterCoursesByBranch(courses, branch) {
	return courses.filter((course) => {
		if (branch === "khorramshahr") return !course.branch || course.branch === "khorramshahr" || course.branch === "both";
		return course.branch === "abadan" || course.branch === "both";
	});
}
function filterTeachersByBranch(teachers, branch) {
	return teachers.filter((teacher) => {
		if (branch === "khorramshahr") return !teacher.branch || teacher.branch === "khorramshahr" || teacher.branch === "both";
		return teacher.branch === "abadan" || teacher.branch === "both";
	});
}
/**
* Returns true only when the app is explicitly connected to a live WordPress backend.
* In static/preview deployments this remains false to avoid failing /wp-json requests.
*/
function isWordPressConnected() {
	if (typeof window === "undefined") return false;
	const win = window;
	return win.CHANG_WP_ENABLED === true || Boolean(win.CHANG_WP_DATA || win.CHANG_WP_REST_URL || win.CHANG_WP_LEADS_URL);
}
//#endregion
//#region src/config/SiteConfigContext.tsx
var STORAGE_KEY = "chang_wp_cms_config_v3";
var BRANCH_STORAGE_KEY = "chang_active_branch_v1";
var ADMIN_AUTH_KEY = "chang_wp_admin_logged_in";
var runtimeConfigCache = null;
var mergeConfigWithDefaults = (parsed) => {
	return {
		...SITE_CONFIG,
		...parsed,
		pricing: {
			...SITE_CONFIG.pricing,
			...parsed.pricing || {}
		},
		branches: {
			khorramshahr: {
				...SITE_CONFIG.branches.khorramshahr,
				...parsed.branches?.khorramshahr || {}
			},
			abadan: {
				...SITE_CONFIG.branches.abadan,
				...parsed.branches?.abadan || {}
			}
		},
		socialLinks: {
			...SITE_CONFIG.socialLinks,
			...parsed.socialLinks || {}
		},
		courses: Array.isArray(parsed.courses) ? isWordPressConnected() || parsed.courses.length > 0 ? parsed.courses : SITE_CONFIG.courses : SITE_CONFIG.courses,
		teachers: Array.isArray(parsed.teachers) ? isWordPressConnected() || parsed.teachers.length > 0 ? parsed.teachers : SITE_CONFIG.teachers : SITE_CONFIG.teachers,
		proofStats: Array.isArray(parsed.proofStats) ? isWordPressConnected() || parsed.proofStats.length > 0 ? parsed.proofStats : SITE_CONFIG.proofStats : SITE_CONFIG.proofStats,
		heroCMS: {
			...SITE_CONFIG.heroCMS,
			...parsed.heroCMS || {},
			portalCards: Array.isArray(parsed.heroCMS?.portalCards) ? isWordPressConnected() || parsed.heroCMS.portalCards.length > 0 ? parsed.heroCMS.portalCards : SITE_CONFIG.heroCMS.portalCards : SITE_CONFIG.heroCMS.portalCards
		},
		coursesCMS: {
			...SITE_CONFIG.coursesCMS,
			...parsed.coursesCMS || {}
		},
		teachersCMS: {
			...SITE_CONFIG.teachersCMS,
			...parsed.teachersCMS || {}
		},
		storyCMS: {
			...SITE_CONFIG.storyCMS,
			...parsed.storyCMS || {},
			timeline: Array.isArray(parsed.storyCMS?.timeline) ? isWordPressConnected() || parsed.storyCMS.timeline.length > 0 ? parsed.storyCMS.timeline : SITE_CONFIG.storyCMS.timeline : SITE_CONFIG.storyCMS.timeline
		},
		manifestoCMS: {
			...SITE_CONFIG.manifestoCMS,
			...parsed.manifestoCMS || {},
			pillars: Array.isArray(parsed.manifestoCMS?.pillars) ? isWordPressConnected() || parsed.manifestoCMS.pillars.length > 0 ? parsed.manifestoCMS.pillars : SITE_CONFIG.manifestoCMS.pillars : SITE_CONFIG.manifestoCMS.pillars
		},
		statsCMS: {
			...SITE_CONFIG.statsCMS,
			...parsed.statsCMS || {},
			items: Array.isArray(parsed.statsCMS?.items) ? isWordPressConnected() || parsed.statsCMS.items.length > 0 ? parsed.statsCMS.items : SITE_CONFIG.statsCMS.items : SITE_CONFIG.statsCMS.items
		},
		eventsCMS: {
			...SITE_CONFIG.eventsCMS,
			...parsed.eventsCMS || {},
			galleryItems: Array.isArray(parsed.eventsCMS?.galleryItems) ? isWordPressConnected() || parsed.eventsCMS.galleryItems.length > 0 ? parsed.eventsCMS.galleryItems : SITE_CONFIG.eventsCMS.galleryItems : SITE_CONFIG.eventsCMS.galleryItems
		},
		contactCMS: {
			...SITE_CONFIG.contactCMS,
			...parsed.contactCMS || {}
		},
		paymentCMS: {
			...SITE_CONFIG.paymentCMS || {},
			...parsed.paymentCMS || {}
		},
		footerCMS: {
			...SITE_CONFIG.footerCMS,
			...parsed.footerCMS || {}
		}
	};
};
var SiteConfigContext = (0, import_react.createContext)({
	config: SITE_CONFIG,
	isLoading: false,
	updateConfig: () => {},
	resetConfig: () => {},
	activeBranch: "khorramshahr",
	setActiveBranch: () => {},
	isAdminLoggedIn: false,
	setIsAdminLoggedIn: () => {},
	isCmsModalOpen: false,
	cmsActiveTab: "overview",
	openCmsTab: () => {},
	closeCmsModal: () => {}
});
var SiteConfigProvider = ({ children }) => {
	const [config, setConfig] = (0, import_react.useState)(() => {
		try {
			if (typeof window !== "undefined" && window.CHANG_WP_DATA) return mergeConfigWithDefaults(window.CHANG_WP_DATA);
			const local = localStorage.getItem(STORAGE_KEY);
			if (local) return mergeConfigWithDefaults(JSON.parse(local));
		} catch {}
		return SITE_CONFIG;
	});
	const [activeBranch, setActiveBranchState] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem(BRANCH_STORAGE_KEY);
			if (saved === "abadan" || saved === "khorramshahr") return saved;
		} catch {}
		return "khorramshahr";
	});
	const setActiveBranch = (branch) => {
		setActiveBranchState(branch);
		try {
			localStorage.setItem(BRANCH_STORAGE_KEY, branch);
		} catch {}
	};
	const [isLoading] = (0, import_react.useState)(false);
	const [isAdminLoggedIn, setAdminState] = (0, import_react.useState)(false);
	const [isCmsModalOpen, setIsCmsModalOpen] = (0, import_react.useState)(false);
	const [cmsActiveTab, setCmsActiveTab] = (0, import_react.useState)("overview");
	const setIsAdminLoggedIn = (val) => {
		setAdminState(val);
		try {
			if (val) localStorage.setItem(ADMIN_AUTH_KEY, "true");
			else localStorage.removeItem(ADMIN_AUTH_KEY);
		} catch {}
	};
	const openCmsTab = (tab) => {
		if (tab) setCmsActiveTab(tab);
		setIsCmsModalOpen(true);
	};
	const closeCmsModal = () => {
		setIsCmsModalOpen(false);
	};
	(0, import_react.useEffect)(() => {
		let isMounted = true;
		const loadRuntimeConfig = async () => {
			if (isWordPressConnected()) {
				try {
					const wpApiUrl = typeof window !== "undefined" && window.CHANG_WP_REST_URL ? window.CHANG_WP_REST_URL : "/wp-json/chang/v1/config";
					const wpRes = await fetch(wpApiUrl, { cache: "no-store" });
					if (wpRes.ok) {
						if ((wpRes.headers.get("content-type") || "").includes("application/json")) {
							const wpData = await wpRes.json();
							if (wpData && wpData.siteName) return wpData;
						}
					}
				} catch {}
				return null;
			}
			try {
				const response = await fetch("./config.json", { cache: "no-store" });
				if (response.ok) {
					if ((response.headers.get("content-type") || "").includes("application/json")) {
						const remoteConfig = await response.json();
						if (remoteConfig && remoteConfig.phone) return remoteConfig;
					}
				}
			} catch {}
			return null;
		};
		if (!runtimeConfigCache) runtimeConfigCache = loadRuntimeConfig();
		runtimeConfigCache.then((remoteData) => {
			if (!isMounted || !remoteData) return;
			setConfig((prev) => {
				try {
					if (localStorage.getItem(STORAGE_KEY) && !isWordPressConnected()) return prev;
				} catch {}
				return mergeConfigWithDefaults({
					...prev,
					...remoteData
				});
			});
		});
		return () => {
			isMounted = false;
		};
	}, []);
	const updateConfig = (newPartial) => {
		setConfig((prev) => {
			const merged = mergeConfigWithDefaults({
				...prev,
				...newPartial,
				pricing: {
					...prev.pricing,
					...newPartial.pricing || {}
				},
				branches: {
					khorramshahr: {
						...prev.branches.khorramshahr,
						...newPartial.branches?.khorramshahr || {}
					},
					abadan: {
						...prev.branches.abadan,
						...newPartial.branches?.abadan || {}
					}
				},
				socialLinks: {
					...prev.socialLinks,
					...newPartial.socialLinks || {}
				},
				heroCMS: {
					...prev.heroCMS,
					...newPartial.heroCMS || {}
				},
				coursesCMS: {
					...prev.coursesCMS,
					...newPartial.coursesCMS || {}
				},
				teachersCMS: {
					...prev.teachersCMS,
					...newPartial.teachersCMS || {}
				},
				storyCMS: {
					...prev.storyCMS,
					...newPartial.storyCMS || {}
				},
				manifestoCMS: {
					...prev.manifestoCMS,
					...newPartial.manifestoCMS || {}
				},
				statsCMS: {
					...prev.statsCMS,
					...newPartial.statsCMS || {}
				},
				eventsCMS: {
					...prev.eventsCMS,
					...newPartial.eventsCMS || {}
				},
				contactCMS: {
					...prev.contactCMS,
					...newPartial.contactCMS || {}
				},
				paymentCMS: {
					...prev.paymentCMS || {},
					...newPartial.paymentCMS || {}
				},
				footerCMS: {
					...prev.footerCMS,
					...newPartial.footerCMS || {}
				}
			});
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
			} catch {}
			return merged;
		});
	};
	const resetConfig = () => {
		try {
			localStorage.removeItem(STORAGE_KEY);
		} catch {}
		setConfig(SITE_CONFIG);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteConfigContext.Provider, {
		value: {
			config,
			isLoading,
			updateConfig,
			resetConfig,
			activeBranch,
			setActiveBranch,
			isAdminLoggedIn,
			setIsAdminLoggedIn,
			isCmsModalOpen,
			cmsActiveTab,
			openCmsTab,
			closeCmsModal
		},
		children
	});
};
var useSiteConfig = () => {
	return (0, import_react.useContext)(SiteConfigContext).config;
};
var useSiteConfigActions = () => {
	const context = (0, import_react.useContext)(SiteConfigContext);
	return {
		updateConfig: context.updateConfig,
		resetConfig: context.resetConfig,
		config: context.config,
		activeBranch: context.activeBranch,
		setActiveBranch: context.setActiveBranch,
		isAdminLoggedIn: context.isAdminLoggedIn,
		setIsAdminLoggedIn: context.setIsAdminLoggedIn,
		isCmsModalOpen: context.isCmsModalOpen,
		cmsActiveTab: context.cmsActiveTab,
		openCmsTab: context.openCmsTab,
		closeCmsModal: context.closeCmsModal
	};
};
/**
* Data Abstraction Hook for Branch-Aware Sections (Courses & Teachers)
*/
var useBranchData = () => {
	const { config, activeBranch, setActiveBranch } = (0, import_react.useContext)(SiteConfigContext);
	const khorramshahrCourses = (0, import_react.useMemo)(() => filterCoursesByBranch(config.courses, "khorramshahr"), [config.courses]);
	const abadanCourses = (0, import_react.useMemo)(() => filterCoursesByBranch(config.courses, "abadan"), [config.courses]);
	const khorramshahrTeachers = (0, import_react.useMemo)(() => filterTeachersByBranch(config.teachers, "khorramshahr"), [config.teachers]);
	const abadanTeachers = (0, import_react.useMemo)(() => filterTeachersByBranch(config.teachers, "abadan"), [config.teachers]);
	return {
		activeBranch,
		setActiveBranch,
		branchCourses: activeBranch === "khorramshahr" ? khorramshahrCourses : abadanCourses,
		branchTeachers: activeBranch === "khorramshahr" ? khorramshahrTeachers : abadanTeachers,
		khorramshahrCourses,
		abadanCourses,
		khorramshahrTeachers,
		abadanTeachers,
		currentBranchInfo: activeBranch === "khorramshahr" ? config.branches.khorramshahr : config.branches.abadan,
		branches: config.branches
	};
};
//#endregion
//#region src/assets/logoBase64.ts
var import_react_dom = require_react_dom();
var CHANG_LOGO_WHITE = "data:image/png;base64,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";
var CHANG_LOGO_RED = "data:image/png;base64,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";
//#endregion
//#region src/components/ChangLogo.tsx
var ChangLogo = ({ className = "h-10 w-auto", variant = "currentColor" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex items-center justify-center relative select-none ${className}`,
		children: variant === "white" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: CHANG_LOGO_WHITE,
			alt: "لوگوی رسمی آموزشگاه موسیقی چنگ",
			className: "w-full h-full max-h-full object-contain",
			decoding: "sync",
			loading: "eager"
		}) : variant === "red" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: CHANG_LOGO_RED,
			alt: "لوگوی رسمی آموزشگاه موسیقی چنگ",
			className: "w-full h-full max-h-full object-contain brightness-[0.82] contrast-[1.08]",
			decoding: "sync",
			loading: "eager"
		}) : variant === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: CHANG_LOGO_WHITE,
			alt: "لوگوی رسمی آموزشگاه موسیقی چنگ",
			className: "w-full h-full max-h-full object-contain brightness-0",
			decoding: "sync",
			loading: "eager"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: CHANG_LOGO_RED,
			alt: "لوگوی آموزشگاه موسیقی چنگ",
			className: "w-full h-full max-h-full object-contain brightness-[0.82] contrast-[1.08] dark:hidden",
			decoding: "sync",
			loading: "eager"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: CHANG_LOGO_WHITE,
			alt: "لوگوی آموزشگاه موسیقی چنگ",
			className: "w-full h-full max-h-full object-contain hidden dark:block",
			decoding: "sync",
			loading: "eager"
		})] })
	});
};
//#endregion
//#region src/utils/bodyScrollLock.ts
var lockCount = 0;
var savedScrollY = 0;
var savedHash = "";
var savedHtmlOverflow = "";
var savedHtmlOverscroll = "";
var savedHtmlScrollBehavior = "";
var savedBodyOverflow = "";
var savedBodyOverscroll = "";
var savedBodyPosition = "";
var savedBodyTop = "";
var savedBodyLeft = "";
var savedBodyRight = "";
var savedBodyWidth = "";
var savedBodyPaddingRight = "";
var savedBodyTouchAction = "";
function getVerticalScrollableAncestor(target) {
	if (!(target instanceof Element)) return null;
	let current = target instanceof HTMLElement ? target : target.parentElement;
	while (current && current !== document.body && current !== document.documentElement) {
		const isDialog = current.getAttribute("role") === "dialog";
		if (current.scrollHeight > current.clientHeight + 1) {
			const overflowY = window.getComputedStyle(current).overflowY;
			if (overflowY === "auto" || overflowY === "scroll") return current;
		}
		if (isDialog) break;
		current = current.parentElement;
	}
	return null;
}
function getHorizontalScrollableAncestor(target) {
	if (!(target instanceof Element)) return null;
	let current = target instanceof HTMLElement ? target : target.parentElement;
	while (current && current !== document.body && current !== document.documentElement) {
		const isDialog = current.getAttribute("role") === "dialog";
		if (current.scrollWidth > current.clientWidth + 1) {
			const overflowX = window.getComputedStyle(current).overflowX;
			if (overflowX === "auto" || overflowX === "scroll") return current;
		}
		if (isDialog) break;
		current = current.parentElement;
	}
	return null;
}
function isInsideOpenDialog(target) {
	return target instanceof Element && Boolean(target.closest("[role=\"dialog\"]"));
}
function handleLockedWheel(e) {
	if (e.ctrlKey) return;
	if (!isInsideOpenDialog(e.target)) {
		e.preventDefault();
		return;
	}
	if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
		if (!getHorizontalScrollableAncestor(e.target)) e.preventDefault();
		return;
	}
	const vScroll = getVerticalScrollableAncestor(e.target);
	if (!vScroll) {
		e.preventDefault();
		return;
	}
	const atTop = vScroll.scrollTop <= 0 && e.deltaY < 0;
	const atBottom = vScroll.scrollTop + vScroll.clientHeight >= vScroll.scrollHeight - 1 && e.deltaY > 0;
	if (atTop || atBottom) e.preventDefault();
}
var lastTouchY = 0;
function handleLockedTouchStart(e) {
	if (e.touches.length === 1) lastTouchY = e.touches[0].clientY;
}
function handleLockedTouchMove(e) {
	if (e.touches.length > 1) return;
	if (!(e.target instanceof Element)) {
		e.preventDefault();
		return;
	}
	if (e.target.closest("input[type=\"range\"], [data-allow-touch]")) return;
	if (!isInsideOpenDialog(e.target)) {
		e.preventDefault();
		return;
	}
	const currentY = e.touches[0].clientY;
	const deltaY = lastTouchY - currentY;
	lastTouchY = currentY;
	const vScroll = getVerticalScrollableAncestor(e.target);
	if (!vScroll) {
		if (!getHorizontalScrollableAncestor(e.target)) e.preventDefault();
		return;
	}
	const atTop = vScroll.scrollTop <= 0 && deltaY < 0;
	const atBottom = vScroll.scrollTop + vScroll.clientHeight >= vScroll.scrollHeight - 1 && deltaY > 0;
	if (atTop || atBottom) e.preventDefault();
}
/**
* Zero-overhead-when-idle reference-counted scroll lock for modals, drawers, and lightboxes.
* Listeners are attached only while a dialog is open and detached immediately on close.
*/
function acquireBodyScrollLock(touchAction) {
	if (typeof document === "undefined" || typeof window === "undefined") return () => {};
	if (lockCount === 0) {
		const html = document.documentElement;
		const body = document.body;
		savedScrollY = window.scrollY || window.pageYOffset || html.scrollTop || 0;
		savedHash = window.location.hash;
		savedHtmlOverflow = html.style.overflow;
		savedHtmlOverscroll = html.style.overscrollBehavior;
		savedHtmlScrollBehavior = html.style.scrollBehavior;
		savedBodyOverflow = body.style.overflow;
		savedBodyOverscroll = body.style.overscrollBehavior;
		savedBodyPosition = body.style.position;
		savedBodyTop = body.style.top;
		savedBodyLeft = body.style.left;
		savedBodyRight = body.style.right;
		savedBodyWidth = body.style.width;
		savedBodyPaddingRight = body.style.paddingRight;
		savedBodyTouchAction = body.style.touchAction;
		const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth);
		html.classList.add("chang-scroll-locked");
		html.style.overflow = "hidden";
		html.style.overscrollBehavior = "none";
		body.style.overflow = "hidden";
		body.style.overscrollBehavior = "none";
		body.style.position = "fixed";
		body.style.top = `-${savedScrollY}px`;
		body.style.left = "0";
		body.style.right = "0";
		body.style.width = "100%";
		if (touchAction) body.style.touchAction = touchAction;
		if (scrollbarWidth > 0) {
			const currentPad = parseFloat(window.getComputedStyle(body).paddingRight) || 0;
			body.style.paddingRight = `${currentPad + scrollbarWidth}px`;
		}
		document.addEventListener("wheel", handleLockedWheel, {
			passive: false,
			capture: true
		});
		document.addEventListener("touchstart", handleLockedTouchStart, {
			passive: true,
			capture: true
		});
		document.addEventListener("touchmove", handleLockedTouchMove, {
			passive: false,
			capture: true
		});
	}
	lockCount += 1;
	let released = false;
	return () => {
		if (released) return;
		released = true;
		lockCount = Math.max(0, lockCount - 1);
		if (lockCount === 0) {
			const html = document.documentElement;
			const body = document.body;
			document.removeEventListener("wheel", handleLockedWheel, { capture: true });
			document.removeEventListener("touchstart", handleLockedTouchStart, { capture: true });
			document.removeEventListener("touchmove", handleLockedTouchMove, { capture: true });
			html.classList.remove("chang-scroll-locked");
			html.style.overflow = savedHtmlOverflow;
			html.style.overscrollBehavior = savedHtmlOverscroll;
			body.style.overflow = savedBodyOverflow;
			body.style.overscrollBehavior = savedBodyOverscroll;
			body.style.position = savedBodyPosition;
			body.style.top = savedBodyTop;
			body.style.left = savedBodyLeft;
			body.style.right = savedBodyRight;
			body.style.width = savedBodyWidth;
			body.style.paddingRight = savedBodyPaddingRight;
			body.style.touchAction = savedBodyTouchAction;
			const sameLocation = window.location.hash === savedHash;
			html.style.scrollBehavior = "auto";
			window.scrollTo(0, sameLocation ? savedScrollY : 0);
			html.style.scrollBehavior = savedHtmlScrollBehavior;
		}
	};
}
/**
* Normalize Persian (۰-۹) and Arabic-Indic (٠-٩) digits to ASCII 0-9
* so phone numbers, cards, CVV2, OTP, and captcha inputs validate reliably.
*/
function normalizeDigits(value) {
	return value.replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776)).replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
}
//#endregion
//#region src/components/ThemeToggle.tsx
var ThemeToggle = ({ variant = "pill", className = "" }) => {
	const { toggleTheme, isDark } = useTheme();
	if (variant === "compact") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: toggleTheme,
		"aria-label": isDark ? "تغییر به حالت روز (روشن)" : "تغییر به حالت شب (تاریک)",
		title: isDark ? "تغییر به حالت روز" : "تغییر به حالت شب",
		className: `relative inline-flex items-center justify-center w-9 h-9 rounded-xl transition-colors duration-150 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C] bg-white dark:bg-[#151211] hover:border-[#BF1C2C] border border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-[#f5f0ea] cursor-pointer shrink-0 ${className}`,
		children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4 text-[#C29B53]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4 text-[#141414]" })
	});
	if (variant === "drawer") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center justify-between p-3 rounded-xl border transition-colors bg-white dark:bg-[#141110] border-[#ECEBE8] dark:border-white/10 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "w-9 h-9 rounded-lg flex items-center justify-center bg-[#FCFCFB] dark:bg-[#1D1816] text-[#BF1C2C] dark:text-[#C29B53] border border-[#ECEBE8] dark:border-white/10",
				children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-4 h-4" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-right",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea]",
					children: "پوسته نمایش"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-[11px] text-[#525250] dark:text-[#B8B0A6]",
					children: isDark ? "حالت شب (تاریک)" : "حالت روز (روشن)"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			role: "switch",
			"aria-checked": isDark,
			onClick: toggleTheme,
			"aria-label": isDark ? "خاموش کردن حالت شب" : "روشن کردن حالت شب",
			className: `relative inline-flex h-7 w-12 p-0.5 shrink-0 items-center cursor-pointer rounded-full shadow-inner transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#141110] ${isDark ? "bg-[#BF1C2C]" : "bg-[#D8D2C8]"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-in-out ${isDark ? "-translate-x-5" : "translate-x-0"}` })
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		role: "switch",
		"aria-checked": isDark,
		onClick: toggleTheme,
		"aria-label": isDark ? "تغییر به پوسته روشن (روز)" : "تغییر به پوسته تیره (شب)",
		className: `inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[12px] font-bold transition-colors duration-150 border bg-white dark:bg-[#141110] text-[#141414] dark:text-[#f5f0ea] border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] cursor-pointer whitespace-nowrap shrink-0 ${className}`,
		children: [isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-3.5 h-3.5 text-[#C29B53]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "w-3.5 h-3.5 text-[#141414]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isDark ? "حالت شب" : "حالت روز" })]
	});
};
//#endregion
//#region \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep, importerUrl) {
	return new URL(dep, importerUrl).href;
};
var seen = {};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		const links = document.getElementsByTagName("link");
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return import.meta.resolve(specifier);
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			).href;
		}
		promise = allSettled(deps.map((dep) => {
			dep = assetsURL(dep, importerUrl);
			dep = importMetaResolve(dep);
			if (dep in seen) return;
			seen[dep] = true;
			const isCss = dep.endsWith(".css");
			for (let i = links.length - 1; i >= 0; i--) {
				const link = links[i];
				if (link.href === dep && (!isCss || link.rel === "stylesheet")) return;
			}
			const link = document.createElement("link");
			link.rel = isCss ? "stylesheet" : scriptRel;
			if (!isCss) link.as = "script";
			link.crossOrigin = "";
			link.href = dep;
			if (cspNonce) link.setAttribute("nonce", cspNonce);
			document.head.appendChild(link);
			if (isCss) return new Promise((res, rej) => {
				link.addEventListener("load", res);
				link.addEventListener("error", () => rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`)));
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
//#endregion
//#region src/utils/hallPreloaders.ts
/**
* Shared dynamic-import loaders for lazy sub-halls so both React.lazy
* and hover/idle preloading reuse the exact same Vite chunk promises.
*/
var loadStory = () => __vitePreload(() => import("./Story-Dg5HFRam.js").then((m) => ({ default: m.Story })), __vite__mapDeps([0,1,2,3]), import.meta.url);
var loadStats = () => __vitePreload(() => import("./Stats-CnJ5QPiJ.js").then((m) => ({ default: m.Stats })), __vite__mapDeps([4,1,2,3]), import.meta.url);
var loadTeachers = () => __vitePreload(() => import("./Teachers-BUPZNHsD.js").then((m) => ({ default: m.Teachers })), __vite__mapDeps([5,1,2,3]), import.meta.url);
var loadManifesto = () => __vitePreload(() => import("./Manifesto-BMK-SoPv.js").then((m) => ({ default: m.Manifesto })), __vite__mapDeps([6,1,2,3]), import.meta.url);
var loadEvents = () => __vitePreload(() => import("./Events-BmaYvS7z.js").then((m) => ({ default: m.Events })), __vite__mapDeps([7,1,2,3]), import.meta.url);
var loadContactForm = () => __vitePreload(() => import("./ContactForm-CH5Ab56H.js").then((m) => ({ default: m.ContactForm })), __vite__mapDeps([8,1,2,3]), import.meta.url);
var loadPaymentGatewayHall = () => __vitePreload(() => import("./PaymentGatewayHall-Bog-QpCr.js").then((m) => ({ default: m.PaymentGatewayHall })), __vite__mapDeps([9,1,2,3]), import.meta.url);
var prefetched = /* @__PURE__ */ new Set();
function preloadHall(view) {
	if (prefetched.has(view)) return;
	prefetched.add(view);
	switch (view) {
		case "teachers":
			loadTeachers();
			loadManifesto();
			break;
		case "gateway":
			loadPaymentGatewayHall();
			break;
		case "story":
			loadStory();
			break;
		case "stats":
			loadStats();
			break;
		case "events":
			loadEvents();
			break;
		case "contact": loadContactForm();
	}
}
function prefetchPrimaryHallsOnIdle() {
	if (typeof window === "undefined") return () => {};
	const trigger = () => {
		preloadHall("teachers");
		preloadHall("gateway");
		preloadHall("events");
		preloadHall("contact");
	};
	const win = window;
	if (typeof win.requestIdleCallback === "function") {
		const id = win.requestIdleCallback(trigger, { timeout: 2200 });
		return () => {
			win.cancelIdleCallback?.(id);
		};
	}
	const timer = win.setTimeout(trigger, 1600);
	return () => win.clearTimeout(timer);
}
//#endregion
//#region src/components/Header.tsx
var DRAWER_ITEM_MOTION = {
	hidden: {
		opacity: 0,
		x: 16
	},
	visible: (idx) => ({
		opacity: 1,
		x: 0,
		transition: {
			duration: .24,
			delay: .04 + idx * .03,
			ease: [
				.22,
				1,
				.36,
				1
			]
		}
	})
};
var Header = ({ activeView, onNavigate }) => {
	const config = useSiteConfig();
	const { activeBranch, setActiveBranch, khorramshahrCourses, abadanCourses, khorramshahrTeachers, abadanTeachers } = useBranchData();
	const { phone, phoneDisplay, workingHours, branches, socialLinks } = config;
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const closeMenu = (0, import_react.useCallback)(() => {
		setIsOpen(false);
	}, []);
	const openMenu = (0, import_react.useCallback)(() => {
		setIsOpen(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isOpen) return;
		const releaseScroll = acquireBodyScrollLock();
		const handleKeyDown = (e) => {
			if (e.key === "Escape") closeMenu();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			releaseScroll();
		};
	}, [isOpen, closeMenu]);
	const navLinks = [
		{
			id: "courses",
			name: "سازها و دوره‌ها",
			shortName: "سازها و دوره‌ها",
			compactName: "دوره‌ها",
			href: "#courses",
			icon: Music,
			tag: "دپارتمان‌ها"
		},
		{
			id: "teachers",
			name: "اساتید و کادر آموزشی",
			shortName: "اساتید",
			compactName: "اساتید",
			href: "#teachers",
			icon: GraduationCap,
			tag: "کادر علمی"
		},
		{
			id: "gateway",
			name: "پرداخت شهریه",
			shortName: "پرداخت",
			compactName: "پرداخت",
			href: "#gateway",
			icon: CreditCard,
			tag: "پرداخت امن"
		},
		{
			id: "story",
			name: "پیشینه چنگ",
			shortName: "پیشینه چنگ",
			compactName: "پیشینه",
			href: "#story",
			icon: History,
			tag: "از ۱۳۸۵"
		},
		{
			id: "stats",
			name: "شاخص‌ها و آمار",
			shortName: "شاخص‌ها و آمار",
			compactName: "آمار",
			href: "#stats",
			icon: ChartColumn,
			tag: "کارنامه"
		},
		{
			id: "events",
			name: "کنسرت‌ها و اجراها",
			shortName: "کنسرت‌ها",
			compactName: "کنسرت‌ها",
			href: "#events",
			icon: Sparkles,
			tag: "استیج زنده"
		}
	];
	const handleViewSelect = (e, viewId) => {
		e.preventDefault();
		if (isOpen) setIsOpen(false);
		onNavigate(viewId);
	};
	const branchItems = [{
		id: "khorramshahr",
		label: branches.khorramshahr.name || "شعبه خرمشهر",
		city: branches.khorramshahr.city || "خرمشهر",
		address: branches.khorramshahr.address,
		coursesCount: khorramshahrCourses.length,
		teachersCount: khorramshahrTeachers.length
	}, {
		id: "abadan",
		label: branches.abadan.name || "شعبه آبادان",
		city: branches.abadan.city || "آبادان",
		address: branches.abadan.address,
		coursesCount: abadanCourses.length,
		teachersCount: abadanTeachers.length
	}];
	const currentBranchMeta = branchItems.find((b) => b.id === activeBranch) || branchItems[0];
	const orderedBranchIds = activeBranch === "abadan" ? ["abadan", "khorramshahr"] : ["khorramshahr", "abadan"];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 w-full select-none bg-[#FCFCFB]/94 dark:bg-[#0B0909]/94 backdrop-blur-md border-b border-[#ECEBE8] dark:border-white/10 transition-colors duration-200",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[1440px] mx-auto px-2.5 sm:px-5 lg:px-6 xl:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: openMenu,
						"aria-expanded": isOpen,
						"aria-controls": "mobile-fullscreen-drawer",
						"aria-label": "باز کردن منو و انتخاب شعبه",
						className: "lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] active:scale-95 transition-all cursor-pointer shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "w-[18px] h-[18px]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#home",
						onClick: (e) => handleViewSelect(e, "home"),
						className: "flex items-center gap-1.5 sm:gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BF1C2C] rounded-lg py-1 cursor-pointer min-w-0 shrink",
						"aria-label": `${config.siteName} - بازگشت به صفحه نخست`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-7 w-9 sm:h-9 sm:w-11 lg:w-12 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangLogo, {
								className: "w-full h-full",
								variant: "currentColor"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-brand-title text-[13px] min-[390px]:text-[14px] sm:text-[16.5px] lg:text-[15px] xl:text-[18px] text-[#141414] dark:text-[#f5f0ea] whitespace-nowrap leading-none",
							children: config.siteName
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden lg:flex items-center gap-3.5 xl:gap-6 shrink-0",
					"aria-label": "منوی اصلی آموزشگاه",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: (e) => handleViewSelect(e, "home"),
						"aria-current": activeView === "home" ? "page" : void 0,
						className: `relative py-2 text-[13px] xl:text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${activeView === "home" ? "text-[#BF1C2C] dark:text-[#E04858]" : "text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden xl:inline",
								children: "تالار اصلی"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "xl:hidden",
								children: "خانه"
							}),
							activeView === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								layoutId: "header-active-indicator",
								transition: {
									type: "spring",
									stiffness: 420,
									damping: 34
								},
								className: "absolute bottom-0 right-0 left-0 h-[2px] bg-[#BF1C2C] dark:bg-[#E04858] rounded-full"
							})
						]
					}), navLinks.map((link) => {
						const isActive = activeView === link.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onMouseEnter: () => preloadHall(link.id),
							onFocus: () => preloadHall(link.id),
							onTouchStart: () => preloadHall(link.id),
							onClick: (e) => handleViewSelect(e, link.id),
							"aria-current": isActive ? "page" : void 0,
							className: `relative py-2 text-[13px] xl:text-[14px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${isActive ? "text-[#BF1C2C] dark:text-[#E04858]" : "text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden xl:inline",
									children: link.shortName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "xl:hidden",
									children: link.compactName
								}),
								isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
									layoutId: "header-active-indicator",
									transition: {
										type: "spring",
										stiffness: 420,
										damping: 34
									},
									className: "absolute bottom-0 right-0 left-0 h-[2px] bg-[#BF1C2C] dark:bg-[#E04858] rounded-full"
								})
							]
						}, link.id);
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 sm:gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {
						variant: "compact",
						className: "hidden min-[420px]:inline-flex"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onMouseEnter: () => preloadHall("contact"),
						onFocus: () => preloadHall("contact"),
						onClick: (e) => handleViewSelect(e, "contact"),
						"aria-label": "تعیین سطح و مشاوره",
						className: `inline-flex items-center justify-center px-2.5 sm:px-4 h-9 rounded-xl text-[11.5px] sm:text-[13px] font-bold transition-all duration-150 active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${activeView === "contact" ? "bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414]" : "bg-[#BF1C2C] hover:bg-[#9E1523] text-white"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تعیین سطح" })
					})]
				})
			]
		}), typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-[105] lg:hidden flex justify-start select-none",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "منوی اصلی و دسترسی سریع شعب",
			id: "mobile-fullscreen-drawer",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				transition: {
					duration: .22,
					ease: "easeOut"
				},
				onClick: closeMenu,
				className: "absolute inset-0 bg-black/45 backdrop-blur-[2px]",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.aside, {
				initial: { x: "100%" },
				animate: { x: 0 },
				exit: { x: "100%" },
				transition: {
					type: "spring",
					stiffness: 380,
					damping: 36,
					mass: .9
				},
				drag: "x",
				dragDirectionLock: true,
				dragConstraints: {
					left: 0,
					right: 0
				},
				dragElastic: {
					left: 0,
					right: .5
				},
				onDragEnd: (_, info) => {
					if (info.offset.x > 85 || info.velocity.x > 420) closeMenu();
				},
				className: "relative z-10 w-[min(92vw,390px)] h-full min-h-0 flex flex-col bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] border-l border-[#ECEBE8] dark:border-white/10 shadow-2xl overflow-hidden will-change-transform",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "h-14 px-3.5 sm:px-4 flex items-center justify-between border-b border-[#ECEBE8] dark:border-white/10 shrink-0 bg-white/80 dark:bg-[#141110]/80 backdrop-blur-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-7 w-10 flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangLogo, {
									className: "w-full h-full",
									variant: "currentColor"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-brand-title text-[15px] text-[#141414] dark:text-[#f5f0ea] whitespace-nowrap truncate",
								children: config.siteName
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: closeMenu,
							"aria-label": "بستن منو",
							className: "w-9 h-9 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 flex items-center justify-center text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] active:scale-95 transition-all cursor-pointer shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4.5 h-4.5" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:hidden flex items-center justify-center gap-1.5 pt-1.5 text-[10.5px] font-medium text-[#786E65] dark:text-[#8E867E] shrink-0",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-8 h-1 rounded-full bg-[#ECEBE8] dark:bg-white/15" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain px-3.5 sm:px-4 py-2.5 space-y-2.5 pb-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								custom: 0,
								variants: DRAWER_ITEM_MOTION,
								initial: "hidden",
								animate: "visible",
								className: "p-2.5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 shadow-[0_6px_18px_-14px_rgba(20,20,20,0.12)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-1.5",
									role: "tablist",
									"aria-label": "انتخاب سریع شعبه",
									children: branchItems.map((b) => {
										const isSelected = activeBranch === b.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											role: "tab",
											"aria-selected": isSelected,
											onClick: () => setActiveBranch(b.id),
											className: `relative rounded-xl px-2.5 py-2 text-right transition-transform active:scale-[0.97] cursor-pointer overflow-hidden ${isSelected ? "text-white" : "bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 text-[#141414] dark:text-[#f5f0ea]"}`,
											children: [
												isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
													layoutId: "drawer-branch-pill",
													transition: {
														type: "spring",
														stiffness: 440,
														damping: 34
													},
													className: "absolute inset-0 bg-[#BF1C2C] rounded-xl shadow-[0_6px_16px_-6px_rgba(191,28,44,0.5)]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative z-10 flex items-center justify-between gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1 text-[13px] font-black leading-tight",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: `w-3.5 h-3.5 shrink-0 ${isSelected ? "text-[#E5C787]" : "text-[#BF1C2C] dark:text-[#E04858]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: b.city })]
													}), isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-[#E5C787] shrink-0" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `relative z-10 block text-[11px] font-bold tabular-nums mt-0.5 ${isSelected ? "text-white/90" : "text-[#525250] dark:text-[#B8B0A6]"}`,
													children: [
														b.coursesCount.toLocaleString("fa-IR"),
														" دوره ·",
														" ",
														b.teachersCount.toLocaleString("fa-IR"),
														" استاد"
													]
												})
											]
										}, b.id);
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
									mode: "wait",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.p, {
										initial: {
											opacity: 0,
											y: 4
										},
										animate: {
											opacity: 1,
											y: 0
										},
										exit: {
											opacity: 0,
											y: -4
										},
										transition: { duration: .16 },
										className: "text-[11.5px] text-[#525250] dark:text-[#B8B0A6] leading-snug mt-2 px-1 flex items-start gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-[#141414] dark:text-white",
												children: [currentBranchMeta.label, ":"]
											}),
											" ",
											currentBranchMeta.address
										] })]
									}, activeBranch)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.nav, {
								custom: 1,
								variants: DRAWER_ITEM_MOTION,
								initial: "hidden",
								animate: "visible",
								className: "space-y-2 text-right",
								"aria-label": "فهرست بخش‌های آموزشگاه",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: (e) => handleViewSelect(e, "home"),
									className: `w-full flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all active:scale-[0.98] cursor-pointer ${activeView === "home" ? "bg-[#BF1C2C] text-white border-[#BF1C2C]" : "bg-white dark:bg-[#141110] border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2.5 text-[13.5px] font-extrabold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activeView === "home" ? "bg-white/15 text-white" : "bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858]"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "صفحه نخست (تالار اصلی)" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4 shrink-0" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 gap-2",
									children: navLinks.map((link) => {
										const Icon = link.icon;
										const isActive = activeView === link.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onMouseEnter: () => preloadHall(link.id),
											onFocus: () => preloadHall(link.id),
											onTouchStart: () => preloadHall(link.id),
											onClick: (e) => handleViewSelect(e, link.id),
											className: `flex items-center gap-2 p-2.5 rounded-xl border text-right transition-all active:scale-[0.97] cursor-pointer min-w-0 ${isActive ? "bg-[#BF1C2C] text-white border-[#BF1C2C]" : "bg-white dark:bg-[#141110] border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-white/15 text-white" : "bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858]"}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-4 h-4" })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[13px] font-extrabold truncate leading-tight",
													children: link.compactName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `block text-[10.5px] truncate mt-0.5 ${isActive ? "text-white/85" : "text-[#525250] dark:text-[#B8B0A6]"}`,
													children: link.tag
												})]
											})]
										}, link.id);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								custom: 2,
								variants: DRAWER_ITEM_MOTION,
								initial: "hidden",
								animate: "visible",
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `tel:${phone}`,
									className: "flex items-center px-3 py-2.5 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] active:scale-[0.97] transition-all min-w-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[11px] text-[#525250] dark:text-[#B8B0A6] leading-tight",
												children: "تماس مستقیم"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												dir: "ltr",
												className: "block text-[12px] font-mono font-extrabold text-[#141414] dark:text-white tabular-nums truncate text-right",
												children: phoneDisplay
											})]
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: (e) => handleViewSelect(e, "contact"),
									className: "flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-extrabold active:scale-[0.97] transition-all cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تعیین سطح" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5 shrink-0" })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								custom: 3,
								variants: DRAWER_ITEM_MOTION,
								initial: "hidden",
								animate: "visible",
								className: "grid grid-cols-3 gap-1.5",
								children: [orderedBranchIds.map((bKey) => {
									const href = bKey === "abadan" ? socialLinks.instagramAbadan : socialLinks.instagramKhorramshahr;
									if (!href) return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href,
										target: "_blank",
										rel: "noopener noreferrer",
										className: `flex items-center justify-center gap-1 py-2 px-1.5 rounded-xl border text-[11.5px] font-bold transition-all active:scale-[0.97] min-w-0 ${activeBranch === bKey ? "bg-[#BF1C2C]/8 dark:bg-[#BF1C2C]/15 border-[#BF1C2C]/60 text-[#BF1C2C] dark:text-[#E04858]" : "bg-white dark:bg-[#141110] border-[#ECEBE8] dark:border-white/10 text-[#141414] dark:text-white"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: bKey === "abadan" ? "آبادان" : "خرمشهر"
										})]
									}, bKey);
								}), socialLinks.eitaa && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: socialLinks.eitaa,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "flex items-center justify-center gap-1 py-2 px-1.5 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 text-[#141414] dark:text-white text-[11.5px] font-bold active:scale-[0.97] transition-all min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 text-[#C29B53] shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: "ایتا"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-3 h-3 text-[#525250] shrink-0" })
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								custom: 4,
								variants: DRAWER_ITEM_MOTION,
								initial: "hidden",
								animate: "visible",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, { variant: "drawer" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "shrink-0 px-3.5 sm:px-4 pt-2.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-[#ECEBE8] dark:border-white/10 bg-[#FCFCFB] dark:bg-[#0B0909]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-center gap-1.5 text-[11.5px] leading-relaxed text-[#525250] dark:text-[#B8B0A6] text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-[#BF1C2C] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ساعات کاری: ", workingHours] })]
						})
					})
				]
			})]
		}) }), document.body)]
	});
};
//#endregion
//#region src/components/changMotionMasks.ts
var CHANG_WORDMARK_MASK = "url(data:image/png;base64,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rB7e6swdLHBIAPYBBfq6xO8868EkYEdZYpCZRkTED9zCsqq5WJ+zSOsVz608xSGONvC0uY2PGUoarU22lc1LfFP9jtHc4uE8pyK+8jAHPBJunOQD+qg4RVynPBz2cwfPcDVwgtEs5AOLpcP4IwGEEU04gVzg8la2soSlbONs9rPGIrApoDvxVX8tZhFTWKavSfxUa27iPq5v8Hom8DHTVJwiCjj82+3cXXWB38xLLHFpmqtQLuECzuE6zuFCLuGPtOJCzuVCTvALP3GIwxzhOLO4gEs4h2McYIPlWmPoSSdyq/7azUwK2eo0BZiI/xhCH7pwvtvvr6CE2cxQQYqI/xtUnaboKG+Q4vYI/4ZkBgjmb+x0qEJe7tVcjSK+FMXbFhMVmg0Zv9sgP42IiB8qYFH1Ce4LHvTxCa4r7/O9wym2VMGGNDnR9ONYPYONYfRxyLwrIvVwtorAprbyK9dzLQCXkUsYlaz1wXbbkMT/4690q65wruBV3mSmvhJpYvZzmvms5iituMhy6XKmMp6F7GSTik7EHerDYWddyWd49V9fU0QF73lxe2FcxD3E0KH6mYM8zjbN/ipNWhSxxNGOMK528uoJvmYDK1muoFtEAUfT9hjZZDv8/Qhfsd4L91hxtKc91zkM9NvBJBZQqK9AmoFA/sgV/IkwzuECzucsTvArJ/iSn/iOfS50sBYRBRx+L5W7GFzjmYUUs4QSD93dXci1tCOJFC6pfnYjk5nLPBW+NEOtOZcWnGC7ikJEAUdzE0ou/WqlEd/DSlazk1K2ubnWYM6hBf/LHwmo6ityxm6mMoN1fKWCFxERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERERkZr+PyftClgtbd8/AAAAAElFTkSuQmCC)";
var CHANG_LEFT_NOTE_MASK = "url(data:image/png;base64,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)";
var CHANG_RIGHT_NOTE_MASK = "url(data:image/png;base64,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)";
//#endregion
//#region src/components/Hero.tsx
var NB = 7;
var SY = [
	287,
	322,
	358,
	395,
	431
];
var NP = 90;
var SEA_STAFF_CONFIG = [
	{
		y: 287,
		swell: "7.4s",
		drift: "13.5s",
		gold: "17.5s",
		tide: "5.6s",
		delay: "0s"
	},
	{
		y: 322,
		swell: "8.6s",
		drift: "15.2s",
		gold: "19.4s",
		tide: "6.4s",
		delay: "-1.8s"
	},
	{
		y: 358,
		swell: "9.8s",
		drift: "16.8s",
		gold: "21.0s",
		tide: "7.2s",
		delay: "-3.4s"
	},
	{
		y: 395,
		swell: "8.1s",
		drift: "14.4s",
		gold: "18.2s",
		tide: "6.0s",
		delay: "-5.1s"
	},
	{
		y: 431,
		swell: "9.2s",
		drift: "16.0s",
		gold: "20.2s",
		tide: "6.8s",
		delay: "-2.6s"
	}
];
var SEA_PRIMARY_WAVE_PATH = "M 0 11 C 180 4.5, 180 4.5, 360 11 C 540 17.5, 540 17.5, 720 11 C 900 4.5, 900 4.5, 1080 11 C 1260 17.5, 1260 17.5, 1440 11";
var SEA_GOLD_CREST_PATH = "M 0 11 C 180 16.5, 180 16.5, 360 11 C 540 5.5, 540 5.5, 720 11 C 900 16.5, 900 16.5, 1080 11 C 1260 5.5, 1260 5.5, 1440 11";
var Hero = ({ onNavigate }) => {
	const [isVisible, setIsVisible] = (0, import_react.useState)(false);
	const [logoSettled, setLogoSettled] = (0, import_react.useState)(false);
	const [isMobileView, setIsMobileView] = (0, import_react.useState)(() => typeof window !== "undefined" ? window.innerWidth < 640 : false);
	const motionStageRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const logoRef = (0, import_react.useRef)(null);
	const bandOuterRefs = (0, import_react.useRef)([]);
	const bandInnerRefs = (0, import_react.useRef)([]);
	const nlOuterRef = (0, import_react.useRef)(null);
	const nlInnerRef = (0, import_react.useRef)(null);
	const nrOuterRef = (0, import_react.useRef)(null);
	const nrInnerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const timer = setTimeout(() => setIsVisible(true), 40);
		return () => clearTimeout(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		const stageEl = motionStageRef.current;
		const cv = canvasRef.current;
		const logo = logoRef.current;
		const nlOuter = nlOuterRef.current;
		const nlInner = nlInnerRef.current;
		const nrOuter = nrOuterRef.current;
		const nrInner = nrInnerRef.current;
		if (!stageEl || !cv || !logo || !nlOuter || !nlInner || !nrOuter || !nrInner) return;
		const cx = cv.getContext("2d");
		if (!cx) return;
		const rm = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const items = [];
		for (let i = 0; i < NB; i++) {
			const outer = bandOuterRefs.current[i];
			const inner = bandInnerRefs.current[i];
			if (outer && inner) items.push({
				el: inner,
				o: outer,
				t: "b",
				k: Math.round(i * 4 / 6),
				p: 1,
				v: 0,
				on: 0
			});
		}
		items.push({
			el: nlInner,
			o: nlOuter,
			t: "n",
			k: 1,
			p: 1,
			v: 0,
			on: 0,
			s: -1
		});
		items.push({
			el: nrInner,
			o: nrOuter,
			t: "n",
			k: 3,
			p: 1,
			v: 0,
			on: 0,
			s: 1
		});
		const isMobileViewport = typeof window !== "undefined" && window.innerWidth < 640;
		const activeNP = isMobileViewport ? 48 : NP;
		const U = [];
		const V = [];
		const EK = [
			0,
			0,
			0,
			0,
			0
		];
		const rings = [];
		for (let k = 0; k < 5; k++) {
			U.push(new Float32Array(activeNP));
			V.push(new Float32Array(activeNP));
		}
		let W = 0;
		let H = 0;
		let logoTop = 0;
		let logoHeight = 320;
		let dpr = 1;
		let rafId = 0;
		let introComplete = false;
		const timeouts = [];
		const updateMetrics = () => {
			const stageRect = stageEl.getBoundingClientRect();
			const b = logo.getBoundingClientRect();
			stageRect.left;
			stageRect.top;
			W = Math.max(1, stageRect.width || window.innerWidth);
			H = Math.max(1, stageRect.height || 420);
			logoTop = b.top - stageRect.top;
			logoHeight = Math.max(1, b.height);
		};
		const rs = () => {
			const mobileNow = window.innerWidth < 640;
			setIsMobileView(mobileNow);
			dpr = Math.min(mobileNow ? 1.35 : 2, window.devicePixelRatio || 1);
			updateMetrics();
			cv.width = Math.round(W * dpr);
			cv.height = Math.round(H * dpr);
		};
		rs();
		window.addEventListener("resize", rs, { passive: true });
		window.addEventListener("scroll", updateMetrics, { passive: true });
		const by = (k) => logoTop + SY[k] / 450 * logoHeight;
		const wakeLoop = () => {
			if (!rafId && !rm) rafId = window.requestAnimationFrame(fr);
		};
		const pluck = (k, f, a, y) => {
			const c = f * (activeNP - 1);
			for (let j = 1; j < activeNP - 1; j++) {
				const d = (j - c) / (isMobileViewport ? 3.5 : 6);
				U[k][j] += a * Math.exp(-d * d);
			}
			rings.push({
				x: f * W,
				y,
				r: 4,
				a: 1
			});
			const now = performance.now();
			items.forEach((it, ix) => {
				if (it.k === k) {
					if (!it.on) it.on = now + ix * 90;
					else it.v -= .012;
				}
			});
			wakeLoop();
		};
		const strum = (first) => {
			updateMetrics();
			for (let k = 0; k < 5; k++) {
				const tid = window.setTimeout(() => {
					pluck(k, .3 + Math.random() * .4, (k % 2 ? -1 : 1) * 14, by(k));
				}, k * 210);
				timeouts.push(tid);
			}
			if (first) {
				const doneId = window.setTimeout(() => {
					introComplete = true;
					setLogoSettled(true);
				}, isMobileViewport ? 900 : 2800);
				timeouts.push(doneId);
			}
		};
		if (rm || isMobileViewport) {
			items.forEach((it) => {
				it.el.style.opacity = "1";
			});
			setLogoSettled(true);
			introComplete = true;
		} else {
			const firstId = window.setTimeout(() => strum(true), 220);
			timeouts.push(firstId);
		}
		const fr = (now) => {
			rafId = 0;
			const T = now / 1e3;
			const sc = logoHeight / 450;
			cx.setTransform(dpr, 0, 0, dpr, 0, 0);
			cx.clearRect(0, 0, W, H);
			cx.lineCap = "round";
			let totalEnergy = 0;
			for (let k = 0; k < 5; k++) {
				const u = U[k];
				const v = V[k];
				const y0 = logoTop + SY[k] * sc;
				let en = 0;
				for (let s = 0; s < (isMobileViewport ? 2 : 3); s++) {
					for (let j = 1; j < activeNP - 1; j++) v[j] = (v[j] + (u[j - 1] + u[j + 1] - 2 * u[j]) * .22 - u[j] * .0012) * .99;
					for (let j = 1; j < activeNP - 1; j++) u[j] += v[j];
				}
				for (let j = 1; j < activeNP; j++) en += Math.abs(v[j]) + Math.abs(u[j]) * .08;
				EK[k] = EK[k] * .88 + Math.min(1, en / activeNP * 5) * .12;
				totalEnergy += EK[k];
				if (EK[k] > .004) {
					const isDark = document.documentElement.classList.contains("dark");
					cx.save();
					cx.globalAlpha = Math.min(.9, EK[k] * 2.2);
					cx.strokeStyle = k % 2 === 0 ? isDark ? "#E04858" : "#8E1B26" : isDark ? "#E5C787" : "#C29B53";
					cx.lineWidth = Math.max(1.6, sc * 2.8);
					cx.beginPath();
					cx.moveTo(0, y0);
					for (let j = 1; j < activeNP; j++) cx.lineTo(W * j / (activeNP - 1), y0 + u[j]);
					cx.stroke();
					cx.restore();
				}
			}
			cx.lineWidth = Math.max(1.5, sc * 2);
			const isDarkRing = document.documentElement.classList.contains("dark");
			for (let r = rings.length - 1; r >= 0; r--) {
				const g = rings[r];
				g.r += sc * 3;
				g.a *= .95;
				if (g.a < .03) {
					rings.splice(r, 1);
					continue;
				}
				cx.globalAlpha = g.a;
				cx.strokeStyle = r % 2 === 0 ? isDarkRing ? "#E04858" : "#8E1B26" : isDarkRing ? "#E5C787" : "#C29B53";
				cx.beginPath();
				cx.arc(g.x, g.y, g.r, 0, 6.283);
				cx.stroke();
			}
			cx.globalAlpha = 1;
			let settlingBands = false;
			if (!rm) items.forEach((it, ix) => {
				if (it.on && now >= it.on) {
					for (let s = 0; s < 2; s++) {
						it.v += -it.p * .0012;
						it.v *= .945;
						it.p += it.v;
					}
					if (Math.abs(it.p) > .002 || Math.abs(it.v) > 5e-4) settlingBands = true;
					else {
						it.p = 0;
						it.v = 0;
					}
				} else settlingBands = true;
				const e = EK[it.k];
				const o = it.on && now >= it.on ? Math.max(0, Math.min(1, (1 - it.p) * 1.8)) : 0;
				it.el.style.opacity = String(o);
				if (it.t === "b") {
					const m = Math.sin(T * .7) * .25 + 0;
					const od = ix - 3;
					const wob = U[it.k][Math.floor(activeNP / 2)] * .25;
					it.el.style.transform = `translate3d(${it.p * 16}%, 0, 0)`;
					it.o.style.transform = `translate3d(${m * od * 10 * sc}px, ${wob}px, 0)`;
				} else {
					const bob = e * 14 * sc;
					it.el.style.transform = `scale(${1 - .7 * it.p})`;
					it.o.style.transform = `translate3d(0, ${-bob}px, 0) rotate(${(it.s || 1) * e * 4}deg)`;
				}
			});
			if (!introComplete || settlingBands || totalEnergy > .012 || rings.length > 0) rafId = window.requestAnimationFrame(fr);
		};
		wakeLoop();
		return () => {
			window.removeEventListener("resize", rs);
			window.removeEventListener("scroll", updateMetrics);
			if (rafId) window.cancelAnimationFrame(rafId);
			timeouts.forEach((t) => window.clearTimeout(t));
		};
	}, []);
	const handlePortalClick = (e, view) => {
		e.preventDefault();
		if (onNavigate) onNavigate(view);
	};
	const config = useSiteConfig();
	const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
	const { activeBranch, setActiveBranch, khorramshahrCourses, abadanCourses, khorramshahrTeachers, abadanTeachers } = useBranchData();
	const heroCMS = config.heroCMS;
	const branchCards = [{
		id: "abadan",
		title: config.branches.abadan.name || "شعبه آبادان",
		address: config.branches.abadan.address,
		coursesCount: abadanCourses.length,
		teachersCount: abadanTeachers.length
	}, {
		id: "khorramshahr",
		title: config.branches.khorramshahr.name || "شعبه خرمشهر",
		address: config.branches.khorramshahr.address,
		coursesCount: khorramshahrCourses.length,
		teachersCount: khorramshahrTeachers.length
	}];
	const activeBranchTitle = activeBranch === "abadan" ? config.branches.abadan.name || "شعبه آبادان" : config.branches.khorramshahr.name || "شعبه خرمشهر";
	const activeCourseCount = activeBranch === "abadan" ? abadanCourses.length : khorramshahrCourses.length;
	const activeTeacherCount = activeBranch === "abadan" ? abadanTeachers.length : khorramshahrTeachers.length;
	const getPortalTitle = (portalId, fallback) => {
		return (heroCMS.portalCards?.find((card) => card.id === portalId))?.title?.trim() || fallback;
	};
	const secondaryPortals = [
		{
			id: "story",
			title: getPortalTitle("story", "پیشینه چنگ"),
			icon: History
		},
		{
			id: "stats",
			title: getPortalTitle("stats", "شاخص‌ها و آمار"),
			icon: ChartColumn
		},
		{
			id: "events",
			title: getPortalTitle("events", "کنسرت‌ها و اجراها"),
			icon: Sparkles
		},
		{
			id: "contact",
			title: getPortalTitle("contact", "مشاوره و تماس"),
			icon: PhoneCall
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		role: "region",
		"aria-labelledby": "hero-heading",
		className: "stage-3d-home relative w-full max-w-full min-h-[calc(100vh-74px)] flex flex-col justify-between bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] pb-24 md:pb-24 overflow-hidden select-none transition-colors",
		children: [
			isAdminLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-3 flex justify-end relative z-30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => openCmsTab("hero"),
					className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer shadow-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ویرایش هدر و کارت‌های صفحه اول در پیشخوان" })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: motionStageRef,
				"aria-label": config.siteName,
				className: "relative w-full min-h-[235px] sm:min-h-[390px] lg:min-h-[440px] grid place-items-center overflow-hidden pt-1 sm:pt-2 pb-3 sm:pb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
						width: "0",
						height: "0",
						className: "absolute pointer-events-none",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: "chang-sea-staff-grad",
							x1: "0%",
							y1: "0%",
							x2: "100%",
							y2: "0%",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#BF1C2C",
									stopOpacity: "0.92"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "25%",
									stopColor: "#C29B53",
									stopOpacity: "0.88"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "50%",
									stopColor: "#BF1C2C",
									stopOpacity: "0.95"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "75%",
									stopColor: "#C29B53",
									stopOpacity: "0.88"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#BF1C2C",
									stopOpacity: "0.92"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
							id: "chang-sea-crest-grad",
							x1: "0%",
							y1: "0%",
							x2: "100%",
							y2: "0%",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "0%",
									stopColor: "#C29B53",
									stopOpacity: "0.15"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "30%",
									stopColor: "#C29B53",
									stopOpacity: "0.78"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "50%",
									stopColor: "#BF1C2C",
									stopOpacity: "0.55"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "70%",
									stopColor: "#C29B53",
									stopOpacity: "0.78"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
									offset: "100%",
									stopColor: "#C29B53",
									stopOpacity: "0.15"
								})
							]
						})] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						className: "absolute inset-0 w-full h-full pointer-events-none z-10"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 grid justify-items-center gap-[clamp(6px,1.5vw,16px)] w-full px-[4vw]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							ref: logoRef,
							role: "img",
							"aria-label": "لوگوی چنگ",
							className: "relative w-[min(92vw,960px,calc(40vh*2.4))] aspect-[1080/450]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									dir: "ltr",
									"aria-hidden": "true",
									className: "absolute inset-0 pointer-events-none",
									children: SEA_STAFF_CONFIG.map((cfg, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "hero-sea-staff-row",
										style: {
											top: `${cfg.y / 450 * 100}%`,
											"--sea-swell-duration": cfg.swell,
											"--sea-drift-duration": cfg.drift,
											"--sea-gold-duration": cfg.gold,
											"--sea-tide-duration": cfg.tide,
											"--sea-delay": cfg.delay
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 1440 22",
											preserveAspectRatio: "none",
											className: "hero-sea-staff-track",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: SEA_PRIMARY_WAVE_PATH,
												fill: "none",
												stroke: "url(#chang-sea-staff-grad)",
												strokeWidth: "2.1",
												strokeLinecap: "round",
												vectorEffect: "non-scaling-stroke"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 1440 22",
											preserveAspectRatio: "none",
											className: "hero-sea-staff-track-gold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: SEA_GOLD_CREST_PATH,
												fill: "none",
												stroke: "url(#chang-sea-crest-grad)",
												strokeWidth: "1.25",
												strokeLinecap: "round",
												vectorEffect: "non-scaling-stroke"
											})
										})]
									}, idx))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute inset-0 z-10 pointer-events-none hero-logo-breathe",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
										"aria-hidden": "true",
										style: {
											WebkitMaskImage: CHANG_WORDMARK_MASK,
											maskImage: CHANG_WORDMARK_MASK,
											WebkitMaskRepeat: "no-repeat",
											maskRepeat: "no-repeat",
											WebkitMaskPosition: "center",
											maskPosition: "center",
											WebkitMaskSize: "contain",
											maskSize: "contain"
										},
										className: `absolute inset-0 block bg-[#141414] dark:bg-[#F5F0EA] transition-opacity duration-500 ${isMobileView || logoSettled ? "opacity-100" : "opacity-0"}`
									}), Array.from({ length: NB }).map((_, i) => {
										const aPct = `${Math.max(0, i * 100 / NB - .35)}%`;
										const bPct = `${Math.max(0, 100 - (i + 1) * 100 / NB - .35)}%`;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											ref: (el) => {
												bandOuterRefs.current[i] = el;
											},
											style: { clipPath: `inset(${aPct} -2% ${bPct} -2%)` },
											className: `absolute inset-0 transition-opacity duration-400 ${isMobileView || logoSettled ? "opacity-0 pointer-events-none" : "opacity-100"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
												ref: (el) => {
													bandInnerRefs.current[i] = el;
												},
												style: {
													WebkitMaskImage: CHANG_WORDMARK_MASK,
													maskImage: CHANG_WORDMARK_MASK,
													WebkitMaskRepeat: "no-repeat",
													maskRepeat: "no-repeat",
													WebkitMaskPosition: "center",
													maskPosition: "center",
													WebkitMaskSize: "contain",
													maskSize: "contain",
													opacity: 0
												},
												className: "absolute inset-0 block bg-[#141414] dark:bg-[#F5F0EA]"
											})
										}, i);
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 z-10 pointer-events-none hero-note-float-left",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										ref: nlOuterRef,
										className: "absolute inset-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
											ref: nlInnerRef,
											style: {
												WebkitMaskImage: CHANG_LEFT_NOTE_MASK,
												maskImage: CHANG_LEFT_NOTE_MASK,
												WebkitMaskRepeat: "no-repeat",
												maskRepeat: "no-repeat",
												WebkitMaskPosition: "center",
												maskPosition: "center",
												WebkitMaskSize: "contain",
												maskSize: "contain",
												transformOrigin: "15% 90%",
												opacity: isMobileView || logoSettled ? 1 : 0
											},
											className: "absolute inset-0 block bg-[#141414] dark:bg-[#F5F0EA] transition-opacity duration-500"
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 z-10 pointer-events-none hero-note-float-right",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										ref: nrOuterRef,
										className: "absolute inset-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {
											ref: nrInnerRef,
											style: {
												WebkitMaskImage: CHANG_RIGHT_NOTE_MASK,
												maskImage: CHANG_RIGHT_NOTE_MASK,
												WebkitMaskRepeat: "no-repeat",
												maskRepeat: "no-repeat",
												WebkitMaskPosition: "center",
												maskPosition: "center",
												WebkitMaskSize: "contain",
												maskSize: "contain",
												transformOrigin: "85% 90%",
												opacity: isMobileView || logoSettled ? 1 : 0
											},
											className: "absolute inset-0 block bg-[#141414] dark:bg-[#F5F0EA] transition-opacity duration-500"
										})
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid justify-items-center gap-1.5 text-center transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] opacity-100 translate-y-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									id: "hero-heading",
									className: "font-black text-[clamp(25px,5.8vw,60px)] leading-[1.35] sm:leading-[1.22] text-[#141414] dark:text-[#f5f0ea]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: heroCMS.mainTitle || "آموزشگاه موسیقی چنگ" }), !(heroCMS.mainTitle || "").includes("خرمشهر") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sr-only",
										children: " — خرمشهر و آبادان"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-display flex items-center justify-center gap-3.5 font-bold text-[clamp(13px,2vw,21px)] leading-[1.72] sm:leading-relaxed text-[#141414] dark:text-[#f5f0ea] max-w-2xl px-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { className: "hidden sm:inline-block shrink-0 w-[clamp(24px,4.5vw,56px)] h-[3px] bg-[#BF1C2C] dark:bg-[#E04858]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: heroCMS.topBadge || "تأسیس ۱۳۸۵ · خرمشهر و آبادان · نوزده سال آموزش آکادمیک موسیقی" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { className: "hidden sm:inline-block shrink-0 w-[clamp(24px,4.5vw,56px)] h-[3px] bg-[#BF1C2C] dark:bg-[#E04858]" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sm:hidden w-12 h-[2px] rounded-full bg-[#BF1C2C] dark:bg-[#E04858] mt-1",
									"aria-hidden": "true"
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col gap-5 sm:gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-3xl bg-white/95 dark:bg-[#141110]/95 border-2 border-[#141414]/15 dark:border-white/15 p-2.5 sm:p-4 shadow-[0_14px_38px_-18px_rgba(20,20,20,0.14)] hero-reveal-base ${isVisible ? "hero-reveal-active" : ""}`,
						style: { transitionDelay: "0.1s" },
						role: "region",
						"aria-label": "انتخاب شعبه در صفحه اصلی",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2 sm:gap-3",
							children: branchCards.map((branch) => {
								const isActive = activeBranch === branch.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setActiveBranch(branch.id),
									"aria-pressed": isActive,
									className: `relative rounded-2xl p-3 sm:p-5 text-right transition-transform active:scale-[0.98] cursor-pointer overflow-hidden flex flex-col justify-between gap-1.5 sm:gap-2 min-h-[54px] ${isActive ? "text-white" : "bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]"}`,
									children: [
										isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
											layoutId: "hero-branch-selector-bg",
											transition: {
												type: "spring",
												stiffness: 380,
												damping: 32
											},
											className: "absolute inset-0 bg-[#BF1C2C] rounded-2xl shadow-[0_10px_24px_-8px_rgba(191,28,44,0.55)]"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative z-10 flex items-center justify-between gap-1.5 w-full",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 sm:gap-2 text-[15px] sm:text-[22px] font-black leading-tight",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: `w-4 h-4 sm:w-5 sm:h-5 shrink-0 ${isActive ? "text-[#E5C787]" : "text-[#BF1C2C] dark:text-[#E04858]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: branch.title })]
											}), isActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 sm:w-5 sm:h-5 text-[#E5C787] shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:inline text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6]",
												children: "انتخاب شعبه"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `sm:hidden relative z-10 text-[11.5px] font-bold tabular-nums ${isActive ? "text-[#E5C787]" : "text-[#525250] dark:text-[#B8B0A6]"}`,
											children: [
												branch.coursesCount.toLocaleString("fa-IR"),
												" دوره · ",
												branch.teachersCount.toLocaleString("fa-IR"),
												" استاد"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `hidden sm:block relative z-10 text-[13px] line-clamp-2 leading-snug ${isActive ? "text-white/90" : "text-[#525250] dark:text-[#B8B0A6]"}`,
											children: branch.address
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `hidden sm:flex relative z-10 items-center gap-3 text-[12px] font-bold tabular-nums pt-1 ${isActive ? "text-[#E5C787]" : "text-[#525250] dark:text-[#B8B0A6]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [branch.coursesCount.toLocaleString("fa-IR"), " دوره آموزشی"] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [branch.teachersCount.toLocaleString("fa-IR"), " استاد فعال"] })
											]
										})
									]
								}, branch.id);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:hidden mt-2.5 pt-2.5 px-2 border-t border-[#ECEBE8] dark:border-white/10 flex items-start gap-1.5 text-[12px] text-[#525250] dark:text-[#B8B0A6] leading-snug",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-[#141414] dark:text-[#f5f0ea]",
									children: [activeBranchTitle, ":"]
								}),
								" ",
								activeBranch === "abadan" ? config.branches.abadan.address : config.branches.khorramshahr.address
							] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `space-y-3 hero-reveal-base ${isVisible ? "hero-reveal-active" : ""}`,
						style: { transitionDelay: "0.18s" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (e) => handlePortalClick(e, "courses"),
								className: "group p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] dark:hover:border-[#E04858] flex items-center justify-between gap-3 sm:gap-4 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_8px_24px_-12px_rgba(20,20,20,0.08)] cursor-pointer text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-xl bg-[#BF1C2C]/10 dark:bg-[#E04858]/15 text-[#BF1C2C] dark:text-[#E04858] group-hover:bg-[#BF1C2C] group-hover:text-white transition-colors flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[17px] sm:text-[18px] font-black text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors",
												children: getPortalTitle("courses", "سازها و دوره‌ها")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-[#FCFCFB] dark:bg-white/5 border border-[#ECEBE8] dark:border-white/10 text-[11.5px] font-bold text-[#525250] dark:text-[#B8B0A6]",
												children: "دو شعبه"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[12.5px] text-[#525250] dark:text-[#B8B0A6] mt-0.5 leading-snug tabular-nums",
											children: [
												"مشاهده ",
												activeCourseCount.toLocaleString("fa-IR"),
												" دوره فعال ",
												activeBranchTitle
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5 text-[#BF1C2C] dark:text-[#E04858] group-hover:-translate-x-1 transition-transform shrink-0" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onMouseEnter: () => preloadHall("teachers"),
								onFocus: () => preloadHall("teachers"),
								onClick: (e) => handlePortalClick(e, "teachers"),
								className: "group p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] dark:hover:border-[#E04858] flex items-center justify-between gap-3 sm:gap-4 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_8px_24px_-12px_rgba(20,20,20,0.08)] cursor-pointer text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3.5 min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-11 h-11 rounded-xl bg-[#BF1C2C]/10 dark:bg-[#E04858]/15 text-[#BF1C2C] dark:text-[#E04858] group-hover:bg-[#BF1C2C] group-hover:text-white transition-colors flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-5 h-5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 flex-wrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[17px] sm:text-[18px] font-black text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors",
												children: getPortalTitle("teachers", "اساتید")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "px-2 py-0.5 rounded-md bg-[#FCFCFB] dark:bg-white/5 border border-[#ECEBE8] dark:border-white/10 text-[11.5px] font-bold text-[#525250] dark:text-[#B8B0A6]",
												children: "دو شعبه"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[12.5px] text-[#525250] dark:text-[#B8B0A6] mt-0.5 leading-snug tabular-nums",
											children: [
												"آشنایی با ",
												activeTeacherCount.toLocaleString("fa-IR"),
												" استاد مستقر در ",
												activeBranchTitle
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-5 h-5 text-[#BF1C2C] dark:text-[#E04858] group-hover:-translate-x-1 transition-transform shrink-0" })]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `pt-3 border-t border-[#141414]/10 dark:border-white/10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 hero-reveal-base ${isVisible ? "hero-reveal-active" : ""}`,
						style: { transitionDelay: "0.24s" },
						children: secondaryPortals.map((item) => {
							const Icon = item.icon;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onMouseEnter: () => preloadHall(item.id),
								onFocus: () => preloadHall(item.id),
								onClick: (e) => handlePortalClick(e, item.id),
								className: "inline-flex items-center gap-1.5 text-[13px] font-bold text-[#525250] dark:text-[#B8B0A6] hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title })]
							}, item.id);
						})
					})
				]
			})
		]
	});
};
//#endregion
//#region src/assets/placeholders.json
var placeholders_default = {
	"teacher_negar.webp": "data:image/webp;base64,UklGRrwAAABXRUJQVlA4ILAAAACQBQCdASoYAB4APzmUwVmvKicjqAgB4CcJagC+SBEdSjJAv8ziFnfrcRCmf5W4Q5+B2KsMAAD+JzcCnSFJuH3cDwKf8ADKK7+maMeEo3+USV0ZRL8hmz6022UZaWM6oDbqQqelEIgkjuoQ64Z6ldrhfM/plryqc3A2FJPJMbo6wr7U0G7FWP56qJeODY3zJN9NpeShpSPcaKrKCDsi6C0CxMjS+pXx/YhWF6rPO+AAAA==",
	"teacher_mehdi.webp": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAACwBQCdASoYAB4APzmGuFOvKSUisAgB4CcJaACxH0xlww+K9OhF9NYFoE0FfTGNww7Va6+ekQAA2v3UTc9obeMd2Irv/5GYQuUk5Gk2P1OtXwBfG+SvR/ip+/JStSmgPrs4dEho/zsTLs+pW+nmpbELRu78W6ePZaPGsFR+DVsaEM7TaRdtPY0Oc590CvZ7ViWbLNaG/p0Tp9BwCyYTSvNDRwi5zhQ2RtauBpmDRMwaRDcygAA=",
	"teacher_sara.webp": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAACwBACdASoYAB4APzmKulWvKSWjKA1R4CcJbAC+SAeCRa2BJBBQK94QiMrEadTAANZ6CvzV/96/AOP67PzSma8R2Q5ZyXZW6V6oHu9Fbk8FJkPV5srizdJn7StZ03yQkm9YOkPMr6DVF7aZ8gOXehK6LyN2nucE18GLecEgJHnjKlBWN3uS36T+BswAAA==",
	"teacher_ali.webp": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAADQBACdASoYAB4APzmMwFcvKScjqAqp4CcJaAC90A3jWZSUbCLR0gC87+kcpGS5YAD563Is0EaCZR0eSp0d/MnHzwE2WdD3HCvKJyLBWDuD9IjOJ4SupJHlhoDAsgEoLjyLbPC7eyNqOPYd4O/rOZnFQS4vnTa/lcA+FDZZ4nW7vil+RjDLEAAA",
	"IMG_0549_640.webp": "data:image/webp;base64,UklGRn4AAABXRUJQVlA4IHIAAAAQBACdASoYAAsAPzmGuVOvKSWisAgB4CcJbACsACHYPMI+fVIDmY+TAAD+yyAm39JvxV+HJjxjDdQHrL7uNqiN+BIxCpaTTjvPeUAfhBUUQPyeIhoooLy6ng0/tKrKKV3tmPjMz5aeqtwi90wiiCPYAAA=",
	"images/course-piano.webp": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAADwAwCdASoYAA8APt1cpkyopSOiMAgBEBuJZwDKACHfvIE+EgcC/UoAAP71bXME+zuYUAUdQn3XeMhdw2Pey8e94FeTed3cUJeZA6HMxzRU/XGOajv21uA1mCWwoYLBgfKmelJE+z69wC3Jf+rctEGcZUl33b8eP+GD7pQ6n4/E9Sr1m8wQadVyskdXEsvfSt0m/0AA",
	"images/course-tar.webp": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAACQBACdASoYAA8APt1gqU2opaQiMAgBEBuJYwCdMoM6AEYdwRarD1hW840ftgAA/un7e0T6ZHExcNPDKg1UwCDgM1vOE/hCUF32RVfHTG/qU4KKS9rl59DNPk3nZ/y6mWbHAygB7E2xxg9c7n2Xiam1mdiPUfJLUx4obC2U9xfTFQW34iAGAA==",
	"images/course-santoor.webp": "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAACQBACdASoYAA8APt1apkyopSOiMAgBEBuJYgCdMoMljEh1m75kJrDQ1etXpX4A/vF/9yyYNeiSFDktkKzO3U1gZOeyDtAkFt14iSCAvu0FldVbV5pHQA3V3H0YaIJrkpjrLo/VbdrgnCb7T3QMF25IMk7FFyUq5dABoBzRJmWMoAAAAAA=",
	"images/course-violin.webp": "data:image/webp;base64,UklGRtQAAABXRUJQVlA4IMgAAACQBACdASoYAA8APt1cpkyopSOiMAgBEBuJbACdAYvM4IpsnyZmbILbQ2PhOwAA/pRI4v8IVRn+85TEjcOAus5bytYU6vw9U4wtW1pBs9A6Zg7GdrdMUZMYvekD4pb7n/kqW5xtwm6mXI/ODjR8P+wj+SeyiNp4DzBmg3O31N3Vg7HuQjRCIfDfeXeLg/8REKPty109YRkxcT79MZ8N62DX8hdNNlS+7LrNKGnMriLeyQBSC2pl+FyR8kJ5j8surn22A405jUAAAA==",
	"images/course-orff.webp": "data:image/webp;base64,UklGRtgAAABXRUJQVlA4IMwAAABQBACdASoYAA8APt1apkyopSOiMAgBEBuJbACdMoKOOAdVD5nRyyxti+5IAP6/mHuB9f2xk4+GPTJwBh8+n3EcFcb2hCSVj48Wz20luCxnoTc/C2jSibjmPfhf+ZoADXNwD6yxiHmWmfSAtrx+lKax4Tl9CZvDGJ/nhqkDs7iqRYedbaQQ7j15THK7fkfctGHoKBAqB7YJLX4a7dMRal7F+kkim9nt9tqgrXDu6IGfPJdTEuENoZ6OKBRg7X91XSZTYLqjjBC5DG6QAAA=",
	"images/course-vocal.webp": "data:image/webp;base64,UklGRnIAAABXRUJQVlA4IGYAAACwAwCdASoYAA8ALqVut1ujKKioiICkSgCdMoAlpC/CLMm1CeB8AAD++RAe26D4HbDuEDxiLZI6U1dXVYhSWyTdCNO0WPfKGGlVO6amXvt1hC36Sns51VTRU6y+t6Th3xZt2D6gAAA=",
	"images/course-guitar.webp": "data:image/webp;base64,UklGRqQAAABXRUJQVlA4IJgAAAAQBACdASoYAA8APt1apkyopSOiMAgBEBuJYwCdACGhCI3HjdKgXNMXgAD+9DnlK+Oxe9/bH6bnpP+nRpzER9v41c/KxFQGeRbuYWCaw+zbCaFHj0BQtt7vSvnaVRAXjsIZTBH8T+RZB+vcP8mS3j70HxisBLn5xDSb9AALttH2Pfc+yry8AYnnn9TZapCZhYlvOGpljgAAAA==",
	"images/course-percussion.webp": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAACQBACdASoYAA8APt1cpkyopSOiMAgBEBuJYgCdMoAlshYXeLBIfKKOoPySZQAA8RYoCkBx4A9NmDhb1SwmCEWb69ozLo9Sl2vaHC5RrnANNnan2fl7UJKu6Yk5NeJy0P1Kh0N2bh4IPXGuF/Kq1ltBEmUvlfw8AqHh3vHuuLrIKfNRZPZF1NdVF50v6Lojy6B44QwgtxxAcsvzsgAAAA==",
	"images/course-oud.webp": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAACwBACdASoYAA8APt1apkyopSOiMAgBEBuJQBOkFTwXYvTySKyhnwqkBJt+q9gAAP7pmghOZVkHY/OoXdLXJ1/D9+w7F6s8CVDozyEKHDxG5bk9V/s3wE9wlzpHbiy7g4UvSmnkfRj0Fmz8A1yX4xr0Isb/O7SAug8I4nRliaVNEkJMj93qYw3YGyUvP1vhjL+ZO7vw905sT08NKMCAAA==",
	"images/story-archive-hall.webp": "data:image/webp;base64,UklGRvoAAABXRUJQVlA4IO4AAACQBQCdASoUABsAPt1iqU+opaOiKAqpEBuJQBUk8BS3QRmI8+UXxzFDqOpNHfe83dObFcpoAAD9/Lo/zGmwF87epov5lAQCnV5ySSLNdIvRHzRtus7/6VwRzAjd4h8MZG47vN0Eh7XdNS+2wy247E2y13Z7osRv2SucemXJZWnBMs0nIk58Ry7rR/pQBkBeem1Aq4ng17tKPGs9wm/Iyo7oIHkE3BqDNUliT+KyC3QT8Fr+LotYldHcOto9wKL9K3figeHMGoMZdvCuCCxLicVFwVtt5zhlYgvEp/iz0ExaOGNoRUrHYUx4HjeSYAAA",
	"images/story-archive-ensemble.webp": "data:image/webp;base64,UklGRsIAAABXRUJQVlA4ILYAAACQBACdASoYAA4APt1apkyopSOiMAgBEBuJYwCdMoKP+ArpuGM/CfYXyle1OAAA/ul1r9mhX5Iy+GYcIel79De800hHyNkCOnDi/UBE61yM+HeGnfXM3i3sPIzgofPEUxLNNN4B2WGXkfXgsQ8ffnhjDmm+t+vfJxnjzwpxo9tT+du1/dwxniIS/rbg80a9iUSSlD7XmyEvjWAS6A3DmZYm4gtGT2j+rxN+GCBayMGyRFQWUlTAAA==",
	"images/story-archive-manuscript.webp": "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAAAwBQCdASoYABIAPt1ep02opSOiKA1REBuJZQCxH47BgGAySqR/LGEP45zDrodh5hi6AAD+mtPhB238Mc9pa0ytJoqiO+gFoG4Lzy0RB5PMRtAmdPwMMCjkg6Kac2WN5p/JDCEgiK1oFFz/zCdvJ5iPJzmlj+jlNJbYxZ+W0yTClK860zotm+AI4ske/nB6qx2s2Z1arDjDQ7XdIRuwMc+WiMAAAA==",
	"images/teacher-siavash.webp": "data:image/webp;base64,UklGRuQAAABXRUJQVlA4INgAAABQBQCdASoSABgAPt1kqU+opaOiKAqpEBuJQBahKYQWoRVfPL7W4mntsi3DXndaEHDOMIAA/vOCyxBOwcNB4C2NxvylT4oY9KSPFEmx3xtx/+M6zkefpipRMzX0urr+5tdbRQO/DJ5HigCU+9k1EB+pJyKeekawMaKLy+tTF7RCwbhtdI7ERQpzArn8XVjuz7V7WQMCqsqLvt3Dn7eBzUKlYJ+zF0tDN2dRHMXhalbeUQCt2QIW7HyetzBC9zjkpUm3QugzYEiNyAV0zxr5Kfgu94QTFc6IzAA=",
	"images/teacher-sohrab.webp": "data:image/webp;base64,UklGRvAAAABXRUJQVlA4IOQAAACQBQCdASoSABgAPt1kqU+opaOiKAqpEBuJQBdmaYy4gVWH6+9QYLRb3Yq9pCgbxr6jYv/owAD+aguQW6o9TOzmaagdwmxxTrQRFy1Vrl6NvpBINNMe6EbJC41j3DRLsx/HVbyAE5TCLzGeTqZKjypEmd/maFFEy5SvNBtON/NcZqKm1p1F5sERntZYBUx/SokGW8s6nZQ+ZZe2+nusCj+eeML/6lVT2IyEKEYMz/ML+lFlJwg/hbPQgkcf63L+kCSiebOXrBHzL7FgvI+bNj7RvEOt0L47ZYUgcRzFnbcr0hsAAAA=",
	"images/teacher-arghavan.webp": "data:image/webp;base64,UklGRswAAABXRUJQVlA4IMAAAADQBACdASoSABgAPt1irU8opaSiKAqpEBuJYwAAKTB/VZMXXzQIOOjpOqWwkDnTQAD+uAYwihKj5VSNCoNJqflBV4zUjraGcTE43vz7lKsnr2BIXDWh53i6Af0ulkGgiJFUXO/2yHTc0SBefRGekTtHtI4V4ciL20PrIIia/b6quH8T9U73G5WCETIE45VSCy7VfwY/xMtUflT+QAkVP3eeoL+kD5sjBnGxWfgfApT5IruqO477tvlhY0Fg4GrAAAA=",
	"images/teacher-mahsa.webp": "data:image/webp;base64,UklGRv4AAABXRUJQVlA4IPIAAAAwBgCdASoSABgAPt1kp1AopaMiqAqpEBuJYwCsIMo+jbdBdgjBQoG6CSjG1bQp3FoU80J94j2CV3oAAP7v3IFRHo2cDv5txLVOWBNsTxujsfxiqwPAeoMOeMnRTpPLSB/TXZti9scCprttpaZ8VmntrISukoiI7hSxxe38K16mTQoInwfVXjLbn8K7zmf/ZQNhm7QXvOQkeRdUcWgtdx3uSNdSVa4sTYrFIiAdOYWa02amWOnpt4GQAY9l/Uw3Tt7V0zCDU09GVkqynfVlmUtlCavjpquQvjLYZckQLhEqgHe7Zd2uRmNHWcuqeitr6IAAAA==",
	"images/teacher-ramin.webp": "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAABQBQCdASoSABgAPt1ep04opSMiMBgIARAbiWMAuwGMCFHy8LoOyKtzeaDMSzO39Ag/NAAA/uB7Oq9MApGwkN0xzB0qpbMjPIQuNe6xJYdNVfK030781Z/sWKjC6aHmYdJSM4wsbjmYiBvHHwybdTfR5ln30ZmcVXoYa6jrbYyBHiYx+zb+rLpRsV1Kl2gHxkPCGPipt51IjJ7DD73ejlQJ71c5nclWQLx0uV4Ge0MRuamgAgcqYOp5s0HsAAAA",
	"images/teacher-niloufar.webp": "data:image/webp;base64,UklGRuIAAABXRUJQVlA4INYAAAAwBQCdASoSABgAPt1kqU+opaOiKAqpEBuJZQDE2YzQSIXSbAICNjqX5g7ozphyuUBOgAD+2FI8dEWXkULyLA/tVX8j6+2R8J9/jY/EaJiZuDDLcYy5Pds2ajeq6iid38Cl2jFxr9oCFkkn5Blz6UKS15Wnf4kgLdZRSoI7LqjaFxqvyR1HRUQkr5kDQ/jHe5cLcvTY/oiVeZbZ8E5pVE+lMX3V5w59rsXYXxrY8XxtmNSGZUG0pNvDZWmuWe4qSDP6NvG8nogtGG7kFbXDF2fH8yhfsAAA",
	"images/teacher-kianoush.webp": "data:image/webp;base64,UklGRuYAAABXRUJQVlA4INoAAABQBQCdASoSABgAPt1mq1CopSOiqAgBEBuJQBUfAQHKTIY8aajIOiniW1z/qDdV7pc8dcAA/lfoEDl70ZVUJvWkeQGUbntzGxxlrD9mfky16sOHXd6mHrIpyJtDH9H5C9hrtW5Okf6IdOQz/53uRIH/Z15woQA7t2aE232WDB9oh30Vr3oeeUoZGr4EK3FeglafMwCgzycmIyazdC4myZ/x0i3rD+AqxChN0xqIBA272n4i3uwIMguow0I1pL32UFmhMBfjk/xKpop5nGOT5CrunwkqRMBq38AAAA==",
	"images/teacher-farzad.webp": "data:image/webp;base64,UklGRtAAAABXRUJQVlA4IMQAAACQBQCdASoSABgAPt1kqU+opSOiKAqpEBuJYwCxHxglygqsIPVdTClPk5eQ4wvbM/AYSzY+AAD+6xe/yr34PrfKpHMVnwxmYmWJAqaKlhTNBfPFG8yEqlbvtt6kYb64sUS4bdSgOnj6MJqWocwiIjGpOvE7XSFXnB8+0Pfqb7PPWImdc9u67EMnudik9TLgolUmZ283Px8QeUWjnZqeOxo265LR4ltm9qrI8O3JB2er7R5FKRWcIMOmApqpGFhOk1OzloAA",
	"images/event-piano-strings.webp": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAAAwBACdASoYAA4APt1apkyopSOiMAgBEBuJQBOmUAS1QpfIcWg4L5+S0MAA/vGao2C8PbBFlHI3rEm/HlrGv7ihwY4B+cN4D5qCE6NxaNOqB8msVgp9v8xXygTKlrRuHMVKHrTz7+EQNa+//qwBUgnfkcVhS8KYrosBwL3RjuFdrYt8L4Wr8tFC+JlXVvpmGOAv2AAA",
	"images/event-persian-ensemble.webp": "data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAAAQBACdASoYAA4APt1apkyopSOiMAgBEBuJZgCdMoAluxAgYcAdWoQwCAD+741aud1oAtMu941TXvHGb7ZMr1uXeWysc1hH2TfDNLNz+GrjYVmq19Ih/aR3SDbFtkkl8T/+ZnxYTrJDF7Gorv62QmiDLEj2rZ9xM0W/qq/lAPCszZX3ioX3pQmY0pp8FxscZr85jIUgH4CNq9bYYEa7PPUlQaKTi3VukY1hBzpcwg4dVYBFwAA=",
	"images/event-kids-orff.webp": "data:image/webp;base64,UklGRtQAAABXRUJQVlA4IMgAAAAwBQCdASoYAA4APt1apkyopSOiMAgBEBuJagCdMoMYLIAVQKBi3LEKarLQnS0QTgB9AADgFl8367tjG8Gb04mo/SG9bVEZEn7jHGMpQaOBahQK9wr3nvOaTeOKeU5C/tT7FuEeJ8bslL7AvaLgTzL8dEEnIoi4MR319M3V8S4BV5OXiTuicwua5s2fFsRQfpYpQRvVPxj1VPcIOA2MpTzygWM/h2o8zy4sXvBH37HMCFjhej2P0Bhon6/tdBvXMlEdDzyqDwAAAA==",
	"images/event-guitar-quartet.webp": "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAAAwBACdASoYAA4APt1apkyopSOiMAgBEBuJYgCdAB2hp1WtU7Z0rqNL53AA/uzfeEO5WAwysRHLS1QmOZ2FZJzurflW3O0rnNx4gfKU+4Vv5+9ooYUA+q3SZtCtihOVyYwymVwoWXToyB2YlV/a+W8uW6FaKSrj2zFW+Siv6CWSHetYZLiLi0pP8ALx1UHgCBAAAA=="
};
//#endregion
//#region src/utils/responsiveImages.ts
var LOCAL_RESPONSIVE_REGISTRY = {
	"IMG_0549_480.webp": {
		srcSet: "IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w",
		fallbackSrc: "IMG_0549_1100.webp",
		placeholderKey: "IMG_0549_640.webp",
		intrinsicWidth: 1600,
		intrinsicHeight: 765
	},
	"IMG_0549_640.webp": {
		srcSet: "IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w",
		fallbackSrc: "IMG_0549_1100.webp",
		placeholderKey: "IMG_0549_640.webp",
		intrinsicWidth: 1600,
		intrinsicHeight: 765
	},
	"IMG_0549_1100.webp": {
		srcSet: "IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w",
		fallbackSrc: "IMG_0549_1100.webp",
		placeholderKey: "IMG_0549_640.webp",
		intrinsicWidth: 1600,
		intrinsicHeight: 765
	},
	"IMG_0549_1600.webp": {
		srcSet: "IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w",
		fallbackSrc: "IMG_0549_1100.webp",
		placeholderKey: "IMG_0549_640.webp",
		intrinsicWidth: 1600,
		intrinsicHeight: 765
	},
	"IMG_0549_optimized.webp": {
		srcSet: "IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w",
		fallbackSrc: "IMG_0549_1100.webp",
		placeholderKey: "IMG_0549_640.webp",
		intrinsicWidth: 1600,
		intrinsicHeight: 765
	},
	"IMG_0549.webp": {
		srcSet: "IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w",
		fallbackSrc: "IMG_0549_1100.webp",
		placeholderKey: "IMG_0549_640.webp",
		intrinsicWidth: 1600,
		intrinsicHeight: 765
	},
	"IMG_0549.jpg": {
		srcSet: "IMG_0549_480.webp 480w, IMG_0549_640.webp 640w, IMG_0549_1100.webp 1100w, IMG_0549_1600.webp 1600w",
		fallbackSrc: "IMG_0549_1100.webp",
		placeholderKey: "IMG_0549_640.webp",
		intrinsicWidth: 1600,
		intrinsicHeight: 765
	},
	"teacher_ali.webp": {
		srcSet: "teacher_ali_240.webp 240w, teacher_ali_400.webp 400w, teacher_ali.webp 600w",
		fallbackSrc: "teacher_ali_400.webp",
		placeholderKey: "teacher_ali.webp",
		intrinsicWidth: 600,
		intrinsicHeight: 750
	},
	"teacher_mehdi.webp": {
		srcSet: "teacher_mehdi_240.webp 240w, teacher_mehdi_400.webp 400w, teacher_mehdi.webp 600w",
		fallbackSrc: "teacher_mehdi_400.webp",
		placeholderKey: "teacher_mehdi.webp",
		intrinsicWidth: 600,
		intrinsicHeight: 750
	},
	"teacher_negar.webp": {
		srcSet: "teacher_negar_240.webp 240w, teacher_negar_400.webp 400w, teacher_negar.webp 600w",
		fallbackSrc: "teacher_negar_400.webp",
		placeholderKey: "teacher_negar.webp",
		intrinsicWidth: 600,
		intrinsicHeight: 750
	},
	"teacher_sara.webp": {
		srcSet: "teacher_sara_240.webp 240w, teacher_sara_400.webp 400w, teacher_sara.webp 600w",
		fallbackSrc: "teacher_sara_400.webp",
		placeholderKey: "teacher_sara.webp",
		intrinsicWidth: 600,
		intrinsicHeight: 750
	},
	"images/story-archive-hall.webp": {
		srcSet: "images/story-archive-hall_480.webp 480w, images/story-archive-hall.webp 900w",
		fallbackSrc: "images/story-archive-hall.webp",
		placeholderKey: "images/story-archive-hall.webp",
		intrinsicWidth: 900,
		intrinsicHeight: 1200
	},
	"images/story-archive-ensemble.webp": {
		srcSet: "images/story-archive-ensemble_640.webp 640w, images/story-archive-ensemble.webp 1280w",
		fallbackSrc: "images/story-archive-ensemble.webp",
		placeholderKey: "images/story-archive-ensemble.webp",
		intrinsicWidth: 1280,
		intrinsicHeight: 720
	},
	"images/story-archive-manuscript.webp": {
		srcSet: "images/story-archive-manuscript_480.webp 480w, images/story-archive-manuscript.webp 960w",
		fallbackSrc: "images/story-archive-manuscript.webp",
		placeholderKey: "images/story-archive-manuscript.webp",
		intrinsicWidth: 960,
		intrinsicHeight: 720
	},
	...Object.fromEntries([
		"course-piano",
		"course-tar",
		"course-santoor",
		"course-violin",
		"course-orff",
		"course-vocal",
		"course-guitar",
		"course-percussion",
		"course-oud"
	].map((slug) => [`images/${slug}.webp`, {
		srcSet: `images/${slug}_480.webp 480w, images/${slug}.webp 800w`,
		fallbackSrc: `images/${slug}.webp`,
		placeholderKey: `images/${slug}.webp`,
		intrinsicWidth: 800,
		intrinsicHeight: 500
	}])),
	...Object.fromEntries([
		"teacher-siavash",
		"teacher-sohrab",
		"teacher-arghavan",
		"teacher-mahsa",
		"teacher-ramin",
		"teacher-niloufar",
		"teacher-kianoush",
		"teacher-farzad"
	].map((slug) => [`images/${slug}.webp`, {
		srcSet: `images/${slug}_400.webp 400w, images/${slug}.webp 600w`,
		fallbackSrc: `images/${slug}.webp`,
		placeholderKey: `images/${slug}.webp`,
		intrinsicWidth: 600,
		intrinsicHeight: 800
	}])),
	...Object.fromEntries([
		"event-piano-strings",
		"event-persian-ensemble",
		"event-kids-orff",
		"event-guitar-quartet"
	].map((slug) => [`images/${slug}.webp`, {
		srcSet: `images/${slug}_480.webp 480w, images/${slug}.webp 960w`,
		fallbackSrc: `images/${slug}.webp`,
		placeholderKey: `images/${slug}.webp`,
		intrinsicWidth: 960,
		intrinsicHeight: 540
	}]))
};
var PLACEHOLDER_MAP = placeholders_default;
var normalizeAssetKey = (src) => {
	if (!src) return "";
	return src.trim().split("?")[0].split("#")[0].replace(/^\.\//, "").replace(/^\/+/, "");
};
var normalizePublicAssetUrl = (src) => {
	const trimmed = (src || "").trim();
	if (!trimmed) return "";
	if (trimmed.startsWith("data:") || trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("blob:") || trimmed.startsWith("/wp-content/")) return trimmed;
	const clean = trimmed.replace(/^\.\//, "").replace(/^\/+/, "");
	if (!clean) return "";
	if (typeof window !== "undefined") {
		const win = window;
		const wpThemeUri = typeof win.CHANG_WP_THEME_URI === "string" ? win.CHANG_WP_THEME_URI.trim() : "";
		const wpAssetsUri = typeof win.CHANG_WP_ASSETS_URI === "string" ? win.CHANG_WP_ASSETS_URI.trim() : "";
		const baseUri = wpThemeUri || wpAssetsUri;
		if (baseUri) return `${baseUri.replace(/\/+$/, "")}/${clean}`;
	}
	return `./${clean}`;
};
var prefixSrcSet = (srcSet) => {
	if (!srcSet) return void 0;
	return srcSet.split(",").map((entry) => {
		const parts = entry.trim().split(/\s+/);
		if (!parts[0]) return "";
		parts[0] = normalizePublicAssetUrl(parts[0]);
		return parts.join(" ");
	}).filter(Boolean).join(", ");
};
var withBasePrefix = (meta) => ({
	...meta,
	srcSet: prefixSrcSet(meta.srcSet),
	fallbackSrc: meta.fallbackSrc ? normalizePublicAssetUrl(meta.fallbackSrc) : void 0
});
var getResponsiveImageMeta = (src) => {
	if (!src || !src.trim()) return {};
	if (src.startsWith("https://images.unsplash.com/")) {
		const base = src.split("?")[0];
		return { srcSet: `${base}?auto=format&fit=crop&w=400&q=78 400w, ${base}?auto=format&fit=crop&w=800&q=80 800w, ${base}?auto=format&fit=crop&w=1200&q=82 1200w` };
	}
	const key = normalizeAssetKey(src);
	const direct = LOCAL_RESPONSIVE_REGISTRY[key];
	if (direct) return withBasePrefix(direct);
	const directVariantMatch = key.match(/^(images\/(?:course|teacher|event|story)-[a-z0-9-]+)_(?:400|480|640)\.webp$/i);
	if (directVariantMatch) {
		const baseMeta = LOCAL_RESPONSIVE_REGISTRY[`${directVariantMatch[1]}.webp`];
		if (baseMeta) return withBasePrefix(baseMeta);
	}
	const baseTeacherMatch = key.match(/^(teacher_(?:ali|mehdi|negar|sara))_(?:240|400)\.webp$/);
	if (baseTeacherMatch && LOCAL_RESPONSIVE_REGISTRY[`${baseTeacherMatch[1]}.webp`]) return withBasePrefix(LOCAL_RESPONSIVE_REGISTRY[`${baseTeacherMatch[1]}.webp`]);
	const baseStoryMatch = key.match(/^(story_(?:instruments|practice))_(?:400|600)\.webp$/);
	if (baseStoryMatch && LOCAL_RESPONSIVE_REGISTRY[`${baseStoryMatch[1]}.webp`]) return withBasePrefix(LOCAL_RESPONSIVE_REGISTRY[`${baseStoryMatch[1]}.webp`]);
	return {};
};
var getImagePlaceholder = (src) => {
	if (!src) return void 0;
	if (PLACEHOLDER_MAP[src]) return PLACEHOLDER_MAP[src];
	const key = normalizeAssetKey(src);
	if (PLACEHOLDER_MAP[key]) return PLACEHOLDER_MAP[key];
	const meta = getResponsiveImageMeta(src);
	if (meta.placeholderKey && PLACEHOLDER_MAP[meta.placeholderKey]) return PLACEHOLDER_MAP[meta.placeholderKey];
};
//#endregion
//#region src/utils/imageFallback.ts
/**
* Local-First High-Availability Fallback Registry
*
* Uses guaranteed local WebP assets bundled in `public/images/` (relative `./` paths
* matching Vite `base: './'`) plus an inline SVG data-URI as the ultimate safety net,
* so no <img> ever fails against blocked external hosts or renders with an empty src.
*/
var DEFAULT_LOCAL_FALLBACKS = {
	course: "./images/course-piano.webp",
	santoor: "./images/course-santoor.webp",
	tar: "./images/course-tar.webp",
	violin: "./images/course-violin.webp",
	guitar: "./images/course-guitar.webp",
	vocal: "./images/course-vocal.webp",
	orff: "./images/course-orff.webp",
	percussion: "./images/course-percussion.webp",
	oud: "./images/course-oud.webp",
	teacherMale: "./images/teacher-siavash.webp",
	teacherFemale: "./images/teacher-arghavan.webp",
	event: "./images/event-piano-strings.webp",
	story: "./images/story-archive-hall.webp"
};
var INLINE_SVG_FALLBACK = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E1816"/>
          <stop offset="100%" stop-color="#3B1720"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)"/>
      <circle cx="400" cy="230" r="64" fill="none" stroke="#C29B53" stroke-opacity="0.45" stroke-width="2"/>
      <text x="400" y="242" text-anchor="middle" fill="#F5F0EA" font-family="sans-serif" font-size="34" font-weight="700">چنگ</text>
      <text x="400" y="340" text-anchor="middle" fill="#E5C787" font-family="sans-serif" font-size="18">آموزشگاه موسیقی چنگ</text>
    </svg>`);
function getLocalFallbackForContext(alt = "", src = "") {
	const text = `${alt} ${src}`.toLowerCase();
	if (text.includes("سنتور") || text.includes("santoor") || text.includes("کمانچه")) return DEFAULT_LOCAL_FALLBACKS.santoor;
	if (text.includes("تار") || text.includes("سه") || text.includes("tar")) return DEFAULT_LOCAL_FALLBACKS.tar;
	if (text.includes("ویولن") || text.includes("violin") || text.includes("cello")) return DEFAULT_LOCAL_FALLBACKS.violin;
	if (text.includes("گیتار") || text.includes("guitar")) return DEFAULT_LOCAL_FALLBACKS.guitar;
	if (text.includes("آواز") || text.includes("vocal") || text.includes("سولفژ")) return DEFAULT_LOCAL_FALLBACKS.vocal;
	if (text.includes("ارف") || text.includes("اُرف") || text.includes("orff") || text.includes("کودک")) return DEFAULT_LOCAL_FALLBACKS.orff;
	if (text.includes("تنبک") || text.includes("دف") || text.includes("percussion")) return DEFAULT_LOCAL_FALLBACKS.percussion;
	if (text.includes("عود") || text.includes("بربط") || text.includes("oud")) return DEFAULT_LOCAL_FALLBACKS.oud;
	if (text.includes("ارغوان") || text.includes("مهسا") || text.includes("نیلوفر") || text.includes("نگار") || text.includes("سارا") || text.includes("arghavan") || text.includes("mahsa") || text.includes("niloufar")) return DEFAULT_LOCAL_FALLBACKS.teacherFemale;
	if (text.includes("استاد") || text.includes("teacher") || text.includes("سهراب") || text.includes("سیاوش") || text.includes("رامین") || text.includes("کیانوش") || text.includes("فرزاد")) return DEFAULT_LOCAL_FALLBACKS.teacherMale;
	if (text.includes("کنسرت") || text.includes("رویداد") || text.includes("event") || text.includes("رسیتال")) return DEFAULT_LOCAL_FALLBACKS.event;
	if (text.includes("تاریخ") || text.includes("آرشیو") || text.includes("story")) return DEFAULT_LOCAL_FALLBACKS.story;
	return DEFAULT_LOCAL_FALLBACKS.course;
}
var handleImageError = (e) => {
	const img = e.currentTarget;
	img.removeAttribute("srcset");
	img.removeAttribute("sizes");
	if ((img.dataset.fallbackAttempt || "0") === "0") {
		img.dataset.fallbackAttempt = "1";
		const localFallback = getLocalFallbackForContext(img.alt || "", img.getAttribute("src") || "");
		const normalizedFallback = normalizePublicAssetUrl(localFallback) || localFallback;
		const currentSrc = img.getAttribute("src") || "";
		const cleanFallbackTail = localFallback.replace(/^\.\//, "");
		img.src = currentSrc && currentSrc.replace(/^\.\//, "").endsWith(cleanFallbackTail) ? INLINE_SVG_FALLBACK : normalizedFallback;
		return;
	}
	img.onerror = null;
	img.src = INLINE_SVG_FALLBACK;
};
//#endregion
//#region src/components/ResponsiveImage.tsx
/**
* ResponsiveImage Component with Viewport Lazy Loading, Responsive SrcSet & LQIP Blur-up
*
* - Automatically attaches responsive WebP srcset with normalized `./` local paths
* - Guarantees a valid non-empty src (never renders `<img src="">`)
* - Honors `priority` properly: eager + high fetchPriority when above-the-fold/modal, lazy + low otherwise
* - Clears stale srcset on error before swapping to local fallback URL so browsers never retry broken candidates
* - Handles cached images safely and eliminates layout shift (CLS: 0) via aspect-ratio & intrinsic dimensions
*/
var ResponsiveImage = ({ src, alt, srcSet, sizes, width, height, aspectRatio, priority = false, className = "", containerClassName = "", fallbackSrc, rootMargin = "360px 0px", placeholder, onError, onLoad, style, loading, decoding, fetchPriority, ...props }) => {
	const [isVisible, setIsVisible] = (0, import_react.useState)(priority);
	const [isLoaded, setIsLoaded] = (0, import_react.useState)(false);
	const containerRef = (0, import_react.useRef)(null);
	const imgRef = (0, import_react.useRef)(null);
	const safeInputSrc = src && src.trim() ? src.trim() : fallbackSrc && fallbackSrc.trim() ? fallbackSrc.trim() : getLocalFallbackForContext(alt, "");
	const meta = getResponsiveImageMeta(safeInputSrc);
	const lqip = placeholder || getImagePlaceholder(safeInputSrc);
	const computedSrcSet = srcSet ?? meta.srcSet;
	const computedSizes = sizes || "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px";
	const resolvedSrc = normalizePublicAssetUrl(!srcSet && meta.fallbackSrc ? meta.fallbackSrc : safeInputSrc) || normalizePublicAssetUrl(fallbackSrc || "") || getLocalFallbackForContext(alt, safeInputSrc);
	const computedLoading = loading ?? (priority ? "eager" : "lazy");
	const computedDecoding = decoding ?? "async";
	const computedFetchPriority = fetchPriority ?? (priority ? "high" : "low");
	(0, import_react.useEffect)(() => {
		const img = imgRef.current;
		if (img && img.complete && img.naturalWidth > 0) setIsLoaded(true);
		else setIsLoaded(false);
	}, [resolvedSrc, computedSrcSet]);
	(0, import_react.useEffect)(() => {
		if (priority && !isVisible) setIsVisible(true);
	}, [priority, isVisible]);
	(0, import_react.useEffect)(() => {
		if (priority || isVisible) return;
		const target = containerRef.current || imgRef.current;
		if (!target) return;
		if (!("IntersectionObserver" in window)) {
			setIsVisible(true);
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					setIsVisible(true);
					observer.disconnect();
				}
			});
		}, {
			rootMargin,
			threshold: .01
		});
		observer.observe(target);
		return () => {
			observer.disconnect();
		};
	}, [
		priority,
		isVisible,
		rootMargin
	]);
	(0, import_react.useEffect)(() => {
		if (!isVisible) return;
		const img = imgRef.current;
		if (img && img.complete && img.naturalWidth > 0) setIsLoaded(true);
	}, [isVisible]);
	const handleError = (e) => {
		const img = e.currentTarget;
		img.removeAttribute("srcset");
		img.removeAttribute("sizes");
		if (fallbackSrc && img.dataset.fallbackAttempt !== "custom") {
			img.dataset.fallbackAttempt = "custom";
			const normalizedFallback = normalizePublicAssetUrl(fallbackSrc) || "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20500%22%20width%3D%22800%22%20height%3D%22500%22%3E%0A%20%20%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%20%20%3ClinearGradient%20id%3D%22bg%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%231E1816%22%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%233B1720%22%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%20%20%3Crect%20width%3D%22800%22%20height%3D%22500%22%20fill%3D%22url(%23bg)%22%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%22400%22%20cy%3D%22230%22%20r%3D%2264%22%20fill%3D%22none%22%20stroke%3D%22%23C29B53%22%20stroke-opacity%3D%220.45%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22242%22%20text-anchor%3D%22middle%22%20fill%3D%22%23F5F0EA%22%20font-family%3D%22sans-serif%22%20font-size%3D%2234%22%20font-weight%3D%22700%22%3E%DA%86%D9%86%DA%AF%3C%2Ftext%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22400%22%20y%3D%22340%22%20text-anchor%3D%22middle%22%20fill%3D%22%23E5C787%22%20font-family%3D%22sans-serif%22%20font-size%3D%2218%22%3E%D8%A2%D9%85%D9%88%D8%B2%D8%B4%DA%AF%D8%A7%D9%87%20%D9%85%D9%88%D8%B3%DB%8C%D9%82%DB%8C%20%DA%86%D9%86%DA%AF%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fsvg%3E";
			img.src = img.getAttribute("src") === normalizedFallback ? INLINE_SVG_FALLBACK : normalizedFallback;
		} else handleImageError(e);
		onError?.(e);
	};
	const handleImageLoad = (e) => {
		setIsLoaded(true);
		onLoad?.(e);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: containerRef,
		className: `relative overflow-hidden bg-[#2A1016]/10 dark:bg-white/5 ${containerClassName}`,
		style: aspectRatio ? { aspectRatio } : void 0,
		children: [
			lqip && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `absolute inset-0 bg-cover bg-center filter blur-md transition-opacity duration-700 scale-105 pointer-events-none ${isLoaded ? "opacity-0" : "opacity-100"}`,
				style: { backgroundImage: `url("${lqip}")` },
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `absolute inset-0 bg-gradient-to-tr from-[#3B1720]/15 to-[#B92B3A]/5 dark:from-white/5 dark:to-white/10 animate-pulse transition-opacity duration-500 pointer-events-none ${isLoaded ? "opacity-0" : "opacity-100"}`,
				"aria-hidden": "true"
			}),
			isVisible && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				ref: imgRef,
				src: resolvedSrc,
				srcSet: computedSrcSet,
				sizes: computedSrcSet ? computedSizes : void 0,
				alt,
				width: width ?? meta.intrinsicWidth,
				height: height ?? meta.intrinsicHeight,
				loading: computedLoading,
				decoding: computedDecoding,
				fetchPriority: computedFetchPriority,
				onError: handleError,
				onLoad: handleImageLoad,
				className: `relative z-10 w-full h-full object-cover transition-opacity duration-500 ease-out ${isLoaded ? "opacity-100" : "opacity-0"} ${className}`,
				style: {
					aspectRatio: aspectRatio || void 0,
					...style
				},
				...props
			})
		]
	});
};
//#endregion
//#region src/hooks/useRevealOnScroll.ts
/**
* Observes editorial reveal elements (`.reveal-on-scroll`, `.teacher-card`,
* `.editorial-plate`, `.editorial-rule`) inside a section and applies
* `.is-visible` when they enter the viewport. Also watches for dynamically
* inserted nodes (e.g., after branch/tab filtering) so items never stall invisible.
*/
function useRevealOnScroll({ selector = ".reveal-on-scroll, .teacher-card, .editorial-plate, .editorial-rule", threshold = .06, rootMargin = "0px 0px -36px 0px", onIntersect } = {}) {
	const containerRef = (0, import_react.useRef)(null);
	const onIntersectRef = (0, import_react.useRef)(onIntersect);
	(0, import_react.useEffect)(() => {
		onIntersectRef.current = onIntersect;
	}, [onIntersect]);
	(0, import_react.useEffect)(() => {
		const container = containerRef.current;
		if (!container) return;
		const collectTargets = (root) => {
			const found = Array.from(root.querySelectorAll(selector));
			if (root === container && container.matches(selector)) return [container, ...found];
			return found;
		};
		const revealAll = (items) => {
			items.forEach((el) => el.classList.add("is-visible"));
		};
		if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
			revealAll(collectTargets(container));
			return;
		}
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			revealAll(collectTargets(container));
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					onIntersectRef.current?.(entry);
					observer.unobserve(entry.target);
				}
			});
		}, {
			threshold,
			rootMargin
		});
		const observeElement = (el) => {
			if (!el.classList.contains("is-visible")) observer.observe(el);
		};
		collectTargets(container).forEach(observeElement);
		let mutationObserver = null;
		if ("MutationObserver" in window) {
			mutationObserver = new MutationObserver((mutations) => {
				mutations.forEach((mutation) => {
					mutation.addedNodes.forEach((node) => {
						if (!(node instanceof HTMLElement)) return;
						if (node.matches(selector)) observeElement(node);
						node.querySelectorAll(selector).forEach(observeElement);
					});
				});
			});
			mutationObserver.observe(container, {
				childList: true,
				subtree: true
			});
		}
		return () => {
			observer.disconnect();
			mutationObserver?.disconnect();
		};
	}, [
		selector,
		threshold,
		rootMargin
	]);
	return containerRef;
}
//#endregion
//#region src/components/InstrumentMatcher.tsx
var QUESTIONS = [
	{
		id: 1,
		title: "هنرجو در چه رده سنی قرار دارد؟",
		subtitle: "سازها بر اساس ارگونومی دست، وزن و مبانی شنیداری برای سنین مختلف بهینه‌سازی می‌شوند.",
		options: [
			{
				label: "کودک خردسال (۳.۵ تا ۸ سال)",
				description: "کشف ریتم با بازی و بلز پیش از ورود به سازهای جدی",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { className: "w-5 h-5 text-[#C29B53]" }),
				tag: "کودک",
				points: {
					orff: 10,
					piano: 3,
					percussion: 3
				}
			},
			{
				label: "نوجوان و جوان (۹ تا ۱۸ سال)",
				description: "انعطاف بالای انگشتان و آمادگی کامل برای نت‌خوانی تخصصی",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-5 h-5 text-[#BF1C2C]" }),
				tag: "نوجوان",
				points: {
					piano: 6,
					guitar: 6,
					violin: 6,
					tar: 5,
					santur: 5
				}
			},
			{
				label: "بزرگسال (۱۹ سال به بالا)",
				description: "علاقه‌مندی به آرامش روحی، بداهه‌نوازی یا تسلط بر تکنیک ساز",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 text-[#BF1C2C]" }),
				tag: "بزرگسال",
				points: {
					tar: 6,
					setar: 7,
					santur: 6,
					piano: 5,
					guitar: 5,
					vocal: 6,
					daf: 5
				}
			}
		]
	},
	{
		id: 2,
		title: "چه سبک و فضایی از موسیقی به روحیه شما نزدیک‌تر است؟",
		subtitle: "نوا و فرکانس کدام خانواده ساز حس عمیق‌تری به شما منتقل می‌کند؟",
		options: [
			{
				label: "کلاسیک غربی، باشکوه و چندصدایی (پلی‌فونیک)",
				description: "علاقه‌مند به هارمونی، آکوردها، موسیقی ارکسترال و فیلم",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-5 h-5 text-[#C29B53]" }),
				tag: "کلاسیک",
				points: {
					piano: 8,
					violin: 7,
					guitar: 4
				}
			},
			{
				label: "موسیقی اصیل ایرانی، عرفانی و دستگاهی",
				description: "نوای سیم و پرده‌های سنتی، گوشه‌های شور، همایون و ماهور",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: "w-5 h-5 text-[#BF1C2C]" }),
				tag: "سنتی",
				points: {
					tar: 8,
					setar: 8,
					santur: 7,
					tonbak: 4
				}
			},
			{
				label: "ریتمیک، ضربی و پرانرژی",
				description: "تپش ریتم، ادوار ایقاعی، رهاسازی انرژی دست و هیجان ریتم",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "w-5 h-5 text-[#BF1C2C]" }),
				tag: "کوبه‌ای",
				points: {
					daf: 8,
					tonbak: 8,
					percussion: 7
				}
			},
			{
				label: "آواز، تحریر و بیان احساس با حنجره",
				description: "استفاده از ساز طبیعی بدن همراه با سلفژ و تصنیف‌خوانی",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "w-5 h-5 text-[#C29B53]" }),
				tag: "آواز",
				points: {
					vocal: 9,
					piano: 2,
					setar: 3
				}
			}
		]
	},
	{
		id: 3,
		title: "در طول روز چه میزان فرصت برای تمرین خانگی دارید؟",
		subtitle: "برخی سازها نیازمند اکول تمرین طولانی‌تر و برخی سازها سریع‌تر به ملودی می‌رسند.",
		options: [{
			label: "روزانه ۲۰ تا ۳۰ دقیقه (زمان متمرکز و متعادل)",
			description: "یادگیری پیوسته بدون فشار کاری زیاد",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 text-[#C29B53]" }),
			tag: "متعادل",
			points: {
				setar: 5,
				santur: 5,
				daf: 6,
				guitar: 5,
				orff: 6
			}
		}, {
			label: "روزانه ۴۵ تا ۶۰ دقیقه به بالا (تمرین آکادمیک جدی)",
			description: "آمادگی برای تمرین اتودهای تکنیکی و ورود به ارکستر",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-5 h-5 text-[#BF1C2C]" }),
			tag: "جدی",
			points: {
				piano: 7,
				violin: 8,
				tar: 6
			}
		}]
	}
];
var INSTRUMENT_PROFILES = {
	piano: {
		instrumentTitle: "پیانو آکوستیک و کلاسیک",
		courseTitle: "پیانو کلاسیک و مدرن",
		category: "کلاویه‌ای و آکادمیک",
		matchScore: 97,
		summary: "مادر سازها؛ بهترین انتخاب برای درک عمیق سلفژ، هارمونی و چندصدایی با اکول بین‌المللی ABRSM.",
		advantages: [
			"دید باز تصویری روی شستی‌ها",
			"تقویت همزمان دو نیمکره مغز",
			"پایه‌ای بی‌نظیر برای فهم کل موسیقی"
		],
		recommendedAge: "از ۵ سال به بالا",
		weeklyPractice: "۴۰ دقیقه روزانه"
	},
	tar: {
		instrumentTitle: "تار ایرانی",
		courseTitle: "تار و سه‌تار ایرانی",
		category: "سازهای اصیل ایرانی",
		matchScore: 96,
		summary: "ساز شاهوار موسیقی دستگاهی ایران با کاسه پوستی و مضراب‌شناسی دقیق ردیف‌های میرزا عبدالله و شهنازی.",
		advantages: [
			"صدای پرصلابت و پرده‌بندی دقیق",
			"تسلط بر ربع‌پرده‌های شور و همایون",
			"عضویت سریع در ارکستر سنتی چنگ"
		],
		recommendedAge: "از ۹ سال به بالا",
		weeklyPractice: "۳۰ تا ۴۵ دقیقه روزانه"
	},
	setar: {
		instrumentTitle: "سه‌تار",
		courseTitle: "تار و سه‌تار ایرانی",
		category: "موسیقی دستگاهی و خلوت دل",
		matchScore: 95,
		summary: "سازی با نجوای درونی و آرامش‌بخش؛ حمل آسان و یادگیری صمیمانه با ناخن سبابه.",
		advantages: [
			"صدای ملایم مناسب تمرین در آپارتمان",
			"ارتباط عاطفی و بداهه‌پردازی سریع",
			"روایت اصیل دستگاه‌های هفت‌گانه"
		],
		recommendedAge: "از ۱۰ سال به بالا",
		weeklyPractice: "۳۰ دقیقه روزانه"
	},
	violin: {
		instrumentTitle: "ویولن کلاسیک و ایرانی",
		courseTitle: "ویولن کلاسیک و ایرانی",
		category: "زهی آرشه‌ای",
		matchScore: 94,
		summary: "ظریف‌ترین ساز آرشه‌ای برای تربیت گوش مطلق، بدون فرت؛ پرورش شنوایی دقیق و حس اجرای ارکسترال.",
		advantages: [
			"تربیت گوش صوتی فوق‌العاده قوی",
			"ساز اول ارکسترهای بزرگ جهانی",
			"تکنیک غنی آرشه‌کشی و ویبراتو"
		],
		recommendedAge: "از ۶ سال به بالا",
		weeklyPractice: "۴۵ دقیقه روزانه"
	},
	santur: {
		instrumentTitle: "سنتور",
		courseTitle: "سنتور",
		category: "سازهای مضرابی زهی",
		matchScore: 95,
		summary: "صدای بلورین ۷۲ سیم با مضراب‌های نمددار؛ سرعت انتقال بالا و لذت همنوازی چهارمضراب‌ها.",
		advantages: [
			"تولید صدای شفاف و لذت‌بخش از جلسات نخست",
			"هماهنگی فوق‌العاده سرعت دو دست",
			"جذابیت بالا در تکنوازی"
		],
		recommendedAge: "از ۸ سال به بالا",
		weeklyPractice: "۳۰ دقیقه روزانه"
	},
	daf: {
		instrumentTitle: "دف و سازهای کوبه‌ای",
		courseTitle: "دف و دایره",
		category: "ریتمیک و عرفانی",
		matchScore: 93,
		summary: "شورانگیزترین ساز کوبه‌ای ایرانی با حلقه‌های زنگ‌دار؛ رهاسازی انرژی، تقویت ریتم و همنوازی.",
		advantages: [
			"یادگیری ریتم بدون نیاز به تئوری پیچیده اولیه",
			"تخلیه هیجان و هماهنگی عضلانی",
			"نقش کلیدی در تمام گروه‌های موسیقی"
		],
		recommendedAge: "از ۷ سال به بالا",
		weeklyPractice: "۲۰ تا ۳۰ دقیقه روزانه"
	},
	orff: {
		instrumentTitle: "موسیقی تخصصی کودک (متد اُرف)",
		courseTitle: "موسیقی کودک (متد اُرف)",
		category: "دپارتمان کودک و نوجوان",
		matchScore: 99,
		summary: "جامع‌ترین متد بین‌المللی آموزش کودکان با بلز، فلوت ریکوردر، بازی و قصه جهت کشف استعداد نهایی.",
		advantages: [
			"محیطی شاد و بدون استرس",
			"کشف دقیق ساز تخصصی آینده توسط استاد",
			"تقویت مهارت‌های کلامی و اجتماعی"
		],
		recommendedAge: "۳.۵ تا ۸ سال",
		weeklyPractice: "۱۵ تا ۲۰ دقیقه بازی‌محور"
	},
	vocal: {
		instrumentTitle: "آواز اصیل ایرانی و صداسازی",
		courseTitle: "آواز ایرانی و صداسازی",
		category: "آواز و صدا",
		matchScore: 94,
		summary: "پرورش اصولی تنفس دیافراگمی، تحریرهای سنتی و بیان صحیح شعر با متد بدون آسیب به حنجره.",
		advantages: [
			"استفاده از طبیعی‌ترین ساز وجودی",
			"اعتمادبه‌نفس بالا در اجراهای زنده",
			"تسلط بر ردیف آوازی و تصنیف‌خوانی"
		],
		recommendedAge: "از ۱۲ سال به بالا",
		weeklyPractice: "۳۰ دقیقه صداسازی و تمرین تنفس"
	}
};
var InstrumentMatcher = ({ onSelectCourse }) => {
	const [currentStep, setCurrentStep] = (0, import_react.useState)(0);
	const [scores, setScores] = (0, import_react.useState)({});
	const [result, setResult] = (0, import_react.useState)(null);
	const handleSelectOption = (points) => {
		const updatedScores = { ...scores };
		Object.entries(points).forEach(([instKey, pts]) => {
			updatedScores[instKey] = (updatedScores[instKey] || 0) + pts;
		});
		setScores(updatedScores);
		if (currentStep < QUESTIONS.length - 1) setCurrentStep((prev) => prev + 1);
		else {
			let topInstrumentKey = "piano";
			let highestScore = -1;
			Object.entries(updatedScores).forEach(([instKey, score]) => {
				if (score > highestScore && INSTRUMENT_PROFILES[instKey]) {
					highestScore = score;
					topInstrumentKey = instKey;
				}
			});
			setResult(INSTRUMENT_PROFILES[topInstrumentKey] || INSTRUMENT_PROFILES.piano);
		}
	};
	const handleReset = () => {
		setCurrentStep(0);
		setScores({});
		setResult(null);
	};
	const handleBookConsultation = () => {
		if (!result) return;
		onSelectCourse(result.courseTitle);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-14 pt-10 border-t border-[#ECEBE8] dark:border-white/10 select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bg-white dark:bg-[#141110] rounded-2xl border border-[#ECEBE8] dark:border-white/10 p-6 sm:p-8 lg:p-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#ECEBE8] dark:border-white/10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start sm:items-center gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-11 h-11 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-5 h-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-right",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1",
								children: "راهنمای انتخاب ساز · ۳ پرسش کوتاه"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl sm:text-2xl font-black text-[#141414] dark:text-[#f5f0ea]",
								children: "آزمون استعدادیابی و انتخاب ساز"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[13px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] mt-0.5",
								children: "بر اساس ارگونومی دست، علاقه شنیداری و سبک زندگی، ساز متناسب خود را بشناسید."
							})
						]
					})]
				}), (currentStep > 0 || result) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleReset,
					className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-bold text-[#141414] dark:text-[#f5f0ea] bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5 text-[#BF1C2C]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "شروع مجدد آزمون" })]
				})]
			}), !result ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between text-[12px] text-[#525250] dark:text-[#B8B0A6] mb-2 font-mono tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"گام ۰",
						currentStep + 1,
						" از ۰",
						QUESTIONS.length
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [Math.round(currentStep / QUESTIONS.length * 100), "٪ تکمیل شده"] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full h-1.5 bg-[#FCFCFB] dark:bg-[#0B0909] rounded-full overflow-hidden mb-6 border border-[#ECEBE8] dark:border-white/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-[#BF1C2C] rounded-full transition-all duration-300",
						style: { width: `${(currentStep + 1) / QUESTIONS.length * 100}%` }
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-right mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-lg sm:text-xl font-extrabold text-[#141414] dark:text-[#f5f0ea] mb-1",
						children: QUESTIONS[currentStep].title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[13px] text-[#525250] dark:text-[#B8B0A6]",
						children: QUESTIONS[currentStep].subtitle
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4",
					children: QUESTIONS[currentStep].options.map((option, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleSelectOption(option.points),
						className: "p-5 rounded-2xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] transition-colors text-right group flex flex-col justify-between cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-10 h-10 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 flex items-center justify-center mb-4",
								children: option.icon
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-extrabold text-[15px] text-[#141414] dark:text-[#f5f0ea] mb-1.5 leading-snug",
								children: option.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[12px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed",
								children: option.description
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 pt-3 border-t border-[#ECEBE8] dark:border-white/10 flex items-center justify-between text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "انتخاب این گزینه" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" })]
						})]
					}, idx))
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-right",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-[#FCFCFB] dark:bg-[#0B0909] rounded-2xl border border-[#ECEBE8] dark:border-white/10 p-6 sm:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#ECEBE8] dark:border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1.5",
								children: ["نتیجه ارزیابی · دپارتمان ", result.category]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
								className: "text-2xl sm:text-3xl font-black text-[#141414] dark:text-[#f5f0ea]",
								children: [
									"ساز پیشنهادی شما:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#BF1C2C] dark:text-[#E04858]",
										children: result.instrumentTitle
									})
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-4 text-[13px] text-[#525250] dark:text-[#B8B0A6]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["سن پیشنهادی: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#141414] dark:text-white",
										children: result.recommendedAge
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["تمرین روزانه: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#141414] dark:text-white",
										children: result.weeklyPractice
									})] })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[15px] text-[#141414] dark:text-[#f5f0ea] leading-relaxed mb-6",
							children: result.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[13px] font-bold text-[#141414] dark:text-white block mb-3",
								children: "ویژگی‌های شاخص این ساز:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
								children: result.advantages.map((adv, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3.5 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 text-[13px] text-[#141414] dark:text-[#f5f0ea] font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#BF1C2C] font-bold ml-1.5",
										children: "·"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: adv })]
								}, idx))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-[#ECEBE8] dark:border-white/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleBookConsultation,
								className: "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white font-bold text-[13.5px] sm:text-[14px] text-center leading-snug transition-colors cursor-pointer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "w-4 h-4 shrink-0" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"رزرو نوبت تعیین سطح برای «",
										result.instrumentTitle,
										"»"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 shrink-0" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: handleReset,
								className: "w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "آزمودن ساز دیگر" })]
							})]
						})
					]
				})
			})]
		})
	});
};
//#endregion
//#region src/components/BranchSwitcher.tsx
var BranchSwitcher = ({ activeBranch, onBranchChange, khorramshahrCount, abadanCount, countUnitLabel = "مورد", khorramshahrDescription, abadanDescription, sectionLabel = "دپارتمان‌ها" }) => {
	const config = useSiteConfig();
	const switchId = (0, import_react.useId)();
	const currentBranchInfo = activeBranch === "khorramshahr" ? config.branches.khorramshahr : config.branches.abadan;
	const activeDescription = activeBranch === "khorramshahr" ? khorramshahrDescription : abadanDescription;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-8 p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#141110] border-2 border-[#ECEBE8] dark:border-white/15 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.06)] transition-colors",
		role: "region",
		"aria-label": "انتخاب شعبه آموزشگاه",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:flex sm:items-center",
				role: "tablist",
				"aria-label": "فیلتر بر اساس شعبه",
				children: ["khorramshahr", "abadan"].map((branchId) => {
					const isActive = activeBranch === branchId;
					const label = branchId === "khorramshahr" ? config.branches.khorramshahr.name || "شعبه خرمشهر" : config.branches.abadan.name || "شعبه آبادان";
					const count = branchId === "khorramshahr" ? khorramshahrCount : abadanCount;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": isActive,
						onClick: () => onBranchChange(branchId),
						className: `relative flex items-center justify-between sm:justify-start gap-2.5 px-5 py-3.5 rounded-xl text-[14px] sm:text-[15px] font-black transition-colors cursor-pointer overflow-hidden ${isActive ? "text-white" : "bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]"}`,
						children: [
							isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								layoutId: `branch-pill-${switchId}`,
								transition: {
									type: "spring",
									stiffness: 400,
									damping: 32
								},
								className: "absolute inset-0 bg-[#BF1C2C] rounded-xl shadow-[0_8px_20px_-6px_rgba(191,28,44,0.5)]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative z-10 flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: `w-4 h-4 shrink-0 transition-colors ${isActive ? "text-[#E5C787]" : "text-[#BF1C2C]"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative z-10 flex items-center gap-1.5",
								children: [typeof count === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `px-2 py-0.5 rounded-md text-[11px] font-bold tabular-nums transition-colors ${isActive ? "bg-black/25 text-white" : "bg-[#ECEBE8]/60 dark:bg-white/10 text-[#525250] dark:text-[#B8B0A6]"}`,
									children: [
										count.toLocaleString("fa-IR"),
										" ",
										countUnitLabel
									]
								}), isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-[#E5C787] shrink-0" })]
							})
						]
					}, branchId);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-right min-w-0 lg:max-w-xl border-t lg:border-t-0 pt-3 lg:pt-0 border-[#ECEBE8] dark:border-white/10 overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 6
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -6
						},
						transition: {
							duration: .24,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-[12px] font-extrabold text-[#141414] dark:text-white flex flex-wrap items-center gap-1.5 mb-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-[#BF1C2C] inline-block shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"در حال نمایش ",
									sectionLabel,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#BF1C2C] dark:text-[#E04858]",
										children: currentBranchInfo?.name || (activeBranch === "khorramshahr" ? "شعبه خرمشهر" : "شعبه آبادان")
									})
								] }),
								currentBranchInfo?.address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[#525250] dark:text-[#B8B0A6] font-normal",
									children: ["— ", currentBranchInfo.address]
								})
							]
						}), activeDescription && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[12.5px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed",
							children: activeDescription
						})]
					}, activeBranch)
				})
			})]
		})
	});
};
//#endregion
//#region src/components/Courses.tsx
var CourseCard = ({ course, activeBranch, isExpanded, onToggleExpand, onConsultationClick, onPayTuition, priority = false }) => {
	const config = useSiteConfig();
	const milestonesList = course.syllabus && course.syllabus.length > 0 ? course.syllabus : course.milestones || [];
	const khName = config.branches.khorramshahr.name || "شعبه خرمشهر";
	const abName = config.branches.abadan.name || "شعبه آبادان";
	const branchLabel = course.branch === "abadan" ? abName : course.branch === "khorramshahr" ? khName : activeBranch === "abadan" ? abName : khName;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "course-card-modern min-w-[82vw] sm:min-w-[320px] md:min-w-0 snap-center shrink-0 active:scale-[0.988] bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]/75 dark:hover:border-[#E04858]/75 rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_8px_24px_-14px_rgba(20,20,20,0.08)] group",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-[16/10] overflow-hidden bg-[#141414]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveImage, {
						src: course.image || "./images/course-piano.webp",
						fallbackSrc: "./images/course-piano.webp",
						alt: course.title,
						priority,
						width: 480,
						height: 300,
						aspectRatio: "16/10",
						sizes: "(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 380px",
						containerClassName: "w-full h-full",
						className: "course-media-img w-full h-full object-cover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "course-media-sheen",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "course-branch-pill absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/78 border border-white/15 group-hover:border-[#E5C787]/65 text-[11px] font-bold text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 text-[#E5C787]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: branchLabel })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "course-meta-row absolute bottom-3 right-4 left-4 flex items-center justify-between text-[12px] text-white/95 font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							course.category,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							" ",
							course.ageRange || course.ageGroup || "همه سنین"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#E5C787] font-bold",
							children: course.level || "مقدماتی تا عالی"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-6 text-right",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-[18px] sm:text-[20px] font-extrabold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors leading-[1.45] mb-2",
						children: course.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[13.5px] sm:text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-[1.82] sm:leading-relaxed mb-4",
						children: course.shortDesc || course.description
					}),
					(course.branchSchedule || course.instructorName) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 p-3 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 space-y-1.5 text-[12px]",
						children: [course.instructorName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#141414] dark:text-[#f5f0ea] font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["مدرس شعبه: ", course.instructorName] })]
						}), course.branchSchedule && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-[#525250] dark:text-[#B8B0A6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "w-3.5 h-3.5 text-[#C29B53] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["روزهای تشکیل: ", course.branchSchedule] })]
						})]
					}),
					course.bullets && course.bullets.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1.5 mb-4 text-[12.5px] text-[#525250] dark:text-[#B8B0A6]",
						children: course.bullets.slice(0, 2).map((b, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#BF1C2C] dark:text-[#E04858] font-bold mt-0.5",
								children: "•"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: b })]
						}, i))
					}),
					milestonesList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-[#ECEBE8] dark:border-white/10 pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onToggleExpand,
							className: "w-full flex items-center justify-between text-[12px] font-bold text-[#141414] dark:text-[#f5f0ea] hover:text-[#BF1C2C] dark:hover:text-[#E04858] py-1 cursor-pointer transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"سرفصل‌های آموزشی دوره (",
								milestonesList.length.toLocaleString("fa-IR"),
								" مرحله)"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-[#BF1C2C] dark:text-[#E04858] underline underline-offset-4",
								children: isExpanded ? "بستن مراحل" : "مشاهده سرفصل‌ها"
							})]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 space-y-2.5 bg-[#FCFCFB] dark:bg-[#0B0909] p-3.5 rounded-xl border border-[#ECEBE8] dark:border-white/10",
							children: milestonesList.map((m, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2 text-[12px] text-[#141414] dark:text-[#f5f0ea]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold block",
									children: m.title
								}), m.desc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-[#525250] dark:text-[#B8B0A6] block mt-0.5",
									children: m.desc
								})] })]
							}, m.id || idx))
						})]
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-5 bg-[#FCFCFB] dark:bg-[#0B0909]/60 border-t border-[#ECEBE8] dark:border-white/10 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-right min-w-[120px]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[11px] text-[#525250] dark:text-[#B8B0A6] block",
						children: [
							"شهریه هر ترم (",
							(course.sessionCount || 10).toLocaleString("fa-IR"),
							" جلسه)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[16px] font-black text-[#141414] dark:text-[#f5f0ea] tabular-nums",
						children: [
							(course.tuitionFee || 245e4).toLocaleString("fa-IR"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-normal text-[#525250] dark:text-[#B8B0A6]",
								children: "تومان"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 flex-wrap sm:flex-nowrap justify-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onConsultationClick(`${course.title} (${branchLabel})`),
						className: "px-3 py-2 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[12px] font-bold text-[#141414] dark:text-[#f5f0ea] transition-colors cursor-pointer whitespace-nowrap shrink-0",
						children: "مشاوره حضوری"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onPayTuition(course),
						className: "group/cta inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] active:scale-98 text-white text-[12px] font-bold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ثبت‌نام آنلاین" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover/cta:-translate-x-1" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "course-accent-bar",
				"aria-hidden": "true"
			})
		]
	});
};
var Courses = ({ courses, onSelectCourse, onPayTuition }) => {
	const config = useSiteConfig();
	const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
	const { activeBranch, setActiveBranch, khorramshahrCourses, abadanCourses } = useBranchData();
	const sectionRef = useRevealOnScroll();
	const [selectedFilter, setSelectedFilter] = (0, import_react.useState)("all");
	const [expandedCourseId, setExpandedCourseId] = (0, import_react.useState)(null);
	const [activeCourseSlide, setActiveCourseSlide] = (0, import_react.useState)(0);
	const courseCarouselRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setSelectedFilter("all");
		setExpandedCourseId(null);
		setActiveCourseSlide(0);
	}, [activeBranch]);
	(0, import_react.useEffect)(() => {
		setActiveCourseSlide(0);
	}, [selectedFilter]);
	const allCourses = courses && courses.length > 0 ? courses : config.courses;
	const cms = config.coursesCMS;
	const khorramshahrCount = courses && courses.length > 0 ? filterCoursesByBranch(courses, "khorramshahr").length : khorramshahrCourses.length;
	const abadanCount = courses && courses.length > 0 ? filterCoursesByBranch(courses, "abadan").length : abadanCourses.length;
	const branchFilteredCourses = filterCoursesByBranch(allCourses, activeBranch);
	const filterTabs = [
		{
			id: "all",
			label: "همه دوره‌های این شعبه"
		},
		{
			id: "keyboard",
			label: "پیانو و کیبورد"
		},
		{
			id: "string",
			label: "تار، سه‌تار، سنتور و عود"
		},
		{
			id: "guitar",
			label: "گیتار"
		},
		{
			id: "violin",
			label: "ویولن و زهی"
		},
		{
			id: "vocal",
			label: "آواز و سولفژ"
		},
		{
			id: "child",
			label: "موسیقی کودک (ارف)"
		},
		{
			id: "percussion",
			label: "کوبه‌ای (تنبک و دف)"
		}
	];
	const filteredCourses = selectedFilter === "all" ? branchFilteredCourses : branchFilteredCourses.filter((c) => c.instrumentType === selectedFilter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		ref: sectionRef,
		id: "courses",
		className: "py-14 lg:py-20 bg-[#FCFCFB] dark:bg-[#0B0909] transition-colors overflow-x-clip",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6 text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 mb-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858]",
								children: ["۰۱ · ", cms.eyebrow]
							}), isAdminLoggedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openCmsTab("courses"),
								className: "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#141414] text-[#E5C787] text-[11px] font-bold hover:bg-[#BF1C2C] hover:text-white transition-colors cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ویرایش دوره‌های شعب در پیشخوان" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-[22px] sm:text-[30px] lg:text-[36px] font-black text-[#141414] dark:text-[#f5f0ea] leading-[1.42] sm:leading-[1.3] lg:leading-[1.24] [text-wrap:balance]",
							children: [
								cms.titleLine1,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#BF1C2C] dark:text-[#E04858]",
									children: cms.titleAccent
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] mt-2.5 sm:mt-2 max-w-2xl leading-[1.85] sm:leading-[1.72]",
							children: cms.description
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#contact",
						className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] transition-colors self-start md:self-auto whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مشاوره تعیین سطح رایگان" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BranchSwitcher, {
					activeBranch,
					onBranchChange: (branch) => {
						setActiveBranch(branch);
						setSelectedFilter("all");
					},
					khorramshahrCount,
					abadanCount,
					countUnitLabel: "دوره",
					khorramshahrDescription: cms.khorramshahrBio,
					abadanDescription: cms.abadanBio,
					sectionLabel: "سازها و دوره‌های"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2 overflow-x-auto pb-3 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none select-none",
					children: filterTabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedFilter(tab.id),
						className: `px-4 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${selectedFilter === tab.id ? "bg-[#141414] dark:bg-white text-white dark:text-[#141414]" : "bg-white dark:bg-[#141110] text-[#525250] dark:text-[#B8B0A6] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] hover:text-[#141414] dark:hover:text-white"}`,
						children: tab.label
					}, tab.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:hidden flex items-center justify-between text-[11px] font-medium text-[#525250] dark:text-[#B8B0A6] mb-3 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "برای مشاهده سایر دوره‌ها به طرفین بکشید" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[#BF1C2C] dark:text-[#E04858] font-bold tabular-nums",
						children: [
							filteredCourses.length.toLocaleString("fa-IR"),
							" دوره در ",
							activeBranch === "khorramshahr" ? "خرمشهر" : "آبادان"
						]
					})]
				}),
				filteredCourses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-10 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[15px] font-bold text-[#141414] dark:text-white mb-2",
						children: [
							"در این دسته‌بندی برای ",
							activeBranch === "khorramshahr" ? "شعبه خرمشهر" : "شعبه آبادان",
							" دوره‌ای ثبت نشده است."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedFilter("all"),
						className: "px-4 py-2 rounded-xl bg-[#BF1C2C] text-white text-[13px] font-bold cursor-pointer",
						children: "نمایش همه دوره‌های این شعبه"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: courseCarouselRef,
					onScroll: (e) => {
						const el = e.currentTarget;
						const firstCard = el.firstElementChild;
						if (!firstCard || filteredCourses.length <= 1) return;
						const step = Math.max(1, firstCard.offsetWidth + 16);
						const idx = Math.round(Math.abs(el.scrollLeft) / step);
						setActiveCourseSlide(Math.min(filteredCourses.length - 1, Math.max(0, idx)));
					},
					className: "flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pt-2 pb-4 md:pt-0 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none",
					children: filteredCourses.map((course, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, {
						course,
						activeBranch,
						isExpanded: expandedCourseId === course.id,
						priority: idx < 6,
						onToggleExpand: () => setExpandedCourseId(expandedCourseId === course.id ? null : course.id),
						onConsultationClick: onSelectCourse,
						onPayTuition
					}, course.id))
				}), filteredCourses.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:hidden flex items-center justify-center gap-1.5 mt-1 mb-2",
					"aria-label": "موقعیت در لیست دوره‌ها",
					children: filteredCourses.map((c, i) => {
						const isCurrent = i === activeCourseSlide;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": `رفتن به دوره ${i + 1}`,
							onClick: () => {
								const card = courseCarouselRef.current?.children[i];
								if (card) {
									card.scrollIntoView({
										behavior: "smooth",
										inline: "center",
										block: "nearest"
									});
									setActiveCourseSlide(i);
								}
							},
							className: `h-1.5 rounded-full transition-all duration-300 cursor-pointer ${isCurrent ? "w-6 bg-[#BF1C2C] dark:bg-[#E04858]" : "w-1.5 bg-[#ECEBE8] dark:bg-white/25"}`
						}, `course-dot-${c.id}`);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstrumentMatcher, { onSelectCourse })
			]
		})
	});
};
//#endregion
//#region src/components/Footer.tsx
var Footer = ({ onOpenAdmin, onOpenDrive }) => {
	const config = useSiteConfig();
	const { isAdminLoggedIn, openCmsTab } = useSiteConfigActions();
	const { activeBranch, setActiveBranch, currentBranchInfo } = useBranchData();
	const { phone, phoneDisplay, workingHours, branches, socialLinks, footerCMS } = config;
	const [openSection, setOpenSection] = (0, import_react.useState)("contact");
	const toggleSection = (key) => {
		setOpenSection((prev) => prev === key ? null : key);
	};
	const handleAdminClick = () => {
		if (typeof window !== "undefined") {
			const wpAdminUrl = window.CHANG_WP_ADMIN_URL;
			if (typeof wpAdminUrl === "string" && wpAdminUrl.trim()) {
				window.location.href = wpAdminUrl;
				return;
			}
		}
		if (onOpenAdmin) onOpenAdmin();
		else openCmsTab("overview");
	};
	const navigateWithBranch = (branch, hash) => {
		setActiveBranch(branch);
		window.location.hash = hash;
	};
	const orderedBranches = activeBranch === "abadan" ? [{
		id: "abadan",
		data: branches.abadan
	}, {
		id: "khorramshahr",
		data: branches.khorramshahr
	}] : [{
		id: "khorramshahr",
		data: branches.khorramshahr
	}, {
		id: "abadan",
		data: branches.abadan
	}];
	const showWordPressAdminLink = isWordPressConnected() || isAdminLoggedIn;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] pt-12 sm:pt-14 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-24 border-t border-[#ECEBE8] dark:border-white/10 transition-colors select-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-10 pb-8 border-b border-[#ECEBE8] dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-[12px] font-bold text-[#BF1C2C] dark:text-[#E04858] mb-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: footerCMS.slogan }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-[#141414] dark:text-[#f5f0ea]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["شعبه فعال: ", currentBranchInfo.name] })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[14px] text-[#525250] dark:text-[#B8B0A6] leading-relaxed",
							children: footerCMS.aboutText
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 rounded-2xl bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/10 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[13px] font-black text-[#141414] dark:text-white",
							children: footerCMS.licenseBadgeTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11.5px] text-[#525250] dark:text-[#B8B0A6] mt-0.5",
							children: footerCMS.licenseBadgeSubtitle
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 sm:gap-8 pb-8 sm:pb-12 border-b border-[#ECEBE8] dark:border-white/10 text-right divide-y divide-[#ECEBE8] dark:divide-white/10 sm:divide-y-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 sm:py-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => toggleSection("access"),
									"aria-expanded": openSection === "access",
									className: "sm:hidden w-full flex items-center justify-between py-2 text-[14px] font-extrabold text-[#141414] dark:text-white cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "دسترسی و بخش‌ها" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-4 h-4 text-[#BF1C2C] transition-transform duration-200 ${openSection === "access" ? "rotate-180" : ""}` })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "hidden sm:block text-[13px] font-extrabold text-[#141414] dark:text-white mb-3",
									children: "دسترسی و بخش‌ها"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: `${openSection === "access" ? "block" : "hidden"} sm:block text-[14px] font-medium leading-[2.3] text-[#525250] dark:text-[#B8B0A6] pt-1 sm:pt-0`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#courses",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: [
												"سازها و دوره‌ها (",
												currentBranchInfo.city,
												")"
											]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#teachers",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: [
												"اساتید (",
												currentBranchInfo.city,
												")"
											]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "#gateway",
											className: "inline-flex items-center gap-1.5 font-bold text-[#BF1C2C] dark:text-[#E04858] hover:underline underline-offset-4 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "پرداخت آنلاین شهریه" })]
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#story",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: "پیشینه و رسالت آموزشگاه"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#stats",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: "شاخص‌ها و آمار رسمی"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#events",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: "کنسرت‌ها و صحنه اجرا"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#contact",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: "مشاوره و تعیین سطح"
										}) })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 sm:py-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => toggleSection("branches"),
									"aria-expanded": openSection === "branches",
									className: "sm:hidden w-full flex items-center justify-between py-2 text-[14px] font-extrabold text-[#141414] dark:text-white cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "آموزش به تفکیک شعبه" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-4 h-4 text-[#BF1C2C] transition-transform duration-200 ${openSection === "branches" ? "rotate-180" : ""}` })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "hidden sm:block text-[13px] font-extrabold text-[#141414] dark:text-white mb-3",
									children: "آموزش به تفکیک شعبه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: `${openSection === "branches" ? "block" : "hidden"} sm:block text-[14px] font-medium leading-[2.3] text-[#525250] dark:text-[#B8B0A6] pt-1 sm:pt-0`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigateWithBranch("abadan", "#courses"),
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer",
											children: "دوره‌های شعبه آبادان"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigateWithBranch("khorramshahr", "#courses"),
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer",
											children: "دوره‌های شعبه خرمشهر"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigateWithBranch("abadan", "#teachers"),
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer",
											children: "اساتید شعبه آبادان"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigateWithBranch("khorramshahr", "#teachers"),
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors cursor-pointer",
											children: "اساتید شعبه خرمشهر"
										}) })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 sm:py-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => toggleSection("about"),
									"aria-expanded": openSection === "about",
									className: "sm:hidden w-full flex items-center justify-between py-2 text-[14px] font-extrabold text-[#141414] dark:text-white cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "درباره آموزشگاه چنگ" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-4 h-4 text-[#BF1C2C] transition-transform duration-200 ${openSection === "about" ? "rotate-180" : ""}` })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "hidden sm:block text-[13px] font-extrabold text-[#141414] dark:text-white mb-3",
									children: "درباره آموزشگاه چنگ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: `${openSection === "about" ? "block" : "hidden"} sm:block text-[14px] font-medium leading-[2.3] text-[#525250] dark:text-[#B8B0A6] pt-1 sm:pt-0`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#story",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: "تأسیس ۱۳۸۵ تا امروز"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#stats",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: "آمار و دستاوردها"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#story",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: "رسالت و رویکرد آکادمیک"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "#events",
											className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] transition-colors",
											children: "گالری رسیتال‌های فصلی"
										}) })
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "py-3 sm:py-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => toggleSection("contact"),
									"aria-expanded": openSection === "contact",
									className: "sm:hidden w-full flex items-center justify-between py-2 text-[14px] font-extrabold text-[#141414] dark:text-white cursor-pointer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ارتباط و آدرس شعب" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `w-4 h-4 text-[#BF1C2C] transition-transform duration-200 ${openSection === "contact" ? "rotate-180" : ""}` })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "hidden sm:block text-[13px] font-extrabold text-[#141414] dark:text-white mb-3",
									children: "ارتباط و آدرس شعب"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `${openSection === "contact" ? "block" : "hidden"} sm:block text-[14px] font-medium leading-[2.0] text-[#525250] dark:text-[#B8B0A6] pt-2 sm:pt-0`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mb-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: `tel:${phone}`,
												dir: "ltr",
												className: "hover:text-[#BF1C2C] dark:hover:text-[#E04858] font-black text-[16px] text-[#141414] dark:text-white transition-colors inline-block font-mono tabular-nums",
												children: phoneDisplay
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-1.5 text-[13px]",
											children: orderedBranches.map(({ id, data }) => {
												const isCurrent = id === activeBranch;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: isCurrent ? "text-[#141414] dark:text-[#f5f0ea] font-semibold pr-2 border-r-2 border-[#BF1C2C]" : "",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
															className: isCurrent ? "text-[#BF1C2C] dark:text-[#E04858]" : "text-[#141414] dark:text-white",
															children: [data.name, ":"]
														}),
														" ",
														data.address
													]
												}, id);
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[12px] text-[#525250] dark:text-[#B8B0A6] mt-2.5",
											children: workingHours
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3.5 pt-3 border-t border-[#ECEBE8] dark:border-white/10 space-y-1.5",
											children: [orderedBranches.map(({ id, data }) => {
												const igUrl = id === "abadan" ? socialLinks.instagramAbadan : socialLinks.instagramKhorramshahr;
												if (!igUrl) return null;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: igUrl,
													target: "_blank",
													rel: "noopener noreferrer",
													className: `flex items-center justify-between text-[12px] hover:text-[#BF1C2C] dark:hover:text-[#E04858] font-bold group ${id === activeBranch ? "text-[#BF1C2C] dark:text-[#E04858]" : "text-[#141414] dark:text-[#f5f0ea]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["اینستاگرام ", data.city] })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3.5 h-3.5" })]
												}, `ig-${id}`);
											}), socialLinks.eitaa && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: socialLinks.eitaa,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "flex items-center justify-between text-[12px] text-[#141414] dark:text-[#f5f0ea] hover:text-[#BF1C2C] dark:hover:text-[#E04858] font-bold group",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-3.5 h-3.5 text-[#C29B53]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"کانال ایتا (",
														socialLinks.eitaaId || "ایتا",
														")"
													] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3.5 h-3.5" })]
											})]
										})
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#525250] dark:text-[#B8B0A6]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-7 w-12 flex items-center justify-center shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangLogo, {
								className: "w-full h-full",
								variant: "currentColor"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: footerCMS.copyrightText })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 flex-wrap justify-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: config.siteName }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: footerCMS.locationSummary || `${branches.khorramshahr.city} و ${branches.abadan.city}، ${branches.khorramshahr.province}` }),
							onOpenDrive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenDrive,
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-white/10 border border-[#E5E3DD] dark:border-white/15 text-[#141414] dark:text-[#F5F0EA] hover:border-[#BF1C2C] hover:text-[#BF1C2C] dark:hover:text-[#E5C787] text-[11.5px] font-bold transition-colors cursor-pointer",
								title: "مدیریت فایل‌ها و پشتیبان‌ها در Google Drive",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بایگانی Google Drive" })]
							})] }),
							showWordPressAdminLink && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "·"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleAdminClick,
								className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141414] dark:bg-white/10 text-[#E5C787] hover:bg-[#BF1C2C] hover:text-white text-[11.5px] font-bold transition-colors cursor-pointer",
								title: "ورود به پیشخوان وردپرسی مدیریت کل سایت",
								children: isAdminLoggedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "پیشخوان مدیریت سایت (فعال)" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "پیشخوان مدیریت وردپرسی" })] })
							})] })
						]
					})]
				})
			]
		})
	});
};
//#endregion
//#region src/components/BackToTop.tsx
var BackToTop = () => {
	const [isVisible, setIsVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const handleScroll = () => {
			const scrolled = window.pageYOffset || document.documentElement.scrollTop;
			setIsVisible(scrolled > 400);
		};
		window.addEventListener("scroll", handleScroll, { passive: true });
		window.addEventListener("resize", handleScroll, { passive: true });
		handleScroll();
		return () => {
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleScroll);
		};
	}, []);
	const scrollToTop = () => {
		const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		window.scrollTo({
			top: 0,
			behavior: isReduced ? "auto" : "smooth"
		});
		const heading = document.querySelector("h1") || document.querySelector("header");
		if (heading && typeof heading.focus === "function") {
			heading.setAttribute("tabindex", "-1");
			heading.focus({ preventScroll: true });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `fixed bottom-[calc(5.1rem+env(safe-area-inset-bottom))] right-4 md:bottom-6 md:left-6 md:right-auto z-30 transition-all duration-300 pointer-events-none group ${isVisible ? "opacity-100 translate-y-0 pointer-events-auto scale-100" : "opacity-0 translate-y-4 scale-90"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: scrollToTop,
			"aria-label": "بازگشت به بالای صفحه",
			title: "بازگشت به ابتدای صفحه",
			className: "w-11 h-11 rounded-full bg-[#FCF8F8] dark:bg-[#1A1D24] hover:bg-[#F3C7CA]/40 dark:hover:bg-[#B92B3A]/30 active:scale-95 text-[#202124] dark:text-white hover:text-[#B92B3A] dark:hover:text-[#FFB3BA] hover:border-[#B92B3A] dark:hover:border-[#B92B3A] border border-[#E8DFE0] dark:border-white/15 shadow-md flex items-center justify-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B92B3A]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-5 h-5 transition-transform duration-150 group-hover:-translate-y-0.5" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: "absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#3B1720] text-[#FCF8F8] text-[11px] font-medium rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none border border-white/20",
			children: "بالای صفحه"
		})]
	});
};
//#endregion
//#region src/components/QuickActionBar.tsx
var QuickActionBar = ({ activeView = "home", onNavigate, onOpenConsultation }) => {
	const config = useSiteConfig();
	const { activeBranch, currentBranchInfo } = useBranchData();
	const [showMessengerModal, setShowMessengerModal] = (0, import_react.useState)(false);
	const [isDesktopExpanded, setIsDesktopExpanded] = (0, import_react.useState)(false);
	const phoneNumber = config.phone;
	const branchText = currentBranchInfo.name;
	const whatsappUrl = config.socialLinks.whatsapp ? `${config.socialLinks.whatsapp}?text=${encodeURIComponent(`درود، درخواست مشاوره، دریافت لوکیشن و رزرو تعیین سطح در آموزشگاه موسیقی چنگ (${branchText}) را دارم.`)}` : `https://wa.me/98${config.phone.replace(/^0/, "")}`;
	const eitaaUrl = config.socialLinks.eitaa;
	const igKhorramshahrUrl = config.socialLinks.instagramKhorramshahr;
	const igAbadanUrl = config.socialLinks.instagramAbadan;
	const isAbadan = activeBranch === "abadan";
	(0, import_react.useEffect)(() => {
		if (!showMessengerModal) return;
		const releaseScroll = acquireBodyScrollLock();
		const handleKeyDown = (e) => {
			if (e.key === "Escape") setShowMessengerModal(false);
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			releaseScroll();
		};
	}, [showMessengerModal]);
	const handleBookingClick = () => {
		setShowMessengerModal(false);
		if (onOpenConsultation) onOpenConsultation();
		else window.location.hash = "#contact";
	};
	const handleNavClick = (view) => {
		setShowMessengerModal(false);
		if (onNavigate) onNavigate(view);
		else window.location.hash = view === "home" ? "#home" : `#${view}`;
	};
	const mobileNavItems = [
		{
			id: "home",
			label: "خانه",
			icon: House
		},
		{
			id: "courses",
			label: "دوره‌ها",
			icon: Music
		},
		{
			id: "teachers",
			label: "اساتید",
			icon: GraduationCap
		}
	];
	const isContactActive = activeView === "contact" || showMessengerModal;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			"aria-label": "ناوبری سریع موبایل",
			className: "md:hidden fixed bottom-0 left-0 right-0 z-40 select-none bg-[#FCFCFB]/92 dark:bg-[#0B0909]/92 backdrop-blur-lg border-t border-[#ECEBE8] dark:border-white/10 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_-14px_rgba(20,20,20,0.16)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-4 h-[62px] px-1.5 max-w-lg mx-auto",
				children: [mobileNavItems.map((item) => {
					const Icon = item.icon;
					const isActive = activeView === item.id && !showMessengerModal;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => handleNavClick(item.id),
						"aria-current": isActive ? "page" : void 0,
						className: `relative flex flex-col items-center justify-center gap-1 rounded-xl transition-transform active:scale-95 cursor-pointer ${isActive ? "text-[#BF1C2C] dark:text-[#E04858]" : "text-[#525250] dark:text-[#B8B0A6]"}`,
						children: [
							isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								layoutId: "mobile-bottom-nav-pill",
								transition: {
									type: "spring",
									stiffness: 420,
									damping: 34
								},
								className: "absolute top-1.5 inset-x-3 h-[2px] rounded-full bg-[#BF1C2C] dark:bg-[#E04858]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "w-5 h-5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11.5px] font-bold leading-none",
								children: item.label
							})
						]
					}, item.id);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowMessengerModal(true),
					"aria-expanded": showMessengerModal,
					"aria-label": "تماس، شبکه‌های اجتماعی و رزرو تعیین سطح",
					className: "flex items-center justify-center px-1 cursor-pointer active:scale-95 transition-transform",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `w-full h-11 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors shadow-[0_6px_16px_-6px_rgba(191,28,44,0.55)] ${isContactActive ? "bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414]" : "bg-[#BF1C2C] text-white"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-extrabold leading-none",
							children: "رزرو و تماس"
						})]
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hidden md:flex fixed bottom-5 right-5 z-40 flex-col items-end gap-2 pointer-events-none select-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isDesktopExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: 10,
					scale: .96
				},
				animate: {
					opacity: 1,
					y: 0,
					scale: 1
				},
				exit: {
					opacity: 0,
					y: 8,
					scale: .96
				},
				transition: {
					duration: .2,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				className: "pointer-events-auto bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 rounded-2xl p-2 shadow-xl flex flex-col gap-1.5 min-w-[196px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setIsDesktopExpanded(false);
							handleBookingClick();
						},
						"aria-label": "رزرو برای تعیین سطح حضوری",
						className: "w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[12.5px] font-bold transition-colors cursor-pointer whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تعیین سطح حضوری" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: `tel:${phoneNumber}`,
						onClick: () => setIsDesktopExpanded(false),
						"aria-label": `تماس با دفتر آموزشگاه: ${config.phoneDisplay}`,
						className: "w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] border border-[#ECEBE8] dark:border-white/10 text-[12px] font-bold transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تماس مستقیم" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "ltr",
							className: "font-mono text-[11px] tabular-nums text-[#525250] dark:text-[#B8B0A6]",
							children: config.phoneDisplay
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setIsDesktopExpanded(false);
							setShowMessengerModal(true);
						},
						"aria-label": "پیج‌های اینستاگرام شعب، واتساپ و ایتا",
						className: "w-full flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] hover:border-[#BF1C2C] border border-[#ECEBE8] dark:border-white/10 text-[12px] font-bold transition-colors cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "w-3.5 h-3.5 text-[#BF1C2C] dark:text-[#E04858]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "اینستاگرام، واتساپ و ایتا" })]
					})
				]
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setIsDesktopExpanded((prev) => !prev),
				"aria-expanded": isDesktopExpanded,
				"aria-label": isDesktopExpanded ? "بستن دسترسی سریع" : "باز کردن دسترسی سریع و تعیین سطح",
				title: "دسترسی سریع: تماس، شبکه‌ها و تعیین سطح",
				className: `pointer-events-auto h-11 rounded-full shadow-lg border flex items-center justify-center gap-2 px-3.5 transition-all duration-200 cursor-pointer active:scale-95 ${isDesktopExpanded ? "bg-[#141414] dark:bg-[#f5f0ea] text-white dark:text-[#141414] border-transparent" : "bg-[#BF1C2C] hover:bg-[#9E1523] text-white border-[#BF1C2C]/20"}`,
				children: isDesktopExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[12px] font-bold whitespace-nowrap",
					children: "بستن"
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[12px] font-bold whitespace-nowrap",
					children: "تماس و رزرو"
				})] })
			})]
		}),
		typeof document !== "undefined" && (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: showMessengerModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			transition: { duration: .2 },
			dir: "rtl",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "messenger-modal-title",
			className: "fixed inset-0 z-[65] flex items-end sm:items-center justify-center sm:p-4 bg-black/70 select-none",
			onClick: () => setShowMessengerModal(false),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: 48
				},
				animate: {
					opacity: 1,
					y: 0
				},
				exit: {
					opacity: 0,
					y: 40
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
				className: "w-full max-w-md bg-[#FCFCFB] dark:bg-[#141110] rounded-t-3xl sm:rounded-2xl px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 mobile-bottom-sheet-shadow sm:shadow-2xl border-t sm:border border-[#ECEBE8] dark:border-white/15 text-right max-h-[90dvh] overflow-y-auto overscroll-contain",
				onClick: (e) => e.stopPropagation(),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sm:hidden flex justify-center mb-3",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-10 h-1 rounded-full bg-[#ECEBE8] dark:bg-white/20" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between pb-3.5 border-b border-[#ECEBE8] dark:border-white/10 mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-9 h-9 rounded-xl bg-[#BF1C2C]/10 text-[#BF1C2C] dark:text-[#E04858] flex items-center justify-center shrink-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								id: "messenger-modal-title",
								className: "font-display text-[16px] font-extrabold text-[#141414] dark:text-white",
								children: "ارتباط سریع و رزرو تعیین سطح"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[12px] text-[#525250] dark:text-[#B8B0A6]",
								children: ["شعبه فعال: ", currentBranchInfo.name]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowMessengerModal(false),
							"aria-label": "بستن پنجره",
							className: "w-9 h-9 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/15 text-[#141414] dark:text-white hover:border-[#BF1C2C] flex items-center justify-center transition-colors cursor-pointer active:scale-95",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-4 h-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5 mb-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleBookingClick,
							className: "min-h-[48px] px-3 py-2.5 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رزرو تعیین سطح" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${phoneNumber}`,
							onClick: () => setShowMessengerModal(false),
							className: "min-h-[48px] px-3 py-2.5 rounded-xl bg-[#141414] dark:bg-white text-white dark:text-[#141414] text-[13px] font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تماس تلفنی" })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2.5",
						children: [
							(isAbadan ? [{
								id: "abadan",
								url: igAbadanUrl,
								branch: config.branches.abadan
							}, {
								id: "khorramshahr",
								url: igKhorramshahrUrl,
								branch: config.branches.khorramshahr
							}] : [{
								id: "khorramshahr",
								url: igKhorramshahrUrl,
								branch: config.branches.khorramshahr
							}, {
								id: "abadan",
								url: igAbadanUrl,
								branch: config.branches.abadan
							}]).map(({ id, url, branch }) => {
								if (!url) return null;
								const isCurrent = id === activeBranch;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: url,
									target: "_blank",
									rel: "noopener noreferrer",
									className: `flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border text-[#141414] dark:text-white transition-all active:scale-[0.98] ${isCurrent ? "border-[#BF1C2C] ring-1 ring-[#BF1C2C]/25" : "border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C]"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-9 h-9 rounded-lg bg-[#BF1C2C]/10 text-[#BF1C2C] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-right",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5 text-[13px] font-bold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["اینستاگرام ", branch.name] }), isCurrent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-[#BF1C2C]/10 text-[#BF1C2C]",
													children: "شعبه فعال"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "block text-[11.5px] font-mono text-[#525250] dark:text-[#B8B0A6]",
												children: ["@", branch.instagramId]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-4 h-4 text-[#525250] shrink-0" })]
								}, id);
							}),
							whatsappUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: whatsappUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] text-[#141414] dark:text-white transition-all active:scale-[0.98]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-lg bg-[#BF1C2C]/10 text-[#BF1C2C] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[13px] font-bold",
											children: "ارتباط مستقیم در واتساپ"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[11.5px] font-mono text-[#525250] dark:text-[#B8B0A6] tabular-nums text-right",
											dir: "ltr",
											children: config.phoneDisplay
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-4 h-4 text-[#525250] shrink-0" })]
							}),
							eitaaUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: eitaaUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#0B0909] border border-[#ECEBE8] dark:border-white/10 hover:border-[#BF1C2C] text-[#141414] dark:text-white transition-all active:scale-[0.98]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-9 h-9 rounded-lg bg-[#C29B53]/15 text-[#C29B53] flex items-center justify-center shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "w-4 h-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[13px] font-bold",
											children: "کانال رسمی در پیام‌رسان ایتا"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[11.5px] font-mono text-[#525250] dark:text-[#B8B0A6]",
											children: config.socialLinks.eitaaId || "@Changabadan"
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "w-4 h-4 text-[#525250] shrink-0" })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 pt-3.5 border-t border-[#ECEBE8] dark:border-white/10 text-[12px] text-[#525250] dark:text-[#B8B0A6] space-y-1.5 leading-snug",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#BF1C2C] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								config.branches.khorramshahr.name,
								": ",
								config.branches.khorramshahr.address
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 text-[#BF1C2C] shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								config.branches.abadan.name,
								": ",
								config.branches.abadan.address
							] })]
						})]
					})
				]
			})
		}) }), document.body)
	] });
};
//#endregion
//#region src/components/MusicalScrollProgress.tsx
/**
* 1) Delicate top-edge 5-line musical staff scroll progress bar (GPU scaleX via useSpring).
* 2) Desktop-only compact bottom-left «پارتیتور تالارها» score pill showing hall index (۰۰–۰۷)
*    with a quick-jump popover. Zero layout shift, zero per-frame React re-renders.
*/
var MusicalScrollProgress = ({ activeView, onNavigate, hallEntries }) => {
	const { scrollYProgress } = useScroll();
	const smoothProgress = useSpring(scrollYProgress, {
		stiffness: 260,
		damping: 32,
		restDelta: .001
	});
	const [isScoreOpen, setIsScoreOpen] = (0, import_react.useState)(false);
	const scoreRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!isScoreOpen) return;
		const handleOutside = (e) => {
			if (scoreRef.current && e.target instanceof Node && !scoreRef.current.contains(e.target)) setIsScoreOpen(false);
		};
		const handleEsc = (e) => {
			if (e.key === "Escape") setIsScoreOpen(false);
		};
		document.addEventListener("mousedown", handleOutside);
		document.addEventListener("touchstart", handleOutside);
		document.addEventListener("keydown", handleEsc);
		return () => {
			document.removeEventListener("mousedown", handleOutside);
			document.removeEventListener("touchstart", handleOutside);
			document.removeEventListener("keydown", handleEsc);
		};
	}, [isScoreOpen]);
	const activeEntry = hallEntries.find((h) => h.id === activeView) || hallEntries[0];
	const subHallTotalFa = (hallEntries.length - 1).toLocaleString("fa-IR");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed top-0 left-0 right-0 h-[11px] z-[55] pointer-events-none select-none overflow-hidden",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-0 top-0 bottom-0 flex flex-col justify-between py-[1.5px] opacity-35 dark:opacity-25",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px w-full bg-[#C29B53]/70" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px w-full bg-[#C29B53]/45" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px w-full bg-[#BF1C2C]/45" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px w-full bg-[#C29B53]/45" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px w-full bg-[#C29B53]/70" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 flex justify-evenly",
				children: [
					1,
					2,
					3,
					4,
					5,
					6
				].map((tick) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block w-px h-full bg-[#C29B53]/35 dark:bg-[#E5C787]/25" }, tick))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				style: {
					scaleX: smoothProgress,
					transformOrigin: "right center"
				},
				className: "absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-l from-[#BF1C2C] via-[#C29B53] to-[#E5C787] shadow-[0_0_8px_rgba(194,155,83,0.45)]"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				style: {
					scaleX: smoothProgress,
					transformOrigin: "right center"
				},
				className: "absolute inset-x-0 top-[5px] h-[1px] bg-gradient-to-l from-[#C29B53]/85 via-[#BF1C2C]/65 to-transparent"
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: scoreRef,
		className: "hidden lg:flex fixed bottom-6 left-[4.75rem] z-30 flex-col items-start gap-2 select-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isScoreOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.nav, {
			initial: {
				opacity: 0,
				y: 10,
				scale: .97
			},
			animate: {
				opacity: 1,
				y: 0,
				scale: 1
			},
			exit: {
				opacity: 0,
				y: 8,
				scale: .97
			},
			transition: {
				duration: .2,
				ease: [
					.19,
					1,
					.22,
					1
				]
			},
			"aria-label": "فهرست پارتیتور تالارها",
			className: "w-56 bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 shadow-[0_18px_40px_-18px_rgba(20,20,20,0.28)] dark:shadow-[0_22px_44px_-18px_rgba(0,0,0,0.72)] p-2 text-right",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-2.5 pt-1 pb-2 mb-1 border-b border-[#ECEBE8] dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-[#9A7A3A] dark:text-[#E5C787]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "پارتیتور تالارهای چنگ" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tabular-nums opacity-80",
					children: "۰۱–۰۷"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-0.5",
				children: hallEntries.map((hall) => {
					const isCurrent = hall.id === activeView;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onMouseEnter: () => preloadHall(hall.id),
						onFocus: () => preloadHall(hall.id),
						onClick: () => {
							setIsScoreOpen(false);
							onNavigate(hall.id);
						},
						className: `w-full flex items-center justify-between gap-2 px-2.5 py-2 text-[12px] font-bold transition-colors cursor-pointer ${isCurrent ? "bg-[#BF1C2C]/8 dark:bg-[#E04858]/15 text-[#BF1C2C] dark:text-[#E04858]" : "text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white hover:bg-[#FCFCFB] dark:hover:bg-white/5"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 truncate",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${isCurrent ? "bg-[#BF1C2C] dark:bg-[#E04858]" : "bg-[#C29B53]/50"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: hall.label
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-mono tabular-nums text-[#9A7A3A] dark:text-[#E5C787] shrink-0",
							children: hall.num
						})]
					}, hall.id);
				})
			})]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setIsScoreOpen((prev) => !prev),
			"aria-expanded": isScoreOpen,
			"aria-label": "پارتیتور و موقعیت تالار فعلی",
			className: "group relative h-11 px-3.5 bg-white/95 dark:bg-[#141110]/95 hover:border-[#C29B53] border border-[#ECEBE8] dark:border-white/15 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.18)] flex items-center gap-3 transition-colors cursor-pointer overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					"aria-hidden": "true",
					className: "absolute inset-x-0 top-1.5 bottom-1.5 flex flex-col justify-between opacity-20 pointer-events-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px bg-[#C29B53]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px bg-[#C29B53]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px bg-[#C29B53]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px bg-[#C29B53]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "block h-px bg-[#C29B53]" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					"aria-hidden": "true",
					style: {
						scaleX: smoothProgress,
						transformOrigin: "right center"
					},
					className: "absolute right-0 left-0 bottom-0 h-[2px] bg-gradient-to-l from-[#BF1C2C] to-[#C29B53] pointer-events-none"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "relative z-10 inline-flex items-center gap-1 font-mono text-[12px] font-black text-[#BF1C2C] dark:text-[#E5C787] tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						initial: false,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							initial: {
								opacity: 0,
								y: 6
							},
							animate: {
								opacity: 1,
								y: 0
							},
							exit: {
								opacity: 0,
								y: -6
							},
							transition: {
								duration: .18,
								ease: [
									.22,
									1,
									.36,
									1
								]
							},
							children: activeEntry.num
						}, activeEntry.num)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-[#9A7A3A]/70 dark:text-[#E5C787]/60 text-[10.5px]",
						children: ["/ ۰", subHallTotalFa]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "relative z-10 w-px h-4 bg-[#ECEBE8] dark:bg-white/15"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					initial: false,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						initial: {
							opacity: 0,
							y: 5
						},
						animate: {
							opacity: 1,
							y: 0
						},
						exit: {
							opacity: 0,
							y: -5
						},
						transition: {
							duration: .2,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "relative z-10 text-[11.5px] font-bold text-[#141414] dark:text-[#f5f0ea] whitespace-nowrap",
						children: activeEntry.label
					}, activeEntry.id)
				})
			]
		})]
	})] });
};
//#endregion
//#region src/components/StageCurtainTransition.tsx
var CURTAIN_EASE = [
	.22,
	1,
	.36,
	1
];
/**
* Fast, silky editorial «پرده صحنه» transition rendered only briefly
* when navigating between conservatory halls. Zero backdrop-blur,
* pure compositor transform/opacity, pointer-events-none.
*/
var StageCurtainTransition = ({ isActive, transitionKey, direction }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[52] pointer-events-none overflow-hidden",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					x: "0%",
					opacity: .88
				},
				animate: {
					x: "104%",
					opacity: 0
				},
				exit: { opacity: 0 },
				transition: {
					x: {
						duration: .56,
						ease: CURTAIN_EASE,
						delay: .04
					},
					opacity: {
						duration: .52,
						ease: "easeOut",
						delay: .1
					}
				},
				className: "absolute inset-y-0 right-0 w-1/2 bg-[#FCFCFB] dark:bg-[#0B0909] border-l border-[#C29B53]/55 dark:border-[#E5C787]/45 will-change-transform",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#C29B53]/12 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 bottom-0 left-[2px] w-px bg-[#BF1C2C]/35 dark:bg-[#E04858]/35" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					x: "0%",
					opacity: .88
				},
				animate: {
					x: "-104%",
					opacity: 0
				},
				exit: { opacity: 0 },
				transition: {
					x: {
						duration: .56,
						ease: CURTAIN_EASE,
						delay: .04
					},
					opacity: {
						duration: .52,
						ease: "easeOut",
						delay: .1
					}
				},
				className: "absolute inset-y-0 left-0 w-1/2 bg-[#FCFCFB] dark:bg-[#0B0909] border-r border-[#C29B53]/55 dark:border-[#E5C787]/45 will-change-transform",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#C29B53]/12 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 bottom-0 right-[2px] w-px bg-[#BF1C2C]/35 dark:bg-[#E04858]/35" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					scaleY: .15,
					opacity: .95
				},
				animate: {
					scaleY: 1,
					opacity: 0
				},
				exit: { opacity: 0 },
				transition: {
					scaleY: {
						duration: .34,
						ease: CURTAIN_EASE
					},
					opacity: {
						duration: .42,
						ease: "easeOut",
						delay: .12
					}
				},
				style: { transformOrigin: direction >= 0 ? "top center" : "bottom center" },
				className: "absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-gradient-to-b from-transparent via-[#C29B53] to-transparent"
			})
		]
	}, `curtain-${transitionKey}`) });
};
//#endregion
//#region src/App.tsx
var Story = (0, import_react.lazy)(loadStory);
var Stats = (0, import_react.lazy)(loadStats);
var Teachers = (0, import_react.lazy)(loadTeachers);
var Manifesto = (0, import_react.lazy)(loadManifesto);
var Events = (0, import_react.lazy)(loadEvents);
var ContactForm = (0, import_react.lazy)(loadContactForm);
var Lightbox = (0, import_react.lazy)(() => __vitePreload(() => import("./Lightbox-BsbmzY3z.js").then((m) => ({ default: m.Lightbox })), __vite__mapDeps([10,1,2,3]), import.meta.url));
var PaymentModal = (0, import_react.lazy)(() => __vitePreload(() => import("./PaymentModal-SL-jUhkC.js").then((m) => ({ default: m.PaymentModal })), __vite__mapDeps([11,1,2,3]), import.meta.url));
var AdminDashboardModal = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminDashboardModal--7Jrbb5i.js").then((m) => ({ default: m.AdminDashboardModal })), __vite__mapDeps([12,1,2,3,13]), import.meta.url));
var GoogleDriveModal = (0, import_react.lazy)(() => __vitePreload(() => import("./GoogleDrivePanel-nqadyALI.js").then((m) => ({ default: m.GoogleDriveModal })), __vite__mapDeps([13,1,2,3]), import.meta.url));
var PaymentGatewayHall = (0, import_react.lazy)(loadPaymentGatewayHall);
function SectionFallback() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "w-full py-28 flex flex-col items-center justify-center gap-3 bg-[#FCFCFB] dark:bg-[#0B0909]",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-8 h-8 rounded-full border-2 border-[#ECEBE8] dark:border-white/15 border-t-[#BF1C2C] animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6]",
			children: "در حال بارگذاری بخش..."
		})]
	});
}
var HALL_METADATA = {
	courses: {
		title: "سازها و دوره‌های آموزشی (شعبه خرمشهر و آبادان)",
		shortTitle: "سازها و دوره‌های آموزشی",
		subtitle: "دپارتمان‌های تخصصی سازهای ایرانی، جهانی، ارف کودکان و آواز به تفکیک شعبه خرمشهر و آبادان",
		kicker: "بخش ۰۱ از ۰۷ · دپارتمان‌های آموزشی",
		icon: Music
	},
	teachers: {
		title: "اساتید و کادر علمی (شعبه خرمشهر و آبادان)",
		shortTitle: "اساتید و کادر علمی",
		subtitle: "آشنایی با اساتید برجسته هر دو شعبه، روزهای حضور، سوابق کنسرواتواری و منشور آموزشی چنگ",
		kicker: "بخش ۰۲ از ۰۷ · کادر علمی و هنری",
		icon: GraduationCap
	},
	gateway: {
		title: "پرداخت آنلاین شهریه و رزرو تعیین سطح",
		shortTitle: "پرداخت آنلاین شهریه",
		subtitle: "پرداخت آنلاین و مستقیم شهریه ترم و بیعانه تعیین سطح به تفکیک شعبه آبادان و شعبه خرمشهر",
		kicker: "بخش ۰۳ از ۰۷ · پرداخت آنلاین رسمی",
		icon: CreditCard
	},
	story: {
		title: "پیشینه و رسالت فرهنگی چنگ",
		shortTitle: "پیشینه و رسالت چنگ",
		subtitle: "روایت اصالت و پداگوژی موسیقی در خرمشهر و آبادان از سال ۱۳۸۵ تا امروز",
		kicker: "بخش ۰۴ از ۰۷ · میراث و تاریخچه",
		icon: History
	},
	stats: {
		title: "شاخص‌ها و کارنامه رسمی آموزشگاه",
		shortTitle: "شاخص‌ها و آمار رسمی",
		subtitle: "گزارش آماری هنرجویان، فارغ‌التحصیلان و اجراهای صحنه‌ای در دو شعبه خرمشهر و آبادان",
		kicker: "بخش ۰۵ از ۰۷ · کارنامه عملکردی",
		icon: ChartColumn
	},
	events: {
		title: "کنسرت‌ها، رسیتال‌ها و صحنه اجرا",
		shortTitle: "کنسرت‌ها و صحنه اجرا",
		subtitle: "آرشیو تصویری اجراهای زنده هنرجویی، ارکسترها و تقویم رویدادهای آموزشگاه",
		kicker: "بخش ۰۶ از ۰۷ · استیج زنده",
		icon: Sparkles
	},
	contact: {
		title: "مشاوره، تعیین سطح حضوری و ثبت‌نام",
		shortTitle: "مشاوره و تعیین سطح",
		subtitle: "رزرو نوبت تعیین سطح در دو شعبه خرمشهر و آبادان و پرداخت آنلاین شهریه",
		kicker: "بخش ۰۷ از ۰۷ · پذیرش و ارتباط",
		icon: PhoneCall
	}
};
var SUB_HALL_ORDER = [
	"courses",
	"teachers",
	"gateway",
	"story",
	"stats",
	"events",
	"contact"
];
var GALLERY_EASE = [
	.22,
	1,
	.36,
	1
];
var GALLERY_EXIT_EASE = [
	.4,
	0,
	.2,
	1
];
function mapHashToView(hash) {
	const clean = hash.replace(/^#/, "").trim().toLowerCase();
	if (!clean || clean === "top" || clean === "home") return "home";
	if (clean === "courses" || clean === "instruments-preview") return "courses";
	if (clean === "teachers") return "teachers";
	if (clean === "gateway" || clean === "payment" || clean === "pay") return "gateway";
	if (clean === "story" || clean === "about") return "story";
	if (clean === "stats") return "stats";
	if (clean === "events") return "events";
	if (clean === "contact") return "contact";
	return null;
}
function MainApp() {
	const config = useSiteConfig();
	const { isCmsModalOpen, cmsActiveTab, openCmsTab, closeCmsModal } = useSiteConfigActions();
	const [activeView, setActiveView] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined" && window.location.hash) return mapHashToView(window.location.hash) || "home";
		return "home";
	});
	const [navDirection, setNavDirection] = (0, import_react.useState)(0);
	const [isNavigating, setIsNavigating] = (0, import_react.useState)(false);
	const [curtainKey, setCurtainKey] = (0, import_react.useState)(0);
	const activeViewRef = (0, import_react.useRef)(activeView);
	const navPulseTimeoutRef = (0, import_react.useRef)(null);
	const [selectedCourseForConsultation, setSelectedCourseForConsultation] = (0, import_react.useState)("");
	const [payingCourse, setPayingCourse] = (0, import_react.useState)(null);
	const [paymentFlowMode, setPaymentFlowMode] = (0, import_react.useState)("tuition");
	const [lightboxData, setLightboxData] = (0, import_react.useState)(null);
	const [isDriveModalOpen, setIsDriveModalOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		activeViewRef.current = activeView;
	}, [activeView]);
	(0, import_react.useEffect)(() => {
		const cancelPrefetch = prefetchPrimaryHallsOnIdle();
		return () => {
			cancelPrefetch();
			if (navPulseTimeoutRef.current !== null) window.clearTimeout(navPulseTimeoutRef.current);
		};
	}, []);
	const computeDirection = (0, import_react.useCallback)((from, to) => {
		if (from === to) return 0;
		if (to === "home") return -1;
		if (from === "home") return 1;
		const fromIdx = SUB_HALL_ORDER.indexOf(from);
		const toIdx = SUB_HALL_ORDER.indexOf(to);
		if (fromIdx === -1 || toIdx === -1) return 1;
		return toIdx > fromIdx ? 1 : -1;
	}, []);
	const triggerNavPulse = (0, import_react.useCallback)(() => {
		setCurtainKey((prev) => prev + 1);
		setIsNavigating(true);
		if (navPulseTimeoutRef.current !== null) window.clearTimeout(navPulseTimeoutRef.current);
		navPulseTimeoutRef.current = window.setTimeout(() => {
			setIsNavigating(false);
		}, 640);
	}, []);
	const scrollToTopClean = (0, import_react.useCallback)(() => {
		if (typeof window === "undefined") return;
		const isFarDown = window.scrollY > 520;
		window.scrollTo({
			top: 0,
			behavior: isFarDown ? "auto" : "smooth"
		});
	}, []);
	const handleNavigate = (0, import_react.useCallback)((view) => {
		const prev = activeViewRef.current;
		if (view !== prev) {
			setNavDirection(computeDirection(prev, view));
			triggerNavPulse();
			setActiveView(view);
		}
		if (typeof window !== "undefined") {
			const newHash = view === "home" ? "#home" : `#${view}`;
			if (window.location.hash !== newHash) window.history.pushState(null, "", newHash);
			scrollToTopClean();
		}
	}, [
		computeDirection,
		triggerNavPulse,
		scrollToTopClean
	]);
	(0, import_react.useEffect)(() => {
		const handleHashChange = () => {
			if (window.location.hash === "#admin") {
				openCmsTab("overview");
				window.history.replaceState(null, "", window.location.pathname + window.location.search);
				return;
			}
			const mapped = mapHashToView(window.location.hash);
			if (mapped && mapped !== activeViewRef.current) {
				setNavDirection(computeDirection(activeViewRef.current, mapped));
				triggerNavPulse();
				setActiveView(mapped);
				scrollToTopClean();
			}
		};
		const handleGlobalAnchorClick = (e) => {
			const anchor = e.target?.closest("a[href^=\"#\"]");
			if (!anchor) return;
			const href = anchor.getAttribute("href");
			if (!href || href === "#main-content") return;
			if (href === "#admin") {
				e.preventDefault();
				openCmsTab("overview");
				return;
			}
			const mapped = mapHashToView(href);
			if (mapped) {
				e.preventDefault();
				handleNavigate(mapped);
			}
		};
		handleHashChange();
		window.addEventListener("hashchange", handleHashChange);
		document.addEventListener("click", handleGlobalAnchorClick);
		return () => {
			window.removeEventListener("hashchange", handleHashChange);
			document.removeEventListener("click", handleGlobalAnchorClick);
		};
	}, [
		handleNavigate,
		openCmsTab,
		computeDirection,
		triggerNavPulse,
		scrollToTopClean
	]);
	const handleSelectCourseForConsultation = (0, import_react.useCallback)((courseTitle) => {
		setSelectedCourseForConsultation(courseTitle);
		handleNavigate("contact");
	}, [handleNavigate]);
	const handleOpenPayment = (course, mode = "tuition") => {
		setPaymentFlowMode(mode);
		setPayingCourse(course);
	};
	const handlePaymentSuccess = (receipt) => {
		try {
			const updated = [receipt, ...JSON.parse(localStorage.getItem("chang_payment_receipts") || localStorage.getItem("chang_payment_records") || "[]")];
			localStorage.setItem("chang_payment_receipts", JSON.stringify(updated));
			localStorage.setItem("chang_payment_records", JSON.stringify(updated));
		} catch {}
	};
	const currentSubIndex = activeView === "home" ? -1 : SUB_HALL_ORDER.indexOf(activeView);
	const prevHall = currentSubIndex > 0 ? SUB_HALL_ORDER[currentSubIndex - 1] : SUB_HALL_ORDER[SUB_HALL_ORDER.length - 1];
	const nextHall = currentSubIndex >= 0 && currentSubIndex < SUB_HALL_ORDER.length - 1 ? SUB_HALL_ORDER[currentSubIndex + 1] : SUB_HALL_ORDER[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		dir: "rtl",
		className: "min-h-screen w-full max-w-[100vw] overflow-x-hidden flex flex-col bg-[#FCFCFB] dark:bg-[#0B0909] text-[#141414] dark:text-[#f5f0ea] selection:bg-[#BF1C2C] selection:text-white transition-colors",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#main-content",
				className: "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[100] focus:px-5 focus:py-3 focus:rounded-xl focus:bg-[#BF1C2C] focus:text-white focus:font-bold focus:shadow-lg",
				children: "پرش به محتوای اصلی"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
				activeView,
				onNavigate: handleNavigate
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicalScrollProgress, {
				activeView,
				onNavigate: handleNavigate,
				hallEntries: [
					{
						id: "home",
						num: "۰۰",
						label: "تالار اصلی"
					},
					{
						id: "courses",
						num: "۰۱",
						label: "سازها و دوره‌ها"
					},
					{
						id: "teachers",
						num: "۰۲",
						label: "اساتید و کادر علمی"
					},
					{
						id: "gateway",
						num: "۰۳",
						label: "پرداخت شهریه"
					},
					{
						id: "story",
						num: "۰۴",
						label: "پیشینه چنگ"
					},
					{
						id: "stats",
						num: "۰۵",
						label: "شاخص‌ها و آمار"
					},
					{
						id: "events",
						num: "۰۶",
						label: "کنسرت‌ها و صحنه"
					},
					{
						id: "contact",
						num: "۰۷",
						label: "تماس و تعیین سطح"
					}
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageCurtainTransition, {
				isActive: isNavigating,
				transitionKey: String(curtainKey),
				direction: navDirection
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "main-content",
				className: "flex-1 overflow-x-clip w-full max-w-full relative",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					initial: false,
					custom: navDirection,
					children: activeView === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						custom: navDirection,
						variants: {
							initial: (dir) => ({
								opacity: 0,
								y: dir === 0 ? 14 : -10,
								scale: .996
							}),
							animate: {
								opacity: 1,
								y: 0,
								scale: 1,
								transition: {
									duration: .56,
									ease: GALLERY_EASE
								}
							},
							exit: {
								opacity: 0,
								y: -10,
								scale: .996,
								transition: {
									duration: .24,
									ease: GALLERY_EXIT_EASE
								}
							}
						},
						initial: "initial",
						animate: "animate",
						exit: "exit",
						className: "stage-3d-home w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, { onNavigate: handleNavigate })
					}, "stage-home") : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						custom: navDirection,
						variants: {
							initial: (dir) => ({
								opacity: 0,
								x: dir > 0 ? -24 : dir < 0 ? 24 : 0,
								y: 10
							}),
							animate: {
								opacity: 1,
								x: 0,
								y: 0,
								transition: {
									duration: .52,
									ease: GALLERY_EASE
								}
							},
							exit: (dir) => ({
								opacity: 0,
								x: dir > 0 ? 18 : dir < 0 ? -18 : 0,
								y: -6,
								transition: {
									duration: .22,
									ease: GALLERY_EXIT_EASE
								}
							})
						},
						initial: "initial",
						animate: "animate",
						exit: "exit",
						className: "stage-3d-portal w-full",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative border-b border-[#ECEBE8] dark:border-white/10 bg-[#FCFCFB] dark:bg-[#0B0909]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute bottom-[-1px] right-0 left-0 h-[2px] bg-transparent overflow-hidden pointer-events-none",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
										initial: { scaleX: 0 },
										animate: { scaleX: (currentSubIndex + 1) / SUB_HALL_ORDER.length },
										transition: {
											duration: .78,
											ease: GALLERY_EASE,
											delay: .08
										},
										style: { transformOrigin: "right center" },
										className: "h-full w-full bg-gradient-to-l from-[#BF1C2C] via-[#C29B53] to-[#BF1C2C]/35"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-right",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
												initial: {
													opacity: 0,
													y: 8
												},
												animate: {
													opacity: 1,
													y: 0
												},
												transition: {
													duration: .42,
													delay: .04,
													ease: GALLERY_EASE
												},
												className: "text-[12px] font-medium text-[#BF1C2C] dark:text-[#E04858] mb-1.5 tabular-nums",
												children: HALL_METADATA[activeView].kicker
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h1, {
												initial: {
													opacity: 0,
													y: 12
												},
												animate: {
													opacity: 1,
													y: 0
												},
												transition: {
													duration: .5,
													delay: .09,
													ease: GALLERY_EASE
												},
												className: "font-black text-2xl sm:text-3xl lg:text-[34px] text-[#141414] dark:text-[#f5f0ea] leading-tight",
												children: HALL_METADATA[activeView].title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
												initial: {
													opacity: 0,
													y: 10
												},
												animate: {
													opacity: 1,
													y: 0
												},
												transition: {
													duration: .48,
													delay: .15,
													ease: GALLERY_EASE
												},
												className: "text-[14px] sm:text-[15px] text-[#525250] dark:text-[#B8B0A6] mt-1.5 max-w-2xl",
												children: HALL_METADATA[activeView].subtitle
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
										initial: {
											opacity: 0,
											y: 8
										},
										animate: {
											opacity: 1,
											y: 0
										},
										transition: {
											duration: .45,
											delay: .16,
											ease: GALLERY_EASE
										},
										className: "flex flex-wrap items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleNavigate("home"),
											className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold text-[#141414] dark:text-[#f5f0ea] bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-97 cursor-pointer whitespace-nowrap",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-4 h-4 text-[#BF1C2C] dark:text-[#E04858]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بازگشت به صفحه اصلی" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onMouseEnter: () => preloadHall(prevHall),
												onFocus: () => preloadHall(prevHall),
												onClick: () => handleNavigate(prevHall),
												className: "group inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-97 cursor-pointer whitespace-nowrap",
												title: `بخش قبلی: ${HALL_METADATA[prevHall].shortTitle}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] transition-transform duration-300 group-hover:translate-x-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "hidden sm:inline",
													children: "بخش قبلی"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onMouseEnter: () => preloadHall(nextHall),
												onFocus: () => preloadHall(nextHall),
												onClick: () => handleNavigate(nextHall),
												className: "group inline-flex items-center gap-1 px-3 py-2.5 rounded-xl text-[12px] font-bold text-[#525250] dark:text-[#B8B0A6] hover:text-[#141414] dark:hover:text-white bg-white dark:bg-[#141110] border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-97 cursor-pointer whitespace-nowrap",
												title: `بخش بعدی: ${HALL_METADATA[nextHall].shortTitle}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "hidden sm:inline",
													children: "بخش بعدی"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] transition-transform duration-300 group-hover:-translate-x-0.5" })]
											})]
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: {
									opacity: 0,
									y: 12
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									duration: .54,
									delay: .1,
									ease: GALLERY_EASE
								},
								className: "w-full",
								children: [activeView === "courses" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Courses, {
									courses: config.courses,
									onSelectCourse: handleSelectCourseForConsultation,
									onPayTuition: (course) => handleOpenPayment(course, "tuition")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
									fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionFallback, {}),
									children: [
										activeView === "teachers" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Teachers, { onOpenLightbox: setLightboxData }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Manifesto, {})] }),
										activeView === "gateway" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentGatewayHall, { onOpenPayment: (course, mode) => handleOpenPayment(course, mode) }),
										activeView === "story" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, { onOpenLightbox: setLightboxData }),
										activeView === "stats" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stats, {}),
										activeView === "events" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Events, { onOpenLightbox: setLightboxData }),
										activeView === "contact" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {
											selectedCourse: selectedCourseForConsultation,
											onOpenPayment: (course, mode) => handleOpenPayment(course, mode)
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "border-t border-[#ECEBE8] dark:border-white/10 bg-[#FCFCFB] dark:bg-[#0B0909]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleNavigate("home"),
										className: "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#BF1C2C] hover:bg-[#9E1523] text-white text-[13px] font-bold transition-colors active:scale-97 cursor-pointer whitespace-nowrap self-start md:self-auto",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بازگشت به صفحه اصلی" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3 w-full md:w-auto",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onMouseEnter: () => preloadHall(prevHall),
											onFocus: () => preloadHall(prevHall),
											onClick: () => handleNavigate(prevHall),
											className: "group flex items-center justify-start gap-3 px-4 py-3 bg-white dark:bg-[#141110] text-right border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-[0.99] cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] shrink-0 transition-transform duration-300 group-hover:translate-x-1" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[10.5px] font-bold text-[#9A7A3A] dark:text-[#E5C787]",
													children: "بخش قبلی"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[13px] font-extrabold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors leading-snug whitespace-normal",
													children: HALL_METADATA[prevHall].shortTitle
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onMouseEnter: () => preloadHall(nextHall),
											onFocus: () => preloadHall(nextHall),
											onClick: () => handleNavigate(nextHall),
											className: "group flex items-center justify-between gap-3 px-4 py-3 bg-white dark:bg-[#141110] text-right border border-[#ECEBE8] dark:border-white/15 hover:border-[#BF1C2C] transition-colors active:scale-[0.99] cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[10.5px] font-bold text-[#9A7A3A] dark:text-[#E5C787]",
													children: "بخش بعدی"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-[13px] font-extrabold text-[#141414] dark:text-[#f5f0ea] group-hover:text-[#BF1C2C] dark:group-hover:text-[#E04858] transition-colors leading-snug whitespace-normal",
													children: HALL_METADATA[nextHall].shortTitle
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "w-4 h-4 text-[#BF1C2C] dark:text-[#E04858] shrink-0 transition-transform duration-300 group-hover:-translate-x-1" })]
										})]
									})]
								})
							})
						]
					}, `stage-${activeView}`)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {
				onOpenAdmin: () => openCmsTab("overview"),
				onOpenDrive: () => setIsDriveModalOpen(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackToTop, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickActionBar, {
				activeView,
				onNavigate: handleNavigate,
				onOpenConsultation: () => handleNavigate("contact")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
				fallback: null,
				children: [
					Boolean(payingCourse) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentModal, {
						isOpen: Boolean(payingCourse),
						course: payingCourse,
						mode: paymentFlowMode,
						onClose: () => setPayingCourse(null),
						onSuccess: handlePaymentSuccess
					}),
					Boolean(lightboxData) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbox, {
						data: lightboxData,
						onClose: () => setLightboxData(null)
					}),
					isCmsModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboardModal, {
						isOpen: isCmsModalOpen,
						initialTab: cmsActiveTab,
						onClose: closeCmsModal
					}),
					isDriveModalOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleDriveModal, {
						isOpen: isDriveModalOpen,
						onClose: () => setIsDriveModalOpen(false)
					})
				]
			})
		]
	});
}
function App() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MotionConfig, {
		reducedMotion: "user",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteConfigProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MainApp, {}) }) })
	});
}
//#endregion
//#region src/main.tsx
if (typeof window !== "undefined") {
	const currentUrl = `${window.location.origin}${window.location.pathname}`;
	const canonicalEl = document.querySelector("link[rel=\"canonical\"]");
	if (canonicalEl) canonicalEl.setAttribute("href", currentUrl);
	const ogUrlEl = document.querySelector("meta[property=\"og:url\"]");
	if (ogUrlEl) ogUrlEl.setAttribute("content", currentUrl);
}
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }));
//#endregion
export { acquireBodyScrollLock as a, useSiteConfig as c, COURSES_DATA as d, motion as f, normalizePublicAssetUrl as i, useSiteConfigActions as l, useRevealOnScroll as n, normalizeDigits as o, AnimatePresence as p, ResponsiveImage as r, useBranchData as s, BranchSwitcher as t, isWordPressConnected as u };
