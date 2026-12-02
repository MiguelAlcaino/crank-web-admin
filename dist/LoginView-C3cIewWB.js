import { d as g, r as y, S as l, u as S, o as a, c as i, a as e, w as x, b as d, v as q, e as n, F as u, f as m, t as _, g as V, h as $, i as D, _ as L, j as f, k as T, l as M, m as A, n as B, p as v, q as p, s as E } from "./index-K5ttBSFJ.js";
const N = { class: "d-flex justify-content-center h-100" }, j = { class: "card" }, C = { class: "card-body mt-5" }, F = { class: "form-row" }, I = { class: "col-md-12 mb-3" }, U = ["value"], z = ["value"], G = ["value"], H = { class: "form-row" }, J = { class: "col-md-12 mb-3" }, K = {
  key: 0,
  class: "form-text",
  style: { color: "red" }
}, O = { class: "row" }, P = { class: "col-md-12 mb-3" }, Q = /* @__PURE__ */ g({
  __name: "LoginView",
  setup(R) {
    const c = f(!1), h = f("dubai"), o = y({
      location: l.Dubai,
      token: ""
    }), b = T(() => ({
      location: {
        required: v.withMessage("Location is required", p)
      },
      token: {
        required: v.withMessage("Token is required", p)
      }
    })), r = S(b, o);
    async function k() {
      await r.value.$validate() && (c.value = !1, M().setSession(o.token), A().setSite(h.value), await B.push({ name: "home" }));
    }
    return (w, t) => (a(), i("div", N, [
      e("div", j, [
        e("div", C, [
          e("form", {
            onSubmit: x(k, ["prevent"]),
            autocomplete: "off"
          }, [
            e("div", F, [
              e("div", I, [
                d(e("select", {
                  class: "form-select",
                  "onUpdate:modelValue": t[0] || (t[0] = (s) => o.location = s),
                  required: ""
                }, [
                  e("option", {
                    value: n(l).Dubai
                  }, "Dubai", 8, U),
                  e("option", {
                    value: n(l).AbuDhabi
                  }, "Abu Dhabi", 8, z),
                  e("option", {
                    value: n(l).TownSquare
                  }, "Town Square", 8, G)
                ], 512), [
                  [q, o.location]
                ]),
                (a(!0), i(u, null, m(n(r).location.$errors, (s) => (a(), i("small", {
                  key: s.$uid,
                  class: "form-text",
                  style: { color: "red" }
                }, _(s.$message), 1))), 128))
              ])
            ]),
            e("div", H, [
              e("div", J, [
                t[2] || (t[2] = e("label", {
                  for: "token",
                  class: "input-label"
                }, "Token *", -1)),
                d(e("textarea", {
                  type: "text",
                  "onUpdate:modelValue": t[1] || (t[1] = (s) => o.token = s),
                  class: "form-control",
                  id: "token",
                  rows: "6",
                  placeholder: "Token",
                  required: ""
                }, null, 512), [
                  [V, o.token]
                ]),
                (a(!0), i(u, null, m(n(r).token.$errors, (s) => (a(), i("small", {
                  key: s.$uid,
                  class: "form-text",
                  style: { color: "red" }
                }, _(s.$message), 1))), 128))
              ])
            ]),
            c.value ? (a(), i("small", K, " Incorrect Login ")) : $("", !0),
            e("div", O, [
              e("div", P, [
                D(L, {
                  class: "",
                  type: "submit",
                  text: "Login"
                })
              ])
            ])
          ], 32)
        ])
      ])
    ]));
  }
}), X = /* @__PURE__ */ E(Q, [["__scopeId", "data-v-8f4056b4"]]);
export {
  X as default
};
