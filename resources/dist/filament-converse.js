// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), ee = (e) => x(e).slice(8, -1), S = (e) => x(e) === "[object Object]", te = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, C = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ne = 1e4, re = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > ne && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ie = /-\w/g, w = /* @__PURE__ */ re((e) => e.replace(ie, (e) => e.slice(1).toUpperCase())), ae = /\B([A-Z])/g, oe = /* @__PURE__ */ re((e) => e.replace(ae, "-$1").toLowerCase()), se = /* @__PURE__ */ re((e) => e.charAt(0).toUpperCase() + e.slice(1)), ce = /* @__PURE__ */ re((e) => e ? `on${se(e)}` : ""), T = (e, t) => !Object.is(e, t), E = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, le = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ue = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, de, fe = () => de ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function pe(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? _e(r) : pe(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var me = /;(?![^(]*\))/g, he = /:([^]+)/, ge = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function _e(e) {
	let t = {};
	return e.replace(ge, (e) => e.startsWith("/*") ? "" : e).split(me).forEach((e) => {
		if (e) {
			let n = e.split(he);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function ve(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = ve(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var ye = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", be = /* @__PURE__ */ e(ye);
ye + "";
function xe(e) {
	return !!e || e === "";
}
function Se(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ee(e[i], t[i], n);
	return r;
}
function Ce(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ee(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function we(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? Ce(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !Ee(e[r], t[r], n)) return !1;
	}
	return De(e) === De(t);
}
function Te(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ee(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? Te(e, t, n, Se) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : Te(e, t, n, we) : String(e) === String(t))));
}
function De(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var Oe = (e) => !!(e && e.__v_isRef === !0), D = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? Oe(e) ? D(e.value) : JSON.stringify(e, ke, 2) : String(e), ke = (e, t) => Oe(t) ? ke(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Ae(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Ae(e)) } : _(t) ? Ae(t) : v(t) && !d(t) && !S(t) ? String(t) : t, Ae = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, O, je = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && O && (O.active ? (this.parent = O, this.index = (O.scopes || (O.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = O;
			try {
				return O = this, e();
			} finally {
				O = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = O, O = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (O === this) O = this.prevScope;
			else {
				let e = O;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Me() {
	return O;
}
function Ne(e, t = !1) {
	O && (O.active ? O.cleanups.push(e) : e());
}
var k, Pe = /* @__PURE__ */ new WeakSet(), Fe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, O && (O.active ? O.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Pe.has(this) && (Pe.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ze(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Ze(this), He(this);
		let e = k, t = A;
		k = this, A = !0;
		try {
			return this.fn();
		} finally {
			Ue(this), k = e, A = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ke(e);
			this.deps = this.depsTail = void 0, Ze(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Pe.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		We(this) && this.run();
	}
	get dirty() {
		return We(this);
	}
}, Ie = 0, Le, Re;
function ze(e, t = !1) {
	e.flags |= 8, t ? (e.next = Re, Re = e) : (e.next = Le, Le = e);
}
function Be() {
	Ie++;
}
function Ve() {
	if (--Ie > 0) return;
	if (Re) {
		let e = Re;
		for (Re = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Le;) {
		let t = Le;
		for (Le = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function He(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ue(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ke(r), qe(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function We(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ge(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ge(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Qe) || (e.globalVersion = Qe, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !We(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = k, r = A;
	k = e, A = !0;
	try {
		He(e);
		let n = e.fn(e._value);
		(t.version === 0 || T(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		k = n, A = r, Ue(e), e.flags &= -3;
	}
}
function Ke(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ke(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function qe(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var A = !0, Je = [];
function Ye() {
	Je.push(A), A = !1;
}
function Xe() {
	let e = Je.pop();
	A = e === void 0 || e;
}
function Ze(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = k;
		k = void 0;
		try {
			t();
		} finally {
			k = e;
		}
	}
}
var Qe = 0, $e = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, et = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!k || !A || k === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== k) t = this.activeLink = new $e(k, this), k.deps ? (t.prevDep = k.depsTail, k.depsTail.nextDep = t, k.depsTail = t) : k.deps = k.depsTail = t, tt(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = k.depsTail, t.nextDep = void 0, k.depsTail.nextDep = t, k.depsTail = t, k.deps === t && (k.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Qe++, this.notify(e);
	}
	notify(e) {
		Be();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Ve();
		}
	}
};
function tt(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) tt(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var nt = /* @__PURE__ */ new WeakMap(), rt = /* @__PURE__ */ Symbol(""), it = /* @__PURE__ */ Symbol(""), at = /* @__PURE__ */ Symbol("");
function j(e, t, n) {
	if (A && k) {
		let t = nt.get(e);
		t || nt.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new et()), r.map = t, r.key = n), r.track();
	}
}
function ot(e, t, n, r, i, a) {
	let o = nt.get(e);
	if (!o) {
		Qe++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Be(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && te(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === at || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(at)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(rt)), f(e) && s(o.get(it)));
				break;
			case "delete":
				i || (s(o.get(rt)), f(e) && s(o.get(it)));
				break;
			case "set": f(e) && s(o.get(rt));
		}
	}
	Ve();
}
function st(e) {
	let t = /* @__PURE__ */ P(e);
	return t === e || (j(t, "iterate", at), /* @__PURE__ */ N(e)) ? t : /* @__PURE__ */ M(e) ? /* @__PURE__ */ Kt(e) ? t.map((e) => Yt(F(e))) : t.map(Yt) : t.map(F);
}
function ct(e) {
	return j(e = /* @__PURE__ */ P(e), "iterate", at), e;
}
var lt = (e) => Yt(F(e));
function ut(e) {
	return /* @__PURE__ */ M(e) ? /* @__PURE__ */ Kt(e) ? lt : Yt : F;
}
var dt = {
	__proto__: null,
	[Symbol.iterator]() {
		return ft(this, Symbol.iterator, ut(this));
	},
	concat(...e) {
		return st(this).concat(...e.map((e) => d(e) ? st(e) : e));
	},
	entries() {
		let e = ut(this);
		return ft(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return ht(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ht(this, "filter", e, t, (e) => e.map(ut(this)), arguments);
	},
	find(e, t) {
		return ht(this, "find", e, t, (e) => ut(this)(e), arguments);
	},
	findIndex(e, t) {
		return ht(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ht(this, "findLast", e, t, (e) => ut(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return ht(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ht(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return _t(this, "includes", e);
	},
	indexOf(...e) {
		return _t(this, "indexOf", e);
	},
	join(e) {
		return st(this).join(e);
	},
	lastIndexOf(...e) {
		return _t(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ht(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return vt(this, "pop");
	},
	push(...e) {
		return vt(this, "push", e);
	},
	reduce(e, ...t) {
		return gt(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return gt(this, "reduceRight", e, t);
	},
	shift() {
		return vt(this, "shift");
	},
	some(e, t) {
		return ht(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return vt(this, "splice", e);
	},
	toReversed() {
		return st(this).toReversed();
	},
	toSorted(e) {
		return st(this).toSorted(e);
	},
	toSpliced(...e) {
		return st(this).toSpliced(...e);
	},
	unshift(...e) {
		return vt(this, "unshift", e);
	},
	values() {
		return ft(this, "values", ut(this));
	}
};
function ft(e, t, n) {
	let r = ct(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ N(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => pt(a.next(), n), i !== mt[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => pt(a._next(), n);
	}
	return a;
}
function pt(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var mt = Array.prototype;
function ht(e, t, n, r, i, a) {
	let o = ct(e), s = o !== e && !/* @__PURE__ */ N(e), c = o[t];
	if (c !== mt[t]) {
		let t = c.apply(e, a);
		return s ? F(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = ut(e);
			l = function(r, i) {
				return n.call(this, t(r), i, e);
			};
		} else n.length > 2 && (l = function(t, r) {
			return n.call(this, t, r, e);
		});
	}
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function gt(e, t, n, r) {
	let i = ct(e), a = i !== e && !/* @__PURE__ */ N(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = ut(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? ut(e)(c) : c;
}
function _t(e, t, n) {
	let r = /* @__PURE__ */ P(e);
	j(r, "iterate", at);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ qt(n[0]) ? (n[0] = /* @__PURE__ */ P(n[0]), r[t](...n)) : i;
}
function vt(e, t, n = []) {
	Ye(), Be();
	let r = (/* @__PURE__ */ P(e))[t].apply(e, n);
	return Ve(), Xe(), r;
}
var yt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), bt = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function xt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ P(this);
	return j(t, "has", e), t.hasOwnProperty(e);
}
var St = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Bt : zt : i ? Rt : Lt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = dt[t])) return e;
			if (t === "hasOwnProperty") return xt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ I(e) ? e : n);
		if ((_(t) ? bt.has(t) : yt(t)) || (r || j(e, "get", t), i)) return o;
		if (/* @__PURE__ */ I(o)) {
			let e = a && te(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Wt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Wt(o) : /* @__PURE__ */ Ht(o) : o;
	}
}, Ct = class extends St {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && te(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ M(i);
			if (!/* @__PURE__ */ N(n) && !/* @__PURE__ */ M(n) && (i = /* @__PURE__ */ P(i), n = /* @__PURE__ */ P(n)), !a && /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ I(e) ? e : r);
		return e === /* @__PURE__ */ P(r) && s && (o ? T(n, i) && ot(e, "set", t, n, i) : ot(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ot(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && bt.has(t) || j(e, "has", t), n;
	}
	ownKeys(e) {
		return j(e, "iterate", d(e) ? "length" : rt), Reflect.ownKeys(e);
	}
}, wt = class extends St {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, Tt = /* @__PURE__ */ new Ct(), Et = /* @__PURE__ */ new wt(), Dt = /* @__PURE__ */ new Ct(!0), Ot = (e) => e, kt = (e) => Reflect.getPrototypeOf(e);
function At(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ P(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Ot : t ? Yt : F;
		return !t && j(a, "iterate", l ? it : rt), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function jt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Mt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ P(r), a = /* @__PURE__ */ P(n);
			e || (T(n, a) && j(i, "get", n), j(i, "get", a));
			let { has: o } = kt(i), s = t ? Ot : e ? Yt : F;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && j(/* @__PURE__ */ P(t), "iterate", rt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ P(n), i = /* @__PURE__ */ P(t);
			return e || (T(t, i) && j(r, "has", t), j(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ P(a), s = t ? Ot : e ? Yt : F;
			return !e && j(o, "iterate", rt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: jt("add"),
		set: jt("set"),
		delete: jt("delete"),
		clear: jt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ P(this), r = kt(n), i = /* @__PURE__ */ P(e), a = !t && !/* @__PURE__ */ N(e) && !/* @__PURE__ */ M(e) ? i : e;
			return r.has.call(n, a) || T(e, a) && r.has.call(n, e) || T(i, a) && r.has.call(n, i) || (n.add(a), ot(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ N(n) || /* @__PURE__ */ M(n) || (n = /* @__PURE__ */ P(n));
			let r = /* @__PURE__ */ P(this), { has: i, get: a } = kt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ P(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? T(n, s) && ot(r, "set", e, n, s) : ot(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ P(this), { has: n, get: r } = kt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ P(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ot(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ P(this), t = e.size !== 0, n = e.clear();
			return t && ot(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = At(r, e, t);
	}), n;
}
function Nt(e, t) {
	let n = Mt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var Pt = { get: /* @__PURE__ */ Nt(!1, !1) }, Ft = { get: /* @__PURE__ */ Nt(!1, !0) }, It = { get: /* @__PURE__ */ Nt(!0, !1) }, Lt = /* @__PURE__ */ new WeakMap(), Rt = /* @__PURE__ */ new WeakMap(), zt = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap();
function Vt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
	return /* @__PURE__ */ M(e) ? e : Gt(e, !1, Tt, Pt, Lt);
}
// @__NO_SIDE_EFFECTS__
function Ut(e) {
	return Gt(e, !1, Dt, Ft, Rt);
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return Gt(e, !0, Et, It, zt);
}
function Gt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Vt(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return /* @__PURE__ */ M(e) ? /* @__PURE__ */ Kt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function M(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function N(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function P(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ P(t) : e;
}
function Jt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && le(e, "__v_skip", !0), e;
}
var F = (e) => v(e) ? /* @__PURE__ */ Ht(e) : e, Yt = (e) => v(e) ? /* @__PURE__ */ Wt(e) : e;
// @__NO_SIDE_EFFECTS__
function I(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return Qt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return Qt(e, !0);
}
function Qt(e, t) {
	return /* @__PURE__ */ I(e) ? e : new $t(e, t);
}
var $t = class {
	constructor(e, t) {
		this.dep = new et(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ P(e), this._value = t ? e : F(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ N(e) || /* @__PURE__ */ M(e);
		e = n ? e : /* @__PURE__ */ P(e), T(e, t) && (this._rawValue = e, this._value = n ? e : F(e), this.dep.trigger());
	}
};
function L(e) {
	return /* @__PURE__ */ I(e) ? e.value : e;
}
function en(e) {
	return h(e) ? e() : L(e);
}
var tn = {
	get: (e, t, n) => t === "__v_raw" ? e : L(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function nn(e) {
	return /* @__PURE__ */ Kt(e) ? e : new Proxy(e, tn);
}
var rn = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new et(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function an(e) {
	return new rn(e);
}
var on = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new et(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Qe - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && k !== this) return ze(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Ge(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function sn(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new on(r, i, n);
}
var cn = {}, ln = /* @__PURE__ */ new WeakMap(), un = void 0;
function dn(e, t = !1, n = un) {
	if (n) {
		let t = ln.get(n);
		t || ln.set(n, t = []), t.push(e);
	}
}
function fn(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f, onStop: p } = i, m = (e) => o ? e : /* @__PURE__ */ N(e) || o === !1 || o === 0 ? pn(e, 1) : pn(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ I(e) ? (_ = () => e.value, b = /* @__PURE__ */ N(e)) : /* @__PURE__ */ Kt(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ Kt(e) || /* @__PURE__ */ N(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ I(e)) return e.value;
		if (/* @__PURE__ */ Kt(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : _ = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			Ye();
			try {
				v();
			} finally {
				Xe();
			}
		}
		let t = un;
		un = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			un = t;
		}
	} : r, n && o) {
		let e = _, t = o === !0 ? 1e400 : o;
		_ = () => pn(e(), x ? t + 1 : t);
	}
	let ee = Me(), S = () => {
		g.stop(), ee && ee.active && c(ee.effects, g);
	}, te = !1;
	if (s && n) {
		let e = n;
		n = (...t) => {
			te = !0;
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = x ? Array(e.length).fill(cn) : cn, ne = (e) => {
		if (!te && g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => T(e, C[t])) : T(t, C))) {
					let e = un;
					Ye();
					try {
						v && v(), un = g;
						let e = [
							t,
							C === cn ? void 0 : x && C[0] === cn ? [] : C,
							y
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						un = e, Xe();
					}
				}
			} else g.run();
		}
	};
	return u && u(ne), g = new Fe(_), g.scheduler = l ? () => l(ne, !1) : ne, y = (e) => dn(e, !1, g), v = g.onStop = () => {
		let e = ln.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			ln.delete(g);
		}
	}, p && (g.onStop = () => {
		v(), p();
	}), n ? a ? ne(!0) : C = g.run() : l ? l(ne.bind(null, !0), !0) : g.run(), S.pause = g.pause.bind(g), S.resume = g.resume.bind(g), S.stop = S, S;
}
function pn(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ I(e)) pn(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ Kt(e) && !/* @__PURE__ */ M(e) && !/* @__PURE__ */ N(e)) {
			let r = /* @__PURE__ */ P(e);
			j(r, "iterate", at);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				pn(/* @__PURE__ */ I(i) ? i : F(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) pn(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		pn(e, t, n);
	});
	else if (S(e)) {
		for (let r in e) pn(e[r], t, n);
		let r = /* @__PURE__ */ P(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && pn(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function mn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		hn(e, t, n);
	}
}
function R(e, t, n, r) {
	if (h(e)) {
		let i = mn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			hn(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(R(e[a], t, n, r));
		return i;
	}
}
function hn(e, n, r, i = !0, a = !1) {
	let o = n ? n.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: c } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, o = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n && !t.isUnmounted && (!a || t.scope.active)) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, o) === !1) return;
			}
			t = t.parent;
		}
		if (s) {
			Ye(), mn(s, null, 10, [
				e,
				i,
				o
			]), Xe();
			return;
		}
	}
	gn(e, r, o, i, c);
}
function gn(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var z = [], B = -1, _n = [], vn = null, yn = 0, bn = /* @__PURE__ */ Promise.resolve(), xn = null;
function Sn(e) {
	let t = xn || bn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Cn(e) {
	let t = B + 1, n = z.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = z[r], a = jn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function wn(e) {
	if (!(e.flags & 1)) {
		let t = jn(e), n = z[z.length - 1];
		!n || !(e.flags & 2) && t >= jn(n) ? z.push(e) : z.splice(Cn(t), 0, e), e.flags |= 1, Tn();
	}
}
function Tn() {
	xn ||= bn.then(Mn);
}
function En(e) {
	if (!d(e)) vn && e.id === -1 ? vn.splice(yn + 1, 0, e) : e.flags & 1 || (_n.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) _n.push(e[t]);
	Tn();
}
function Dn(e, t, n, r = B + 1) {
	for (; r < z.length; r++) {
		let n = z[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			z.splice(r, 1), r = e ? r - 1 : B, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function On(e, t, n = 0) {
	if (_n.length) {
		let e = _n, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < _n.length; i++) {
				let a = _n[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? _n[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => jn(e) - jn(t));
		if (_n.length = r, vn) {
			for (let e = 0; e < i.length; e++) vn.push(i[e]);
			return;
		}
		for (vn = i, yn = 0; yn < vn.length; yn++) {
			let e = vn[yn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		vn = null, yn = 0;
	}
}
var kn = !1;
function An(e, t) {
	if (kn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(_n);
	e(), kn = !0;
	try {
		Dn(void 0, t), On(void 0, n, t);
	} finally {
		kn = !1;
	}
}
var jn = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function Mn(e) {
	try {
		for (B = 0; B < z.length; B++) {
			let e = z[B];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), mn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; B < z.length; B++) {
			let e = z[B];
			e && (e.flags &= -2);
		}
		B = -1, z.length = 0, On(e), xn = null, (z.length || _n.length) && Mn(e);
	}
}
var V = null, Nn = null;
function Pn(e) {
	let t = V;
	return V = e, Nn = e && e.type.__scopeId || null, t;
}
function Fn(e, t = V, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Ki(-1);
		let i = Pn(t), a = Ui.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Ui.length; e > a; e--) Wi();
			Pn(i), r._d && Ki(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function In(e, n) {
	if (V === null) return e;
	let r = Ea(V), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && pn(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Ln(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (Ye(), R(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), Xe());
	}
}
function Rn(e, t) {
	if (Q) {
		let n = Q.provides, r = Q.parent && Q.parent.provides;
		r === n && (n = Q.provides = Object.create(r)), n[e] = t;
	}
}
function zn(e, t, n = !1) {
	let r = fa();
	if (r || Xr) {
		let i = Xr ? Xr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var Bn = /* @__PURE__ */ Symbol.for("v-scx"), Vn = () => zn(Bn);
function Hn(e, t, n) {
	return Un(e, t, n);
}
function Un(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (va) {
		if (c === "sync") {
			let e = Vn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Q, m;
	if (p && Me() !== p.scope) {
		if (p.scope.active) {
			let e = p.scope.run(() => new je());
			e.run(() => Ne(() => Promise.resolve().then(() => {
				p = null, m && (m.i = null);
			}))), u.onStop = () => e.stop();
		} else p = null;
	}
	u.call = (e, t, n) => R(e, p, t, n);
	let h = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, U(e, p && p.suspense);
	} : c !== "sync" && (h = !0, u.scheduler = (e, t) => {
		t ? e() : wn(e);
	}), u.augmentJob = (e) => {
		m = e, n && (e.flags |= 4), h && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let g = fn(e, n, u);
	return va && (f ? f.push(g) : d && g()), g;
}
function Wn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Gn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = ha(this), s = Un(i, a.bind(r), n);
	return o(), s;
}
function Gn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Kn = /* @__PURE__ */ Symbol("_vte"), qn = (e) => e.__isTeleport, Jn = /* @__PURE__ */ Symbol("_leaveCb");
function Yn(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== G) {
			t = n;
			break;
		}
	}
	return t;
}
function Xn(e) {
	if (!sr(e)) return qn(e.type) && e.children ? Yn(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function Zn(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Zn(qn(n.type) && Xn(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && Zn(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === W && d(e.children)) {
		let n = ri(e.children, !1);
		n && Zn(n, t);
	}
}
function Qn(e) {
	if (e.component) return Qn(e.component.subTree);
	if (e.type === W) {
		let t = d(e.children) && ri(e.children, !1);
		return t ? Qn(t) : void 0;
	}
	if (e.type !== G) return e;
}
// @__NO_SIDE_EFFECTS__
function $n(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function er() {
	let e = fa();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function tr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function nr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var rr = /* @__PURE__ */ new WeakMap();
function ir(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => ir(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (or(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && ir(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Ea(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ P(v), b = v === t ? i : (e) => !nr(_, e) && u(y, e), x = (e, t) => !(t && nr(_, t));
	if (m != null && m !== p) {
		if (ar(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ I(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) mn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ I(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), rr.delete(e);
				};
				t.id = -1, rr.set(e, t), U(t, r);
			} else ar(e), i();
		}
	}
}
function ar(e) {
	let t = rr.get(e);
	t && (t.flags |= 8, rr.delete(e));
}
fe().requestIdleCallback, fe().cancelIdleCallback;
var or = (e) => !!e.type.__asyncLoader, sr = (e) => e.type.__isKeepAlive;
function cr(e, t) {
	ur(e, "a", t);
}
function lr(e, t) {
	ur(e, "da", t);
}
function ur(e, t, n = Q) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (fr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) sr(e.parent.vnode) && dr(r, t, n, e), e = e.parent;
	}
}
function dr(e, t, n, r) {
	let i = fr(t, e, r, !0), a = fr("um", () => c(r[t], i), n);
	a.flags = 16;
}
function fr(e, t, n = Q, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Ye();
			let i = ha(n), a = R(t, n, e, r);
			return i(), Xe(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var pr = (e) => (t, n = Q) => {
	va && e !== "sp" || fr(e, (...e) => t(...e), n);
}, mr = pr("bm"), hr = pr("m"), gr = pr("bu"), _r = pr("u"), vr = pr("bum"), yr = pr("um"), br = pr("sp"), xr = pr("rtg"), Sr = pr("rtc");
function Cr(e, t = Q) {
	fr("ec", e, t);
}
var wr = /* @__PURE__ */ Symbol.for("v-ndc");
function Tr(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Kt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ N(e), s = /* @__PURE__ */ M(e), e = ct(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Yt(F(e[n])) : F(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function Er(e, t, n, r, i, a) {
	if (n ??= {}, V.ce || V.parent && or(V.parent) && V.parent.ce) {
		let e = a != null && n.key == null ? s({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), q(), Ji(W, null, [X("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let c = Ui.length;
	q();
	let l;
	try {
		let i = o && Dr(o(n)), s = n.key || a || i && i.key;
		l = Ji(W, { key: (s && !_(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = Ui.length; e > c; e--) Wi();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), l;
}
function Dr(e) {
	return e.some((e) => !Yi(e) || !(e.type === G || e.type === W && !Dr(e.children))) ? e : null;
}
var Or = (e) => e ? _a(e) ? Ea(e) : Or(e.parent) : null, kr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => Or(e.parent),
	$root: (e) => Or(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Rr(e),
	$forceUpdate: (e) => e.f ||= () => {
		wn(e.update);
	},
	$nextTick: (e) => e.n ||= Sn.bind(e.proxy),
	$watch: (e) => Wn.bind(e)
}), Ar = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), jr = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (Ar(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Nr && (s[n] = 0);
		}
		let d = kr[n], f, p;
		if (d) return n === "$attrs" && j(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Ar(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Ar(n, c) || u(o, c) || u(i, c) || u(kr, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function Mr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Nr = !0;
function Pr(e) {
	let t = Rr(e), n = e.proxy, i = e.ctx;
	Nr = !1, t.beforeCreate && Ir(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: ee, destroyed: S, unmounted: te, render: C, renderTracked: ne, renderTriggered: re, errorCaptured: ie, serverPrefetch: w, expose: ae, inheritAttrs: oe, components: se, directives: ce, filters: T } = t;
	if (u && Fr(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Ht(t));
	}
	if (Nr = !0, o) for (let e in o) {
		let t = o[e], a = $({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) Lr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Rn(t, e[t]);
		});
	}
	f && Ir(f, e, "c");
	function E(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (E(mr, p), E(hr, m), E(gr, g), E(_r, _), E(cr, y), E(lr, b), E(Cr, ie), E(Sr, ne), E(xr, re), E(vr, ee), E(yr, te), E(br, w), d(ae)) {
		if (ae.length) {
			let t = e.exposed ||= {};
			ae.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	C && e.render === r && (e.render = C), oe != null && (e.inheritAttrs = oe), se && (e.components = se), ce && (e.directives = ce), w && tr(e);
}
function Fr(e, t, n = r) {
	d(e) && (e = Ur(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? zn(r.from || n, r.default, !0) : zn(r.from || n) : zn(r), /* @__PURE__ */ I(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Ir(e, t, n) {
	R(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Lr(e, t, n, r) {
	let i = r.includes(".") ? Gn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && Hn(i, n);
	} else if (h(e)) Hn(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => Lr(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && Hn(i, r, e);
		}
	}
}
function Rr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => zr(c, e, o, !0)), zr(c, t, o)), v(t) && a.set(t, c), c;
}
function zr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && zr(e, a, n, !0), i && i.forEach((t) => zr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Br[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Br = {
	data: Vr,
	props: Gr,
	emits: Gr,
	methods: Wr,
	computed: Wr,
	beforeCreate: H,
	created: H,
	beforeMount: H,
	mounted: H,
	beforeUpdate: H,
	updated: H,
	beforeDestroy: H,
	beforeUnmount: H,
	destroyed: H,
	unmounted: H,
	activated: H,
	deactivated: H,
	errorCaptured: H,
	serverPrefetch: H,
	components: Wr,
	directives: Wr,
	watch: Kr,
	provide: Vr,
	inject: Hr
};
function Vr(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Hr(e, t) {
	return Wr(Ur(e), Ur(t));
}
function Ur(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function H(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Wr(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Gr(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Mr(e), Mr(t ?? {})) : t;
}
function Kr(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = H(e[r], t[r]);
	return n;
}
function qr() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Jr = 0;
function Yr(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = qr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Jr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: Oa,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || X(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Ea(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (R(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Xr;
				Xr = l;
				try {
					return e();
				} finally {
					Xr = t;
				}
			}
		};
		return l;
	};
}
var Xr = null, Zr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${w(t)}Modifiers`] || e[`${oe(t)}Modifiers`];
function Qr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Zr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(ue)));
	let c, l = i[c = ce(n)] || i[c = ce(w(n))];
	!l && o && (l = i[c = ce(oe(n))]), l && R(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, R(u, e, 6, a);
	}
}
var $r = /* @__PURE__ */ new WeakMap();
function ei(e, t, n = !1) {
	let r = n ? $r : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = ei(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function ti(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, oe(t)) || u(e, t));
}
function ni(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = Pn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = ra(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = ra(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : ii(c);
		}
	} catch (t) {
		Ui.length = 0, hn(t, e, 1), v = X(G);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = ai(y, a)), b = ta(b, y, !1, !0));
	}
	return n.dirs && (b = ta(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Zn(qn(b.type) && Xn(b) || b, n.transition), v = b, Pn(_), v;
}
function ri(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Yi(r)) {
			if (r.type !== G || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ii = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ai = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function oi(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? si(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ci(o, r, n) && !ti(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || si(r, o, l) : !!o;
	return !1;
}
function si(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || ci(t, e, a) && !ti(n, a)) return !0;
	}
	return !1;
}
function ci(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !Ee(r, i) : r !== i;
}
function li({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ui = {}, di = () => Object.create(ui), fi = (e) => Object.getPrototypeOf(e) === ui;
function pi(e, t, n, r = !1) {
	let i = {}, a = di();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), hi(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Ut(i) : e.type.props ? i : a, e.attrs = a;
}
function mi(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ P(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ti(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = w(o);
						i[t] = gi(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		hi(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = oe(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = gi(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && ot(e.attrs, "set", "");
}
function hi(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (C(t)) continue;
		let l = n[t], d;
		a && u(a, d = w(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : ti(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ P(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = gi(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function gi(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = ha(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === oe(n)) && (r = !0));
	}
	return r;
}
var _i = /* @__PURE__ */ new WeakMap();
function vi(e, r, i = !1) {
	let a = i ? _i : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = vi(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = w(c[e]);
		yi(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = w(e);
		if (yi(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function yi(e) {
	return e[0] !== "$" && !C(e);
}
var bi = (e) => e === "_" || e === "_ctx" || e === "$stable", xi = (e) => d(e) ? e.map(ra) : [ra(e)], Si = (e, t, n) => {
	if (t._n) return t;
	let r = Fn((...e) => xi(t(...e)), n);
	return r._c = !1, r;
}, Ci = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (bi(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Si(n, i, r);
		else if (i != null) {
			let e = xi(i);
			t[n] = () => e;
		}
	}
}, wi = (e, t) => {
	let n = xi(t);
	e.slots.default = () => n;
}, Ti = (e, t, n) => {
	for (let r in t) (n || !bi(r)) && (e[r] = t[r]);
}, Ei = (e, t, n) => {
	let r = e.slots = di();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (Ti(r, t, n), n && le(r, "_", e, !0)) : Ci(t, r);
	} else t && wi(e, t);
}, Di = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : Ti(a, n, r) : (o = !n.$stable, Ci(n, a)), s = n;
	} else n && (wi(e, n), s = { default: 1 });
	if (o) for (let e in a) !bi(e) && s[e] == null && delete a[e];
}, U = Bi;
function Oi(e) {
	return ki(e);
}
function ki(e, i) {
	let a = fe();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Xi(e, t) && (i = Se(e), _e(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case Vi:
				y(e, t, r, i);
				break;
			case G:
				b(e, t, r, i);
				break;
			case Hi:
				e ?? x(t, r, i, s);
				break;
			case W:
				se(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? te(e, t, r, i, a, o, s, c, l) : f & 6 ? ce(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, we);
		}
		d != null && a ? ir(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && ir(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, ee = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, S = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, te = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ne(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), w(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ne = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && ie(e.children, d, null, r, i, Ai(e, a), s, u), _ && Ln(e, null, r, "created"), re(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !C(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && sa(f, r, e);
		}
		_ && Ln(e, null, r, "beforeMount");
		let v = Mi(i, g);
		v ? g.beforeEnter(d) : g && !g.persisted && (d[zi] = !0), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && U(() => {
			try {
				f && sa(f, r, e), v && g.enter(d), _ && Ln(e, null, r, "mounted");
			} finally {}
		}, i);
	}, re = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Ri(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				re(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, ie = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? ia(e[l]) : ra(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, w = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && ji(r, !1), (g = h.onVnodeBeforeUpdate) && sa(g, r, n, e), f && Ln(n, e, r, "beforeUpdate"), r && ji(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? ae(e.dynamicChildren, d, l, r, i, Ai(n, a), o) : s || pe(e, n, l, null, r, i, Ai(n, a), o, !1), u > 0) {
			if (u & 16) oe(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && oe(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && U(() => {
			g && sa(g, r, n, e), f && Ln(n, e, r, "updated");
		}, i);
	}, ae = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || Li(c), d = u && (c.type === W || !Xi(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, oe = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !C(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (C(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, se = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), ie(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (ae(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Ni(e, t, !0)) : pe(e, t, n, f, i, a, s, c, l);
	}, ce = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : T(t, n, r, i, a, o, c) : le(e, t, c);
	}, T = (e, t, n, r, i, a, o) => {
		let s = e.component = da(e, r, i);
		if (sr(e) && (s.ctx.renderer = we), ya(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ue, o, a), !e.el) {
				let r = s.subTree = X(G);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ue(s, e, t, n, i, a, o);
	}, le = (e, t, n) => {
		let r = t.component = e.component;
		if (oi(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, de(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ue = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Fi(e);
					if (n) {
						t && (t.el = c.el, de(e, t, o)), n.asyncDep.then(() => {
							let t = () => {
								e.job.flags & 8 || (i && i.pendingBranch ? U(t, i) : l());
							};
							t.flags = 48, U(t, i);
						});
						return;
					}
				}
				let u = t, d;
				ji(e, !1), t ? (t.el = c.el, de(e, t, o)) : t = c, n && E(n), (d = t.props && t.props.onVnodeBeforeUpdate) && sa(d, s, t, c), ji(e, !0);
				let f = ni(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el || Li(p)), Se(p), e, i, a), t.el = f.el, u === null && li(e, f.el), r && U(r, i), (d = t.props && t.props.onVnodeUpdated) && U(() => sa(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = or(t);
				if (ji(e, !1), l && E(l), !m && (o = c && c.onVnodeBeforeMount) && sa(o, d, t), ji(e, !0), s && Ee) {
					let t = () => {
						e.subTree = ni(e), Ee(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = ni(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && U(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					U(() => sa(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && or(d.vnode) && d.vnode.shapeFlag & 256) && e.a && U(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Fe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => wn(u), ji(e, !0), l();
	}, de = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, mi(e, t.props, r, n), Di(e, t.children, n), Ye(), Dn(e), Xe();
	}, pe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				he(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				me(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && xe(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? he(l, d, n, r, i, a, o, s, c) : xe(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && ie(d, n, r, i, a, o, s, c));
	}, me = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? ia(t[p]) : ra(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? xe(e, a, o, !0, !1, f) : ie(t, r, i, a, o, s, c, l, f);
	}, he = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ia(t[u]) : ra(t[u]);
			if (Xi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ia(t[p]) : ra(t[p]);
			if (Xi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ia(t[u]) : ra(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) _e(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ia(t[u]) : ra(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, ee = 0, S = Array(b);
			for (u = 0; u < b; u++) S[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					_e(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (S[_ - h] === 0 && Xi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? _e(n, a, o, !0) : (S[i - h] = u + 1, i >= ee ? ee = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let te = x ? Pi(S) : n;
			for (_ = te.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Li(f) : i;
				S[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== te[_] ? ge(n, r, p, 2) : _--);
			}
		}
	}, ge = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) ge(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, we);
		else if (c === W) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) ge(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === Hi) ee(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Jn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), U(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Jn];
					a._isLeaving && a[Jn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, _e = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Ye(), ir(s, null, n, e, !0), Xe()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
		let h = u & 1 && f, g = !or(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && sa(_, t, e), u & 6) be(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Ln(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, we, r) : l && !l.hasOnce && (a !== W || d > 0 && d & 64) ? xe(l, t, n, !1, !0) : (a === W && d & 384 || !i && u & 16) && xe(c, t, n), r && ve(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && U(() => {
			_ && sa(_, t, e), h && Ln(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ve = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === W;
		if (a && !i) {
			ye(n, r);
			return;
		}
		if (t === Hi) {
			S(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? Qn(e) : e, c = () => {
			a ? m(n) && ye(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, ye = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, be = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ii(c), Ii(l), r && E(r), i.stop(), a ? (a.flags |= 8, _e(o, e, t, n)) : o && (o.transition = e.vnode.transition, _e(o, e, t, n)), s && U(s, t);
		let u = () => {
			e.isUnmounted = !0;
		};
		u.flags = 16, U(u, t);
	}, xe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) _e(e[o], t, n, r, i);
	}, Se = (e) => {
		if (e.shapeFlag & 6) return Se(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Kn];
		return n ? h(n) : t;
	}, Ce = (e, t, n) => {
		An(() => {
			e == null ? t._vnode && _e(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : ua());
	}, we = {
		p: v,
		um: _e,
		m: ge,
		r: ve,
		mt: T,
		mc: ie,
		pc: pe,
		pbc: ae,
		n: Se,
		o: e
	}, Te, Ee;
	return i && ([Te, Ee] = i(we)), {
		render: Ce,
		hydrate: Te,
		createApp: Yr(Ce, Te)
	};
}
function Ai({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ji({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Mi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ni(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ia(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Ni(t, a)), a.type === Vi && (a.patchFlag === -1 && (a = i[e] = ia(a)), a.el = t.el), a.type === G && !a.el && (a.el = t.el);
	}
}
function Pi(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Fi(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Fi(t);
}
function Ii(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Li(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return Li(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? Li(n.activeBranch) : null;
}
var Ri = (e) => e.__isSuspense, zi = /* @__PURE__ */ Symbol("_deferredEnter");
function Bi(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : En(e);
}
var W = /* @__PURE__ */ Symbol.for("v-fgt"), Vi = /* @__PURE__ */ Symbol.for("v-txt"), G = /* @__PURE__ */ Symbol.for("v-cmt"), Hi = /* @__PURE__ */ Symbol.for("v-stc"), Ui = [], K = null;
function q(e = !1) {
	Ui.push(K = e ? null : []);
}
function Wi() {
	Ui.pop(), K = Ui[Ui.length - 1] || null;
}
var Gi = 1;
function Ki(e, t = !1) {
	Gi += e, e < 0 && K && t && (K.hasOnce = !0);
}
function qi(e) {
	return e.dynamicChildren = Gi > 0 ? K || n : null, Wi(), Gi > 0 && K && K.push(e), e;
}
function J(e, t, n, r, i, a) {
	return qi(Y(e, t, n, r, i, a, !0));
}
function Ji(e, t, n, r, i) {
	return qi(X(e, t, n, r, i, !0));
}
function Yi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Xi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Zi = ({ key: e }) => e ?? null, Qi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ I(e) || h(e) ? {
	i: V,
	r: e,
	k: t,
	f: !!n
} : e);
function Y(e, t = null, n = null, r = 0, i = null, a = e === W ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Zi(t),
		ref: t && Qi(t),
		scopeId: Nn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: V
	};
	return s ? (aa(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Gi > 0 && !o && K && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && K.push(c), c;
}
var X = $i;
function $i(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== wr || (e = G), Yi(e)) {
		let r = ta(e, t, !0);
		return n && aa(r, n), Gi > 0 && !a && K && (r.shapeFlag & 6 ? K[K.indexOf(e)] = r : K.push(r)), r.patchFlag = -2, r;
	}
	if (Da(e) && (e = e.__vccOpts), t) {
		t = ea(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = ve(e)), v(n) && (/* @__PURE__ */ qt(n) && !d(n) && (n = s({}, n)), t.style = pe(n));
	}
	let o = g(e) ? 1 : Ri(e) ? 128 : qn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return Y(e, t, n, r, i, o, a, !0);
}
function ea(e) {
	return e ? /* @__PURE__ */ qt(e) ? s({}, e) : fi(e) ? s({}, e[Ca] || e) : e : null;
}
function ta(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? oa(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Zi(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(Qi(t)) : [a, Qi(t)] : Qi(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== W ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && ta(e.ssContent),
		ssFallback: e.ssFallback && ta(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Zn(u, c.clone(u)), u;
}
function na(e = " ", t = 0) {
	return X(Vi, null, e, t);
}
function Z(e = "", t = !1) {
	return t ? (q(), Ji(G, null, e)) : X(G, null, e);
}
function ra(e) {
	return e == null || typeof e == "boolean" ? X(G) : d(e) ? X(W, null, e.slice()) : Yi(e) ? ia(e) : X(Vi, null, String(e));
}
function ia(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ta(e);
}
function aa(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), aa(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !fi(t) ? t._ctx = V : r === 3 && V && (V.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			aa(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: V
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [na(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function oa(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = ve([t.class, r.class]));
		else if (e === "style") t.style = pe([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function sa(e, t, n, r = null) {
	R(e, t, 7, [n, r]);
}
var ca = /* @__PURE__ */ qr(), la = 0;
function ua() {
	return la;
}
function da(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || ca, o = {
		uid: la++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new je(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: vi(i, a),
		emitsOptions: ei(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = Qr.bind(null, o), e.ce && e.ce(o), o;
}
var Q = null, fa = () => Q || V, pa, ma;
{
	let e = fe(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	pa = t("__VUE_INSTANCE_SETTERS__", (e) => Q = e), ma = t("__VUE_SSR_SETTERS__", (e) => va = e);
}
var ha = (e) => {
	let t = Q;
	return pa(e), e.scope.on(), () => {
		e.scope.off(), pa(t);
	};
}, ga = () => {
	Q && Q.scope.off(), pa(null);
};
function _a(e) {
	return e.vnode.shapeFlag & 4;
}
var va = !1;
function ya(e, t = !1, n = !1) {
	t && ma(t);
	let { props: r, children: i } = e.vnode, a = _a(e);
	pi(e, r, a, t), Ei(e, i, n || t);
	let o = a ? ba(e, t) : void 0;
	return t && ma(!1), o;
}
function ba(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, jr);
	let { setup: r } = n;
	if (r) {
		Ye();
		let n = e.setupContext = r.length > 1 ? Ta(e) : null, i = ha(e), a = mn(r, e, 0, [e.props, n]), o = y(a);
		if (Xe(), i(), (o || e.sp) && !or(e) && tr(e), o) {
			if (a.then(ga, ga), t) return a.then((n) => {
				ma(!0);
				try {
					xa(e, n, t);
				} finally {
					ma(!1);
				}
			}).catch((t) => {
				hn(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
			});
			e.asyncDep = a;
		} else xa(e, a, t);
	} else Sa(e, t);
}
function xa(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = nn(t)), Sa(e, n);
}
function Sa(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = ha(e);
		Ye();
		try {
			Pr(e);
		} finally {
			Xe(), t();
		}
	}
}
var Ca = /* @__PURE__ */ Symbol(), wa = { get(e, t) {
	return j(e, "get", ""), t === Ca ? e : e[t];
} };
function Ta(e) {
	return {
		attrs: new Proxy(e.attrs, wa),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ea(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(nn(Jt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in kr) return kr[n](e);
		},
		has(e, t) {
			return t in e || t in kr;
		}
	}) : e.proxy;
}
function Da(e) {
	return h(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ sn(e, t, va), Oa = "3.5.47", ka = void 0, Aa = typeof window < "u" && window.trustedTypes;
if (Aa) try {
	ka = /* @__PURE__ */ Aa.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var ja = ka ? (e) => ka.createHTML(e) : (e) => e, Ma = "http://www.w3.org/2000/svg", Na = "http://www.w3.org/1998/Math/MathML", Pa = typeof document < "u" ? document : null, Fa = Pa && /* @__PURE__ */ Pa.createElement("template"), Ia = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Pa.createElementNS(Ma, e) : t === "mathml" ? Pa.createElementNS(Na, e) : n ? Pa.createElement(e, { is: n }) : Pa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Pa.createTextNode(e),
	createComment: (e) => Pa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Pa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			Fa.innerHTML = ja(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Fa.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, La = /* @__PURE__ */ Symbol("_vtc");
function Ra(e, t, n) {
	let r = e[La];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var za = /* @__PURE__ */ Symbol("_vod"), Ba = /* @__PURE__ */ Symbol("_vsh"), Va = /* @__PURE__ */ Symbol(""), Ha = /(?:^|;)\s*display\s*:/;
function Ua(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ga(r, t, "");
			}
			else for (let e in t) n[e] ?? Ga(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ga(r, i, "") : Ya(e, i, !g(t) && t ? t[i] : void 0, o) || Ga(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Va];
			e && (n += ";" + e), r.cssText = n, a = Ha.test(n);
		}
	} else t && e.removeAttribute("style");
	za in e && (i && t === n || (e[za] = a ? r.display : ""), e[Ba] && (r.display = "none"));
}
var Wa = /\s*!important$/;
function Ga(e, t, n) {
	if (d(n)) n.forEach((n) => Ga(e, t, n));
	else if (n ??= "", t.startsWith("--")) Wa.test(n) ? e.setProperty(t, n.replace(Wa, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ja(e, t);
		Wa.test(n) ? e.setProperty(oe(r), n.replace(Wa, ""), "important") : e[r] = n;
	}
}
var Ka = [
	"Webkit",
	"Moz",
	"ms"
], qa = {};
function Ja(e, t) {
	let n = qa[t];
	if (n) return n;
	let r = w(t);
	if (r !== "filter" && r in e) return qa[t] = r;
	r = se(r);
	for (let n = 0; n < Ka.length; n++) {
		let i = Ka[n] + r;
		if (i in e) return qa[t] = i;
	}
	return t;
}
function Ya(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Xa = "http://www.w3.org/1999/xlink";
function Za(e, t, n, r, i, a = be(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Xa, t.slice(6, t.length)) : e.setAttributeNS(Xa, t, n) : n == null || a && !xe(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Qa(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ja(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = xe(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function $a(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function eo(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var to = /* @__PURE__ */ Symbol("_vei");
function no(e, t, n, r, i = null) {
	let a = e[to] || (e[to] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = ao(t);
		r ? $a(e, n, a[t] = lo(r, i), s) : o && (eo(e, n, o, s), a[t] = void 0);
	}
}
var ro = /(Once|Passive|Capture)$/, io = /^on:?(?:Once|Passive|Capture)$/;
function ao(e) {
	let t, n;
	for (; (n = e.match(ro)) && !io.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : oe(e.slice(2)), t];
}
var oo = 0, so = /* @__PURE__ */ Promise.resolve(), co = () => oo ||= (so.then(() => oo = 0), Date.now());
function lo(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && R(e, t, 5, a);
			}
		} else R(r, t, 5, [e]);
	};
	return n.value = e, n.attached = co(), n;
}
var uo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, fo = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? Ra(e, r, c) : t === "style" ? Ua(e, n, r) : a(t) ? o(t) || no(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : po(e, t, r, c)) ? (Qa(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Za(e, t, r, c, s, t !== "value")) : e._isVueCE && (mo(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Qa(e, w(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Za(e, t, r, c));
};
function po(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && uo(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return uo(t) && g(n) ? !1 : t in e;
}
function mo(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = w(t);
	return Array.isArray(n) ? n.some((e) => w(e) === r) : Object.keys(n).some((e) => w(e) === r);
}
var ho = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => E(t, e) : t;
};
function go(e) {
	e.target.composing = !0;
}
function _o(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var vo = /* @__PURE__ */ Symbol("_assign"), yo = /* @__PURE__ */ Symbol("_initialValue");
function bo(e, t, n) {
	return t && (e = e.trim()), n && (e = ue(e)), e;
}
var xo = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[yo] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[yo] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[vo] = ho(i);
		let a = r || i.props && i.props.type === "number";
		$a(e, t ? "change" : "input", (t) => {
			t.target.composing || e[vo](bo(e.value, n, a));
		}), (n || a) && $a(e, "change", () => {
			e.value = bo(e.value, n, a);
		}), t || ($a(e, "compositionstart", go), $a(e, "compositionend", _o), $a(e, "change", _o));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[yo];
		delete e[yo], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[vo](bo(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[vo] = ho(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ue(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, So = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], Co = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => So.some((n) => e[`${n}Key`] && !t.includes(n))
}, wo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = Co[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, To = /* @__PURE__ */ s({ patchProp: fo }, Ia), Eo;
function Do() {
	return Eo ||= Oi(To);
}
var Oo = ((...e) => {
	let t = Do().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Ao(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, ko(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function ko(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Ao(e) {
	return g(e) ? document.querySelector(e) : e;
}
// node_modules/@laravel/converse/dist/index.js
function jo(e) {
	return e.metadata === void 0 ? "complete" : e.metadata.denied === !0 ? "denied" : "error";
}
function Mo(e) {
	return e.metadata?.denied === !0 ? "denied" : e.error === void 0 ? "complete" : "error";
}
function No(e, t) {
	return Vo(Bo(Po(e)), t ?? []);
}
function Po(e) {
	return e === void 0 ? [] : Array.isArray(e) ? e : Fo(e.data).reverse();
}
function Fo(e) {
	let t = /* @__PURE__ */ new Set();
	return e.filter((e) => !t.has(e.id) && (t.add(e.id), !0));
}
function Io(e) {
	return e.status === "streaming" && e.parts.length === 0;
}
function Lo(e) {
	let t = e.parts.at(-1);
	return e.status === "streaming" ? t === void 0 || (t.type === "dynamic-tool" || t.type === "provider-tool") && t.state !== "running" : !1;
}
function Ro(e) {
	return e.replace(/([a-z\d])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_-]+/).filter((e) => e !== "").map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
}
function zo(e, t, n = []) {
	return {
		...us(e, "user"),
		content: t,
		status: "complete",
		parts: [...n, ...t === "" ? [] : [{
			type: "text",
			text: t
		}]]
	};
}
function Bo(e) {
	let t = [];
	for (let n of e ?? []) n.role === "user" ? t.push({
		...zo(n.id, os(n.content), ss(n)),
		createdAt: n.createdAt ?? null
	}) : n.role === "tool" ? qo(t, n) : n.role === "assistant" && t.push(Go(n));
	return t;
}
function Vo(e, t) {
	if (t.length === 0) return e;
	let n = [...e];
	for (let e of Ho(t)) {
		let t = e.toolCallId, r = Wo(n, t);
		if (r === -1) continue;
		let i = n[r], a = i.toolCalls.find((e) => e.id === t);
		n[r] = Jo({
			...i,
			approvals: [...i.approvals, Uo(e, a)],
			status: "awaiting_approval"
		}, (e) => e.id === t ? {
			...e,
			state: "awaiting_approval"
		} : e);
	}
	return n;
}
function Ho(e) {
	return e.filter((e) => typeof e.toolCallId == "string");
}
function Uo(e, t) {
	return {
		id: e.toolCallId,
		tool: t?.name || (e.metadata?.toolName ?? ""),
		arguments: t?.arguments ?? e.metadata?.input ?? {},
		reason: e.message ?? null
	};
}
function Wo(e, t) {
	for (let n = e.length - 1; n >= 0; n--) if (e[n].toolCalls.some((e) => e.id === t)) return n;
	return -1;
}
function Go(e) {
	let t = os(e.content), n = (e.toolCalls ?? []).map((e) => ({
		id: e.id,
		name: e.function.name,
		arguments: ls(e.function.arguments),
		result: null,
		state: "error",
		error: null
	})), r = e.parts ?? [], i = {
		...us(e.id, "assistant"),
		content: t,
		status: "complete",
		createdAt: e.createdAt ?? null,
		toolCalls: n,
		usage: e.usage === void 0 ? null : as(e.usage),
		provider: e.usage?.provider ?? null,
		model: e.usage?.model ?? null
	};
	if (r.length === 0) return {
		...i,
		parts: [...t === "" ? [] : [{
			type: "text",
			text: t
		}], ...n.map(ps)]
	};
	let a = r.flatMap((e) => e.type === "reasoning" ? [e.text] : []), o = Ko(r, n);
	return {
		...i,
		reasoning: a.join("\n\n"),
		citations: rs(o),
		parts: o
	};
}
function Ko(e, t) {
	let n = /* @__PURE__ */ new Set();
	return [...Zo(e.reduce((e, r) => {
		if (r.type === "custom" && r.name === "provider-tool") return Xo(e, r.value);
		if (r.type === "custom") return [...e, ns(r)];
		if (r.type !== "tool") return [...e, {
			type: r.type,
			text: r.text
		}];
		let i = t.find((e) => e.id === r.toolCallId);
		return i === void 0 ? e : (n.add(i.id), [...e, ps(i)]);
	}, [])), ...t.filter((e) => !n.has(e.id)).map(ps)];
}
function qo(e, t) {
	let n = t.toolCallId ?? "";
	for (let r = e.length - 1; r >= 0; r--) if (e[r].toolCalls.some((e) => e.id === n)) {
		e[r] = Jo(e[r], (e) => e.id === n ? {
			...e,
			result: os(t.content),
			state: Mo(t),
			error: t.error ?? null
		} : e);
		return;
	}
}
function Jo(e, t) {
	return {
		...e,
		toolCalls: e.toolCalls.map(t),
		parts: e.parts.map((e) => e.type === "dynamic-tool" ? ps(t(ms(e))) : e)
	};
}
var Yo = class {
	constructor(e) {
		this.step = 0, this.textSegments = /* @__PURE__ */ new Map(), this.reasoningSegments = /* @__PURE__ */ new Map(), this.partIndexes = {
			text: /* @__PURE__ */ new Map(),
			reasoning: /* @__PURE__ */ new Map()
		}, this.toolCallIndexes = /* @__PURE__ */ new Map(), this.toolCallArguments = /* @__PURE__ */ new Map(), this.message = us(e, "assistant");
	}
	apply(e) {
		switch (e.type) {
			case "RUN_ERROR":
				this.message.status = "error", this.message.error = e.message, this.settleRunningCalls();
				break;
			case "STEP_STARTED":
				this.step += 1;
				break;
			case "TEXT_MESSAGE_START":
				this.startSegment("text", e.messageId);
				break;
			case "TEXT_MESSAGE_CONTENT":
				this.appendSegment("text", e.messageId, e.delta);
				break;
			case "REASONING_MESSAGE_START":
				this.startSegment("reasoning", e.messageId);
				break;
			case "REASONING_MESSAGE_CONTENT":
				this.appendSegment("reasoning", e.messageId, e.delta);
				break;
			case "TEXT_MESSAGE_END":
				this.closeSegment("text", e.messageId);
				break;
			case "REASONING_MESSAGE_END":
				this.closeSegment("reasoning", e.messageId);
				break;
			case "TOOL_CALL_START":
				this.recordToolCall({
					id: e.toolCallId,
					name: e.toolCallName,
					arguments: {},
					result: null,
					state: "running",
					error: null
				});
				break;
			case "TOOL_CALL_ARGS":
				this.toolCallArguments.set(e.toolCallId, (this.toolCallArguments.get(e.toolCallId) ?? "") + e.delta);
				break;
			case "TOOL_CALL_END":
				this.updateToolCall(e.toolCallId, (t) => {
					t.arguments = ls(this.toolCallArguments.get(e.toolCallId));
				});
				break;
			case "TOOL_CALL_RESULT":
				this.applyToolCallResult(e);
				break;
			case "RUN_FINISHED":
				this.applyRunFinished(e);
				break;
			case "RUN_CANCELLED":
				this.message.status === "streaming" && (this.message.status = "cancelled"), this.settleRunningCalls();
				break;
			case "CUSTOM": this.applyCustom(e);
		}
		return this;
	}
	startsAnotherMessage(e) {
		if (e.type !== "TEXT_MESSAGE_START" || this.step > 0 || this.textSegments.has(e.messageId)) return !1;
		let t = [...this.textSegments.values()];
		return t.some((e) => e.text !== "") && t.every((e) => e.closed);
	}
	settleRunningCalls() {
		for (let e of this.message.toolCalls) e.state === "running" && this.updateToolCall(e.id, (e) => {
			e.state = "error";
		});
		this.message.parts = Zo(this.message.parts);
	}
	applyToolCallResult(e) {
		this.updateToolCall(e.toolCallId, (t) => {
			t.result = e.content, t.error = e.metadata?.error ?? null, t.state = jo(e);
		}, () => ({
			id: e.toolCallId,
			name: "",
			arguments: {},
			result: null,
			state: "running",
			error: null
		}));
	}
	applyRunFinished(e) {
		for (let t of e.usage ?? []) this.message.usage = hs(this.message.usage, as(t)), this.message.provider = t.provider ?? this.message.provider, this.message.model = t.model ?? this.message.model;
		let t = Ho(e.outcome?.interrupts ?? []);
		if (t.length === 0) this.message.status === "streaming" && (this.message.status = "complete");
		else {
			this.message.approvals = t.map((e) => Uo(e, this.toolCallFor(e.toolCallId))), this.message.status = "awaiting_approval";
			for (let e of this.message.approvals) this.updateToolCall(e.id, (e) => {
				e.state = "awaiting_approval";
			});
		}
	}
	applyCustom(e) {
		if (e.name === "provider-tool") {
			this.message.parts = Xo(this.message.parts, e.value);
			return;
		}
		let t = ns(e);
		t.type === "source-url" ? (this.message.parts = [...this.message.parts, t], this.message.citations = rs(this.message.parts)) : this.recordDataPart(t);
	}
	segmentsFor(e) {
		return e === "text" ? this.textSegments : this.reasoningSegments;
	}
	startSegment(e, t) {
		let n = this.segmentsFor(e), r = n.get(t);
		if (r !== void 0) return r;
		let i = {
			step: this.step,
			text: "",
			closed: !1
		};
		return n.set(t, i), i;
	}
	closeSegment(e, t) {
		let n = this.segmentsFor(e).get(t);
		n !== void 0 && (n.closed = !0);
	}
	openSegment(e, t) {
		let n = this.segmentsFor(e), r = n.get(t);
		if (r === void 0 || !r.closed) return this.startSegment(e, t);
		let i = {
			step: r.step,
			text: "",
			closed: !1
		};
		return n.set(t, i), i;
	}
	appendSegment(e, t, n) {
		let r = this.segmentsFor(e), i = this.openSegment(e, t), a = i.text === "" && n !== "", o = this.hasPartForStep(e, i.step);
		i.text += n, a && !o && (this.partIndexes[e].set(i.step, this.message.parts.length), this.message.parts = [...this.message.parts, {
			type: e,
			text: ""
		}]), e === "text" ? this.message.content = fs(r) : this.message.reasoning = fs(r), this.updatePartForStep(e, i.step, ds(r, i.step));
	}
	hasPartForStep(e, t) {
		return this.partIndexes[e].has(t);
	}
	updatePartForStep(e, t, n) {
		let r = this.partIndexes[e].get(t);
		if (r === void 0 || this.message.parts[r]?.type !== e) return;
		let i = [...this.message.parts];
		i[r] = {
			type: e,
			text: n
		}, this.message.parts = i;
	}
	recordToolCall(e) {
		this.toolCallIndexes.has(e.id) || (this.toolCallIndexes.set(e.id, this.message.parts.length), this.message.parts = [...this.message.parts, ps(e)], this.deriveToolCalls());
	}
	updateToolCall(e, t, n) {
		!this.toolCallIndexes.has(e) && n !== void 0 && this.recordToolCall(n());
		let r = this.toolCallIndexes.get(e);
		if (r === void 0) return;
		let i = [...this.message.parts], a = ms(i[r]);
		t(a), i[r] = ps(a), this.message.parts = i, this.deriveToolCalls();
	}
	toolCallFor(e) {
		return this.message.toolCalls.find((t) => t.id === e);
	}
	deriveToolCalls() {
		this.message.toolCalls = this.message.parts.filter((e) => e.type === "dynamic-tool").map(ms);
	}
	recordDataPart(e) {
		let t = e.id === null ? -1 : this.message.parts.findIndex((t) => t.type === e.type && t.id === e.id);
		if (t === -1) {
			this.message.parts = [...this.message.parts, e];
			return;
		}
		let n = [...this.message.parts];
		n[t] = e, this.message.parts = n;
	}
};
function Xo(e, t) {
	let n = e.find((e) => e.type === "provider-tool" && e.id === t.itemId);
	return n === void 0 ? [...e, Qo(t)] : e.map((e) => e === n ? Qo(t, n) : e);
}
function Zo(e) {
	return e.map((e) => e.type === "provider-tool" && e.state === "running" ? {
		...e,
		state: "error"
	} : e);
}
function Qo(e, t) {
	return {
		type: "provider-tool",
		id: e.itemId,
		provider: e.provider,
		toolName: t?.toolName ?? $o(e),
		state: es(e),
		data: e.data
	};
}
function $o(e) {
	return typeof e.data.name == "string" ? e.data.name : e.type.replace(/_call$/, "");
}
function es(e) {
	return ts(e) ? "error" : e.status === "result_received" || e.status === "completed" && e.type !== "server_tool_use" ? "complete" : "running";
}
function ts(e) {
	if (e.data.status === "failed") return !0;
	let t = e.data.content;
	return typeof t?.type == "string" && t.type.endsWith("_error");
}
function ns(e) {
	return e.name === "citation" ? {
		type: "source-url",
		sourceId: String(e.value.url ?? ""),
		url: String(e.value.url ?? ""),
		title: e.value.title ?? null
	} : {
		type: `data-${e.name}`,
		id: typeof e.value.id == "string" ? e.value.id : null,
		data: e.value
	};
}
function rs(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) r.type !== "source-url" || t.has(r.url) || (t.add(r.url), n.push({
		title: r.title,
		url: r.url,
		host: is(r.url)
	}));
	return n;
}
function is(e) {
	try {
		return new URL(e).hostname.replace(/^www\./, "");
	} catch {
		return e;
	}
}
function as(e) {
	return {
		inputTokens: e.inputTokens ?? null,
		outputTokens: e.outputTokens ?? null,
		totalTokens: e.totalTokens ?? null
	};
}
function os(e) {
	return typeof e == "string" ? e : Array.isArray(e) ? e.filter((e) => e.type === "text").map((e) => e.text ?? "").join("") : "";
}
function ss(e) {
	if (!Array.isArray(e.content)) return [];
	let t = [];
	for (let n of e.content) {
		let e = n.source;
		n.type !== "text" && e != null && t.push({
			type: "file",
			filename: n.metadata?.filename ?? "",
			mediaType: e.mimeType ?? null,
			url: e.type === "url" ? e.value : cs(e)
		});
	}
	return t;
}
function cs(e) {
	return e.mimeType ? `data:${e.mimeType};base64,${e.value}` : null;
}
function ls(e) {
	if (e === void 0 || e.trim() === "") return {};
	try {
		let t = JSON.parse(e);
		return typeof t == "object" && t ? t : {};
	} catch {
		return {};
	}
}
function us(e, t) {
	return {
		id: e,
		key: e,
		role: t,
		content: "",
		reasoning: "",
		status: t === "user" ? "complete" : "streaming",
		toolCalls: [],
		approvals: [],
		citations: [],
		usage: null,
		error: null,
		provider: null,
		model: null,
		createdAt: null,
		parts: []
	};
}
function ds(e, t) {
	return [...e.values()].filter((e) => e.step === t).map((e) => e.text).join("");
}
function fs(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.values()) t.set(n.step, (t.get(n.step) ?? "") + n.text);
	return [...t.values()].filter((e) => e.trim() !== "").join("\n\n");
}
function ps(e) {
	return {
		type: "dynamic-tool",
		toolName: e.name,
		toolCallId: e.id,
		state: e.state,
		input: e.arguments,
		output: e.result,
		errorText: e.error
	};
}
function ms(e) {
	return {
		id: e.toolCallId,
		name: e.toolName,
		arguments: e.input,
		result: e.output,
		state: e.state,
		error: e.errorText
	};
}
function hs(e, t) {
	return e ? {
		inputTokens: (e.inputTokens ?? 0) + (t.inputTokens ?? 0),
		outputTokens: (e.outputTokens ?? 0) + (t.outputTokens ?? 0),
		totalTokens: (e.totalTokens ?? 0) + (t.totalTokens ?? 0)
	} : t;
}
var gs = class extends Error {
	constructor(e, t, n = {}, r = [], i = "", a = null, o = null) {
		super(e), this.status = t, this.errors = n, this.approvals = r, this.body = i, this.code = a, this.retryAfter = o, this.name = "ChatRequestError";
	}
	get isApprovalMismatch() {
		return this.code === "approval_mismatch";
	}
}, _s = class extends Error {
	constructor(e, t, n) {
		super("The chat thread is already answering another turn."), this.threadId = e, this.runId = t, this.offset = n, this.name = "ChatThreadBusyError";
	}
}, vs = class extends Error {
	constructor(e, t = null) {
		super("The chat stream stopped responding."), this.attempts = e, this.reason = t, this.name = "ChatStreamStalledError";
	}
}, ys = class extends Error {
	constructor(e) {
		super(`The chat stream sent nothing for ${e}ms.`), this.timeout = e, this.name = "SseStreamIdleError";
	}
};
function bs(e) {
	let t = `The chat endpoint failed with status ${e.status}.`, n = Number(e.retryAfter), r = e.retryAfter && Number.isFinite(n) && n > 0 ? n : null;
	try {
		let n = JSON.parse(e.body);
		return new gs(n.message || t, e.status, n.errors ?? {}, n.approvals ?? [], e.body, typeof n.code == "string" ? n.code : null, typeof n.retryAfter == "number" ? n.retryAfter : r);
	} catch {
		return new gs(t, e.status, {}, [], e.body, null, r);
	}
}
var xs = class extends Error {
	constructor(e, t) {
		super(t || `The stream request failed with status ${e}.`), this.status = e, this.body = t, this.name = "StreamResponseError";
	}
};
function Ss(e) {
	return e instanceof xs;
}
var Cs = async ({ url: e, method: t = "POST", body: n, signal: r, headers: i, credentials: a, csrfToken: o, csrf: s, onEvent: c, onResponse: l, onParseError: u }) => {
	let d = await fetch(e, ws({
		method: t,
		accept: "text/event-stream",
		body: t === "GET" ? void 0 : n ?? {},
		signal: r,
		headers: i,
		credentials: a,
		csrfToken: o,
		csrf: s
	}));
	if (!d.ok) throw new xs(d.status, await d.text());
	if (!d.body) throw Error("The stream response has no body to read.");
	let f = d.headers.get("Content-Type") ?? "";
	if (!f.includes("text/event-stream")) throw Error(`Expected a text/event-stream response, received "${f}".`);
	l?.(d), await Ds(d.body, (e) => {
		if (r.aborted) return !1;
		let t;
		try {
			t = JSON.parse(e.data);
		} catch (t) {
			return u?.(t, e.data), !0;
		}
		return c(t, e), !0;
	}), r.throwIfAborted();
};
function ws({ method: e, accept: t, body: n, signal: r, headers: i, credentials: a, csrfToken: o, csrf: s = Es }) {
	let c = {
		method: e,
		signal: r,
		credentials: a ?? "same-origin",
		headers: {
			...n === void 0 || Ts(n) ? {} : { "Content-Type": "application/json" },
			Accept: t,
			...s({ csrfToken: o }),
			...i
		}
	};
	return n !== void 0 && (c.body = Ts(n) ? n : JSON.stringify(n)), c;
}
function Ts(e) {
	return typeof FormData < "u" && e instanceof FormData;
}
function Es({ csrfToken: e } = {}) {
	if (e) return { "X-CSRF-TOKEN": e };
	if (typeof document > "u") return {};
	let t = document.querySelector("meta[name=\"csrf-token\"]")?.getAttribute("content");
	if (t) return { "X-CSRF-TOKEN": t };
	let n = document.cookie.split(";").map((e) => e.trim()).find((e) => e.startsWith("XSRF-TOKEN="));
	return n ? { "X-XSRF-TOKEN": decodeURIComponent(n.slice(11)) } : {};
}
async function Ds(e, t) {
	let n = e.getReader(), r = new TextDecoder(), i = "", a = "", o = null;
	try {
		for (;;) {
			let { done: e, value: s } = await n.read();
			if (e) return;
			i += a + r.decode(s, { stream: !0 }), a = "", i.endsWith("\r") && (i = i.slice(0, -1), a = "\r"), i = i.replace(/\r\n?/g, "\n");
			let c = i.indexOf("\n\n");
			for (; c !== -1;) {
				let e = Os(i.slice(0, c));
				if (i = i.slice(c + 2), o = e.id ?? o, e.data !== null && !t({
					event: e.event,
					id: o,
					data: e.data
				})) {
					n.cancel().catch(() => void 0);
					return;
				}
				c = i.indexOf("\n\n");
			}
		}
	} catch (e) {
		throw n.cancel(e).catch(() => void 0), e;
	} finally {
		n.releaseLock();
	}
}
function Os(e) {
	let t = [], n = null, r;
	for (let i of e.split("\n")) {
		if (i === "" || i.startsWith(":")) continue;
		let e = i.indexOf(":"), a = e === -1 ? i : i.slice(0, e), o = e === -1 ? "" : i.slice(e + 1).replace(/^ /, "");
		a === "data" ? t.push(o) : a === "event" ? n = o : a === "id" && !o.includes("\0") && (r = o);
	}
	return {
		event: n,
		id: r,
		data: t.length === 0 ? null : t.join("\n")
	};
}
var ks = class {
	constructor(e, t, n) {
		this.onChange = n, this.session = e === null || typeof t != "number" ? null : {
			threadId: e,
			offset: t
		};
	}
	current() {
		return this.session;
	}
	begin(e, t) {
		return this.session?.threadId === e || (this.session = {
			threadId: e,
			offset: t
		}, this.onChange(this.session)), this.session;
	}
	advance(e) {
		let t = As(e);
		t !== null && this.catchUp(t);
	}
	restartAt(e) {
		let t = As(e);
		this.session !== null && t !== null && this.moveTo(this.session, t);
	}
	catchUp(e) {
		this.session === null || e <= this.session.offset || this.moveTo(this.session, e);
	}
	clear() {
		this.session !== null && (this.session = null, this.onChange(null));
	}
	moveTo(e, t) {
		this.session = {
			threadId: e.threadId,
			offset: t
		}, this.onChange(this.session);
	}
};
function As(e) {
	return js(e?.id);
}
function js(e) {
	let t = typeof e == "string" && e !== "" ? Number(e) : e;
	return typeof t != "number" || !Number.isInteger(t) ? null : t;
}
var Ms = 5, Ns = 250, Ps = ":thread", Fs = "/stream";
function Is(e, t = {}) {
	let n = () => typeof e == "function" ? e() : e;
	return {
		...t,
		url: () => n().endpoint,
		streamUrl: (e) => Rs(n(), e)
	};
}
function Ls({ url: e, streamUrl: t, read: n, csrf: r, isResponseFailure: i = Ss, onOffset: a, headers: o, credentials: s, csrfToken: c, idleAttempts: l = Ms, readIdleTimeout: u }) {
	let d = 0, f = () => ({
		headers: typeof o == "function" ? o() : o,
		credentials: typeof s == "function" ? s() : s,
		csrfToken: typeof c == "function" ? c() : c
	}), p = (e) => i(e), m = async (e, i, o) => {
		let s = null, c = null, l = !1, d = !1, m = null, h = null, g = (t, n, r) => {
			d = !0, o.onEvent(t, n), i.offset = r, l = !0, a?.({
				threadId: e,
				offset: r
			}), d = !1;
		};
		try {
			await n({
				url: Js(t(e), i.offset, i.bounded),
				method: "GET",
				signal: o.signal,
				...f(),
				csrf: r,
				readIdleTimeout: u,
				onEvent: (e, t) => {
					if (Gs(e, t)) {
						s = Ks(e), c = qs(e);
						return;
					}
					let n = As(t);
					if (n === null) throw Error("A resumable chat stream frame is missing its SSE id.");
					e.type !== "MESSAGES_SNAPSHOT" && n <= i.offset && n !== h || (h = e.type === "MESSAGES_SNAPSHOT" ? n : null, g(e, t, n));
				}
			});
		} catch (e) {
			if (o.signal.aborted || d) throw e;
			if (!Xs(e, p)) throw p(e) ? bs(e) : e;
			m = e;
		}
		return s === null ? {
			kind: "incomplete",
			progressed: l,
			failure: m
		} : {
			kind: "caught-up",
			position: s,
			poll: c
		};
	}, h = async (e, t, n) => {
		let r = {
			offset: t,
			bounded: !0
		}, i = 0, o = 0;
		for (;;) {
			n.signal.throwIfAborted();
			let t = d, s = await m(e, r, n);
			if (s.kind === "incomplete") {
				if (o = s.progressed ? 0 : o + 1, o > l) throw new vs(o, s.failure);
				await Zs(s.progressed ? 0 : i, n.signal), i = s.progressed ? 1 : i + 1;
			} else {
				if (o = 0, i = 0, s.position.offset > r.offset && (r.offset = s.position.offset, a?.({
					threadId: e,
					offset: r.offset
				})), n.onUpToDate?.({
					offset: r.offset,
					live: s.position.live
				}), !s.position.live && d === t) return;
				s.poll === null ? (r.bounded || await Qs(Math.floor(Math.random() * Ns), n.signal), r.bounded = !1) : await Qs(s.poll, n.signal);
			}
		}
	}, g = async (t) => {
		try {
			return await Vs({
				url: typeof e == "function" ? e() : e,
				body: t.body,
				files: t.files,
				signal: t.signal,
				...f(),
				csrf: r
			});
		} catch (e) {
			throw Bs(e) ?? e;
		} finally {
			d += 1;
		}
	};
	return g.cancel = async ({ threadId: e, runId: n }) => {
		let i = await fetch(zs(t(e), n), ws({
			method: "POST",
			accept: "application/json",
			...f(),
			csrf: r
		}));
		if (!i.ok) throw bs({
			status: i.status,
			body: await i.text()
		});
	}, g.fetchFile = (e) => fetch(e.url, ws({
		method: "GET",
		accept: "*/*",
		signal: e.signal,
		...f(),
		csrf: r
	})), g.attach = (e) => h(e.threadId, e.offset, e), g;
}
function Rs(e, t) {
	let n = e.streamEndpoint;
	if (typeof n != "string" || n === "") throw Error("The chat payload does not carry a stream endpoint to resume from.");
	return n.replace(Ps, encodeURIComponent(t));
}
function zs(e, t) {
	return Ys(e, (e) => {
		if (!e.pathname.endsWith(Fs)) throw Error("The chat stream route is not one a cancel route can be derived from.");
		e.pathname = `${e.pathname.slice(0, -7)}/runs/${encodeURIComponent(t)}/cancel`, e.search = "";
	});
}
function Bs(e) {
	if (!(e instanceof gs) || e.status !== 409) return null;
	let t;
	try {
		t = JSON.parse(e.body);
	} catch {
		return null;
	}
	if (!$s(t) || typeof t.threadId != "string" || typeof t.runId != "string") return null;
	let n = js(t.offset);
	return n === null ? null : new _s(t.threadId, t.runId, n);
}
async function Vs({ url: e, body: t, files: n, signal: r, headers: i, credentials: a, csrfToken: o, csrf: s }) {
	let c = await fetch(e, ws({
		method: "POST",
		accept: "application/json",
		body: n.length > 0 ? Hs(t, n) : t,
		signal: r,
		headers: i,
		credentials: a,
		csrfToken: o,
		csrf: s
	}));
	if (!c.ok) throw bs({
		status: c.status,
		body: await c.text(),
		retryAfter: c.headers.get("Retry-After")
	});
	return Ws(await c.json());
}
function Hs(e, t) {
	let n = new FormData();
	Us(n, e);
	for (let e of t) n.append("files[]", e, e.name || "file");
	return n;
}
function Us(e, t, n = "") {
	if (t != null) {
		if (typeof t == "boolean") e.append(n, t ? "1" : "0");
		else if (typeof t != "object") e.append(n, String(t));
		else for (let [r, i] of Object.entries(t)) Us(e, i, n === "" ? r : `${n}[${r}]`);
	}
}
function Ws(e) {
	if (!$s(e) || typeof e.threadId != "string" || typeof e.runId != "string") throw Error("The chat endpoint did not return an accepted turn.");
	let t = js(e.offset);
	if (t === null) throw Error("The chat endpoint returned an accepted turn without an offset.");
	return {
		threadId: e.threadId,
		runId: e.runId,
		offset: t
	};
}
function Gs(e, t) {
	return t.event === "converse-stream-end";
}
function Ks(e) {
	let t = e, n = $s(t) ? js(t.offset) : null;
	if (!$s(t) || t.reason !== "up-to-date" || n === null || typeof t.live != "boolean") throw Error("The chat stream sent an invalid converse-stream-end sentinel.");
	return {
		offset: n,
		live: t.live
	};
}
function qs(e) {
	let t = e.poll;
	return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : null;
}
function Js(e, t, n) {
	return Ys(e, (e) => {
		e.searchParams.set("offset", String(t)), e.searchParams.set("follow", n ? "0" : "1");
	});
}
function Ys(e, t) {
	let n = /^[a-z][a-z0-9+.-]*:/i.test(e), r = new URL(e, "http://localhost");
	return t(r), n ? r.toString() : `${r.pathname}${r.search}${r.hash}`;
}
function Xs(e, t) {
	return e instanceof TypeError || e instanceof ys ? !0 : t(e) ? e.status === 408 || e.status === 425 || e.status === 429 || e.status >= 500 : !1;
}
async function Zs(e, t) {
	let n = Math.min(8e3, 250 * 2 ** e);
	await Qs(Math.min(8e3, n + Math.floor(Math.random() * n * .25)), t);
}
function Qs(e, t) {
	return new Promise((n, r) => {
		t.throwIfAborted();
		let i = () => {
			clearTimeout(a), r(t.reason);
		}, a = setTimeout(() => {
			t.removeEventListener("abort", i), n();
		}, e);
		t.addEventListener("abort", i, { once: !0 });
	});
}
function $s(e) {
	return typeof e == "object" && !!e;
}
var ec = 5e3, tc = 45e3, nc = "X-Converse-Follow-Window-Milliseconds";
function rc(e) {
	return async ({ url: t, method: n, body: r, signal: i, headers: a, credentials: o, csrfToken: s, csrf: c, readIdleTimeout: l, onEvent: u, onResponse: d, onParseError: f }) => {
		let p = new AbortController(), m = l ?? tc, h, g, _ = () => {
			clearTimeout(h), h = setTimeout(() => {
				g?.(new ys(m)), p.abort();
			}, m);
		}, v = () => p.abort(i.reason);
		i.aborted ? v() : i.addEventListener("abort", v, { once: !0 });
		let y = new Promise((e, t) => {
			g = t;
		});
		return _(), Promise.race([e({
			url: t,
			method: n,
			body: r,
			signal: p.signal,
			headers: a,
			credentials: o,
			csrfToken: s,
			csrf: c,
			onParseError: f,
			onResponse: (e) => {
				m = l ?? ic(e.headers), _(), d?.(e);
			},
			onEvent: (e, t) => {
				_(), u(e, t);
			}
		}), y]).catch((e) => {
			throw p.abort(e), e;
		}).finally(() => {
			clearTimeout(h), i.removeEventListener("abort", v);
		});
	};
}
function ic(e) {
	let t = Number(e.get(nc));
	return Number.isFinite(t) && t > 0 ? t + ec : tc;
}
function ac(e) {
	let t = rc(e.read), n = (n, r = {}) => Ls({
		...Is(n, r),
		read: t,
		csrf: e.csrf,
		isResponseFailure: e.isResponseFailure
	});
	return {
		resumableConnection: n,
		connectionFor: (e, t = {}) => n(e, t)
	};
}
var oc = ac({
	read: Cs,
	csrf: Es,
	isResponseFailure: Ss
}), sc = oc.resumableConnection;
oc.connectionFor;
function cc(e, t) {
	lc(t());
	let n = sc(e, {
		headers: () => t().headers,
		credentials: () => t().credentials,
		csrfToken: () => t().csrfToken
	}), r = () => {
		let e = t();
		return lc(e), e.connection ?? n;
	}, i = (e) => r()(e);
	return Object.defineProperty(i, "attach", { get: () => {
		let e = r().attach;
		return e === void 0 ? void 0 : (t) => e(t);
	} }), Object.defineProperty(i, "cancel", { get: () => {
		let e = r().cancel;
		return e === void 0 ? void 0 : (t) => e(t);
	} }), Object.defineProperty(i, "fetchFile", { get: () => {
		let e = r().fetchFile;
		return e === void 0 ? void 0 : (t) => e(t);
	} }), i;
}
function lc(e) {
	if (e.connection === void 0) return;
	let t = [
		"headers",
		"credentials",
		"csrfToken"
	].filter((t) => e[t] !== void 0);
	if (t.length > 0) throw Error(`A chat given its own [connection] never reads [${t.join(", ")}]. Pass them to the connection instead.`);
}
function uc(e, { threadId: t }) {
	return {
		...dc(e),
		threadId: t
	};
}
function dc(e) {
	return "decisions" in e ? {
		messages: [],
		resume: fc(e.decisions)
	} : { messages: [{
		id: e.messageId,
		role: "user",
		content: e.message
	}] };
}
function fc(e) {
	return Object.entries(e).map(([e, t]) => ({
		interruptId: e,
		status: "resolved",
		payload: { approved: t.action === "approve" }
	}));
}
function pc(e) {
	return "files" in e ? e.files : [];
}
function mc(e) {
	return e.map((e) => ({
		part: {
			type: "file",
			filename: e.name,
			mediaType: e.type || null,
			url: URL.createObjectURL(e)
		},
		file: () => Promise.resolve(e)
	}));
}
function hc(e) {
	for (let t of e) URL.revokeObjectURL(t.part.url);
}
function gc(e, t = vc) {
	return e.filter(_c).map((e) => ({
		part: e,
		file: yc(e, t)
	}));
}
function _c(e) {
	return e.type === "file" && e.url !== null;
}
function vc({ url: e, signal: t }) {
	return fetch(e, {
		credentials: "same-origin",
		signal: t
	});
}
function yc(e, t) {
	let n = null;
	return (r) => (n === null && (n = bc(e, t, r), n.catch(() => {
		n = null;
	})), n);
}
async function bc(e, t, n) {
	let r = await t({
		url: e.url,
		signal: n
	});
	if (!r.ok) throw Error(`The chat could not fetch "${e.filename}" again.`);
	let i = await r.blob();
	return new File([i], e.filename, { type: e.mediaType ?? i.type });
}
var xc = class {
	constructor(e) {
		this.config = e, this.turns = [], this.snapshot = null, this.answered = /* @__PURE__ */ new Set(), this.overrides = /* @__PURE__ */ new Map(), this.resolved = /* @__PURE__ */ new Map(), this.continuations = /* @__PURE__ */ new WeakMap(), this.renderedSource = null, this.keys = /* @__PURE__ */ new Map();
	}
	openTurn(e = []) {
		let t = {
			messages: [],
			uploads: e
		};
		return this.turns = [...this.turns, t], t;
	}
	discardTurn(e) {
		this.turns = this.turns.filter((t) => t !== e), this.releaseTurn(e);
	}
	releaseTurn(e) {
		hc(e.uploads), e.uploads = [];
	}
	releaseStored(e, t) {
		for (let n of this.turns) {
			let r = n.messages.find((e) => e.role === "user");
			r !== void 0 && e.has(r.id) && !t.includes(n) && this.releaseTurn(n);
		}
	}
	discardIfEmpty(e) {
		e.messages.length === 0 && this.discardTurn(e);
	}
	moveToEnd(e) {
		this.turns = [...this.turns.filter((t) => t !== e), e];
	}
	discardStoppedAnswers() {
		for (let e of this.turns) e.messages = e.messages.filter((e) => e.role !== "assistant" || e.status !== "cancelled" && e.status !== "error");
	}
	stored(e = this.config.history?.()) {
		let t = e ?? this.renderSource();
		return this.snapshot === null ? t : [...wc(t, this.snapshot), ...this.snapshot];
	}
	renderSource() {
		let { messages: e, interrupts: t } = this.config.source(), n = this.renderedSource;
		return n !== null && n.messages === e && n.interrupts === t ? n.rendered : (this.renderedSource = {
			messages: e,
			interrupts: t,
			rendered: No(e, t)
		}, n !== null && this.carryContinuations(n.rendered, this.renderedSource.rendered), this.renderedSource.rendered);
	}
	carryContinuations(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let t of e) {
			let e = this.continuations.get(t);
			e !== void 0 && n.set(t.id, e);
		}
		for (let e of t) {
			let t = n.get(e.id);
			t !== void 0 && e.status === "awaiting_approval" && this.continuations.set(e, t);
		}
	}
	messages(e, t = [], n = []) {
		let r = this.stored(e), i = new Set(r.map((e) => e.id));
		this.releaseStored(i, n);
		let a = this.turns.filter((e) => !e.messages.some((e) => i.has(e.id))).flatMap((e) => e.messages), o = new Set([...r, ...a].map((e) => this.continuations.get(e)));
		return [...r, ...a.filter((e) => !o.has(e))].map((e) => this.withKey(this.renderContinued(e, t.includes(e) ? { ...e } : e)));
	}
	adoptStoredId(e, t) {
		let n = this.everyMessage().find((n) => n !== e && n.id === t);
		e.id = t, this.keys.set(t, this.keys.get(t) ?? n?.key ?? e.key);
	}
	continueStored(e) {
		let t = this.everyMessage().find((t) => t !== e && t.id === e.id && t.status === "awaiting_approval");
		for (let n = t && this.continuations.get(t); n !== void 0 && n !== e; n = this.continuations.get(n)) t = n;
		t !== void 0 && (this.continuations.set(t, e), this.answered.delete(e.id));
	}
	carries(e) {
		return this.everyMessage().some((t) => e.includes(t.id));
	}
	carriesToolCall(e, t) {
		return this.everyMessage(t).some((t) => t.toolCalls.some((t) => t.id === e));
	}
	everyMessage(e) {
		let t = this.turns.filter((t) => t !== e);
		return [...this.stored(), ...t.flatMap((e) => e.messages)];
	}
	adoptSnapshot(e, t) {
		this.snapshot = Bo(e), this.answered.clear(), this.overrides.clear(), this.resolved.clear(), this.continuations = /* @__PURE__ */ new WeakMap();
		let n = new Set(t);
		for (let e of this.turns.filter((e) => !n.has(e))) this.releaseTurn(e);
		this.turns = this.turns.filter((e) => n.has(e));
	}
	hasSnapshot() {
		return this.snapshot !== null;
	}
	closeSnapshot(e) {
		this.snapshot !== null && (this.snapshot = Vo(this.snapshot, e));
	}
	markAnswered(e) {
		this.answered.add(e), this.overrides.delete(e);
	}
	unmarkAnswered(e) {
		this.answered.delete(e);
	}
	restoreApprovals(e, t) {
		this.answered.delete(e), this.overrides.set(e, t);
	}
	recordResolvedCall(e) {
		this.resolved.set(e.toolCallId, {
			result: e.content,
			error: e.metadata?.error ?? null,
			state: jo(e)
		});
		let t = this.everyMessage().find((t) => t.toolCalls.some((t) => t.id === e.toolCallId));
		t !== void 0 && !this.overrides.has(t.id) && this.answered.add(t.id);
	}
	forget() {
		for (let e of this.turns) this.releaseTurn(e);
		this.turns = [], this.snapshot = null, this.answered.clear(), this.overrides.clear(), this.resolved.clear(), this.continuations = /* @__PURE__ */ new WeakMap(), this.keys.clear();
	}
	renderContinued(e, t) {
		let n = this.continuations.get(e), r = this.render(t);
		return n === void 0 ? r : Sc(r, this.continued(n));
	}
	continued(e) {
		let t = this.continuations.get(e);
		return t === void 0 ? this.render(e) : Sc(this.render(e), this.continued(t));
	}
	withKey(e) {
		let t = this.keys.get(e.id);
		return t === void 0 || t === e.key ? e : {
			...e,
			key: t
		};
	}
	render(e) {
		return this.withResolvedCalls(this.withApprovals(e));
	}
	withApprovals(e) {
		let t = this.overrides.get(e.id);
		return t === void 0 ? e.approvals.length === 0 || !this.answered.has(e.id) ? e : Jo({
			...e,
			approvals: [],
			status: "approval_responded"
		}, (e) => e.state === "awaiting_approval" ? {
			...e,
			state: "approval_responded"
		} : e) : {
			...e,
			approvals: t,
			status: "awaiting_approval"
		};
	}
	withResolvedCalls(e) {
		return this.resolved.size === 0 || !e.toolCalls.some((e) => this.resolved.has(e.id)) ? e : Jo(e, (e) => {
			let t = this.resolved.get(e.id);
			return t === void 0 ? e : {
				...e,
				...t
			};
		});
	}
};
function Sc(e, t) {
	return {
		...t,
		content: Cc(e.content, t.content),
		reasoning: Cc(e.reasoning, t.reasoning),
		toolCalls: [...e.toolCalls, ...t.toolCalls],
		citations: [...e.citations, ...t.citations],
		createdAt: e.createdAt ?? t.createdAt,
		parts: [...e.parts, ...t.parts]
	};
}
function Cc(e, t) {
	return [e, t].filter((e) => e.trim() !== "").join("\n\n");
}
function wc(e, t) {
	let n = new Set(t.map((e) => e.id)), r = e.findIndex((e) => n.has(e.id));
	return r === -1 ? [] : e.slice(0, r);
}
function Tc(e) {
	for (let t = e.length - 1; t >= 0; t--) if (e[t].status === "awaiting_approval") return e[t];
	return null;
}
var Ec = [
	"RUN_FINISHED",
	"RUN_ERROR",
	"RUN_CANCELLED"
], Dc = [
	"TEXT_MESSAGE_CONTENT",
	"REASONING_MESSAGE_CONTENT",
	"TOOL_CALL_ARGS"
];
function Oc(e) {
	return Dc.includes(e.type);
}
var kc = 250, Ac = class {
	constructor(e) {
		this.config = e, this.listeners = /* @__PURE__ */ new Set(), this.status = "ready", this.error = null, this.errorCode = null, this.validationErrors = {}, this.rateLimitWait = null, this.revision = 0, this.active = null, this.observed = null, this.follower = null, this.lastSettledRunId = null, this.mounted = !1, this.notifying = !1, this.snapshot = null, this.snapshotKey = [], this.decisions = {}, this.pending = [], this.lastRun = null, this.sequence = 0, this.storeId = Math.random().toString(36).slice(2, 10), this.cancelling = null, this.transcript = new xc(e), this.serverThreadId = e.source().threadId ?? null, this.session = new ks(this.serverThreadId, e.source().offset, (t) => {
			this.revision += 1, e.onSessionChange?.(t);
		});
		let t = this.session.current();
		this.threadId = t?.threadId ?? this.serverThreadId, this.status = t === null ? "ready" : "resuming", this.getState = this.getState.bind(this), this.subscribe = this.subscribe.bind(this), this.syncSource = this.syncSource.bind(this), this.mount = this.mount.bind(this), this.send = this.send.bind(this), this.respond = this.respond.bind(this), this.approve = this.approve.bind(this), this.reject = this.reject.bind(this), this.retry = this.retry.bind(this), this.attach = this.attach.bind(this), this.sync = this.sync.bind(this), this.cancel = this.cancel.bind(this), this.detach = this.detach.bind(this), this.clearError = this.clearError.bind(this);
	}
	getState() {
		let e = this.config.source(), t = this.config.history?.(), n = [
			this.revision,
			e.threadId,
			e.messages,
			e.interrupts,
			e.transcriptPath,
			e.capabilities,
			e.attachments,
			t
		];
		if (this.snapshot !== null && n.every((e, t) => Object.is(e, this.snapshotKey[t]))) return this.snapshot;
		let r = this.messages(t), i = e.transcriptPath ?? null, a = this.status === "resuming" ? [] : Tc(r)?.approvals ?? [];
		return this.snapshotKey = n, this.snapshot = {
			messages: r,
			threadId: this.threadId,
			session: this.session.current(),
			status: this.status,
			streaming: this.isStreaming(),
			busy: this.isBusy(),
			error: this.error,
			errorCode: this.errorCode,
			validationErrors: this.validationErrors,
			waitingUntil: this.rateLimitWait?.until ?? null,
			waitingSeconds: this.waitingSeconds(),
			pendingApprovals: a,
			decisions: this.decisionsFor(a),
			queued: this.pending.flatMap(({ fields: e }) => "message" in e ? [{
				id: e.messageId,
				content: e.message,
				files: e.files.map((e) => e.part)
			}] : []),
			can: this.abilities(r),
			infiniteScrollProps: i === null ? null : {
				data: i,
				reverse: !0,
				buffer: kc,
				preserveUrl: !0
			},
			attachments: e.attachments ?? null
		}, this.snapshot;
	}
	subscribe(e) {
		return this.listeners.add(e), () => {
			this.listeners.delete(e);
		};
	}
	syncSource() {
		let e = this.config.source().threadId ?? null;
		e !== this.serverThreadId && (this.serverThreadId = e, e !== this.threadId && (this.detach(), this.forgetLocalState(), this.threadId = e, this.notify(), this.mounted && this.attach()));
	}
	mount() {
		return typeof window < "u" && (this.mounted = !0, this.attach()), () => {
			this.mounted = !1, this.detach();
		};
	}
	async send(e, { files: t = [] } = {}) {
		let n = e.trim();
		if (n === "" && t.length === 0) return !1;
		let r = mc(t), i = this.localId("user"), a = this.transcript.openTurn(r);
		a.messages = [zo(i, n, r.map((e) => e.part))];
		let o = {
			message: n,
			messageId: i,
			files: r
		};
		if (!this.isBusy() && this.pending.length === 0 && this.rateLimitWait === null) return this.notify(), this.run(o, a);
		if (!this.isBusy()) return this.pending = [...this.pending, {
			turn: a,
			fields: o,
			options: {}
		}], this.rateLimitWait === null ? this.clearError() : this.notify(), !0;
		let s = this.queueBehavior();
		return s === "drop" ? (this.transcript.discardTurn(a), this.notify(), !1) : (this.pending = [...this.pending, {
			turn: a,
			fields: o,
			options: {}
		}], this.notify(), s === "interrupt" && await this.cancel(), !0);
	}
	async respond(e) {
		if (this.isBusy() || Object.keys(e).length === 0) return;
		let t = Tc(this.messages());
		this.decisions = {};
		let n = t?.approvals ?? [];
		t !== null && this.transcript.markAnswered(t.id), await this.run({ decisions: e }, this.transcript.openTurn(), {
			respondingTo: t?.id,
			resolving: n.map((e) => e.id)
		});
	}
	approve(e) {
		return this.decide(e, { action: "approve" });
	}
	reject(e) {
		return this.decide(e, { action: "reject" });
	}
	decide(e, t) {
		let n = Tc(this.messages())?.approvals ?? [];
		return this.isBusy() || !n.some(({ id: t }) => t === e) ? this.respond({ [e]: t }) : (this.decisions = {
			...this.decisionsFor(n),
			[e]: t
		}, n.some(({ id: e }) => this.decisions[e] === void 0) ? (this.notify(), Promise.resolve()) : this.respond(this.decisions));
	}
	decisionsFor(e) {
		return Object.fromEntries(e.flatMap(({ id: e }) => this.decisions[e] === void 0 ? [] : [[e, this.decisions[e]]]));
	}
	async retry() {
		if (this.isBusy()) return;
		let e = this.retryableRun();
		if (e !== null) {
			e.turn.messages = e.turn.messages.filter((e) => e.role !== "assistant"), await this.run(e.fields, e.turn, e.options);
			return;
		}
		let t = this.pending.length === 0 ? Mc(this.messages()) : null;
		t !== null && (this.transcript.discardStoppedAnswers(), await this.run({
			message: t.content,
			messageId: t.id,
			files: gc(t.parts, this.config.connection.fetchFile)
		}, this.transcript.openTurn()));
	}
	attach() {
		if (this.active !== null && !this.active.controller.signal.aborted) return Promise.resolve();
		let e = this.config.source();
		typeof e.threadId == "string" && typeof e.offset == "number" && this.session.begin(e.threadId, e.offset);
		let t = this.session.current(), n = this.config.connection.attach;
		return n === void 0 || t === null ? (this.settleResuming(), Promise.resolve()) : (this.follower?.threadId !== t.threadId && this.status === "ready" && this.active === null && (this.status = "resuming", this.notify()), this.follow(n, t));
	}
	sync() {
		let e = this.session.current(), t = this.config.connection.attach;
		return t === void 0 || e === null ? Promise.resolve() : this.follower === null ? this.active === null ? this.follow(t, e) : Promise.resolve() : this.follower.caughtUp;
	}
	async cancel() {
		let e = this.active, t = this.config.connection.cancel;
		if (e === null) {
			let e = this.observed?.run ?? null;
			t !== void 0 && e !== null && await this.requestCancel(t, e);
			return;
		}
		let n = e.state;
		if (t === void 0 || n.kind === "preparing") {
			e.controller.abort();
			return;
		}
		let r = await this.acceptedRun(n);
		r !== null && this.isLive(e) && await this.requestCancel(t, r);
	}
	detach() {
		this.active?.controller.abort(), this.stopFollowing();
	}
	clearError() {
		this.clearErrors(), this.status === "error" && (this.status = "ready", this.drain()), this.notify();
	}
	async run(e, t, n = {}) {
		let r = {
			render: this.renderRun(t, n.resolving),
			controller: new AbortController(),
			state: pc(e).length > 0 ? { kind: "preparing" } : {
				kind: "submitting",
				waiting: []
			}
		};
		this.clearErrors(), this.status = "submitted", this.active = r, this.lastRun = {
			fields: e,
			turn: t,
			options: n
		}, t.messages = [...t.messages, r.render.answer.message], this.notify();
		try {
			await this.transport(e, r), await this.finishRun(r);
		} catch (t) {
			if (t instanceof _s && this.isLive(r)) return this.rejoin(t, e, r, n);
			if (t instanceof gs && t.retryAfter !== null && this.isLive(r)) return this.waitToResend(t, t.retryAfter, e, r, n);
			this.handleFailure(t, r, n.respondingTo);
		} finally {
			this.releaseWaiting(r), this.isLive(r) && (this.active = null), this.pending.some((e) => e.turn === t) || this.transcript.discardIfEmpty(t), this.releaseHeld();
		}
		return !0;
	}
	rejoin(e, t, n, r) {
		let i = this.config.connection.attach;
		if (i === void 0) return this.answerAgain(r.respondingTo), this.handleFailure(e, n), !0;
		let a = this.queueBehavior(), o = a === "drop" ? null : this.waitingTurn(t, n);
		this.lastRun = null, o === null ? (n.render.turn.messages = [], this.answerAgain(r.respondingTo)) : this.pending = [{
			turn: o,
			fields: t,
			options: r
		}, ...this.pending];
		let s = this.session.begin(e.threadId, e.offset);
		this.threadId = e.threadId;
		let c = this.lastSettledRunId === e.runId, l = c ? null : this.observed ?? this.observe();
		l !== null && l.run === null && (l.run = {
			threadId: e.threadId,
			runId: e.runId
		}), o !== null && this.transcript.moveToEnd(o), this.status = c ? "ready" : "streaming", this.notify(), this.follow(i, s);
		let u = this.config.connection.cancel;
		return o !== null && a === "interrupt" && u !== void 0 && this.requestCancel(u, e), c && queueMicrotask(() => void this.drain()), o !== null;
	}
	waitToResend(e, t, n, r, i) {
		return this.pending = [{
			turn: this.waitingTurn(n, r),
			fields: n,
			options: i
		}, ...this.pending], this.lastRun = null, this.waitFor(t), this.error = e.message, this.errorCode = e.code, this.validationErrors = {}, this.status = "ready", this.notify(), this.config.onError?.(e), !0;
	}
	waitingTurn(e, t) {
		let n = t.render.turn;
		return "message" in e ? (n.messages = n.messages.filter((e) => e !== t.render.answer.message), n) : (n.messages = [], this.transcript.openTurn());
	}
	answerAgain(e) {
		e !== void 0 && this.transcript.unmarkAnswered(e);
	}
	async finishRun(e) {
		this.isLive(e) && this.status !== "error" && (this.status = "ready", this.notify(), e.render.turn.messages.includes(e.render.answer.message) && this.config.onFinish?.(e.render.answer.message), await this.drain());
	}
	async resolveFiles(e, t) {
		let n = await Promise.all(pc(e).map((e) => e.file(t.controller.signal)));
		return t.controller.signal.throwIfAborted(), t.state = {
			kind: "submitting",
			waiting: []
		}, n;
	}
	async transport(e, t) {
		let n = t.state.kind === "preparing" ? await this.resolveFiles(e, t) : [], r = await this.config.connection({
			signal: t.controller.signal,
			body: uc(e, { threadId: this.threadId }),
			files: n,
			onEvent: (e, n) => {
				this.isFresh(n, t.render) && this.handleEvent(e, t);
			}
		});
		if (r === void 0) return;
		let i = this.config.connection.attach;
		if (i === void 0) throw Error("The chat connection accepted the turn, but has no attach to read its answer with.");
		let a = this.session.begin(r.threadId, r.offset), o = this.recordAccepted(r, t);
		this.follow(i, a), this.releaseHeld(), await o;
	}
	recordAccepted(e, t) {
		let n = t.controller.signal, r = new Promise((r, i) => {
			let a = (e) => e === void 0 ? r() : i(e);
			this.moveRun(t, {
				kind: "accepted",
				run: {
					threadId: e.threadId,
					runId: e.runId
				},
				offset: e.offset,
				settle: a
			}), n.aborted ? a(n.reason) : n.addEventListener("abort", () => a(n.reason), { once: !0 });
		});
		return this.threadId = e.threadId, this.notify(), r;
	}
	follow(e, t) {
		let n = t.threadId, r = this.follower;
		if (r?.threadId === n && r.reading) return r.caughtUp;
		let i = r?.threadId === n;
		i || this.stopFollowing();
		let a = null, o = {
			threadId: n,
			controller: new AbortController(),
			caughtUp: new Promise((e) => a = e),
			markCaughtUp: () => a?.(),
			reading: !0,
			backlog: i ? r.backlog.filter((e) => e.kind !== "end") : []
		};
		return this.follower = o, this.threadId = n, e({
			threadId: n,
			offset: t.offset,
			signal: o.controller.signal,
			onEvent: (e, t) => this.handleFollowedEvent(e, o, t),
			onUpToDate: (e) => this.handleUpToDate(e, o)
		}).then(() => this.endFollowing(o, null), (e) => this.endFollowing(o, e)), o.caughtUp;
	}
	stopFollowing() {
		let e = this.follower;
		e !== null && (this.follower = null, e.controller.abort(), e.markCaughtUp(), this.dropObserved());
	}
	endFollowing(e, t) {
		this.follower === e && (e.reading = !1, e.markCaughtUp(), this.deliver(e, {
			kind: "end",
			thrown: t
		}));
	}
	finishFollowing(e) {
		this.follower = null, e === null ? (this.settleActive(), this.settleShown()) : this.failFollowing(e);
	}
	failFollowing(e) {
		let t = e instanceof Error ? e : /* @__PURE__ */ Error("The chat stream failed.");
		this.active === null ? (this.observed?.render.answer.apply({
			type: "RUN_ERROR",
			message: t.message
		}), this.observed = null, this.fail(t, t instanceof gs ? t.code : null)) : this.settleActive(t);
	}
	handleFollowedEvent(e, t, n) {
		this.follower === t && (e.type === "MESSAGES_SNAPSHOT" ? this.session.restartAt(n) : this.session.advance(n), this.deliver(t, {
			kind: "event",
			event: e,
			frame: n
		}));
	}
	handleUpToDate(e, t) {
		this.follower === t && (this.session.catchUp(e.offset), t.markCaughtUp(), this.deliver(t, {
			kind: "position",
			position: e
		}));
	}
	deliver(e, t) {
		e.backlog = [...e.backlog, t], this.releaseHeld();
	}
	releaseHeld() {
		let e = this.follower;
		if (e !== null) for (; this.follower === e && !this.isHolding() && e.backlog.length > 0;) {
			let [t, ...n] = e.backlog;
			e.backlog = n, this.applyDelivery(t);
		}
	}
	isHolding() {
		return this.active !== null && this.active.state.kind !== "accepted";
	}
	applyDelivery(e) {
		switch (e.kind) {
			case "event":
				this.routeEvent(e.event, e.frame);
				return;
			case "position":
				this.applyPosition(e.position);
				return;
			case "end": this.finishFollowing(e.thrown);
		}
	}
	routeEvent(e, t) {
		let n = this.active?.state, r = As(t);
		if (this.active !== null && n?.kind === "accepted" && (r === null || r > n.offset)) {
			this.handleEvent(e, this.active), Ec.includes(e.type) && (this.moveRun(this.active, {
				kind: "settled",
				run: n.run
			}), n.settle());
			return;
		}
		let i = this.observed ?? this.observe();
		this.handleEvent(e, i), Ec.includes(e.type) && this.settleObserved(i);
	}
	applyPosition(e) {
		e.live ? (this.active === null && this.observed === null && this.observe(), (this.status === "resuming" || this.status === "ready" && this.active === null) && (this.status = "streaming", this.notify())) : this.settleShown();
	}
	settleShown() {
		this.observed === null ? this.settleResuming() : this.settleObserved(this.observed);
	}
	observe() {
		let e = {
			render: this.renderRun(this.transcript.openTurn()),
			run: null
		};
		this.observed = e;
		for (let e of [this.active?.render.turn, ...this.pending.map((e) => e.turn)]) e !== void 0 && this.transcript.moveToEnd(e);
		return e;
	}
	settleObserved(e) {
		if (this.observed !== e) return;
		let t = e.render;
		this.observed = null, this.lastSettledRunId = e.run?.runId ?? null, this.transcript.discardIfEmpty(t.turn), this.active !== null || this.status === "error" ? this.notify() : (this.status = "ready", this.notify(), t.turn.messages.includes(t.answer.message) && this.config.onFinish?.(t.answer.message), this.drain());
	}
	dropObserved() {
		let e = this.observed;
		e !== null && (this.observed = null, this.transcript.discardIfEmpty(e.render.turn), this.active === null && this.isBusy() && (this.status = "ready"), this.notify());
	}
	renderRun(e, t = []) {
		return {
			turn: e,
			answer: new Yo(this.localId("assistant")),
			resolving: new Set(t),
			snapshot: !1,
			prompts: /* @__PURE__ */ new Map(),
			storedReplies: /* @__PURE__ */ new Set(),
			lastSequence: -1
		};
	}
	handleEvent(e, t) {
		let n = t.render;
		(this.status === "submitted" || this.status === "resuming" || this.status === "ready" && t === this.observed) && (this.status = "streaming"), e.type === "MESSAGES_SNAPSHOT" ? this.applySnapshot(e, n) : this.handlePromptFrame(e, n) || this.isStoredReply(e, n) || e.type === "RUN_FINISHED" && (this.adoptStoredIds(e.messageId, e.userMessageId, n), this.finishSnapshot(e, n)) || (e.type === "RUN_STARTED" ? (this.threadId = e.threadId, this.recordRun({
			threadId: e.threadId,
			runId: e.runId
		}, t), this.notify()) : e.type === "RUN_ERROR" ? this.recordRunError(e, t) : (n.answer.startsAnotherMessage(e) && this.startAnotherAnswer(n), this.resolvesPausedCall(e, t) ? this.recordResolvedCall(e) : (n.answer.apply(e), this.revealAnswer(n)), this.config.onEvent?.(e), Oc(e) ? this.notifyStreamed() : (this.notify(), e.type === "TOOL_CALL_RESULT" && this.reportToolResult(e.toolCallId))));
	}
	recordRunError(e, t) {
		t.render.answer.apply(e), this.revealAnswer(t.render), this.config.onEvent?.(e), (this.isLive(t) || t === this.observed && this.active === null) && this.fail(Error(e.message), e.code ?? null);
	}
	applySnapshot(e, t) {
		t.snapshot = !0;
		let n = [
			t.turn,
			this.active?.render.turn,
			...this.pending.map((e) => e.turn)
		];
		this.transcript.adoptSnapshot(e.messages, n.filter((e) => e !== void 0)), this.transcript.releaseTurn(t.turn), t.turn.messages = [], t.prompts.clear(), t.storedReplies.clear(), t.answer = new Yo(this.localId("assistant")), this.notify();
	}
	finishSnapshot(e, t) {
		return !t.snapshot || !this.transcript.hasSnapshot() || Pc(t.answer.message) ? !1 : (this.transcript.closeSnapshot(e.outcome?.interrupts ?? []), this.config.onEvent?.(e), this.notify(), !0);
	}
	handlePromptFrame(e, t) {
		return e.type === "TEXT_MESSAGE_START" && e.role === "user" ? (this.recordPrompt(e, t), this.notify(), !0) : e.type !== "TEXT_MESSAGE_CONTENT" && e.type !== "TEXT_MESSAGE_END" || !t.prompts.has(e.messageId) ? !1 : (e.type === "TEXT_MESSAGE_CONTENT" && (this.appendPrompt(e.messageId, e.delta, t), this.notifyStreamed()), !0);
	}
	isStoredReply(e, t) {
		return e.type !== "TEXT_MESSAGE_START" && e.type !== "TEXT_MESSAGE_CONTENT" && e.type !== "TEXT_MESSAGE_END" ? !1 : (e.type === "TEXT_MESSAGE_START" && this.transcript.stored().some((t) => t.id === e.messageId) && t.storedReplies.add(e.messageId), t.storedReplies.has(e.messageId));
	}
	recordPrompt(e, t) {
		if (t.prompts.has(e.messageId)) return;
		let n = e.clientMessageId === void 0 ? [e.messageId] : [e.messageId, e.clientMessageId], r = this.transcript.carries(n) ? null : zo(e.messageId, "");
		t.prompts.set(e.messageId, r), r !== null && (t.turn.messages = [...t.turn.messages, r]);
	}
	appendPrompt(e, t, n) {
		let r = n.prompts.get(e) ?? null;
		if (r === null) return;
		let i = zo(e, r.content + t);
		n.prompts.set(e, i), n.turn.messages = n.turn.messages.map((e) => e === r ? i : e);
	}
	startAnotherAnswer(e) {
		e.answer.message.status = "complete", e.answer = new Yo(this.localId("assistant"));
	}
	revealAnswer(e) {
		!e.turn.messages.includes(e.answer.message) && Pc(e.answer.message) && (e.turn.messages = [...e.turn.messages, e.answer.message]);
	}
	settleResuming() {
		this.status === "resuming" && (this.status = "ready", this.notify(), this.drain());
	}
	isFresh(e, t) {
		let n = As(e);
		return n === null ? !0 : n <= t.lastSequence ? !1 : (t.lastSequence = n, !0);
	}
	recordRun(e, t) {
		"state" in t ? t.state.kind === "submitting" && this.moveRun(t, {
			kind: "inline",
			run: e
		}) : t.run = e;
	}
	moveRun(e, t) {
		let n = e.state;
		if (e.state = t, n.kind === "submitting") for (let e of n.waiting) e(t.run);
	}
	settleActive(e) {
		this.active?.state.kind === "accepted" && this.active.state.settle(e);
	}
	acceptedRun(e) {
		return e.kind === "submitting" ? new Promise((t) => {
			e.waiting = [...e.waiting, t];
		}) : Promise.resolve(e.run);
	}
	releaseWaiting(e) {
		let t = e.state;
		if (t.kind !== "submitting") return;
		let n = t.waiting;
		t.waiting = [];
		for (let e of n) e(null);
	}
	requestCancel(e, t) {
		if (this.cancelling?.runId === t.runId) return this.cancelling.request;
		let n = e({
			threadId: t.threadId,
			runId: t.runId
		}).catch((e) => this.handleCancelFailure(e)).finally(() => {
			this.cancelling?.runId === t.runId && (this.cancelling = null);
		});
		return this.cancelling = {
			runId: t.runId,
			request: n
		}, n;
	}
	handleCancelFailure(e) {
		let t = e instanceof Error ? e : /* @__PURE__ */ Error("The chat run could not be stopped.");
		this.error = t.message, this.errorCode = null, this.notify(), this.config.onError?.(t);
	}
	adoptStoredIds(e, t, n) {
		if (typeof e == "string" && (this.transcript.adoptStoredId(n.answer.message, e), this.transcript.continueStored(n.answer.message)), typeof t != "string") return;
		let r = n.turn.messages.find((e) => e.role === "user");
		r !== void 0 && this.transcript.adoptStoredId(r, t);
	}
	resolvesPausedCall(e, t) {
		switch (e.type) {
			case "TOOL_CALL_START":
			case "TOOL_CALL_ARGS":
			case "TOOL_CALL_END":
			case "TOOL_CALL_RESULT": return t.render.resolving.has(e.toolCallId) || t === this.observed && this.transcript.carriesToolCall(e.toolCallId, t.render.turn);
			default: return !1;
		}
	}
	recordResolvedCall(e) {
		e.type === "TOOL_CALL_RESULT" && this.transcript.recordResolvedCall(e);
	}
	reportToolResult(e) {
		let t = this.messages(this.config.history?.()).flatMap((e) => e.parts).find((t) => t.type === "dynamic-tool" && t.toolCallId === e);
		t !== void 0 && this.config.onToolResult?.(t);
	}
	messages(e) {
		let t = [this.active?.render.answer.message, this.observed?.render.answer.message], n = [this.active?.render.turn, ...this.pending.map((e) => e.turn)];
		return this.transcript.messages(e, t.filter((e) => e !== void 0), n.filter((e) => e !== void 0));
	}
	retryableRun() {
		return this.lastRun === null || this.lastRun.turn.messages.some((e) => e.role === "assistant" && !Nc(e)) ? null : this.lastRun;
	}
	abilities(e) {
		let t = this.config.source().capabilities ?? {}, n = this.status === "resuming";
		return {
			approve: !n && t.approvals === !0,
			stream: !n && t.streaming !== !1,
			retry: t.retry === !0 && !this.isBusy() && (this.retryableRun() !== null || this.pending.length === 0 && Mc(e) !== null)
		};
	}
	async drain() {
		if (this.status === "error" || this.isBusy() || this.rateLimitWait !== null || this.pending.length === 0) return;
		let [e, ...t] = this.pending;
		this.pending = t, await this.run(e.fields, e.turn, e.options);
	}
	queueBehavior() {
		return (typeof this.config.queue == "function" ? this.config.queue() : this.config.queue) ?? "queue";
	}
	handleFailure(e, t, n) {
		let r = t.render.answer.message, i = this.isLive(t);
		if (e instanceof DOMException && e.name === "AbortError") {
			let e = r.content !== "";
			if (r.status = e ? "complete" : "error", e || (r.error = "Canceled."), !i) return;
			this.status = "ready", this.notify(), this.drain();
			return;
		}
		let a = e instanceof Error ? e : /* @__PURE__ */ Error("The chat request failed.");
		r.status = "error", r.error = a.message, i && (a instanceof gs ? this.failRequest(a, n) : this.fail(a, null));
	}
	failRequest(e, t) {
		e.isApprovalMismatch && this.settleMismatch(e.approvals, t), this.fail(e, e.code, e.errors);
	}
	waitFor(e) {
		this.stopWaiting(), this.rateLimitWait = {
			until: Date.now() + e * 1e3,
			timer: setTimeout(() => {
				this.stopWaiting(), this.notify(), this.drain();
			}, e * 1e3),
			ticker: setInterval(() => this.notify(), 1e3)
		};
	}
	stopWaiting() {
		this.rateLimitWait !== null && (clearTimeout(this.rateLimitWait.timer), clearInterval(this.rateLimitWait.ticker), this.rateLimitWait = null);
	}
	waitingSeconds() {
		return this.rateLimitWait === null ? null : Math.max(0, Math.ceil((this.rateLimitWait.until - Date.now()) / 1e3));
	}
	settleMismatch(e, t) {
		this.lastRun = null, e.length > 0 ? this.restoreApprovals(t, e) : queueMicrotask(() => void this.sync());
	}
	fail(e, t, n = {}) {
		this.error = e.message, this.errorCode = t, this.validationErrors = n, this.status = "error", this.notify(), this.config.onError?.(e);
	}
	clearErrors() {
		this.error = null, this.errorCode = null, this.validationErrors = {};
	}
	isLive(e) {
		return this.active === e;
	}
	restoreApprovals(e, t) {
		e !== void 0 && this.transcript.restoreApprovals(e, t);
	}
	isStreaming() {
		return this.status === "submitted" || this.status === "streaming";
	}
	isBusy() {
		return this.isStreaming() || this.status === "resuming";
	}
	forgetLocalState() {
		this.transcript.forget(), this.pending = [], this.lastRun = null, this.observed = null, this.lastSettledRunId = null, this.clearErrors(), this.status = "ready", this.session.clear();
	}
	localId(e) {
		return this.sequence += 1, `${this.config.scope ?? "chat"}-${this.storeId}-${e}-${this.sequence}`;
	}
	notify() {
		this.revision += 1, this.notifying = !1;
		for (let e of this.listeners) e();
	}
	notifyStreamed() {
		this.revision += 1, this.notifying || (this.notifying = !0, queueMicrotask(() => {
			if (this.notifying) {
				this.notifying = !1;
				for (let e of this.listeners) e();
			}
		}));
	}
};
function jc(e) {
	return new Ac(e);
}
function Mc(e) {
	for (let t = e.length - 1; t >= 0; t--) {
		let n = e[t];
		if (n.role === "user") return n;
		if (!Nc(n)) return null;
	}
	return null;
}
function Nc(e) {
	return e.status === "cancelled" || e.status === "error";
}
function Pc(e) {
	return e.parts.length > 0 || e.content !== "" || e.approvals.length > 0 || e.toolCalls.length > 0 || e.error !== null || e.status === "cancelled";
}
function Fc(e, t, n) {
	return t >= n.maxFiles ? `The turn may carry at most ${n.maxFiles} ${n.maxFiles === 1 ? "attachment" : "attachments"}.` : e.size > n.maxBytes ? `The attachment may not be larger than ${zc(n.maxBytes)}.` : e.type === "" || Lc(e.type) || n.mimeTypes.some((t) => Rc(t, e.type)) ? null : "The attachment type is not allowed.";
}
function Ic(e) {
	return e === null ? "" : e.mimeTypes.join(",");
}
function Lc(e) {
	return e.startsWith("text/") || /[/+](json|xml)$/i.test(e);
}
function Rc(e, t) {
	let n = e.split("*").map((e) => e.replace(/[.+?^${}()|[\]\\/]/g, "\\$&")).join(".*");
	return RegExp(`^${n}$`, "i").test(t.split(";")[0].trim());
}
function zc(e) {
	let t = [
		"B",
		"KB",
		"MB",
		"GB",
		"TB"
	], n = e, r = 0;
	for (; n / 1024 > .9 && r < t.length - 1;) n /= 1024, r += 1;
	return `${Math.round(n)} ${t[r]}`;
}
var Bc = class {
	constructor(e) {
		this.config = e, this.listeners = /* @__PURE__ */ new Set(), this.draft = {
			text: "",
			files: []
		}, this.rejected = [], this.getDraft = this.getDraft.bind(this), this.setDraft = this.setDraft.bind(this), this.getFiles = this.getFiles.bind(this), this.getRejectedFiles = this.getRejectedFiles.bind(this), this.getAccept = this.getAccept.bind(this), this.addFiles = this.addFiles.bind(this), this.removeFile = this.removeFile.bind(this), this.submit = this.submit.bind(this), this.clear = this.clear.bind(this), this.subscribe = this.subscribe.bind(this);
	}
	getDraft() {
		return this.draft.text;
	}
	setDraft(e) {
		this.update({ text: e });
	}
	getFiles() {
		return this.draft.files;
	}
	getRejectedFiles() {
		return this.rejected;
	}
	getAccept() {
		return Ic(this.config.chat.getState().attachments);
	}
	addFiles(e) {
		let t = this.config.chat.getState().attachments, n = [...this.draft.files], r = [];
		for (let i of Array.from(e)) {
			if (n.includes(i)) continue;
			let e = t === null ? null : Fc(i, n.length, t);
			e === null ? n.push(i) : r.push({
				file: i,
				reason: e
			});
		}
		this.update({ files: n }, r);
	}
	removeFile(e) {
		this.update({ files: this.draft.files.filter((t) => t !== e) });
	}
	submit(e, t = {}) {
		let n = this.outgoing(e, t.files ?? []);
		if (n.text.trim() === "" && n.files.length === 0) return;
		let r = e === void 0 ? this.draft : null;
		r !== null && this.clear();
		let { busy: i, waitingUntil: a } = this.config.chat.getState(), o = i || a !== null;
		this.deliver(n, r), o || this.config.beginTurn?.();
	}
	async deliver(e, t) {
		!await this.config.chat.send(e.text, { files: e.files }) && t !== null && this.restore(t);
	}
	outgoing(e, t) {
		return e === void 0 ? {
			text: this.draft.text,
			files: Vc([...this.draft.files, ...t])
		} : {
			text: e,
			files: t
		};
	}
	restore(e) {
		this.update({
			text: this.draft.text === "" ? e.text : this.draft.text,
			files: Vc([...e.files, ...this.draft.files])
		});
	}
	clear() {
		this.update({
			text: "",
			files: []
		}, []);
	}
	update(e, t = this.rejected) {
		let n = e.text ?? this.draft.text, r = e.files ?? this.draft.files, i = !Hc(r, this.draft.files), a = !Uc(t, this.rejected);
		(n !== this.draft.text || i || a) && (this.draft = {
			text: n,
			files: i ? r : this.draft.files
		}, this.rejected = a ? t : this.rejected, this.notify());
	}
	subscribe(e) {
		return this.listeners.add(e), () => {
			this.listeners.delete(e);
		};
	}
	notify() {
		for (let e of this.listeners) e();
	}
};
function Vc(e) {
	return e.filter((t, n) => e.indexOf(t) === n);
}
function Hc(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function Uc(e, t) {
	return e.length === t.length && e.every((e, n) => e.file === t[n].file && e.reason === t[n].reason);
}
function Wc(e) {
	return new Bc(e);
}
var Gc = /^(https?:|mailto:)/i, Kc = "", qc = /\uE000(\d+)\uE000/g, Jc = "", Yc = /^\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?$/, Xc = /^[\s|:-]*$/;
function Zc(e) {
	let t = ol(e).split("\n"), n = [], r = [], i = null, a = !1, o = null, s = [], c = null, l = () => {
		r.length > 0 && (n.push(`<p>${al(r.join(" "))}</p>`), r = []);
	}, u = () => {
		i &&= (n.push(`</${i}>`), null);
	}, d = () => {
		a &&= (n.push("</blockquote>"), !1);
	}, f = () => {
		c &&= (n.push(il(c)), null);
	}, p = () => {
		l(), u(), d(), f();
	};
	for (let e = 0; e < t.length; e++) {
		let d = t[e], m = /^(```+|~~~+)\s*([^`~\s]*)$/.exec(d.trim());
		if (o !== null && m !== null && m[1].startsWith(o[0])) {
			n.push(`<pre><code>${s.join("\n")}</code></pre>`), o = null, s = [];
			continue;
		}
		if (o !== null) {
			s.push(d);
			continue;
		}
		if (m) {
			p(), o = m[1];
			continue;
		}
		if (c && Qc(d)) {
			(e < t.length - 1 || !/^[\s|]*$/.test(d)) && c.rows.push(nl(d));
			continue;
		}
		if (f(), d.trim() === "") {
			p();
			continue;
		}
		let h = /^(#{1,6})\s+(\S.*|)$/.exec(d);
		if (h) {
			p();
			let e = h[1].length;
			n.push(`<h${e}>${al(h[2])}</h${e}>`);
			continue;
		}
		if (/^\s*(---+|\*\*\*+|___+)\s*$/.test(d)) {
			p(), n.push("<hr>");
			continue;
		}
		let g = /^\s*&gt;\s?(.*)$/.exec(d);
		if (g) {
			l(), u(), a ||= (n.push("<blockquote>"), !0), n.push(`<p>${al(g[1])}</p>`);
			continue;
		}
		let _ = /^\s*([-*+]|\d+[.)])\s+(\S.*|)$/.exec(d);
		if (_) {
			l();
			let e = /^\d/.test(_[1]) ? "ol" : "ul";
			i !== e && (u(), n.push(`<${e}>`), i = e), n.push(`<li>${al(_[2])}</li>`);
			continue;
		}
		let v = Qc(d) ? $c(d, t[e + 1]) : null;
		if (v) p(), c = {
			alignments: v,
			header: nl(d),
			rows: []
		}, e += 1;
		else {
			if (tl(t, e)) {
				p();
				let e = nl(d);
				e.some((e) => e !== "") && (c = {
					alignments: e.map(() => null),
					header: e,
					rows: []
				});
				break;
			}
			if (i && n[n.length - 1]?.startsWith("<li>")) {
				let e = n.pop();
				n.push(`${e.slice(0, -5)} ${al(d.trim())}</li>`);
			} else u(), r.push(d.trim());
		}
	}
	return o !== null && n.push(`<pre><code>${s.join("\n")}</code></pre>`), p(), n.join("");
}
function Qc(e) {
	return rl(e).includes("|");
}
function $c(e, t) {
	if (t === void 0 || !t.includes("|") || !Yc.test(t.trim())) return null;
	let n = nl(t);
	return n.length === nl(e).length ? n.map(el) : null;
}
function el(e) {
	return e.startsWith(":") && e.endsWith(":") ? "center" : e.endsWith(":") ? "right" : e.startsWith(":") ? "left" : null;
}
function tl(e, t) {
	let n = e.slice(t + 1);
	return e[t].trim().startsWith("|") && n.length <= 1 && n.every((e) => Xc.test(e));
}
function nl(e) {
	return rl(e).trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((e) => e.trim().replaceAll(Jc, "|"));
}
function rl(e) {
	return e.replaceAll(Jc, "").replace(/\\\|/g, Jc).replace(/`[^`]+`/g, (e) => e.replaceAll("|", Jc));
}
function il(e) {
	let t = (t, n) => e.alignments.map((e, r) => `<${n}${e ? ` align="${e}"` : ""}>${al(t[r] ?? "")}</${n}>`).join(""), n = e.rows.map((e) => `<tr>${t(e, "td")}</tr>`).join("");
	return `<table><thead><tr>${t(e.header, "th")}</tr></thead>${n === "" ? "" : `<tbody>${n}</tbody>`}</table>`;
}
function al(e) {
	let t = [], n = (e) => (t.push(e), `${Kc}${t.length - 1}${Kc}`), r = e.replaceAll(Kc, "");
	return r = r.replace(/`([^`]+)`/g, (e, t) => n(`<code>${t}</code>`)), r = r.replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, (e, t, r) => Gc.test(r.replace(/&amp;/g, "&")) ? n(`<a href="${r}" target="_blank" rel="noopener noreferrer">`) + t + n("</a>") : e), r = r.replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, (e, t, n) => `<strong>${n}</strong>`), r = r.replace(/(?<![\w*])\*(?=\S)([^*]*?\S)\*(?![\w*])/g, (e, t) => `<em>${t}</em>`), r = r.replace(/(?<![\w_])_(?=\S)([^_]*?\S)_(?![\w_])/g, (e, t) => `<em>${t}</em>`), r = r.replace(/~~(?=\S)([\s\S]*?\S)~~/g, (e, t) => `<del>${t}</del>`), r.replace(qc, (e, n) => t[Number(n)]);
}
function ol(e) {
	return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
var sl = "data-prompt", cl = [
	"wheel",
	"touchmove",
	"mousedown",
	"keydown"
], ll = ["load", "loadedmetadata"], ul = 320, dl = 24;
function fl(e) {
	let t = getComputedStyle(e).scrollPaddingTop;
	return t === "" || t === "auto" ? null : /^-?[\d.]+px$/.test(t) ? parseFloat(t) : pl(t, e.clientHeight);
}
function pl(e, t) {
	let n = document.createElement("div"), r = document.createElement("div");
	n.style.cssText = `all: initial; display: block; position: absolute; visibility: hidden; top: 0; left: 0; width: 0; height: ${t}px`, r.style.cssText = "all: initial; display: block", r.style.height = e, n.append(r), document.body.append(n);
	let i = r.getBoundingClientRect().height;
	return n.remove(), i;
}
function ml(e, t) {
	return t.getBoundingClientRect().top - e.getBoundingClientRect().top + e.scrollTop;
}
var hl = class {
	constructor({ offset: e, onReserve: t }) {
		this.spacer = 0, this.mode = { kind: "idle" }, this.animation = null, this.growth = null, this.watched = null, this.remeasure = () => {
			this.reserve(this.watched);
		}, this.release = () => {
			this.mode = this.mode.kind === "anchored" ? {
				...this.mode,
				held: null
			} : { kind: "idle" }, this.cancel();
		}, this.offset = e, this.onReserve = t, this.attach = this.attach.bind(this), this.beginTurn = this.beginTurn.bind(this);
	}
	attach(e) {
		if (this.watched !== e) {
			this.cancel(), this.growth?.disconnect(), this.growth = null;
			for (let e of cl) this.watched?.removeEventListener(e, this.release);
			for (let e of ll) this.watched?.removeEventListener(e, this.remeasure, { capture: !0 });
			if (this.watched = e, this.mode = e ? { kind: "bottom" } : { kind: "idle" }, this.reserveSpacer(0), e) {
				for (let t of cl) e.addEventListener(t, this.release, { passive: !0 });
				for (let t of ll) e.addEventListener(t, this.remeasure, { capture: !0 });
				this.growth = new MutationObserver(() => this.reserve(e)), this.growth.observe(e, {
					childList: !0,
					subtree: !0,
					characterData: !0
				}), e.scrollTop = e.scrollHeight - e.clientHeight;
			}
		}
	}
	async beginTurn(e) {
		let t = this.watched;
		if (!t || (await e(), this.watched !== t)) return;
		let n = this.newestPrompt(t);
		if (!n) return;
		let r = ml(t, n), i = this.resolveOffset(t);
		this.mode = {
			kind: "anchored",
			anchor: r,
			offset: i,
			held: null
		}, this.reserveSpacer(t.clientHeight), await e(), this.watched === t && this.mode.kind === "anchored" && (this.reserve(t), this.glideTo(t, r - i));
	}
	resolveOffset(e) {
		let t = typeof this.offset == "function" ? this.offset() : this.offset;
		return Math.max(0, t ?? fl(e) ?? dl);
	}
	newestPrompt(e) {
		let t = e.querySelectorAll(`[${sl}]`);
		return t[t.length - 1];
	}
	reserve(e) {
		let t = this.mode;
		if (t.kind === "bottom") {
			e.scrollTop = e.scrollHeight - e.clientHeight;
			return;
		}
		if (t.kind !== "anchored") return;
		let n = this.content(e), r = n <= e.clientHeight ? 0 : e.clientHeight - (n - t.anchor) - t.offset;
		this.reserveSpacer(Math.max(0, r)), this.keepHeld(e, t.held);
	}
	reserveSpacer(e) {
		this.spacer = e, this.onReserve(e);
	}
	content(e) {
		return e.scrollHeight - this.spacer;
	}
	keepHeld(e, t) {
		if (t === null) return;
		let n = Math.min(t, e.scrollHeight - e.clientHeight);
		Math.abs(e.scrollTop - n) > 1 && (e.scrollTop = n);
	}
	glideTo(e, t) {
		this.cancel();
		let n = e.scrollTop, r = t - n;
		if (Math.abs(r) < 2) {
			this.hold(t);
			return;
		}
		let i = performance.now(), a = (o) => {
			let s = Math.min(1, (o - i) / ul);
			e.scrollTop = n + r * (1 - (1 - s) ** 3), s < 1 ? this.animation = requestAnimationFrame(a) : (this.animation = null, this.hold(t));
		};
		this.animation = requestAnimationFrame(a);
	}
	hold(e) {
		this.mode = {
			...this.mode,
			held: e
		};
	}
	cancel() {
		this.animation !== null && (cancelAnimationFrame(this.animation), this.animation = null);
	}
};
function gl(e) {
	return new hl(e);
}
// node_modules/@laravel/converse-vue/dist/index.js
function _l(e, t = {}) {
	let n = fa() === null ? "chat" : er(), r = () => en(e), i = jc({
		source: r,
		connection: cc(r, () => ({
			connection: L(t.connection),
			headers: en(t.headers),
			credentials: en(t.credentials),
			csrfToken: en(t.csrfToken)
		})),
		history: () => en(t.history),
		queue: () => en(t.queue),
		scope: n,
		onEvent: t.onEvent,
		onFinish: t.onFinish,
		onToolResult: t.onToolResult,
		onError: t.onError,
		onSessionChange: t.onSessionChange
	}), a = /* @__PURE__ */ Zt(0), o = i.subscribe(() => {
		a.value += 1;
	}), s = $(() => (a.value, i.getState())), c = (e) => $(() => s.value[e]);
	Hn(() => r().threadId ?? null, i.syncSource);
	let l = i.mount();
	return Ne(() => {
		o(), l();
	}), {
		messages: c("messages"),
		threadId: c("threadId"),
		session: c("session"),
		streaming: c("streaming"),
		status: c("status"),
		error: c("error"),
		errorCode: c("errorCode"),
		validationErrors: c("validationErrors"),
		waitingUntil: c("waitingUntil"),
		waitingSeconds: c("waitingSeconds"),
		pendingApprovals: c("pendingApprovals"),
		decisions: c("decisions"),
		queued: c("queued"),
		can: c("can"),
		infiniteScrollProps: c("infiniteScrollProps"),
		store: i,
		send: i.send,
		respond: i.respond,
		approve: i.approve,
		reject: i.reject,
		retry: i.retry,
		attach: i.attach,
		sync: i.sync,
		cancel: i.cancel,
		clearError: i.clearError
	};
}
function vl(e, { beginTurn: t } = {}) {
	let n = Wc({
		chat: e,
		beginTurn: t
	}), r = an((e, t) => (Ne(n.subscribe(t)), {
		get: () => (e(), n.getDraft()),
		set: (e) => n.setDraft(e)
	})), i = /* @__PURE__ */ Zt(0);
	return Ne(n.subscribe(() => {
		i.value += 1;
	})), {
		draft: r,
		files: $(() => (i.value, n.getFiles())),
		rejectedFiles: $(() => (i.value, n.getRejectedFiles())),
		accept: $(() => n.getAccept()),
		addFiles: n.addFiles,
		removeFile: n.removeFile,
		submit: n.submit,
		clear: n.clear
	};
}
function yl({ offset: e } = {}) {
	let t = /* @__PURE__ */ Zt(null), n = /* @__PURE__ */ Zt(0), r = gl({
		offset: () => en(e),
		onReserve: (e) => {
			n.value = e;
		}
	});
	return Hn(t, (e) => r.attach(e), { flush: "post" }), Ne(() => r.attach(null)), {
		container: t,
		spacerStyle: $(() => ({
			height: `${n.value}px`,
			flex: "none"
		})),
		beginTurn: () => r.beginTurn(() => Sn())
	};
}
var bl = /* @__PURE__ */ $n({
	__name: "Chat",
	props: {
		chat: {},
		queue: {},
		history: {},
		connection: {},
		headers: {},
		csrfToken: {},
		credentials: {},
		onEvent: {},
		onFinish: {},
		onToolResult: {},
		onError: {},
		hasPrevious: { type: Boolean },
		loadPrevious: {},
		anchorPrompts: {
			type: Boolean,
			default: !0
		},
		anchorOffset: {}
	},
	setup(e, { expose: t }) {
		let n = e, r = _l(() => n.chat, {
			queue: () => n.queue,
			history: () => n.history,
			connection: $(() => n.connection),
			headers: () => n.headers,
			csrfToken: () => n.csrfToken,
			credentials: () => n.credentials,
			onEvent: (e) => n.onEvent?.(e),
			onFinish: (e) => n.onFinish?.(e),
			onToolResult: (e) => n.onToolResult?.(e),
			onError: (e) => n.onError?.(e)
		}), i = yl({ offset: () => n.anchorOffset }), a = vl(r.store, { beginTurn: () => {
			n.anchorPrompts && i.beginTurn();
		} }), o = {
			get draft() {
				return a.draft.value;
			},
			set draft(e) {
				a.draft.value = e;
			},
			get files() {
				return a.files.value;
			},
			get rejectedFiles() {
				return a.rejectedFiles.value;
			},
			get accept() {
				return a.accept.value;
			},
			get spacerStyle() {
				return i.spacerStyle.value;
			},
			container: i.container,
			addFiles: a.addFiles,
			removeFile: a.removeFile,
			submit: a.submit,
			clear: a.clear
		};
		return t({
			...r,
			composer: o
		}), (t, n) => Er(t.$slots, "default", {
			messages: L(r).messages.value,
			threadId: L(r).threadId.value,
			session: L(r).session.value,
			streaming: L(r).streaming.value,
			status: L(r).status.value,
			error: L(r).error.value,
			errorCode: L(r).errorCode.value,
			validationErrors: L(r).validationErrors.value,
			waitingUntil: L(r).waitingUntil.value,
			waitingSeconds: L(r).waitingSeconds.value,
			pendingApprovals: L(r).pendingApprovals.value,
			decisions: L(r).decisions.value,
			queued: L(r).queued.value,
			can: L(r).can.value,
			infiniteScrollProps: L(r).infiniteScrollProps.value,
			hasPrevious: e.hasPrevious ?? !1,
			loadPrevious: e.loadPrevious ?? (() => {}),
			send: L(r).send,
			respond: L(r).respond,
			approve: L(r).approve,
			reject: L(r).reject,
			retry: L(r).retry,
			attach: L(r).attach,
			sync: L(r).sync,
			cancel: L(r).cancel,
			clearError: L(r).clearError,
			composer: o,
			isAwaitingContent: L(Io),
			isAwaitingNextPart: L(Lo)
		});
	}
}), xl = {
	calculate_product_price: "Hitung harga produk",
	check_availability: "Periksa ketersediaan unit",
	check_available_offers: "Periksa penawaran tersedia",
	check_driver_sim_validity: "Periksa masa berlaku SIM",
	describeDataRequirements: "Periksa kebutuhan data",
	find_tools: "Cari kemampuan asisten",
	find_tenant_parties: "Cari pelanggan atau pemasok",
	get_balance_sheet: "Lihat neraca",
	get_cash_flow_summary: "Lihat arus kas",
	get_conversation_messages: "Lihat percakapan",
	get_driver_detail: "Lihat detail driver",
	get_income_statement: "Lihat laba rugi",
	get_investor_detail: "Lihat detail investor",
	get_invoice_detail: "Lihat detail tagihan",
	get_order_detail: "Lihat detail order",
	get_product_detail: "Lihat detail produk",
	get_rental_detail_and_checklist: "Lihat detail rental dan checklist",
	get_rental_policy: "Lihat kebijakan rental",
	get_subscription_and_quotas: "Lihat langganan dan kuota",
	get_tenant_settings: "Lihat pengaturan perusahaan",
	get_trial_balance: "Lihat neraca saldo",
	get_user_guide: "Lihat panduan pengguna",
	get_vehicle_cost_policy: "Lihat kebijakan biaya unit",
	get_vehicle_detail: "Lihat detail unit",
	get_vehicle_investment_summary: "Lihat ringkasan investasi unit",
	list_budgets: "Daftar anggaran",
	list_cash_advances: "Daftar kasbon",
	list_conversations: "Daftar percakapan",
	list_damage_claims: "Daftar klaim kerusakan",
	list_documents: "Daftar dokumen",
	list_drivers: "Daftar driver",
	list_expenses: "Daftar pengeluaran",
	list_investment_contracts: "Daftar kontrak investasi",
	list_investor_statements: "Daftar statement investor",
	list_investors: "Daftar investor",
	list_invoices: "Daftar tagihan",
	list_maintenance_records: "Daftar catatan perawatan",
	list_maintenance_schedules: "Daftar jadwal perawatan",
	list_marketing_agents: "Daftar agen pemasaran",
	list_marketing_commissions: "Daftar komisi pemasaran",
	list_marketing_statements: "Daftar statement pemasaran",
	list_open_incidents: "Daftar insiden terbuka",
	list_orders: "Daftar order",
	list_partner_catalog: "Daftar katalog partner",
	list_partnerships: "Daftar kemitraan",
	list_payables: "Daftar utang",
	list_payments: "Daftar pembayaran",
	list_pending_payment_verifications: "Daftar verifikasi pembayaran",
	list_posting_exceptions: "Daftar pengecualian posting",
	list_products: "Daftar produk",
	list_profit_sharing_templates: "Daftar template bagi hasil",
	list_rentals: "Daftar rental",
	list_setoran_activity: "Daftar aktivitas setoran",
	list_supply_orders: "Daftar pesanan pasokan",
	list_vehicle_damages: "Daftar kerusakan unit",
	list_vehicles: "Daftar armada",
	propose_apply_invoice_credit: "Usulkan kredit tagihan",
	propose_assign_vehicle_or_driver: "Usulkan alokasi unit dan driver",
	propose_begin_rental_return: "Usulkan proses pengembalian unit",
	propose_cash_advance: "Usulkan kasbon",
	propose_complete_order: "Usulkan selesaikan order",
	propose_confirm_with_payment_skip: "Usulkan konfirmasi tanpa pembayaran",
	propose_contact_external_partner: "Usulkan hubungi partner",
	propose_create_availability_block: "Usulkan blokir jadwal unit",
	propose_create_draft_order: "Usulkan draft order",
	propose_create_maintenance_record: "Usulkan catat perawatan",
	propose_create_vehicle: "Usulkan tambah unit armada",
	propose_disbursement: "Usulkan pencairan",
	propose_expense: "Usulkan catat pengeluaran",
	propose_expense_decision: "Usulkan keputusan pengeluaran",
	propose_extend_rental: "Usulkan perpanjang rental",
	propose_finalize_order_and_issue_invoice: "Usulkan finalisasi order dan tagihan",
	propose_issue_invoice: "Usulkan terbitkan tagihan",
	propose_lock_rental_vehicle: "Usulkan kunci unit rental",
	propose_prepare_rental_handover: "Usulkan siapkan serah terima",
	propose_record_damage_claim: "Usulkan catat klaim kerusakan",
	propose_record_manual_payment: "Usulkan catat pembayaran",
	propose_record_partner_unit: "Usulkan catat unit partner",
	propose_send_invoice_with_due_date: "Usulkan kirim tagihan",
	propose_send_message: "Usulkan kirim pesan",
	propose_send_order_offer: "Usulkan kirim penawaran",
	propose_split_draft_invoice: "Usulkan pecah draft tagihan",
	propose_start_soft_hold: "Usulkan soft hold",
	propose_swap_vehicle_or_driver: "Usulkan tukar unit atau driver",
	propose_switch_rental_to_partner: "Usulkan alihkan rental ke partner",
	propose_update_rental_policy: "Usulkan ubah kebijakan rental",
	search_user_guides: "Cari panduan"
}, Sl = {
	running: "Berjalan",
	complete: "Selesai",
	error: "Gagal",
	denied: "Ditolak",
	awaiting_approval: "Menunggu persetujuan",
	approval_responded: "Menunggu hasil"
}, Cl = {
	amount: "Nominal",
	blacklist_mode: "Mode blacklist",
	body_type: "Jenis bodi",
	brand_name: "Merek",
	channel: "Kanal",
	color: "Warna",
	customer_id: "Pelanggan",
	customer_name: "Pelanggan",
	date: "Tanggal",
	date_from: "Dari tanggal",
	date_to: "Sampai tanggal",
	driver_id: "Driver",
	drivetrain: "Penggerak",
	due_at: "Jatuh tempo",
	due_date: "Jatuh tempo",
	duration_days: "Durasi (hari)",
	ends_at: "Selesai",
	fuel_level: "Level bahan bakar (%)",
	fuel_type: "Bahan bakar",
	gates: "Aturan",
	items: "Item",
	invoice_id: "Tagihan",
	invoice_ids: "Daftar tagihan",
	manufacture_year: "Tahun pembuatan",
	message: "Pesan",
	method: "Metode pembayaran",
	model_name: "Model",
	nickname: "Nama panggilan",
	notes: "Catatan",
	odometer: "Odometer (km)",
	order_id: "Order",
	ownership_type: "Kepemilikan",
	party_id: "Pelanggan",
	period: "Periode",
	plate_number: "Nomor polisi",
	preset: "Preset kebijakan",
	quantity: "Jumlah",
	reason: "Alasan",
	reference: "Referensi",
	rental_id: "Rental",
	seat_capacity: "Kapasitas kursi",
	start_date: "Tanggal mulai",
	starts_at: "Mulai",
	status: "Status",
	tenant_id: "Perusahaan",
	transmission: "Transmisi",
	variant: "Varian",
	vehicle_id: "Unit armada",
	vehicle_ids: "Daftar unit armada"
}, wl = {
	active: "Aktif",
	advisory_only: "Hanya saran",
	automatic: "Otomatis",
	available: "Tersedia",
	both: "Keduanya",
	cancelled: "Dibatalkan",
	cash: "Tunai",
	completed: "Selesai",
	custom: "Kustom",
	direct: "Langsung",
	disabled: "Nonaktif",
	draft: "Draf",
	hard_block: "Blokir penuh",
	investor_owned: "Milik investor",
	maintenance: "Perawatan",
	manual: "Manual",
	on_rent: "Sedang disewa",
	override_with_reason: "Bisa dibuka dengan alasan",
	partner: "Mitra",
	partner_owned: "Milik mitra",
	required: "Wajib",
	recommended: "Disarankan",
	rent: "Disewa",
	streamlined: "Ringkas",
	strict_standard: "Standar ketat",
	tenant: "Perusahaan",
	tenant_owned: "Milik perusahaan",
	transfer: "Transfer",
	unpaid: "Belum lunas"
};
function Tl(e) {
	return xl[e] ?? Ro(String(e ?? "Aktivitas asisten"));
}
function El(e) {
	return Sl[e] ?? String(e ?? "").replaceAll("_", " ");
}
function Dl(e) {
	if (Cl[e]) return Cl[e];
	let t = String(e).replace(/_id$/, "").replaceAll("_", " ").trim();
	return t === "" ? "Keterangan" : t.charAt(0).toUpperCase() + t.slice(1);
}
function Ol(e, t) {
	if (t == null || t === "") return "—";
	if (typeof t == "boolean") return t ? "Ya" : "Tidak";
	if (Array.isArray(t)) return t.map((t) => Ol(e, t)).join(", ");
	if (typeof t == "object") return Object.entries(t).map(([e, t]) => `${Dl(e)}: ${Ol(e, t)}`).join(" · ");
	if (typeof t == "number") return /amount|nominal|price|total/i.test(e) ? Al(t) : new Intl.NumberFormat("id-ID").format(t);
	let n = String(t).trim();
	if (wl[n]) return wl[n];
	if (/amount|nominal|price|total/i.test(e) && /^\d+(?:[.,]\d+)?$/.test(n)) return Al(Number(n.replace(",", ".")));
	if (/^\d{4}-\d{2}-\d{2}(?:T|\s|$)/.test(n)) {
		let e = new Date(n.replace(" ", "T"));
		if (!Number.isNaN(e.getTime())) return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(e);
	}
	return n;
}
function kl(e) {
	return !e || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, e]) => e != null && e !== "").map(([e, t]) => ({
		key: e,
		label: Dl(e),
		value: Ol(e, t)
	}));
}
function Al(e) {
	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency: "IDR",
		maximumFractionDigits: 0
	}).format(e);
}
function jl(e) {
	if (typeof e == "string") {
		let t = e.trim();
		if (t.startsWith("{") || t.startsWith("[")) try {
			return JSON.stringify(JSON.parse(t), null, 2);
		} catch {
			return e;
		}
		return e;
	}
	try {
		return JSON.stringify(e, null, 2);
	} catch {
		return String(e);
	}
}
// resources/js/ApprovalCard.vue
var Ml = { class: "fc-approval" }, Nl = { class: "fc-approval-action" }, Pl = {
	key: 0,
	class: "fc-approval-table"
}, Fl = { scope: "row" }, Il = { class: "fc-approval-actions" }, Ll = ["disabled"], Rl = ["disabled"], zl = {
	__name: "ApprovalCard",
	props: {
		approval: {
			type: Object,
			required: !0
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["approve", "reject"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = $(() => String(n.approval.reason ?? "").trim()), a = $(() => i.value || Tl(n.approval.tool)), o = $(() => kl(n.approval.arguments));
		return (t, n) => (q(), J("div", Ml, [
			n[2] ||= Y("div", { class: "fc-approval-head" }, [Y("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "1.9",
				class: "fc-icon-sm"
			}, [Y("path", {
				d: "M12 9v4M12 17h.01M10.3 3.9 2.6 17.4A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z",
				"stroke-linejoin": "round"
			})]), Y("span", null, "Persetujuan diperlukan")], -1),
			Y("p", Nl, D(a.value), 1),
			o.value.length > 0 ? (q(), J("table", Pl, [Y("tbody", null, [(q(!0), J(W, null, Tr(o.value, (e) => (q(), J("tr", { key: e.key }, [Y("th", Fl, D(e.label), 1), Y("td", null, D(e.value), 1)]))), 128))])])) : Z("", !0),
			Y("div", Il, [Y("button", {
				type: "button",
				class: "fc-button fc-button--success",
				disabled: e.disabled,
				onClick: n[0] ||= (e) => r("approve")
			}, " Setujui ", 8, Ll), Y("button", {
				type: "button",
				class: "fc-button fc-button--danger",
				disabled: e.disabled,
				onClick: n[1] ||= (e) => r("reject")
			}, " Tolak ", 8, Rl)])
		]));
	}
}, Bl = {
	key: 0,
	class: "fc-composer-files"
}, Vl = ["onClick"], Hl = { class: "fc-composer-row" }, Ul = { class: "fc-input-wrap" }, Wl = {
	key: 0,
	class: "fc-command-popup",
	role: "listbox"
}, Gl = ["aria-selected", "onMousedown"], Kl = { class: "fc-command-name" }, ql = {
	key: 0,
	class: "fc-command-args"
}, Jl = { class: "fc-command-desc" }, Yl = ["placeholder", "disabled"], Xl = { class: "fc-composer-actions" }, Zl = ["accept"], Ql = ["disabled"], $l = ["disabled"], eu = { class: "fc-composer-meta" }, tu = { key: 0 }, nu = {
	key: 1,
	class: "fc-validation"
}, ru = 84, iu = {
	__name: "ChatComposer",
	props: {
		chat: {
			type: Object,
			required: !0
		},
		placeholder: {
			type: String,
			default: ""
		},
		commands: {
			type: Array,
			default: () => []
		},
		streaming: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ Xt(null), r = /* @__PURE__ */ Xt(null), i = /* @__PURE__ */ Xt(0), a = /* @__PURE__ */ Xt(""), o = $(() => Array.isArray(t.chat.composer.files) ? t.chat.composer.files : []), s = $(() => Array.isArray(t.chat.composer.rejectedFiles) ? t.chat.composer.rejectedFiles : []), c = $(() => String(t.chat.composer.draft ?? ""));
		function l() {
			let e = r.value;
			e && (e.style.height = "auto", e.style.height = `${Math.min(e.scrollHeight, ru)}px`);
		}
		hr(() => Sn(l)), Hn(c, () => Sn(l));
		let u = $(() => {
			let e = t.chat.validationErrors ?? {};
			return Object.values(e).flatMap((e) => Array.isArray(e) ? e : typeof e == "string" ? [e] : []);
		}), d = $(() => c.value.trim() !== "" || o.value.length > 0), f = $(() => {
			if (!c.value.startsWith("/") || c.value.includes(" ")) return [];
			let e = c.value.slice(1).toLowerCase();
			return t.commands.filter((t) => String(t.name ?? "").startsWith(e)).slice(0, 8);
		}), p = $(() => !t.streaming && f.value.length > 0 && a.value !== c.value);
		function m(e) {
			let n = e.target?.files;
			n && n.length > 0 && t.chat.composer.addFiles(n), e.target && (e.target.value = "");
		}
		function h() {
			d.value && !t.streaming && t.chat.composer.submit();
		}
		function g(e) {
			t.chat.composer.draft = `/${e.name} `, i.value = 0, a.value = "", Sn(() => r.value?.focus());
		}
		function _(e) {
			if (p.value) {
				if (e.key === "ArrowDown" || e.key === "ArrowUp") {
					e.preventDefault();
					let t = e.key === "ArrowDown" ? 1 : -1, n = f.value.length;
					i.value = (i.value + t + n) % n;
					return;
				}
				if (e.key === "Tab" || e.key === "Enter") {
					e.preventDefault(), g(f.value[i.value] ?? f.value[0]);
					return;
				}
				if (e.key === "Escape") {
					e.preventDefault(), a.value = c.value;
					return;
				}
			}
			e.key === "Enter" && !e.shiftKey && !e.isComposing && (e.preventDefault(), h());
		}
		return (t, a) => (q(), J("form", {
			class: "fc-composer",
			onSubmit: wo(h, ["prevent"])
		}, [
			o.value.length > 0 ? (q(), J("div", Bl, [(q(!0), J(W, null, Tr(o.value, (t) => (q(), J("span", {
				key: `${t.name}-${t.size}`,
				class: "fc-composer-file"
			}, [na(D(t.name) + " ", 1), Y("button", {
				type: "button",
				class: "fc-composer-file-remove",
				title: "Hapus lampiran",
				onClick: (n) => e.chat.composer.removeFile(t)
			}, " × ", 8, Vl)]))), 128))])) : Z("", !0),
			Y("div", Hl, [Y("div", Ul, [p.value ? (q(), J("div", Wl, [(q(!0), J(W, null, Tr(f.value, (e, t) => (q(), J("button", {
				key: e.name,
				type: "button",
				role: "option",
				"aria-selected": t === i.value,
				class: ve(["fc-command-option", { "fc-command-option--active": t === i.value }]),
				onMousedown: wo((t) => g(e), ["prevent"])
			}, [
				Y("span", Kl, "/" + D(e.name), 1),
				e.args ? (q(), J("span", ql, D(e.args), 1)) : Z("", !0),
				Y("span", Jl, D(e.description), 1)
			], 42, Gl))), 128))])) : Z("", !0), In(Y("textarea", {
				ref_key: "textarea",
				ref: r,
				"onUpdate:modelValue": a[0] ||= (t) => e.chat.composer.draft = t,
				class: "fc-textarea",
				rows: "1",
				placeholder: e.placeholder || "Tulis pesan...",
				disabled: e.streaming,
				onInput: l,
				onKeydown: _
			}, null, 40, Yl), [[xo, e.chat.composer.draft]])]), Y("div", Xl, [
				Y("input", {
					ref_key: "fileInput",
					ref: n,
					type: "file",
					multiple: "",
					accept: e.chat.composer.accept,
					class: "fc-file-input",
					onChange: m
				}, null, 40, Zl),
				Y("button", {
					type: "button",
					class: "fc-icon-button",
					title: "Lampirkan berkas non-PII",
					disabled: e.streaming,
					onClick: a[1] ||= (e) => n.value?.click()
				}, [...a[3] ||= [Y("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.8",
					class: "fc-icon-sm"
				}, [Y("path", {
					d: "m20.5 11.5-8.7 8.7a5 5 0 0 1-7.1-7.1l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4l7.8-7.8",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				})], -1)]], 8, Ql),
				e.streaming ? (q(), J("button", {
					key: 0,
					type: "button",
					class: "fc-icon-button",
					title: "Hentikan jawaban",
					onClick: a[2] ||= (t) => e.chat.cancel()
				}, [...a[4] ||= [Y("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.8",
					class: "fc-icon-sm"
				}, [Y("rect", {
					x: "7",
					y: "7",
					width: "10",
					height: "10",
					rx: "1.5"
				})], -1)]])) : (q(), J("button", {
					key: 1,
					type: "submit",
					class: "fc-icon-button",
					title: "Kirim",
					disabled: !d.value
				}, [...a[5] ||= [Y("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.8",
					class: "fc-icon-sm"
				}, [Y("path", {
					d: "m4 4 16 8-16 8 3.5-8L4 4Z",
					"stroke-linejoin": "round"
				})], -1)]], 8, $l))
			])]),
			Y("div", eu, [a[6] ||= Y("span", null, "Lampiran gambar, PDF, atau teks non-PII. Ketik / untuk perintah cepat. Enter mengirim, Shift+Enter baris baru.", -1), o.value.length > 0 ? (q(), J("span", tu, D(o.value.length) + " lampiran", 1)) : Z("", !0)]),
			(q(!0), J(W, null, Tr(s.value, (e) => (q(), J("p", {
				key: `rejected-${e.file?.name ?? e.reason}`,
				class: "fc-validation"
			}, D(e.file?.name ?? "Berkas") + ": " + D(e.reason), 1))), 128)),
			(q(!0), J(W, null, Tr(u.value, (e) => (q(), J("p", {
				key: e,
				class: "fc-validation"
			}, D(e), 1))), 128)),
			e.chat.waitingSeconds > 0 ? (q(), J("p", nu, " Menunggu giliran jawaban… " + D(e.chat.waitingSeconds) + " detik. ", 1)) : Z("", !0)
		], 32));
	}
}, au = { class: "fc-tool" }, ou = { class: "fc-tool-head" }, su = { class: "fc-tool-title" }, cu = {
	key: 0,
	class: "fc-tool-rows"
}, lu = {
	key: 1,
	class: "fc-tool-output"
}, uu = {
	__name: "ToolCard",
	props: { part: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = e, n = $(() => Tl(t.part.toolName)), r = $(() => El(t.part.state)), i = $(() => t.part.state === "error" || t.part.state === "denied" ? "fc-tool-state fc-tool-state--error" : "fc-tool-state"), a = $(() => kl(t.part.input)), o = $(() => {
			let e = t.part.output ?? t.part.errorText;
			return e == null || e === "" ? null : jl(e);
		});
		return (e, t) => (q(), J("details", au, [
			Y("summary", ou, [Y("span", su, D(n.value), 1), Y("span", { class: ve(i.value) }, D(r.value), 3)]),
			a.value.length > 0 ? (q(), J("dl", cu, [(q(!0), J(W, null, Tr(a.value, (e) => (q(), J(W, { key: e.key }, [Y("dt", null, D(e.label), 1), Y("dd", null, D(e.value), 1)], 64))), 128))])) : Z("", !0),
			o.value ? (q(), J("pre", lu, D(o.value), 1)) : Z("", !0)
		]));
	}
}, du = { class: "fc-message-role" }, fu = { class: "fc-bubble" }, pu = {
	key: 0,
	class: "fc-thinking",
	"aria-label": "Asisten sedang menyusun jawaban"
}, mu = {
	key: 1,
	class: "fc-parts"
}, hu = ["innerHTML"], gu = {
	key: 2,
	class: "fc-parts"
}, _u = ["innerHTML"], vu = {
	key: 1,
	class: "fc-reasoning"
}, yu = ["innerHTML"], bu = {
	key: 3,
	class: "fc-tool"
}, xu = { class: "fc-tool-head" }, Su = { class: "fc-tool-state" }, Cu = ["href"], wu = {
	key: 5,
	class: "fc-file-part"
}, Tu = ["src", "alt"], Eu = ["href"], Du = { class: "fc-file-name" }, Ou = {
	key: 2,
	class: "fc-file"
}, ku = { class: "fc-file-name" }, Au = {
	key: 3,
	class: "fc-message-error"
}, ju = {
	__name: "MessageItem",
	props: {
		message: {
			type: Object,
			required: !0
		},
		isAwaitingContent: {
			type: Function,
			required: !0
		}
	},
	setup(e) {
		let t = e, n = $(() => t.message.role === "user"), r = $(() => Array.isArray(t.message.parts) ? t.message.parts : []);
		function i(e) {
			return Zc(e ?? "");
		}
		function a(e) {
			return typeof e.mediaType == "string" && e.mediaType.startsWith("image/");
		}
		function o(e) {
			return e.filename || "Lampiran";
		}
		return (t, s) => (q(), J("article", { class: ve(["fc-message", n.value ? "fc-message--user" : "fc-message--assistant"]) }, [Y("span", du, D(n.value ? "Anda" : "Asisten"), 1), Y("div", fu, [e.isAwaitingContent(e.message) ? (q(), J("div", pu, [...s[0] ||= [
			Y("span", null, null, -1),
			Y("span", null, null, -1),
			Y("span", null, null, -1)
		]])) : r.value.length === 0 ? (q(), J("div", mu, [e.message.content ? (q(), J("div", {
			key: 0,
			innerHTML: i(e.message.content)
		}, null, 8, hu)) : Z("", !0)])) : (q(), J("div", gu, [(q(!0), J(W, null, Tr(r.value, (t, n) => (q(), J(W, { key: `${e.message.key}-${n}` }, [t.type === "text" ? (q(), J("div", {
			key: 0,
			innerHTML: i(t.text)
		}, null, 8, _u)) : t.type === "reasoning" ? (q(), J("details", vu, [s[1] ||= Y("summary", null, "Proses berpikir", -1), Y("div", {
			class: "fc-reasoning-body",
			innerHTML: i(t.text)
		}, null, 8, yu)])) : t.type === "dynamic-tool" ? (q(), Ji(uu, {
			key: 2,
			part: t
		}, null, 8, ["part"])) : t.type === "provider-tool" ? (q(), J("div", bu, [Y("div", xu, [Y("span", null, D(t.toolName), 1), Y("span", Su, D(t.state), 1)])])) : t.type === "source-url" ? (q(), J("a", {
			key: 4,
			href: t.url,
			target: "_blank",
			rel: "noreferrer noopener",
			class: "fc-source"
		}, D(t.title || t.url), 9, Cu)) : t.type === "file" ? (q(), J("div", wu, [a(t) && t.url ? (q(), J("img", {
			key: 0,
			src: t.url,
			alt: o(t),
			class: "fc-attachment-image",
			loading: "lazy"
		}, null, 8, Tu)) : t.url ? (q(), J("a", {
			key: 1,
			href: t.url,
			target: "_blank",
			rel: "noreferrer noopener",
			class: "fc-file"
		}, [s[2] ||= Y("svg", {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			"stroke-width": "1.8",
			class: "fc-icon-sm"
		}, [Y("path", {
			d: "M14 3v5h5M7 3h7l5 5v13H7z",
			"stroke-linejoin": "round"
		})], -1), Y("span", Du, D(o(t)), 1)], 8, Eu)) : (q(), J("span", Ou, [Y("span", ku, D(o(t)), 1)]))])) : Z("", !0)], 64))), 128))])), e.message.error ? (q(), J("p", Au, D(e.message.error), 1)) : Z("", !0)])], 2));
	}
}, Mu = {
	class: "fc-transcript-follower",
	"aria-hidden": "true"
}, Nu = 96, Pu = {
	__name: "TranscriptFollower",
	props: { chat: {
		type: Object,
		required: !0
	} },
	setup(e) {
		let t = e, n = null, r = null, i = !0;
		function a(e) {
			return e.scrollHeight - e.scrollTop - e.clientHeight <= Nu;
		}
		function o() {
			n && (n.scrollTop = n.scrollHeight);
		}
		function s() {
			n && (i = a(n));
		}
		function c() {
			i && o();
		}
		function l() {
			r?.disconnect(), r = null, n && (n.removeEventListener("scroll", s), n.removeEventListener("load", c, { capture: !0 })), n = null;
		}
		function u(e) {
			l(), e instanceof Element && (n = e, i = !0, n.addEventListener("scroll", s, { passive: !0 }), n.addEventListener("load", c, { capture: !0 }), r = new MutationObserver(() => {
				i && o();
			}), r.observe(n, {
				childList: !0,
				subtree: !0,
				characterData: !0
			}), requestAnimationFrame(o));
		}
		return Hn(() => t.chat?.composer?.container?.value ?? t.chat?.composer?.container ?? null, u, {
			immediate: !0,
			flush: "post"
		}), Hn(() => t.chat?.streaming, (e) => {
			e && (i = !0, o());
		}), vr(l), (e, t) => (q(), J("span", Mu));
	}
}, Fu = { class: "fc-chat-app" }, Iu = {
	key: 0,
	class: "fc-chat-head"
}, Lu = { class: "fc-chat-head-main" }, Ru = { class: "fc-chat-title" }, zu = { class: "fc-chat-subtitle" }, Bu = { class: "fc-chat-status" }, Vu = {
	key: 0,
	class: "fc-empty"
}, Hu = {
	key: 0,
	class: "fc-empty-copy"
}, Uu = {
	key: 1,
	class: "fc-suggestions"
}, Wu = ["onClick"], Gu = {
	key: 2,
	class: "fc-quick-commands"
}, Ku = ["onClick"], qu = {
	key: 1,
	class: "fc-error"
}, Ju = ["onClick"], Yu = {
	__name: "ChatApp",
	props: {
		initialPayload: {
			type: Object,
			required: !0
		},
		rootId: {
			type: String,
			required: !0
		},
		placeholder: {
			type: String,
			default: ""
		},
		initialContextLabel: {
			type: String,
			default: ""
		},
		assistantTitle: {
			type: String,
			default: "Asisten"
		},
		defaultContextLabel: {
			type: String,
			default: "Konteks workspace aktif"
		},
		emptyCopy: {
			type: String,
			default: ""
		},
		showHeader: {
			type: Boolean,
			default: !0
		},
		suggestions: {
			type: Array,
			default: () => []
		},
		quickCommands: {
			type: Array,
			default: () => []
		},
		commands: {
			type: Array,
			default: () => []
		}
	},
	setup(e) {
		let t = e, n = /* @__PURE__ */ Xt(t.initialPayload), r = /* @__PURE__ */ Xt(t.initialContextLabel);
		function i(e) {
			let i = e?.detail ?? {};
			i.id === t.rootId && (i.payload && typeof i.payload == "object" && (n.value = i.payload), "contextLabel" in i && (r.value = typeof i.contextLabel == "string" ? i.contextLabel : ""));
		}
		function a(e, t) {
			e.composer.submit(t);
		}
		return hr(() => window.addEventListener("filament-converse:payload", i)), vr(() => window.removeEventListener("filament-converse:payload", i)), (t, i) => (q(), J("div", Fu, [X(L(bl), {
			chat: n.value,
			"anchor-prompts": !1
		}, {
			default: Fn((t) => [
				e.showHeader ? (q(), J("header", Iu, [Y("div", Lu, [i[0] ||= Y("span", {
					class: "fc-chat-avatar",
					"aria-hidden": "true"
				}, [Y("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "1.8",
					class: "fc-icon-sm"
				}, [Y("path", {
					d: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1",
					"stroke-linecap": "round"
				}), Y("circle", {
					cx: "12",
					cy: "12",
					r: "3.25"
				})])], -1), Y("div", null, [Y("p", Ru, D(e.assistantTitle), 1), Y("p", zu, [r.value ? (q(), J(W, { key: 0 }, [na(D(r.value), 1)], 64)) : (q(), J(W, { key: 1 }, [na(D(e.defaultContextLabel), 1)], 64))])])]), Y("div", Bu, [Y("span", { class: ve(["fc-chat-status-dot", { "fc-chat-status-dot--streaming": t.streaming }]) }, null, 2), Y("span", null, D(t.streaming ? "Menjawab…" : t.status === "error" ? "Gagal" : "Siap"), 1)])])) : Z("", !0),
				Y("div", {
					class: "fc-transcript",
					ref: t.composer.container
				}, [
					t.messages.length === 0 && !t.streaming ? (q(), J("div", Vu, [
						i[1] ||= Y("span", {
							class: "fc-empty-icon",
							"aria-hidden": "true"
						}, [Y("svg", {
							viewBox: "0 0 24 24",
							fill: "none",
							stroke: "currentColor",
							"stroke-width": "1.7",
							class: "fc-icon-lg"
						}, [Y("path", {
							d: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1",
							"stroke-linecap": "round"
						}), Y("circle", {
							cx: "12",
							cy: "12",
							r: "3.25"
						})])], -1),
						i[2] ||= Y("p", { class: "fc-empty-title" }, "Mulai percakapan", -1),
						e.emptyCopy ? (q(), J("p", Hu, D(e.emptyCopy), 1)) : Z("", !0),
						e.suggestions.length > 0 ? (q(), J("div", Uu, [(q(!0), J(W, null, Tr(e.suggestions, (e) => (q(), J("button", {
							key: e,
							type: "button",
							class: "fc-suggestion",
							onClick: (n) => a(t, e)
						}, D(e), 9, Wu))), 128))])) : Z("", !0),
						e.quickCommands.length > 0 ? (q(), J("div", Gu, [(q(!0), J(W, null, Tr(e.quickCommands, (e) => (q(), J("button", {
							key: e.command,
							type: "button",
							class: "fc-quick-command",
							onClick: (n) => a(t, e.command)
						}, D(e.label), 9, Ku))), 128))])) : Z("", !0)
					])) : Z("", !0),
					(q(!0), J(W, null, Tr(t.messages, (e) => (q(), Ji(ju, {
						key: e.key,
						message: e,
						"is-awaiting-content": t.isAwaitingContent
					}, null, 8, ["message", "is-awaiting-content"]))), 128)),
					(q(!0), J(W, null, Tr(t.pendingApprovals, (e) => (q(), Ji(zl, {
						key: e.id,
						approval: e,
						disabled: !t.can.approve || t.streaming || !!t.decisions?.[e.id],
						onApprove: (n) => t.approve(e.id),
						onReject: (n) => t.reject(e.id)
					}, null, 8, [
						"approval",
						"disabled",
						"onApprove",
						"onReject"
					]))), 128)),
					Y("div", { style: pe(t.composer.spacerStyle) }, null, 4),
					X(Pu, { chat: t }, null, 8, ["chat"])
				], 512),
				t.error ? (q(), J("div", qu, [Y("span", null, D(t.error), 1), Y("button", {
					type: "button",
					class: "fc-error-clear",
					onClick: t.clearError
				}, "Tutup", 8, Ju)])) : Z("", !0),
				X(iu, {
					chat: t,
					commands: e.commands,
					placeholder: e.placeholder,
					streaming: t.streaming
				}, null, 8, [
					"chat",
					"commands",
					"placeholder",
					"streaming"
				])
			]),
			_: 1
		}, 8, ["chat"])]));
	}
}, Xu = /* @__PURE__ */ new Map();
function Zu(e) {
	let t = e.querySelector("[data-filament-converse-payload]");
	if (!t) return null;
	try {
		return JSON.parse(t.textContent ?? "null");
	} catch {
		return null;
	}
}
function Qu(e, t, n) {
	let r = e.dataset[t];
	if (!r) return n;
	try {
		return JSON.parse(r) ?? n;
	} catch {
		return n;
	}
}
function $u() {
	for (let [e, t] of Xu.entries()) e.isConnected || (t.unmount(), Xu.delete(e));
}
function ed(e) {
	if (Xu.has(e)) return;
	let t = Zu(e);
	if (!t) return;
	let n = Oo(Yu, {
		initialPayload: t,
		rootId: e.dataset.rootId ?? "",
		placeholder: e.dataset.placeholder ?? "",
		initialContextLabel: e.dataset.contextLabel ?? "",
		assistantTitle: e.dataset.assistantTitle ?? "Asisten",
		emptyCopy: e.dataset.emptyCopy ?? "",
		defaultContextLabel: e.dataset.defaultContext || "Konteks workspace aktif",
		showHeader: e.dataset.showHeader !== "0",
		suggestions: Qu(e, "suggestions", []),
		quickCommands: Qu(e, "quickCommands", []),
		commands: Qu(e, "commands", [])
	});
	Xu.set(e, n), n.mount(e);
}
function td() {
	$u(), document.querySelectorAll("[data-filament-converse]").forEach((e) => {
		e instanceof HTMLElement && ed(e);
	});
}
document.addEventListener("DOMContentLoaded", td), document.addEventListener("livewire:navigating", $u), document.addEventListener("livewire:navigated", td), document.addEventListener("livewire:init", () => {
	td(), window.Livewire?.hook?.("morph.updated", () => {
		queueMicrotask(td);
	});
}), document.readyState !== "loading" && td();
