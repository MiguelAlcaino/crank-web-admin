import { d as w, c as l, a as s, x as _, e as m, w as h, b as c, g as p, t as g, h as y, y as k, j as b, r as x, z as S, o as n, A as f, l as A, B as V, s as C } from "./index-BOHbbpdR.js";
import { u as D } from "./themeStore-Sc4rqJtS.js";
const T = { class: "login-container d-flex align-items-center justify-content-center min-vh-100 position-relative" }, E = ["title"], U = {
  class: "card shadow-sm",
  style: { width: "100%", "max-width": "400px" }
}, q = { class: "card-body p-4" }, B = { class: "mb-3" }, L = ["disabled"], M = { class: "mb-3" }, N = ["disabled"], R = {
  key: 0,
  class: "alert alert-danger py-2 mb-3",
  role: "alert"
}, I = ["disabled"], P = { key: 0 }, j = { key: 1 }, z = /* @__PURE__ */ w({
  __name: "AdminLoginView",
  setup($) {
    const d = D(), u = S(), a = b(!1), o = b(""), t = x({
      email: "",
      password: ""
    });
    async function v() {
      if (!t.email || !t.password) {
        o.value = "Email and password are required";
        return;
      }
      a.value = !0, o.value = "";
      try {
        const e = await f.post(
          "https://payments.crank-fit.com/api/admin_login_check",
          {
            email: t.email,
            password: t.password
          },
          { withCredentials: !0 }
        );
        A().setSession(e.data.token), V.startRefreshTokenTimer();
        const r = u.currentRoute.value.query.redirect;
        await u.push(r || { name: "admin_dashboard" });
      } catch (i) {
        f.isAxiosError(i) && i.response?.status === 401 ? o.value = "Invalid email or password" : o.value = "An error occurred. Please try again.";
      } finally {
        a.value = !1;
      }
    }
    return (i, e) => (n(), l("div", T, [
      s("button", {
        class: "btn btn-link theme-toggle",
        onClick: e[0] || (e[0] = (r) => m(d).toggleTheme()),
        title: m(d).isDark ? "Light Mode" : "Dark Mode"
      }, [
        s("i", {
          class: _(m(d).isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill")
        }, null, 2)
      ], 8, E),
      s("div", U, [
        s("div", q, [
          e[6] || (e[6] = s("h4", { class: "card-title text-center mb-4" }, "CRANK Admin", -1)),
          s("form", {
            onSubmit: h(v, ["prevent"]),
            autocomplete: "on"
          }, [
            s("div", B, [
              e[3] || (e[3] = s("label", {
                for: "email",
                class: "form-label"
              }, "Email / Username", -1)),
              c(s("input", {
                type: "text",
                "onUpdate:modelValue": e[1] || (e[1] = (r) => t.email = r),
                class: "form-control",
                id: "email",
                placeholder: "admin@example.com",
                autocomplete: "email",
                required: "",
                disabled: a.value
              }, null, 8, L), [
                [p, t.email]
              ])
            ]),
            s("div", M, [
              e[4] || (e[4] = s("label", {
                for: "password",
                class: "form-label"
              }, "Password", -1)),
              c(s("input", {
                type: "password",
                "onUpdate:modelValue": e[2] || (e[2] = (r) => t.password = r),
                class: "form-control",
                id: "password",
                placeholder: "Password",
                autocomplete: "current-password",
                required: "",
                disabled: a.value
              }, null, 8, N), [
                [p, t.password]
              ])
            ]),
            o.value ? (n(), l("div", R, g(o.value), 1)) : y("", !0),
            s("button", {
              type: "submit",
              class: "btn btn-dark w-100",
              disabled: a.value
            }, [
              a.value ? (n(), l("span", P, [...e[5] || (e[5] = [
                s("span", {
                  class: "spinner-border spinner-border-sm",
                  role: "status",
                  "aria-hidden": "true"
                }, null, -1),
                k(" Signing in... ", -1)
              ])])) : (n(), l("span", j, "Sign In"))
            ], 8, I)
          ], 32)
        ])
      ])
    ]));
  }
}), G = /* @__PURE__ */ C(z, [["__scopeId", "data-v-02f8e1ac"]]);
export {
  G as default
};
