import { ac as y, j as f, aa as h, d as w, D as N, m as k, G as L, E as M, c as l, a as t, e as o, y as E, i as q, as as x, h as m, F as A, f as F, C, o as i, t as v, O as V } from "./index-BOHbbpdR.js";
const T = h`
  query MindbodyStaffs($site: SiteEnum!) {
    mindbodyStaffs(site: $site) {
      id
      firstName
      lastName
      email
    }
  }
`, U = h`
  mutation SyncAllMindbodyStaff($site: SiteEnum!) {
    syncAllMindbodyStaff(site: $site)
  }
`, $ = (S) => {
  const b = f([]), d = f(!1), e = f(!1), n = f(!1);
  async function p(s) {
    d.value = !0, n.value = !1;
    try {
      const { data: r } = await S.query({
        query: T,
        variables: { site: s },
        fetchPolicy: "network-only"
      });
      b.value = r.mindbodyStaffs;
    } catch {
      n.value = !0;
    } finally {
      d.value = !1;
    }
  }
  async function c(s) {
    e.value = !0, n.value = !1;
    try {
      return await S.mutate({
        mutation: U,
        variables: { site: s }
      }), !0;
    } catch {
      return n.value = !0, !1;
    } finally {
      e.value = !1;
    }
  }
  return {
    staffList: y(b),
    isLoading: y(d),
    isSyncing: y(e),
    hasError: y(n),
    fetchStaff: p,
    syncStaff: c
  };
}, B = { class: "d-flex justify-content-between align-items-center mb-2" }, D = ["disabled"], j = { key: 0 }, I = { key: 1 }, O = { class: "row mb-3" }, Y = { class: "col-md-4 col-sm-6 col-12" }, z = {
  key: 0,
  class: "text-center py-4"
}, G = {
  key: 1,
  class: "alert alert-danger"
}, P = {
  key: 2,
  class: "table table-striped table-sm"
}, Q = { key: 0 }, H = /* @__PURE__ */ w({
  __name: "MindbodyStaffView",
  setup(S) {
    const d = N("https://payments.crank-fit.com/api/graphql/"), e = $(d), { sites: n, fetchSites: p } = V(d), c = C(), s = f(k().site || null);
    async function r() {
      s.value && await e.fetchStaff(s.value);
    }
    async function g() {
      if (!s.value) return;
      await e.syncStaff(s.value) ? (c.success("Staff synchronized successfully from Mindbody"), await r()) : c.error("Failed to sync staff");
    }
    return L(s, r), M(async () => {
      await p(), !s.value && n.value.length > 0 && (s.value = n.value[0].code), await r();
    }), (_, a) => (i(), l("div", null, [
      t("div", B, [
        a[2] || (a[2] = t("h4", null, "Mindbody Staff", -1)),
        t("button", {
          class: "btn btn-primary",
          onClick: g,
          disabled: o(e).isSyncing.value
        }, [
          o(e).isSyncing.value ? (i(), l("span", j, [...a[1] || (a[1] = [
            t("span", {
              class: "spinner-border spinner-border-sm",
              role: "status"
            }, null, -1),
            E(" Syncing... ", -1)
          ])])) : (i(), l("span", I, "Sync from Mindbody"))
        ], 8, D)
      ]),
      t("div", O, [
        t("div", Y, [
          q(x, {
            "model-value": s.value,
            "onUpdate:modelValue": a[0] || (a[0] = (u) => s.value = u),
            sites: o(n),
            "is-loading": !1
          }, null, 8, ["model-value", "sites"])
        ])
      ]),
      o(e).isLoading.value ? (i(), l("div", z, [...a[3] || (a[3] = [
        t("div", {
          class: "spinner-border",
          role: "status"
        }, null, -1)
      ])])) : m("", !0),
      o(e).hasError.value ? (i(), l("div", G, "Failed to load staff.")) : m("", !0),
      o(e).isLoading.value ? m("", !0) : (i(), l("table", P, [
        a[5] || (a[5] = t("thead", null, [
          t("tr", null, [
            t("th", null, "ID"),
            t("th", null, "First Name"),
            t("th", null, "Last Name"),
            t("th", null, "Email")
          ])
        ], -1)),
        t("tbody", null, [
          o(e).staffList.value.length === 0 ? (i(), l("tr", Q, [...a[4] || (a[4] = [
            t("td", {
              colspan: "4",
              class: "text-center text-muted py-3"
            }, "No staff found", -1)
          ])])) : m("", !0),
          (i(!0), l(A, null, F(o(e).staffList.value, (u) => (i(), l("tr", {
            key: u.id
          }, [
            t("td", null, v(u.id), 1),
            t("td", null, v(u.firstName), 1),
            t("td", null, v(u.lastName), 1),
            t("td", null, v(u.email || "-"), 1)
          ]))), 128))
        ])
      ]))
    ]));
  }
});
export {
  H as default
};
