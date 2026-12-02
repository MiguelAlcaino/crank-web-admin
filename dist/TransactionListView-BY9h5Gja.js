import { d as R, N as C, o as n, a7 as I, D as O, L as w, M as A, E as j, c as i, a as t, b as g, g as k, v as T, a8 as W, F as L, f as P, e as o, i as X, h as u, t as r, a9 as G, j as f, k as Y, z as H, y as J, x as K, O as Q } from "./index-K5ttBSFJ.js";
import { u as Z, _ as tt } from "./PaymentLinkBadge.vue_vue_type_script_setup_true_lang-Cy6ImMoU.js";
import { _ as et, c as at } from "./AdminExportButton.vue_vue_type_script_setup_true_lang-Cyu9iTEH.js";
const lt = /* @__PURE__ */ R({
  __name: "ExportTransactionRecordsButton",
  props: {
    apolloClient: {},
    filter: {}
  },
  setup(D) {
    const _ = D;
    async function y() {
      const { data: s } = await _.apolloClient.mutate({
        mutation: I,
        variables: { filter: at(_.filter) }
      });
      return s?.exportTransactionRecords;
    }
    return (s, E) => (n(), C(et, {
      text: "Export to Excel",
      "run-export": y
    }));
  }
}), ot = { class: "row mb-3" }, nt = { class: "col-md-3" }, st = { class: "col-md-2" }, it = { class: "col-md-2" }, rt = ["value"], ut = { class: "col-md-2" }, dt = { class: "col-md-2" }, ct = {
  key: 0,
  class: "mb-3"
}, mt = {
  key: 1,
  class: "text-center py-4"
}, pt = {
  key: 2,
  class: "alert alert-danger"
}, vt = { key: 3 }, ft = { class: "table table-striped table-sm" }, yt = { key: 0 }, bt = { key: 0 }, gt = ["colspan"], ht = { key: 0 }, _t = ["onClick"], M = 50, Et = /* @__PURE__ */ R({
  __name: "TransactionListView",
  setup(D) {
    const y = O("https://payments.crank-fit.com/api/graphql/"), s = Z(y), { sites: E, fetchSites: S } = Q(y), V = H(), x = w(A.TransactionPaymentDetails), d = f(""), c = f(""), m = f(""), p = f(""), v = f(""), b = f(1), F = w(A.TransactionsExport), N = Y(() => ({
      search: d.value,
      paymentMethod: c.value,
      site: m.value,
      startDate: p.value,
      endDate: v.value
    }));
    async function h() {
      const l = {};
      d.value && (l.search = d.value), c.value && (l.paymentMethod = c.value), m.value && (l.site = m.value), p.value && (l.startDate = p.value), v.value && (l.endDate = v.value), await s.fetchList(
        Object.keys(l).length > 0 ? l : void 0,
        { page: b.value, limit: M }
      );
    }
    async function U() {
      b.value = 1, await h();
    }
    async function B() {
      d.value = "", c.value = "", m.value = "", p.value = "", v.value = "", b.value = 1, await h();
    }
    async function $(l) {
      b.value = l, await h();
    }
    function q(l) {
      V.push({ name: "admin_transaction_detail", params: { id: l } });
    }
    function z(l) {
      return l ? new Date(l).toLocaleString() : "-";
    }
    return j(async () => {
      await S(), await h();
    }), (l, e) => (n(), i("div", null, [
      e[16] || (e[16] = t("h4", null, "List of transactions", -1)),
      t("div", ot, [
        t("div", nt, [
          g(t("input", {
            type: "text",
            "onUpdate:modelValue": e[0] || (e[0] = (a) => d.value = a),
            class: "form-control form-control-sm",
            placeholder: "Client's name"
          }, null, 512), [
            [k, d.value]
          ])
        ]),
        t("div", st, [
          g(t("select", {
            "onUpdate:modelValue": e[1] || (e[1] = (a) => c.value = a),
            class: "form-control form-control-sm"
          }, [...e[5] || (e[5] = [
            W('<option value="">Payment method</option><option value="CREDIT_CARD">Credit Card</option><option value="DIGITAL_WALLET">Digital Wallet</option><option value="APPLE_PAY">Apple Pay</option><option value="AMEX">AMEX</option>', 5)
          ])], 512), [
            [T, c.value]
          ])
        ]),
        t("div", it, [
          g(t("select", {
            "onUpdate:modelValue": e[2] || (e[2] = (a) => m.value = a),
            class: "form-control form-control-sm"
          }, [
            e[6] || (e[6] = t("option", { value: "" }, "All Sites", -1)),
            (n(!0), i(L, null, P(o(E), (a) => (n(), i("option", {
              key: a.code,
              value: a.code
            }, r(a.name), 9, rt))), 128))
          ], 512), [
            [T, m.value]
          ])
        ]),
        t("div", ut, [
          g(t("input", {
            type: "date",
            "onUpdate:modelValue": e[3] || (e[3] = (a) => p.value = a),
            class: "form-control form-control-sm"
          }, null, 512), [
            [k, p.value]
          ])
        ]),
        t("div", dt, [
          g(t("input", {
            type: "date",
            "onUpdate:modelValue": e[4] || (e[4] = (a) => v.value = a),
            class: "form-control form-control-sm"
          }, null, 512), [
            [k, v.value]
          ])
        ]),
        t("div", { class: "col-md-1" }, [
          t("button", {
            class: "btn btn-primary btn-sm",
            onClick: U
          }, "Filter")
        ])
      ]),
      t("div", { class: "mb-3" }, [
        t("button", {
          class: "btn btn-outline-secondary btn-sm",
          onClick: B
        }, "Clear filter")
      ]),
      o(F) ? (n(), i("div", ct, [
        X(lt, {
          "apollo-client": o(y),
          filter: N.value
        }, null, 8, ["apollo-client", "filter"])
      ])) : u("", !0),
      o(s).isLoading.value ? (n(), i("div", mt, [...e[7] || (e[7] = [
        t("div", {
          class: "spinner-border",
          role: "status"
        }, null, -1)
      ])])) : u("", !0),
      o(s).hasError.value ? (n(), i("div", pt, r(o(s).errorMessage.value), 1)) : u("", !0),
      o(s).listResult.value && !o(s).isLoading.value ? (n(), i("div", vt, [
        t("table", ft, [
          t("thead", null, [
            t("tr", null, [
              e[8] || (e[8] = t("th", null, "Customer", -1)),
              e[9] || (e[9] = t("th", null, "Email", -1)),
              e[10] || (e[10] = t("th", null, "Date", -1)),
              e[11] || (e[11] = t("th", null, "Payment Status", -1)),
              e[12] || (e[12] = t("th", null, "Amount", -1)),
              o(x) ? (n(), i("th", yt, "Payment method")) : u("", !0),
              e[13] || (e[13] = t("th", null, "Auth code", -1)),
              e[14] || (e[14] = t("th", null, "Site", -1)),
              e[15] || (e[15] = t("th", null, "Options", -1))
            ])
          ]),
          t("tbody", null, [
            o(s).listResult.value.items.length === 0 ? (n(), i("tr", bt, [
              t("td", {
                colspan: o(x) ? 9 : 8,
                class: "text-center text-muted py-3"
              }, " No transactions found ", 8, gt)
            ])) : u("", !0),
            (n(!0), i(L, null, P(o(s).listResult.value.items, (a) => (n(), i("tr", {
              key: a.id
            }, [
              t("td", null, [
                J(r(a.customerName || "-") + " ", 1),
                a.isPaymentLinkSale ? (n(), C(tt, {
                  key: 0,
                  title: a.paymentLinkTitle,
                  class: "ms-1"
                }, null, 8, ["title"])) : u("", !0)
              ]),
              t("td", null, r(a.customerEmail || "-"), 1),
              t("td", null, r(z(a.created)), 1),
              t("td", null, [
                t("span", {
                  class: K(["badge", a.status === "refunded" ? "text-bg-warning" : "text-bg-success"])
                }, r(a.status), 3)
              ]),
              t("td", null, r(a.shoppingCart?.currency) + " " + r(a.amount || "0"), 1),
              o(x) ? (n(), i("td", ht, r(a.paymentMethod || "-"), 1)) : u("", !0),
              t("td", null, r(a.authorizationCode || "-"), 1),
              t("td", null, r(a.siteName || "-"), 1),
              t("td", null, [
                t("button", {
                  class: "btn btn-outline-secondary btn-sm",
                  onClick: (xt) => q(a.id)
                }, " Show ", 8, _t)
              ])
            ]))), 128))
          ])
        ]),
        o(s).listResult.value ? (n(), C(G, {
          key: 0,
          page: b.value,
          limit: M,
          total: o(s).listResult.value.totalCount,
          onPageChanged: $
        }, null, 8, ["page", "total"])) : u("", !0)
      ])) : u("", !0)
    ]));
  }
});
export {
  Et as default
};
