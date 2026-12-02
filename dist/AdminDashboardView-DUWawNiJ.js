import { d as p, c as x, a as t, t as v, e, N as d, h as n, H as r, k as m, J as b, o as a, L as c, M as l, B as u, R as f } from "./index-BOHbbpdR.js";
const y = { class: "text-muted" }, k = { class: "row mt-4" }, C = { class: "col-md-4 mb-3" }, g = { class: "col-md-4 mb-3" }, h = { class: "col-md-4 mb-3" }, L = /* @__PURE__ */ p({
  __name: "AdminDashboardView",
  setup(R) {
    const _ = m(() => u.getUser()), i = m(() => u.userHasRole(f.ROLE_SUPER_ADMIN));
    return (A, s) => {
      const o = b("RouterLink");
      return a(), x("div", null, [
        s[3] || (s[3] = t("h4", null, "Admin Dashboard", -1)),
        t("p", y, "Welcome, " + v(_.value?.username), 1),
        t("div", k, [
          t("div", C, [
            i.value && e(c)(e(l).Transactions) ? (a(), d(o, {
              key: 0,
              to: { name: "admin_transactions" },
              class: "card text-decoration-none"
            }, {
              default: r(() => [...s[0] || (s[0] = [
                t("div", { class: "card-body" }, [
                  t("h6", { class: "card-title text-body" }, "Transactions"),
                  t("p", { class: "card-text text-muted small" }, "View and manage payment transactions")
                ], -1)
              ])]),
              _: 1
            })) : n("", !0)
          ]),
          t("div", g, [
            e(c)(e(l).CustomersList) ? (a(), d(o, {
              key: 0,
              to: { name: "admin_customers" },
              class: "card text-decoration-none"
            }, {
              default: r(() => [...s[1] || (s[1] = [
                t("div", { class: "card-body" }, [
                  t("h6", { class: "card-title text-body" }, "Clients"),
                  t("p", { class: "card-text text-muted small" }, "Manage customer accounts")
                ], -1)
              ])]),
              _: 1
            })) : n("", !0)
          ]),
          t("div", h, [
            i.value && e(c)(e(l).GiftCards) ? (a(), d(o, {
              key: 0,
              to: { name: "admin_gift_cards" },
              class: "card text-decoration-none"
            }, {
              default: r(() => [...s[2] || (s[2] = [
                t("div", { class: "card-body" }, [
                  t("h6", { class: "card-title text-body" }, "Gift Cards"),
                  t("p", { class: "card-text text-muted small" }, "Manage gift card products")
                ], -1)
              ])]),
              _: 1
            })) : n("", !0)
          ])
        ])
      ]);
    };
  }
});
export {
  L as default
};
