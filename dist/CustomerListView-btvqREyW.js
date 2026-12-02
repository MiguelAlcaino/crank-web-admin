import { ac as E, j as i, aa as j, d as A, N as L, o as l, ao as H, D as Y, L as z, M as J, E as Q, c as o, a as t, i as P, H as G, b as k, g as x, t as r, w as K, e as n, h as y, F as S, f as U, a9 as W, k as F, J as X, z as Z, y as tt } from "./index-BOHbbpdR.js";
import { _ as et, c as at } from "./AdminExportButton.vue_vue_type_script_setup_true_lang-DnZWoLSi.js";
const st = j`
  query AdminCustomers($params: AdminCustomersParams, $pagination: PaginationInput) {
    customers(params: $params, pagination: $pagination) {
      items {
        id
        user {
          firstName
          lastName
          email
          phone
          isMobilePhoneVerified
          siteUsers {
            site
            externalUserId
          }
        }
      }
      totalCount
      page
      limit
    }
  }
`, lt = (D) => {
  const b = i(null), u = i(!1), s = i(!1);
  async function g(p) {
    u.value = !0, s.value = !1;
    try {
      const { page: d, limit: m, ...c } = p, { data: v } = await D.query({
        query: st,
        variables: {
          params: Object.keys(c).length > 0 ? c : void 0,
          pagination: d || m ? { page: d, limit: m } : void 0
        },
        fetchPolicy: "network-only"
      });
      b.value = v.customers;
    } catch {
      s.value = !0;
    } finally {
      u.value = !1;
    }
  }
  return {
    result: E(b),
    isLoading: E(u),
    hasError: E(s),
    fetchCustomers: g
  };
}, ot = /* @__PURE__ */ A({
  __name: "ExportCustomerVodButton",
  props: {
    apolloClient: {},
    params: {}
  },
  setup(D) {
    const b = D;
    async function u() {
      const { data: s } = await b.apolloClient.mutate({
        mutation: H,
        variables: { params: at(b.params) }
      });
      return s?.exportCustomerVod;
    }
    return (s, g) => (l(), L(et, {
      text: "Export VOD list",
      "run-export": u
    }));
  }
}), nt = { class: "d-flex justify-content-between align-items-center mb-3" }, rt = { class: "input-group" }, it = {
  key: 0,
  class: "mb-3"
}, ut = {
  key: 1,
  class: "card mb-3"
}, dt = { class: "card-body" }, mt = { class: "row" }, ct = { class: "col-md-3" }, pt = { class: "col-md-3" }, vt = { class: "col-md-3" }, bt = { class: "col-md-3" }, ft = {
  key: 2,
  class: "text-center py-4"
}, yt = {
  key: 3,
  class: "alert alert-danger"
}, gt = { key: 4 }, Ct = { class: "text-muted small" }, _t = { class: "table table-striped table-sm" }, ht = {
  key: 0,
  class: "badge text-bg-success"
}, kt = {
  key: 1,
  class: "badge text-bg-secondary"
}, xt = ["title"], Dt = ["onClick"], Vt = ["onClick"], w = 50, Nt = /* @__PURE__ */ A({
  __name: "CustomerListView",
  setup(D) {
    const u = Y("https://payments.crank-fit.com/api/graphql/"), s = lt(u), g = Z(), p = i(""), d = i(!1), m = i(""), c = i(""), v = i(""), C = i(""), _ = i(1), M = z(J.CustomerVodExport), $ = F(() => ({
      search: p.value,
      registrationStartDate: m.value,
      registrationEndDate: c.value,
      vodStartDate: v.value,
      vodEndDate: C.value
    })), q = F(() => s.result.value ? Math.ceil(s.result.value.totalCount / w) : 1);
    async function V() {
      await s.fetchCustomers({
        search: p.value || void 0,
        registrationStartDate: m.value || void 0,
        registrationEndDate: c.value || void 0,
        vodStartDate: v.value || void 0,
        vodEndDate: C.value || void 0,
        page: _.value,
        limit: w
      });
    }
    async function N() {
      _.value = 1, await V();
    }
    async function R() {
      p.value = "", m.value = "", c.value = "", v.value = "", C.value = "", _.value = 1, await V();
    }
    async function B(f) {
      _.value = f, await V();
    }
    function I(f) {
      g.push({ name: "admin_customer_profile", params: { id: f } });
    }
    function T(f) {
      g.push({ name: "admin_customer_edit", params: { id: f } });
    }
    return Q(V), (f, e) => {
      const O = X("RouterLink");
      return l(), o("div", null, [
        t("div", nt, [
          e[7] || (e[7] = t("h4", null, "Clients", -1)),
          P(O, {
            to: { name: "admin_customer_create" },
            class: "btn btn-primary"
          }, {
            default: G(() => [...e[6] || (e[6] = [
              tt(" + New Customer ", -1)
            ])]),
            _: 1
          })
        ]),
        t("form", {
          onSubmit: K(N, ["prevent"]),
          class: "mb-3"
        }, [
          t("div", rt, [
            k(t("input", {
              type: "text",
              "onUpdate:modelValue": e[0] || (e[0] = (a) => p.value = a),
              class: "form-control",
              placeholder: "Search by name, email, or phone..."
            }, null, 512), [
              [x, p.value]
            ]),
            e[8] || (e[8] = t("button", {
              type: "submit",
              class: "btn btn-primary"
            }, "Search", -1)),
            t("button", {
              type: "button",
              class: "btn btn-outline-secondary",
              onClick: e[1] || (e[1] = (a) => d.value = !d.value)
            }, r(d.value ? "Hide Filters" : "Filters"), 1)
          ])
        ], 32),
        n(M) ? (l(), o("div", it, [
          P(ot, {
            "apollo-client": n(u),
            params: $.value
          }, null, 8, ["apollo-client", "params"])
        ])) : y("", !0),
        d.value ? (l(), o("div", ut, [
          t("div", dt, [
            t("div", mt, [
              t("div", ct, [
                e[9] || (e[9] = t("label", { class: "small" }, "Registration From", -1)),
                k(t("input", {
                  type: "date",
                  "onUpdate:modelValue": e[2] || (e[2] = (a) => m.value = a),
                  class: "form-control form-control-sm"
                }, null, 512), [
                  [x, m.value]
                ])
              ]),
              t("div", pt, [
                e[10] || (e[10] = t("label", { class: "small" }, "Registration To", -1)),
                k(t("input", {
                  type: "date",
                  "onUpdate:modelValue": e[3] || (e[3] = (a) => c.value = a),
                  class: "form-control form-control-sm"
                }, null, 512), [
                  [x, c.value]
                ])
              ]),
              t("div", vt, [
                e[11] || (e[11] = t("label", { class: "small" }, "VOD From", -1)),
                k(t("input", {
                  type: "date",
                  "onUpdate:modelValue": e[4] || (e[4] = (a) => v.value = a),
                  class: "form-control form-control-sm"
                }, null, 512), [
                  [x, v.value]
                ])
              ]),
              t("div", bt, [
                e[12] || (e[12] = t("label", { class: "small" }, "VOD To", -1)),
                k(t("input", {
                  type: "date",
                  "onUpdate:modelValue": e[5] || (e[5] = (a) => C.value = a),
                  class: "form-control form-control-sm"
                }, null, 512), [
                  [x, C.value]
                ])
              ])
            ]),
            t("div", { class: "mt-2" }, [
              t("button", {
                class: "btn btn-primary btn-sm me-2",
                onClick: N
              }, "Apply"),
              t("button", {
                class: "btn btn-outline-secondary btn-sm",
                onClick: R
              }, "Clear")
            ])
          ])
        ])) : y("", !0),
        n(s).isLoading.value ? (l(), o("div", ft, [...e[13] || (e[13] = [
          t("div", {
            class: "spinner-border",
            role: "status"
          }, [
            t("span", { class: "visually-hidden" }, "Loading...")
          ], -1)
        ])])) : y("", !0),
        n(s).hasError.value ? (l(), o("div", yt, " Failed to load customers. ")) : y("", !0),
        n(s).result.value && !n(s).isLoading.value ? (l(), o("div", gt, [
          t("p", Ct, r(n(s).result.value.totalCount) + " customers found (page " + r(n(s).result.value.page) + " of " + r(q.value) + ") ", 1),
          t("table", _t, [
            e[14] || (e[14] = t("thead", null, [
              t("tr", null, [
                t("th", null, "ID"),
                t("th", null, "Name"),
                t("th", null, "Email"),
                t("th", null, "Phone"),
                t("th", null, "Phone Verified"),
                t("th", null, "Sites"),
                t("th", null, "Actions")
              ])
            ], -1)),
            t("tbody", null, [
              (l(!0), o(S, null, U(n(s).result.value.items, (a) => (l(), o("tr", {
                key: a.id
              }, [
                t("td", null, r(a.id), 1),
                t("td", null, r(a.user.firstName) + " " + r(a.user.lastName), 1),
                t("td", null, r(a.user.email), 1),
                t("td", null, r(a.user.phone || "-"), 1),
                t("td", null, [
                  a.user.isMobilePhoneVerified ? (l(), o("span", ht, "Yes")) : (l(), o("span", kt, "No"))
                ]),
                t("td", null, [
                  (l(!0), o(S, null, U(a.user.siteUsers, (h) => (l(), o("span", {
                    key: h.site,
                    class: "badge text-bg-info me-1",
                    title: "MB ID: " + (h.externalUserId || "N/A")
                  }, r(h.site), 9, xt))), 128))
                ]),
                t("td", null, [
                  t("button", {
                    class: "btn btn-outline-secondary btn-sm me-1",
                    onClick: (h) => I(a.id)
                  }, " View ", 8, Dt),
                  t("button", {
                    class: "btn btn-outline-secondary btn-sm",
                    onClick: (h) => T(a.id)
                  }, " Edit ", 8, Vt)
                ])
              ]))), 128))
            ])
          ]),
          n(s).result.value ? (l(), L(W, {
            key: 0,
            page: _.value,
            limit: w,
            total: n(s).result.value.totalCount,
            onPageChanged: B
          }, null, 8, ["page", "total"])) : y("", !0)
        ])) : y("", !0)
      ]);
    };
  }
});
export {
  Nt as default
};
