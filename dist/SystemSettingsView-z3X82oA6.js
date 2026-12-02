import { ac as St, j as Ce, aa as In, at as Zn, au as Ze, d as Wn, av as er, E as Yn, aw as tr, G as Ln, ax as Dn, D as nr, c as $e, a as Le, e as Be, y as Bn, h as qn, t as rr, w as ir, b as or, X as ar, i as lr, C as ur, o as Ve } from "./index-BOHbbpdR.js";
const sr = In`
  query SystemSettings {
    systemSettings {
      id
      sendSuccessfulPurchaseEmail
      textBottomIndexPage
    }
  }
`, fr = In`
  mutation UpdateSystemSettings($input: UpdateSystemSettingsInput!) {
    updateSystemSettings(input: $input) {
      id
      sendSuccessfulPurchaseEmail
      textBottomIndexPage
    }
  }
`, cr = In`
  mutation ClearSystemCache {
    clearSystemCache
  }
`, hr = (X) => {
  const re = Ce(null), M = Ce(!1), O = Ce(!1), y = Ce(!1), P = Ce("");
  async function N() {
    M.value = !0, y.value = !1;
    try {
      const { data: v } = await X.query({
        query: sr,
        fetchPolicy: "network-only"
      });
      re.value = v.systemSettings;
    } catch {
      y.value = !0, P.value = "Failed to load system settings";
    } finally {
      M.value = !1;
    }
  }
  async function S(v, u) {
    O.value = !0, y.value = !1;
    try {
      const { data: i } = await X.mutate({
        mutation: fr,
        variables: { input: { sendSuccessfulPurchaseEmail: v, textBottomIndexPage: u } }
      });
      return i?.updateSystemSettings && (re.value = i.updateSystemSettings), !0;
    } catch {
      return y.value = !0, P.value = "Failed to update settings", !1;
    } finally {
      O.value = !1;
    }
  }
  async function g() {
    O.value = !0, y.value = !1;
    try {
      const { data: v } = await X.mutate({
        mutation: cr
      });
      return !!v?.clearSystemCache;
    } catch {
      return y.value = !0, P.value = "Failed to clear cache", !1;
    } finally {
      O.value = !1;
    }
  }
  return {
    settings: St(re),
    isLoading: St(M),
    isSaving: St(O),
    hasError: St(y),
    errorMessage: St(P),
    fetchSettings: N,
    updateSettings: S,
    clearCache: g
  };
};
var Gt = { exports: {} };
var dr = Gt.exports, Cn;
function vr() {
  return Cn || (Cn = 1, (function(X, re) {
    (function(O, y) {
      X.exports = y();
    })(typeof self < "u" ? self : dr, function() {
      return (
        /******/
        (function(M) {
          var O = {};
          function y(P) {
            if (O[P])
              return O[P].exports;
            var N = O[P] = {
              /******/
              i: P,
              /******/
              l: !1,
              /******/
              exports: {}
              /******/
            };
            return M[P].call(N.exports, N, N.exports, y), N.l = !0, N.exports;
          }
          return y.m = M, y.c = O, y.d = function(P, N, S) {
            y.o(P, N) || Object.defineProperty(P, N, {
              /******/
              configurable: !1,
              /******/
              enumerable: !0,
              /******/
              get: S
              /******/
            });
          }, y.n = function(P) {
            var N = P && P.__esModule ? (
              /******/
              function() {
                return P.default;
              }
            ) : (
              /******/
              function() {
                return P;
              }
            );
            return y.d(N, "a", N), N;
          }, y.o = function(P, N) {
            return Object.prototype.hasOwnProperty.call(P, N);
          }, y.p = "", y(y.s = 109);
        })([
          /* 0 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", { value: !0 });
            var P = y(17), N = y(18), S = y(19), g = y(45), v = y(46), u = y(47), i = y(48), e = y(49), n = y(12), h = y(32), s = y(33), c = y(31), a = y(1), o = {
              Scope: a.Scope,
              create: a.create,
              find: a.find,
              query: a.query,
              register: a.register,
              Container: P.default,
              Format: N.default,
              Leaf: S.default,
              Embed: i.default,
              Scroll: g.default,
              Block: u.default,
              Inline: v.default,
              Text: e.default,
              Attributor: {
                Attribute: n.default,
                Class: h.default,
                Style: s.default,
                Store: c.default
              }
            };
            O.default = o;
          }),
          /* 1 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var c = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(a, o) {
                a.__proto__ = o;
              } || function(a, o) {
                for (var r in o) o.hasOwnProperty(r) && (a[r] = o[r]);
              };
              return function(a, o) {
                c(a, o);
                function r() {
                  this.constructor = a;
                }
                a.prototype = o === null ? Object.create(o) : (r.prototype = o.prototype, new r());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = (
              /** @class */
              (function(c) {
                P(a, c);
                function a(o) {
                  var r = this;
                  return o = "[Parchment] " + o, r = c.call(this, o) || this, r.message = o, r.name = r.constructor.name, r;
                }
                return a;
              })(Error)
            );
            O.ParchmentError = N;
            var S = {}, g = {}, v = {}, u = {};
            O.DATA_KEY = "__blot";
            var i;
            (function(c) {
              c[c.TYPE = 3] = "TYPE", c[c.LEVEL = 12] = "LEVEL", c[c.ATTRIBUTE = 13] = "ATTRIBUTE", c[c.BLOT = 14] = "BLOT", c[c.INLINE = 7] = "INLINE", c[c.BLOCK = 11] = "BLOCK", c[c.BLOCK_BLOT = 10] = "BLOCK_BLOT", c[c.INLINE_BLOT = 6] = "INLINE_BLOT", c[c.BLOCK_ATTRIBUTE = 9] = "BLOCK_ATTRIBUTE", c[c.INLINE_ATTRIBUTE = 5] = "INLINE_ATTRIBUTE", c[c.ANY = 15] = "ANY";
            })(i = O.Scope || (O.Scope = {}));
            function e(c, a) {
              var o = h(c);
              if (o == null)
                throw new N("Unable to create " + c + " blot");
              var r = o, t = (
                // @ts-ignore
                c instanceof Node || c.nodeType === Node.TEXT_NODE ? c : r.create(a)
              );
              return new r(t, a);
            }
            O.create = e;
            function n(c, a) {
              return a === void 0 && (a = !1), c == null ? null : c[O.DATA_KEY] != null ? c[O.DATA_KEY].blot : a ? n(c.parentNode, a) : null;
            }
            O.find = n;
            function h(c, a) {
              a === void 0 && (a = i.ANY);
              var o;
              if (typeof c == "string")
                o = u[c] || S[c];
              else if (c instanceof Text || c.nodeType === Node.TEXT_NODE)
                o = u.text;
              else if (typeof c == "number")
                c & i.LEVEL & i.BLOCK ? o = u.block : c & i.LEVEL & i.INLINE && (o = u.inline);
              else if (c instanceof HTMLElement) {
                var r = (c.getAttribute("class") || "").split(/\s+/);
                for (var t in r)
                  if (o = g[r[t]], o)
                    break;
                o = o || v[c.tagName];
              }
              return o == null ? null : a & i.LEVEL & o.scope && a & i.TYPE & o.scope ? o : null;
            }
            O.query = h;
            function s() {
              for (var c = [], a = 0; a < arguments.length; a++)
                c[a] = arguments[a];
              if (c.length > 1)
                return c.map(function(t) {
                  return s(t);
                });
              var o = c[0];
              if (typeof o.blotName != "string" && typeof o.attrName != "string")
                throw new N("Invalid definition");
              if (o.blotName === "abstract")
                throw new N("Cannot register abstract class");
              if (u[o.blotName || o.attrName] = o, typeof o.keyName == "string")
                S[o.keyName] = o;
              else if (o.className != null && (g[o.className] = o), o.tagName != null) {
                Array.isArray(o.tagName) ? o.tagName = o.tagName.map(function(t) {
                  return t.toUpperCase();
                }) : o.tagName = o.tagName.toUpperCase();
                var r = Array.isArray(o.tagName) ? o.tagName : [o.tagName];
                r.forEach(function(t) {
                  (v[t] == null || o.className == null) && (v[t] = o);
                });
              }
              return o;
            }
            O.register = s;
          }),
          /* 2 */
          /***/
          (function(M, O, y) {
            var P = y(51), N = y(11), S = y(3), g = y(20), v = "\0", u = function(i) {
              Array.isArray(i) ? this.ops = i : i != null && Array.isArray(i.ops) ? this.ops = i.ops : this.ops = [];
            };
            u.prototype.insert = function(i, e) {
              var n = {};
              return i.length === 0 ? this : (n.insert = i, e != null && typeof e == "object" && Object.keys(e).length > 0 && (n.attributes = e), this.push(n));
            }, u.prototype.delete = function(i) {
              return i <= 0 ? this : this.push({ delete: i });
            }, u.prototype.retain = function(i, e) {
              if (i <= 0) return this;
              var n = { retain: i };
              return e != null && typeof e == "object" && Object.keys(e).length > 0 && (n.attributes = e), this.push(n);
            }, u.prototype.push = function(i) {
              var e = this.ops.length, n = this.ops[e - 1];
              if (i = S(!0, {}, i), typeof n == "object") {
                if (typeof i.delete == "number" && typeof n.delete == "number")
                  return this.ops[e - 1] = { delete: n.delete + i.delete }, this;
                if (typeof n.delete == "number" && i.insert != null && (e -= 1, n = this.ops[e - 1], typeof n != "object"))
                  return this.ops.unshift(i), this;
                if (N(i.attributes, n.attributes)) {
                  if (typeof i.insert == "string" && typeof n.insert == "string")
                    return this.ops[e - 1] = { insert: n.insert + i.insert }, typeof i.attributes == "object" && (this.ops[e - 1].attributes = i.attributes), this;
                  if (typeof i.retain == "number" && typeof n.retain == "number")
                    return this.ops[e - 1] = { retain: n.retain + i.retain }, typeof i.attributes == "object" && (this.ops[e - 1].attributes = i.attributes), this;
                }
              }
              return e === this.ops.length ? this.ops.push(i) : this.ops.splice(e, 0, i), this;
            }, u.prototype.chop = function() {
              var i = this.ops[this.ops.length - 1];
              return i && i.retain && !i.attributes && this.ops.pop(), this;
            }, u.prototype.filter = function(i) {
              return this.ops.filter(i);
            }, u.prototype.forEach = function(i) {
              this.ops.forEach(i);
            }, u.prototype.map = function(i) {
              return this.ops.map(i);
            }, u.prototype.partition = function(i) {
              var e = [], n = [];
              return this.forEach(function(h) {
                var s = i(h) ? e : n;
                s.push(h);
              }), [e, n];
            }, u.prototype.reduce = function(i, e) {
              return this.ops.reduce(i, e);
            }, u.prototype.changeLength = function() {
              return this.reduce(function(i, e) {
                return e.insert ? i + g.length(e) : e.delete ? i - e.delete : i;
              }, 0);
            }, u.prototype.length = function() {
              return this.reduce(function(i, e) {
                return i + g.length(e);
              }, 0);
            }, u.prototype.slice = function(i, e) {
              i = i || 0, typeof e != "number" && (e = 1 / 0);
              for (var n = [], h = g.iterator(this.ops), s = 0; s < e && h.hasNext(); ) {
                var c;
                s < i ? c = h.next(i - s) : (c = h.next(e - s), n.push(c)), s += g.length(c);
              }
              return new u(n);
            }, u.prototype.compose = function(i) {
              var e = g.iterator(this.ops), n = g.iterator(i.ops), h = [], s = n.peek();
              if (s != null && typeof s.retain == "number" && s.attributes == null) {
                for (var c = s.retain; e.peekType() === "insert" && e.peekLength() <= c; )
                  c -= e.peekLength(), h.push(e.next());
                s.retain - c > 0 && n.next(s.retain - c);
              }
              for (var a = new u(h); e.hasNext() || n.hasNext(); )
                if (n.peekType() === "insert")
                  a.push(n.next());
                else if (e.peekType() === "delete")
                  a.push(e.next());
                else {
                  var o = Math.min(e.peekLength(), n.peekLength()), r = e.next(o), t = n.next(o);
                  if (typeof t.retain == "number") {
                    var l = {};
                    typeof r.retain == "number" ? l.retain = o : l.insert = r.insert;
                    var E = g.attributes.compose(r.attributes, t.attributes, typeof r.retain == "number");
                    if (E && (l.attributes = E), a.push(l), !n.hasNext() && N(a.ops[a.ops.length - 1], l)) {
                      var _ = new u(e.rest());
                      return a.concat(_).chop();
                    }
                  } else typeof t.delete == "number" && typeof r.retain == "number" && a.push(t);
                }
              return a.chop();
            }, u.prototype.concat = function(i) {
              var e = new u(this.ops.slice());
              return i.ops.length > 0 && (e.push(i.ops[0]), e.ops = e.ops.concat(i.ops.slice(1))), e;
            }, u.prototype.diff = function(i, e) {
              if (this.ops === i.ops)
                return new u();
              var n = [this, i].map(function(o) {
                return o.map(function(r) {
                  if (r.insert != null)
                    return typeof r.insert == "string" ? r.insert : v;
                  var t = o === i ? "on" : "with";
                  throw new Error("diff() called " + t + " non-document");
                }).join("");
              }), h = new u(), s = P(n[0], n[1], e), c = g.iterator(this.ops), a = g.iterator(i.ops);
              return s.forEach(function(o) {
                for (var r = o[1].length; r > 0; ) {
                  var t = 0;
                  switch (o[0]) {
                    case P.INSERT:
                      t = Math.min(a.peekLength(), r), h.push(a.next(t));
                      break;
                    case P.DELETE:
                      t = Math.min(r, c.peekLength()), c.next(t), h.delete(t);
                      break;
                    case P.EQUAL:
                      t = Math.min(c.peekLength(), a.peekLength(), r);
                      var l = c.next(t), E = a.next(t);
                      N(l.insert, E.insert) ? h.retain(t, g.attributes.diff(l.attributes, E.attributes)) : h.push(E).delete(t);
                      break;
                  }
                  r -= t;
                }
              }), h.chop();
            }, u.prototype.eachLine = function(i, e) {
              e = e || `
`;
              for (var n = g.iterator(this.ops), h = new u(), s = 0; n.hasNext(); ) {
                if (n.peekType() !== "insert") return;
                var c = n.peek(), a = g.length(c) - n.peekLength(), o = typeof c.insert == "string" ? c.insert.indexOf(e, a) - a : -1;
                if (o < 0)
                  h.push(n.next());
                else if (o > 0)
                  h.push(n.next(o));
                else {
                  if (i(h, n.next(1).attributes || {}, s) === !1)
                    return;
                  s += 1, h = new u();
                }
              }
              h.length() > 0 && i(h, {}, s);
            }, u.prototype.transform = function(i, e) {
              if (e = !!e, typeof i == "number")
                return this.transformPosition(i, e);
              for (var n = g.iterator(this.ops), h = g.iterator(i.ops), s = new u(); n.hasNext() || h.hasNext(); )
                if (n.peekType() === "insert" && (e || h.peekType() !== "insert"))
                  s.retain(g.length(n.next()));
                else if (h.peekType() === "insert")
                  s.push(h.next());
                else {
                  var c = Math.min(n.peekLength(), h.peekLength()), a = n.next(c), o = h.next(c);
                  if (a.delete)
                    continue;
                  o.delete ? s.push(o) : s.retain(c, g.attributes.transform(a.attributes, o.attributes, e));
                }
              return s.chop();
            }, u.prototype.transformPosition = function(i, e) {
              e = !!e;
              for (var n = g.iterator(this.ops), h = 0; n.hasNext() && h <= i; ) {
                var s = n.peekLength(), c = n.peekType();
                if (n.next(), c === "delete") {
                  i -= Math.min(s, i - h);
                  continue;
                } else c === "insert" && (h < i || !e) && (i += s);
                h += s;
              }
              return i;
            }, M.exports = u;
          }),
          /* 3 */
          /***/
          (function(M, O) {
            var y = Object.prototype.hasOwnProperty, P = Object.prototype.toString, N = Object.defineProperty, S = Object.getOwnPropertyDescriptor, g = function(n) {
              return typeof Array.isArray == "function" ? Array.isArray(n) : P.call(n) === "[object Array]";
            }, v = function(n) {
              if (!n || P.call(n) !== "[object Object]")
                return !1;
              var h = y.call(n, "constructor"), s = n.constructor && n.constructor.prototype && y.call(n.constructor.prototype, "isPrototypeOf");
              if (n.constructor && !h && !s)
                return !1;
              var c;
              for (c in n)
                ;
              return typeof c > "u" || y.call(n, c);
            }, u = function(n, h) {
              N && h.name === "__proto__" ? N(n, h.name, {
                enumerable: !0,
                configurable: !0,
                value: h.newValue,
                writable: !0
              }) : n[h.name] = h.newValue;
            }, i = function(n, h) {
              if (h === "__proto__")
                if (y.call(n, h)) {
                  if (S)
                    return S(n, h).value;
                } else return;
              return n[h];
            };
            M.exports = function e() {
              var n, h, s, c, a, o, r = arguments[0], t = 1, l = arguments.length, E = !1;
              for (typeof r == "boolean" && (E = r, r = arguments[1] || {}, t = 2), (r == null || typeof r != "object" && typeof r != "function") && (r = {}); t < l; ++t)
                if (n = arguments[t], n != null)
                  for (h in n)
                    s = i(r, h), c = i(n, h), r !== c && (E && c && (v(c) || (a = g(c))) ? (a ? (a = !1, o = s && g(s) ? s : []) : o = s && v(s) ? s : {}, u(r, { name: h, newValue: e(E, o, c) })) : typeof c < "u" && u(r, { name: h, newValue: c }));
              return r;
            };
          }),
          /* 4 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.default = O.BlockEmbed = O.bubbleFormats = void 0;
            var P = /* @__PURE__ */ (function() {
              function d(p, A) {
                for (var x = 0; x < A.length; x++) {
                  var I = A[x];
                  I.enumerable = I.enumerable || !1, I.configurable = !0, "value" in I && (I.writable = !0), Object.defineProperty(p, I.key, I);
                }
              }
              return function(p, A, x) {
                return A && d(p.prototype, A), x && d(p, x), p;
              };
            })(), N = function d(p, A, x) {
              p === null && (p = Function.prototype);
              var I = Object.getOwnPropertyDescriptor(p, A);
              if (I === void 0) {
                var U = Object.getPrototypeOf(p);
                return U === null ? void 0 : d(U, A, x);
              } else {
                if ("value" in I)
                  return I.value;
                var z = I.get;
                return z === void 0 ? void 0 : z.call(x);
              }
            }, S = y(3), g = r(S), v = y(2), u = r(v), i = y(0), e = r(i), n = y(16), h = r(n), s = y(6), c = r(s), a = y(7), o = r(a);
            function r(d) {
              return d && d.__esModule ? d : { default: d };
            }
            function t(d, p) {
              if (!(d instanceof p))
                throw new TypeError("Cannot call a class as a function");
            }
            function l(d, p) {
              if (!d)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return p && (typeof p == "object" || typeof p == "function") ? p : d;
            }
            function E(d, p) {
              if (typeof p != "function" && p !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof p);
              d.prototype = Object.create(p && p.prototype, { constructor: { value: d, enumerable: !1, writable: !0, configurable: !0 } }), p && (Object.setPrototypeOf ? Object.setPrototypeOf(d, p) : d.__proto__ = p);
            }
            var _ = 1, b = (function(d) {
              E(p, d);
              function p() {
                return t(this, p), l(this, (p.__proto__ || Object.getPrototypeOf(p)).apply(this, arguments));
              }
              return P(p, [{
                key: "attach",
                value: function() {
                  N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "attach", this).call(this), this.attributes = new e.default.Attributor.Store(this.domNode);
                }
              }, {
                key: "delta",
                value: function() {
                  return new u.default().insert(this.value(), (0, g.default)(this.formats(), this.attributes.values()));
                }
              }, {
                key: "format",
                value: function(x, I) {
                  var U = e.default.query(x, e.default.Scope.BLOCK_ATTRIBUTE);
                  U != null && this.attributes.attribute(U, I);
                }
              }, {
                key: "formatAt",
                value: function(x, I, U, z) {
                  this.format(U, z);
                }
              }, {
                key: "insertAt",
                value: function(x, I, U) {
                  if (typeof I == "string" && I.endsWith(`
`)) {
                    var z = e.default.create(T.blotName);
                    this.parent.insertBefore(z, x === 0 ? this : this.next), z.insertAt(0, I.slice(0, -1));
                  } else
                    N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "insertAt", this).call(this, x, I, U);
                }
              }]), p;
            })(e.default.Embed);
            b.scope = e.default.Scope.BLOCK_BLOT;
            var T = (function(d) {
              E(p, d);
              function p(A) {
                t(this, p);
                var x = l(this, (p.__proto__ || Object.getPrototypeOf(p)).call(this, A));
                return x.cache = {}, x;
              }
              return P(p, [{
                key: "delta",
                value: function() {
                  return this.cache.delta == null && (this.cache.delta = this.descendants(e.default.Leaf).reduce(function(x, I) {
                    return I.length() === 0 ? x : x.insert(I.value(), m(I));
                  }, new u.default()).insert(`
`, m(this))), this.cache.delta;
                }
              }, {
                key: "deleteAt",
                value: function(x, I) {
                  N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "deleteAt", this).call(this, x, I), this.cache = {};
                }
              }, {
                key: "formatAt",
                value: function(x, I, U, z) {
                  I <= 0 || (e.default.query(U, e.default.Scope.BLOCK) ? x + I === this.length() && this.format(U, z) : N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "formatAt", this).call(this, x, Math.min(I, this.length() - x - 1), U, z), this.cache = {});
                }
              }, {
                key: "insertAt",
                value: function(x, I, U) {
                  if (U != null) return N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "insertAt", this).call(this, x, I, U);
                  if (I.length !== 0) {
                    var z = I.split(`
`), Z = z.shift();
                    Z.length > 0 && (x < this.length() - 1 || this.children.tail == null ? N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "insertAt", this).call(this, Math.min(x, this.length() - 1), Z) : this.children.tail.insertAt(this.children.tail.length(), Z), this.cache = {});
                    var F = this;
                    z.reduce(function(q, w) {
                      return F = F.split(q, !0), F.insertAt(0, w), w.length;
                    }, x + Z.length);
                  }
                }
              }, {
                key: "insertBefore",
                value: function(x, I) {
                  var U = this.children.head;
                  N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "insertBefore", this).call(this, x, I), U instanceof h.default && U.remove(), this.cache = {};
                }
              }, {
                key: "length",
                value: function() {
                  return this.cache.length == null && (this.cache.length = N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "length", this).call(this) + _), this.cache.length;
                }
              }, {
                key: "moveChildren",
                value: function(x, I) {
                  N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "moveChildren", this).call(this, x, I), this.cache = {};
                }
              }, {
                key: "optimize",
                value: function(x) {
                  N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "optimize", this).call(this, x), this.cache = {};
                }
              }, {
                key: "path",
                value: function(x) {
                  return N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "path", this).call(this, x, !0);
                }
              }, {
                key: "removeChild",
                value: function(x) {
                  N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "removeChild", this).call(this, x), this.cache = {};
                }
              }, {
                key: "split",
                value: function(x) {
                  var I = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
                  if (I && (x === 0 || x >= this.length() - _)) {
                    var U = this.clone();
                    return x === 0 ? (this.parent.insertBefore(U, this), this) : (this.parent.insertBefore(U, this.next), U);
                  } else {
                    var z = N(p.prototype.__proto__ || Object.getPrototypeOf(p.prototype), "split", this).call(this, x, I);
                    return this.cache = {}, z;
                  }
                }
              }]), p;
            })(e.default.Block);
            T.blotName = "block", T.tagName = "P", T.defaultChild = "break", T.allowedChildren = [c.default, e.default.Embed, o.default];
            function m(d) {
              var p = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
              return d == null || (typeof d.formats == "function" && (p = (0, g.default)(p, d.formats())), d.parent == null || d.parent.blotName == "scroll" || d.parent.statics.scope !== d.statics.scope) ? p : m(d.parent, p);
            }
            O.bubbleFormats = m, O.BlockEmbed = b, O.default = T;
          }),
          /* 5 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.default = O.overload = O.expandConfig = void 0;
            var P = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(F) {
              return typeof F;
            } : function(F) {
              return F && typeof Symbol == "function" && F.constructor === Symbol && F !== Symbol.prototype ? "symbol" : typeof F;
            }, N = /* @__PURE__ */ (function() {
              function F(q, w) {
                var R = [], j = !0, H = !1, D = void 0;
                try {
                  for (var L = q[Symbol.iterator](), C; !(j = (C = L.next()).done) && (R.push(C.value), !(w && R.length === w)); j = !0)
                    ;
                } catch (K) {
                  H = !0, D = K;
                } finally {
                  try {
                    !j && L.return && L.return();
                  } finally {
                    if (H) throw D;
                  }
                }
                return R;
              }
              return function(q, w) {
                if (Array.isArray(q))
                  return q;
                if (Symbol.iterator in Object(q))
                  return F(q, w);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), S = /* @__PURE__ */ (function() {
              function F(q, w) {
                for (var R = 0; R < w.length; R++) {
                  var j = w[R];
                  j.enumerable = j.enumerable || !1, j.configurable = !0, "value" in j && (j.writable = !0), Object.defineProperty(q, j.key, j);
                }
              }
              return function(q, w, R) {
                return w && F(q.prototype, w), R && F(q, R), q;
              };
            })();
            y(50);
            var g = y(2), v = m(g), u = y(14), i = m(u), e = y(8), n = m(e), h = y(9), s = m(h), c = y(0), a = m(c), o = y(15), r = m(o), t = y(3), l = m(t), E = y(10), _ = m(E), b = y(34), T = m(b);
            function m(F) {
              return F && F.__esModule ? F : { default: F };
            }
            function d(F, q, w) {
              return q in F ? Object.defineProperty(F, q, { value: w, enumerable: !0, configurable: !0, writable: !0 }) : F[q] = w, F;
            }
            function p(F, q) {
              if (!(F instanceof q))
                throw new TypeError("Cannot call a class as a function");
            }
            var A = (0, _.default)("quill"), x = (function() {
              S(F, null, [{
                key: "debug",
                value: function(w) {
                  w === !0 && (w = "log"), _.default.level(w);
                }
              }, {
                key: "find",
                value: function(w) {
                  return w.__quill || a.default.find(w);
                }
              }, {
                key: "import",
                value: function(w) {
                  return this.imports[w] == null && A.error("Cannot import " + w + ". Are you sure it was registered?"), this.imports[w];
                }
              }, {
                key: "register",
                value: function(w, R) {
                  var j = this, H = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
                  if (typeof w != "string") {
                    var D = w.attrName || w.blotName;
                    typeof D == "string" ? this.register("formats/" + D, w, R) : Object.keys(w).forEach(function(L) {
                      j.register(L, w[L], R);
                    });
                  } else
                    this.imports[w] != null && !H && A.warn("Overwriting " + w + " with", R), this.imports[w] = R, (w.startsWith("blots/") || w.startsWith("formats/")) && R.blotName !== "abstract" ? a.default.register(R) : w.startsWith("modules") && typeof R.register == "function" && R.register();
                }
              }]);
              function F(q) {
                var w = this, R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
                if (p(this, F), this.options = I(q, R), this.container = this.options.container, this.container == null)
                  return A.error("Invalid Quill container", q);
                this.options.debug && F.debug(this.options.debug);
                var j = this.container.innerHTML.trim();
                this.container.classList.add("ql-container"), this.container.innerHTML = "", this.container.__quill = this, this.root = this.addContainer("ql-editor"), this.root.classList.add("ql-blank"), this.root.setAttribute("data-gramm", !1), this.scrollingContainer = this.options.scrollingContainer || this.root, this.emitter = new n.default(), this.scroll = a.default.create(this.root, {
                  emitter: this.emitter,
                  whitelist: this.options.formats
                }), this.editor = new i.default(this.scroll), this.selection = new r.default(this.scroll, this.emitter), this.theme = new this.options.theme(this, this.options), this.keyboard = this.theme.addModule("keyboard"), this.clipboard = this.theme.addModule("clipboard"), this.history = this.theme.addModule("history"), this.theme.init(), this.emitter.on(n.default.events.EDITOR_CHANGE, function(D) {
                  D === n.default.events.TEXT_CHANGE && w.root.classList.toggle("ql-blank", w.editor.isBlank());
                }), this.emitter.on(n.default.events.SCROLL_UPDATE, function(D, L) {
                  var C = w.selection.lastRange, K = C && C.length === 0 ? C.index : void 0;
                  U.call(w, function() {
                    return w.editor.update(null, L, K);
                  }, D);
                });
                var H = this.clipboard.convert(`<div class='ql-editor' style="white-space: normal;">` + j + "<p><br></p></div>");
                this.setContents(H), this.history.clear(), this.options.placeholder && this.root.setAttribute("data-placeholder", this.options.placeholder), this.options.readOnly && this.disable();
              }
              return S(F, [{
                key: "addContainer",
                value: function(w) {
                  var R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
                  if (typeof w == "string") {
                    var j = w;
                    w = document.createElement("div"), w.classList.add(j);
                  }
                  return this.container.insertBefore(w, R), w;
                }
              }, {
                key: "blur",
                value: function() {
                  this.selection.setRange(null);
                }
              }, {
                key: "deleteText",
                value: function(w, R, j) {
                  var H = this, D = z(w, R, j), L = N(D, 4);
                  return w = L[0], R = L[1], j = L[3], U.call(this, function() {
                    return H.editor.deleteText(w, R);
                  }, j, w, -1 * R);
                }
              }, {
                key: "disable",
                value: function() {
                  this.enable(!1);
                }
              }, {
                key: "enable",
                value: function() {
                  var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
                  this.scroll.enable(w), this.container.classList.toggle("ql-disabled", !w);
                }
              }, {
                key: "focus",
                value: function() {
                  var w = this.scrollingContainer.scrollTop;
                  this.selection.focus(), this.scrollingContainer.scrollTop = w, this.scrollIntoView();
                }
              }, {
                key: "format",
                value: function(w, R) {
                  var j = this, H = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : n.default.sources.API;
                  return U.call(this, function() {
                    var D = j.getSelection(!0), L = new v.default();
                    if (D == null)
                      return L;
                    if (a.default.query(w, a.default.Scope.BLOCK))
                      L = j.editor.formatLine(D.index, D.length, d({}, w, R));
                    else {
                      if (D.length === 0)
                        return j.selection.format(w, R), L;
                      L = j.editor.formatText(D.index, D.length, d({}, w, R));
                    }
                    return j.setSelection(D, n.default.sources.SILENT), L;
                  }, H);
                }
              }, {
                key: "formatLine",
                value: function(w, R, j, H, D) {
                  var L = this, C = void 0, K = z(w, R, j, H, D), G = N(K, 4);
                  return w = G[0], R = G[1], C = G[2], D = G[3], U.call(this, function() {
                    return L.editor.formatLine(w, R, C);
                  }, D, w, 0);
                }
              }, {
                key: "formatText",
                value: function(w, R, j, H, D) {
                  var L = this, C = void 0, K = z(w, R, j, H, D), G = N(K, 4);
                  return w = G[0], R = G[1], C = G[2], D = G[3], U.call(this, function() {
                    return L.editor.formatText(w, R, C);
                  }, D, w, 0);
                }
              }, {
                key: "getBounds",
                value: function(w) {
                  var R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, j = void 0;
                  typeof w == "number" ? j = this.selection.getBounds(w, R) : j = this.selection.getBounds(w.index, w.length);
                  var H = this.container.getBoundingClientRect();
                  return {
                    bottom: j.bottom - H.top,
                    height: j.height,
                    left: j.left - H.left,
                    right: j.right - H.left,
                    top: j.top - H.top,
                    width: j.width
                  };
                }
              }, {
                key: "getContents",
                value: function() {
                  var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.getLength() - w, j = z(w, R), H = N(j, 2);
                  return w = H[0], R = H[1], this.editor.getContents(w, R);
                }
              }, {
                key: "getFormat",
                value: function() {
                  var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : this.getSelection(!0), R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
                  return typeof w == "number" ? this.editor.getFormat(w, R) : this.editor.getFormat(w.index, w.length);
                }
              }, {
                key: "getIndex",
                value: function(w) {
                  return w.offset(this.scroll);
                }
              }, {
                key: "getLength",
                value: function() {
                  return this.scroll.length();
                }
              }, {
                key: "getLeaf",
                value: function(w) {
                  return this.scroll.leaf(w);
                }
              }, {
                key: "getLine",
                value: function(w) {
                  return this.scroll.line(w);
                }
              }, {
                key: "getLines",
                value: function() {
                  var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Number.MAX_VALUE;
                  return typeof w != "number" ? this.scroll.lines(w.index, w.length) : this.scroll.lines(w, R);
                }
              }, {
                key: "getModule",
                value: function(w) {
                  return this.theme.modules[w];
                }
              }, {
                key: "getSelection",
                value: function() {
                  var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
                  return w && this.focus(), this.update(), this.selection.getRange()[0];
                }
              }, {
                key: "getText",
                value: function() {
                  var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.getLength() - w, j = z(w, R), H = N(j, 2);
                  return w = H[0], R = H[1], this.editor.getText(w, R);
                }
              }, {
                key: "hasFocus",
                value: function() {
                  return this.selection.hasFocus();
                }
              }, {
                key: "insertEmbed",
                value: function(w, R, j) {
                  var H = this, D = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : F.sources.API;
                  return U.call(this, function() {
                    return H.editor.insertEmbed(w, R, j);
                  }, D, w);
                }
              }, {
                key: "insertText",
                value: function(w, R, j, H, D) {
                  var L = this, C = void 0, K = z(w, 0, j, H, D), G = N(K, 4);
                  return w = G[0], C = G[2], D = G[3], U.call(this, function() {
                    return L.editor.insertText(w, R, C);
                  }, D, w, R.length);
                }
              }, {
                key: "isEnabled",
                value: function() {
                  return !this.container.classList.contains("ql-disabled");
                }
              }, {
                key: "off",
                value: function() {
                  return this.emitter.off.apply(this.emitter, arguments);
                }
              }, {
                key: "on",
                value: function() {
                  return this.emitter.on.apply(this.emitter, arguments);
                }
              }, {
                key: "once",
                value: function() {
                  return this.emitter.once.apply(this.emitter, arguments);
                }
              }, {
                key: "pasteHTML",
                value: function(w, R, j) {
                  this.clipboard.dangerouslyPasteHTML(w, R, j);
                }
              }, {
                key: "removeFormat",
                value: function(w, R, j) {
                  var H = this, D = z(w, R, j), L = N(D, 4);
                  return w = L[0], R = L[1], j = L[3], U.call(this, function() {
                    return H.editor.removeFormat(w, R);
                  }, j, w);
                }
              }, {
                key: "scrollIntoView",
                value: function() {
                  this.selection.scrollIntoView(this.scrollingContainer);
                }
              }, {
                key: "setContents",
                value: function(w) {
                  var R = this, j = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : n.default.sources.API;
                  return U.call(this, function() {
                    w = new v.default(w);
                    var H = R.getLength(), D = R.editor.deleteText(0, H), L = R.editor.applyDelta(w), C = L.ops[L.ops.length - 1];
                    C != null && typeof C.insert == "string" && C.insert[C.insert.length - 1] === `
` && (R.editor.deleteText(R.getLength() - 1, 1), L.delete(1));
                    var K = D.compose(L);
                    return K;
                  }, j);
                }
              }, {
                key: "setSelection",
                value: function(w, R, j) {
                  if (w == null)
                    this.selection.setRange(null, R || F.sources.API);
                  else {
                    var H = z(w, R, j), D = N(H, 4);
                    w = D[0], R = D[1], j = D[3], this.selection.setRange(new o.Range(w, R), j), j !== n.default.sources.SILENT && this.selection.scrollIntoView(this.scrollingContainer);
                  }
                }
              }, {
                key: "setText",
                value: function(w) {
                  var R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : n.default.sources.API, j = new v.default().insert(w);
                  return this.setContents(j, R);
                }
              }, {
                key: "update",
                value: function() {
                  var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : n.default.sources.USER, R = this.scroll.update(w);
                  return this.selection.update(w), R;
                }
              }, {
                key: "updateContents",
                value: function(w) {
                  var R = this, j = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : n.default.sources.API;
                  return U.call(this, function() {
                    return w = new v.default(w), R.editor.applyDelta(w, j);
                  }, j, !0);
                }
              }]), F;
            })();
            x.DEFAULTS = {
              bounds: null,
              formats: null,
              modules: {},
              placeholder: "",
              readOnly: !1,
              scrollingContainer: null,
              strict: !0,
              theme: "default"
            }, x.events = n.default.events, x.sources = n.default.sources, x.version = "1.3.7", x.imports = {
              delta: v.default,
              parchment: a.default,
              "core/module": s.default,
              "core/theme": T.default
            };
            function I(F, q) {
              if (q = (0, l.default)(!0, {
                container: F,
                modules: {
                  clipboard: !0,
                  keyboard: !0,
                  history: !0
                }
              }, q), !q.theme || q.theme === x.DEFAULTS.theme)
                q.theme = T.default;
              else if (q.theme = x.import("themes/" + q.theme), q.theme == null)
                throw new Error("Invalid theme " + q.theme + ". Did you register it?");
              var w = (0, l.default)(!0, {}, q.theme.DEFAULTS);
              [w, q].forEach(function(H) {
                H.modules = H.modules || {}, Object.keys(H.modules).forEach(function(D) {
                  H.modules[D] === !0 && (H.modules[D] = {});
                });
              });
              var R = Object.keys(w.modules).concat(Object.keys(q.modules)), j = R.reduce(function(H, D) {
                var L = x.import("modules/" + D);
                return L == null ? A.error("Cannot load " + D + " module. Are you sure you registered it?") : H[D] = L.DEFAULTS || {}, H;
              }, {});
              return q.modules != null && q.modules.toolbar && q.modules.toolbar.constructor !== Object && (q.modules.toolbar = {
                container: q.modules.toolbar
              }), q = (0, l.default)(!0, {}, x.DEFAULTS, { modules: j }, w, q), ["bounds", "container", "scrollingContainer"].forEach(function(H) {
                typeof q[H] == "string" && (q[H] = document.querySelector(q[H]));
              }), q.modules = Object.keys(q.modules).reduce(function(H, D) {
                return q.modules[D] && (H[D] = q.modules[D]), H;
              }, {}), q;
            }
            function U(F, q, w, R) {
              if (this.options.strict && !this.isEnabled() && q === n.default.sources.USER)
                return new v.default();
              var j = w == null ? null : this.getSelection(), H = this.editor.delta, D = F();
              if (j != null && (w === !0 && (w = j.index), R == null ? j = Z(j, D, q) : R !== 0 && (j = Z(j, w, R, q)), this.setSelection(j, n.default.sources.SILENT)), D.length() > 0) {
                var L, C = [n.default.events.TEXT_CHANGE, D, H, q];
                if ((L = this.emitter).emit.apply(L, [n.default.events.EDITOR_CHANGE].concat(C)), q !== n.default.sources.SILENT) {
                  var K;
                  (K = this.emitter).emit.apply(K, C);
                }
              }
              return D;
            }
            function z(F, q, w, R, j) {
              var H = {};
              return typeof F.index == "number" && typeof F.length == "number" ? typeof q != "number" ? (j = R, R = w, w = q, q = F.length, F = F.index) : (q = F.length, F = F.index) : typeof q != "number" && (j = R, R = w, w = q, q = 0), (typeof w > "u" ? "undefined" : P(w)) === "object" ? (H = w, j = R) : typeof w == "string" && (R != null ? H[w] = R : j = w), j = j || n.default.sources.API, [F, q, H, j];
            }
            function Z(F, q, w, R) {
              if (F == null) return null;
              var j = void 0, H = void 0;
              if (q instanceof v.default) {
                var D = [F.index, F.index + F.length].map(function(G) {
                  return q.transformPosition(G, R !== n.default.sources.USER);
                }), L = N(D, 2);
                j = L[0], H = L[1];
              } else {
                var C = [F.index, F.index + F.length].map(function(G) {
                  return G < q || G === q && R === n.default.sources.USER ? G : w >= 0 ? G + w : Math.max(q, G + w);
                }), K = N(C, 2);
                j = K[0], H = K[1];
              }
              return new o.Range(j, H - j);
            }
            O.expandConfig = I, O.overload = z, O.default = x;
          }),
          /* 6 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function c(a, o) {
                for (var r = 0; r < o.length; r++) {
                  var t = o[r];
                  t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(a, t.key, t);
                }
              }
              return function(a, o, r) {
                return o && c(a.prototype, o), r && c(a, r), a;
              };
            })(), N = function c(a, o, r) {
              a === null && (a = Function.prototype);
              var t = Object.getOwnPropertyDescriptor(a, o);
              if (t === void 0) {
                var l = Object.getPrototypeOf(a);
                return l === null ? void 0 : c(l, o, r);
              } else {
                if ("value" in t)
                  return t.value;
                var E = t.get;
                return E === void 0 ? void 0 : E.call(r);
              }
            }, S = y(7), g = i(S), v = y(0), u = i(v);
            function i(c) {
              return c && c.__esModule ? c : { default: c };
            }
            function e(c, a) {
              if (!(c instanceof a))
                throw new TypeError("Cannot call a class as a function");
            }
            function n(c, a) {
              if (!c)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return a && (typeof a == "object" || typeof a == "function") ? a : c;
            }
            function h(c, a) {
              if (typeof a != "function" && a !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof a);
              c.prototype = Object.create(a && a.prototype, { constructor: { value: c, enumerable: !1, writable: !0, configurable: !0 } }), a && (Object.setPrototypeOf ? Object.setPrototypeOf(c, a) : c.__proto__ = a);
            }
            var s = (function(c) {
              h(a, c);
              function a() {
                return e(this, a), n(this, (a.__proto__ || Object.getPrototypeOf(a)).apply(this, arguments));
              }
              return P(a, [{
                key: "formatAt",
                value: function(r, t, l, E) {
                  if (a.compare(this.statics.blotName, l) < 0 && u.default.query(l, u.default.Scope.BLOT)) {
                    var _ = this.isolate(r, t);
                    E && _.wrap(l, E);
                  } else
                    N(a.prototype.__proto__ || Object.getPrototypeOf(a.prototype), "formatAt", this).call(this, r, t, l, E);
                }
              }, {
                key: "optimize",
                value: function(r) {
                  if (N(a.prototype.__proto__ || Object.getPrototypeOf(a.prototype), "optimize", this).call(this, r), this.parent instanceof a && a.compare(this.statics.blotName, this.parent.statics.blotName) > 0) {
                    var t = this.parent.isolate(this.offset(), this.length());
                    this.moveChildren(t), t.wrap(this);
                  }
                }
              }], [{
                key: "compare",
                value: function(r, t) {
                  var l = a.order.indexOf(r), E = a.order.indexOf(t);
                  return l >= 0 || E >= 0 ? l - E : r === t ? 0 : r < t ? -1 : 1;
                }
              }]), a;
            })(u.default.Inline);
            s.allowedChildren = [s, u.default.Embed, g.default], s.order = [
              "cursor",
              "inline",
              // Must be lower
              "underline",
              "strike",
              "italic",
              "bold",
              "script",
              "link",
              "code"
              // Must be higher
            ], O.default = s;
          }),
          /* 7 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = y(0), N = S(P);
            function S(e) {
              return e && e.__esModule ? e : { default: e };
            }
            function g(e, n) {
              if (!(e instanceof n))
                throw new TypeError("Cannot call a class as a function");
            }
            function v(e, n) {
              if (!e)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return n && (typeof n == "object" || typeof n == "function") ? n : e;
            }
            function u(e, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof n);
              e.prototype = Object.create(n && n.prototype, { constructor: { value: e, enumerable: !1, writable: !0, configurable: !0 } }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(e, n) : e.__proto__ = n);
            }
            var i = (function(e) {
              u(n, e);
              function n() {
                return g(this, n), v(this, (n.__proto__ || Object.getPrototypeOf(n)).apply(this, arguments));
              }
              return n;
            })(N.default.Text);
            O.default = i;
          }),
          /* 8 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function o(r, t) {
                for (var l = 0; l < t.length; l++) {
                  var E = t[l];
                  E.enumerable = E.enumerable || !1, E.configurable = !0, "value" in E && (E.writable = !0), Object.defineProperty(r, E.key, E);
                }
              }
              return function(r, t, l) {
                return t && o(r.prototype, t), l && o(r, l), r;
              };
            })(), N = function o(r, t, l) {
              r === null && (r = Function.prototype);
              var E = Object.getOwnPropertyDescriptor(r, t);
              if (E === void 0) {
                var _ = Object.getPrototypeOf(r);
                return _ === null ? void 0 : o(_, t, l);
              } else {
                if ("value" in E)
                  return E.value;
                var b = E.get;
                return b === void 0 ? void 0 : b.call(l);
              }
            }, S = y(54), g = i(S), v = y(10), u = i(v);
            function i(o) {
              return o && o.__esModule ? o : { default: o };
            }
            function e(o, r) {
              if (!(o instanceof r))
                throw new TypeError("Cannot call a class as a function");
            }
            function n(o, r) {
              if (!o)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return r && (typeof r == "object" || typeof r == "function") ? r : o;
            }
            function h(o, r) {
              if (typeof r != "function" && r !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof r);
              o.prototype = Object.create(r && r.prototype, { constructor: { value: o, enumerable: !1, writable: !0, configurable: !0 } }), r && (Object.setPrototypeOf ? Object.setPrototypeOf(o, r) : o.__proto__ = r);
            }
            var s = (0, u.default)("quill:events"), c = ["selectionchange", "mousedown", "mouseup", "click"];
            c.forEach(function(o) {
              document.addEventListener(o, function() {
                for (var r = arguments.length, t = Array(r), l = 0; l < r; l++)
                  t[l] = arguments[l];
                [].slice.call(document.querySelectorAll(".ql-container")).forEach(function(E) {
                  if (E.__quill && E.__quill.emitter) {
                    var _;
                    (_ = E.__quill.emitter).handleDOM.apply(_, t);
                  }
                });
              });
            });
            var a = (function(o) {
              h(r, o);
              function r() {
                e(this, r);
                var t = n(this, (r.__proto__ || Object.getPrototypeOf(r)).call(this));
                return t.listeners = {}, t.on("error", s.error), t;
              }
              return P(r, [{
                key: "emit",
                value: function() {
                  s.log.apply(s, arguments), N(r.prototype.__proto__ || Object.getPrototypeOf(r.prototype), "emit", this).apply(this, arguments);
                }
              }, {
                key: "handleDOM",
                value: function(l) {
                  for (var E = arguments.length, _ = Array(E > 1 ? E - 1 : 0), b = 1; b < E; b++)
                    _[b - 1] = arguments[b];
                  (this.listeners[l.type] || []).forEach(function(T) {
                    var m = T.node, d = T.handler;
                    (l.target === m || m.contains(l.target)) && d.apply(void 0, [l].concat(_));
                  });
                }
              }, {
                key: "listenDOM",
                value: function(l, E, _) {
                  this.listeners[l] || (this.listeners[l] = []), this.listeners[l].push({ node: E, handler: _ });
                }
              }]), r;
            })(g.default);
            a.events = {
              EDITOR_CHANGE: "editor-change",
              SCROLL_BEFORE_UPDATE: "scroll-before-update",
              SCROLL_OPTIMIZE: "scroll-optimize",
              SCROLL_UPDATE: "scroll-update",
              SELECTION_CHANGE: "selection-change",
              TEXT_CHANGE: "text-change"
            }, a.sources = {
              API: "api",
              SILENT: "silent",
              USER: "user"
            }, O.default = a;
          }),
          /* 9 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            function P(S, g) {
              if (!(S instanceof g))
                throw new TypeError("Cannot call a class as a function");
            }
            var N = function S(g) {
              var v = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
              P(this, S), this.quill = g, this.options = v;
            };
            N.DEFAULTS = {}, O.default = N;
          }),
          /* 10 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = ["error", "warn", "log", "info"], N = "warn";
            function S(v) {
              if (P.indexOf(v) <= P.indexOf(N)) {
                for (var u, i = arguments.length, e = Array(i > 1 ? i - 1 : 0), n = 1; n < i; n++)
                  e[n - 1] = arguments[n];
                (u = console)[v].apply(u, e);
              }
            }
            function g(v) {
              return P.reduce(function(u, i) {
                return u[i] = S.bind(console, i, v), u;
              }, {});
            }
            S.level = g.level = function(v) {
              N = v;
            }, O.default = g;
          }),
          /* 11 */
          /***/
          (function(M, O, y) {
            var P = Array.prototype.slice, N = y(52), S = y(53), g = M.exports = function(e, n, h) {
              return h || (h = {}), e === n ? !0 : e instanceof Date && n instanceof Date ? e.getTime() === n.getTime() : !e || !n || typeof e != "object" && typeof n != "object" ? h.strict ? e === n : e == n : i(e, n, h);
            };
            function v(e) {
              return e == null;
            }
            function u(e) {
              return !(!e || typeof e != "object" || typeof e.length != "number" || typeof e.copy != "function" || typeof e.slice != "function" || e.length > 0 && typeof e[0] != "number");
            }
            function i(e, n, h) {
              var s, c;
              if (v(e) || v(n) || e.prototype !== n.prototype) return !1;
              if (S(e))
                return S(n) ? (e = P.call(e), n = P.call(n), g(e, n, h)) : !1;
              if (u(e)) {
                if (!u(n) || e.length !== n.length) return !1;
                for (s = 0; s < e.length; s++)
                  if (e[s] !== n[s]) return !1;
                return !0;
              }
              try {
                var a = N(e), o = N(n);
              } catch {
                return !1;
              }
              if (a.length != o.length)
                return !1;
              for (a.sort(), o.sort(), s = a.length - 1; s >= 0; s--)
                if (a[s] != o[s])
                  return !1;
              for (s = a.length - 1; s >= 0; s--)
                if (c = a[s], !g(e[c], n[c], h)) return !1;
              return typeof e == typeof n;
            }
          }),
          /* 12 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", { value: !0 });
            var P = y(1), N = (
              /** @class */
              (function() {
                function S(g, v, u) {
                  u === void 0 && (u = {}), this.attrName = g, this.keyName = v;
                  var i = P.Scope.TYPE & P.Scope.ATTRIBUTE;
                  u.scope != null ? this.scope = u.scope & P.Scope.LEVEL | i : this.scope = P.Scope.ATTRIBUTE, u.whitelist != null && (this.whitelist = u.whitelist);
                }
                return S.keys = function(g) {
                  return [].map.call(g.attributes, function(v) {
                    return v.name;
                  });
                }, S.prototype.add = function(g, v) {
                  return this.canAdd(g, v) ? (g.setAttribute(this.keyName, v), !0) : !1;
                }, S.prototype.canAdd = function(g, v) {
                  var u = P.query(g, P.Scope.BLOT & (this.scope | P.Scope.TYPE));
                  return u == null ? !1 : this.whitelist == null ? !0 : typeof v == "string" ? this.whitelist.indexOf(v.replace(/["']/g, "")) > -1 : this.whitelist.indexOf(v) > -1;
                }, S.prototype.remove = function(g) {
                  g.removeAttribute(this.keyName);
                }, S.prototype.value = function(g) {
                  var v = g.getAttribute(this.keyName);
                  return this.canAdd(g, v) && v ? v : "";
                }, S;
              })()
            );
            O.default = N;
          }),
          /* 13 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.default = O.Code = void 0;
            var P = /* @__PURE__ */ (function() {
              function b(T, m) {
                var d = [], p = !0, A = !1, x = void 0;
                try {
                  for (var I = T[Symbol.iterator](), U; !(p = (U = I.next()).done) && (d.push(U.value), !(m && d.length === m)); p = !0)
                    ;
                } catch (z) {
                  A = !0, x = z;
                } finally {
                  try {
                    !p && I.return && I.return();
                  } finally {
                    if (A) throw x;
                  }
                }
                return d;
              }
              return function(T, m) {
                if (Array.isArray(T))
                  return T;
                if (Symbol.iterator in Object(T))
                  return b(T, m);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), N = /* @__PURE__ */ (function() {
              function b(T, m) {
                for (var d = 0; d < m.length; d++) {
                  var p = m[d];
                  p.enumerable = p.enumerable || !1, p.configurable = !0, "value" in p && (p.writable = !0), Object.defineProperty(T, p.key, p);
                }
              }
              return function(T, m, d) {
                return m && b(T.prototype, m), d && b(T, d), T;
              };
            })(), S = function b(T, m, d) {
              T === null && (T = Function.prototype);
              var p = Object.getOwnPropertyDescriptor(T, m);
              if (p === void 0) {
                var A = Object.getPrototypeOf(T);
                return A === null ? void 0 : b(A, m, d);
              } else {
                if ("value" in p)
                  return p.value;
                var x = p.get;
                return x === void 0 ? void 0 : x.call(d);
              }
            }, g = y(2), v = o(g), u = y(0), i = o(u), e = y(4), n = o(e), h = y(6), s = o(h), c = y(7), a = o(c);
            function o(b) {
              return b && b.__esModule ? b : { default: b };
            }
            function r(b, T) {
              if (!(b instanceof T))
                throw new TypeError("Cannot call a class as a function");
            }
            function t(b, T) {
              if (!b)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return T && (typeof T == "object" || typeof T == "function") ? T : b;
            }
            function l(b, T) {
              if (typeof T != "function" && T !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof T);
              b.prototype = Object.create(T && T.prototype, { constructor: { value: b, enumerable: !1, writable: !0, configurable: !0 } }), T && (Object.setPrototypeOf ? Object.setPrototypeOf(b, T) : b.__proto__ = T);
            }
            var E = (function(b) {
              l(T, b);
              function T() {
                return r(this, T), t(this, (T.__proto__ || Object.getPrototypeOf(T)).apply(this, arguments));
              }
              return T;
            })(s.default);
            E.blotName = "code", E.tagName = "CODE";
            var _ = (function(b) {
              l(T, b);
              function T() {
                return r(this, T), t(this, (T.__proto__ || Object.getPrototypeOf(T)).apply(this, arguments));
              }
              return N(T, [{
                key: "delta",
                value: function() {
                  var d = this, p = this.domNode.textContent;
                  return p.endsWith(`
`) && (p = p.slice(0, -1)), p.split(`
`).reduce(function(A, x) {
                    return A.insert(x).insert(`
`, d.formats());
                  }, new v.default());
                }
              }, {
                key: "format",
                value: function(d, p) {
                  if (!(d === this.statics.blotName && p)) {
                    var A = this.descendant(a.default, this.length() - 1), x = P(A, 1), I = x[0];
                    I?.deleteAt(I.length() - 1, 1), S(T.prototype.__proto__ || Object.getPrototypeOf(T.prototype), "format", this).call(this, d, p);
                  }
                }
              }, {
                key: "formatAt",
                value: function(d, p, A, x) {
                  if (p !== 0 && !(i.default.query(A, i.default.Scope.BLOCK) == null || A === this.statics.blotName && x === this.statics.formats(this.domNode))) {
                    var I = this.newlineIndex(d);
                    if (!(I < 0 || I >= d + p)) {
                      var U = this.newlineIndex(d, !0) + 1, z = I - U + 1, Z = this.isolate(U, z), F = Z.next;
                      Z.format(A, x), F instanceof T && F.formatAt(0, d - U + p - z, A, x);
                    }
                  }
                }
              }, {
                key: "insertAt",
                value: function(d, p, A) {
                  if (A == null) {
                    var x = this.descendant(a.default, d), I = P(x, 2), U = I[0], z = I[1];
                    U.insertAt(z, p);
                  }
                }
              }, {
                key: "length",
                value: function() {
                  var d = this.domNode.textContent.length;
                  return this.domNode.textContent.endsWith(`
`) ? d : d + 1;
                }
              }, {
                key: "newlineIndex",
                value: function(d) {
                  var p = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
                  if (p)
                    return this.domNode.textContent.slice(0, d).lastIndexOf(`
`);
                  var A = this.domNode.textContent.slice(d).indexOf(`
`);
                  return A > -1 ? d + A : -1;
                }
              }, {
                key: "optimize",
                value: function(d) {
                  this.domNode.textContent.endsWith(`
`) || this.appendChild(i.default.create("text", `
`)), S(T.prototype.__proto__ || Object.getPrototypeOf(T.prototype), "optimize", this).call(this, d);
                  var p = this.next;
                  p != null && p.prev === this && p.statics.blotName === this.statics.blotName && this.statics.formats(this.domNode) === p.statics.formats(p.domNode) && (p.optimize(d), p.moveChildren(this), p.remove());
                }
              }, {
                key: "replace",
                value: function(d) {
                  S(T.prototype.__proto__ || Object.getPrototypeOf(T.prototype), "replace", this).call(this, d), [].slice.call(this.domNode.querySelectorAll("*")).forEach(function(p) {
                    var A = i.default.find(p);
                    A == null ? p.parentNode.removeChild(p) : A instanceof i.default.Embed ? A.remove() : A.unwrap();
                  });
                }
              }], [{
                key: "create",
                value: function(d) {
                  var p = S(T.__proto__ || Object.getPrototypeOf(T), "create", this).call(this, d);
                  return p.setAttribute("spellcheck", !1), p;
                }
              }, {
                key: "formats",
                value: function() {
                  return !0;
                }
              }]), T;
            })(n.default);
            _.blotName = "code-block", _.tagName = "PRE", _.TAB = "  ", O.Code = E, O.default = _;
          }),
          /* 14 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(F) {
              return typeof F;
            } : function(F) {
              return F && typeof Symbol == "function" && F.constructor === Symbol && F !== Symbol.prototype ? "symbol" : typeof F;
            }, N = /* @__PURE__ */ (function() {
              function F(q, w) {
                var R = [], j = !0, H = !1, D = void 0;
                try {
                  for (var L = q[Symbol.iterator](), C; !(j = (C = L.next()).done) && (R.push(C.value), !(w && R.length === w)); j = !0)
                    ;
                } catch (K) {
                  H = !0, D = K;
                } finally {
                  try {
                    !j && L.return && L.return();
                  } finally {
                    if (H) throw D;
                  }
                }
                return R;
              }
              return function(q, w) {
                if (Array.isArray(q))
                  return q;
                if (Symbol.iterator in Object(q))
                  return F(q, w);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), S = /* @__PURE__ */ (function() {
              function F(q, w) {
                for (var R = 0; R < w.length; R++) {
                  var j = w[R];
                  j.enumerable = j.enumerable || !1, j.configurable = !0, "value" in j && (j.writable = !0), Object.defineProperty(q, j.key, j);
                }
              }
              return function(q, w, R) {
                return w && F(q.prototype, w), R && F(q, R), q;
              };
            })(), g = y(2), v = p(g), u = y(20), i = p(u), e = y(0), n = p(e), h = y(13), s = p(h), c = y(24), a = p(c), o = y(4), r = p(o), t = y(16), l = p(t), E = y(21), _ = p(E), b = y(11), T = p(b), m = y(3), d = p(m);
            function p(F) {
              return F && F.__esModule ? F : { default: F };
            }
            function A(F, q, w) {
              return q in F ? Object.defineProperty(F, q, { value: w, enumerable: !0, configurable: !0, writable: !0 }) : F[q] = w, F;
            }
            function x(F, q) {
              if (!(F instanceof q))
                throw new TypeError("Cannot call a class as a function");
            }
            var I = /^[ -~]*$/, U = (function() {
              function F(q) {
                x(this, F), this.scroll = q, this.delta = this.getDelta();
              }
              return S(F, [{
                key: "applyDelta",
                value: function(w) {
                  var R = this, j = !1;
                  this.scroll.update();
                  var H = this.scroll.length();
                  return this.scroll.batchStart(), w = Z(w), w.reduce(function(D, L) {
                    var C = L.retain || L.delete || L.insert.length || 1, K = L.attributes || {};
                    if (L.insert != null) {
                      if (typeof L.insert == "string") {
                        var G = L.insert;
                        G.endsWith(`
`) && j && (j = !1, G = G.slice(0, -1)), D >= H && !G.endsWith(`
`) && (j = !0), R.scroll.insertAt(D, G);
                        var Y = R.scroll.line(D), te = N(Y, 2), ie = te[0], ae = te[1], fe = (0, d.default)({}, (0, o.bubbleFormats)(ie));
                        if (ie instanceof r.default) {
                          var ce = ie.descendant(n.default.Leaf, ae), me = N(ce, 1), ge = me[0];
                          fe = (0, d.default)(fe, (0, o.bubbleFormats)(ge));
                        }
                        K = i.default.attributes.diff(fe, K) || {};
                      } else if (P(L.insert) === "object") {
                        var $ = Object.keys(L.insert)[0];
                        if ($ == null) return D;
                        R.scroll.insertAt(D, $, L.insert[$]);
                      }
                      H += C;
                    }
                    return Object.keys(K).forEach(function(W) {
                      R.scroll.formatAt(D, C, W, K[W]);
                    }), D + C;
                  }, 0), w.reduce(function(D, L) {
                    return typeof L.delete == "number" ? (R.scroll.deleteAt(D, L.delete), D) : D + (L.retain || L.insert.length || 1);
                  }, 0), this.scroll.batchEnd(), this.update(w);
                }
              }, {
                key: "deleteText",
                value: function(w, R) {
                  return this.scroll.deleteAt(w, R), this.update(new v.default().retain(w).delete(R));
                }
              }, {
                key: "formatLine",
                value: function(w, R) {
                  var j = this, H = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
                  return this.scroll.update(), Object.keys(H).forEach(function(D) {
                    if (!(j.scroll.whitelist != null && !j.scroll.whitelist[D])) {
                      var L = j.scroll.lines(w, Math.max(R, 1)), C = R;
                      L.forEach(function(K) {
                        var G = K.length();
                        if (!(K instanceof s.default))
                          K.format(D, H[D]);
                        else {
                          var Y = w - K.offset(j.scroll), te = K.newlineIndex(Y + C) - Y + 1;
                          K.formatAt(Y, te, D, H[D]);
                        }
                        C -= G;
                      });
                    }
                  }), this.scroll.optimize(), this.update(new v.default().retain(w).retain(R, (0, _.default)(H)));
                }
              }, {
                key: "formatText",
                value: function(w, R) {
                  var j = this, H = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
                  return Object.keys(H).forEach(function(D) {
                    j.scroll.formatAt(w, R, D, H[D]);
                  }), this.update(new v.default().retain(w).retain(R, (0, _.default)(H)));
                }
              }, {
                key: "getContents",
                value: function(w, R) {
                  return this.delta.slice(w, w + R);
                }
              }, {
                key: "getDelta",
                value: function() {
                  return this.scroll.lines().reduce(function(w, R) {
                    return w.concat(R.delta());
                  }, new v.default());
                }
              }, {
                key: "getFormat",
                value: function(w) {
                  var R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, j = [], H = [];
                  R === 0 ? this.scroll.path(w).forEach(function(L) {
                    var C = N(L, 1), K = C[0];
                    K instanceof r.default ? j.push(K) : K instanceof n.default.Leaf && H.push(K);
                  }) : (j = this.scroll.lines(w, R), H = this.scroll.descendants(n.default.Leaf, w, R));
                  var D = [j, H].map(function(L) {
                    if (L.length === 0) return {};
                    for (var C = (0, o.bubbleFormats)(L.shift()); Object.keys(C).length > 0; ) {
                      var K = L.shift();
                      if (K == null) return C;
                      C = z((0, o.bubbleFormats)(K), C);
                    }
                    return C;
                  });
                  return d.default.apply(d.default, D);
                }
              }, {
                key: "getText",
                value: function(w, R) {
                  return this.getContents(w, R).filter(function(j) {
                    return typeof j.insert == "string";
                  }).map(function(j) {
                    return j.insert;
                  }).join("");
                }
              }, {
                key: "insertEmbed",
                value: function(w, R, j) {
                  return this.scroll.insertAt(w, R, j), this.update(new v.default().retain(w).insert(A({}, R, j)));
                }
              }, {
                key: "insertText",
                value: function(w, R) {
                  var j = this, H = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
                  return R = R.replace(/\r\n/g, `
`).replace(/\r/g, `
`), this.scroll.insertAt(w, R), Object.keys(H).forEach(function(D) {
                    j.scroll.formatAt(w, R.length, D, H[D]);
                  }), this.update(new v.default().retain(w).insert(R, (0, _.default)(H)));
                }
              }, {
                key: "isBlank",
                value: function() {
                  if (this.scroll.children.length == 0) return !0;
                  if (this.scroll.children.length > 1) return !1;
                  var w = this.scroll.children.head;
                  return w.statics.blotName !== r.default.blotName || w.children.length > 1 ? !1 : w.children.head instanceof l.default;
                }
              }, {
                key: "removeFormat",
                value: function(w, R) {
                  var j = this.getText(w, R), H = this.scroll.line(w + R), D = N(H, 2), L = D[0], C = D[1], K = 0, G = new v.default();
                  L != null && (L instanceof s.default ? K = L.newlineIndex(C) - C + 1 : K = L.length() - C, G = L.delta().slice(C, C + K - 1).insert(`
`));
                  var Y = this.getContents(w, R + K), te = Y.diff(new v.default().insert(j).concat(G)), ie = new v.default().retain(w).concat(te);
                  return this.applyDelta(ie);
                }
              }, {
                key: "update",
                value: function(w) {
                  var R = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [], j = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : void 0, H = this.delta;
                  if (R.length === 1 && R[0].type === "characterData" && R[0].target.data.match(I) && n.default.find(R[0].target)) {
                    var D = n.default.find(R[0].target), L = (0, o.bubbleFormats)(D), C = D.offset(this.scroll), K = R[0].oldValue.replace(a.default.CONTENTS, ""), G = new v.default().insert(K), Y = new v.default().insert(D.value()), te = new v.default().retain(C).concat(G.diff(Y, j));
                    w = te.reduce(function(ie, ae) {
                      return ae.insert ? ie.insert(ae.insert, L) : ie.push(ae);
                    }, new v.default()), this.delta = H.compose(w);
                  } else
                    this.delta = this.getDelta(), (!w || !(0, T.default)(H.compose(w), this.delta)) && (w = H.diff(this.delta, j));
                  return w;
                }
              }]), F;
            })();
            function z(F, q) {
              return Object.keys(q).reduce(function(w, R) {
                return F[R] == null || (q[R] === F[R] ? w[R] = q[R] : Array.isArray(q[R]) ? q[R].indexOf(F[R]) < 0 && (w[R] = q[R].concat([F[R]])) : w[R] = [q[R], F[R]]), w;
              }, {});
            }
            function Z(F) {
              return F.reduce(function(q, w) {
                if (w.insert === 1) {
                  var R = (0, _.default)(w.attributes);
                  return delete R.image, q.insert({ image: w.attributes.image }, R);
                }
                if (w.attributes != null && (w.attributes.list === !0 || w.attributes.bullet === !0) && (w = (0, _.default)(w), w.attributes.list ? w.attributes.list = "ordered" : (w.attributes.list = "bullet", delete w.attributes.bullet)), typeof w.insert == "string") {
                  var j = w.insert.replace(/\r\n/g, `
`).replace(/\r/g, `
`);
                  return q.insert(j, w.attributes);
                }
                return q.push(w);
              }, new v.default());
            }
            O.default = U;
          }),
          /* 15 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.default = O.Range = void 0;
            var P = /* @__PURE__ */ (function() {
              function b(T, m) {
                var d = [], p = !0, A = !1, x = void 0;
                try {
                  for (var I = T[Symbol.iterator](), U; !(p = (U = I.next()).done) && (d.push(U.value), !(m && d.length === m)); p = !0)
                    ;
                } catch (z) {
                  A = !0, x = z;
                } finally {
                  try {
                    !p && I.return && I.return();
                  } finally {
                    if (A) throw x;
                  }
                }
                return d;
              }
              return function(T, m) {
                if (Array.isArray(T))
                  return T;
                if (Symbol.iterator in Object(T))
                  return b(T, m);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), N = /* @__PURE__ */ (function() {
              function b(T, m) {
                for (var d = 0; d < m.length; d++) {
                  var p = m[d];
                  p.enumerable = p.enumerable || !1, p.configurable = !0, "value" in p && (p.writable = !0), Object.defineProperty(T, p.key, p);
                }
              }
              return function(T, m, d) {
                return m && b(T.prototype, m), d && b(T, d), T;
              };
            })(), S = y(0), g = a(S), v = y(21), u = a(v), i = y(11), e = a(i), n = y(8), h = a(n), s = y(10), c = a(s);
            function a(b) {
              return b && b.__esModule ? b : { default: b };
            }
            function o(b) {
              if (Array.isArray(b)) {
                for (var T = 0, m = Array(b.length); T < b.length; T++)
                  m[T] = b[T];
                return m;
              } else
                return Array.from(b);
            }
            function r(b, T) {
              if (!(b instanceof T))
                throw new TypeError("Cannot call a class as a function");
            }
            var t = (0, c.default)("quill:selection"), l = function b(T) {
              var m = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
              r(this, b), this.index = T, this.length = m;
            }, E = (function() {
              function b(T, m) {
                var d = this;
                r(this, b), this.emitter = m, this.scroll = T, this.composing = !1, this.mouseDown = !1, this.root = this.scroll.domNode, this.cursor = g.default.create("cursor", this), this.lastRange = this.savedRange = new l(0, 0), this.handleComposition(), this.handleDragging(), this.emitter.listenDOM("selectionchange", document, function() {
                  d.mouseDown || setTimeout(d.update.bind(d, h.default.sources.USER), 1);
                }), this.emitter.on(h.default.events.EDITOR_CHANGE, function(p, A) {
                  p === h.default.events.TEXT_CHANGE && A.length() > 0 && d.update(h.default.sources.SILENT);
                }), this.emitter.on(h.default.events.SCROLL_BEFORE_UPDATE, function() {
                  if (d.hasFocus()) {
                    var p = d.getNativeRange();
                    p != null && p.start.node !== d.cursor.textNode && d.emitter.once(h.default.events.SCROLL_UPDATE, function() {
                      try {
                        d.setNativeRange(p.start.node, p.start.offset, p.end.node, p.end.offset);
                      } catch {
                      }
                    });
                  }
                }), this.emitter.on(h.default.events.SCROLL_OPTIMIZE, function(p, A) {
                  if (A.range) {
                    var x = A.range, I = x.startNode, U = x.startOffset, z = x.endNode, Z = x.endOffset;
                    d.setNativeRange(I, U, z, Z);
                  }
                }), this.update(h.default.sources.SILENT);
              }
              return N(b, [{
                key: "handleComposition",
                value: function() {
                  var m = this;
                  this.root.addEventListener("compositionstart", function() {
                    m.composing = !0;
                  }), this.root.addEventListener("compositionend", function() {
                    if (m.composing = !1, m.cursor.parent) {
                      var d = m.cursor.restore();
                      if (!d) return;
                      setTimeout(function() {
                        m.setNativeRange(d.startNode, d.startOffset, d.endNode, d.endOffset);
                      }, 1);
                    }
                  });
                }
              }, {
                key: "handleDragging",
                value: function() {
                  var m = this;
                  this.emitter.listenDOM("mousedown", document.body, function() {
                    m.mouseDown = !0;
                  }), this.emitter.listenDOM("mouseup", document.body, function() {
                    m.mouseDown = !1, m.update(h.default.sources.USER);
                  });
                }
              }, {
                key: "focus",
                value: function() {
                  this.hasFocus() || (this.root.focus(), this.setRange(this.savedRange));
                }
              }, {
                key: "format",
                value: function(m, d) {
                  if (!(this.scroll.whitelist != null && !this.scroll.whitelist[m])) {
                    this.scroll.update();
                    var p = this.getNativeRange();
                    if (!(p == null || !p.native.collapsed || g.default.query(m, g.default.Scope.BLOCK))) {
                      if (p.start.node !== this.cursor.textNode) {
                        var A = g.default.find(p.start.node, !1);
                        if (A == null) return;
                        if (A instanceof g.default.Leaf) {
                          var x = A.split(p.start.offset);
                          A.parent.insertBefore(this.cursor, x);
                        } else
                          A.insertBefore(this.cursor, p.start.node);
                        this.cursor.attach();
                      }
                      this.cursor.format(m, d), this.scroll.optimize(), this.setNativeRange(this.cursor.textNode, this.cursor.textNode.data.length), this.update();
                    }
                  }
                }
              }, {
                key: "getBounds",
                value: function(m) {
                  var d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, p = this.scroll.length();
                  m = Math.min(m, p - 1), d = Math.min(m + d, p - 1) - m;
                  var A = void 0, x = this.scroll.leaf(m), I = P(x, 2), U = I[0], z = I[1];
                  if (U == null) return null;
                  var Z = U.position(z, !0), F = P(Z, 2);
                  A = F[0], z = F[1];
                  var q = document.createRange();
                  if (d > 0) {
                    q.setStart(A, z);
                    var w = this.scroll.leaf(m + d), R = P(w, 2);
                    if (U = R[0], z = R[1], U == null) return null;
                    var j = U.position(z, !0), H = P(j, 2);
                    return A = H[0], z = H[1], q.setEnd(A, z), q.getBoundingClientRect();
                  } else {
                    var D = "left", L = void 0;
                    return A instanceof Text ? (z < A.data.length ? (q.setStart(A, z), q.setEnd(A, z + 1)) : (q.setStart(A, z - 1), q.setEnd(A, z), D = "right"), L = q.getBoundingClientRect()) : (L = U.domNode.getBoundingClientRect(), z > 0 && (D = "right")), {
                      bottom: L.top + L.height,
                      height: L.height,
                      left: L[D],
                      right: L[D],
                      top: L.top,
                      width: 0
                    };
                  }
                }
              }, {
                key: "getNativeRange",
                value: function() {
                  var m = document.getSelection();
                  if (m == null || m.rangeCount <= 0) return null;
                  var d = m.getRangeAt(0);
                  if (d == null) return null;
                  var p = this.normalizeNative(d);
                  return t.info("getNativeRange", p), p;
                }
              }, {
                key: "getRange",
                value: function() {
                  var m = this.getNativeRange();
                  if (m == null) return [null, null];
                  var d = this.normalizedToRange(m);
                  return [d, m];
                }
              }, {
                key: "hasFocus",
                value: function() {
                  return document.activeElement === this.root;
                }
              }, {
                key: "normalizedToRange",
                value: function(m) {
                  var d = this, p = [[m.start.node, m.start.offset]];
                  m.native.collapsed || p.push([m.end.node, m.end.offset]);
                  var A = p.map(function(U) {
                    var z = P(U, 2), Z = z[0], F = z[1], q = g.default.find(Z, !0), w = q.offset(d.scroll);
                    return F === 0 ? w : q instanceof g.default.Container ? w + q.length() : w + q.index(Z, F);
                  }), x = Math.min(Math.max.apply(Math, o(A)), this.scroll.length() - 1), I = Math.min.apply(Math, [x].concat(o(A)));
                  return new l(I, x - I);
                }
              }, {
                key: "normalizeNative",
                value: function(m) {
                  if (!_(this.root, m.startContainer) || !m.collapsed && !_(this.root, m.endContainer))
                    return null;
                  var d = {
                    start: { node: m.startContainer, offset: m.startOffset },
                    end: { node: m.endContainer, offset: m.endOffset },
                    native: m
                  };
                  return [d.start, d.end].forEach(function(p) {
                    for (var A = p.node, x = p.offset; !(A instanceof Text) && A.childNodes.length > 0; )
                      if (A.childNodes.length > x)
                        A = A.childNodes[x], x = 0;
                      else if (A.childNodes.length === x)
                        A = A.lastChild, x = A instanceof Text ? A.data.length : A.childNodes.length + 1;
                      else
                        break;
                    p.node = A, p.offset = x;
                  }), d;
                }
              }, {
                key: "rangeToNative",
                value: function(m) {
                  var d = this, p = m.collapsed ? [m.index] : [m.index, m.index + m.length], A = [], x = this.scroll.length();
                  return p.forEach(function(I, U) {
                    I = Math.min(x - 1, I);
                    var z = void 0, Z = d.scroll.leaf(I), F = P(Z, 2), q = F[0], w = F[1], R = q.position(w, U !== 0), j = P(R, 2);
                    z = j[0], w = j[1], A.push(z, w);
                  }), A.length < 2 && (A = A.concat(A)), A;
                }
              }, {
                key: "scrollIntoView",
                value: function(m) {
                  var d = this.lastRange;
                  if (d != null) {
                    var p = this.getBounds(d.index, d.length);
                    if (p != null) {
                      var A = this.scroll.length() - 1, x = this.scroll.line(Math.min(d.index, A)), I = P(x, 1), U = I[0], z = U;
                      if (d.length > 0) {
                        var Z = this.scroll.line(Math.min(d.index + d.length, A)), F = P(Z, 1);
                        z = F[0];
                      }
                      if (!(U == null || z == null)) {
                        var q = m.getBoundingClientRect();
                        p.top < q.top ? m.scrollTop -= q.top - p.top : p.bottom > q.bottom && (m.scrollTop += p.bottom - q.bottom);
                      }
                    }
                  }
                }
              }, {
                key: "setNativeRange",
                value: function(m, d) {
                  var p = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : m, A = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : d, x = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1;
                  if (t.info("setNativeRange", m, d, p, A), !(m != null && (this.root.parentNode == null || m.parentNode == null || p.parentNode == null))) {
                    var I = document.getSelection();
                    if (I != null)
                      if (m != null) {
                        this.hasFocus() || this.root.focus();
                        var U = (this.getNativeRange() || {}).native;
                        if (U == null || x || m !== U.startContainer || d !== U.startOffset || p !== U.endContainer || A !== U.endOffset) {
                          m.tagName == "BR" && (d = [].indexOf.call(m.parentNode.childNodes, m), m = m.parentNode), p.tagName == "BR" && (A = [].indexOf.call(p.parentNode.childNodes, p), p = p.parentNode);
                          var z = document.createRange();
                          z.setStart(m, d), z.setEnd(p, A), I.removeAllRanges(), I.addRange(z);
                        }
                      } else
                        I.removeAllRanges(), this.root.blur(), document.body.focus();
                  }
                }
              }, {
                key: "setRange",
                value: function(m) {
                  var d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, p = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : h.default.sources.API;
                  if (typeof d == "string" && (p = d, d = !1), t.info("setRange", m), m != null) {
                    var A = this.rangeToNative(m);
                    this.setNativeRange.apply(this, o(A).concat([d]));
                  } else
                    this.setNativeRange(null);
                  this.update(p);
                }
              }, {
                key: "update",
                value: function() {
                  var m = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : h.default.sources.USER, d = this.lastRange, p = this.getRange(), A = P(p, 2), x = A[0], I = A[1];
                  if (this.lastRange = x, this.lastRange != null && (this.savedRange = this.lastRange), !(0, e.default)(d, this.lastRange)) {
                    var U;
                    !this.composing && I != null && I.native.collapsed && I.start.node !== this.cursor.textNode && this.cursor.restore();
                    var z = [h.default.events.SELECTION_CHANGE, (0, u.default)(this.lastRange), (0, u.default)(d), m];
                    if ((U = this.emitter).emit.apply(U, [h.default.events.EDITOR_CHANGE].concat(z)), m !== h.default.sources.SILENT) {
                      var Z;
                      (Z = this.emitter).emit.apply(Z, z);
                    }
                  }
                }
              }]), b;
            })();
            function _(b, T) {
              try {
                T.parentNode;
              } catch {
                return !1;
              }
              return T instanceof Text && (T = T.parentNode), b.contains(T);
            }
            O.Range = l, O.default = E;
          }),
          /* 16 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function h(s, c) {
                for (var a = 0; a < c.length; a++) {
                  var o = c[a];
                  o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(s, o.key, o);
                }
              }
              return function(s, c, a) {
                return c && h(s.prototype, c), a && h(s, a), s;
              };
            })(), N = function h(s, c, a) {
              s === null && (s = Function.prototype);
              var o = Object.getOwnPropertyDescriptor(s, c);
              if (o === void 0) {
                var r = Object.getPrototypeOf(s);
                return r === null ? void 0 : h(r, c, a);
              } else {
                if ("value" in o)
                  return o.value;
                var t = o.get;
                return t === void 0 ? void 0 : t.call(a);
              }
            }, S = y(0), g = v(S);
            function v(h) {
              return h && h.__esModule ? h : { default: h };
            }
            function u(h, s) {
              if (!(h instanceof s))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(h, s) {
              if (!h)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return s && (typeof s == "object" || typeof s == "function") ? s : h;
            }
            function e(h, s) {
              if (typeof s != "function" && s !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof s);
              h.prototype = Object.create(s && s.prototype, { constructor: { value: h, enumerable: !1, writable: !0, configurable: !0 } }), s && (Object.setPrototypeOf ? Object.setPrototypeOf(h, s) : h.__proto__ = s);
            }
            var n = (function(h) {
              e(s, h);
              function s() {
                return u(this, s), i(this, (s.__proto__ || Object.getPrototypeOf(s)).apply(this, arguments));
              }
              return P(s, [{
                key: "insertInto",
                value: function(a, o) {
                  a.children.length === 0 ? N(s.prototype.__proto__ || Object.getPrototypeOf(s.prototype), "insertInto", this).call(this, a, o) : this.remove();
                }
              }, {
                key: "length",
                value: function() {
                  return 0;
                }
              }, {
                key: "value",
                value: function() {
                  return "";
                }
              }], [{
                key: "value",
                value: function() {
                }
              }]), s;
            })(g.default.Embed);
            n.blotName = "break", n.tagName = "BR", O.default = n;
          }),
          /* 17 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var i = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, n) {
                e.__proto__ = n;
              } || function(e, n) {
                for (var h in n) n.hasOwnProperty(h) && (e[h] = n[h]);
              };
              return function(e, n) {
                i(e, n);
                function h() {
                  this.constructor = e;
                }
                e.prototype = n === null ? Object.create(n) : (h.prototype = n.prototype, new h());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(44), S = y(30), g = y(1), v = (
              /** @class */
              (function(i) {
                P(e, i);
                function e(n) {
                  var h = i.call(this, n) || this;
                  return h.build(), h;
                }
                return e.prototype.appendChild = function(n) {
                  this.insertBefore(n);
                }, e.prototype.attach = function() {
                  i.prototype.attach.call(this), this.children.forEach(function(n) {
                    n.attach();
                  });
                }, e.prototype.build = function() {
                  var n = this;
                  this.children = new N.default(), [].slice.call(this.domNode.childNodes).reverse().forEach(function(h) {
                    try {
                      var s = u(h);
                      n.insertBefore(s, n.children.head || void 0);
                    } catch (c) {
                      if (c instanceof g.ParchmentError)
                        return;
                      throw c;
                    }
                  });
                }, e.prototype.deleteAt = function(n, h) {
                  if (n === 0 && h === this.length())
                    return this.remove();
                  this.children.forEachAt(n, h, function(s, c, a) {
                    s.deleteAt(c, a);
                  });
                }, e.prototype.descendant = function(n, h) {
                  var s = this.children.find(h), c = s[0], a = s[1];
                  return n.blotName == null && n(c) || n.blotName != null && c instanceof n ? [c, a] : c instanceof e ? c.descendant(n, a) : [null, -1];
                }, e.prototype.descendants = function(n, h, s) {
                  h === void 0 && (h = 0), s === void 0 && (s = Number.MAX_VALUE);
                  var c = [], a = s;
                  return this.children.forEachAt(h, s, function(o, r, t) {
                    (n.blotName == null && n(o) || n.blotName != null && o instanceof n) && c.push(o), o instanceof e && (c = c.concat(o.descendants(n, r, a))), a -= t;
                  }), c;
                }, e.prototype.detach = function() {
                  this.children.forEach(function(n) {
                    n.detach();
                  }), i.prototype.detach.call(this);
                }, e.prototype.formatAt = function(n, h, s, c) {
                  this.children.forEachAt(n, h, function(a, o, r) {
                    a.formatAt(o, r, s, c);
                  });
                }, e.prototype.insertAt = function(n, h, s) {
                  var c = this.children.find(n), a = c[0], o = c[1];
                  if (a)
                    a.insertAt(o, h, s);
                  else {
                    var r = s == null ? g.create("text", h) : g.create(h, s);
                    this.appendChild(r);
                  }
                }, e.prototype.insertBefore = function(n, h) {
                  if (this.statics.allowedChildren != null && !this.statics.allowedChildren.some(function(s) {
                    return n instanceof s;
                  }))
                    throw new g.ParchmentError("Cannot insert " + n.statics.blotName + " into " + this.statics.blotName);
                  n.insertInto(this, h);
                }, e.prototype.length = function() {
                  return this.children.reduce(function(n, h) {
                    return n + h.length();
                  }, 0);
                }, e.prototype.moveChildren = function(n, h) {
                  this.children.forEach(function(s) {
                    n.insertBefore(s, h);
                  });
                }, e.prototype.optimize = function(n) {
                  if (i.prototype.optimize.call(this, n), this.children.length === 0)
                    if (this.statics.defaultChild != null) {
                      var h = g.create(this.statics.defaultChild);
                      this.appendChild(h), h.optimize(n);
                    } else
                      this.remove();
                }, e.prototype.path = function(n, h) {
                  h === void 0 && (h = !1);
                  var s = this.children.find(n, h), c = s[0], a = s[1], o = [[this, n]];
                  return c instanceof e ? o.concat(c.path(a, h)) : (c != null && o.push([c, a]), o);
                }, e.prototype.removeChild = function(n) {
                  this.children.remove(n);
                }, e.prototype.replace = function(n) {
                  n instanceof e && n.moveChildren(this), i.prototype.replace.call(this, n);
                }, e.prototype.split = function(n, h) {
                  if (h === void 0 && (h = !1), !h) {
                    if (n === 0)
                      return this;
                    if (n === this.length())
                      return this.next;
                  }
                  var s = this.clone();
                  return this.parent.insertBefore(s, this.next), this.children.forEachAt(n, this.length(), function(c, a, o) {
                    c = c.split(a, h), s.appendChild(c);
                  }), s;
                }, e.prototype.unwrap = function() {
                  this.moveChildren(this.parent, this.next), this.remove();
                }, e.prototype.update = function(n, h) {
                  var s = this, c = [], a = [];
                  n.forEach(function(o) {
                    o.target === s.domNode && o.type === "childList" && (c.push.apply(c, o.addedNodes), a.push.apply(a, o.removedNodes));
                  }), a.forEach(function(o) {
                    if (!(o.parentNode != null && // @ts-ignore
                    o.tagName !== "IFRAME" && document.body.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY)) {
                      var r = g.find(o);
                      r != null && (r.domNode.parentNode == null || r.domNode.parentNode === s.domNode) && r.detach();
                    }
                  }), c.filter(function(o) {
                    return o.parentNode == s.domNode;
                  }).sort(function(o, r) {
                    return o === r ? 0 : o.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : -1;
                  }).forEach(function(o) {
                    var r = null;
                    o.nextSibling != null && (r = g.find(o.nextSibling));
                    var t = u(o);
                    (t.next != r || t.next == null) && (t.parent != null && t.parent.removeChild(s), s.insertBefore(t, r || void 0));
                  });
                }, e;
              })(S.default)
            );
            function u(i) {
              var e = g.find(i);
              if (e == null)
                try {
                  e = g.create(i);
                } catch {
                  e = g.create(g.Scope.INLINE), [].slice.call(i.childNodes).forEach(function(h) {
                    e.domNode.appendChild(h);
                  }), i.parentNode && i.parentNode.replaceChild(e.domNode, i), e.attach();
                }
              return e;
            }
            O.default = v;
          }),
          /* 18 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var i = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, n) {
                e.__proto__ = n;
              } || function(e, n) {
                for (var h in n) n.hasOwnProperty(h) && (e[h] = n[h]);
              };
              return function(e, n) {
                i(e, n);
                function h() {
                  this.constructor = e;
                }
                e.prototype = n === null ? Object.create(n) : (h.prototype = n.prototype, new h());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(12), S = y(31), g = y(17), v = y(1), u = (
              /** @class */
              (function(i) {
                P(e, i);
                function e(n) {
                  var h = i.call(this, n) || this;
                  return h.attributes = new S.default(h.domNode), h;
                }
                return e.formats = function(n) {
                  if (typeof this.tagName == "string")
                    return !0;
                  if (Array.isArray(this.tagName))
                    return n.tagName.toLowerCase();
                }, e.prototype.format = function(n, h) {
                  var s = v.query(n);
                  s instanceof N.default ? this.attributes.attribute(s, h) : h && s != null && (n !== this.statics.blotName || this.formats()[n] !== h) && this.replaceWith(n, h);
                }, e.prototype.formats = function() {
                  var n = this.attributes.values(), h = this.statics.formats(this.domNode);
                  return h != null && (n[this.statics.blotName] = h), n;
                }, e.prototype.replaceWith = function(n, h) {
                  var s = i.prototype.replaceWith.call(this, n, h);
                  return this.attributes.copy(s), s;
                }, e.prototype.update = function(n, h) {
                  var s = this;
                  i.prototype.update.call(this, n, h), n.some(function(c) {
                    return c.target === s.domNode && c.type === "attributes";
                  }) && this.attributes.build();
                }, e.prototype.wrap = function(n, h) {
                  var s = i.prototype.wrap.call(this, n, h);
                  return s instanceof e && s.statics.scope === this.statics.scope && this.attributes.move(s), s;
                }, e;
              })(g.default)
            );
            O.default = u;
          }),
          /* 19 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var v = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(u, i) {
                u.__proto__ = i;
              } || function(u, i) {
                for (var e in i) i.hasOwnProperty(e) && (u[e] = i[e]);
              };
              return function(u, i) {
                v(u, i);
                function e() {
                  this.constructor = u;
                }
                u.prototype = i === null ? Object.create(i) : (e.prototype = i.prototype, new e());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(30), S = y(1), g = (
              /** @class */
              (function(v) {
                P(u, v);
                function u() {
                  return v !== null && v.apply(this, arguments) || this;
                }
                return u.value = function(i) {
                  return !0;
                }, u.prototype.index = function(i, e) {
                  return this.domNode === i || this.domNode.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY ? Math.min(e, 1) : -1;
                }, u.prototype.position = function(i, e) {
                  var n = [].indexOf.call(this.parent.domNode.childNodes, this.domNode);
                  return i > 0 && (n += 1), [this.parent.domNode, n];
                }, u.prototype.value = function() {
                  var i;
                  return i = {}, i[this.statics.blotName] = this.statics.value(this.domNode) || !0, i;
                }, u.scope = S.Scope.INLINE_BLOT, u;
              })(N.default)
            );
            O.default = g;
          }),
          /* 20 */
          /***/
          (function(M, O, y) {
            var P = y(11), N = y(3), S = {
              attributes: {
                compose: function(v, u, i) {
                  typeof v != "object" && (v = {}), typeof u != "object" && (u = {});
                  var e = N(!0, {}, u);
                  i || (e = Object.keys(e).reduce(function(h, s) {
                    return e[s] != null && (h[s] = e[s]), h;
                  }, {}));
                  for (var n in v)
                    v[n] !== void 0 && u[n] === void 0 && (e[n] = v[n]);
                  return Object.keys(e).length > 0 ? e : void 0;
                },
                diff: function(v, u) {
                  typeof v != "object" && (v = {}), typeof u != "object" && (u = {});
                  var i = Object.keys(v).concat(Object.keys(u)).reduce(function(e, n) {
                    return P(v[n], u[n]) || (e[n] = u[n] === void 0 ? null : u[n]), e;
                  }, {});
                  return Object.keys(i).length > 0 ? i : void 0;
                },
                transform: function(v, u, i) {
                  if (typeof v != "object") return u;
                  if (typeof u == "object") {
                    if (!i) return u;
                    var e = Object.keys(u).reduce(function(n, h) {
                      return v[h] === void 0 && (n[h] = u[h]), n;
                    }, {});
                    return Object.keys(e).length > 0 ? e : void 0;
                  }
                }
              },
              iterator: function(v) {
                return new g(v);
              },
              length: function(v) {
                return typeof v.delete == "number" ? v.delete : typeof v.retain == "number" ? v.retain : typeof v.insert == "string" ? v.insert.length : 1;
              }
            };
            function g(v) {
              this.ops = v, this.index = 0, this.offset = 0;
            }
            g.prototype.hasNext = function() {
              return this.peekLength() < 1 / 0;
            }, g.prototype.next = function(v) {
              v || (v = 1 / 0);
              var u = this.ops[this.index];
              if (u) {
                var i = this.offset, e = S.length(u);
                if (v >= e - i ? (v = e - i, this.index += 1, this.offset = 0) : this.offset += v, typeof u.delete == "number")
                  return { delete: v };
                var n = {};
                return u.attributes && (n.attributes = u.attributes), typeof u.retain == "number" ? n.retain = v : typeof u.insert == "string" ? n.insert = u.insert.substr(i, v) : n.insert = u.insert, n;
              } else
                return { retain: 1 / 0 };
            }, g.prototype.peek = function() {
              return this.ops[this.index];
            }, g.prototype.peekLength = function() {
              return this.ops[this.index] ? S.length(this.ops[this.index]) - this.offset : 1 / 0;
            }, g.prototype.peekType = function() {
              return this.ops[this.index] ? typeof this.ops[this.index].delete == "number" ? "delete" : typeof this.ops[this.index].retain == "number" ? "retain" : "insert" : "retain";
            }, g.prototype.rest = function() {
              if (this.hasNext()) {
                if (this.offset === 0)
                  return this.ops.slice(this.index);
                var v = this.offset, u = this.index, i = this.next(), e = this.ops.slice(this.index);
                return this.offset = v, this.index = u, [i].concat(e);
              } else return [];
            }, M.exports = S;
          }),
          /* 21 */
          /***/
          (function(M, O) {
            var y = (function() {
              function P(s, c) {
                return c != null && s instanceof c;
              }
              var N;
              try {
                N = Map;
              } catch {
                N = function() {
                };
              }
              var S;
              try {
                S = Set;
              } catch {
                S = function() {
                };
              }
              var g;
              try {
                g = Promise;
              } catch {
                g = function() {
                };
              }
              function v(s, c, a, o, r) {
                typeof c == "object" && (a = c.depth, o = c.prototype, r = c.includeNonEnumerable, c = c.circular);
                var t = [], l = [], E = typeof Buffer < "u";
                typeof c > "u" && (c = !0), typeof a > "u" && (a = 1 / 0);
                function _(b, T) {
                  if (b === null)
                    return null;
                  if (T === 0)
                    return b;
                  var m, d;
                  if (typeof b != "object")
                    return b;
                  if (P(b, N))
                    m = new N();
                  else if (P(b, S))
                    m = new S();
                  else if (P(b, g))
                    m = new g(function(q, w) {
                      b.then(function(R) {
                        q(_(R, T - 1));
                      }, function(R) {
                        w(_(R, T - 1));
                      });
                    });
                  else if (v.__isArray(b))
                    m = [];
                  else if (v.__isRegExp(b))
                    m = new RegExp(b.source, h(b)), b.lastIndex && (m.lastIndex = b.lastIndex);
                  else if (v.__isDate(b))
                    m = new Date(b.getTime());
                  else {
                    if (E && Buffer.isBuffer(b))
                      return Buffer.allocUnsafe ? m = Buffer.allocUnsafe(b.length) : m = new Buffer(b.length), b.copy(m), m;
                    P(b, Error) ? m = Object.create(b) : typeof o > "u" ? (d = Object.getPrototypeOf(b), m = Object.create(d)) : (m = Object.create(o), d = o);
                  }
                  if (c) {
                    var p = t.indexOf(b);
                    if (p != -1)
                      return l[p];
                    t.push(b), l.push(m);
                  }
                  P(b, N) && b.forEach(function(q, w) {
                    var R = _(w, T - 1), j = _(q, T - 1);
                    m.set(R, j);
                  }), P(b, S) && b.forEach(function(q) {
                    var w = _(q, T - 1);
                    m.add(w);
                  });
                  for (var A in b) {
                    var x;
                    d && (x = Object.getOwnPropertyDescriptor(d, A)), !(x && x.set == null) && (m[A] = _(b[A], T - 1));
                  }
                  if (Object.getOwnPropertySymbols)
                    for (var I = Object.getOwnPropertySymbols(b), A = 0; A < I.length; A++) {
                      var U = I[A], z = Object.getOwnPropertyDescriptor(b, U);
                      z && !z.enumerable && !r || (m[U] = _(b[U], T - 1), z.enumerable || Object.defineProperty(m, U, {
                        enumerable: !1
                      }));
                    }
                  if (r)
                    for (var Z = Object.getOwnPropertyNames(b), A = 0; A < Z.length; A++) {
                      var F = Z[A], z = Object.getOwnPropertyDescriptor(b, F);
                      z && z.enumerable || (m[F] = _(b[F], T - 1), Object.defineProperty(m, F, {
                        enumerable: !1
                      }));
                    }
                  return m;
                }
                return _(s, a);
              }
              v.clonePrototype = function(c) {
                if (c === null)
                  return null;
                var a = function() {
                };
                return a.prototype = c, new a();
              };
              function u(s) {
                return Object.prototype.toString.call(s);
              }
              v.__objToStr = u;
              function i(s) {
                return typeof s == "object" && u(s) === "[object Date]";
              }
              v.__isDate = i;
              function e(s) {
                return typeof s == "object" && u(s) === "[object Array]";
              }
              v.__isArray = e;
              function n(s) {
                return typeof s == "object" && u(s) === "[object RegExp]";
              }
              v.__isRegExp = n;
              function h(s) {
                var c = "";
                return s.global && (c += "g"), s.ignoreCase && (c += "i"), s.multiline && (c += "m"), c;
              }
              return v.__getRegExpFlags = h, v;
            })();
            typeof M == "object" && M.exports && (M.exports = y);
          }),
          /* 22 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function m(d, p) {
                var A = [], x = !0, I = !1, U = void 0;
                try {
                  for (var z = d[Symbol.iterator](), Z; !(x = (Z = z.next()).done) && (A.push(Z.value), !(p && A.length === p)); x = !0)
                    ;
                } catch (F) {
                  I = !0, U = F;
                } finally {
                  try {
                    !x && z.return && z.return();
                  } finally {
                    if (I) throw U;
                  }
                }
                return A;
              }
              return function(d, p) {
                if (Array.isArray(d))
                  return d;
                if (Symbol.iterator in Object(d))
                  return m(d, p);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), N = /* @__PURE__ */ (function() {
              function m(d, p) {
                for (var A = 0; A < p.length; A++) {
                  var x = p[A];
                  x.enumerable = x.enumerable || !1, x.configurable = !0, "value" in x && (x.writable = !0), Object.defineProperty(d, x.key, x);
                }
              }
              return function(d, p, A) {
                return p && m(d.prototype, p), A && m(d, A), d;
              };
            })(), S = function m(d, p, A) {
              d === null && (d = Function.prototype);
              var x = Object.getOwnPropertyDescriptor(d, p);
              if (x === void 0) {
                var I = Object.getPrototypeOf(d);
                return I === null ? void 0 : m(I, p, A);
              } else {
                if ("value" in x)
                  return x.value;
                var U = x.get;
                return U === void 0 ? void 0 : U.call(A);
              }
            }, g = y(0), v = t(g), u = y(8), i = t(u), e = y(4), n = t(e), h = y(16), s = t(h), c = y(13), a = t(c), o = y(25), r = t(o);
            function t(m) {
              return m && m.__esModule ? m : { default: m };
            }
            function l(m, d) {
              if (!(m instanceof d))
                throw new TypeError("Cannot call a class as a function");
            }
            function E(m, d) {
              if (!m)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return d && (typeof d == "object" || typeof d == "function") ? d : m;
            }
            function _(m, d) {
              if (typeof d != "function" && d !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof d);
              m.prototype = Object.create(d && d.prototype, { constructor: { value: m, enumerable: !1, writable: !0, configurable: !0 } }), d && (Object.setPrototypeOf ? Object.setPrototypeOf(m, d) : m.__proto__ = d);
            }
            function b(m) {
              return m instanceof n.default || m instanceof e.BlockEmbed;
            }
            var T = (function(m) {
              _(d, m);
              function d(p, A) {
                l(this, d);
                var x = E(this, (d.__proto__ || Object.getPrototypeOf(d)).call(this, p));
                return x.emitter = A.emitter, Array.isArray(A.whitelist) && (x.whitelist = A.whitelist.reduce(function(I, U) {
                  return I[U] = !0, I;
                }, {})), x.domNode.addEventListener("DOMNodeInserted", function() {
                }), x.optimize(), x.enable(), x;
              }
              return N(d, [{
                key: "batchStart",
                value: function() {
                  this.batch = !0;
                }
              }, {
                key: "batchEnd",
                value: function() {
                  this.batch = !1, this.optimize();
                }
              }, {
                key: "deleteAt",
                value: function(A, x) {
                  var I = this.line(A), U = P(I, 2), z = U[0], Z = U[1], F = this.line(A + x), q = P(F, 1), w = q[0];
                  if (S(d.prototype.__proto__ || Object.getPrototypeOf(d.prototype), "deleteAt", this).call(this, A, x), w != null && z !== w && Z > 0) {
                    if (z instanceof e.BlockEmbed || w instanceof e.BlockEmbed) {
                      this.optimize();
                      return;
                    }
                    if (z instanceof a.default) {
                      var R = z.newlineIndex(z.length(), !0);
                      if (R > -1 && (z = z.split(R + 1), z === w)) {
                        this.optimize();
                        return;
                      }
                    } else if (w instanceof a.default) {
                      var j = w.newlineIndex(0);
                      j > -1 && w.split(j + 1);
                    }
                    var H = w.children.head instanceof s.default ? null : w.children.head;
                    z.moveChildren(w, H), z.remove();
                  }
                  this.optimize();
                }
              }, {
                key: "enable",
                value: function() {
                  var A = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
                  this.domNode.setAttribute("contenteditable", A);
                }
              }, {
                key: "formatAt",
                value: function(A, x, I, U) {
                  this.whitelist != null && !this.whitelist[I] || (S(d.prototype.__proto__ || Object.getPrototypeOf(d.prototype), "formatAt", this).call(this, A, x, I, U), this.optimize());
                }
              }, {
                key: "insertAt",
                value: function(A, x, I) {
                  if (!(I != null && this.whitelist != null && !this.whitelist[x])) {
                    if (A >= this.length())
                      if (I == null || v.default.query(x, v.default.Scope.BLOCK) == null) {
                        var U = v.default.create(this.statics.defaultChild);
                        this.appendChild(U), I == null && x.endsWith(`
`) && (x = x.slice(0, -1)), U.insertAt(0, x, I);
                      } else {
                        var z = v.default.create(x, I);
                        this.appendChild(z);
                      }
                    else
                      S(d.prototype.__proto__ || Object.getPrototypeOf(d.prototype), "insertAt", this).call(this, A, x, I);
                    this.optimize();
                  }
                }
              }, {
                key: "insertBefore",
                value: function(A, x) {
                  if (A.statics.scope === v.default.Scope.INLINE_BLOT) {
                    var I = v.default.create(this.statics.defaultChild);
                    I.appendChild(A), A = I;
                  }
                  S(d.prototype.__proto__ || Object.getPrototypeOf(d.prototype), "insertBefore", this).call(this, A, x);
                }
              }, {
                key: "leaf",
                value: function(A) {
                  return this.path(A).pop() || [null, -1];
                }
              }, {
                key: "line",
                value: function(A) {
                  return A === this.length() ? this.line(A - 1) : this.descendant(b, A);
                }
              }, {
                key: "lines",
                value: function() {
                  var A = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, x = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Number.MAX_VALUE, I = function U(z, Z, F) {
                    var q = [], w = F;
                    return z.children.forEachAt(Z, F, function(R, j, H) {
                      b(R) ? q.push(R) : R instanceof v.default.Container && (q = q.concat(U(R, j, w))), w -= H;
                    }), q;
                  };
                  return I(this, A, x);
                }
              }, {
                key: "optimize",
                value: function() {
                  var A = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], x = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
                  this.batch !== !0 && (S(d.prototype.__proto__ || Object.getPrototypeOf(d.prototype), "optimize", this).call(this, A, x), A.length > 0 && this.emitter.emit(i.default.events.SCROLL_OPTIMIZE, A, x));
                }
              }, {
                key: "path",
                value: function(A) {
                  return S(d.prototype.__proto__ || Object.getPrototypeOf(d.prototype), "path", this).call(this, A).slice(1);
                }
              }, {
                key: "update",
                value: function(A) {
                  if (this.batch !== !0) {
                    var x = i.default.sources.USER;
                    typeof A == "string" && (x = A), Array.isArray(A) || (A = this.observer.takeRecords()), A.length > 0 && this.emitter.emit(i.default.events.SCROLL_BEFORE_UPDATE, x, A), S(d.prototype.__proto__ || Object.getPrototypeOf(d.prototype), "update", this).call(this, A.concat([])), A.length > 0 && this.emitter.emit(i.default.events.SCROLL_UPDATE, x, A);
                  }
                }
              }]), d;
            })(v.default.Scroll);
            T.blotName = "scroll", T.className = "ql-editor", T.tagName = "DIV", T.defaultChild = "block", T.allowedChildren = [n.default, e.BlockEmbed, r.default], O.default = T;
          }),
          /* 23 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.SHORTKEY = O.default = void 0;
            var P = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(L) {
              return typeof L;
            } : function(L) {
              return L && typeof Symbol == "function" && L.constructor === Symbol && L !== Symbol.prototype ? "symbol" : typeof L;
            }, N = /* @__PURE__ */ (function() {
              function L(C, K) {
                var G = [], Y = !0, te = !1, ie = void 0;
                try {
                  for (var ae = C[Symbol.iterator](), fe; !(Y = (fe = ae.next()).done) && (G.push(fe.value), !(K && G.length === K)); Y = !0)
                    ;
                } catch (ce) {
                  te = !0, ie = ce;
                } finally {
                  try {
                    !Y && ae.return && ae.return();
                  } finally {
                    if (te) throw ie;
                  }
                }
                return G;
              }
              return function(C, K) {
                if (Array.isArray(C))
                  return C;
                if (Symbol.iterator in Object(C))
                  return L(C, K);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), S = /* @__PURE__ */ (function() {
              function L(C, K) {
                for (var G = 0; G < K.length; G++) {
                  var Y = K[G];
                  Y.enumerable = Y.enumerable || !1, Y.configurable = !0, "value" in Y && (Y.writable = !0), Object.defineProperty(C, Y.key, Y);
                }
              }
              return function(C, K, G) {
                return K && L(C.prototype, K), G && L(C, G), C;
              };
            })(), g = y(21), v = m(g), u = y(11), i = m(u), e = y(3), n = m(e), h = y(2), s = m(h), c = y(20), a = m(c), o = y(0), r = m(o), t = y(5), l = m(t), E = y(10), _ = m(E), b = y(9), T = m(b);
            function m(L) {
              return L && L.__esModule ? L : { default: L };
            }
            function d(L, C, K) {
              return C in L ? Object.defineProperty(L, C, { value: K, enumerable: !0, configurable: !0, writable: !0 }) : L[C] = K, L;
            }
            function p(L, C) {
              if (!(L instanceof C))
                throw new TypeError("Cannot call a class as a function");
            }
            function A(L, C) {
              if (!L)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return C && (typeof C == "object" || typeof C == "function") ? C : L;
            }
            function x(L, C) {
              if (typeof C != "function" && C !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof C);
              L.prototype = Object.create(C && C.prototype, { constructor: { value: L, enumerable: !1, writable: !0, configurable: !0 } }), C && (Object.setPrototypeOf ? Object.setPrototypeOf(L, C) : L.__proto__ = C);
            }
            var I = (0, _.default)("quill:keyboard"), U = /Mac/i.test(navigator.platform) ? "metaKey" : "ctrlKey", z = (function(L) {
              x(C, L), S(C, null, [{
                key: "match",
                value: function(G, Y) {
                  return Y = D(Y), ["altKey", "ctrlKey", "metaKey", "shiftKey"].some(function(te) {
                    return !!Y[te] !== G[te] && Y[te] !== null;
                  }) ? !1 : Y.key === (G.which || G.keyCode);
                }
              }]);
              function C(K, G) {
                p(this, C);
                var Y = A(this, (C.__proto__ || Object.getPrototypeOf(C)).call(this, K, G));
                return Y.bindings = {}, Object.keys(Y.options.bindings).forEach(function(te) {
                  te === "list autofill" && K.scroll.whitelist != null && !K.scroll.whitelist.list || Y.options.bindings[te] && Y.addBinding(Y.options.bindings[te]);
                }), Y.addBinding({ key: C.keys.ENTER, shiftKey: null }, R), Y.addBinding({ key: C.keys.ENTER, metaKey: null, ctrlKey: null, altKey: null }, function() {
                }), /Firefox/i.test(navigator.userAgent) ? (Y.addBinding({ key: C.keys.BACKSPACE }, { collapsed: !0 }, F), Y.addBinding({ key: C.keys.DELETE }, { collapsed: !0 }, q)) : (Y.addBinding({ key: C.keys.BACKSPACE }, { collapsed: !0, prefix: /^.?$/ }, F), Y.addBinding({ key: C.keys.DELETE }, { collapsed: !0, suffix: /^.?$/ }, q)), Y.addBinding({ key: C.keys.BACKSPACE }, { collapsed: !1 }, w), Y.addBinding({ key: C.keys.DELETE }, { collapsed: !1 }, w), Y.addBinding({ key: C.keys.BACKSPACE, altKey: null, ctrlKey: null, metaKey: null, shiftKey: null }, { collapsed: !0, offset: 0 }, F), Y.listen(), Y;
              }
              return S(C, [{
                key: "addBinding",
                value: function(G) {
                  var Y = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, te = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, ie = D(G);
                  if (ie == null || ie.key == null)
                    return I.warn("Attempted to add invalid keyboard binding", ie);
                  typeof Y == "function" && (Y = { handler: Y }), typeof te == "function" && (te = { handler: te }), ie = (0, n.default)(ie, Y, te), this.bindings[ie.key] = this.bindings[ie.key] || [], this.bindings[ie.key].push(ie);
                }
              }, {
                key: "listen",
                value: function() {
                  var G = this;
                  this.quill.root.addEventListener("keydown", function(Y) {
                    if (!Y.defaultPrevented) {
                      var te = Y.which || Y.keyCode, ie = (G.bindings[te] || []).filter(function(he) {
                        return C.match(Y, he);
                      });
                      if (ie.length !== 0) {
                        var ae = G.quill.getSelection();
                        if (!(ae == null || !G.quill.hasFocus())) {
                          var fe = G.quill.getLine(ae.index), ce = N(fe, 2), me = ce[0], ge = ce[1], $ = G.quill.getLeaf(ae.index), W = N($, 2), J = W[0], ee = W[1], Q = ae.length === 0 ? [J, ee] : G.quill.getLeaf(ae.index + ae.length), ue = N(Q, 2), oe = ue[0], le = ue[1], we = J instanceof r.default.Text ? J.value().slice(0, ee) : "", Oe = oe instanceof r.default.Text ? oe.value().slice(le) : "", pe = {
                            collapsed: ae.length === 0,
                            empty: ae.length === 0 && me.length() <= 1,
                            format: G.quill.getFormat(ae),
                            offset: ge,
                            prefix: we,
                            suffix: Oe
                          }, We = ie.some(function(he) {
                            if (he.collapsed != null && he.collapsed !== pe.collapsed || he.empty != null && he.empty !== pe.empty || he.offset != null && he.offset !== pe.offset) return !1;
                            if (Array.isArray(he.format)) {
                              if (he.format.every(function(qe) {
                                return pe.format[qe] == null;
                              }))
                                return !1;
                            } else if (P(he.format) === "object" && !Object.keys(he.format).every(function(qe) {
                              return he.format[qe] === !0 ? pe.format[qe] != null : he.format[qe] === !1 ? pe.format[qe] == null : (0, i.default)(he.format[qe], pe.format[qe]);
                            }))
                              return !1;
                            return he.prefix != null && !he.prefix.test(pe.prefix) || he.suffix != null && !he.suffix.test(pe.suffix) ? !1 : he.handler.call(G, ae, pe) !== !0;
                          });
                          We && Y.preventDefault();
                        }
                      }
                    }
                  });
                }
              }]), C;
            })(T.default);
            z.keys = {
              BACKSPACE: 8,
              TAB: 9,
              ENTER: 13,
              ESCAPE: 27,
              LEFT: 37,
              UP: 38,
              RIGHT: 39,
              DOWN: 40,
              DELETE: 46
            }, z.DEFAULTS = {
              bindings: {
                bold: H("bold"),
                italic: H("italic"),
                underline: H("underline"),
                indent: {
                  // highlight tab or tab at beginning of list, indent or blockquote
                  key: z.keys.TAB,
                  format: ["blockquote", "indent", "list"],
                  handler: function(C, K) {
                    if (K.collapsed && K.offset !== 0) return !0;
                    this.quill.format("indent", "+1", l.default.sources.USER);
                  }
                },
                outdent: {
                  key: z.keys.TAB,
                  shiftKey: !0,
                  format: ["blockquote", "indent", "list"],
                  // highlight tab or tab at beginning of list, indent or blockquote
                  handler: function(C, K) {
                    if (K.collapsed && K.offset !== 0) return !0;
                    this.quill.format("indent", "-1", l.default.sources.USER);
                  }
                },
                "outdent backspace": {
                  key: z.keys.BACKSPACE,
                  collapsed: !0,
                  shiftKey: null,
                  metaKey: null,
                  ctrlKey: null,
                  altKey: null,
                  format: ["indent", "list"],
                  offset: 0,
                  handler: function(C, K) {
                    K.format.indent != null ? this.quill.format("indent", "-1", l.default.sources.USER) : K.format.list != null && this.quill.format("list", !1, l.default.sources.USER);
                  }
                },
                "indent code-block": j(!0),
                "outdent code-block": j(!1),
                "remove tab": {
                  key: z.keys.TAB,
                  shiftKey: !0,
                  collapsed: !0,
                  prefix: /\t$/,
                  handler: function(C) {
                    this.quill.deleteText(C.index - 1, 1, l.default.sources.USER);
                  }
                },
                tab: {
                  key: z.keys.TAB,
                  handler: function(C) {
                    this.quill.history.cutoff();
                    var K = new s.default().retain(C.index).delete(C.length).insert("	");
                    this.quill.updateContents(K, l.default.sources.USER), this.quill.history.cutoff(), this.quill.setSelection(C.index + 1, l.default.sources.SILENT);
                  }
                },
                "list empty enter": {
                  key: z.keys.ENTER,
                  collapsed: !0,
                  format: ["list"],
                  empty: !0,
                  handler: function(C, K) {
                    this.quill.format("list", !1, l.default.sources.USER), K.format.indent && this.quill.format("indent", !1, l.default.sources.USER);
                  }
                },
                "checklist enter": {
                  key: z.keys.ENTER,
                  collapsed: !0,
                  format: { list: "checked" },
                  handler: function(C) {
                    var K = this.quill.getLine(C.index), G = N(K, 2), Y = G[0], te = G[1], ie = (0, n.default)({}, Y.formats(), { list: "checked" }), ae = new s.default().retain(C.index).insert(`
`, ie).retain(Y.length() - te - 1).retain(1, { list: "unchecked" });
                    this.quill.updateContents(ae, l.default.sources.USER), this.quill.setSelection(C.index + 1, l.default.sources.SILENT), this.quill.scrollIntoView();
                  }
                },
                "header enter": {
                  key: z.keys.ENTER,
                  collapsed: !0,
                  format: ["header"],
                  suffix: /^$/,
                  handler: function(C, K) {
                    var G = this.quill.getLine(C.index), Y = N(G, 2), te = Y[0], ie = Y[1], ae = new s.default().retain(C.index).insert(`
`, K.format).retain(te.length() - ie - 1).retain(1, { header: null });
                    this.quill.updateContents(ae, l.default.sources.USER), this.quill.setSelection(C.index + 1, l.default.sources.SILENT), this.quill.scrollIntoView();
                  }
                },
                "list autofill": {
                  key: " ",
                  collapsed: !0,
                  format: { list: !1 },
                  prefix: /^\s*?(\d+\.|-|\*|\[ ?\]|\[x\])$/,
                  handler: function(C, K) {
                    var G = K.prefix.length, Y = this.quill.getLine(C.index), te = N(Y, 2), ie = te[0], ae = te[1];
                    if (ae > G) return !0;
                    var fe = void 0;
                    switch (K.prefix.trim()) {
                      case "[]":
                      case "[ ]":
                        fe = "unchecked";
                        break;
                      case "[x]":
                        fe = "checked";
                        break;
                      case "-":
                      case "*":
                        fe = "bullet";
                        break;
                      default:
                        fe = "ordered";
                    }
                    this.quill.insertText(C.index, " ", l.default.sources.USER), this.quill.history.cutoff();
                    var ce = new s.default().retain(C.index - ae).delete(G + 1).retain(ie.length() - 2 - ae).retain(1, { list: fe });
                    this.quill.updateContents(ce, l.default.sources.USER), this.quill.history.cutoff(), this.quill.setSelection(C.index - G, l.default.sources.SILENT);
                  }
                },
                "code exit": {
                  key: z.keys.ENTER,
                  collapsed: !0,
                  format: ["code-block"],
                  prefix: /\n\n$/,
                  suffix: /^\s+$/,
                  handler: function(C) {
                    var K = this.quill.getLine(C.index), G = N(K, 2), Y = G[0], te = G[1], ie = new s.default().retain(C.index + Y.length() - te - 2).retain(1, { "code-block": null }).delete(1);
                    this.quill.updateContents(ie, l.default.sources.USER);
                  }
                },
                "embed left": Z(z.keys.LEFT, !1),
                "embed left shift": Z(z.keys.LEFT, !0),
                "embed right": Z(z.keys.RIGHT, !1),
                "embed right shift": Z(z.keys.RIGHT, !0)
              }
            };
            function Z(L, C) {
              var K, G = L === z.keys.LEFT ? "prefix" : "suffix";
              return K = {
                key: L,
                shiftKey: C,
                altKey: null
              }, d(K, G, /^$/), d(K, "handler", function(te) {
                var ie = te.index;
                L === z.keys.RIGHT && (ie += te.length + 1);
                var ae = this.quill.getLeaf(ie), fe = N(ae, 1), ce = fe[0];
                return ce instanceof r.default.Embed ? (L === z.keys.LEFT ? C ? this.quill.setSelection(te.index - 1, te.length + 1, l.default.sources.USER) : this.quill.setSelection(te.index - 1, l.default.sources.USER) : C ? this.quill.setSelection(te.index, te.length + 1, l.default.sources.USER) : this.quill.setSelection(te.index + te.length + 1, l.default.sources.USER), !1) : !0;
              }), K;
            }
            function F(L, C) {
              if (!(L.index === 0 || this.quill.getLength() <= 1)) {
                var K = this.quill.getLine(L.index), G = N(K, 1), Y = G[0], te = {};
                if (C.offset === 0) {
                  var ie = this.quill.getLine(L.index - 1), ae = N(ie, 1), fe = ae[0];
                  if (fe != null && fe.length() > 1) {
                    var ce = Y.formats(), me = this.quill.getFormat(L.index - 1, 1);
                    te = a.default.attributes.diff(ce, me) || {};
                  }
                }
                var ge = /[\uD800-\uDBFF][\uDC00-\uDFFF]$/.test(C.prefix) ? 2 : 1;
                this.quill.deleteText(L.index - ge, ge, l.default.sources.USER), Object.keys(te).length > 0 && this.quill.formatLine(L.index - ge, ge, te, l.default.sources.USER), this.quill.focus();
              }
            }
            function q(L, C) {
              var K = /^[\uD800-\uDBFF][\uDC00-\uDFFF]/.test(C.suffix) ? 2 : 1;
              if (!(L.index >= this.quill.getLength() - K)) {
                var G = {}, Y = 0, te = this.quill.getLine(L.index), ie = N(te, 1), ae = ie[0];
                if (C.offset >= ae.length() - 1) {
                  var fe = this.quill.getLine(L.index + 1), ce = N(fe, 1), me = ce[0];
                  if (me) {
                    var ge = ae.formats(), $ = this.quill.getFormat(L.index, 1);
                    G = a.default.attributes.diff(ge, $) || {}, Y = me.length();
                  }
                }
                this.quill.deleteText(L.index, K, l.default.sources.USER), Object.keys(G).length > 0 && this.quill.formatLine(L.index + Y - 1, K, G, l.default.sources.USER);
              }
            }
            function w(L) {
              var C = this.quill.getLines(L), K = {};
              if (C.length > 1) {
                var G = C[0].formats(), Y = C[C.length - 1].formats();
                K = a.default.attributes.diff(Y, G) || {};
              }
              this.quill.deleteText(L, l.default.sources.USER), Object.keys(K).length > 0 && this.quill.formatLine(L.index, 1, K, l.default.sources.USER), this.quill.setSelection(L.index, l.default.sources.SILENT), this.quill.focus();
            }
            function R(L, C) {
              var K = this;
              L.length > 0 && this.quill.scroll.deleteAt(L.index, L.length);
              var G = Object.keys(C.format).reduce(function(Y, te) {
                return r.default.query(te, r.default.Scope.BLOCK) && !Array.isArray(C.format[te]) && (Y[te] = C.format[te]), Y;
              }, {});
              this.quill.insertText(L.index, `
`, G, l.default.sources.USER), this.quill.setSelection(L.index + 1, l.default.sources.SILENT), this.quill.focus(), Object.keys(C.format).forEach(function(Y) {
                G[Y] == null && (Array.isArray(C.format[Y]) || Y !== "link" && K.quill.format(Y, C.format[Y], l.default.sources.USER));
              });
            }
            function j(L) {
              return {
                key: z.keys.TAB,
                shiftKey: !L,
                format: { "code-block": !0 },
                handler: function(K) {
                  var G = r.default.query("code-block"), Y = K.index, te = K.length, ie = this.quill.scroll.descendant(G, Y), ae = N(ie, 2), fe = ae[0], ce = ae[1];
                  if (fe != null) {
                    var me = this.quill.getIndex(fe), ge = fe.newlineIndex(ce, !0) + 1, $ = fe.newlineIndex(me + ce + te), W = fe.domNode.textContent.slice(ge, $).split(`
`);
                    ce = 0, W.forEach(function(J, ee) {
                      L ? (fe.insertAt(ge + ce, G.TAB), ce += G.TAB.length, ee === 0 ? Y += G.TAB.length : te += G.TAB.length) : J.startsWith(G.TAB) && (fe.deleteAt(ge + ce, G.TAB.length), ce -= G.TAB.length, ee === 0 ? Y -= G.TAB.length : te -= G.TAB.length), ce += J.length + 1;
                    }), this.quill.update(l.default.sources.USER), this.quill.setSelection(Y, te, l.default.sources.SILENT);
                  }
                }
              };
            }
            function H(L) {
              return {
                key: L[0].toUpperCase(),
                shortKey: !0,
                handler: function(K, G) {
                  this.quill.format(L, !G.format[L], l.default.sources.USER);
                }
              };
            }
            function D(L) {
              if (typeof L == "string" || typeof L == "number")
                return D({ key: L });
              if ((typeof L > "u" ? "undefined" : P(L)) === "object" && (L = (0, v.default)(L, !1)), typeof L.key == "string")
                if (z.keys[L.key.toUpperCase()] != null)
                  L.key = z.keys[L.key.toUpperCase()];
                else if (L.key.length === 1)
                  L.key = L.key.toUpperCase().charCodeAt(0);
                else
                  return null;
              return L.shortKey && (L[U] = L.shortKey, delete L.shortKey), L;
            }
            O.default = z, O.SHORTKEY = U;
          }),
          /* 24 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function a(o, r) {
                var t = [], l = !0, E = !1, _ = void 0;
                try {
                  for (var b = o[Symbol.iterator](), T; !(l = (T = b.next()).done) && (t.push(T.value), !(r && t.length === r)); l = !0)
                    ;
                } catch (m) {
                  E = !0, _ = m;
                } finally {
                  try {
                    !l && b.return && b.return();
                  } finally {
                    if (E) throw _;
                  }
                }
                return t;
              }
              return function(o, r) {
                if (Array.isArray(o))
                  return o;
                if (Symbol.iterator in Object(o))
                  return a(o, r);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), N = function a(o, r, t) {
              o === null && (o = Function.prototype);
              var l = Object.getOwnPropertyDescriptor(o, r);
              if (l === void 0) {
                var E = Object.getPrototypeOf(o);
                return E === null ? void 0 : a(E, r, t);
              } else {
                if ("value" in l)
                  return l.value;
                var _ = l.get;
                return _ === void 0 ? void 0 : _.call(t);
              }
            }, S = /* @__PURE__ */ (function() {
              function a(o, r) {
                for (var t = 0; t < r.length; t++) {
                  var l = r[t];
                  l.enumerable = l.enumerable || !1, l.configurable = !0, "value" in l && (l.writable = !0), Object.defineProperty(o, l.key, l);
                }
              }
              return function(o, r, t) {
                return r && a(o.prototype, r), t && a(o, t), o;
              };
            })(), g = y(0), v = e(g), u = y(7), i = e(u);
            function e(a) {
              return a && a.__esModule ? a : { default: a };
            }
            function n(a, o) {
              if (!(a instanceof o))
                throw new TypeError("Cannot call a class as a function");
            }
            function h(a, o) {
              if (!a)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return o && (typeof o == "object" || typeof o == "function") ? o : a;
            }
            function s(a, o) {
              if (typeof o != "function" && o !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof o);
              a.prototype = Object.create(o && o.prototype, { constructor: { value: a, enumerable: !1, writable: !0, configurable: !0 } }), o && (Object.setPrototypeOf ? Object.setPrototypeOf(a, o) : a.__proto__ = o);
            }
            var c = (function(a) {
              s(o, a), S(o, null, [{
                key: "value",
                value: function() {
                }
              }]);
              function o(r, t) {
                n(this, o);
                var l = h(this, (o.__proto__ || Object.getPrototypeOf(o)).call(this, r));
                return l.selection = t, l.textNode = document.createTextNode(o.CONTENTS), l.domNode.appendChild(l.textNode), l._length = 0, l;
              }
              return S(o, [{
                key: "detach",
                value: function() {
                  this.parent != null && this.parent.removeChild(this);
                }
              }, {
                key: "format",
                value: function(t, l) {
                  if (this._length !== 0)
                    return N(o.prototype.__proto__ || Object.getPrototypeOf(o.prototype), "format", this).call(this, t, l);
                  for (var E = this, _ = 0; E != null && E.statics.scope !== v.default.Scope.BLOCK_BLOT; )
                    _ += E.offset(E.parent), E = E.parent;
                  E != null && (this._length = o.CONTENTS.length, E.optimize(), E.formatAt(_, o.CONTENTS.length, t, l), this._length = 0);
                }
              }, {
                key: "index",
                value: function(t, l) {
                  return t === this.textNode ? 0 : N(o.prototype.__proto__ || Object.getPrototypeOf(o.prototype), "index", this).call(this, t, l);
                }
              }, {
                key: "length",
                value: function() {
                  return this._length;
                }
              }, {
                key: "position",
                value: function() {
                  return [this.textNode, this.textNode.data.length];
                }
              }, {
                key: "remove",
                value: function() {
                  N(o.prototype.__proto__ || Object.getPrototypeOf(o.prototype), "remove", this).call(this), this.parent = null;
                }
              }, {
                key: "restore",
                value: function() {
                  if (!(this.selection.composing || this.parent == null)) {
                    var t = this.textNode, l = this.selection.getNativeRange(), E = void 0, _ = void 0, b = void 0;
                    if (l != null && l.start.node === t && l.end.node === t) {
                      var T = [t, l.start.offset, l.end.offset];
                      E = T[0], _ = T[1], b = T[2];
                    }
                    for (; this.domNode.lastChild != null && this.domNode.lastChild !== this.textNode; )
                      this.domNode.parentNode.insertBefore(this.domNode.lastChild, this.domNode);
                    if (this.textNode.data !== o.CONTENTS) {
                      var m = this.textNode.data.split(o.CONTENTS).join("");
                      this.next instanceof i.default ? (E = this.next.domNode, this.next.insertAt(0, m), this.textNode.data = o.CONTENTS) : (this.textNode.data = m, this.parent.insertBefore(v.default.create(this.textNode), this), this.textNode = document.createTextNode(o.CONTENTS), this.domNode.appendChild(this.textNode));
                    }
                    if (this.remove(), _ != null) {
                      var d = [_, b].map(function(A) {
                        return Math.max(0, Math.min(E.data.length, A - 1));
                      }), p = P(d, 2);
                      return _ = p[0], b = p[1], {
                        startNode: E,
                        startOffset: _,
                        endNode: E,
                        endOffset: b
                      };
                    }
                  }
                }
              }, {
                key: "update",
                value: function(t, l) {
                  var E = this;
                  if (t.some(function(b) {
                    return b.type === "characterData" && b.target === E.textNode;
                  })) {
                    var _ = this.restore();
                    _ && (l.range = _);
                  }
                }
              }, {
                key: "value",
                value: function() {
                  return "";
                }
              }]), o;
            })(v.default.Embed);
            c.blotName = "cursor", c.className = "ql-cursor", c.tagName = "span", c.CONTENTS = "\uFEFF", O.default = c;
          }),
          /* 25 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = y(0), N = v(P), S = y(4), g = v(S);
            function v(h) {
              return h && h.__esModule ? h : { default: h };
            }
            function u(h, s) {
              if (!(h instanceof s))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(h, s) {
              if (!h)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return s && (typeof s == "object" || typeof s == "function") ? s : h;
            }
            function e(h, s) {
              if (typeof s != "function" && s !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof s);
              h.prototype = Object.create(s && s.prototype, { constructor: { value: h, enumerable: !1, writable: !0, configurable: !0 } }), s && (Object.setPrototypeOf ? Object.setPrototypeOf(h, s) : h.__proto__ = s);
            }
            var n = (function(h) {
              e(s, h);
              function s() {
                return u(this, s), i(this, (s.__proto__ || Object.getPrototypeOf(s)).apply(this, arguments));
              }
              return s;
            })(N.default.Container);
            n.allowedChildren = [g.default, S.BlockEmbed, n], O.default = n;
          }),
          /* 26 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.ColorStyle = O.ColorClass = O.ColorAttributor = void 0;
            var P = /* @__PURE__ */ (function() {
              function c(a, o) {
                for (var r = 0; r < o.length; r++) {
                  var t = o[r];
                  t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(a, t.key, t);
                }
              }
              return function(a, o, r) {
                return o && c(a.prototype, o), r && c(a, r), a;
              };
            })(), N = function c(a, o, r) {
              a === null && (a = Function.prototype);
              var t = Object.getOwnPropertyDescriptor(a, o);
              if (t === void 0) {
                var l = Object.getPrototypeOf(a);
                return l === null ? void 0 : c(l, o, r);
              } else {
                if ("value" in t)
                  return t.value;
                var E = t.get;
                return E === void 0 ? void 0 : E.call(r);
              }
            }, S = y(0), g = v(S);
            function v(c) {
              return c && c.__esModule ? c : { default: c };
            }
            function u(c, a) {
              if (!(c instanceof a))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(c, a) {
              if (!c)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return a && (typeof a == "object" || typeof a == "function") ? a : c;
            }
            function e(c, a) {
              if (typeof a != "function" && a !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof a);
              c.prototype = Object.create(a && a.prototype, { constructor: { value: c, enumerable: !1, writable: !0, configurable: !0 } }), a && (Object.setPrototypeOf ? Object.setPrototypeOf(c, a) : c.__proto__ = a);
            }
            var n = (function(c) {
              e(a, c);
              function a() {
                return u(this, a), i(this, (a.__proto__ || Object.getPrototypeOf(a)).apply(this, arguments));
              }
              return P(a, [{
                key: "value",
                value: function(r) {
                  var t = N(a.prototype.__proto__ || Object.getPrototypeOf(a.prototype), "value", this).call(this, r);
                  return t.startsWith("rgb(") ? (t = t.replace(/^[^\d]+/, "").replace(/[^\d]+$/, ""), "#" + t.split(",").map(function(l) {
                    return ("00" + parseInt(l).toString(16)).slice(-2);
                  }).join("")) : t;
                }
              }]), a;
            })(g.default.Attributor.Style), h = new g.default.Attributor.Class("color", "ql-color", {
              scope: g.default.Scope.INLINE
            }), s = new n("color", "color", {
              scope: g.default.Scope.INLINE
            });
            O.ColorAttributor = n, O.ColorClass = h, O.ColorStyle = s;
          }),
          /* 27 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.sanitize = O.default = void 0;
            var P = /* @__PURE__ */ (function() {
              function s(c, a) {
                for (var o = 0; o < a.length; o++) {
                  var r = a[o];
                  r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(c, r.key, r);
                }
              }
              return function(c, a, o) {
                return a && s(c.prototype, a), o && s(c, o), c;
              };
            })(), N = function s(c, a, o) {
              c === null && (c = Function.prototype);
              var r = Object.getOwnPropertyDescriptor(c, a);
              if (r === void 0) {
                var t = Object.getPrototypeOf(c);
                return t === null ? void 0 : s(t, a, o);
              } else {
                if ("value" in r)
                  return r.value;
                var l = r.get;
                return l === void 0 ? void 0 : l.call(o);
              }
            }, S = y(6), g = v(S);
            function v(s) {
              return s && s.__esModule ? s : { default: s };
            }
            function u(s, c) {
              if (!(s instanceof c))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(s, c) {
              if (!s)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return c && (typeof c == "object" || typeof c == "function") ? c : s;
            }
            function e(s, c) {
              if (typeof c != "function" && c !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof c);
              s.prototype = Object.create(c && c.prototype, { constructor: { value: s, enumerable: !1, writable: !0, configurable: !0 } }), c && (Object.setPrototypeOf ? Object.setPrototypeOf(s, c) : s.__proto__ = c);
            }
            var n = (function(s) {
              e(c, s);
              function c() {
                return u(this, c), i(this, (c.__proto__ || Object.getPrototypeOf(c)).apply(this, arguments));
              }
              return P(c, [{
                key: "format",
                value: function(o, r) {
                  if (o !== this.statics.blotName || !r) return N(c.prototype.__proto__ || Object.getPrototypeOf(c.prototype), "format", this).call(this, o, r);
                  r = this.constructor.sanitize(r), this.domNode.setAttribute("href", r);
                }
              }], [{
                key: "create",
                value: function(o) {
                  var r = N(c.__proto__ || Object.getPrototypeOf(c), "create", this).call(this, o);
                  return o = this.sanitize(o), r.setAttribute("href", o), r.setAttribute("rel", "noopener noreferrer"), r.setAttribute("target", "_blank"), r;
                }
              }, {
                key: "formats",
                value: function(o) {
                  return o.getAttribute("href");
                }
              }, {
                key: "sanitize",
                value: function(o) {
                  return h(o, this.PROTOCOL_WHITELIST) ? o : this.SANITIZED_URL;
                }
              }]), c;
            })(g.default);
            n.blotName = "link", n.tagName = "A", n.SANITIZED_URL = "about:blank", n.PROTOCOL_WHITELIST = ["http", "https", "mailto", "tel"];
            function h(s, c) {
              var a = document.createElement("a");
              a.href = s;
              var o = a.href.slice(0, a.href.indexOf(":"));
              return c.indexOf(o) > -1;
            }
            O.default = n, O.sanitize = h;
          }),
          /* 28 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(c) {
              return typeof c;
            } : function(c) {
              return c && typeof Symbol == "function" && c.constructor === Symbol && c !== Symbol.prototype ? "symbol" : typeof c;
            }, N = /* @__PURE__ */ (function() {
              function c(a, o) {
                for (var r = 0; r < o.length; r++) {
                  var t = o[r];
                  t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(a, t.key, t);
                }
              }
              return function(a, o, r) {
                return o && c(a.prototype, o), r && c(a, r), a;
              };
            })(), S = y(23), g = i(S), v = y(107), u = i(v);
            function i(c) {
              return c && c.__esModule ? c : { default: c };
            }
            function e(c, a) {
              if (!(c instanceof a))
                throw new TypeError("Cannot call a class as a function");
            }
            var n = 0;
            function h(c, a) {
              c.setAttribute(a, c.getAttribute(a) !== "true");
            }
            var s = (function() {
              function c(a) {
                var o = this;
                e(this, c), this.select = a, this.container = document.createElement("span"), this.buildPicker(), this.select.style.display = "none", this.select.parentNode.insertBefore(this.container, this.select), this.label.addEventListener("mousedown", function() {
                  o.togglePicker();
                }), this.label.addEventListener("keydown", function(r) {
                  switch (r.keyCode) {
                    // Allows the "Enter" key to open the picker
                    case g.default.keys.ENTER:
                      o.togglePicker();
                      break;
                    // Allows the "Escape" key to close the picker
                    case g.default.keys.ESCAPE:
                      o.escape(), r.preventDefault();
                      break;
                  }
                }), this.select.addEventListener("change", this.update.bind(this));
              }
              return N(c, [{
                key: "togglePicker",
                value: function() {
                  this.container.classList.toggle("ql-expanded"), h(this.label, "aria-expanded"), h(this.options, "aria-hidden");
                }
              }, {
                key: "buildItem",
                value: function(o) {
                  var r = this, t = document.createElement("span");
                  return t.tabIndex = "0", t.setAttribute("role", "button"), t.classList.add("ql-picker-item"), o.hasAttribute("value") && t.setAttribute("data-value", o.getAttribute("value")), o.textContent && t.setAttribute("data-label", o.textContent), t.addEventListener("click", function() {
                    r.selectItem(t, !0);
                  }), t.addEventListener("keydown", function(l) {
                    switch (l.keyCode) {
                      // Allows the "Enter" key to select an item
                      case g.default.keys.ENTER:
                        r.selectItem(t, !0), l.preventDefault();
                        break;
                      // Allows the "Escape" key to close the picker
                      case g.default.keys.ESCAPE:
                        r.escape(), l.preventDefault();
                        break;
                    }
                  }), t;
                }
              }, {
                key: "buildLabel",
                value: function() {
                  var o = document.createElement("span");
                  return o.classList.add("ql-picker-label"), o.innerHTML = u.default, o.tabIndex = "0", o.setAttribute("role", "button"), o.setAttribute("aria-expanded", "false"), this.container.appendChild(o), o;
                }
              }, {
                key: "buildOptions",
                value: function() {
                  var o = this, r = document.createElement("span");
                  r.classList.add("ql-picker-options"), r.setAttribute("aria-hidden", "true"), r.tabIndex = "-1", r.id = "ql-picker-options-" + n, n += 1, this.label.setAttribute("aria-controls", r.id), this.options = r, [].slice.call(this.select.options).forEach(function(t) {
                    var l = o.buildItem(t);
                    r.appendChild(l), t.selected === !0 && o.selectItem(l);
                  }), this.container.appendChild(r);
                }
              }, {
                key: "buildPicker",
                value: function() {
                  var o = this;
                  [].slice.call(this.select.attributes).forEach(function(r) {
                    o.container.setAttribute(r.name, r.value);
                  }), this.container.classList.add("ql-picker"), this.label = this.buildLabel(), this.buildOptions();
                }
              }, {
                key: "escape",
                value: function() {
                  var o = this;
                  this.close(), setTimeout(function() {
                    return o.label.focus();
                  }, 1);
                }
              }, {
                key: "close",
                value: function() {
                  this.container.classList.remove("ql-expanded"), this.label.setAttribute("aria-expanded", "false"), this.options.setAttribute("aria-hidden", "true");
                }
              }, {
                key: "selectItem",
                value: function(o) {
                  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, t = this.container.querySelector(".ql-selected");
                  if (o !== t && (t?.classList.remove("ql-selected"), o != null && (o.classList.add("ql-selected"), this.select.selectedIndex = [].indexOf.call(o.parentNode.children, o), o.hasAttribute("data-value") ? this.label.setAttribute("data-value", o.getAttribute("data-value")) : this.label.removeAttribute("data-value"), o.hasAttribute("data-label") ? this.label.setAttribute("data-label", o.getAttribute("data-label")) : this.label.removeAttribute("data-label"), r))) {
                    if (typeof Event == "function")
                      this.select.dispatchEvent(new Event("change"));
                    else if ((typeof Event > "u" ? "undefined" : P(Event)) === "object") {
                      var l = document.createEvent("Event");
                      l.initEvent("change", !0, !0), this.select.dispatchEvent(l);
                    }
                    this.close();
                  }
                }
              }, {
                key: "update",
                value: function() {
                  var o = void 0;
                  if (this.select.selectedIndex > -1) {
                    var r = this.container.querySelector(".ql-picker-options").children[this.select.selectedIndex];
                    o = this.select.options[this.select.selectedIndex], this.selectItem(r);
                  } else
                    this.selectItem(null);
                  var t = o != null && o !== this.select.querySelector("option[selected]");
                  this.label.classList.toggle("ql-active", t);
                }
              }]), c;
            })();
            O.default = s;
          }),
          /* 29 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = y(0), N = I(P), S = y(5), g = I(S), v = y(4), u = I(v), i = y(16), e = I(i), n = y(25), h = I(n), s = y(24), c = I(s), a = y(35), o = I(a), r = y(6), t = I(r), l = y(22), E = I(l), _ = y(7), b = I(_), T = y(55), m = I(T), d = y(42), p = I(d), A = y(23), x = I(A);
            function I(U) {
              return U && U.__esModule ? U : { default: U };
            }
            g.default.register({
              "blots/block": u.default,
              "blots/block/embed": v.BlockEmbed,
              "blots/break": e.default,
              "blots/container": h.default,
              "blots/cursor": c.default,
              "blots/embed": o.default,
              "blots/inline": t.default,
              "blots/scroll": E.default,
              "blots/text": b.default,
              "modules/clipboard": m.default,
              "modules/history": p.default,
              "modules/keyboard": x.default
            }), N.default.register(u.default, e.default, c.default, t.default, E.default, b.default), O.default = g.default;
          }),
          /* 30 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", { value: !0 });
            var P = y(1), N = (
              /** @class */
              (function() {
                function S(g) {
                  this.domNode = g, this.domNode[P.DATA_KEY] = { blot: this };
                }
                return Object.defineProperty(S.prototype, "statics", {
                  // Hack for accessing inherited static methods
                  get: function() {
                    return this.constructor;
                  },
                  enumerable: !0,
                  configurable: !0
                }), S.create = function(g) {
                  if (this.tagName == null)
                    throw new P.ParchmentError("Blot definition missing tagName");
                  var v;
                  return Array.isArray(this.tagName) ? (typeof g == "string" && (g = g.toUpperCase(), parseInt(g).toString() === g && (g = parseInt(g))), typeof g == "number" ? v = document.createElement(this.tagName[g - 1]) : this.tagName.indexOf(g) > -1 ? v = document.createElement(g) : v = document.createElement(this.tagName[0])) : v = document.createElement(this.tagName), this.className && v.classList.add(this.className), v;
                }, S.prototype.attach = function() {
                  this.parent != null && (this.scroll = this.parent.scroll);
                }, S.prototype.clone = function() {
                  var g = this.domNode.cloneNode(!1);
                  return P.create(g);
                }, S.prototype.detach = function() {
                  this.parent != null && this.parent.removeChild(this), delete this.domNode[P.DATA_KEY];
                }, S.prototype.deleteAt = function(g, v) {
                  var u = this.isolate(g, v);
                  u.remove();
                }, S.prototype.formatAt = function(g, v, u, i) {
                  var e = this.isolate(g, v);
                  if (P.query(u, P.Scope.BLOT) != null && i)
                    e.wrap(u, i);
                  else if (P.query(u, P.Scope.ATTRIBUTE) != null) {
                    var n = P.create(this.statics.scope);
                    e.wrap(n), n.format(u, i);
                  }
                }, S.prototype.insertAt = function(g, v, u) {
                  var i = u == null ? P.create("text", v) : P.create(v, u), e = this.split(g);
                  this.parent.insertBefore(i, e);
                }, S.prototype.insertInto = function(g, v) {
                  v === void 0 && (v = null), this.parent != null && this.parent.children.remove(this);
                  var u = null;
                  g.children.insertBefore(this, v), v != null && (u = v.domNode), (this.domNode.parentNode != g.domNode || this.domNode.nextSibling != u) && g.domNode.insertBefore(this.domNode, u), this.parent = g, this.attach();
                }, S.prototype.isolate = function(g, v) {
                  var u = this.split(g);
                  return u.split(v), u;
                }, S.prototype.length = function() {
                  return 1;
                }, S.prototype.offset = function(g) {
                  return g === void 0 && (g = this.parent), this.parent == null || this == g ? 0 : this.parent.children.offset(this) + this.parent.offset(g);
                }, S.prototype.optimize = function(g) {
                  this.domNode[P.DATA_KEY] != null && delete this.domNode[P.DATA_KEY].mutations;
                }, S.prototype.remove = function() {
                  this.domNode.parentNode != null && this.domNode.parentNode.removeChild(this.domNode), this.detach();
                }, S.prototype.replace = function(g) {
                  g.parent != null && (g.parent.insertBefore(this, g.next), g.remove());
                }, S.prototype.replaceWith = function(g, v) {
                  var u = typeof g == "string" ? P.create(g, v) : g;
                  return u.replace(this), u;
                }, S.prototype.split = function(g, v) {
                  return g === 0 ? this : this.next;
                }, S.prototype.update = function(g, v) {
                }, S.prototype.wrap = function(g, v) {
                  var u = typeof g == "string" ? P.create(g, v) : g;
                  return this.parent != null && this.parent.insertBefore(u, this.next), u.appendChild(this), u;
                }, S.blotName = "abstract", S;
              })()
            );
            O.default = N;
          }),
          /* 31 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", { value: !0 });
            var P = y(12), N = y(32), S = y(33), g = y(1), v = (
              /** @class */
              (function() {
                function u(i) {
                  this.attributes = {}, this.domNode = i, this.build();
                }
                return u.prototype.attribute = function(i, e) {
                  e ? i.add(this.domNode, e) && (i.value(this.domNode) != null ? this.attributes[i.attrName] = i : delete this.attributes[i.attrName]) : (i.remove(this.domNode), delete this.attributes[i.attrName]);
                }, u.prototype.build = function() {
                  var i = this;
                  this.attributes = {};
                  var e = P.default.keys(this.domNode), n = N.default.keys(this.domNode), h = S.default.keys(this.domNode);
                  e.concat(n).concat(h).forEach(function(s) {
                    var c = g.query(s, g.Scope.ATTRIBUTE);
                    c instanceof P.default && (i.attributes[c.attrName] = c);
                  });
                }, u.prototype.copy = function(i) {
                  var e = this;
                  Object.keys(this.attributes).forEach(function(n) {
                    var h = e.attributes[n].value(e.domNode);
                    i.format(n, h);
                  });
                }, u.prototype.move = function(i) {
                  var e = this;
                  this.copy(i), Object.keys(this.attributes).forEach(function(n) {
                    e.attributes[n].remove(e.domNode);
                  }), this.attributes = {};
                }, u.prototype.values = function() {
                  var i = this;
                  return Object.keys(this.attributes).reduce(function(e, n) {
                    return e[n] = i.attributes[n].value(i.domNode), e;
                  }, {});
                }, u;
              })()
            );
            O.default = v;
          }),
          /* 32 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var v = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(u, i) {
                u.__proto__ = i;
              } || function(u, i) {
                for (var e in i) i.hasOwnProperty(e) && (u[e] = i[e]);
              };
              return function(u, i) {
                v(u, i);
                function e() {
                  this.constructor = u;
                }
                u.prototype = i === null ? Object.create(i) : (e.prototype = i.prototype, new e());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(12);
            function S(v, u) {
              var i = v.getAttribute("class") || "";
              return i.split(/\s+/).filter(function(e) {
                return e.indexOf(u + "-") === 0;
              });
            }
            var g = (
              /** @class */
              (function(v) {
                P(u, v);
                function u() {
                  return v !== null && v.apply(this, arguments) || this;
                }
                return u.keys = function(i) {
                  return (i.getAttribute("class") || "").split(/\s+/).map(function(e) {
                    return e.split("-").slice(0, -1).join("-");
                  });
                }, u.prototype.add = function(i, e) {
                  return this.canAdd(i, e) ? (this.remove(i), i.classList.add(this.keyName + "-" + e), !0) : !1;
                }, u.prototype.remove = function(i) {
                  var e = S(i, this.keyName);
                  e.forEach(function(n) {
                    i.classList.remove(n);
                  }), i.classList.length === 0 && i.removeAttribute("class");
                }, u.prototype.value = function(i) {
                  var e = S(i, this.keyName)[0] || "", n = e.slice(this.keyName.length + 1);
                  return this.canAdd(i, n) ? n : "";
                }, u;
              })(N.default)
            );
            O.default = g;
          }),
          /* 33 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var v = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(u, i) {
                u.__proto__ = i;
              } || function(u, i) {
                for (var e in i) i.hasOwnProperty(e) && (u[e] = i[e]);
              };
              return function(u, i) {
                v(u, i);
                function e() {
                  this.constructor = u;
                }
                u.prototype = i === null ? Object.create(i) : (e.prototype = i.prototype, new e());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(12);
            function S(v) {
              var u = v.split("-"), i = u.slice(1).map(function(e) {
                return e[0].toUpperCase() + e.slice(1);
              }).join("");
              return u[0] + i;
            }
            var g = (
              /** @class */
              (function(v) {
                P(u, v);
                function u() {
                  return v !== null && v.apply(this, arguments) || this;
                }
                return u.keys = function(i) {
                  return (i.getAttribute("style") || "").split(";").map(function(e) {
                    var n = e.split(":");
                    return n[0].trim();
                  });
                }, u.prototype.add = function(i, e) {
                  return this.canAdd(i, e) ? (i.style[S(this.keyName)] = e, !0) : !1;
                }, u.prototype.remove = function(i) {
                  i.style[S(this.keyName)] = "", i.getAttribute("style") || i.removeAttribute("style");
                }, u.prototype.value = function(i) {
                  var e = i.style[S(this.keyName)];
                  return this.canAdd(i, e) ? e : "";
                }, u;
              })(N.default)
            );
            O.default = g;
          }),
          /* 34 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function g(v, u) {
                for (var i = 0; i < u.length; i++) {
                  var e = u[i];
                  e.enumerable = e.enumerable || !1, e.configurable = !0, "value" in e && (e.writable = !0), Object.defineProperty(v, e.key, e);
                }
              }
              return function(v, u, i) {
                return u && g(v.prototype, u), i && g(v, i), v;
              };
            })();
            function N(g, v) {
              if (!(g instanceof v))
                throw new TypeError("Cannot call a class as a function");
            }
            var S = (function() {
              function g(v, u) {
                N(this, g), this.quill = v, this.options = u, this.modules = {};
              }
              return P(g, [{
                key: "init",
                value: function() {
                  var u = this;
                  Object.keys(this.options.modules).forEach(function(i) {
                    u.modules[i] == null && u.addModule(i);
                  });
                }
              }, {
                key: "addModule",
                value: function(u) {
                  var i = this.quill.constructor.import("modules/" + u);
                  return this.modules[u] = new i(this.quill, this.options.modules[u] || {}), this.modules[u];
                }
              }]), g;
            })();
            S.DEFAULTS = {
              modules: {}
            }, S.themes = {
              default: S
            }, O.default = S;
          }),
          /* 35 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function a(o, r) {
                for (var t = 0; t < r.length; t++) {
                  var l = r[t];
                  l.enumerable = l.enumerable || !1, l.configurable = !0, "value" in l && (l.writable = !0), Object.defineProperty(o, l.key, l);
                }
              }
              return function(o, r, t) {
                return r && a(o.prototype, r), t && a(o, t), o;
              };
            })(), N = function a(o, r, t) {
              o === null && (o = Function.prototype);
              var l = Object.getOwnPropertyDescriptor(o, r);
              if (l === void 0) {
                var E = Object.getPrototypeOf(o);
                return E === null ? void 0 : a(E, r, t);
              } else {
                if ("value" in l)
                  return l.value;
                var _ = l.get;
                return _ === void 0 ? void 0 : _.call(t);
              }
            }, S = y(0), g = i(S), v = y(7), u = i(v);
            function i(a) {
              return a && a.__esModule ? a : { default: a };
            }
            function e(a, o) {
              if (!(a instanceof o))
                throw new TypeError("Cannot call a class as a function");
            }
            function n(a, o) {
              if (!a)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return o && (typeof o == "object" || typeof o == "function") ? o : a;
            }
            function h(a, o) {
              if (typeof o != "function" && o !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof o);
              a.prototype = Object.create(o && o.prototype, { constructor: { value: a, enumerable: !1, writable: !0, configurable: !0 } }), o && (Object.setPrototypeOf ? Object.setPrototypeOf(a, o) : a.__proto__ = o);
            }
            var s = "\uFEFF", c = (function(a) {
              h(o, a);
              function o(r) {
                e(this, o);
                var t = n(this, (o.__proto__ || Object.getPrototypeOf(o)).call(this, r));
                return t.contentNode = document.createElement("span"), t.contentNode.setAttribute("contenteditable", !1), [].slice.call(t.domNode.childNodes).forEach(function(l) {
                  t.contentNode.appendChild(l);
                }), t.leftGuard = document.createTextNode(s), t.rightGuard = document.createTextNode(s), t.domNode.appendChild(t.leftGuard), t.domNode.appendChild(t.contentNode), t.domNode.appendChild(t.rightGuard), t;
              }
              return P(o, [{
                key: "index",
                value: function(t, l) {
                  return t === this.leftGuard ? 0 : t === this.rightGuard ? 1 : N(o.prototype.__proto__ || Object.getPrototypeOf(o.prototype), "index", this).call(this, t, l);
                }
              }, {
                key: "restore",
                value: function(t) {
                  var l = void 0, E = void 0, _ = t.data.split(s).join("");
                  if (t === this.leftGuard)
                    if (this.prev instanceof u.default) {
                      var b = this.prev.length();
                      this.prev.insertAt(b, _), l = {
                        startNode: this.prev.domNode,
                        startOffset: b + _.length
                      };
                    } else
                      E = document.createTextNode(_), this.parent.insertBefore(g.default.create(E), this), l = {
                        startNode: E,
                        startOffset: _.length
                      };
                  else t === this.rightGuard && (this.next instanceof u.default ? (this.next.insertAt(0, _), l = {
                    startNode: this.next.domNode,
                    startOffset: _.length
                  }) : (E = document.createTextNode(_), this.parent.insertBefore(g.default.create(E), this.next), l = {
                    startNode: E,
                    startOffset: _.length
                  }));
                  return t.data = s, l;
                }
              }, {
                key: "update",
                value: function(t, l) {
                  var E = this;
                  t.forEach(function(_) {
                    if (_.type === "characterData" && (_.target === E.leftGuard || _.target === E.rightGuard)) {
                      var b = E.restore(_.target);
                      b && (l.range = b);
                    }
                  });
                }
              }]), o;
            })(g.default.Embed);
            O.default = c;
          }),
          /* 36 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.AlignStyle = O.AlignClass = O.AlignAttribute = void 0;
            var P = y(0), N = S(P);
            function S(e) {
              return e && e.__esModule ? e : { default: e };
            }
            var g = {
              scope: N.default.Scope.BLOCK,
              whitelist: ["right", "center", "justify"]
            }, v = new N.default.Attributor.Attribute("align", "align", g), u = new N.default.Attributor.Class("align", "ql-align", g), i = new N.default.Attributor.Style("align", "text-align", g);
            O.AlignAttribute = v, O.AlignClass = u, O.AlignStyle = i;
          }),
          /* 37 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.BackgroundStyle = O.BackgroundClass = void 0;
            var P = y(0), N = g(P), S = y(26);
            function g(i) {
              return i && i.__esModule ? i : { default: i };
            }
            var v = new N.default.Attributor.Class("background", "ql-bg", {
              scope: N.default.Scope.INLINE
            }), u = new S.ColorAttributor("background", "background-color", {
              scope: N.default.Scope.INLINE
            });
            O.BackgroundClass = v, O.BackgroundStyle = u;
          }),
          /* 38 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.DirectionStyle = O.DirectionClass = O.DirectionAttribute = void 0;
            var P = y(0), N = S(P);
            function S(e) {
              return e && e.__esModule ? e : { default: e };
            }
            var g = {
              scope: N.default.Scope.BLOCK,
              whitelist: ["rtl"]
            }, v = new N.default.Attributor.Attribute("direction", "dir", g), u = new N.default.Attributor.Class("direction", "ql-direction", g), i = new N.default.Attributor.Style("direction", "direction", g);
            O.DirectionAttribute = v, O.DirectionClass = u, O.DirectionStyle = i;
          }),
          /* 39 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.FontClass = O.FontStyle = void 0;
            var P = /* @__PURE__ */ (function() {
              function a(o, r) {
                for (var t = 0; t < r.length; t++) {
                  var l = r[t];
                  l.enumerable = l.enumerable || !1, l.configurable = !0, "value" in l && (l.writable = !0), Object.defineProperty(o, l.key, l);
                }
              }
              return function(o, r, t) {
                return r && a(o.prototype, r), t && a(o, t), o;
              };
            })(), N = function a(o, r, t) {
              o === null && (o = Function.prototype);
              var l = Object.getOwnPropertyDescriptor(o, r);
              if (l === void 0) {
                var E = Object.getPrototypeOf(o);
                return E === null ? void 0 : a(E, r, t);
              } else {
                if ("value" in l)
                  return l.value;
                var _ = l.get;
                return _ === void 0 ? void 0 : _.call(t);
              }
            }, S = y(0), g = v(S);
            function v(a) {
              return a && a.__esModule ? a : { default: a };
            }
            function u(a, o) {
              if (!(a instanceof o))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(a, o) {
              if (!a)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return o && (typeof o == "object" || typeof o == "function") ? o : a;
            }
            function e(a, o) {
              if (typeof o != "function" && o !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof o);
              a.prototype = Object.create(o && o.prototype, { constructor: { value: a, enumerable: !1, writable: !0, configurable: !0 } }), o && (Object.setPrototypeOf ? Object.setPrototypeOf(a, o) : a.__proto__ = o);
            }
            var n = {
              scope: g.default.Scope.INLINE,
              whitelist: ["serif", "monospace"]
            }, h = new g.default.Attributor.Class("font", "ql-font", n), s = (function(a) {
              e(o, a);
              function o() {
                return u(this, o), i(this, (o.__proto__ || Object.getPrototypeOf(o)).apply(this, arguments));
              }
              return P(o, [{
                key: "value",
                value: function(t) {
                  return N(o.prototype.__proto__ || Object.getPrototypeOf(o.prototype), "value", this).call(this, t).replace(/["']/g, "");
                }
              }]), o;
            })(g.default.Attributor.Style), c = new s("font", "font-family", n);
            O.FontStyle = c, O.FontClass = h;
          }),
          /* 40 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.SizeStyle = O.SizeClass = void 0;
            var P = y(0), N = S(P);
            function S(u) {
              return u && u.__esModule ? u : { default: u };
            }
            var g = new N.default.Attributor.Class("size", "ql-size", {
              scope: N.default.Scope.INLINE,
              whitelist: ["small", "large", "huge"]
            }), v = new N.default.Attributor.Style("size", "font-size", {
              scope: N.default.Scope.INLINE,
              whitelist: ["10px", "18px", "32px"]
            });
            O.SizeClass = g, O.SizeStyle = v;
          }),
          /* 41 */
          /***/
          (function(M, O, y) {
            M.exports = {
              align: {
                "": y(76),
                center: y(77),
                right: y(78),
                justify: y(79)
              },
              background: y(80),
              blockquote: y(81),
              bold: y(82),
              clean: y(83),
              code: y(58),
              "code-block": y(58),
              color: y(84),
              direction: {
                "": y(85),
                rtl: y(86)
              },
              float: {
                center: y(87),
                full: y(88),
                left: y(89),
                right: y(90)
              },
              formula: y(91),
              header: {
                1: y(92),
                2: y(93)
              },
              italic: y(94),
              image: y(95),
              indent: {
                "+1": y(96),
                "-1": y(97)
              },
              link: y(98),
              list: {
                ordered: y(99),
                bullet: y(100),
                check: y(101)
              },
              script: {
                sub: y(102),
                super: y(103)
              },
              strike: y(104),
              underline: y(105),
              video: y(106)
            };
          }),
          /* 42 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.getLastChangeIndex = O.default = void 0;
            var P = /* @__PURE__ */ (function() {
              function r(t, l) {
                for (var E = 0; E < l.length; E++) {
                  var _ = l[E];
                  _.enumerable = _.enumerable || !1, _.configurable = !0, "value" in _ && (_.writable = !0), Object.defineProperty(t, _.key, _);
                }
              }
              return function(t, l, E) {
                return l && r(t.prototype, l), E && r(t, E), t;
              };
            })(), N = y(0), S = e(N), g = y(5), v = e(g), u = y(9), i = e(u);
            function e(r) {
              return r && r.__esModule ? r : { default: r };
            }
            function n(r, t) {
              if (!(r instanceof t))
                throw new TypeError("Cannot call a class as a function");
            }
            function h(r, t) {
              if (!r)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return t && (typeof t == "object" || typeof t == "function") ? t : r;
            }
            function s(r, t) {
              if (typeof t != "function" && t !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof t);
              r.prototype = Object.create(t && t.prototype, { constructor: { value: r, enumerable: !1, writable: !0, configurable: !0 } }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(r, t) : r.__proto__ = t);
            }
            var c = (function(r) {
              s(t, r);
              function t(l, E) {
                n(this, t);
                var _ = h(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this, l, E));
                return _.lastRecorded = 0, _.ignoreChange = !1, _.clear(), _.quill.on(v.default.events.EDITOR_CHANGE, function(b, T, m, d) {
                  b !== v.default.events.TEXT_CHANGE || _.ignoreChange || (!_.options.userOnly || d === v.default.sources.USER ? _.record(T, m) : _.transform(T));
                }), _.quill.keyboard.addBinding({ key: "Z", shortKey: !0 }, _.undo.bind(_)), _.quill.keyboard.addBinding({ key: "Z", shortKey: !0, shiftKey: !0 }, _.redo.bind(_)), /Win/i.test(navigator.platform) && _.quill.keyboard.addBinding({ key: "Y", shortKey: !0 }, _.redo.bind(_)), _;
              }
              return P(t, [{
                key: "change",
                value: function(E, _) {
                  if (this.stack[E].length !== 0) {
                    var b = this.stack[E].pop();
                    this.stack[_].push(b), this.lastRecorded = 0, this.ignoreChange = !0, this.quill.updateContents(b[E], v.default.sources.USER), this.ignoreChange = !1;
                    var T = o(b[E]);
                    this.quill.setSelection(T);
                  }
                }
              }, {
                key: "clear",
                value: function() {
                  this.stack = { undo: [], redo: [] };
                }
              }, {
                key: "cutoff",
                value: function() {
                  this.lastRecorded = 0;
                }
              }, {
                key: "record",
                value: function(E, _) {
                  if (E.ops.length !== 0) {
                    this.stack.redo = [];
                    var b = this.quill.getContents().diff(_), T = Date.now();
                    if (this.lastRecorded + this.options.delay > T && this.stack.undo.length > 0) {
                      var m = this.stack.undo.pop();
                      b = b.compose(m.undo), E = m.redo.compose(E);
                    } else
                      this.lastRecorded = T;
                    this.stack.undo.push({
                      redo: E,
                      undo: b
                    }), this.stack.undo.length > this.options.maxStack && this.stack.undo.shift();
                  }
                }
              }, {
                key: "redo",
                value: function() {
                  this.change("redo", "undo");
                }
              }, {
                key: "transform",
                value: function(E) {
                  this.stack.undo.forEach(function(_) {
                    _.undo = E.transform(_.undo, !0), _.redo = E.transform(_.redo, !0);
                  }), this.stack.redo.forEach(function(_) {
                    _.undo = E.transform(_.undo, !0), _.redo = E.transform(_.redo, !0);
                  });
                }
              }, {
                key: "undo",
                value: function() {
                  this.change("undo", "redo");
                }
              }]), t;
            })(i.default);
            c.DEFAULTS = {
              delay: 1e3,
              maxStack: 100,
              userOnly: !1
            };
            function a(r) {
              var t = r.ops[r.ops.length - 1];
              return t == null ? !1 : t.insert != null ? typeof t.insert == "string" && t.insert.endsWith(`
`) : t.attributes != null ? Object.keys(t.attributes).some(function(l) {
                return S.default.query(l, S.default.Scope.BLOCK) != null;
              }) : !1;
            }
            function o(r) {
              var t = r.reduce(function(E, _) {
                return E += _.delete || 0, E;
              }, 0), l = r.length() - t;
              return a(r) && (l -= 1), l;
            }
            O.default = c, O.getLastChangeIndex = o;
          }),
          /* 43 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.default = O.BaseTooltip = void 0;
            var P = /* @__PURE__ */ (function() {
              function R(j, H) {
                for (var D = 0; D < H.length; D++) {
                  var L = H[D];
                  L.enumerable = L.enumerable || !1, L.configurable = !0, "value" in L && (L.writable = !0), Object.defineProperty(j, L.key, L);
                }
              }
              return function(j, H, D) {
                return H && R(j.prototype, H), D && R(j, D), j;
              };
            })(), N = function R(j, H, D) {
              j === null && (j = Function.prototype);
              var L = Object.getOwnPropertyDescriptor(j, H);
              if (L === void 0) {
                var C = Object.getPrototypeOf(j);
                return C === null ? void 0 : R(C, H, D);
              } else {
                if ("value" in L)
                  return L.value;
                var K = L.get;
                return K === void 0 ? void 0 : K.call(D);
              }
            }, S = y(3), g = T(S), v = y(2), u = T(v), i = y(8), e = T(i), n = y(23), h = T(n), s = y(34), c = T(s), a = y(59), o = T(a), r = y(60), t = T(r), l = y(28), E = T(l), _ = y(61), b = T(_);
            function T(R) {
              return R && R.__esModule ? R : { default: R };
            }
            function m(R, j) {
              if (!(R instanceof j))
                throw new TypeError("Cannot call a class as a function");
            }
            function d(R, j) {
              if (!R)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return j && (typeof j == "object" || typeof j == "function") ? j : R;
            }
            function p(R, j) {
              if (typeof j != "function" && j !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof j);
              R.prototype = Object.create(j && j.prototype, { constructor: { value: R, enumerable: !1, writable: !0, configurable: !0 } }), j && (Object.setPrototypeOf ? Object.setPrototypeOf(R, j) : R.__proto__ = j);
            }
            var A = [!1, "center", "right", "justify"], x = ["#000000", "#e60000", "#ff9900", "#ffff00", "#008a00", "#0066cc", "#9933ff", "#ffffff", "#facccc", "#ffebcc", "#ffffcc", "#cce8cc", "#cce0f5", "#ebd6ff", "#bbbbbb", "#f06666", "#ffc266", "#ffff66", "#66b966", "#66a3e0", "#c285ff", "#888888", "#a10000", "#b26b00", "#b2b200", "#006100", "#0047b2", "#6b24b2", "#444444", "#5c0000", "#663d00", "#666600", "#003700", "#002966", "#3d1466"], I = [!1, "serif", "monospace"], U = ["1", "2", "3", !1], z = ["small", !1, "large", "huge"], Z = (function(R) {
              p(j, R);
              function j(H, D) {
                m(this, j);
                var L = d(this, (j.__proto__ || Object.getPrototypeOf(j)).call(this, H, D)), C = function K(G) {
                  if (!document.body.contains(H.root))
                    return document.body.removeEventListener("click", K);
                  L.tooltip != null && !L.tooltip.root.contains(G.target) && document.activeElement !== L.tooltip.textbox && !L.quill.hasFocus() && L.tooltip.hide(), L.pickers != null && L.pickers.forEach(function(Y) {
                    Y.container.contains(G.target) || Y.close();
                  });
                };
                return H.emitter.listenDOM("click", document.body, C), L;
              }
              return P(j, [{
                key: "addModule",
                value: function(D) {
                  var L = N(j.prototype.__proto__ || Object.getPrototypeOf(j.prototype), "addModule", this).call(this, D);
                  return D === "toolbar" && this.extendToolbar(L), L;
                }
              }, {
                key: "buildButtons",
                value: function(D, L) {
                  D.forEach(function(C) {
                    var K = C.getAttribute("class") || "";
                    K.split(/\s+/).forEach(function(G) {
                      if (G.startsWith("ql-") && (G = G.slice(3), L[G] != null))
                        if (G === "direction")
                          C.innerHTML = L[G][""] + L[G].rtl;
                        else if (typeof L[G] == "string")
                          C.innerHTML = L[G];
                        else {
                          var Y = C.value || "";
                          Y != null && L[G][Y] && (C.innerHTML = L[G][Y]);
                        }
                    });
                  });
                }
              }, {
                key: "buildPickers",
                value: function(D, L) {
                  var C = this;
                  this.pickers = D.map(function(G) {
                    if (G.classList.contains("ql-align"))
                      return G.querySelector("option") == null && w(G, A), new t.default(G, L.align);
                    if (G.classList.contains("ql-background") || G.classList.contains("ql-color")) {
                      var Y = G.classList.contains("ql-background") ? "background" : "color";
                      return G.querySelector("option") == null && w(G, x, Y === "background" ? "#ffffff" : "#000000"), new o.default(G, L[Y]);
                    } else
                      return G.querySelector("option") == null && (G.classList.contains("ql-font") ? w(G, I) : G.classList.contains("ql-header") ? w(G, U) : G.classList.contains("ql-size") && w(G, z)), new E.default(G);
                  });
                  var K = function() {
                    C.pickers.forEach(function(Y) {
                      Y.update();
                    });
                  };
                  this.quill.on(e.default.events.EDITOR_CHANGE, K);
                }
              }]), j;
            })(c.default);
            Z.DEFAULTS = (0, g.default)(!0, {}, c.default.DEFAULTS, {
              modules: {
                toolbar: {
                  handlers: {
                    formula: function() {
                      this.quill.theme.tooltip.edit("formula");
                    },
                    image: function() {
                      var j = this, H = this.container.querySelector("input.ql-image[type=file]");
                      H == null && (H = document.createElement("input"), H.setAttribute("type", "file"), H.setAttribute("accept", "image/png, image/gif, image/jpeg, image/bmp, image/x-icon"), H.classList.add("ql-image"), H.addEventListener("change", function() {
                        if (H.files != null && H.files[0] != null) {
                          var D = new FileReader();
                          D.onload = function(L) {
                            var C = j.quill.getSelection(!0);
                            j.quill.updateContents(new u.default().retain(C.index).delete(C.length).insert({ image: L.target.result }), e.default.sources.USER), j.quill.setSelection(C.index + 1, e.default.sources.SILENT), H.value = "";
                          }, D.readAsDataURL(H.files[0]);
                        }
                      }), this.container.appendChild(H)), H.click();
                    },
                    video: function() {
                      this.quill.theme.tooltip.edit("video");
                    }
                  }
                }
              }
            });
            var F = (function(R) {
              p(j, R);
              function j(H, D) {
                m(this, j);
                var L = d(this, (j.__proto__ || Object.getPrototypeOf(j)).call(this, H, D));
                return L.textbox = L.root.querySelector('input[type="text"]'), L.listen(), L;
              }
              return P(j, [{
                key: "listen",
                value: function() {
                  var D = this;
                  this.textbox.addEventListener("keydown", function(L) {
                    h.default.match(L, "enter") ? (D.save(), L.preventDefault()) : h.default.match(L, "escape") && (D.cancel(), L.preventDefault());
                  });
                }
              }, {
                key: "cancel",
                value: function() {
                  this.hide();
                }
              }, {
                key: "edit",
                value: function() {
                  var D = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "link", L = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
                  this.root.classList.remove("ql-hidden"), this.root.classList.add("ql-editing"), L != null ? this.textbox.value = L : D !== this.root.getAttribute("data-mode") && (this.textbox.value = ""), this.position(this.quill.getBounds(this.quill.selection.savedRange)), this.textbox.select(), this.textbox.setAttribute("placeholder", this.textbox.getAttribute("data-" + D) || ""), this.root.setAttribute("data-mode", D);
                }
              }, {
                key: "restoreFocus",
                value: function() {
                  var D = this.quill.scrollingContainer.scrollTop;
                  this.quill.focus(), this.quill.scrollingContainer.scrollTop = D;
                }
              }, {
                key: "save",
                value: function() {
                  var D = this.textbox.value;
                  switch (this.root.getAttribute("data-mode")) {
                    case "link": {
                      var L = this.quill.root.scrollTop;
                      this.linkRange ? (this.quill.formatText(this.linkRange, "link", D, e.default.sources.USER), delete this.linkRange) : (this.restoreFocus(), this.quill.format("link", D, e.default.sources.USER)), this.quill.root.scrollTop = L;
                      break;
                    }
                    case "video":
                      D = q(D);
                    // eslint-disable-next-line no-fallthrough
                    case "formula": {
                      if (!D) break;
                      var C = this.quill.getSelection(!0);
                      if (C != null) {
                        var K = C.index + C.length;
                        this.quill.insertEmbed(K, this.root.getAttribute("data-mode"), D, e.default.sources.USER), this.root.getAttribute("data-mode") === "formula" && this.quill.insertText(K + 1, " ", e.default.sources.USER), this.quill.setSelection(K + 2, e.default.sources.USER);
                      }
                      break;
                    }
                  }
                  this.textbox.value = "", this.hide();
                }
              }]), j;
            })(b.default);
            function q(R) {
              var j = R.match(/^(?:(https?):\/\/)?(?:(?:www|m)\.)?youtube\.com\/watch.*v=([a-zA-Z0-9_-]+)/) || R.match(/^(?:(https?):\/\/)?(?:(?:www|m)\.)?youtu\.be\/([a-zA-Z0-9_-]+)/);
              return j ? (j[1] || "https") + "://www.youtube.com/embed/" + j[2] + "?showinfo=0" : (j = R.match(/^(?:(https?):\/\/)?(?:www\.)?vimeo\.com\/(\d+)/)) ? (j[1] || "https") + "://player.vimeo.com/video/" + j[2] + "/" : R;
            }
            function w(R, j) {
              var H = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
              j.forEach(function(D) {
                var L = document.createElement("option");
                D === H ? L.setAttribute("selected", "selected") : L.setAttribute("value", D), R.appendChild(L);
              });
            }
            O.BaseTooltip = F, O.default = Z;
          }),
          /* 44 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", { value: !0 });
            var P = (
              /** @class */
              (function() {
                function N() {
                  this.head = this.tail = null, this.length = 0;
                }
                return N.prototype.append = function() {
                  for (var S = [], g = 0; g < arguments.length; g++)
                    S[g] = arguments[g];
                  this.insertBefore(S[0], null), S.length > 1 && this.append.apply(this, S.slice(1));
                }, N.prototype.contains = function(S) {
                  for (var g, v = this.iterator(); g = v(); )
                    if (g === S)
                      return !0;
                  return !1;
                }, N.prototype.insertBefore = function(S, g) {
                  S && (S.next = g, g != null ? (S.prev = g.prev, g.prev != null && (g.prev.next = S), g.prev = S, g === this.head && (this.head = S)) : this.tail != null ? (this.tail.next = S, S.prev = this.tail, this.tail = S) : (S.prev = null, this.head = this.tail = S), this.length += 1);
                }, N.prototype.offset = function(S) {
                  for (var g = 0, v = this.head; v != null; ) {
                    if (v === S)
                      return g;
                    g += v.length(), v = v.next;
                  }
                  return -1;
                }, N.prototype.remove = function(S) {
                  this.contains(S) && (S.prev != null && (S.prev.next = S.next), S.next != null && (S.next.prev = S.prev), S === this.head && (this.head = S.next), S === this.tail && (this.tail = S.prev), this.length -= 1);
                }, N.prototype.iterator = function(S) {
                  return S === void 0 && (S = this.head), function() {
                    var g = S;
                    return S != null && (S = S.next), g;
                  };
                }, N.prototype.find = function(S, g) {
                  g === void 0 && (g = !1);
                  for (var v, u = this.iterator(); v = u(); ) {
                    var i = v.length();
                    if (S < i || g && S === i && (v.next == null || v.next.length() !== 0))
                      return [v, S];
                    S -= i;
                  }
                  return [null, 0];
                }, N.prototype.forEach = function(S) {
                  for (var g, v = this.iterator(); g = v(); )
                    S(g);
                }, N.prototype.forEachAt = function(S, g, v) {
                  if (!(g <= 0))
                    for (var u = this.find(S), i = u[0], e = u[1], n, h = S - e, s = this.iterator(i); (n = s()) && h < S + g; ) {
                      var c = n.length();
                      S > h ? v(n, S - h, Math.min(g, h + c - S)) : v(n, 0, Math.min(c, S + g - h)), h += c;
                    }
                }, N.prototype.map = function(S) {
                  return this.reduce(function(g, v) {
                    return g.push(S(v)), g;
                  }, []);
                }, N.prototype.reduce = function(S, g) {
                  for (var v, u = this.iterator(); v = u(); )
                    g = S(g, v);
                  return g;
                }, N;
              })()
            );
            O.default = P;
          }),
          /* 45 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var i = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, n) {
                e.__proto__ = n;
              } || function(e, n) {
                for (var h in n) n.hasOwnProperty(h) && (e[h] = n[h]);
              };
              return function(e, n) {
                i(e, n);
                function h() {
                  this.constructor = e;
                }
                e.prototype = n === null ? Object.create(n) : (h.prototype = n.prototype, new h());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(17), S = y(1), g = {
              attributes: !0,
              characterData: !0,
              characterDataOldValue: !0,
              childList: !0,
              subtree: !0
            }, v = 100, u = (
              /** @class */
              (function(i) {
                P(e, i);
                function e(n) {
                  var h = i.call(this, n) || this;
                  return h.scroll = h, h.observer = new MutationObserver(function(s) {
                    h.update(s);
                  }), h.observer.observe(h.domNode, g), h.attach(), h;
                }
                return e.prototype.detach = function() {
                  i.prototype.detach.call(this), this.observer.disconnect();
                }, e.prototype.deleteAt = function(n, h) {
                  this.update(), n === 0 && h === this.length() ? this.children.forEach(function(s) {
                    s.remove();
                  }) : i.prototype.deleteAt.call(this, n, h);
                }, e.prototype.formatAt = function(n, h, s, c) {
                  this.update(), i.prototype.formatAt.call(this, n, h, s, c);
                }, e.prototype.insertAt = function(n, h, s) {
                  this.update(), i.prototype.insertAt.call(this, n, h, s);
                }, e.prototype.optimize = function(n, h) {
                  var s = this;
                  n === void 0 && (n = []), h === void 0 && (h = {}), i.prototype.optimize.call(this, h);
                  for (var c = [].slice.call(this.observer.takeRecords()); c.length > 0; )
                    n.push(c.pop());
                  for (var a = function(l, E) {
                    E === void 0 && (E = !0), !(l == null || l === s) && l.domNode.parentNode != null && (l.domNode[S.DATA_KEY].mutations == null && (l.domNode[S.DATA_KEY].mutations = []), E && a(l.parent));
                  }, o = function(l) {
                    // @ts-ignore
                    l.domNode[S.DATA_KEY] == null || // @ts-ignore
                    l.domNode[S.DATA_KEY].mutations == null || (l instanceof N.default && l.children.forEach(o), l.optimize(h));
                  }, r = n, t = 0; r.length > 0; t += 1) {
                    if (t >= v)
                      throw new Error("[Parchment] Maximum optimize iterations reached");
                    for (r.forEach(function(l) {
                      var E = S.find(l.target, !0);
                      E != null && (E.domNode === l.target && (l.type === "childList" ? (a(S.find(l.previousSibling, !1)), [].forEach.call(l.addedNodes, function(_) {
                        var b = S.find(_, !1);
                        a(b, !1), b instanceof N.default && b.children.forEach(function(T) {
                          a(T, !1);
                        });
                      })) : l.type === "attributes" && a(E.prev)), a(E));
                    }), this.children.forEach(o), r = [].slice.call(this.observer.takeRecords()), c = r.slice(); c.length > 0; )
                      n.push(c.pop());
                  }
                }, e.prototype.update = function(n, h) {
                  var s = this;
                  h === void 0 && (h = {}), n = n || this.observer.takeRecords(), n.map(function(c) {
                    var a = S.find(c.target, !0);
                    return a == null ? null : a.domNode[S.DATA_KEY].mutations == null ? (a.domNode[S.DATA_KEY].mutations = [c], a) : (a.domNode[S.DATA_KEY].mutations.push(c), null);
                  }).forEach(function(c) {
                    c == null || c === s || //@ts-ignore
                    c.domNode[S.DATA_KEY] == null || c.update(c.domNode[S.DATA_KEY].mutations || [], h);
                  }), this.domNode[S.DATA_KEY].mutations != null && i.prototype.update.call(this, this.domNode[S.DATA_KEY].mutations, h), this.optimize(n, h);
                }, e.blotName = "scroll", e.defaultChild = "block", e.scope = S.Scope.BLOCK_BLOT, e.tagName = "DIV", e;
              })(N.default)
            );
            O.default = u;
          }),
          /* 46 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var u = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(i, e) {
                i.__proto__ = e;
              } || function(i, e) {
                for (var n in e) e.hasOwnProperty(n) && (i[n] = e[n]);
              };
              return function(i, e) {
                u(i, e);
                function n() {
                  this.constructor = i;
                }
                i.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(18), S = y(1);
            function g(u, i) {
              if (Object.keys(u).length !== Object.keys(i).length)
                return !1;
              for (var e in u)
                if (u[e] !== i[e])
                  return !1;
              return !0;
            }
            var v = (
              /** @class */
              (function(u) {
                P(i, u);
                function i() {
                  return u !== null && u.apply(this, arguments) || this;
                }
                return i.formats = function(e) {
                  if (e.tagName !== i.tagName)
                    return u.formats.call(this, e);
                }, i.prototype.format = function(e, n) {
                  var h = this;
                  e === this.statics.blotName && !n ? (this.children.forEach(function(s) {
                    s instanceof N.default || (s = s.wrap(i.blotName, !0)), h.attributes.copy(s);
                  }), this.unwrap()) : u.prototype.format.call(this, e, n);
                }, i.prototype.formatAt = function(e, n, h, s) {
                  if (this.formats()[h] != null || S.query(h, S.Scope.ATTRIBUTE)) {
                    var c = this.isolate(e, n);
                    c.format(h, s);
                  } else
                    u.prototype.formatAt.call(this, e, n, h, s);
                }, i.prototype.optimize = function(e) {
                  u.prototype.optimize.call(this, e);
                  var n = this.formats();
                  if (Object.keys(n).length === 0)
                    return this.unwrap();
                  var h = this.next;
                  h instanceof i && h.prev === this && g(n, h.formats()) && (h.moveChildren(this), h.remove());
                }, i.blotName = "inline", i.scope = S.Scope.INLINE_BLOT, i.tagName = "SPAN", i;
              })(N.default)
            );
            O.default = v;
          }),
          /* 47 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var v = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(u, i) {
                u.__proto__ = i;
              } || function(u, i) {
                for (var e in i) i.hasOwnProperty(e) && (u[e] = i[e]);
              };
              return function(u, i) {
                v(u, i);
                function e() {
                  this.constructor = u;
                }
                u.prototype = i === null ? Object.create(i) : (e.prototype = i.prototype, new e());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(18), S = y(1), g = (
              /** @class */
              (function(v) {
                P(u, v);
                function u() {
                  return v !== null && v.apply(this, arguments) || this;
                }
                return u.formats = function(i) {
                  var e = S.query(u.blotName).tagName;
                  if (i.tagName !== e)
                    return v.formats.call(this, i);
                }, u.prototype.format = function(i, e) {
                  S.query(i, S.Scope.BLOCK) != null && (i === this.statics.blotName && !e ? this.replaceWith(u.blotName) : v.prototype.format.call(this, i, e));
                }, u.prototype.formatAt = function(i, e, n, h) {
                  S.query(n, S.Scope.BLOCK) != null ? this.format(n, h) : v.prototype.formatAt.call(this, i, e, n, h);
                }, u.prototype.insertAt = function(i, e, n) {
                  if (n == null || S.query(e, S.Scope.INLINE) != null)
                    v.prototype.insertAt.call(this, i, e, n);
                  else {
                    var h = this.split(i), s = S.create(e, n);
                    h.parent.insertBefore(s, h);
                  }
                }, u.prototype.update = function(i, e) {
                  navigator.userAgent.match(/Trident/) ? this.build() : v.prototype.update.call(this, i, e);
                }, u.blotName = "block", u.scope = S.Scope.BLOCK_BLOT, u.tagName = "P", u;
              })(N.default)
            );
            O.default = g;
          }),
          /* 48 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var g = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(v, u) {
                v.__proto__ = u;
              } || function(v, u) {
                for (var i in u) u.hasOwnProperty(i) && (v[i] = u[i]);
              };
              return function(v, u) {
                g(v, u);
                function i() {
                  this.constructor = v;
                }
                v.prototype = u === null ? Object.create(u) : (i.prototype = u.prototype, new i());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(19), S = (
              /** @class */
              (function(g) {
                P(v, g);
                function v() {
                  return g !== null && g.apply(this, arguments) || this;
                }
                return v.formats = function(u) {
                }, v.prototype.format = function(u, i) {
                  g.prototype.formatAt.call(this, 0, this.length(), u, i);
                }, v.prototype.formatAt = function(u, i, e, n) {
                  u === 0 && i === this.length() ? this.format(e, n) : g.prototype.formatAt.call(this, u, i, e, n);
                }, v.prototype.formats = function() {
                  return this.statics.formats(this.domNode);
                }, v;
              })(N.default)
            );
            O.default = S;
          }),
          /* 49 */
          /***/
          (function(M, O, y) {
            var P = this && this.__extends || (function() {
              var v = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(u, i) {
                u.__proto__ = i;
              } || function(u, i) {
                for (var e in i) i.hasOwnProperty(e) && (u[e] = i[e]);
              };
              return function(u, i) {
                v(u, i);
                function e() {
                  this.constructor = u;
                }
                u.prototype = i === null ? Object.create(i) : (e.prototype = i.prototype, new e());
              };
            })();
            Object.defineProperty(O, "__esModule", { value: !0 });
            var N = y(19), S = y(1), g = (
              /** @class */
              (function(v) {
                P(u, v);
                function u(i) {
                  var e = v.call(this, i) || this;
                  return e.text = e.statics.value(e.domNode), e;
                }
                return u.create = function(i) {
                  return document.createTextNode(i);
                }, u.value = function(i) {
                  var e = i.data;
                  return e.normalize && (e = e.normalize()), e;
                }, u.prototype.deleteAt = function(i, e) {
                  this.domNode.data = this.text = this.text.slice(0, i) + this.text.slice(i + e);
                }, u.prototype.index = function(i, e) {
                  return this.domNode === i ? e : -1;
                }, u.prototype.insertAt = function(i, e, n) {
                  n == null ? (this.text = this.text.slice(0, i) + e + this.text.slice(i), this.domNode.data = this.text) : v.prototype.insertAt.call(this, i, e, n);
                }, u.prototype.length = function() {
                  return this.text.length;
                }, u.prototype.optimize = function(i) {
                  v.prototype.optimize.call(this, i), this.text = this.statics.value(this.domNode), this.text.length === 0 ? this.remove() : this.next instanceof u && this.next.prev === this && (this.insertAt(this.length(), this.next.value()), this.next.remove());
                }, u.prototype.position = function(i, e) {
                  return [this.domNode, i];
                }, u.prototype.split = function(i, e) {
                  if (e === void 0 && (e = !1), !e) {
                    if (i === 0)
                      return this;
                    if (i === this.length())
                      return this.next;
                  }
                  var n = S.create(this.domNode.splitText(i));
                  return this.parent.insertBefore(n, this.next), this.text = this.statics.value(this.domNode), n;
                }, u.prototype.update = function(i, e) {
                  var n = this;
                  i.some(function(h) {
                    return h.type === "characterData" && h.target === n.domNode;
                  }) && (this.text = this.statics.value(this.domNode));
                }, u.prototype.value = function() {
                  return this.text;
                }, u.blotName = "text", u.scope = S.Scope.INLINE_BLOT, u;
              })(N.default)
            );
            O.default = g;
          }),
          /* 50 */
          /***/
          (function(M, O, y) {
            var P = document.createElement("div");
            if (P.classList.toggle("test-class", !1), P.classList.contains("test-class")) {
              var N = DOMTokenList.prototype.toggle;
              DOMTokenList.prototype.toggle = function(S, g) {
                return arguments.length > 1 && !this.contains(S) == !g ? g : N.call(this, S);
              };
            }
            String.prototype.startsWith || (String.prototype.startsWith = function(S, g) {
              return g = g || 0, this.substr(g, S.length) === S;
            }), String.prototype.endsWith || (String.prototype.endsWith = function(S, g) {
              var v = this.toString();
              (typeof g != "number" || !isFinite(g) || Math.floor(g) !== g || g > v.length) && (g = v.length), g -= S.length;
              var u = v.indexOf(S, g);
              return u !== -1 && u === g;
            }), Array.prototype.find || Object.defineProperty(Array.prototype, "find", {
              value: function(g) {
                if (this === null)
                  throw new TypeError("Array.prototype.find called on null or undefined");
                if (typeof g != "function")
                  throw new TypeError("predicate must be a function");
                for (var v = Object(this), u = v.length >>> 0, i = arguments[1], e, n = 0; n < u; n++)
                  if (e = v[n], g.call(i, e, n, v))
                    return e;
              }
            }), document.addEventListener("DOMContentLoaded", function() {
              document.execCommand("enableObjectResizing", !1, !1), document.execCommand("autoUrlDetect", !1, !1);
            });
          }),
          /* 51 */
          /***/
          (function(M, O) {
            var y = -1, P = 1, N = 0;
            function S(t, l, E) {
              if (t == l)
                return t ? [[N, t]] : [];
              (E < 0 || t.length < E) && (E = null);
              var _ = i(t, l), b = t.substring(0, _);
              t = t.substring(_), l = l.substring(_), _ = e(t, l);
              var T = t.substring(t.length - _);
              t = t.substring(0, t.length - _), l = l.substring(0, l.length - _);
              var m = g(t, l);
              return b && m.unshift([N, b]), T && m.push([N, T]), h(m), E != null && (m = a(m, E)), m = o(m), m;
            }
            function g(t, l) {
              var E;
              if (!t)
                return [[P, l]];
              if (!l)
                return [[y, t]];
              var _ = t.length > l.length ? t : l, b = t.length > l.length ? l : t, T = _.indexOf(b);
              if (T != -1)
                return E = [
                  [P, _.substring(0, T)],
                  [N, b],
                  [P, _.substring(T + b.length)]
                ], t.length > l.length && (E[0][0] = E[2][0] = y), E;
              if (b.length == 1)
                return [[y, t], [P, l]];
              var m = n(t, l);
              if (m) {
                var d = m[0], p = m[1], A = m[2], x = m[3], I = m[4], U = S(d, A), z = S(p, x);
                return U.concat([[N, I]], z);
              }
              return v(t, l);
            }
            function v(t, l) {
              for (var E = t.length, _ = l.length, b = Math.ceil((E + _) / 2), T = b, m = 2 * b, d = new Array(m), p = new Array(m), A = 0; A < m; A++)
                d[A] = -1, p[A] = -1;
              d[T + 1] = 0, p[T + 1] = 0;
              for (var x = E - _, I = x % 2 != 0, U = 0, z = 0, Z = 0, F = 0, q = 0; q < b; q++) {
                for (var w = -q + U; w <= q - z; w += 2) {
                  var R = T + w, j;
                  w == -q || w != q && d[R - 1] < d[R + 1] ? j = d[R + 1] : j = d[R - 1] + 1;
                  for (var H = j - w; j < E && H < _ && t.charAt(j) == l.charAt(H); )
                    j++, H++;
                  if (d[R] = j, j > E)
                    z += 2;
                  else if (H > _)
                    U += 2;
                  else if (I) {
                    var D = T + x - w;
                    if (D >= 0 && D < m && p[D] != -1) {
                      var L = E - p[D];
                      if (j >= L)
                        return u(t, l, j, H);
                    }
                  }
                }
                for (var C = -q + Z; C <= q - F; C += 2) {
                  var D = T + C, L;
                  C == -q || C != q && p[D - 1] < p[D + 1] ? L = p[D + 1] : L = p[D - 1] + 1;
                  for (var K = L - C; L < E && K < _ && t.charAt(E - L - 1) == l.charAt(_ - K - 1); )
                    L++, K++;
                  if (p[D] = L, L > E)
                    F += 2;
                  else if (K > _)
                    Z += 2;
                  else if (!I) {
                    var R = T + x - C;
                    if (R >= 0 && R < m && d[R] != -1) {
                      var j = d[R], H = T + j - R;
                      if (L = E - L, j >= L)
                        return u(t, l, j, H);
                    }
                  }
                }
              }
              return [[y, t], [P, l]];
            }
            function u(t, l, E, _) {
              var b = t.substring(0, E), T = l.substring(0, _), m = t.substring(E), d = l.substring(_), p = S(b, T), A = S(m, d);
              return p.concat(A);
            }
            function i(t, l) {
              if (!t || !l || t.charAt(0) != l.charAt(0))
                return 0;
              for (var E = 0, _ = Math.min(t.length, l.length), b = _, T = 0; E < b; )
                t.substring(T, b) == l.substring(T, b) ? (E = b, T = E) : _ = b, b = Math.floor((_ - E) / 2 + E);
              return b;
            }
            function e(t, l) {
              if (!t || !l || t.charAt(t.length - 1) != l.charAt(l.length - 1))
                return 0;
              for (var E = 0, _ = Math.min(t.length, l.length), b = _, T = 0; E < b; )
                t.substring(t.length - b, t.length - T) == l.substring(l.length - b, l.length - T) ? (E = b, T = E) : _ = b, b = Math.floor((_ - E) / 2 + E);
              return b;
            }
            function n(t, l) {
              var E = t.length > l.length ? t : l, _ = t.length > l.length ? l : t;
              if (E.length < 4 || _.length * 2 < E.length)
                return null;
              function b(z, Z, F) {
                for (var q = z.substring(F, F + Math.floor(z.length / 4)), w = -1, R = "", j, H, D, L; (w = Z.indexOf(q, w + 1)) != -1; ) {
                  var C = i(
                    z.substring(F),
                    Z.substring(w)
                  ), K = e(
                    z.substring(0, F),
                    Z.substring(0, w)
                  );
                  R.length < K + C && (R = Z.substring(w - K, w) + Z.substring(w, w + C), j = z.substring(0, F - K), H = z.substring(F + C), D = Z.substring(0, w - K), L = Z.substring(w + C));
                }
                return R.length * 2 >= z.length ? [
                  j,
                  H,
                  D,
                  L,
                  R
                ] : null;
              }
              var T = b(
                E,
                _,
                Math.ceil(E.length / 4)
              ), m = b(
                E,
                _,
                Math.ceil(E.length / 2)
              ), d;
              if (!T && !m)
                return null;
              m ? T ? d = T[4].length > m[4].length ? T : m : d = m : d = T;
              var p, A, x, I;
              t.length > l.length ? (p = d[0], A = d[1], x = d[2], I = d[3]) : (x = d[0], I = d[1], p = d[2], A = d[3]);
              var U = d[4];
              return [p, A, x, I, U];
            }
            function h(t) {
              t.push([N, ""]);
              for (var l = 0, E = 0, _ = 0, b = "", T = "", m; l < t.length; )
                switch (t[l][0]) {
                  case P:
                    _++, T += t[l][1], l++;
                    break;
                  case y:
                    E++, b += t[l][1], l++;
                    break;
                  case N:
                    E + _ > 1 ? (E !== 0 && _ !== 0 && (m = i(T, b), m !== 0 && (l - E - _ > 0 && t[l - E - _ - 1][0] == N ? t[l - E - _ - 1][1] += T.substring(0, m) : (t.splice(0, 0, [
                      N,
                      T.substring(0, m)
                    ]), l++), T = T.substring(m), b = b.substring(m)), m = e(T, b), m !== 0 && (t[l][1] = T.substring(T.length - m) + t[l][1], T = T.substring(0, T.length - m), b = b.substring(0, b.length - m))), E === 0 ? t.splice(
                      l - _,
                      E + _,
                      [P, T]
                    ) : _ === 0 ? t.splice(
                      l - E,
                      E + _,
                      [y, b]
                    ) : t.splice(
                      l - E - _,
                      E + _,
                      [y, b],
                      [P, T]
                    ), l = l - E - _ + (E ? 1 : 0) + (_ ? 1 : 0) + 1) : l !== 0 && t[l - 1][0] == N ? (t[l - 1][1] += t[l][1], t.splice(l, 1)) : l++, _ = 0, E = 0, b = "", T = "";
                    break;
                }
              t[t.length - 1][1] === "" && t.pop();
              var d = !1;
              for (l = 1; l < t.length - 1; )
                t[l - 1][0] == N && t[l + 1][0] == N && (t[l][1].substring(t[l][1].length - t[l - 1][1].length) == t[l - 1][1] ? (t[l][1] = t[l - 1][1] + t[l][1].substring(0, t[l][1].length - t[l - 1][1].length), t[l + 1][1] = t[l - 1][1] + t[l + 1][1], t.splice(l - 1, 1), d = !0) : t[l][1].substring(0, t[l + 1][1].length) == t[l + 1][1] && (t[l - 1][1] += t[l + 1][1], t[l][1] = t[l][1].substring(t[l + 1][1].length) + t[l + 1][1], t.splice(l + 1, 1), d = !0)), l++;
              d && h(t);
            }
            var s = S;
            s.INSERT = P, s.DELETE = y, s.EQUAL = N, M.exports = s;
            function c(t, l) {
              if (l === 0)
                return [N, t];
              for (var E = 0, _ = 0; _ < t.length; _++) {
                var b = t[_];
                if (b[0] === y || b[0] === N) {
                  var T = E + b[1].length;
                  if (l === T)
                    return [_ + 1, t];
                  if (l < T) {
                    t = t.slice();
                    var m = l - E, d = [b[0], b[1].slice(0, m)], p = [b[0], b[1].slice(m)];
                    return t.splice(_, 1, d, p), [_ + 1, t];
                  } else
                    E = T;
                }
              }
              throw new Error("cursor_pos is out of bounds!");
            }
            function a(t, l) {
              var E = c(t, l), _ = E[1], b = E[0], T = _[b], m = _[b + 1];
              if (T == null)
                return t;
              if (T[0] !== N)
                return t;
              if (m != null && T[1] + m[1] === m[1] + T[1])
                return _.splice(b, 2, m, T), r(_, b, 2);
              if (m != null && m[1].indexOf(T[1]) === 0) {
                _.splice(b, 2, [m[0], T[1]], [0, T[1]]);
                var d = m[1].slice(T[1].length);
                return d.length > 0 && _.splice(b + 2, 0, [m[0], d]), r(_, b, 3);
              } else
                return t;
            }
            function o(t) {
              for (var l = !1, E = function(m) {
                return m.charCodeAt(0) >= 56320 && m.charCodeAt(0) <= 57343;
              }, _ = function(m) {
                return m.charCodeAt(m.length - 1) >= 55296 && m.charCodeAt(m.length - 1) <= 56319;
              }, b = 2; b < t.length; b += 1)
                t[b - 2][0] === N && _(t[b - 2][1]) && t[b - 1][0] === y && E(t[b - 1][1]) && t[b][0] === P && E(t[b][1]) && (l = !0, t[b - 1][1] = t[b - 2][1].slice(-1) + t[b - 1][1], t[b][1] = t[b - 2][1].slice(-1) + t[b][1], t[b - 2][1] = t[b - 2][1].slice(0, -1));
              if (!l)
                return t;
              for (var T = [], b = 0; b < t.length; b += 1)
                t[b][1].length > 0 && T.push(t[b]);
              return T;
            }
            function r(t, l, E) {
              for (var _ = l + E - 1; _ >= 0 && _ >= l - 1; _--)
                if (_ + 1 < t.length) {
                  var b = t[_], T = t[_ + 1];
                  b[0] === T[1] && t.splice(_, 2, [b[0], b[1] + T[1]]);
                }
              return t;
            }
          }),
          /* 52 */
          /***/
          (function(M, O) {
            O = M.exports = typeof Object.keys == "function" ? Object.keys : y, O.shim = y;
            function y(P) {
              var N = [];
              for (var S in P) N.push(S);
              return N;
            }
          }),
          /* 53 */
          /***/
          (function(M, O) {
            var y = (function() {
              return Object.prototype.toString.call(arguments);
            })() == "[object Arguments]";
            O = M.exports = y ? P : N, O.supported = P;
            function P(S) {
              return Object.prototype.toString.call(S) == "[object Arguments]";
            }
            O.unsupported = N;
            function N(S) {
              return S && typeof S == "object" && typeof S.length == "number" && Object.prototype.hasOwnProperty.call(S, "callee") && !Object.prototype.propertyIsEnumerable.call(S, "callee") || !1;
            }
          }),
          /* 54 */
          /***/
          (function(M, O) {
            var y = Object.prototype.hasOwnProperty, P = "~";
            function N() {
            }
            Object.create && (N.prototype = /* @__PURE__ */ Object.create(null), new N().__proto__ || (P = !1));
            function S(v, u, i) {
              this.fn = v, this.context = u, this.once = i || !1;
            }
            function g() {
              this._events = new N(), this._eventsCount = 0;
            }
            g.prototype.eventNames = function() {
              var u = [], i, e;
              if (this._eventsCount === 0) return u;
              for (e in i = this._events)
                y.call(i, e) && u.push(P ? e.slice(1) : e);
              return Object.getOwnPropertySymbols ? u.concat(Object.getOwnPropertySymbols(i)) : u;
            }, g.prototype.listeners = function(u, i) {
              var e = P ? P + u : u, n = this._events[e];
              if (i) return !!n;
              if (!n) return [];
              if (n.fn) return [n.fn];
              for (var h = 0, s = n.length, c = new Array(s); h < s; h++)
                c[h] = n[h].fn;
              return c;
            }, g.prototype.emit = function(u, i, e, n, h, s) {
              var c = P ? P + u : u;
              if (!this._events[c]) return !1;
              var a = this._events[c], o = arguments.length, r, t;
              if (a.fn) {
                switch (a.once && this.removeListener(u, a.fn, void 0, !0), o) {
                  case 1:
                    return a.fn.call(a.context), !0;
                  case 2:
                    return a.fn.call(a.context, i), !0;
                  case 3:
                    return a.fn.call(a.context, i, e), !0;
                  case 4:
                    return a.fn.call(a.context, i, e, n), !0;
                  case 5:
                    return a.fn.call(a.context, i, e, n, h), !0;
                  case 6:
                    return a.fn.call(a.context, i, e, n, h, s), !0;
                }
                for (t = 1, r = new Array(o - 1); t < o; t++)
                  r[t - 1] = arguments[t];
                a.fn.apply(a.context, r);
              } else {
                var l = a.length, E;
                for (t = 0; t < l; t++)
                  switch (a[t].once && this.removeListener(u, a[t].fn, void 0, !0), o) {
                    case 1:
                      a[t].fn.call(a[t].context);
                      break;
                    case 2:
                      a[t].fn.call(a[t].context, i);
                      break;
                    case 3:
                      a[t].fn.call(a[t].context, i, e);
                      break;
                    case 4:
                      a[t].fn.call(a[t].context, i, e, n);
                      break;
                    default:
                      if (!r) for (E = 1, r = new Array(o - 1); E < o; E++)
                        r[E - 1] = arguments[E];
                      a[t].fn.apply(a[t].context, r);
                  }
              }
              return !0;
            }, g.prototype.on = function(u, i, e) {
              var n = new S(i, e || this), h = P ? P + u : u;
              return this._events[h] ? this._events[h].fn ? this._events[h] = [this._events[h], n] : this._events[h].push(n) : (this._events[h] = n, this._eventsCount++), this;
            }, g.prototype.once = function(u, i, e) {
              var n = new S(i, e || this, !0), h = P ? P + u : u;
              return this._events[h] ? this._events[h].fn ? this._events[h] = [this._events[h], n] : this._events[h].push(n) : (this._events[h] = n, this._eventsCount++), this;
            }, g.prototype.removeListener = function(u, i, e, n) {
              var h = P ? P + u : u;
              if (!this._events[h]) return this;
              if (!i)
                return --this._eventsCount === 0 ? this._events = new N() : delete this._events[h], this;
              var s = this._events[h];
              if (s.fn)
                s.fn === i && (!n || s.once) && (!e || s.context === e) && (--this._eventsCount === 0 ? this._events = new N() : delete this._events[h]);
              else {
                for (var c = 0, a = [], o = s.length; c < o; c++)
                  (s[c].fn !== i || n && !s[c].once || e && s[c].context !== e) && a.push(s[c]);
                a.length ? this._events[h] = a.length === 1 ? a[0] : a : --this._eventsCount === 0 ? this._events = new N() : delete this._events[h];
              }
              return this;
            }, g.prototype.removeAllListeners = function(u) {
              var i;
              return u ? (i = P ? P + u : u, this._events[i] && (--this._eventsCount === 0 ? this._events = new N() : delete this._events[i])) : (this._events = new N(), this._eventsCount = 0), this;
            }, g.prototype.off = g.prototype.removeListener, g.prototype.addListener = g.prototype.on, g.prototype.setMaxListeners = function() {
              return this;
            }, g.prefixed = P, g.EventEmitter = g, typeof M < "u" && (M.exports = g);
          }),
          /* 55 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.matchText = O.matchSpacing = O.matchNewline = O.matchBlot = O.matchAttributor = O.default = void 0;
            var P = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function($) {
              return typeof $;
            } : function($) {
              return $ && typeof Symbol == "function" && $.constructor === Symbol && $ !== Symbol.prototype ? "symbol" : typeof $;
            }, N = /* @__PURE__ */ (function() {
              function $(W, J) {
                var ee = [], Q = !0, ue = !1, oe = void 0;
                try {
                  for (var le = W[Symbol.iterator](), we; !(Q = (we = le.next()).done) && (ee.push(we.value), !(J && ee.length === J)); Q = !0)
                    ;
                } catch (Oe) {
                  ue = !0, oe = Oe;
                } finally {
                  try {
                    !Q && le.return && le.return();
                  } finally {
                    if (ue) throw oe;
                  }
                }
                return ee;
              }
              return function(W, J) {
                if (Array.isArray(W))
                  return W;
                if (Symbol.iterator in Object(W))
                  return $(W, J);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), S = /* @__PURE__ */ (function() {
              function $(W, J) {
                for (var ee = 0; ee < J.length; ee++) {
                  var Q = J[ee];
                  Q.enumerable = Q.enumerable || !1, Q.configurable = !0, "value" in Q && (Q.writable = !0), Object.defineProperty(W, Q.key, Q);
                }
              }
              return function(W, J, ee) {
                return J && $(W.prototype, J), ee && $(W, ee), W;
              };
            })(), g = y(3), v = p(g), u = y(2), i = p(u), e = y(0), n = p(e), h = y(5), s = p(h), c = y(10), a = p(c), o = y(9), r = p(o), t = y(36), l = y(37), E = y(13), _ = p(E), b = y(26), T = y(38), m = y(39), d = y(40);
            function p($) {
              return $ && $.__esModule ? $ : { default: $ };
            }
            function A($, W, J) {
              return W in $ ? Object.defineProperty($, W, { value: J, enumerable: !0, configurable: !0, writable: !0 }) : $[W] = J, $;
            }
            function x($, W) {
              if (!($ instanceof W))
                throw new TypeError("Cannot call a class as a function");
            }
            function I($, W) {
              if (!$)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return W && (typeof W == "object" || typeof W == "function") ? W : $;
            }
            function U($, W) {
              if (typeof W != "function" && W !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof W);
              $.prototype = Object.create(W && W.prototype, { constructor: { value: $, enumerable: !1, writable: !0, configurable: !0 } }), W && (Object.setPrototypeOf ? Object.setPrototypeOf($, W) : $.__proto__ = W);
            }
            var z = (0, a.default)("quill:clipboard"), Z = "__ql-matcher", F = [[Node.TEXT_NODE, ge], [Node.TEXT_NODE, fe], ["br", te], [Node.ELEMENT_NODE, fe], [Node.ELEMENT_NODE, Y], [Node.ELEMENT_NODE, ce], [Node.ELEMENT_NODE, G], [Node.ELEMENT_NODE, me], ["li", ae], ["b", K.bind(K, "bold")], ["i", K.bind(K, "italic")], ["style", ie]], q = [t.AlignAttribute, T.DirectionAttribute].reduce(function($, W) {
              return $[W.keyName] = W, $;
            }, {}), w = [t.AlignStyle, l.BackgroundStyle, b.ColorStyle, T.DirectionStyle, m.FontStyle, d.SizeStyle].reduce(function($, W) {
              return $[W.keyName] = W, $;
            }, {}), R = (function($) {
              U(W, $);
              function W(J, ee) {
                x(this, W);
                var Q = I(this, (W.__proto__ || Object.getPrototypeOf(W)).call(this, J, ee));
                return Q.quill.root.addEventListener("paste", Q.onPaste.bind(Q)), Q.container = Q.quill.addContainer("ql-clipboard"), Q.container.setAttribute("contenteditable", !0), Q.container.setAttribute("tabindex", -1), Q.matchers = [], F.concat(Q.options.matchers).forEach(function(ue) {
                  var oe = N(ue, 2), le = oe[0], we = oe[1];
                  !ee.matchVisual && we === ce || Q.addMatcher(le, we);
                }), Q;
              }
              return S(W, [{
                key: "addMatcher",
                value: function(ee, Q) {
                  this.matchers.push([ee, Q]);
                }
              }, {
                key: "convert",
                value: function(ee) {
                  if (typeof ee == "string")
                    return this.container.innerHTML = ee.replace(/\>\r?\n +\</g, "><"), this.convert();
                  var Q = this.quill.getFormat(this.quill.selection.savedRange.index);
                  if (Q[_.default.blotName]) {
                    var ue = this.container.innerText;
                    return this.container.innerHTML = "", new i.default().insert(ue, A({}, _.default.blotName, Q[_.default.blotName]));
                  }
                  var oe = this.prepareMatching(), le = N(oe, 2), we = le[0], Oe = le[1], pe = C(this.container, we, Oe);
                  return D(pe, `
`) && pe.ops[pe.ops.length - 1].attributes == null && (pe = pe.compose(new i.default().retain(pe.length() - 1).delete(1))), z.log("convert", this.container.innerHTML, pe), this.container.innerHTML = "", pe;
                }
              }, {
                key: "dangerouslyPasteHTML",
                value: function(ee, Q) {
                  var ue = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : s.default.sources.API;
                  if (typeof ee == "string")
                    this.quill.setContents(this.convert(ee), Q), this.quill.setSelection(0, s.default.sources.SILENT);
                  else {
                    var oe = this.convert(Q);
                    this.quill.updateContents(new i.default().retain(ee).concat(oe), ue), this.quill.setSelection(ee + oe.length(), s.default.sources.SILENT);
                  }
                }
              }, {
                key: "onPaste",
                value: function(ee) {
                  var Q = this;
                  if (!(ee.defaultPrevented || !this.quill.isEnabled())) {
                    var ue = this.quill.getSelection(), oe = new i.default().retain(ue.index), le = this.quill.scrollingContainer.scrollTop;
                    this.container.focus(), this.quill.selection.update(s.default.sources.SILENT), setTimeout(function() {
                      oe = oe.concat(Q.convert()).delete(ue.length), Q.quill.updateContents(oe, s.default.sources.USER), Q.quill.setSelection(oe.length() - ue.length, s.default.sources.SILENT), Q.quill.scrollingContainer.scrollTop = le, Q.quill.focus();
                    }, 1);
                  }
                }
              }, {
                key: "prepareMatching",
                value: function() {
                  var ee = this, Q = [], ue = [];
                  return this.matchers.forEach(function(oe) {
                    var le = N(oe, 2), we = le[0], Oe = le[1];
                    switch (we) {
                      case Node.TEXT_NODE:
                        ue.push(Oe);
                        break;
                      case Node.ELEMENT_NODE:
                        Q.push(Oe);
                        break;
                      default:
                        [].forEach.call(ee.container.querySelectorAll(we), function(pe) {
                          pe[Z] = pe[Z] || [], pe[Z].push(Oe);
                        });
                        break;
                    }
                  }), [Q, ue];
                }
              }]), W;
            })(r.default);
            R.DEFAULTS = {
              matchers: [],
              matchVisual: !0
            };
            function j($, W, J) {
              return (typeof W > "u" ? "undefined" : P(W)) === "object" ? Object.keys(W).reduce(function(ee, Q) {
                return j(ee, Q, W[Q]);
              }, $) : $.reduce(function(ee, Q) {
                return Q.attributes && Q.attributes[W] ? ee.push(Q) : ee.insert(Q.insert, (0, v.default)({}, A({}, W, J), Q.attributes));
              }, new i.default());
            }
            function H($) {
              if ($.nodeType !== Node.ELEMENT_NODE) return {};
              var W = "__ql-computed-style";
              return $[W] || ($[W] = window.getComputedStyle($));
            }
            function D($, W) {
              for (var J = "", ee = $.ops.length - 1; ee >= 0 && J.length < W.length; --ee) {
                var Q = $.ops[ee];
                if (typeof Q.insert != "string") break;
                J = Q.insert + J;
              }
              return J.slice(-1 * W.length) === W;
            }
            function L($) {
              if ($.childNodes.length === 0) return !1;
              var W = H($);
              return ["block", "list-item"].indexOf(W.display) > -1;
            }
            function C($, W, J) {
              return $.nodeType === $.TEXT_NODE ? J.reduce(function(ee, Q) {
                return Q($, ee);
              }, new i.default()) : $.nodeType === $.ELEMENT_NODE ? [].reduce.call($.childNodes || [], function(ee, Q) {
                var ue = C(Q, W, J);
                return Q.nodeType === $.ELEMENT_NODE && (ue = W.reduce(function(oe, le) {
                  return le(Q, oe);
                }, ue), ue = (Q[Z] || []).reduce(function(oe, le) {
                  return le(Q, oe);
                }, ue)), ee.concat(ue);
              }, new i.default()) : new i.default();
            }
            function K($, W, J) {
              return j(J, $, !0);
            }
            function G($, W) {
              var J = n.default.Attributor.Attribute.keys($), ee = n.default.Attributor.Class.keys($), Q = n.default.Attributor.Style.keys($), ue = {};
              return J.concat(ee).concat(Q).forEach(function(oe) {
                var le = n.default.query(oe, n.default.Scope.ATTRIBUTE);
                le != null && (ue[le.attrName] = le.value($), ue[le.attrName]) || (le = q[oe], le != null && (le.attrName === oe || le.keyName === oe) && (ue[le.attrName] = le.value($) || void 0), le = w[oe], le != null && (le.attrName === oe || le.keyName === oe) && (le = w[oe], ue[le.attrName] = le.value($) || void 0));
              }), Object.keys(ue).length > 0 && (W = j(W, ue)), W;
            }
            function Y($, W) {
              var J = n.default.query($);
              if (J == null) return W;
              if (J.prototype instanceof n.default.Embed) {
                var ee = {}, Q = J.value($);
                Q != null && (ee[J.blotName] = Q, W = new i.default().insert(ee, J.formats($)));
              } else typeof J.formats == "function" && (W = j(W, J.blotName, J.formats($)));
              return W;
            }
            function te($, W) {
              return D(W, `
`) || W.insert(`
`), W;
            }
            function ie() {
              return new i.default();
            }
            function ae($, W) {
              var J = n.default.query($);
              if (J == null || J.blotName !== "list-item" || !D(W, `
`))
                return W;
              for (var ee = -1, Q = $.parentNode; !Q.classList.contains("ql-clipboard"); )
                (n.default.query(Q) || {}).blotName === "list" && (ee += 1), Q = Q.parentNode;
              return ee <= 0 ? W : W.compose(new i.default().retain(W.length() - 1).retain(1, { indent: ee }));
            }
            function fe($, W) {
              return D(W, `
`) || (L($) || W.length() > 0 && $.nextSibling && L($.nextSibling)) && W.insert(`
`), W;
            }
            function ce($, W) {
              if (L($) && $.nextElementSibling != null && !D(W, `

`)) {
                var J = $.offsetHeight + parseFloat(H($).marginTop) + parseFloat(H($).marginBottom);
                $.nextElementSibling.offsetTop > $.offsetTop + J * 1.5 && W.insert(`
`);
              }
              return W;
            }
            function me($, W) {
              var J = {}, ee = $.style || {};
              return ee.fontStyle && H($).fontStyle === "italic" && (J.italic = !0), ee.fontWeight && (H($).fontWeight.startsWith("bold") || parseInt(H($).fontWeight) >= 700) && (J.bold = !0), Object.keys(J).length > 0 && (W = j(W, J)), parseFloat(ee.textIndent || 0) > 0 && (W = new i.default().insert("	").concat(W)), W;
            }
            function ge($, W) {
              var J = $.data;
              if ($.parentNode.tagName === "O:P")
                return W.insert(J.trim());
              if (J.trim().length === 0 && $.parentNode.classList.contains("ql-clipboard"))
                return W;
              if (!H($.parentNode).whiteSpace.startsWith("pre")) {
                var ee = function(ue, oe) {
                  return oe = oe.replace(/[^\u00a0]/g, ""), oe.length < 1 && ue ? " " : oe;
                };
                J = J.replace(/\r\n/g, " ").replace(/\n/g, " "), J = J.replace(/\s\s+/g, ee.bind(ee, !0)), ($.previousSibling == null && L($.parentNode) || $.previousSibling != null && L($.previousSibling)) && (J = J.replace(/^\s+/, ee.bind(ee, !1))), ($.nextSibling == null && L($.parentNode) || $.nextSibling != null && L($.nextSibling)) && (J = J.replace(/\s+$/, ee.bind(ee, !1)));
              }
              return W.insert(J);
            }
            O.default = R, O.matchAttributor = G, O.matchBlot = Y, O.matchNewline = fe, O.matchSpacing = ce, O.matchText = ge;
          }),
          /* 56 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function h(s, c) {
                for (var a = 0; a < c.length; a++) {
                  var o = c[a];
                  o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(s, o.key, o);
                }
              }
              return function(s, c, a) {
                return c && h(s.prototype, c), a && h(s, a), s;
              };
            })(), N = function h(s, c, a) {
              s === null && (s = Function.prototype);
              var o = Object.getOwnPropertyDescriptor(s, c);
              if (o === void 0) {
                var r = Object.getPrototypeOf(s);
                return r === null ? void 0 : h(r, c, a);
              } else {
                if ("value" in o)
                  return o.value;
                var t = o.get;
                return t === void 0 ? void 0 : t.call(a);
              }
            }, S = y(6), g = v(S);
            function v(h) {
              return h && h.__esModule ? h : { default: h };
            }
            function u(h, s) {
              if (!(h instanceof s))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(h, s) {
              if (!h)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return s && (typeof s == "object" || typeof s == "function") ? s : h;
            }
            function e(h, s) {
              if (typeof s != "function" && s !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof s);
              h.prototype = Object.create(s && s.prototype, { constructor: { value: h, enumerable: !1, writable: !0, configurable: !0 } }), s && (Object.setPrototypeOf ? Object.setPrototypeOf(h, s) : h.__proto__ = s);
            }
            var n = (function(h) {
              e(s, h);
              function s() {
                return u(this, s), i(this, (s.__proto__ || Object.getPrototypeOf(s)).apply(this, arguments));
              }
              return P(s, [{
                key: "optimize",
                value: function(a) {
                  N(s.prototype.__proto__ || Object.getPrototypeOf(s.prototype), "optimize", this).call(this, a), this.domNode.tagName !== this.statics.tagName[0] && this.replaceWith(this.statics.blotName);
                }
              }], [{
                key: "create",
                value: function() {
                  return N(s.__proto__ || Object.getPrototypeOf(s), "create", this).call(this);
                }
              }, {
                key: "formats",
                value: function() {
                  return !0;
                }
              }]), s;
            })(g.default);
            n.blotName = "bold", n.tagName = ["STRONG", "B"], O.default = n;
          }),
          /* 57 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.addControls = O.default = void 0;
            var P = /* @__PURE__ */ (function() {
              function d(p, A) {
                var x = [], I = !0, U = !1, z = void 0;
                try {
                  for (var Z = p[Symbol.iterator](), F; !(I = (F = Z.next()).done) && (x.push(F.value), !(A && x.length === A)); I = !0)
                    ;
                } catch (q) {
                  U = !0, z = q;
                } finally {
                  try {
                    !I && Z.return && Z.return();
                  } finally {
                    if (U) throw z;
                  }
                }
                return x;
              }
              return function(p, A) {
                if (Array.isArray(p))
                  return p;
                if (Symbol.iterator in Object(p))
                  return d(p, A);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), N = /* @__PURE__ */ (function() {
              function d(p, A) {
                for (var x = 0; x < A.length; x++) {
                  var I = A[x];
                  I.enumerable = I.enumerable || !1, I.configurable = !0, "value" in I && (I.writable = !0), Object.defineProperty(p, I.key, I);
                }
              }
              return function(p, A, x) {
                return A && d(p.prototype, A), x && d(p, x), p;
              };
            })(), S = y(2), g = a(S), v = y(0), u = a(v), i = y(5), e = a(i), n = y(10), h = a(n), s = y(9), c = a(s);
            function a(d) {
              return d && d.__esModule ? d : { default: d };
            }
            function o(d, p, A) {
              return p in d ? Object.defineProperty(d, p, { value: A, enumerable: !0, configurable: !0, writable: !0 }) : d[p] = A, d;
            }
            function r(d, p) {
              if (!(d instanceof p))
                throw new TypeError("Cannot call a class as a function");
            }
            function t(d, p) {
              if (!d)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return p && (typeof p == "object" || typeof p == "function") ? p : d;
            }
            function l(d, p) {
              if (typeof p != "function" && p !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof p);
              d.prototype = Object.create(p && p.prototype, { constructor: { value: d, enumerable: !1, writable: !0, configurable: !0 } }), p && (Object.setPrototypeOf ? Object.setPrototypeOf(d, p) : d.__proto__ = p);
            }
            var E = (0, h.default)("quill:toolbar"), _ = (function(d) {
              l(p, d);
              function p(A, x) {
                r(this, p);
                var I = t(this, (p.__proto__ || Object.getPrototypeOf(p)).call(this, A, x));
                if (Array.isArray(I.options.container)) {
                  var U = document.createElement("div");
                  T(U, I.options.container), A.container.parentNode.insertBefore(U, A.container), I.container = U;
                } else typeof I.options.container == "string" ? I.container = document.querySelector(I.options.container) : I.container = I.options.container;
                if (!(I.container instanceof HTMLElement)) {
                  var z;
                  return z = E.error("Container required for toolbar", I.options), t(I, z);
                }
                return I.container.classList.add("ql-toolbar"), I.controls = [], I.handlers = {}, Object.keys(I.options.handlers).forEach(function(Z) {
                  I.addHandler(Z, I.options.handlers[Z]);
                }), [].forEach.call(I.container.querySelectorAll("button, select"), function(Z) {
                  I.attach(Z);
                }), I.quill.on(e.default.events.EDITOR_CHANGE, function(Z, F) {
                  Z === e.default.events.SELECTION_CHANGE && I.update(F);
                }), I.quill.on(e.default.events.SCROLL_OPTIMIZE, function() {
                  var Z = I.quill.selection.getRange(), F = P(Z, 1), q = F[0];
                  I.update(q);
                }), I;
              }
              return N(p, [{
                key: "addHandler",
                value: function(x, I) {
                  this.handlers[x] = I;
                }
              }, {
                key: "attach",
                value: function(x) {
                  var I = this, U = [].find.call(x.classList, function(Z) {
                    return Z.indexOf("ql-") === 0;
                  });
                  if (U) {
                    if (U = U.slice(3), x.tagName === "BUTTON" && x.setAttribute("type", "button"), this.handlers[U] == null) {
                      if (this.quill.scroll.whitelist != null && this.quill.scroll.whitelist[U] == null) {
                        E.warn("ignoring attaching to disabled format", U, x);
                        return;
                      }
                      if (u.default.query(U) == null) {
                        E.warn("ignoring attaching to nonexistent format", U, x);
                        return;
                      }
                    }
                    var z = x.tagName === "SELECT" ? "change" : "click";
                    x.addEventListener(z, function(Z) {
                      var F = void 0;
                      if (x.tagName === "SELECT") {
                        if (x.selectedIndex < 0) return;
                        var q = x.options[x.selectedIndex];
                        q.hasAttribute("selected") ? F = !1 : F = q.value || !1;
                      } else
                        x.classList.contains("ql-active") ? F = !1 : F = x.value || !x.hasAttribute("value"), Z.preventDefault();
                      I.quill.focus();
                      var w = I.quill.selection.getRange(), R = P(w, 1), j = R[0];
                      if (I.handlers[U] != null)
                        I.handlers[U].call(I, F);
                      else if (u.default.query(U).prototype instanceof u.default.Embed) {
                        if (F = prompt("Enter " + U), !F) return;
                        I.quill.updateContents(new g.default().retain(j.index).delete(j.length).insert(o({}, U, F)), e.default.sources.USER);
                      } else
                        I.quill.format(U, F, e.default.sources.USER);
                      I.update(j);
                    }), this.controls.push([U, x]);
                  }
                }
              }, {
                key: "update",
                value: function(x) {
                  var I = x == null ? {} : this.quill.getFormat(x);
                  this.controls.forEach(function(U) {
                    var z = P(U, 2), Z = z[0], F = z[1];
                    if (F.tagName === "SELECT") {
                      var q = void 0;
                      if (x == null)
                        q = null;
                      else if (I[Z] == null)
                        q = F.querySelector("option[selected]");
                      else if (!Array.isArray(I[Z])) {
                        var w = I[Z];
                        typeof w == "string" && (w = w.replace(/\"/g, '\\"')), q = F.querySelector('option[value="' + w + '"]');
                      }
                      q == null ? (F.value = "", F.selectedIndex = -1) : q.selected = !0;
                    } else if (x == null)
                      F.classList.remove("ql-active");
                    else if (F.hasAttribute("value")) {
                      var R = I[Z] === F.getAttribute("value") || I[Z] != null && I[Z].toString() === F.getAttribute("value") || I[Z] == null && !F.getAttribute("value");
                      F.classList.toggle("ql-active", R);
                    } else
                      F.classList.toggle("ql-active", I[Z] != null);
                  });
                }
              }]), p;
            })(c.default);
            _.DEFAULTS = {};
            function b(d, p, A) {
              var x = document.createElement("button");
              x.setAttribute("type", "button"), x.classList.add("ql-" + p), A != null && (x.value = A), d.appendChild(x);
            }
            function T(d, p) {
              Array.isArray(p[0]) || (p = [p]), p.forEach(function(A) {
                var x = document.createElement("span");
                x.classList.add("ql-formats"), A.forEach(function(I) {
                  if (typeof I == "string")
                    b(x, I);
                  else {
                    var U = Object.keys(I)[0], z = I[U];
                    Array.isArray(z) ? m(x, U, z) : b(x, U, z);
                  }
                }), d.appendChild(x);
              });
            }
            function m(d, p, A) {
              var x = document.createElement("select");
              x.classList.add("ql-" + p), A.forEach(function(I) {
                var U = document.createElement("option");
                I !== !1 ? U.setAttribute("value", I) : U.setAttribute("selected", "selected"), x.appendChild(U);
              }), d.appendChild(x);
            }
            _.DEFAULTS = {
              container: null,
              handlers: {
                clean: function() {
                  var p = this, A = this.quill.getSelection();
                  if (A != null)
                    if (A.length == 0) {
                      var x = this.quill.getFormat();
                      Object.keys(x).forEach(function(I) {
                        u.default.query(I, u.default.Scope.INLINE) != null && p.quill.format(I, !1);
                      });
                    } else
                      this.quill.removeFormat(A, e.default.sources.USER);
                },
                direction: function(p) {
                  var A = this.quill.getFormat().align;
                  p === "rtl" && A == null ? this.quill.format("align", "right", e.default.sources.USER) : !p && A === "right" && this.quill.format("align", !1, e.default.sources.USER), this.quill.format("direction", p, e.default.sources.USER);
                },
                indent: function(p) {
                  var A = this.quill.getSelection(), x = this.quill.getFormat(A), I = parseInt(x.indent || 0);
                  if (p === "+1" || p === "-1") {
                    var U = p === "+1" ? 1 : -1;
                    x.direction === "rtl" && (U *= -1), this.quill.format("indent", I + U, e.default.sources.USER);
                  }
                },
                link: function(p) {
                  p === !0 && (p = prompt("Enter link URL:")), this.quill.format("link", p, e.default.sources.USER);
                },
                list: function(p) {
                  var A = this.quill.getSelection(), x = this.quill.getFormat(A);
                  p === "check" ? x.list === "checked" || x.list === "unchecked" ? this.quill.format("list", !1, e.default.sources.USER) : this.quill.format("list", "unchecked", e.default.sources.USER) : this.quill.format("list", p, e.default.sources.USER);
                }
              }
            }, O.default = _, O.addControls = T;
          }),
          /* 58 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <polyline class="ql-even ql-stroke" points="5 7 3 9 5 11"></polyline> <polyline class="ql-even ql-stroke" points="13 7 15 9 13 11"></polyline> <line class=ql-stroke x1=10 x2=8 y1=5 y2=13></line> </svg>';
          }),
          /* 59 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function h(s, c) {
                for (var a = 0; a < c.length; a++) {
                  var o = c[a];
                  o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(s, o.key, o);
                }
              }
              return function(s, c, a) {
                return c && h(s.prototype, c), a && h(s, a), s;
              };
            })(), N = function h(s, c, a) {
              s === null && (s = Function.prototype);
              var o = Object.getOwnPropertyDescriptor(s, c);
              if (o === void 0) {
                var r = Object.getPrototypeOf(s);
                return r === null ? void 0 : h(r, c, a);
              } else {
                if ("value" in o)
                  return o.value;
                var t = o.get;
                return t === void 0 ? void 0 : t.call(a);
              }
            }, S = y(28), g = v(S);
            function v(h) {
              return h && h.__esModule ? h : { default: h };
            }
            function u(h, s) {
              if (!(h instanceof s))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(h, s) {
              if (!h)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return s && (typeof s == "object" || typeof s == "function") ? s : h;
            }
            function e(h, s) {
              if (typeof s != "function" && s !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof s);
              h.prototype = Object.create(s && s.prototype, { constructor: { value: h, enumerable: !1, writable: !0, configurable: !0 } }), s && (Object.setPrototypeOf ? Object.setPrototypeOf(h, s) : h.__proto__ = s);
            }
            var n = (function(h) {
              e(s, h);
              function s(c, a) {
                u(this, s);
                var o = i(this, (s.__proto__ || Object.getPrototypeOf(s)).call(this, c));
                return o.label.innerHTML = a, o.container.classList.add("ql-color-picker"), [].slice.call(o.container.querySelectorAll(".ql-picker-item"), 0, 7).forEach(function(r) {
                  r.classList.add("ql-primary");
                }), o;
              }
              return P(s, [{
                key: "buildItem",
                value: function(a) {
                  var o = N(s.prototype.__proto__ || Object.getPrototypeOf(s.prototype), "buildItem", this).call(this, a);
                  return o.style.backgroundColor = a.getAttribute("value") || "", o;
                }
              }, {
                key: "selectItem",
                value: function(a, o) {
                  N(s.prototype.__proto__ || Object.getPrototypeOf(s.prototype), "selectItem", this).call(this, a, o);
                  var r = this.label.querySelector(".ql-color-label"), t = a && a.getAttribute("data-value") || "";
                  r && (r.tagName === "line" ? r.style.stroke = t : r.style.fill = t);
                }
              }]), s;
            })(g.default);
            O.default = n;
          }),
          /* 60 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function h(s, c) {
                for (var a = 0; a < c.length; a++) {
                  var o = c[a];
                  o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(s, o.key, o);
                }
              }
              return function(s, c, a) {
                return c && h(s.prototype, c), a && h(s, a), s;
              };
            })(), N = function h(s, c, a) {
              s === null && (s = Function.prototype);
              var o = Object.getOwnPropertyDescriptor(s, c);
              if (o === void 0) {
                var r = Object.getPrototypeOf(s);
                return r === null ? void 0 : h(r, c, a);
              } else {
                if ("value" in o)
                  return o.value;
                var t = o.get;
                return t === void 0 ? void 0 : t.call(a);
              }
            }, S = y(28), g = v(S);
            function v(h) {
              return h && h.__esModule ? h : { default: h };
            }
            function u(h, s) {
              if (!(h instanceof s))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(h, s) {
              if (!h)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return s && (typeof s == "object" || typeof s == "function") ? s : h;
            }
            function e(h, s) {
              if (typeof s != "function" && s !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof s);
              h.prototype = Object.create(s && s.prototype, { constructor: { value: h, enumerable: !1, writable: !0, configurable: !0 } }), s && (Object.setPrototypeOf ? Object.setPrototypeOf(h, s) : h.__proto__ = s);
            }
            var n = (function(h) {
              e(s, h);
              function s(c, a) {
                u(this, s);
                var o = i(this, (s.__proto__ || Object.getPrototypeOf(s)).call(this, c));
                return o.container.classList.add("ql-icon-picker"), [].forEach.call(o.container.querySelectorAll(".ql-picker-item"), function(r) {
                  r.innerHTML = a[r.getAttribute("data-value") || ""];
                }), o.defaultItem = o.container.querySelector(".ql-selected"), o.selectItem(o.defaultItem), o;
              }
              return P(s, [{
                key: "selectItem",
                value: function(a, o) {
                  N(s.prototype.__proto__ || Object.getPrototypeOf(s.prototype), "selectItem", this).call(this, a, o), a = a || this.defaultItem, this.label.innerHTML = a.innerHTML;
                }
              }]), s;
            })(g.default);
            O.default = n;
          }),
          /* 61 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function g(v, u) {
                for (var i = 0; i < u.length; i++) {
                  var e = u[i];
                  e.enumerable = e.enumerable || !1, e.configurable = !0, "value" in e && (e.writable = !0), Object.defineProperty(v, e.key, e);
                }
              }
              return function(v, u, i) {
                return u && g(v.prototype, u), i && g(v, i), v;
              };
            })();
            function N(g, v) {
              if (!(g instanceof v))
                throw new TypeError("Cannot call a class as a function");
            }
            var S = (function() {
              function g(v, u) {
                var i = this;
                N(this, g), this.quill = v, this.boundsContainer = u || document.body, this.root = v.addContainer("ql-tooltip"), this.root.innerHTML = this.constructor.TEMPLATE, this.quill.root === this.quill.scrollingContainer && this.quill.root.addEventListener("scroll", function() {
                  i.root.style.marginTop = -1 * i.quill.root.scrollTop + "px";
                }), this.hide();
              }
              return P(g, [{
                key: "hide",
                value: function() {
                  this.root.classList.add("ql-hidden");
                }
              }, {
                key: "position",
                value: function(u) {
                  var i = u.left + u.width / 2 - this.root.offsetWidth / 2, e = u.bottom + this.quill.root.scrollTop;
                  this.root.style.left = i + "px", this.root.style.top = e + "px", this.root.classList.remove("ql-flip");
                  var n = this.boundsContainer.getBoundingClientRect(), h = this.root.getBoundingClientRect(), s = 0;
                  if (h.right > n.right && (s = n.right - h.right, this.root.style.left = i + s + "px"), h.left < n.left && (s = n.left - h.left, this.root.style.left = i + s + "px"), h.bottom > n.bottom) {
                    var c = h.bottom - h.top, a = u.bottom - u.top + c;
                    this.root.style.top = e - a + "px", this.root.classList.add("ql-flip");
                  }
                  return s;
                }
              }, {
                key: "show",
                value: function() {
                  this.root.classList.remove("ql-editing"), this.root.classList.remove("ql-hidden");
                }
              }]), g;
            })();
            O.default = S;
          }),
          /* 62 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function m(d, p) {
                var A = [], x = !0, I = !1, U = void 0;
                try {
                  for (var z = d[Symbol.iterator](), Z; !(x = (Z = z.next()).done) && (A.push(Z.value), !(p && A.length === p)); x = !0)
                    ;
                } catch (F) {
                  I = !0, U = F;
                } finally {
                  try {
                    !x && z.return && z.return();
                  } finally {
                    if (I) throw U;
                  }
                }
                return A;
              }
              return function(d, p) {
                if (Array.isArray(d))
                  return d;
                if (Symbol.iterator in Object(d))
                  return m(d, p);
                throw new TypeError("Invalid attempt to destructure non-iterable instance");
              };
            })(), N = function m(d, p, A) {
              d === null && (d = Function.prototype);
              var x = Object.getOwnPropertyDescriptor(d, p);
              if (x === void 0) {
                var I = Object.getPrototypeOf(d);
                return I === null ? void 0 : m(I, p, A);
              } else {
                if ("value" in x)
                  return x.value;
                var U = x.get;
                return U === void 0 ? void 0 : U.call(A);
              }
            }, S = /* @__PURE__ */ (function() {
              function m(d, p) {
                for (var A = 0; A < p.length; A++) {
                  var x = p[A];
                  x.enumerable = x.enumerable || !1, x.configurable = !0, "value" in x && (x.writable = !0), Object.defineProperty(d, x.key, x);
                }
              }
              return function(d, p, A) {
                return p && m(d.prototype, p), A && m(d, A), d;
              };
            })(), g = y(3), v = r(g), u = y(8), i = r(u), e = y(43), n = r(e), h = y(27), s = r(h), c = y(15), a = y(41), o = r(a);
            function r(m) {
              return m && m.__esModule ? m : { default: m };
            }
            function t(m, d) {
              if (!(m instanceof d))
                throw new TypeError("Cannot call a class as a function");
            }
            function l(m, d) {
              if (!m)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return d && (typeof d == "object" || typeof d == "function") ? d : m;
            }
            function E(m, d) {
              if (typeof d != "function" && d !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof d);
              m.prototype = Object.create(d && d.prototype, { constructor: { value: m, enumerable: !1, writable: !0, configurable: !0 } }), d && (Object.setPrototypeOf ? Object.setPrototypeOf(m, d) : m.__proto__ = d);
            }
            var _ = [[{ header: ["1", "2", "3", !1] }], ["bold", "italic", "underline", "link"], [{ list: "ordered" }, { list: "bullet" }], ["clean"]], b = (function(m) {
              E(d, m);
              function d(p, A) {
                t(this, d), A.modules.toolbar != null && A.modules.toolbar.container == null && (A.modules.toolbar.container = _);
                var x = l(this, (d.__proto__ || Object.getPrototypeOf(d)).call(this, p, A));
                return x.quill.container.classList.add("ql-snow"), x;
              }
              return S(d, [{
                key: "extendToolbar",
                value: function(A) {
                  A.container.classList.add("ql-snow"), this.buildButtons([].slice.call(A.container.querySelectorAll("button")), o.default), this.buildPickers([].slice.call(A.container.querySelectorAll("select")), o.default), this.tooltip = new T(this.quill, this.options.bounds), A.container.querySelector(".ql-link") && this.quill.keyboard.addBinding({ key: "K", shortKey: !0 }, function(x, I) {
                    A.handlers.link.call(A, !I.format.link);
                  });
                }
              }]), d;
            })(n.default);
            b.DEFAULTS = (0, v.default)(!0, {}, n.default.DEFAULTS, {
              modules: {
                toolbar: {
                  handlers: {
                    link: function(d) {
                      if (d) {
                        var p = this.quill.getSelection();
                        if (p == null || p.length == 0) return;
                        var A = this.quill.getText(p);
                        /^\S+@\S+\.\S+$/.test(A) && A.indexOf("mailto:") !== 0 && (A = "mailto:" + A);
                        var x = this.quill.theme.tooltip;
                        x.edit("link", A);
                      } else
                        this.quill.format("link", !1);
                    }
                  }
                }
              }
            });
            var T = (function(m) {
              E(d, m);
              function d(p, A) {
                t(this, d);
                var x = l(this, (d.__proto__ || Object.getPrototypeOf(d)).call(this, p, A));
                return x.preview = x.root.querySelector("a.ql-preview"), x;
              }
              return S(d, [{
                key: "listen",
                value: function() {
                  var A = this;
                  N(d.prototype.__proto__ || Object.getPrototypeOf(d.prototype), "listen", this).call(this), this.root.querySelector("a.ql-action").addEventListener("click", function(x) {
                    A.root.classList.contains("ql-editing") ? A.save() : A.edit("link", A.preview.textContent), x.preventDefault();
                  }), this.root.querySelector("a.ql-remove").addEventListener("click", function(x) {
                    if (A.linkRange != null) {
                      var I = A.linkRange;
                      A.restoreFocus(), A.quill.formatText(I, "link", !1, i.default.sources.USER), delete A.linkRange;
                    }
                    x.preventDefault(), A.hide();
                  }), this.quill.on(i.default.events.SELECTION_CHANGE, function(x, I, U) {
                    if (x != null) {
                      if (x.length === 0 && U === i.default.sources.USER) {
                        var z = A.quill.scroll.descendant(s.default, x.index), Z = P(z, 2), F = Z[0], q = Z[1];
                        if (F != null) {
                          A.linkRange = new c.Range(x.index - q, F.length());
                          var w = s.default.formats(F.domNode);
                          A.preview.textContent = w, A.preview.setAttribute("href", w), A.show(), A.position(A.quill.getBounds(A.linkRange));
                          return;
                        }
                      } else
                        delete A.linkRange;
                      A.hide();
                    }
                  });
                }
              }, {
                key: "show",
                value: function() {
                  N(d.prototype.__proto__ || Object.getPrototypeOf(d.prototype), "show", this).call(this), this.root.removeAttribute("data-mode");
                }
              }]), d;
            })(e.BaseTooltip);
            T.TEMPLATE = ['<a class="ql-preview" rel="noopener noreferrer" target="_blank" href="about:blank"></a>', '<input type="text" data-formula="e=mc^2" data-link="https://quilljs.com" data-video="Embed URL">', '<a class="ql-action"></a>', '<a class="ql-remove"></a>'].join(""), O.default = b;
          }),
          /* 63 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = y(29), N = Q(P), S = y(36), g = y(38), v = y(64), u = y(65), i = Q(u), e = y(66), n = Q(e), h = y(67), s = Q(h), c = y(37), a = y(26), o = y(39), r = y(40), t = y(56), l = Q(t), E = y(68), _ = Q(E), b = y(27), T = Q(b), m = y(69), d = Q(m), p = y(70), A = Q(p), x = y(71), I = Q(x), U = y(72), z = Q(U), Z = y(73), F = Q(Z), q = y(13), w = Q(q), R = y(74), j = Q(R), H = y(75), D = Q(H), L = y(57), C = Q(L), K = y(41), G = Q(K), Y = y(28), te = Q(Y), ie = y(59), ae = Q(ie), fe = y(60), ce = Q(fe), me = y(61), ge = Q(me), $ = y(108), W = Q($), J = y(62), ee = Q(J);
            function Q(ue) {
              return ue && ue.__esModule ? ue : { default: ue };
            }
            N.default.register({
              "attributors/attribute/direction": g.DirectionAttribute,
              "attributors/class/align": S.AlignClass,
              "attributors/class/background": c.BackgroundClass,
              "attributors/class/color": a.ColorClass,
              "attributors/class/direction": g.DirectionClass,
              "attributors/class/font": o.FontClass,
              "attributors/class/size": r.SizeClass,
              "attributors/style/align": S.AlignStyle,
              "attributors/style/background": c.BackgroundStyle,
              "attributors/style/color": a.ColorStyle,
              "attributors/style/direction": g.DirectionStyle,
              "attributors/style/font": o.FontStyle,
              "attributors/style/size": r.SizeStyle
            }, !0), N.default.register({
              "formats/align": S.AlignClass,
              "formats/direction": g.DirectionClass,
              "formats/indent": v.IndentClass,
              "formats/background": c.BackgroundStyle,
              "formats/color": a.ColorStyle,
              "formats/font": o.FontClass,
              "formats/size": r.SizeClass,
              "formats/blockquote": i.default,
              "formats/code-block": w.default,
              "formats/header": n.default,
              "formats/list": s.default,
              "formats/bold": l.default,
              "formats/code": q.Code,
              "formats/italic": _.default,
              "formats/link": T.default,
              "formats/script": d.default,
              "formats/strike": A.default,
              "formats/underline": I.default,
              "formats/image": z.default,
              "formats/video": F.default,
              "formats/list/item": h.ListItem,
              "modules/formula": j.default,
              "modules/syntax": D.default,
              "modules/toolbar": C.default,
              "themes/bubble": W.default,
              "themes/snow": ee.default,
              "ui/icons": G.default,
              "ui/picker": te.default,
              "ui/icon-picker": ce.default,
              "ui/color-picker": ae.default,
              "ui/tooltip": ge.default
            }, !0), O.default = N.default;
          }),
          /* 64 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.IndentClass = void 0;
            var P = /* @__PURE__ */ (function() {
              function s(c, a) {
                for (var o = 0; o < a.length; o++) {
                  var r = a[o];
                  r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(c, r.key, r);
                }
              }
              return function(c, a, o) {
                return a && s(c.prototype, a), o && s(c, o), c;
              };
            })(), N = function s(c, a, o) {
              c === null && (c = Function.prototype);
              var r = Object.getOwnPropertyDescriptor(c, a);
              if (r === void 0) {
                var t = Object.getPrototypeOf(c);
                return t === null ? void 0 : s(t, a, o);
              } else {
                if ("value" in r)
                  return r.value;
                var l = r.get;
                return l === void 0 ? void 0 : l.call(o);
              }
            }, S = y(0), g = v(S);
            function v(s) {
              return s && s.__esModule ? s : { default: s };
            }
            function u(s, c) {
              if (!(s instanceof c))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(s, c) {
              if (!s)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return c && (typeof c == "object" || typeof c == "function") ? c : s;
            }
            function e(s, c) {
              if (typeof c != "function" && c !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof c);
              s.prototype = Object.create(c && c.prototype, { constructor: { value: s, enumerable: !1, writable: !0, configurable: !0 } }), c && (Object.setPrototypeOf ? Object.setPrototypeOf(s, c) : s.__proto__ = c);
            }
            var n = (function(s) {
              e(c, s);
              function c() {
                return u(this, c), i(this, (c.__proto__ || Object.getPrototypeOf(c)).apply(this, arguments));
              }
              return P(c, [{
                key: "add",
                value: function(o, r) {
                  if (r === "+1" || r === "-1") {
                    var t = this.value(o) || 0;
                    r = r === "+1" ? t + 1 : t - 1;
                  }
                  return r === 0 ? (this.remove(o), !0) : N(c.prototype.__proto__ || Object.getPrototypeOf(c.prototype), "add", this).call(this, o, r);
                }
              }, {
                key: "canAdd",
                value: function(o, r) {
                  return N(c.prototype.__proto__ || Object.getPrototypeOf(c.prototype), "canAdd", this).call(this, o, r) || N(c.prototype.__proto__ || Object.getPrototypeOf(c.prototype), "canAdd", this).call(this, o, parseInt(r));
                }
              }, {
                key: "value",
                value: function(o) {
                  return parseInt(N(c.prototype.__proto__ || Object.getPrototypeOf(c.prototype), "value", this).call(this, o)) || void 0;
                }
              }]), c;
            })(g.default.Attributor.Class), h = new n("indent", "ql-indent", {
              scope: g.default.Scope.BLOCK,
              whitelist: [1, 2, 3, 4, 5, 6, 7, 8]
            });
            O.IndentClass = h;
          }),
          /* 65 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = y(4), N = S(P);
            function S(e) {
              return e && e.__esModule ? e : { default: e };
            }
            function g(e, n) {
              if (!(e instanceof n))
                throw new TypeError("Cannot call a class as a function");
            }
            function v(e, n) {
              if (!e)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return n && (typeof n == "object" || typeof n == "function") ? n : e;
            }
            function u(e, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof n);
              e.prototype = Object.create(n && n.prototype, { constructor: { value: e, enumerable: !1, writable: !0, configurable: !0 } }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(e, n) : e.__proto__ = n);
            }
            var i = (function(e) {
              u(n, e);
              function n() {
                return g(this, n), v(this, (n.__proto__ || Object.getPrototypeOf(n)).apply(this, arguments));
              }
              return n;
            })(N.default);
            i.blotName = "blockquote", i.tagName = "blockquote", O.default = i;
          }),
          /* 66 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function n(h, s) {
                for (var c = 0; c < s.length; c++) {
                  var a = s[c];
                  a.enumerable = a.enumerable || !1, a.configurable = !0, "value" in a && (a.writable = !0), Object.defineProperty(h, a.key, a);
                }
              }
              return function(h, s, c) {
                return s && n(h.prototype, s), c && n(h, c), h;
              };
            })(), N = y(4), S = g(N);
            function g(n) {
              return n && n.__esModule ? n : { default: n };
            }
            function v(n, h) {
              if (!(n instanceof h))
                throw new TypeError("Cannot call a class as a function");
            }
            function u(n, h) {
              if (!n)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return h && (typeof h == "object" || typeof h == "function") ? h : n;
            }
            function i(n, h) {
              if (typeof h != "function" && h !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof h);
              n.prototype = Object.create(h && h.prototype, { constructor: { value: n, enumerable: !1, writable: !0, configurable: !0 } }), h && (Object.setPrototypeOf ? Object.setPrototypeOf(n, h) : n.__proto__ = h);
            }
            var e = (function(n) {
              i(h, n);
              function h() {
                return v(this, h), u(this, (h.__proto__ || Object.getPrototypeOf(h)).apply(this, arguments));
              }
              return P(h, null, [{
                key: "formats",
                value: function(c) {
                  return this.tagName.indexOf(c.tagName) + 1;
                }
              }]), h;
            })(S.default);
            e.blotName = "header", e.tagName = ["H1", "H2", "H3", "H4", "H5", "H6"], O.default = e;
          }),
          /* 67 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.default = O.ListItem = void 0;
            var P = /* @__PURE__ */ (function() {
              function t(l, E) {
                for (var _ = 0; _ < E.length; _++) {
                  var b = E[_];
                  b.enumerable = b.enumerable || !1, b.configurable = !0, "value" in b && (b.writable = !0), Object.defineProperty(l, b.key, b);
                }
              }
              return function(l, E, _) {
                return E && t(l.prototype, E), _ && t(l, _), l;
              };
            })(), N = function t(l, E, _) {
              l === null && (l = Function.prototype);
              var b = Object.getOwnPropertyDescriptor(l, E);
              if (b === void 0) {
                var T = Object.getPrototypeOf(l);
                return T === null ? void 0 : t(T, E, _);
              } else {
                if ("value" in b)
                  return b.value;
                var m = b.get;
                return m === void 0 ? void 0 : m.call(_);
              }
            }, S = y(0), g = n(S), v = y(4), u = n(v), i = y(25), e = n(i);
            function n(t) {
              return t && t.__esModule ? t : { default: t };
            }
            function h(t, l, E) {
              return l in t ? Object.defineProperty(t, l, { value: E, enumerable: !0, configurable: !0, writable: !0 }) : t[l] = E, t;
            }
            function s(t, l) {
              if (!(t instanceof l))
                throw new TypeError("Cannot call a class as a function");
            }
            function c(t, l) {
              if (!t)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return l && (typeof l == "object" || typeof l == "function") ? l : t;
            }
            function a(t, l) {
              if (typeof l != "function" && l !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof l);
              t.prototype = Object.create(l && l.prototype, { constructor: { value: t, enumerable: !1, writable: !0, configurable: !0 } }), l && (Object.setPrototypeOf ? Object.setPrototypeOf(t, l) : t.__proto__ = l);
            }
            var o = (function(t) {
              a(l, t);
              function l() {
                return s(this, l), c(this, (l.__proto__ || Object.getPrototypeOf(l)).apply(this, arguments));
              }
              return P(l, [{
                key: "format",
                value: function(_, b) {
                  _ === r.blotName && !b ? this.replaceWith(g.default.create(this.statics.scope)) : N(l.prototype.__proto__ || Object.getPrototypeOf(l.prototype), "format", this).call(this, _, b);
                }
              }, {
                key: "remove",
                value: function() {
                  this.prev == null && this.next == null ? this.parent.remove() : N(l.prototype.__proto__ || Object.getPrototypeOf(l.prototype), "remove", this).call(this);
                }
              }, {
                key: "replaceWith",
                value: function(_, b) {
                  return this.parent.isolate(this.offset(this.parent), this.length()), _ === this.parent.statics.blotName ? (this.parent.replaceWith(_, b), this) : (this.parent.unwrap(), N(l.prototype.__proto__ || Object.getPrototypeOf(l.prototype), "replaceWith", this).call(this, _, b));
                }
              }], [{
                key: "formats",
                value: function(_) {
                  return _.tagName === this.tagName ? void 0 : N(l.__proto__ || Object.getPrototypeOf(l), "formats", this).call(this, _);
                }
              }]), l;
            })(u.default);
            o.blotName = "list-item", o.tagName = "LI";
            var r = (function(t) {
              a(l, t), P(l, null, [{
                key: "create",
                value: function(_) {
                  var b = _ === "ordered" ? "OL" : "UL", T = N(l.__proto__ || Object.getPrototypeOf(l), "create", this).call(this, b);
                  return (_ === "checked" || _ === "unchecked") && T.setAttribute("data-checked", _ === "checked"), T;
                }
              }, {
                key: "formats",
                value: function(_) {
                  if (_.tagName === "OL") return "ordered";
                  if (_.tagName === "UL")
                    return _.hasAttribute("data-checked") ? _.getAttribute("data-checked") === "true" ? "checked" : "unchecked" : "bullet";
                }
              }]);
              function l(E) {
                s(this, l);
                var _ = c(this, (l.__proto__ || Object.getPrototypeOf(l)).call(this, E)), b = function(m) {
                  if (m.target.parentNode === E) {
                    var d = _.statics.formats(E), p = g.default.find(m.target);
                    d === "checked" ? p.format("list", "unchecked") : d === "unchecked" && p.format("list", "checked");
                  }
                };
                return E.addEventListener("touchstart", b), E.addEventListener("mousedown", b), _;
              }
              return P(l, [{
                key: "format",
                value: function(_, b) {
                  this.children.length > 0 && this.children.tail.format(_, b);
                }
              }, {
                key: "formats",
                value: function() {
                  return h({}, this.statics.blotName, this.statics.formats(this.domNode));
                }
              }, {
                key: "insertBefore",
                value: function(_, b) {
                  if (_ instanceof o)
                    N(l.prototype.__proto__ || Object.getPrototypeOf(l.prototype), "insertBefore", this).call(this, _, b);
                  else {
                    var T = b == null ? this.length() : b.offset(this), m = this.split(T);
                    m.parent.insertBefore(_, m);
                  }
                }
              }, {
                key: "optimize",
                value: function(_) {
                  N(l.prototype.__proto__ || Object.getPrototypeOf(l.prototype), "optimize", this).call(this, _);
                  var b = this.next;
                  b != null && b.prev === this && b.statics.blotName === this.statics.blotName && b.domNode.tagName === this.domNode.tagName && b.domNode.getAttribute("data-checked") === this.domNode.getAttribute("data-checked") && (b.moveChildren(this), b.remove());
                }
              }, {
                key: "replace",
                value: function(_) {
                  if (_.statics.blotName !== this.statics.blotName) {
                    var b = g.default.create(this.statics.defaultChild);
                    _.moveChildren(b), this.appendChild(b);
                  }
                  N(l.prototype.__proto__ || Object.getPrototypeOf(l.prototype), "replace", this).call(this, _);
                }
              }]), l;
            })(e.default);
            r.blotName = "list", r.scope = g.default.Scope.BLOCK_BLOT, r.tagName = ["OL", "UL"], r.defaultChild = "list-item", r.allowedChildren = [o], O.ListItem = o, O.default = r;
          }),
          /* 68 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = y(56), N = S(P);
            function S(e) {
              return e && e.__esModule ? e : { default: e };
            }
            function g(e, n) {
              if (!(e instanceof n))
                throw new TypeError("Cannot call a class as a function");
            }
            function v(e, n) {
              if (!e)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return n && (typeof n == "object" || typeof n == "function") ? n : e;
            }
            function u(e, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof n);
              e.prototype = Object.create(n && n.prototype, { constructor: { value: e, enumerable: !1, writable: !0, configurable: !0 } }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(e, n) : e.__proto__ = n);
            }
            var i = (function(e) {
              u(n, e);
              function n() {
                return g(this, n), v(this, (n.__proto__ || Object.getPrototypeOf(n)).apply(this, arguments));
              }
              return n;
            })(N.default);
            i.blotName = "italic", i.tagName = ["EM", "I"], O.default = i;
          }),
          /* 69 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function h(s, c) {
                for (var a = 0; a < c.length; a++) {
                  var o = c[a];
                  o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(s, o.key, o);
                }
              }
              return function(s, c, a) {
                return c && h(s.prototype, c), a && h(s, a), s;
              };
            })(), N = function h(s, c, a) {
              s === null && (s = Function.prototype);
              var o = Object.getOwnPropertyDescriptor(s, c);
              if (o === void 0) {
                var r = Object.getPrototypeOf(s);
                return r === null ? void 0 : h(r, c, a);
              } else {
                if ("value" in o)
                  return o.value;
                var t = o.get;
                return t === void 0 ? void 0 : t.call(a);
              }
            }, S = y(6), g = v(S);
            function v(h) {
              return h && h.__esModule ? h : { default: h };
            }
            function u(h, s) {
              if (!(h instanceof s))
                throw new TypeError("Cannot call a class as a function");
            }
            function i(h, s) {
              if (!h)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return s && (typeof s == "object" || typeof s == "function") ? s : h;
            }
            function e(h, s) {
              if (typeof s != "function" && s !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof s);
              h.prototype = Object.create(s && s.prototype, { constructor: { value: h, enumerable: !1, writable: !0, configurable: !0 } }), s && (Object.setPrototypeOf ? Object.setPrototypeOf(h, s) : h.__proto__ = s);
            }
            var n = (function(h) {
              e(s, h);
              function s() {
                return u(this, s), i(this, (s.__proto__ || Object.getPrototypeOf(s)).apply(this, arguments));
              }
              return P(s, null, [{
                key: "create",
                value: function(a) {
                  return a === "super" ? document.createElement("sup") : a === "sub" ? document.createElement("sub") : N(s.__proto__ || Object.getPrototypeOf(s), "create", this).call(this, a);
                }
              }, {
                key: "formats",
                value: function(a) {
                  if (a.tagName === "SUB") return "sub";
                  if (a.tagName === "SUP") return "super";
                }
              }]), s;
            })(g.default);
            n.blotName = "script", n.tagName = ["SUB", "SUP"], O.default = n;
          }),
          /* 70 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = y(6), N = S(P);
            function S(e) {
              return e && e.__esModule ? e : { default: e };
            }
            function g(e, n) {
              if (!(e instanceof n))
                throw new TypeError("Cannot call a class as a function");
            }
            function v(e, n) {
              if (!e)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return n && (typeof n == "object" || typeof n == "function") ? n : e;
            }
            function u(e, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof n);
              e.prototype = Object.create(n && n.prototype, { constructor: { value: e, enumerable: !1, writable: !0, configurable: !0 } }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(e, n) : e.__proto__ = n);
            }
            var i = (function(e) {
              u(n, e);
              function n() {
                return g(this, n), v(this, (n.__proto__ || Object.getPrototypeOf(n)).apply(this, arguments));
              }
              return n;
            })(N.default);
            i.blotName = "strike", i.tagName = "S", O.default = i;
          }),
          /* 71 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = y(6), N = S(P);
            function S(e) {
              return e && e.__esModule ? e : { default: e };
            }
            function g(e, n) {
              if (!(e instanceof n))
                throw new TypeError("Cannot call a class as a function");
            }
            function v(e, n) {
              if (!e)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return n && (typeof n == "object" || typeof n == "function") ? n : e;
            }
            function u(e, n) {
              if (typeof n != "function" && n !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof n);
              e.prototype = Object.create(n && n.prototype, { constructor: { value: e, enumerable: !1, writable: !0, configurable: !0 } }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(e, n) : e.__proto__ = n);
            }
            var i = (function(e) {
              u(n, e);
              function n() {
                return g(this, n), v(this, (n.__proto__ || Object.getPrototypeOf(n)).apply(this, arguments));
              }
              return n;
            })(N.default);
            i.blotName = "underline", i.tagName = "U", O.default = i;
          }),
          /* 72 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function c(a, o) {
                for (var r = 0; r < o.length; r++) {
                  var t = o[r];
                  t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(a, t.key, t);
                }
              }
              return function(a, o, r) {
                return o && c(a.prototype, o), r && c(a, r), a;
              };
            })(), N = function c(a, o, r) {
              a === null && (a = Function.prototype);
              var t = Object.getOwnPropertyDescriptor(a, o);
              if (t === void 0) {
                var l = Object.getPrototypeOf(a);
                return l === null ? void 0 : c(l, o, r);
              } else {
                if ("value" in t)
                  return t.value;
                var E = t.get;
                return E === void 0 ? void 0 : E.call(r);
              }
            }, S = y(0), g = u(S), v = y(27);
            function u(c) {
              return c && c.__esModule ? c : { default: c };
            }
            function i(c, a) {
              if (!(c instanceof a))
                throw new TypeError("Cannot call a class as a function");
            }
            function e(c, a) {
              if (!c)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return a && (typeof a == "object" || typeof a == "function") ? a : c;
            }
            function n(c, a) {
              if (typeof a != "function" && a !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof a);
              c.prototype = Object.create(a && a.prototype, { constructor: { value: c, enumerable: !1, writable: !0, configurable: !0 } }), a && (Object.setPrototypeOf ? Object.setPrototypeOf(c, a) : c.__proto__ = a);
            }
            var h = ["alt", "height", "width"], s = (function(c) {
              n(a, c);
              function a() {
                return i(this, a), e(this, (a.__proto__ || Object.getPrototypeOf(a)).apply(this, arguments));
              }
              return P(a, [{
                key: "format",
                value: function(r, t) {
                  h.indexOf(r) > -1 ? t ? this.domNode.setAttribute(r, t) : this.domNode.removeAttribute(r) : N(a.prototype.__proto__ || Object.getPrototypeOf(a.prototype), "format", this).call(this, r, t);
                }
              }], [{
                key: "create",
                value: function(r) {
                  var t = N(a.__proto__ || Object.getPrototypeOf(a), "create", this).call(this, r);
                  return typeof r == "string" && t.setAttribute("src", this.sanitize(r)), t;
                }
              }, {
                key: "formats",
                value: function(r) {
                  return h.reduce(function(t, l) {
                    return r.hasAttribute(l) && (t[l] = r.getAttribute(l)), t;
                  }, {});
                }
              }, {
                key: "match",
                value: function(r) {
                  return /\.(jpe?g|gif|png)$/.test(r) || /^data:image\/.+;base64/.test(r);
                }
              }, {
                key: "sanitize",
                value: function(r) {
                  return (0, v.sanitize)(r, ["http", "https", "data"]) ? r : "//:0";
                }
              }, {
                key: "value",
                value: function(r) {
                  return r.getAttribute("src");
                }
              }]), a;
            })(g.default.Embed);
            s.blotName = "image", s.tagName = "IMG", O.default = s;
          }),
          /* 73 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            });
            var P = /* @__PURE__ */ (function() {
              function c(a, o) {
                for (var r = 0; r < o.length; r++) {
                  var t = o[r];
                  t.enumerable = t.enumerable || !1, t.configurable = !0, "value" in t && (t.writable = !0), Object.defineProperty(a, t.key, t);
                }
              }
              return function(a, o, r) {
                return o && c(a.prototype, o), r && c(a, r), a;
              };
            })(), N = function c(a, o, r) {
              a === null && (a = Function.prototype);
              var t = Object.getOwnPropertyDescriptor(a, o);
              if (t === void 0) {
                var l = Object.getPrototypeOf(a);
                return l === null ? void 0 : c(l, o, r);
              } else {
                if ("value" in t)
                  return t.value;
                var E = t.get;
                return E === void 0 ? void 0 : E.call(r);
              }
            }, S = y(4), g = y(27), v = u(g);
            function u(c) {
              return c && c.__esModule ? c : { default: c };
            }
            function i(c, a) {
              if (!(c instanceof a))
                throw new TypeError("Cannot call a class as a function");
            }
            function e(c, a) {
              if (!c)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return a && (typeof a == "object" || typeof a == "function") ? a : c;
            }
            function n(c, a) {
              if (typeof a != "function" && a !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof a);
              c.prototype = Object.create(a && a.prototype, { constructor: { value: c, enumerable: !1, writable: !0, configurable: !0 } }), a && (Object.setPrototypeOf ? Object.setPrototypeOf(c, a) : c.__proto__ = a);
            }
            var h = ["height", "width"], s = (function(c) {
              n(a, c);
              function a() {
                return i(this, a), e(this, (a.__proto__ || Object.getPrototypeOf(a)).apply(this, arguments));
              }
              return P(a, [{
                key: "format",
                value: function(r, t) {
                  h.indexOf(r) > -1 ? t ? this.domNode.setAttribute(r, t) : this.domNode.removeAttribute(r) : N(a.prototype.__proto__ || Object.getPrototypeOf(a.prototype), "format", this).call(this, r, t);
                }
              }], [{
                key: "create",
                value: function(r) {
                  var t = N(a.__proto__ || Object.getPrototypeOf(a), "create", this).call(this, r);
                  return t.setAttribute("frameborder", "0"), t.setAttribute("allowfullscreen", !0), t.setAttribute("src", this.sanitize(r)), t;
                }
              }, {
                key: "formats",
                value: function(r) {
                  return h.reduce(function(t, l) {
                    return r.hasAttribute(l) && (t[l] = r.getAttribute(l)), t;
                  }, {});
                }
              }, {
                key: "sanitize",
                value: function(r) {
                  return v.default.sanitize(r);
                }
              }, {
                key: "value",
                value: function(r) {
                  return r.getAttribute("src");
                }
              }]), a;
            })(S.BlockEmbed);
            s.blotName = "video", s.className = "ql-video", s.tagName = "IFRAME", O.default = s;
          }),
          /* 74 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.default = O.FormulaBlot = void 0;
            var P = /* @__PURE__ */ (function() {
              function r(t, l) {
                for (var E = 0; E < l.length; E++) {
                  var _ = l[E];
                  _.enumerable = _.enumerable || !1, _.configurable = !0, "value" in _ && (_.writable = !0), Object.defineProperty(t, _.key, _);
                }
              }
              return function(t, l, E) {
                return l && r(t.prototype, l), E && r(t, E), t;
              };
            })(), N = function r(t, l, E) {
              t === null && (t = Function.prototype);
              var _ = Object.getOwnPropertyDescriptor(t, l);
              if (_ === void 0) {
                var b = Object.getPrototypeOf(t);
                return b === null ? void 0 : r(b, l, E);
              } else {
                if ("value" in _)
                  return _.value;
                var T = _.get;
                return T === void 0 ? void 0 : T.call(E);
              }
            }, S = y(35), g = n(S), v = y(5), u = n(v), i = y(9), e = n(i);
            function n(r) {
              return r && r.__esModule ? r : { default: r };
            }
            function h(r, t) {
              if (!(r instanceof t))
                throw new TypeError("Cannot call a class as a function");
            }
            function s(r, t) {
              if (!r)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return t && (typeof t == "object" || typeof t == "function") ? t : r;
            }
            function c(r, t) {
              if (typeof t != "function" && t !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof t);
              r.prototype = Object.create(t && t.prototype, { constructor: { value: r, enumerable: !1, writable: !0, configurable: !0 } }), t && (Object.setPrototypeOf ? Object.setPrototypeOf(r, t) : r.__proto__ = t);
            }
            var a = (function(r) {
              c(t, r);
              function t() {
                return h(this, t), s(this, (t.__proto__ || Object.getPrototypeOf(t)).apply(this, arguments));
              }
              return P(t, null, [{
                key: "create",
                value: function(E) {
                  var _ = N(t.__proto__ || Object.getPrototypeOf(t), "create", this).call(this, E);
                  return typeof E == "string" && (window.katex.render(E, _, {
                    throwOnError: !1,
                    errorColor: "#f00"
                  }), _.setAttribute("data-value", E)), _;
                }
              }, {
                key: "value",
                value: function(E) {
                  return E.getAttribute("data-value");
                }
              }]), t;
            })(g.default);
            a.blotName = "formula", a.className = "ql-formula", a.tagName = "SPAN";
            var o = (function(r) {
              c(t, r), P(t, null, [{
                key: "register",
                value: function() {
                  u.default.register(a, !0);
                }
              }]);
              function t() {
                h(this, t);
                var l = s(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this));
                if (window.katex == null)
                  throw new Error("Formula module requires KaTeX.");
                return l;
              }
              return t;
            })(e.default);
            O.FormulaBlot = a, O.default = o;
          }),
          /* 75 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.default = O.CodeToken = O.CodeBlock = void 0;
            var P = /* @__PURE__ */ (function() {
              function E(_, b) {
                for (var T = 0; T < b.length; T++) {
                  var m = b[T];
                  m.enumerable = m.enumerable || !1, m.configurable = !0, "value" in m && (m.writable = !0), Object.defineProperty(_, m.key, m);
                }
              }
              return function(_, b, T) {
                return b && E(_.prototype, b), T && E(_, T), _;
              };
            })(), N = function E(_, b, T) {
              _ === null && (_ = Function.prototype);
              var m = Object.getOwnPropertyDescriptor(_, b);
              if (m === void 0) {
                var d = Object.getPrototypeOf(_);
                return d === null ? void 0 : E(d, b, T);
              } else {
                if ("value" in m)
                  return m.value;
                var p = m.get;
                return p === void 0 ? void 0 : p.call(T);
              }
            }, S = y(0), g = s(S), v = y(5), u = s(v), i = y(9), e = s(i), n = y(13), h = s(n);
            function s(E) {
              return E && E.__esModule ? E : { default: E };
            }
            function c(E, _) {
              if (!(E instanceof _))
                throw new TypeError("Cannot call a class as a function");
            }
            function a(E, _) {
              if (!E)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return _ && (typeof _ == "object" || typeof _ == "function") ? _ : E;
            }
            function o(E, _) {
              if (typeof _ != "function" && _ !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof _);
              E.prototype = Object.create(_ && _.prototype, { constructor: { value: E, enumerable: !1, writable: !0, configurable: !0 } }), _ && (Object.setPrototypeOf ? Object.setPrototypeOf(E, _) : E.__proto__ = _);
            }
            var r = (function(E) {
              o(_, E);
              function _() {
                return c(this, _), a(this, (_.__proto__ || Object.getPrototypeOf(_)).apply(this, arguments));
              }
              return P(_, [{
                key: "replaceWith",
                value: function(T) {
                  this.domNode.textContent = this.domNode.textContent, this.attach(), N(_.prototype.__proto__ || Object.getPrototypeOf(_.prototype), "replaceWith", this).call(this, T);
                }
              }, {
                key: "highlight",
                value: function(T) {
                  var m = this.domNode.textContent;
                  this.cachedText !== m && ((m.trim().length > 0 || this.cachedText == null) && (this.domNode.innerHTML = T(m), this.domNode.normalize(), this.attach()), this.cachedText = m);
                }
              }]), _;
            })(h.default);
            r.className = "ql-syntax";
            var t = new g.default.Attributor.Class("token", "hljs", {
              scope: g.default.Scope.INLINE
            }), l = (function(E) {
              o(_, E), P(_, null, [{
                key: "register",
                value: function() {
                  u.default.register(t, !0), u.default.register(r, !0);
                }
              }]);
              function _(b, T) {
                c(this, _);
                var m = a(this, (_.__proto__ || Object.getPrototypeOf(_)).call(this, b, T));
                if (typeof m.options.highlight != "function")
                  throw new Error("Syntax module requires highlight.js. Please include the library on the page before Quill.");
                var d = null;
                return m.quill.on(u.default.events.SCROLL_OPTIMIZE, function() {
                  clearTimeout(d), d = setTimeout(function() {
                    m.highlight(), d = null;
                  }, m.options.interval);
                }), m.highlight(), m;
              }
              return P(_, [{
                key: "highlight",
                value: function() {
                  var T = this;
                  if (!this.quill.selection.composing) {
                    this.quill.update(u.default.sources.USER);
                    var m = this.quill.getSelection();
                    this.quill.scroll.descendants(r).forEach(function(d) {
                      d.highlight(T.options.highlight);
                    }), this.quill.update(u.default.sources.SILENT), m != null && this.quill.setSelection(m, u.default.sources.SILENT);
                  }
                }
              }]), _;
            })(e.default);
            l.DEFAULTS = {
              highlight: (function() {
                return window.hljs == null ? null : function(E) {
                  var _ = window.hljs.highlightAuto(E);
                  return _.value;
                };
              })(),
              interval: 1e3
            }, O.CodeBlock = r, O.CodeToken = t, O.default = l;
          }),
          /* 76 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=3 x2=15 y1=9 y2=9></line> <line class=ql-stroke x1=3 x2=13 y1=14 y2=14></line> <line class=ql-stroke x1=3 x2=9 y1=4 y2=4></line> </svg>';
          }),
          /* 77 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=15 x2=3 y1=9 y2=9></line> <line class=ql-stroke x1=14 x2=4 y1=14 y2=14></line> <line class=ql-stroke x1=12 x2=6 y1=4 y2=4></line> </svg>';
          }),
          /* 78 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=15 x2=3 y1=9 y2=9></line> <line class=ql-stroke x1=15 x2=5 y1=14 y2=14></line> <line class=ql-stroke x1=15 x2=9 y1=4 y2=4></line> </svg>';
          }),
          /* 79 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=15 x2=3 y1=9 y2=9></line> <line class=ql-stroke x1=15 x2=3 y1=14 y2=14></line> <line class=ql-stroke x1=15 x2=3 y1=4 y2=4></line> </svg>';
          }),
          /* 80 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <g class="ql-fill ql-color-label"> <polygon points="6 6.868 6 6 5 6 5 7 5.942 7 6 6.868"></polygon> <rect height=1 width=1 x=4 y=4></rect> <polygon points="6.817 5 6 5 6 6 6.38 6 6.817 5"></polygon> <rect height=1 width=1 x=2 y=6></rect> <rect height=1 width=1 x=3 y=5></rect> <rect height=1 width=1 x=4 y=7></rect> <polygon points="4 11.439 4 11 3 11 3 12 3.755 12 4 11.439"></polygon> <rect height=1 width=1 x=2 y=12></rect> <rect height=1 width=1 x=2 y=9></rect> <rect height=1 width=1 x=2 y=15></rect> <polygon points="4.63 10 4 10 4 11 4.192 11 4.63 10"></polygon> <rect height=1 width=1 x=3 y=8></rect> <path d=M10.832,4.2L11,4.582V4H10.708A1.948,1.948,0,0,1,10.832,4.2Z></path> <path d=M7,4.582L7.168,4.2A1.929,1.929,0,0,1,7.292,4H7V4.582Z></path> <path d=M8,13H7.683l-0.351.8a1.933,1.933,0,0,1-.124.2H8V13Z></path> <rect height=1 width=1 x=12 y=2></rect> <rect height=1 width=1 x=11 y=3></rect> <path d=M9,3H8V3.282A1.985,1.985,0,0,1,9,3Z></path> <rect height=1 width=1 x=2 y=3></rect> <rect height=1 width=1 x=6 y=2></rect> <rect height=1 width=1 x=3 y=2></rect> <rect height=1 width=1 x=5 y=3></rect> <rect height=1 width=1 x=9 y=2></rect> <rect height=1 width=1 x=15 y=14></rect> <polygon points="13.447 10.174 13.469 10.225 13.472 10.232 13.808 11 14 11 14 10 13.37 10 13.447 10.174"></polygon> <rect height=1 width=1 x=13 y=7></rect> <rect height=1 width=1 x=15 y=5></rect> <rect height=1 width=1 x=14 y=6></rect> <rect height=1 width=1 x=15 y=8></rect> <rect height=1 width=1 x=14 y=9></rect> <path d=M3.775,14H3v1H4V14.314A1.97,1.97,0,0,1,3.775,14Z></path> <rect height=1 width=1 x=14 y=3></rect> <polygon points="12 6.868 12 6 11.62 6 12 6.868"></polygon> <rect height=1 width=1 x=15 y=2></rect> <rect height=1 width=1 x=12 y=5></rect> <rect height=1 width=1 x=13 y=4></rect> <polygon points="12.933 9 13 9 13 8 12.495 8 12.933 9"></polygon> <rect height=1 width=1 x=9 y=14></rect> <rect height=1 width=1 x=8 y=15></rect> <path d=M6,14.926V15H7V14.316A1.993,1.993,0,0,1,6,14.926Z></path> <rect height=1 width=1 x=5 y=15></rect> <path d=M10.668,13.8L10.317,13H10v1h0.792A1.947,1.947,0,0,1,10.668,13.8Z></path> <rect height=1 width=1 x=11 y=15></rect> <path d=M14.332,12.2a1.99,1.99,0,0,1,.166.8H15V12H14.245Z></path> <rect height=1 width=1 x=14 y=15></rect> <rect height=1 width=1 x=15 y=11></rect> </g> <polyline class=ql-stroke points="5.5 13 9 5 12.5 13"></polyline> <line class=ql-stroke x1=11.63 x2=6.38 y1=11 y2=11></line> </svg>';
          }),
          /* 81 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <rect class="ql-fill ql-stroke" height=3 width=3 x=4 y=5></rect> <rect class="ql-fill ql-stroke" height=3 width=3 x=11 y=5></rect> <path class="ql-even ql-fill ql-stroke" d=M7,8c0,4.031-3,5-3,5></path> <path class="ql-even ql-fill ql-stroke" d=M14,8c0,4.031-3,5-3,5></path> </svg>';
          }),
          /* 82 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <path class=ql-stroke d=M5,4H9.5A2.5,2.5,0,0,1,12,6.5v0A2.5,2.5,0,0,1,9.5,9H5A0,0,0,0,1,5,9V4A0,0,0,0,1,5,4Z></path> <path class=ql-stroke d=M5,9h5.5A2.5,2.5,0,0,1,13,11.5v0A2.5,2.5,0,0,1,10.5,14H5a0,0,0,0,1,0,0V9A0,0,0,0,1,5,9Z></path> </svg>';
          }),
          /* 83 */
          /***/
          (function(M, O) {
            M.exports = '<svg class="" viewbox="0 0 18 18"> <line class=ql-stroke x1=5 x2=13 y1=3 y2=3></line> <line class=ql-stroke x1=6 x2=9.35 y1=12 y2=3></line> <line class=ql-stroke x1=11 x2=15 y1=11 y2=15></line> <line class=ql-stroke x1=15 x2=11 y1=11 y2=15></line> <rect class=ql-fill height=1 rx=0.5 ry=0.5 width=7 x=2 y=14></rect> </svg>';
          }),
          /* 84 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class="ql-color-label ql-stroke ql-transparent" x1=3 x2=15 y1=15 y2=15></line> <polyline class=ql-stroke points="5.5 11 9 3 12.5 11"></polyline> <line class=ql-stroke x1=11.63 x2=6.38 y1=9 y2=9></line> </svg>';
          }),
          /* 85 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <polygon class="ql-stroke ql-fill" points="3 11 5 9 3 7 3 11"></polygon> <line class="ql-stroke ql-fill" x1=15 x2=11 y1=4 y2=4></line> <path class=ql-fill d=M11,3a3,3,0,0,0,0,6h1V3H11Z></path> <rect class=ql-fill height=11 width=1 x=11 y=4></rect> <rect class=ql-fill height=11 width=1 x=13 y=4></rect> </svg>';
          }),
          /* 86 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <polygon class="ql-stroke ql-fill" points="15 12 13 10 15 8 15 12"></polygon> <line class="ql-stroke ql-fill" x1=9 x2=5 y1=4 y2=4></line> <path class=ql-fill d=M5,3A3,3,0,0,0,5,9H6V3H5Z></path> <rect class=ql-fill height=11 width=1 x=5 y=4></rect> <rect class=ql-fill height=11 width=1 x=7 y=4></rect> </svg>';
          }),
          /* 87 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <path class=ql-fill d=M14,16H4a1,1,0,0,1,0-2H14A1,1,0,0,1,14,16Z /> <path class=ql-fill d=M14,4H4A1,1,0,0,1,4,2H14A1,1,0,0,1,14,4Z /> <rect class=ql-fill x=3 y=6 width=12 height=6 rx=1 ry=1 /> </svg>';
          }),
          /* 88 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <path class=ql-fill d=M13,16H5a1,1,0,0,1,0-2h8A1,1,0,0,1,13,16Z /> <path class=ql-fill d=M13,4H5A1,1,0,0,1,5,2h8A1,1,0,0,1,13,4Z /> <rect class=ql-fill x=2 y=6 width=14 height=6 rx=1 ry=1 /> </svg>';
          }),
          /* 89 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <path class=ql-fill d=M15,8H13a1,1,0,0,1,0-2h2A1,1,0,0,1,15,8Z /> <path class=ql-fill d=M15,12H13a1,1,0,0,1,0-2h2A1,1,0,0,1,15,12Z /> <path class=ql-fill d=M15,16H5a1,1,0,0,1,0-2H15A1,1,0,0,1,15,16Z /> <path class=ql-fill d=M15,4H5A1,1,0,0,1,5,2H15A1,1,0,0,1,15,4Z /> <rect class=ql-fill x=2 y=6 width=8 height=6 rx=1 ry=1 /> </svg>';
          }),
          /* 90 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <path class=ql-fill d=M5,8H3A1,1,0,0,1,3,6H5A1,1,0,0,1,5,8Z /> <path class=ql-fill d=M5,12H3a1,1,0,0,1,0-2H5A1,1,0,0,1,5,12Z /> <path class=ql-fill d=M13,16H3a1,1,0,0,1,0-2H13A1,1,0,0,1,13,16Z /> <path class=ql-fill d=M13,4H3A1,1,0,0,1,3,2H13A1,1,0,0,1,13,4Z /> <rect class=ql-fill x=8 y=6 width=8 height=6 rx=1 ry=1 transform="translate(24 18) rotate(-180)"/> </svg>';
          }),
          /* 91 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <path class=ql-fill d=M11.759,2.482a2.561,2.561,0,0,0-3.53.607A7.656,7.656,0,0,0,6.8,6.2C6.109,9.188,5.275,14.677,4.15,14.927a1.545,1.545,0,0,0-1.3-.933A0.922,0.922,0,0,0,2,15.036S1.954,16,4.119,16s3.091-2.691,3.7-5.553c0.177-.826.36-1.726,0.554-2.6L8.775,6.2c0.381-1.421.807-2.521,1.306-2.676a1.014,1.014,0,0,0,1.02.56A0.966,0.966,0,0,0,11.759,2.482Z></path> <rect class=ql-fill height=1.6 rx=0.8 ry=0.8 width=5 x=5.15 y=6.2></rect> <path class=ql-fill d=M13.663,12.027a1.662,1.662,0,0,1,.266-0.276q0.193,0.069.456,0.138a2.1,2.1,0,0,0,.535.069,1.075,1.075,0,0,0,.767-0.3,1.044,1.044,0,0,0,.314-0.8,0.84,0.84,0,0,0-.238-0.619,0.8,0.8,0,0,0-.594-0.239,1.154,1.154,0,0,0-.781.3,4.607,4.607,0,0,0-.781,1q-0.091.15-.218,0.346l-0.246.38c-0.068-.288-0.137-0.582-0.212-0.885-0.459-1.847-2.494-.984-2.941-0.8-0.482.2-.353,0.647-0.094,0.529a0.869,0.869,0,0,1,1.281.585c0.217,0.751.377,1.436,0.527,2.038a5.688,5.688,0,0,1-.362.467,2.69,2.69,0,0,1-.264.271q-0.221-.08-0.471-0.147a2.029,2.029,0,0,0-.522-0.066,1.079,1.079,0,0,0-.768.3A1.058,1.058,0,0,0,9,15.131a0.82,0.82,0,0,0,.832.852,1.134,1.134,0,0,0,.787-0.3,5.11,5.11,0,0,0,.776-0.993q0.141-.219.215-0.34c0.046-.076.122-0.194,0.223-0.346a2.786,2.786,0,0,0,.918,1.726,2.582,2.582,0,0,0,2.376-.185c0.317-.181.212-0.565,0-0.494A0.807,0.807,0,0,1,14.176,15a5.159,5.159,0,0,1-.913-2.446l0,0Q13.487,12.24,13.663,12.027Z></path> </svg>';
          }),
          /* 92 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewBox="0 0 18 18"> <path class=ql-fill d=M10,4V14a1,1,0,0,1-2,0V10H3v4a1,1,0,0,1-2,0V4A1,1,0,0,1,3,4V8H8V4a1,1,0,0,1,2,0Zm6.06787,9.209H14.98975V7.59863a.54085.54085,0,0,0-.605-.60547h-.62744a1.01119,1.01119,0,0,0-.748.29688L11.645,8.56641a.5435.5435,0,0,0-.022.8584l.28613.30762a.53861.53861,0,0,0,.84717.0332l.09912-.08789a1.2137,1.2137,0,0,0,.2417-.35254h.02246s-.01123.30859-.01123.60547V13.209H12.041a.54085.54085,0,0,0-.605.60547v.43945a.54085.54085,0,0,0,.605.60547h4.02686a.54085.54085,0,0,0,.605-.60547v-.43945A.54085.54085,0,0,0,16.06787,13.209Z /> </svg>';
          }),
          /* 93 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewBox="0 0 18 18"> <path class=ql-fill d=M16.73975,13.81445v.43945a.54085.54085,0,0,1-.605.60547H11.855a.58392.58392,0,0,1-.64893-.60547V14.0127c0-2.90527,3.39941-3.42187,3.39941-4.55469a.77675.77675,0,0,0-.84717-.78125,1.17684,1.17684,0,0,0-.83594.38477c-.2749.26367-.561.374-.85791.13184l-.4292-.34082c-.30811-.24219-.38525-.51758-.1543-.81445a2.97155,2.97155,0,0,1,2.45361-1.17676,2.45393,2.45393,0,0,1,2.68408,2.40918c0,2.45312-3.1792,2.92676-3.27832,3.93848h2.79443A.54085.54085,0,0,1,16.73975,13.81445ZM9,3A.99974.99974,0,0,0,8,4V8H3V4A1,1,0,0,0,1,4V14a1,1,0,0,0,2,0V10H8v4a1,1,0,0,0,2,0V4A.99974.99974,0,0,0,9,3Z /> </svg>';
          }),
          /* 94 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=7 x2=13 y1=4 y2=4></line> <line class=ql-stroke x1=5 x2=11 y1=14 y2=14></line> <line class=ql-stroke x1=8 x2=10 y1=14 y2=4></line> </svg>';
          }),
          /* 95 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <rect class=ql-stroke height=10 width=12 x=3 y=4></rect> <circle class=ql-fill cx=6 cy=7 r=1></circle> <polyline class="ql-even ql-fill" points="5 12 5 11 7 9 8 10 11 7 13 9 13 12 5 12"></polyline> </svg>';
          }),
          /* 96 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=3 x2=15 y1=14 y2=14></line> <line class=ql-stroke x1=3 x2=15 y1=4 y2=4></line> <line class=ql-stroke x1=9 x2=15 y1=9 y2=9></line> <polyline class="ql-fill ql-stroke" points="3 7 3 11 5 9 3 7"></polyline> </svg>';
          }),
          /* 97 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=3 x2=15 y1=14 y2=14></line> <line class=ql-stroke x1=3 x2=15 y1=4 y2=4></line> <line class=ql-stroke x1=9 x2=15 y1=9 y2=9></line> <polyline class=ql-stroke points="5 7 5 11 3 9 5 7"></polyline> </svg>';
          }),
          /* 98 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=7 x2=11 y1=7 y2=11></line> <path class="ql-even ql-stroke" d=M8.9,4.577a3.476,3.476,0,0,1,.36,4.679A3.476,3.476,0,0,1,4.577,8.9C3.185,7.5,2.035,6.4,4.217,4.217S7.5,3.185,8.9,4.577Z></path> <path class="ql-even ql-stroke" d=M13.423,9.1a3.476,3.476,0,0,0-4.679-.36,3.476,3.476,0,0,0,.36,4.679c1.392,1.392,2.5,2.542,4.679.36S14.815,10.5,13.423,9.1Z></path> </svg>';
          }),
          /* 99 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=7 x2=15 y1=4 y2=4></line> <line class=ql-stroke x1=7 x2=15 y1=9 y2=9></line> <line class=ql-stroke x1=7 x2=15 y1=14 y2=14></line> <line class="ql-stroke ql-thin" x1=2.5 x2=4.5 y1=5.5 y2=5.5></line> <path class=ql-fill d=M3.5,6A0.5,0.5,0,0,1,3,5.5V3.085l-0.276.138A0.5,0.5,0,0,1,2.053,3c-0.124-.247-0.023-0.324.224-0.447l1-.5A0.5,0.5,0,0,1,4,2.5v3A0.5,0.5,0,0,1,3.5,6Z></path> <path class="ql-stroke ql-thin" d=M4.5,10.5h-2c0-.234,1.85-1.076,1.85-2.234A0.959,0.959,0,0,0,2.5,8.156></path> <path class="ql-stroke ql-thin" d=M2.5,14.846a0.959,0.959,0,0,0,1.85-.109A0.7,0.7,0,0,0,3.75,14a0.688,0.688,0,0,0,.6-0.736,0.959,0.959,0,0,0-1.85-.109></path> </svg>';
          }),
          /* 100 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class=ql-stroke x1=6 x2=15 y1=4 y2=4></line> <line class=ql-stroke x1=6 x2=15 y1=9 y2=9></line> <line class=ql-stroke x1=6 x2=15 y1=14 y2=14></line> <line class=ql-stroke x1=3 x2=3 y1=4 y2=4></line> <line class=ql-stroke x1=3 x2=3 y1=9 y2=9></line> <line class=ql-stroke x1=3 x2=3 y1=14 y2=14></line> </svg>';
          }),
          /* 101 */
          /***/
          (function(M, O) {
            M.exports = '<svg class="" viewbox="0 0 18 18"> <line class=ql-stroke x1=9 x2=15 y1=4 y2=4></line> <polyline class=ql-stroke points="3 4 4 5 6 3"></polyline> <line class=ql-stroke x1=9 x2=15 y1=14 y2=14></line> <polyline class=ql-stroke points="3 14 4 15 6 13"></polyline> <line class=ql-stroke x1=9 x2=15 y1=9 y2=9></line> <polyline class=ql-stroke points="3 9 4 10 6 8"></polyline> </svg>';
          }),
          /* 102 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <path class=ql-fill d=M15.5,15H13.861a3.858,3.858,0,0,0,1.914-2.975,1.8,1.8,0,0,0-1.6-1.751A1.921,1.921,0,0,0,12.021,11.7a0.50013,0.50013,0,1,0,.957.291h0a0.914,0.914,0,0,1,1.053-.725,0.81,0.81,0,0,1,.744.762c0,1.076-1.16971,1.86982-1.93971,2.43082A1.45639,1.45639,0,0,0,12,15.5a0.5,0.5,0,0,0,.5.5h3A0.5,0.5,0,0,0,15.5,15Z /> <path class=ql-fill d=M9.65,5.241a1,1,0,0,0-1.409.108L6,7.964,3.759,5.349A1,1,0,0,0,2.192,6.59178Q2.21541,6.6213,2.241,6.649L4.684,9.5,2.241,12.35A1,1,0,0,0,3.71,13.70722q0.02557-.02768.049-0.05722L6,11.036,8.241,13.65a1,1,0,1,0,1.567-1.24277Q9.78459,12.3777,9.759,12.35L7.316,9.5,9.759,6.651A1,1,0,0,0,9.65,5.241Z /> </svg>';
          }),
          /* 103 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <path class=ql-fill d=M15.5,7H13.861a4.015,4.015,0,0,0,1.914-2.975,1.8,1.8,0,0,0-1.6-1.751A1.922,1.922,0,0,0,12.021,3.7a0.5,0.5,0,1,0,.957.291,0.917,0.917,0,0,1,1.053-.725,0.81,0.81,0,0,1,.744.762c0,1.077-1.164,1.925-1.934,2.486A1.423,1.423,0,0,0,12,7.5a0.5,0.5,0,0,0,.5.5h3A0.5,0.5,0,0,0,15.5,7Z /> <path class=ql-fill d=M9.651,5.241a1,1,0,0,0-1.41.108L6,7.964,3.759,5.349a1,1,0,1,0-1.519,1.3L4.683,9.5,2.241,12.35a1,1,0,1,0,1.519,1.3L6,11.036,8.241,13.65a1,1,0,0,0,1.519-1.3L7.317,9.5,9.759,6.651A1,1,0,0,0,9.651,5.241Z /> </svg>';
          }),
          /* 104 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <line class="ql-stroke ql-thin" x1=15.5 x2=2.5 y1=8.5 y2=9.5></line> <path class=ql-fill d=M9.007,8C6.542,7.791,6,7.519,6,6.5,6,5.792,7.283,5,9,5c1.571,0,2.765.679,2.969,1.309a1,1,0,0,0,1.9-.617C13.356,4.106,11.354,3,9,3,6.2,3,4,4.538,4,6.5a3.2,3.2,0,0,0,.5,1.843Z></path> <path class=ql-fill d=M8.984,10C11.457,10.208,12,10.479,12,11.5c0,0.708-1.283,1.5-3,1.5-1.571,0-2.765-.679-2.969-1.309a1,1,0,1,0-1.9.617C4.644,13.894,6.646,15,9,15c2.8,0,5-1.538,5-3.5a3.2,3.2,0,0,0-.5-1.843Z></path> </svg>';
          }),
          /* 105 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <path class=ql-stroke d=M5,3V9a4.012,4.012,0,0,0,4,4H9a4.012,4.012,0,0,0,4-4V3></path> <rect class=ql-fill height=1 rx=0.5 ry=0.5 width=12 x=3 y=15></rect> </svg>';
          }),
          /* 106 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <rect class=ql-stroke height=12 width=12 x=3 y=3></rect> <rect class=ql-fill height=12 width=1 x=5 y=3></rect> <rect class=ql-fill height=12 width=1 x=12 y=3></rect> <rect class=ql-fill height=2 width=8 x=5 y=8></rect> <rect class=ql-fill height=1 width=3 x=3 y=5></rect> <rect class=ql-fill height=1 width=3 x=3 y=7></rect> <rect class=ql-fill height=1 width=3 x=3 y=10></rect> <rect class=ql-fill height=1 width=3 x=3 y=12></rect> <rect class=ql-fill height=1 width=3 x=12 y=5></rect> <rect class=ql-fill height=1 width=3 x=12 y=7></rect> <rect class=ql-fill height=1 width=3 x=12 y=10></rect> <rect class=ql-fill height=1 width=3 x=12 y=12></rect> </svg>';
          }),
          /* 107 */
          /***/
          (function(M, O) {
            M.exports = '<svg viewbox="0 0 18 18"> <polygon class=ql-stroke points="7 11 9 13 11 11 7 11"></polygon> <polygon class=ql-stroke points="7 7 9 5 11 7 7 7"></polygon> </svg>';
          }),
          /* 108 */
          /***/
          (function(M, O, y) {
            Object.defineProperty(O, "__esModule", {
              value: !0
            }), O.default = O.BubbleTooltip = void 0;
            var P = function _(b, T, m) {
              b === null && (b = Function.prototype);
              var d = Object.getOwnPropertyDescriptor(b, T);
              if (d === void 0) {
                var p = Object.getPrototypeOf(b);
                return p === null ? void 0 : _(p, T, m);
              } else {
                if ("value" in d)
                  return d.value;
                var A = d.get;
                return A === void 0 ? void 0 : A.call(m);
              }
            }, N = /* @__PURE__ */ (function() {
              function _(b, T) {
                for (var m = 0; m < T.length; m++) {
                  var d = T[m];
                  d.enumerable = d.enumerable || !1, d.configurable = !0, "value" in d && (d.writable = !0), Object.defineProperty(b, d.key, d);
                }
              }
              return function(b, T, m) {
                return T && _(b.prototype, T), m && _(b, m), b;
              };
            })(), S = y(3), g = c(S), v = y(8), u = c(v), i = y(43), e = c(i), n = y(15), h = y(41), s = c(h);
            function c(_) {
              return _ && _.__esModule ? _ : { default: _ };
            }
            function a(_, b) {
              if (!(_ instanceof b))
                throw new TypeError("Cannot call a class as a function");
            }
            function o(_, b) {
              if (!_)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return b && (typeof b == "object" || typeof b == "function") ? b : _;
            }
            function r(_, b) {
              if (typeof b != "function" && b !== null)
                throw new TypeError("Super expression must either be null or a function, not " + typeof b);
              _.prototype = Object.create(b && b.prototype, { constructor: { value: _, enumerable: !1, writable: !0, configurable: !0 } }), b && (Object.setPrototypeOf ? Object.setPrototypeOf(_, b) : _.__proto__ = b);
            }
            var t = [["bold", "italic", "link"], [{ header: 1 }, { header: 2 }, "blockquote"]], l = (function(_) {
              r(b, _);
              function b(T, m) {
                a(this, b), m.modules.toolbar != null && m.modules.toolbar.container == null && (m.modules.toolbar.container = t);
                var d = o(this, (b.__proto__ || Object.getPrototypeOf(b)).call(this, T, m));
                return d.quill.container.classList.add("ql-bubble"), d;
              }
              return N(b, [{
                key: "extendToolbar",
                value: function(m) {
                  this.tooltip = new E(this.quill, this.options.bounds), this.tooltip.root.appendChild(m.container), this.buildButtons([].slice.call(m.container.querySelectorAll("button")), s.default), this.buildPickers([].slice.call(m.container.querySelectorAll("select")), s.default);
                }
              }]), b;
            })(e.default);
            l.DEFAULTS = (0, g.default)(!0, {}, e.default.DEFAULTS, {
              modules: {
                toolbar: {
                  handlers: {
                    link: function(b) {
                      b ? this.quill.theme.tooltip.edit() : this.quill.format("link", !1);
                    }
                  }
                }
              }
            });
            var E = (function(_) {
              r(b, _);
              function b(T, m) {
                a(this, b);
                var d = o(this, (b.__proto__ || Object.getPrototypeOf(b)).call(this, T, m));
                return d.quill.on(u.default.events.EDITOR_CHANGE, function(p, A, x, I) {
                  if (p === u.default.events.SELECTION_CHANGE)
                    if (A != null && A.length > 0 && I === u.default.sources.USER) {
                      d.show(), d.root.style.left = "0px", d.root.style.width = "", d.root.style.width = d.root.offsetWidth + "px";
                      var U = d.quill.getLines(A.index, A.length);
                      if (U.length === 1)
                        d.position(d.quill.getBounds(A));
                      else {
                        var z = U[U.length - 1], Z = d.quill.getIndex(z), F = Math.min(z.length() - 1, A.index + A.length - Z), q = d.quill.getBounds(new n.Range(Z, F));
                        d.position(q);
                      }
                    } else document.activeElement !== d.textbox && d.quill.hasFocus() && d.hide();
                }), d;
              }
              return N(b, [{
                key: "listen",
                value: function() {
                  var m = this;
                  P(b.prototype.__proto__ || Object.getPrototypeOf(b.prototype), "listen", this).call(this), this.root.querySelector(".ql-close").addEventListener("click", function() {
                    m.root.classList.remove("ql-editing");
                  }), this.quill.on(u.default.events.SCROLL_OPTIMIZE, function() {
                    setTimeout(function() {
                      if (!m.root.classList.contains("ql-hidden")) {
                        var d = m.quill.getSelection();
                        d != null && m.position(m.quill.getBounds(d));
                      }
                    }, 1);
                  });
                }
              }, {
                key: "cancel",
                value: function() {
                  this.show();
                }
              }, {
                key: "position",
                value: function(m) {
                  var d = P(b.prototype.__proto__ || Object.getPrototypeOf(b.prototype), "position", this).call(this, m), p = this.root.querySelector(".ql-tooltip-arrow");
                  if (p.style.marginLeft = "", d === 0) return d;
                  p.style.marginLeft = -1 * d - p.offsetWidth / 2 + "px";
                }
              }]), b;
            })(i.BaseTooltip);
            E.TEMPLATE = ['<span class="ql-tooltip-arrow"></span>', '<div class="ql-tooltip-editor">', '<input type="text" data-formula="e=mc^2" data-link="https://quilljs.com" data-video="Embed URL">', '<a class="ql-close"></a>', "</div>"].join(""), O.BubbleTooltip = E, O.default = l;
          }),
          /* 109 */
          /***/
          (function(M, O, y) {
            M.exports = y(63);
          })
          /******/
        ]).default
      );
    });
  })(Gt)), Gt.exports;
}
var pr = vr();
const Rn = /* @__PURE__ */ Zn(pr);
var jn, Fn;
function yr() {
  if (Fn) return jn;
  Fn = 1;
  var X = -1, re = 1, M = 0;
  function O(r, t, l, E) {
    if (r === t)
      return r ? [[M, r]] : [];
    if (l != null) {
      var _ = a(r, t, l);
      if (_)
        return _;
    }
    var b = S(r, t), T = r.substring(0, b);
    r = r.substring(b), t = t.substring(b), b = g(r, t);
    var m = r.substring(r.length - b);
    r = r.substring(0, r.length - b), t = t.substring(0, t.length - b);
    var d = y(r, t);
    return T && d.unshift([M, T]), m && d.push([M, m]), u(d, E), d;
  }
  function y(r, t) {
    var l;
    if (!r)
      return [[re, t]];
    if (!t)
      return [[X, r]];
    var E = r.length > t.length ? r : t, _ = r.length > t.length ? t : r, b = E.indexOf(_);
    if (b !== -1)
      return l = [
        [re, E.substring(0, b)],
        [M, _],
        [re, E.substring(b + _.length)]
      ], r.length > t.length && (l[0][0] = l[2][0] = X), l;
    if (_.length === 1)
      return [[X, r], [re, t]];
    var T = v(r, t);
    if (T) {
      var m = T[0], d = T[1], p = T[2], A = T[3], x = T[4], I = O(m, p), U = O(d, A);
      return I.concat([[M, x]], U);
    }
    return P(r, t);
  }
  function P(r, t) {
    for (var l = r.length, E = t.length, _ = Math.ceil((l + E) / 2), b = _, T = 2 * _, m = new Array(T), d = new Array(T), p = 0; p < T; p++)
      m[p] = -1, d[p] = -1;
    m[b + 1] = 0, d[b + 1] = 0;
    for (var A = l - E, x = A % 2 !== 0, I = 0, U = 0, z = 0, Z = 0, F = 0; F < _; F++) {
      for (var q = -F + I; q <= F - U; q += 2) {
        var w = b + q, R;
        q === -F || q !== F && m[w - 1] < m[w + 1] ? R = m[w + 1] : R = m[w - 1] + 1;
        for (var j = R - q; R < l && j < E && r.charAt(R) === t.charAt(j); )
          R++, j++;
        if (m[w] = R, R > l)
          U += 2;
        else if (j > E)
          I += 2;
        else if (x) {
          var H = b + A - q;
          if (H >= 0 && H < T && d[H] !== -1) {
            var D = l - d[H];
            if (R >= D)
              return N(r, t, R, j);
          }
        }
      }
      for (var L = -F + z; L <= F - Z; L += 2) {
        var H = b + L, D;
        L === -F || L !== F && d[H - 1] < d[H + 1] ? D = d[H + 1] : D = d[H - 1] + 1;
        for (var C = D - L; D < l && C < E && r.charAt(l - D - 1) === t.charAt(E - C - 1); )
          D++, C++;
        if (d[H] = D, D > l)
          Z += 2;
        else if (C > E)
          z += 2;
        else if (!x) {
          var w = b + A - L;
          if (w >= 0 && w < T && m[w] !== -1) {
            var R = m[w], j = b + R - w;
            if (D = l - D, R >= D)
              return N(r, t, R, j);
          }
        }
      }
    }
    return [[X, r], [re, t]];
  }
  function N(r, t, l, E) {
    var _ = r.substring(0, l), b = t.substring(0, E), T = r.substring(l), m = t.substring(E), d = O(_, b), p = O(T, m);
    return d.concat(p);
  }
  function S(r, t) {
    if (!r || !t || r.charAt(0) !== t.charAt(0))
      return 0;
    for (var l = 0, E = Math.min(r.length, t.length), _ = E, b = 0; l < _; )
      r.substring(b, _) == t.substring(b, _) ? (l = _, b = l) : E = _, _ = Math.floor((E - l) / 2 + l);
    return i(r.charCodeAt(_ - 1)) && _--, _;
  }
  function g(r, t) {
    if (!r || !t || r.slice(-1) !== t.slice(-1))
      return 0;
    for (var l = 0, E = Math.min(r.length, t.length), _ = E, b = 0; l < _; )
      r.substring(r.length - _, r.length - b) == t.substring(t.length - _, t.length - b) ? (l = _, b = l) : E = _, _ = Math.floor((E - l) / 2 + l);
    return e(r.charCodeAt(r.length - _)) && _--, _;
  }
  function v(r, t) {
    var l = r.length > t.length ? r : t, E = r.length > t.length ? t : r;
    if (l.length < 4 || E.length * 2 < l.length)
      return null;
    function _(U, z, Z) {
      for (var F = U.substring(Z, Z + Math.floor(U.length / 4)), q = -1, w = "", R, j, H, D; (q = z.indexOf(F, q + 1)) !== -1; ) {
        var L = S(
          U.substring(Z),
          z.substring(q)
        ), C = g(
          U.substring(0, Z),
          z.substring(0, q)
        );
        w.length < C + L && (w = z.substring(
          q - C,
          q
        ) + z.substring(q, q + L), R = U.substring(0, Z - C), j = U.substring(Z + L), H = z.substring(0, q - C), D = z.substring(q + L));
      }
      return w.length * 2 >= U.length ? [
        R,
        j,
        H,
        D,
        w
      ] : null;
    }
    var b = _(l, E, Math.ceil(l.length / 4)), T = _(l, E, Math.ceil(l.length / 2)), m;
    if (!b && !T)
      return null;
    T ? b ? m = b[4].length > T[4].length ? b : T : m = T : m = b;
    var d, p, A, x;
    r.length > t.length ? (d = m[0], p = m[1], A = m[2], x = m[3]) : (A = m[0], x = m[1], d = m[2], p = m[3]);
    var I = m[4];
    return [d, p, A, x, I];
  }
  function u(r, t) {
    r.push([M, ""]);
    for (var l = 0, E = 0, _ = 0, b = "", T = "", m; l < r.length; ) {
      if (l < r.length - 1 && !r[l][1]) {
        r.splice(l, 1);
        continue;
      }
      switch (r[l][0]) {
        case re:
          _++, T += r[l][1], l++;
          break;
        case X:
          E++, b += r[l][1], l++;
          break;
        case M:
          var d = l - _ - E - 1;
          if (t) {
            if (d >= 0 && h(r[d][1])) {
              var p = r[d][1].slice(-1);
              if (r[d][1] = r[d][1].slice(0, -1), b = p + b, T = p + T, !r[d][1]) {
                r.splice(d, 1), l--;
                var A = d - 1;
                r[A] && r[A][0] === re && (_++, T = r[A][1] + T, A--), r[A] && r[A][0] === X && (E++, b = r[A][1] + b, A--), d = A;
              }
            }
            if (n(r[l][1])) {
              var p = r[l][1].charAt(0);
              r[l][1] = r[l][1].slice(1), b += p, T += p;
            }
          }
          if (l < r.length - 1 && !r[l][1]) {
            r.splice(l, 1);
            break;
          }
          if (b.length > 0 || T.length > 0) {
            b.length > 0 && T.length > 0 && (m = S(T, b), m !== 0 && (d >= 0 ? r[d][1] += T.substring(0, m) : (r.splice(0, 0, [M, T.substring(0, m)]), l++), T = T.substring(m), b = b.substring(m)), m = g(T, b), m !== 0 && (r[l][1] = T.substring(T.length - m) + r[l][1], T = T.substring(0, T.length - m), b = b.substring(0, b.length - m)));
            var x = _ + E;
            b.length === 0 && T.length === 0 ? (r.splice(l - x, x), l = l - x) : b.length === 0 ? (r.splice(l - x, x, [re, T]), l = l - x + 1) : T.length === 0 ? (r.splice(l - x, x, [X, b]), l = l - x + 1) : (r.splice(l - x, x, [X, b], [re, T]), l = l - x + 2);
          }
          l !== 0 && r[l - 1][0] === M ? (r[l - 1][1] += r[l][1], r.splice(l, 1)) : l++, _ = 0, E = 0, b = "", T = "";
          break;
      }
    }
    r[r.length - 1][1] === "" && r.pop();
    var I = !1;
    for (l = 1; l < r.length - 1; )
      r[l - 1][0] === M && r[l + 1][0] === M && (r[l][1].substring(r[l][1].length - r[l - 1][1].length) === r[l - 1][1] ? (r[l][1] = r[l - 1][1] + r[l][1].substring(0, r[l][1].length - r[l - 1][1].length), r[l + 1][1] = r[l - 1][1] + r[l + 1][1], r.splice(l - 1, 1), I = !0) : r[l][1].substring(0, r[l + 1][1].length) == r[l + 1][1] && (r[l - 1][1] += r[l + 1][1], r[l][1] = r[l][1].substring(r[l + 1][1].length) + r[l + 1][1], r.splice(l + 1, 1), I = !0)), l++;
    I && u(r, t);
  }
  function i(r) {
    return r >= 55296 && r <= 56319;
  }
  function e(r) {
    return r >= 56320 && r <= 57343;
  }
  function n(r) {
    return e(r.charCodeAt(0));
  }
  function h(r) {
    return i(r.charCodeAt(r.length - 1));
  }
  function s(r) {
    for (var t = [], l = 0; l < r.length; l++)
      r[l][1].length > 0 && t.push(r[l]);
    return t;
  }
  function c(r, t, l, E) {
    return h(r) || n(E) ? null : s([
      [M, r],
      [X, t],
      [re, l],
      [M, E]
    ]);
  }
  function a(r, t, l) {
    var E = typeof l == "number" ? { index: l, length: 0 } : l.oldRange, _ = typeof l == "number" ? null : l.newRange, b = r.length, T = t.length;
    if (E.length === 0 && (_ === null || _.length === 0)) {
      var m = E.index, d = r.slice(0, m), p = r.slice(m), A = _ ? _.index : null;
      e: {
        var x = m + T - b;
        if (A !== null && A !== x || x < 0 || x > T)
          break e;
        var I = t.slice(0, x), U = t.slice(x);
        if (U !== p)
          break e;
        var z = Math.min(m, x), Z = d.slice(0, z), F = I.slice(0, z);
        if (Z !== F)
          break e;
        var q = d.slice(z), w = I.slice(z);
        return c(Z, q, w, p);
      }
      e: {
        if (A !== null && A !== m)
          break e;
        var R = m, I = t.slice(0, R), U = t.slice(R);
        if (I !== d)
          break e;
        var j = Math.min(b - R, T - R), H = p.slice(p.length - j), D = U.slice(U.length - j);
        if (H !== D)
          break e;
        var q = p.slice(0, p.length - j), w = U.slice(0, U.length - j);
        return c(d, q, w, H);
      }
    }
    if (E.length > 0 && _ && _.length === 0)
      e: {
        var Z = r.slice(0, E.index), H = r.slice(E.index + E.length), z = Z.length, j = H.length;
        if (T < z + j)
          break e;
        var F = t.slice(0, z), D = t.slice(T - j);
        if (Z !== F || H !== D)
          break e;
        var q = r.slice(z, b - j), w = t.slice(z, T - j);
        return c(Z, q, w, H);
      }
    return null;
  }
  function o(r, t, l) {
    return O(r, t, l, !0);
  }
  return o.INSERT = re, o.DELETE = X, o.EQUAL = M, jn = o, jn;
}
var Nt = { exports: {} };
Nt.exports;
var Un;
function Qn() {
  return Un || (Un = 1, (function(X, re) {
    var M = 200, O = "__lodash_hash_undefined__", y = 9007199254740991, P = "[object Arguments]", N = "[object Array]", S = "[object Boolean]", g = "[object Date]", v = "[object Error]", u = "[object Function]", i = "[object GeneratorFunction]", e = "[object Map]", n = "[object Number]", h = "[object Object]", s = "[object Promise]", c = "[object RegExp]", a = "[object Set]", o = "[object String]", r = "[object Symbol]", t = "[object WeakMap]", l = "[object ArrayBuffer]", E = "[object DataView]", _ = "[object Float32Array]", b = "[object Float64Array]", T = "[object Int8Array]", m = "[object Int16Array]", d = "[object Int32Array]", p = "[object Uint8Array]", A = "[object Uint8ClampedArray]", x = "[object Uint16Array]", I = "[object Uint32Array]", U = /[\\^$.*+?()[\]{}|]/g, z = /\w*$/, Z = /^\[object .+?Constructor\]$/, F = /^(?:0|[1-9]\d*)$/, q = {};
    q[P] = q[N] = q[l] = q[E] = q[S] = q[g] = q[_] = q[b] = q[T] = q[m] = q[d] = q[e] = q[n] = q[h] = q[c] = q[a] = q[o] = q[r] = q[p] = q[A] = q[x] = q[I] = !0, q[v] = q[u] = q[t] = !1;
    var w = typeof Ze == "object" && Ze && Ze.Object === Object && Ze, R = typeof self == "object" && self && self.Object === Object && self, j = w || R || Function("return this")(), H = re && !re.nodeType && re, D = H && !0 && X && !X.nodeType && X, L = D && D.exports === H;
    function C(f, k) {
      return f.set(k[0], k[1]), f;
    }
    function K(f, k) {
      return f.add(k), f;
    }
    function G(f, k) {
      for (var B = -1, V = f ? f.length : 0; ++B < V && k(f[B], B, f) !== !1; )
        ;
      return f;
    }
    function Y(f, k) {
      for (var B = -1, V = k.length, se = f.length; ++B < V; )
        f[se + B] = k[B];
      return f;
    }
    function te(f, k, B, V) {
      for (var se = -1, ne = f ? f.length : 0; ++se < ne; )
        B = k(B, f[se], se, f);
      return B;
    }
    function ie(f, k) {
      for (var B = -1, V = Array(f); ++B < f; )
        V[B] = k(B);
      return V;
    }
    function ae(f, k) {
      return f?.[k];
    }
    function fe(f) {
      var k = !1;
      if (f != null && typeof f.toString != "function")
        try {
          k = !!(f + "");
        } catch {
        }
      return k;
    }
    function ce(f) {
      var k = -1, B = Array(f.size);
      return f.forEach(function(V, se) {
        B[++k] = [se, V];
      }), B;
    }
    function me(f, k) {
      return function(B) {
        return f(k(B));
      };
    }
    function ge(f) {
      var k = -1, B = Array(f.size);
      return f.forEach(function(V) {
        B[++k] = V;
      }), B;
    }
    var $ = Array.prototype, W = Function.prototype, J = Object.prototype, ee = j["__core-js_shared__"], Q = (function() {
      var f = /[^.]+$/.exec(ee && ee.keys && ee.keys.IE_PROTO || "");
      return f ? "Symbol(src)_1." + f : "";
    })(), ue = W.toString, oe = J.hasOwnProperty, le = J.toString, we = RegExp(
      "^" + ue.call(oe).replace(U, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
    ), Oe = L ? j.Buffer : void 0, pe = j.Symbol, We = j.Uint8Array, he = me(Object.getPrototypeOf, Object), qe = Object.create, Pt = J.propertyIsEnumerable, $t = $.splice, dt = Object.getOwnPropertySymbols, nt = Oe ? Oe.isBuffer : void 0, Lt = me(Object.keys, Object), rt = je(j, "DataView"), Ye = je(j, "Map"), Re = je(j, "Promise"), it = je(j, "Set"), vt = je(j, "WeakMap"), Qe = je(Object, "create"), pt = Ne(rt), Xe = Ne(Ye), yt = Ne(Re), gt = Ne(it), mt = Ne(vt), Ke = pe ? pe.prototype : void 0, qt = Ke ? Ke.valueOf : void 0;
    function Fe(f) {
      var k = -1, B = f ? f.length : 0;
      for (this.clear(); ++k < B; ) {
        var V = f[k];
        this.set(V[0], V[1]);
      }
    }
    function Vt() {
      this.__data__ = Qe ? Qe(null) : {};
    }
    function Zt(f) {
      return this.has(f) && delete this.__data__[f];
    }
    function Wt(f) {
      var k = this.__data__;
      if (Qe) {
        var B = k[f];
        return B === O ? void 0 : B;
      }
      return oe.call(k, f) ? k[f] : void 0;
    }
    function Rt(f) {
      var k = this.__data__;
      return Qe ? k[f] !== void 0 : oe.call(k, f);
    }
    function bt(f, k) {
      var B = this.__data__;
      return B[f] = Qe && k === void 0 ? O : k, this;
    }
    Fe.prototype.clear = Vt, Fe.prototype.delete = Zt, Fe.prototype.get = Wt, Fe.prototype.has = Rt, Fe.prototype.set = bt;
    function Ee(f) {
      var k = -1, B = f ? f.length : 0;
      for (this.clear(); ++k < B; ) {
        var V = f[k];
        this.set(V[0], V[1]);
      }
    }
    function Yt() {
      this.__data__ = [];
    }
    function Qt(f) {
      var k = this.__data__, B = at(k, f);
      if (B < 0)
        return !1;
      var V = k.length - 1;
      return B == V ? k.pop() : $t.call(k, B, 1), !0;
    }
    function Xt(f) {
      var k = this.__data__, B = at(k, f);
      return B < 0 ? void 0 : k[B][1];
    }
    function Jt(f) {
      return at(this.__data__, f) > -1;
    }
    function en(f, k) {
      var B = this.__data__, V = at(B, f);
      return V < 0 ? B.push([f, k]) : B[V][1] = k, this;
    }
    Ee.prototype.clear = Yt, Ee.prototype.delete = Qt, Ee.prototype.get = Xt, Ee.prototype.has = Jt, Ee.prototype.set = en;
    function Te(f) {
      var k = -1, B = f ? f.length : 0;
      for (this.clear(); ++k < B; ) {
        var V = f[k];
        this.set(V[0], V[1]);
      }
    }
    function tn() {
      this.__data__ = {
        hash: new Fe(),
        map: new (Ye || Ee)(),
        string: new Fe()
      };
    }
    function nn(f) {
      return et(this, f).delete(f);
    }
    function rn(f) {
      return et(this, f).get(f);
    }
    function on(f) {
      return et(this, f).has(f);
    }
    function an(f, k) {
      return et(this, f).set(f, k), this;
    }
    Te.prototype.clear = tn, Te.prototype.delete = nn, Te.prototype.get = rn, Te.prototype.has = on, Te.prototype.set = an;
    function xe(f) {
      this.__data__ = new Ee(f);
    }
    function ln() {
      this.__data__ = new Ee();
    }
    function un(f) {
      return this.__data__.delete(f);
    }
    function sn(f) {
      return this.__data__.get(f);
    }
    function fn(f) {
      return this.__data__.has(f);
    }
    function cn(f, k) {
      var B = this.__data__;
      if (B instanceof Ee) {
        var V = B.__data__;
        if (!Ye || V.length < M - 1)
          return V.push([f, k]), this;
        B = this.__data__ = new Te(V);
      }
      return B.set(f, k), this;
    }
    xe.prototype.clear = ln, xe.prototype.delete = un, xe.prototype.get = sn, xe.prototype.has = fn, xe.prototype.set = cn;
    function ot(f, k) {
      var B = At(f) || ut(f) ? ie(f.length, String) : [], V = B.length, se = !!V;
      for (var ne in f)
        oe.call(f, ne) && !(se && (ne == "length" || Tn(ne, V))) && B.push(ne);
      return B;
    }
    function jt(f, k, B) {
      var V = f[k];
      (!(oe.call(f, k) && Ct(V, B)) || B === void 0 && !(k in f)) && (f[k] = B);
    }
    function at(f, k) {
      for (var B = f.length; B--; )
        if (Ct(f[B][0], k))
          return B;
      return -1;
    }
    function Ie(f, k) {
      return f && Et(k, Tt(k), f);
    }
    function _t(f, k, B, V, se, ne, ve) {
      var de;
      if (V && (de = ne ? V(f, se, ne, ve) : V(f)), de !== void 0)
        return de;
      if (!De(f))
        return f;
      var be = At(f);
      if (be) {
        if (de = An(f), !k)
          return _n(f, de);
      } else {
        var ye = He(f), Se = ye == u || ye == i;
        if (Ft(f))
          return lt(f, k);
        if (ye == h || ye == P || Se && !ne) {
          if (fe(f))
            return ne ? f : {};
          if (de = Me(Se ? {} : f), !k)
            return On(f, Ie(de, f));
        } else {
          if (!q[ye])
            return ne ? f : {};
          de = wn(f, ye, _t, k);
        }
      }
      ve || (ve = new xe());
      var Pe = ve.get(f);
      if (Pe)
        return Pe;
      if (ve.set(f, de), !be)
        var _e = B ? En(f) : Tt(f);
      return G(_e || f, function(ke, Ae) {
        _e && (Ae = ke, ke = f[Ae]), jt(de, Ae, _t(ke, k, B, V, Ae, f, ve));
      }), de;
    }
    function hn(f) {
      return De(f) ? qe(f) : {};
    }
    function dn(f, k, B) {
      var V = k(f);
      return At(f) ? V : Y(V, B(f));
    }
    function vn(f) {
      return le.call(f);
    }
    function pn(f) {
      if (!De(f) || kn(f))
        return !1;
      var k = wt(f) || fe(f) ? we : Z;
      return k.test(Ne(f));
    }
    function yn(f) {
      if (!Dt(f))
        return Lt(f);
      var k = [];
      for (var B in Object(f))
        oe.call(f, B) && B != "constructor" && k.push(B);
      return k;
    }
    function lt(f, k) {
      if (k)
        return f.slice();
      var B = new f.constructor(f.length);
      return f.copy(B), B;
    }
    function Ot(f) {
      var k = new f.constructor(f.byteLength);
      return new We(k).set(new We(f)), k;
    }
    function Je(f, k) {
      var B = k ? Ot(f.buffer) : f.buffer;
      return new f.constructor(B, f.byteOffset, f.byteLength);
    }
    function It(f, k, B) {
      var V = k ? B(ce(f), !0) : ce(f);
      return te(V, C, new f.constructor());
    }
    function Mt(f) {
      var k = new f.constructor(f.source, z.exec(f));
      return k.lastIndex = f.lastIndex, k;
    }
    function gn(f, k, B) {
      var V = k ? B(ge(f), !0) : ge(f);
      return te(V, K, new f.constructor());
    }
    function mn(f) {
      return qt ? Object(qt.call(f)) : {};
    }
    function bn(f, k) {
      var B = k ? Ot(f.buffer) : f.buffer;
      return new f.constructor(B, f.byteOffset, f.length);
    }
    function _n(f, k) {
      var B = -1, V = f.length;
      for (k || (k = Array(V)); ++B < V; )
        k[B] = f[B];
      return k;
    }
    function Et(f, k, B, V) {
      B || (B = {});
      for (var se = -1, ne = k.length; ++se < ne; ) {
        var ve = k[se], de = void 0;
        jt(B, ve, de === void 0 ? f[ve] : de);
      }
      return B;
    }
    function On(f, k) {
      return Et(f, Ue(f), k);
    }
    function En(f) {
      return dn(f, Tt, Ue);
    }
    function et(f, k) {
      var B = f.__data__;
      return Sn(k) ? B[typeof k == "string" ? "string" : "hash"] : B.map;
    }
    function je(f, k) {
      var B = ae(f, k);
      return pn(B) ? B : void 0;
    }
    var Ue = dt ? me(dt, Object) : xn, He = vn;
    (rt && He(new rt(new ArrayBuffer(1))) != E || Ye && He(new Ye()) != e || Re && He(Re.resolve()) != s || it && He(new it()) != a || vt && He(new vt()) != t) && (He = function(f) {
      var k = le.call(f), B = k == h ? f.constructor : void 0, V = B ? Ne(B) : void 0;
      if (V)
        switch (V) {
          case pt:
            return E;
          case Xe:
            return e;
          case yt:
            return s;
          case gt:
            return a;
          case mt:
            return t;
        }
      return k;
    });
    function An(f) {
      var k = f.length, B = f.constructor(k);
      return k && typeof f[0] == "string" && oe.call(f, "index") && (B.index = f.index, B.input = f.input), B;
    }
    function Me(f) {
      return typeof f.constructor == "function" && !Dt(f) ? hn(he(f)) : {};
    }
    function wn(f, k, B, V) {
      var se = f.constructor;
      switch (k) {
        case l:
          return Ot(f);
        case S:
        case g:
          return new se(+f);
        case E:
          return Je(f, V);
        case _:
        case b:
        case T:
        case m:
        case d:
        case p:
        case A:
        case x:
        case I:
          return bn(f, V);
        case e:
          return It(f, V, B);
        case n:
        case o:
          return new se(f);
        case c:
          return Mt(f);
        case a:
          return gn(f, V, B);
        case r:
          return mn(f);
      }
    }
    function Tn(f, k) {
      return k = k ?? y, !!k && (typeof f == "number" || F.test(f)) && f > -1 && f % 1 == 0 && f < k;
    }
    function Sn(f) {
      var k = typeof f;
      return k == "string" || k == "number" || k == "symbol" || k == "boolean" ? f !== "__proto__" : f === null;
    }
    function kn(f) {
      return !!Q && Q in f;
    }
    function Dt(f) {
      var k = f && f.constructor, B = typeof k == "function" && k.prototype || J;
      return f === B;
    }
    function Ne(f) {
      if (f != null) {
        try {
          return ue.call(f);
        } catch {
        }
        try {
          return f + "";
        } catch {
        }
      }
      return "";
    }
    function Bt(f) {
      return _t(f, !0, !0);
    }
    function Ct(f, k) {
      return f === k || f !== f && k !== k;
    }
    function ut(f) {
      return Nn(f) && oe.call(f, "callee") && (!Pt.call(f, "callee") || le.call(f) == P);
    }
    var At = Array.isArray;
    function st(f) {
      return f != null && Ut(f.length) && !wt(f);
    }
    function Nn(f) {
      return Ht(f) && st(f);
    }
    var Ft = nt || Pn;
    function wt(f) {
      var k = De(f) ? le.call(f) : "";
      return k == u || k == i;
    }
    function Ut(f) {
      return typeof f == "number" && f > -1 && f % 1 == 0 && f <= y;
    }
    function De(f) {
      var k = typeof f;
      return !!f && (k == "object" || k == "function");
    }
    function Ht(f) {
      return !!f && typeof f == "object";
    }
    function Tt(f) {
      return st(f) ? ot(f) : yn(f);
    }
    function xn() {
      return [];
    }
    function Pn() {
      return !1;
    }
    X.exports = Bt;
  })(Nt, Nt.exports)), Nt.exports;
}
var xt = { exports: {} };
xt.exports;
var Hn;
function Xn() {
  return Hn || (Hn = 1, (function(X, re) {
    var M = 200, O = "__lodash_hash_undefined__", y = 1, P = 2, N = 9007199254740991, S = "[object Arguments]", g = "[object Array]", v = "[object AsyncFunction]", u = "[object Boolean]", i = "[object Date]", e = "[object Error]", n = "[object Function]", h = "[object GeneratorFunction]", s = "[object Map]", c = "[object Number]", a = "[object Null]", o = "[object Object]", r = "[object Promise]", t = "[object Proxy]", l = "[object RegExp]", E = "[object Set]", _ = "[object String]", b = "[object Symbol]", T = "[object Undefined]", m = "[object WeakMap]", d = "[object ArrayBuffer]", p = "[object DataView]", A = "[object Float32Array]", x = "[object Float64Array]", I = "[object Int8Array]", U = "[object Int16Array]", z = "[object Int32Array]", Z = "[object Uint8Array]", F = "[object Uint8ClampedArray]", q = "[object Uint16Array]", w = "[object Uint32Array]", R = /[\\^$.*+?()[\]{}|]/g, j = /^\[object .+?Constructor\]$/, H = /^(?:0|[1-9]\d*)$/, D = {};
    D[A] = D[x] = D[I] = D[U] = D[z] = D[Z] = D[F] = D[q] = D[w] = !0, D[S] = D[g] = D[d] = D[u] = D[p] = D[i] = D[e] = D[n] = D[s] = D[c] = D[o] = D[l] = D[E] = D[_] = D[m] = !1;
    var L = typeof Ze == "object" && Ze && Ze.Object === Object && Ze, C = typeof self == "object" && self && self.Object === Object && self, K = L || C || Function("return this")(), G = re && !re.nodeType && re, Y = G && !0 && X && !X.nodeType && X, te = Y && Y.exports === G, ie = te && L.process, ae = (function() {
      try {
        return ie && ie.binding && ie.binding("util");
      } catch {
      }
    })(), fe = ae && ae.isTypedArray;
    function ce(f, k) {
      for (var B = -1, V = f == null ? 0 : f.length, se = 0, ne = []; ++B < V; ) {
        var ve = f[B];
        k(ve, B, f) && (ne[se++] = ve);
      }
      return ne;
    }
    function me(f, k) {
      for (var B = -1, V = k.length, se = f.length; ++B < V; )
        f[se + B] = k[B];
      return f;
    }
    function ge(f, k) {
      for (var B = -1, V = f == null ? 0 : f.length; ++B < V; )
        if (k(f[B], B, f))
          return !0;
      return !1;
    }
    function $(f, k) {
      for (var B = -1, V = Array(f); ++B < f; )
        V[B] = k(B);
      return V;
    }
    function W(f) {
      return function(k) {
        return f(k);
      };
    }
    function J(f, k) {
      return f.has(k);
    }
    function ee(f, k) {
      return f?.[k];
    }
    function Q(f) {
      var k = -1, B = Array(f.size);
      return f.forEach(function(V, se) {
        B[++k] = [se, V];
      }), B;
    }
    function ue(f, k) {
      return function(B) {
        return f(k(B));
      };
    }
    function oe(f) {
      var k = -1, B = Array(f.size);
      return f.forEach(function(V) {
        B[++k] = V;
      }), B;
    }
    var le = Array.prototype, we = Function.prototype, Oe = Object.prototype, pe = K["__core-js_shared__"], We = we.toString, he = Oe.hasOwnProperty, qe = (function() {
      var f = /[^.]+$/.exec(pe && pe.keys && pe.keys.IE_PROTO || "");
      return f ? "Symbol(src)_1." + f : "";
    })(), Pt = Oe.toString, $t = RegExp(
      "^" + We.call(he).replace(R, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
    ), dt = te ? K.Buffer : void 0, nt = K.Symbol, Lt = K.Uint8Array, rt = Oe.propertyIsEnumerable, Ye = le.splice, Re = nt ? nt.toStringTag : void 0, it = Object.getOwnPropertySymbols, vt = dt ? dt.isBuffer : void 0, Qe = ue(Object.keys, Object), pt = Ue(K, "DataView"), Xe = Ue(K, "Map"), yt = Ue(K, "Promise"), gt = Ue(K, "Set"), mt = Ue(K, "WeakMap"), Ke = Ue(Object, "create"), qt = Ne(pt), Fe = Ne(Xe), Vt = Ne(yt), Zt = Ne(gt), Wt = Ne(mt), Rt = nt ? nt.prototype : void 0, bt = Rt ? Rt.valueOf : void 0;
    function Ee(f) {
      var k = -1, B = f == null ? 0 : f.length;
      for (this.clear(); ++k < B; ) {
        var V = f[k];
        this.set(V[0], V[1]);
      }
    }
    function Yt() {
      this.__data__ = Ke ? Ke(null) : {}, this.size = 0;
    }
    function Qt(f) {
      var k = this.has(f) && delete this.__data__[f];
      return this.size -= k ? 1 : 0, k;
    }
    function Xt(f) {
      var k = this.__data__;
      if (Ke) {
        var B = k[f];
        return B === O ? void 0 : B;
      }
      return he.call(k, f) ? k[f] : void 0;
    }
    function Jt(f) {
      var k = this.__data__;
      return Ke ? k[f] !== void 0 : he.call(k, f);
    }
    function en(f, k) {
      var B = this.__data__;
      return this.size += this.has(f) ? 0 : 1, B[f] = Ke && k === void 0 ? O : k, this;
    }
    Ee.prototype.clear = Yt, Ee.prototype.delete = Qt, Ee.prototype.get = Xt, Ee.prototype.has = Jt, Ee.prototype.set = en;
    function Te(f) {
      var k = -1, B = f == null ? 0 : f.length;
      for (this.clear(); ++k < B; ) {
        var V = f[k];
        this.set(V[0], V[1]);
      }
    }
    function tn() {
      this.__data__ = [], this.size = 0;
    }
    function nn(f) {
      var k = this.__data__, B = lt(k, f);
      if (B < 0)
        return !1;
      var V = k.length - 1;
      return B == V ? k.pop() : Ye.call(k, B, 1), --this.size, !0;
    }
    function rn(f) {
      var k = this.__data__, B = lt(k, f);
      return B < 0 ? void 0 : k[B][1];
    }
    function on(f) {
      return lt(this.__data__, f) > -1;
    }
    function an(f, k) {
      var B = this.__data__, V = lt(B, f);
      return V < 0 ? (++this.size, B.push([f, k])) : B[V][1] = k, this;
    }
    Te.prototype.clear = tn, Te.prototype.delete = nn, Te.prototype.get = rn, Te.prototype.has = on, Te.prototype.set = an;
    function xe(f) {
      var k = -1, B = f == null ? 0 : f.length;
      for (this.clear(); ++k < B; ) {
        var V = f[k];
        this.set(V[0], V[1]);
      }
    }
    function ln() {
      this.size = 0, this.__data__ = {
        hash: new Ee(),
        map: new (Xe || Te)(),
        string: new Ee()
      };
    }
    function un(f) {
      var k = je(this, f).delete(f);
      return this.size -= k ? 1 : 0, k;
    }
    function sn(f) {
      return je(this, f).get(f);
    }
    function fn(f) {
      return je(this, f).has(f);
    }
    function cn(f, k) {
      var B = je(this, f), V = B.size;
      return B.set(f, k), this.size += B.size == V ? 0 : 1, this;
    }
    xe.prototype.clear = ln, xe.prototype.delete = un, xe.prototype.get = sn, xe.prototype.has = fn, xe.prototype.set = cn;
    function ot(f) {
      var k = -1, B = f == null ? 0 : f.length;
      for (this.__data__ = new xe(); ++k < B; )
        this.add(f[k]);
    }
    function jt(f) {
      return this.__data__.set(f, O), this;
    }
    function at(f) {
      return this.__data__.has(f);
    }
    ot.prototype.add = ot.prototype.push = jt, ot.prototype.has = at;
    function Ie(f) {
      var k = this.__data__ = new Te(f);
      this.size = k.size;
    }
    function _t() {
      this.__data__ = new Te(), this.size = 0;
    }
    function hn(f) {
      var k = this.__data__, B = k.delete(f);
      return this.size = k.size, B;
    }
    function dn(f) {
      return this.__data__.get(f);
    }
    function vn(f) {
      return this.__data__.has(f);
    }
    function pn(f, k) {
      var B = this.__data__;
      if (B instanceof Te) {
        var V = B.__data__;
        if (!Xe || V.length < M - 1)
          return V.push([f, k]), this.size = ++B.size, this;
        B = this.__data__ = new xe(V);
      }
      return B.set(f, k), this.size = B.size, this;
    }
    Ie.prototype.clear = _t, Ie.prototype.delete = hn, Ie.prototype.get = dn, Ie.prototype.has = vn, Ie.prototype.set = pn;
    function yn(f, k) {
      var B = ut(f), V = !B && Ct(f), se = !B && !V && st(f), ne = !B && !V && !se && Ht(f), ve = B || V || se || ne, de = ve ? $(f.length, String) : [], be = de.length;
      for (var ye in f)
        he.call(f, ye) && !(ve && // Safari 9 has enumerable `arguments.length` in strict mode.
        (ye == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
        se && (ye == "offset" || ye == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
        ne && (ye == "buffer" || ye == "byteLength" || ye == "byteOffset") || // Skip index properties.
        wn(ye, be))) && de.push(ye);
      return de;
    }
    function lt(f, k) {
      for (var B = f.length; B--; )
        if (Bt(f[B][0], k))
          return B;
      return -1;
    }
    function Ot(f, k, B) {
      var V = k(f);
      return ut(f) ? V : me(V, B(f));
    }
    function Je(f) {
      return f == null ? f === void 0 ? T : a : Re && Re in Object(f) ? He(f) : Dt(f);
    }
    function It(f) {
      return De(f) && Je(f) == S;
    }
    function Mt(f, k, B, V, se) {
      return f === k ? !0 : f == null || k == null || !De(f) && !De(k) ? f !== f && k !== k : gn(f, k, B, V, Mt, se);
    }
    function gn(f, k, B, V, se, ne) {
      var ve = ut(f), de = ut(k), be = ve ? g : Me(f), ye = de ? g : Me(k);
      be = be == S ? o : be, ye = ye == S ? o : ye;
      var Se = be == o, Pe = ye == o, _e = be == ye;
      if (_e && st(f)) {
        if (!st(k))
          return !1;
        ve = !0, Se = !1;
      }
      if (_e && !Se)
        return ne || (ne = new Ie()), ve || Ht(f) ? Et(f, k, B, V, se, ne) : On(f, k, be, B, V, se, ne);
      if (!(B & y)) {
        var ke = Se && he.call(f, "__wrapped__"), Ae = Pe && he.call(k, "__wrapped__");
        if (ke || Ae) {
          var Ge = ke ? f.value() : f, ze = Ae ? k.value() : k;
          return ne || (ne = new Ie()), se(Ge, ze, B, V, ne);
        }
      }
      return _e ? (ne || (ne = new Ie()), En(f, k, B, V, se, ne)) : !1;
    }
    function mn(f) {
      if (!Ut(f) || Sn(f))
        return !1;
      var k = Ft(f) ? $t : j;
      return k.test(Ne(f));
    }
    function bn(f) {
      return De(f) && wt(f.length) && !!D[Je(f)];
    }
    function _n(f) {
      if (!kn(f))
        return Qe(f);
      var k = [];
      for (var B in Object(f))
        he.call(f, B) && B != "constructor" && k.push(B);
      return k;
    }
    function Et(f, k, B, V, se, ne) {
      var ve = B & y, de = f.length, be = k.length;
      if (de != be && !(ve && be > de))
        return !1;
      var ye = ne.get(f);
      if (ye && ne.get(k))
        return ye == k;
      var Se = -1, Pe = !0, _e = B & P ? new ot() : void 0;
      for (ne.set(f, k), ne.set(k, f); ++Se < de; ) {
        var ke = f[Se], Ae = k[Se];
        if (V)
          var Ge = ve ? V(Ae, ke, Se, k, f, ne) : V(ke, Ae, Se, f, k, ne);
        if (Ge !== void 0) {
          if (Ge)
            continue;
          Pe = !1;
          break;
        }
        if (_e) {
          if (!ge(k, function(ze, tt) {
            if (!J(_e, tt) && (ke === ze || se(ke, ze, B, V, ne)))
              return _e.push(tt);
          })) {
            Pe = !1;
            break;
          }
        } else if (!(ke === Ae || se(ke, Ae, B, V, ne))) {
          Pe = !1;
          break;
        }
      }
      return ne.delete(f), ne.delete(k), Pe;
    }
    function On(f, k, B, V, se, ne, ve) {
      switch (B) {
        case p:
          if (f.byteLength != k.byteLength || f.byteOffset != k.byteOffset)
            return !1;
          f = f.buffer, k = k.buffer;
        case d:
          return !(f.byteLength != k.byteLength || !ne(new Lt(f), new Lt(k)));
        case u:
        case i:
        case c:
          return Bt(+f, +k);
        case e:
          return f.name == k.name && f.message == k.message;
        case l:
        case _:
          return f == k + "";
        case s:
          var de = Q;
        case E:
          var be = V & y;
          if (de || (de = oe), f.size != k.size && !be)
            return !1;
          var ye = ve.get(f);
          if (ye)
            return ye == k;
          V |= P, ve.set(f, k);
          var Se = Et(de(f), de(k), V, se, ne, ve);
          return ve.delete(f), Se;
        case b:
          if (bt)
            return bt.call(f) == bt.call(k);
      }
      return !1;
    }
    function En(f, k, B, V, se, ne) {
      var ve = B & y, de = et(f), be = de.length, ye = et(k), Se = ye.length;
      if (be != Se && !ve)
        return !1;
      for (var Pe = be; Pe--; ) {
        var _e = de[Pe];
        if (!(ve ? _e in k : he.call(k, _e)))
          return !1;
      }
      var ke = ne.get(f);
      if (ke && ne.get(k))
        return ke == k;
      var Ae = !0;
      ne.set(f, k), ne.set(k, f);
      for (var Ge = ve; ++Pe < be; ) {
        _e = de[Pe];
        var ze = f[_e], tt = k[_e];
        if (V)
          var Mn = ve ? V(tt, ze, _e, k, f, ne) : V(ze, tt, _e, f, k, ne);
        if (!(Mn === void 0 ? ze === tt || se(ze, tt, B, V, ne) : Mn)) {
          Ae = !1;
          break;
        }
        Ge || (Ge = _e == "constructor");
      }
      if (Ae && !Ge) {
        var zt = f.constructor, Kt = k.constructor;
        zt != Kt && "constructor" in f && "constructor" in k && !(typeof zt == "function" && zt instanceof zt && typeof Kt == "function" && Kt instanceof Kt) && (Ae = !1);
      }
      return ne.delete(f), ne.delete(k), Ae;
    }
    function et(f) {
      return Ot(f, Tt, An);
    }
    function je(f, k) {
      var B = f.__data__;
      return Tn(k) ? B[typeof k == "string" ? "string" : "hash"] : B.map;
    }
    function Ue(f, k) {
      var B = ee(f, k);
      return mn(B) ? B : void 0;
    }
    function He(f) {
      var k = he.call(f, Re), B = f[Re];
      try {
        f[Re] = void 0;
        var V = !0;
      } catch {
      }
      var se = Pt.call(f);
      return V && (k ? f[Re] = B : delete f[Re]), se;
    }
    var An = it ? function(f) {
      return f == null ? [] : (f = Object(f), ce(it(f), function(k) {
        return rt.call(f, k);
      }));
    } : xn, Me = Je;
    (pt && Me(new pt(new ArrayBuffer(1))) != p || Xe && Me(new Xe()) != s || yt && Me(yt.resolve()) != r || gt && Me(new gt()) != E || mt && Me(new mt()) != m) && (Me = function(f) {
      var k = Je(f), B = k == o ? f.constructor : void 0, V = B ? Ne(B) : "";
      if (V)
        switch (V) {
          case qt:
            return p;
          case Fe:
            return s;
          case Vt:
            return r;
          case Zt:
            return E;
          case Wt:
            return m;
        }
      return k;
    });
    function wn(f, k) {
      return k = k ?? N, !!k && (typeof f == "number" || H.test(f)) && f > -1 && f % 1 == 0 && f < k;
    }
    function Tn(f) {
      var k = typeof f;
      return k == "string" || k == "number" || k == "symbol" || k == "boolean" ? f !== "__proto__" : f === null;
    }
    function Sn(f) {
      return !!qe && qe in f;
    }
    function kn(f) {
      var k = f && f.constructor, B = typeof k == "function" && k.prototype || Oe;
      return f === B;
    }
    function Dt(f) {
      return Pt.call(f);
    }
    function Ne(f) {
      if (f != null) {
        try {
          return We.call(f);
        } catch {
        }
        try {
          return f + "";
        } catch {
        }
      }
      return "";
    }
    function Bt(f, k) {
      return f === k || f !== f && k !== k;
    }
    var Ct = It(/* @__PURE__ */ (function() {
      return arguments;
    })()) ? It : function(f) {
      return De(f) && he.call(f, "callee") && !rt.call(f, "callee");
    }, ut = Array.isArray;
    function At(f) {
      return f != null && wt(f.length) && !Ft(f);
    }
    var st = vt || Pn;
    function Nn(f, k) {
      return Mt(f, k);
    }
    function Ft(f) {
      if (!Ut(f))
        return !1;
      var k = Je(f);
      return k == n || k == h || k == v || k == t;
    }
    function wt(f) {
      return typeof f == "number" && f > -1 && f % 1 == 0 && f <= N;
    }
    function Ut(f) {
      var k = typeof f;
      return f != null && (k == "object" || k == "function");
    }
    function De(f) {
      return f != null && typeof f == "object";
    }
    var Ht = fe ? W(fe) : bn;
    function Tt(f) {
      return At(f) ? yn(f) : _n(f);
    }
    function xn() {
      return [];
    }
    function Pn() {
      return !1;
    }
    X.exports = Nn;
  })(xt, xt.exports)), xt.exports;
}
var ft = {}, zn;
function gr() {
  if (zn) return ft;
  zn = 1;
  var X = ft && ft.__importDefault || function(y) {
    return y && y.__esModule ? y : { default: y };
  };
  Object.defineProperty(ft, "__esModule", { value: !0 });
  var re = X(Qn()), M = X(Xn()), O;
  return (function(y) {
    function P(v, u, i) {
      v === void 0 && (v = {}), u === void 0 && (u = {}), typeof v != "object" && (v = {}), typeof u != "object" && (u = {});
      var e = re.default(u);
      i || (e = Object.keys(e).reduce(function(h, s) {
        return e[s] != null && (h[s] = e[s]), h;
      }, {}));
      for (var n in v)
        v[n] !== void 0 && u[n] === void 0 && (e[n] = v[n]);
      return Object.keys(e).length > 0 ? e : void 0;
    }
    y.compose = P;
    function N(v, u) {
      v === void 0 && (v = {}), u === void 0 && (u = {}), typeof v != "object" && (v = {}), typeof u != "object" && (u = {});
      var i = Object.keys(v).concat(Object.keys(u)).reduce(function(e, n) {
        return M.default(v[n], u[n]) || (e[n] = u[n] === void 0 ? null : u[n]), e;
      }, {});
      return Object.keys(i).length > 0 ? i : void 0;
    }
    y.diff = N;
    function S(v, u) {
      v === void 0 && (v = {}), u === void 0 && (u = {}), v = v || {};
      var i = Object.keys(u).reduce(function(e, n) {
        return u[n] !== v[n] && v[n] !== void 0 && (e[n] = u[n]), e;
      }, {});
      return Object.keys(v).reduce(function(e, n) {
        return v[n] !== u[n] && u[n] === void 0 && (e[n] = null), e;
      }, i);
    }
    y.invert = S;
    function g(v, u, i) {
      if (i === void 0 && (i = !1), typeof v != "object")
        return u;
      if (typeof u == "object") {
        if (!i)
          return u;
        var e = Object.keys(u).reduce(function(n, h) {
          return v[h] === void 0 && (n[h] = u[h]), n;
        }, {});
        return Object.keys(e).length > 0 ? e : void 0;
      }
    }
    y.transform = g;
  })(O || (O = {})), ft.default = O, ft;
}
var ct = {}, ht = {}, Kn;
function mr() {
  if (Kn) return ht;
  Kn = 1;
  var X = ht && ht.__importDefault || function(O) {
    return O && O.__esModule ? O : { default: O };
  };
  Object.defineProperty(ht, "__esModule", { value: !0 });
  var re = X(Jn()), M = (
    /** @class */
    (function() {
      function O(y) {
        this.ops = y, this.index = 0, this.offset = 0;
      }
      return O.prototype.hasNext = function() {
        return this.peekLength() < 1 / 0;
      }, O.prototype.next = function(y) {
        y || (y = 1 / 0);
        var P = this.ops[this.index];
        if (P) {
          var N = this.offset, S = re.default.length(P);
          if (y >= S - N ? (y = S - N, this.index += 1, this.offset = 0) : this.offset += y, typeof P.delete == "number")
            return { delete: y };
          var g = {};
          return P.attributes && (g.attributes = P.attributes), typeof P.retain == "number" ? g.retain = y : typeof P.insert == "string" ? g.insert = P.insert.substr(N, y) : g.insert = P.insert, g;
        } else
          return { retain: 1 / 0 };
      }, O.prototype.peek = function() {
        return this.ops[this.index];
      }, O.prototype.peekLength = function() {
        return this.ops[this.index] ? re.default.length(this.ops[this.index]) - this.offset : 1 / 0;
      }, O.prototype.peekType = function() {
        return this.ops[this.index] ? typeof this.ops[this.index].delete == "number" ? "delete" : typeof this.ops[this.index].retain == "number" ? "retain" : "insert" : "retain";
      }, O.prototype.rest = function() {
        if (this.hasNext()) {
          if (this.offset === 0)
            return this.ops.slice(this.index);
          var y = this.offset, P = this.index, N = this.next(), S = this.ops.slice(this.index);
          return this.offset = y, this.index = P, [N].concat(S);
        } else return [];
      }, O;
    })()
  );
  return ht.default = M, ht;
}
var Gn;
function Jn() {
  if (Gn) return ct;
  Gn = 1;
  var X = ct && ct.__importDefault || function(O) {
    return O && O.__esModule ? O : { default: O };
  };
  Object.defineProperty(ct, "__esModule", { value: !0 });
  var re = X(mr()), M;
  return (function(O) {
    function y(N) {
      return new re.default(N);
    }
    O.iterator = y;
    function P(N) {
      return typeof N.delete == "number" ? N.delete : typeof N.retain == "number" ? N.retain : typeof N.insert == "string" ? N.insert.length : 1;
    }
    O.length = P;
  })(M || (M = {})), ct.default = M, ct;
}
var kt, $n;
function br() {
  if ($n) return kt;
  $n = 1;
  var X = kt && kt.__importDefault || function(g) {
    return g && g.__esModule ? g : { default: g };
  }, re = X(yr()), M = X(Qn()), O = X(Xn()), y = X(gr()), P = X(Jn()), N = "\0", S = (
    /** @class */
    (function() {
      function g(v) {
        Array.isArray(v) ? this.ops = v : v != null && Array.isArray(v.ops) ? this.ops = v.ops : this.ops = [];
      }
      return g.prototype.insert = function(v, u) {
        var i = {};
        return typeof v == "string" && v.length === 0 ? this : (i.insert = v, u != null && typeof u == "object" && Object.keys(u).length > 0 && (i.attributes = u), this.push(i));
      }, g.prototype.delete = function(v) {
        return v <= 0 ? this : this.push({ delete: v });
      }, g.prototype.retain = function(v, u) {
        if (v <= 0)
          return this;
        var i = { retain: v };
        return u != null && typeof u == "object" && Object.keys(u).length > 0 && (i.attributes = u), this.push(i);
      }, g.prototype.push = function(v) {
        var u = this.ops.length, i = this.ops[u - 1];
        if (v = M.default(v), typeof i == "object") {
          if (typeof v.delete == "number" && typeof i.delete == "number")
            return this.ops[u - 1] = { delete: i.delete + v.delete }, this;
          if (typeof i.delete == "number" && v.insert != null && (u -= 1, i = this.ops[u - 1], typeof i != "object"))
            return this.ops.unshift(v), this;
          if (O.default(v.attributes, i.attributes)) {
            if (typeof v.insert == "string" && typeof i.insert == "string")
              return this.ops[u - 1] = { insert: i.insert + v.insert }, typeof v.attributes == "object" && (this.ops[u - 1].attributes = v.attributes), this;
            if (typeof v.retain == "number" && typeof i.retain == "number")
              return this.ops[u - 1] = { retain: i.retain + v.retain }, typeof v.attributes == "object" && (this.ops[u - 1].attributes = v.attributes), this;
          }
        }
        return u === this.ops.length ? this.ops.push(v) : this.ops.splice(u, 0, v), this;
      }, g.prototype.chop = function() {
        var v = this.ops[this.ops.length - 1];
        return v && v.retain && !v.attributes && this.ops.pop(), this;
      }, g.prototype.filter = function(v) {
        return this.ops.filter(v);
      }, g.prototype.forEach = function(v) {
        this.ops.forEach(v);
      }, g.prototype.map = function(v) {
        return this.ops.map(v);
      }, g.prototype.partition = function(v) {
        var u = [], i = [];
        return this.forEach(function(e) {
          var n = v(e) ? u : i;
          n.push(e);
        }), [u, i];
      }, g.prototype.reduce = function(v, u) {
        return this.ops.reduce(v, u);
      }, g.prototype.changeLength = function() {
        return this.reduce(function(v, u) {
          return u.insert ? v + P.default.length(u) : u.delete ? v - u.delete : v;
        }, 0);
      }, g.prototype.length = function() {
        return this.reduce(function(v, u) {
          return v + P.default.length(u);
        }, 0);
      }, g.prototype.slice = function(v, u) {
        v === void 0 && (v = 0), u === void 0 && (u = 1 / 0);
        for (var i = [], e = P.default.iterator(this.ops), n = 0; n < u && e.hasNext(); ) {
          var h = void 0;
          n < v ? h = e.next(v - n) : (h = e.next(u - n), i.push(h)), n += P.default.length(h);
        }
        return new g(i);
      }, g.prototype.compose = function(v) {
        var u = P.default.iterator(this.ops), i = P.default.iterator(v.ops), e = [], n = i.peek();
        if (n != null && typeof n.retain == "number" && n.attributes == null) {
          for (var h = n.retain; u.peekType() === "insert" && u.peekLength() <= h; )
            h -= u.peekLength(), e.push(u.next());
          n.retain - h > 0 && i.next(n.retain - h);
        }
        for (var s = new g(e); u.hasNext() || i.hasNext(); )
          if (i.peekType() === "insert")
            s.push(i.next());
          else if (u.peekType() === "delete")
            s.push(u.next());
          else {
            var c = Math.min(u.peekLength(), i.peekLength()), a = u.next(c), o = i.next(c);
            if (typeof o.retain == "number") {
              var r = {};
              typeof a.retain == "number" ? r.retain = c : r.insert = a.insert;
              var t = y.default.compose(a.attributes, o.attributes, typeof a.retain == "number");
              if (t && (r.attributes = t), s.push(r), !i.hasNext() && O.default(s.ops[s.ops.length - 1], r)) {
                var l = new g(u.rest());
                return s.concat(l).chop();
              }
            } else typeof o.delete == "number" && typeof a.retain == "number" && s.push(o);
          }
        return s.chop();
      }, g.prototype.concat = function(v) {
        var u = new g(this.ops.slice());
        return v.ops.length > 0 && (u.push(v.ops[0]), u.ops = u.ops.concat(v.ops.slice(1))), u;
      }, g.prototype.diff = function(v, u) {
        if (this.ops === v.ops)
          return new g();
        var i = [this, v].map(function(c) {
          return c.map(function(a) {
            if (a.insert != null)
              return typeof a.insert == "string" ? a.insert : N;
            var o = c === v ? "on" : "with";
            throw new Error("diff() called " + o + " non-document");
          }).join("");
        }), e = new g(), n = re.default(i[0], i[1], u), h = P.default.iterator(this.ops), s = P.default.iterator(v.ops);
        return n.forEach(function(c) {
          for (var a = c[1].length; a > 0; ) {
            var o = 0;
            switch (c[0]) {
              case re.default.INSERT:
                o = Math.min(s.peekLength(), a), e.push(s.next(o));
                break;
              case re.default.DELETE:
                o = Math.min(a, h.peekLength()), h.next(o), e.delete(o);
                break;
              case re.default.EQUAL:
                o = Math.min(h.peekLength(), s.peekLength(), a);
                var r = h.next(o), t = s.next(o);
                O.default(r.insert, t.insert) ? e.retain(o, y.default.diff(r.attributes, t.attributes)) : e.push(t).delete(o);
                break;
            }
            a -= o;
          }
        }), e.chop();
      }, g.prototype.eachLine = function(v, u) {
        u === void 0 && (u = `
`);
        for (var i = P.default.iterator(this.ops), e = new g(), n = 0; i.hasNext(); ) {
          if (i.peekType() !== "insert")
            return;
          var h = i.peek(), s = P.default.length(h) - i.peekLength(), c = typeof h.insert == "string" ? h.insert.indexOf(u, s) - s : -1;
          if (c < 0)
            e.push(i.next());
          else if (c > 0)
            e.push(i.next(c));
          else {
            if (v(e, i.next(1).attributes || {}, n) === !1)
              return;
            n += 1, e = new g();
          }
        }
        e.length() > 0 && v(e, {}, n);
      }, g.prototype.invert = function(v) {
        var u = new g();
        return this.reduce(function(i, e) {
          if (e.insert)
            u.delete(P.default.length(e));
          else {
            if (e.retain && e.attributes == null)
              return u.retain(e.retain), i + e.retain;
            if (e.delete || e.retain && e.attributes) {
              var n = e.delete || e.retain, h = v.slice(i, i + n);
              return h.forEach(function(s) {
                e.delete ? u.push(s) : e.retain && e.attributes && u.retain(P.default.length(s), y.default.invert(e.attributes, s.attributes));
              }), i + n;
            }
          }
          return i;
        }, 0), u.chop();
      }, g.prototype.transform = function(v, u) {
        if (u === void 0 && (u = !1), u = !!u, typeof v == "number")
          return this.transformPosition(v, u);
        for (var i = v, e = P.default.iterator(this.ops), n = P.default.iterator(i.ops), h = new g(); e.hasNext() || n.hasNext(); )
          if (e.peekType() === "insert" && (u || n.peekType() !== "insert"))
            h.retain(P.default.length(e.next()));
          else if (n.peekType() === "insert")
            h.push(n.next());
          else {
            var s = Math.min(e.peekLength(), n.peekLength()), c = e.next(s), a = n.next(s);
            if (c.delete)
              continue;
            a.delete ? h.push(a) : h.retain(s, y.default.transform(c.attributes, a.attributes, u));
          }
        return h.chop();
      }, g.prototype.transformPosition = function(v, u) {
        u === void 0 && (u = !1), u = !!u;
        for (var i = P.default.iterator(this.ops), e = 0; i.hasNext() && e <= v; ) {
          var n = i.peekLength(), h = i.peekType();
          if (i.next(), h === "delete") {
            v -= Math.min(n, v - e);
            continue;
          } else h === "insert" && (e < v || !u) && (v += n);
          e += n;
        }
        return v;
      }, g.Op = P.default, g.AttributeMap = y.default, g;
    })()
  );
  return kt = S, kt;
}
var _r = br();
const Or = /* @__PURE__ */ Zn(_r);
const Vn = {
  essential: [
    [{ header: [1, 2, 3, 4, 5, 6, !1] }],
    ["bold", "italic", "underline"],
    [{ list: "ordered" }, { list: "bullet" }, { align: [] }],
    ["blockquote", "code-block", "link"],
    [{ color: [] }, "clean"]
  ],
  minimal: [
    [{ header: 1 }, { header: 2 }],
    ["bold", "italic", "underline"],
    [{ list: "ordered" }, { list: "bullet" }, { align: [] }]
  ],
  full: [
    ["bold", "italic", "underline", "strike"],
    ["blockquote", "code-block"],
    [{ header: 1 }, { header: 2 }],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ script: "sub" }, { script: "super" }],
    [{ indent: "-1" }, { indent: "+1" }],
    [{ direction: "rtl" }],
    [{ size: ["small", !1, "large", "huge"] }],
    [{ header: [1, 2, 3, 4, 5, 6, !1] }],
    [{ color: [] }, { background: [] }],
    [{ font: [] }],
    [{ align: [] }],
    ["link", "video", "image"],
    ["clean"]
    // remove formatting button
  ]
}, Er = Wn({
  name: "QuillEditor",
  inheritAttrs: !1,
  props: {
    content: {
      type: [String, Object]
    },
    contentType: {
      type: String,
      default: "delta",
      validator: (X) => ["delta", "html", "text"].includes(X)
    },
    enable: {
      type: Boolean,
      default: !0
    },
    readOnly: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      required: !1
    },
    theme: {
      type: String,
      default: "snow",
      validator: (X) => ["snow", "bubble", ""].includes(X)
    },
    toolbar: {
      type: [String, Array, Object],
      required: !1,
      validator: (X) => typeof X == "string" && X !== "" ? X.charAt(0) === "#" ? !0 : Object.keys(Vn).indexOf(X) !== -1 : !0
    },
    modules: {
      type: Object,
      required: !1
    },
    options: {
      type: Object,
      required: !1
    },
    globalOptions: {
      type: Object,
      required: !1
    }
  },
  emits: [
    "textChange",
    "selectionChange",
    "editorChange",
    "update:content",
    "focus",
    "blur",
    "ready"
  ],
  setup: (X, re) => {
    Yn(() => {
      P();
    }), tr(() => {
      M = null;
    });
    let M, O;
    const y = Ce(), P = () => {
      var d;
      if (y.value) {
        if (O = N(), X.modules)
          if (Array.isArray(X.modules))
            for (const p of X.modules)
              Rn.register(`modules/${p.name}`, p.module);
          else
            Rn.register(`modules/${X.modules.name}`, X.modules.module);
        M = new Rn(y.value, O), r(X.content), M.on("text-change", i), M.on("selection-change", n), M.on("editor-change", h), X.theme !== "bubble" && y.value.classList.remove("ql-bubble"), X.theme !== "snow" && y.value.classList.remove("ql-snow"), (d = M.getModule("toolbar")) === null || d === void 0 || d.container.addEventListener("mousedown", (p) => {
          p.preventDefault();
        }), re.emit("ready", M);
      }
    }, N = () => {
      const d = {};
      if (X.theme !== "" && (d.theme = X.theme), X.readOnly && (d.readOnly = X.readOnly), X.placeholder && (d.placeholder = X.placeholder), X.toolbar && X.toolbar !== "" && (d.modules = {
        toolbar: (() => {
          if (typeof X.toolbar == "object")
            return X.toolbar;
          if (typeof X.toolbar == "string")
            return X.toolbar.charAt(0) === "#" ? X.toolbar : Vn[X.toolbar];
        })()
      }), X.modules) {
        const p = (() => {
          var A, x;
          const I = {};
          if (Array.isArray(X.modules))
            for (const U of X.modules)
              I[U.name] = (A = U.options) !== null && A !== void 0 ? A : {};
          else
            I[X.modules.name] = (x = X.modules.options) !== null && x !== void 0 ? x : {};
          return I;
        })();
        d.modules = Object.assign({}, d.modules, p);
      }
      return Object.assign({}, X.globalOptions, X.options, d);
    }, S = (d) => typeof d == "object" && d ? d.slice() : d, g = (d) => Object.values(d.ops).some((p) => !p.retain || Object.keys(p).length !== 1);
    let v;
    const u = (d) => {
      if (typeof v == typeof d) {
        if (d === v)
          return !0;
        if (typeof d == "object" && d && typeof v == "object" && v)
          return !g(v.diff(d));
      }
      return !1;
    }, i = (d, p, A) => {
      v = S(o()), u(X.content) || re.emit("update:content", v), re.emit("textChange", { delta: d, oldContents: p, source: A });
    }, e = Ce(), n = (d, p, A) => {
      e.value = !!M?.hasFocus(), re.emit("selectionChange", { range: d, oldRange: p, source: A });
    };
    Ln(e, (d) => {
      d ? re.emit("focus", y) : re.emit("blur", y);
    });
    const h = (...d) => {
      d[0] === "text-change" && re.emit("editorChange", {
        name: d[0],
        delta: d[1],
        oldContents: d[2],
        source: d[3]
      }), d[0] === "selection-change" && re.emit("editorChange", {
        name: d[0],
        range: d[1],
        oldRange: d[2],
        source: d[3]
      });
    }, s = () => y.value, c = () => {
      var d;
      return (d = M?.getModule("toolbar")) === null || d === void 0 ? void 0 : d.container;
    }, a = () => {
      if (M)
        return M;
      throw `The quill editor hasn't been instantiated yet,
                  make sure to call this method when the editor ready
                  or use v-on:ready="onReady(quill)" event instead.`;
    }, o = (d, p) => X.contentType === "html" ? E() : X.contentType === "text" ? t(d, p) : M?.getContents(d, p), r = (d, p = "api") => {
      const A = d || (X.contentType === "delta" ? new Or() : "");
      X.contentType === "html" ? _(A) : X.contentType === "text" ? l(A, p) : M?.setContents(A, p), v = S(A);
    }, t = (d, p) => {
      var A;
      return (A = M?.getText(d, p)) !== null && A !== void 0 ? A : "";
    }, l = (d, p = "api") => {
      M?.setText(d, p);
    }, E = () => {
      var d;
      return (d = M?.root.innerHTML) !== null && d !== void 0 ? d : "";
    }, _ = (d) => {
      M && (M.root.innerHTML = d);
    }, b = (d, p = "api") => {
      const A = M?.clipboard.convert(d);
      A && M?.setContents(A, p);
    }, T = () => {
      M?.focus();
    }, m = () => {
      Dn(() => {
        var d;
        !re.slots.toolbar && M && ((d = M.getModule("toolbar")) === null || d === void 0 || d.container.remove()), P();
      });
    };
    return Ln(() => X.content, (d) => {
      if (!M || !d || u(d))
        return;
      const p = M.getSelection();
      p && Dn(() => M?.setSelection(p)), r(d);
    }, { deep: !0 }), Ln(() => X.enable, (d) => {
      M && M.enable(d);
    }), {
      editor: y,
      getEditor: s,
      getToolbar: c,
      getQuill: a,
      getContents: o,
      setContents: r,
      getHTML: E,
      setHTML: _,
      pasteHTML: b,
      focus: T,
      getText: t,
      setText: l,
      reinit: m
    };
  },
  render() {
    var X, re;
    return [
      (re = (X = this.$slots).toolbar) === null || re === void 0 ? void 0 : re.call(X),
      er("div", { ref: "editor", ...this.$attrs })
    ];
  }
}), Ar = { class: "d-flex justify-content-between align-items-center mb-3" }, wr = ["disabled"], Tr = { key: 0 }, Sr = { key: 1 }, kr = {
  key: 0,
  class: "text-center py-4"
}, Nr = {
  key: 1,
  class: "alert alert-danger"
}, xr = { class: "mb-3" }, Pr = { class: "form-check" }, Lr = ["disabled"], qr = { class: "mb-3" }, Rr = ["disabled"], jr = { key: 0 }, Ir = { key: 1 }, Dr = /* @__PURE__ */ Wn({
  __name: "SystemSettingsView",
  setup(X) {
    const M = nr("https://payments.crank-fit.com/api/graphql/"), O = hr(M), y = ur(), P = Ce(!0), N = Ce(""), S = Ce(!1);
    Yn(async () => {
      await O.fetchSettings(), O.settings.value && (P.value = O.settings.value.sendSuccessfulPurchaseEmail, N.value = O.settings.value.textBottomIndexPage || "");
    });
    async function g() {
      await O.updateSettings(P.value, N.value || null) ? y.success("System settings have been updated successfully") : y.error("Failed to update settings");
    }
    async function v() {
      S.value = !0, await O.clearCache() ? y.success("The cache has been cleared successfully") : y.error("Failed to clear cache"), S.value = !1;
    }
    return (u, i) => (Ve(), $e("div", null, [
      Le("div", Ar, [
        i[3] || (i[3] = Le("h4", null, "System Settings", -1)),
        Le("button", {
          class: "btn btn-primary",
          onClick: v,
          disabled: S.value || Be(O).isSaving.value
        }, [
          S.value ? (Ve(), $e("span", Tr, [...i[2] || (i[2] = [
            Le("span", {
              class: "spinner-border spinner-border-sm",
              role: "status"
            }, null, -1),
            Bn(" Clearing... ", -1)
          ])])) : (Ve(), $e("span", Sr, "Reset Cache"))
        ], 8, wr)
      ]),
      Be(O).isLoading.value ? (Ve(), $e("div", kr, [...i[4] || (i[4] = [
        Le("div", {
          class: "spinner-border",
          role: "status"
        }, [
          Le("span", { class: "visually-hidden" }, "Loading...")
        ], -1)
      ])])) : qn("", !0),
      Be(O).hasError.value ? (Ve(), $e("div", Nr, rr(Be(O).errorMessage.value), 1)) : qn("", !0),
      !Be(O).isLoading.value && Be(O).settings.value ? (Ve(), $e("form", {
        key: 2,
        onSubmit: ir(g, ["prevent"])
      }, [
        Le("div", xr, [
          Le("div", Pr, [
            or(Le("input", {
              type: "checkbox",
              class: "form-check-input",
              id: "sendEmail",
              "onUpdate:modelValue": i[0] || (i[0] = (e) => P.value = e),
              disabled: Be(O).isSaving.value
            }, null, 8, Lr), [
              [ar, P.value]
            ]),
            i[5] || (i[5] = Le("label", {
              class: "form-check-label",
              for: "sendEmail"
            }, " Send successful purchase email ", -1))
          ])
        ]),
        Le("div", qr, [
          i[6] || (i[6] = Le("label", null, "Text bottom index page", -1)),
          lr(Be(Er), {
            content: N.value,
            "onUpdate:content": i[1] || (i[1] = (e) => N.value = e),
            "content-type": "html",
            theme: "snow",
            toolbar: [
              ["bold", "italic", "underline", "strike"],
              [{ list: "ordered" }, { list: "bullet" }],
              [{ header: [1, 2, 3, !1] }],
              ["link"],
              ["clean"]
            ]
          }, null, 8, ["content"])
        ]),
        Le("button", {
          type: "submit",
          class: "btn btn-dark",
          disabled: Be(O).isSaving.value
        }, [
          Be(O).isSaving.value ? (Ve(), $e("span", jr, [...i[7] || (i[7] = [
            Le("span", {
              class: "spinner-border spinner-border-sm",
              role: "status"
            }, null, -1),
            Bn(" Saving... ", -1)
          ])])) : (Ve(), $e("span", Ir, "Save Settings"))
        ], 8, Rr)
      ], 32)) : qn("", !0)
    ]));
  }
});
export {
  Dr as default
};
