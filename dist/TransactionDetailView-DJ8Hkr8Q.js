import { d as D, D as R, L as x, M as T, E as P, c as u, a as t, e as l, h as r, t as a, N as b, H as c, x as A, F as m, f, j as L, J as M, K as N, z as E, o as s, y as z, C as F } from "./index-BOHbbpdR.js";
import { _ as S, u as q } from "./PaymentLinkBadge.vue_vue_type_script_setup_true_lang-CK71eV2W.js";
const B = { class: "d-flex justify-content-between align-items-center mb-3" }, I = {
  key: 0,
  class: "text-center py-4"
}, U = {
  key: 1,
  class: "alert alert-danger"
}, V = { key: 2 }, $ = {
  key: 0,
  class: "alert alert-danger"
}, H = { class: "table table-bordered" }, j = { key: 1 }, G = { key: 1 }, J = { class: "table table-sm table-striped" }, K = {
  key: 0,
  class: "mb-2"
}, Q = { class: "bg-body-tertiary p-2 small text-wrap" }, O = {
  key: 1,
  class: "mb-2"
}, W = { class: "bg-body-tertiary p-2 small text-wrap" }, X = {
  key: 2,
  class: "mb-2"
}, Y = { class: "bg-body-tertiary p-2 small text-wrap" }, Z = {
  key: 2,
  class: "mt-3"
}, _ = { key: 0 }, tt = {
  key: 1,
  class: "alert alert-warning"
}, et = ["disabled"], lt = { key: 0 }, nt = { key: 1 }, rt = /* @__PURE__ */ D({
  __name: "TransactionDetailView",
  setup(at) {
    const k = R("https://payments.crank-fit.com/api/graphql/"), n = q(k), C = F(), y = N(), g = E(), o = L(!1), p = x(T.TransactionPaymentDetails);
    P(() => {
      n.fetchDetail(y.params.id);
    });
    async function h() {
      await n.refund(y.params.id) && (C.success("The payment has been refunded"), o.value = !1, await n.fetchDetail(y.params.id));
    }
    function v(d) {
      return d ? new Date(d).toLocaleString() : "-";
    }
    return (d, e) => {
      const w = M("router-link");
      return s(), u("div", null, [
        t("div", B, [
          e[3] || (e[3] = t("h4", null, "Transaction Detail", -1)),
          t("button", {
            class: "btn btn-outline-secondary btn-sm",
            onClick: e[0] || (e[0] = (i) => l(g).push({ name: "admin_transactions" }))
          }, " Back to list ")
        ]),
        l(n).isLoading.value ? (s(), u("div", I, [...e[4] || (e[4] = [
          t("div", {
            class: "spinner-border",
            role: "status"
          }, null, -1)
        ])])) : r("", !0),
        l(n).hasError.value ? (s(), u("div", U, a(l(n).errorMessage.value), 1)) : r("", !0),
        l(n).detail.value && !l(n).isLoading.value ? (s(), u("div", V, [
          l(p) && l(n).detail.value.mindbodyCheckoutFail ? (s(), u("div", $, " This transaction was paid but was not registered in Mindbody. Check the Mindbody response below for details. ")) : r("", !0),
          t("table", H, [
            t("tbody", null, [
              t("tr", null, [
                e[5] || (e[5] = t("th", { width: "200" }, "ID", -1)),
                t("td", null, a(l(n).detail.value.id), 1)
              ]),
              t("tr", null, [
                e[6] || (e[6] = t("th", null, "Customer", -1)),
                t("td", null, [
                  l(n).detail.value.siteCustomer?.identifiableUser?.id ? (s(), b(w, {
                    key: 0,
                    to: {
                      name: "admin_customer_profile",
                      params: { id: l(n).detail.value.siteCustomer.identifiableUser.id }
                    }
                  }, {
                    default: c(() => [
                      z(a(l(n).detail.value.customerName || "-"), 1)
                    ]),
                    _: 1
                  }, 8, ["to"])) : (s(), u("span", j, a(l(n).detail.value.customerName || "-"), 1)),
                  l(n).detail.value.isPaymentLinkSale ? (s(), b(S, {
                    key: 2,
                    title: l(n).detail.value.paymentLinkTitle,
                    class: "ms-1"
                  }, null, 8, ["title"])) : r("", !0)
                ])
              ]),
              t("tr", null, [
                e[7] || (e[7] = t("th", null, "Email", -1)),
                t("td", null, a(l(n).detail.value.customerEmail || "-"), 1)
              ]),
              t("tr", null, [
                e[8] || (e[8] = t("th", null, "Site", -1)),
                t("td", null, a(l(n).detail.value.siteName || "-"), 1)
              ]),
              t("tr", null, [
                e[9] || (e[9] = t("th", null, "Status", -1)),
                t("td", null, [
                  t("span", {
                    class: A([
                      "badge",
                      l(n).detail.value.status === "refunded" ? "text-bg-warning" : "text-bg-success"
                    ])
                  }, a(l(n).detail.value.status), 3)
                ])
              ]),
              t("tr", null, [
                e[10] || (e[10] = t("th", null, "Amount", -1)),
                t("td", null, a(l(n).detail.value.shoppingCart?.currency) + " " + a(l(n).detail.value.amount), 1)
              ]),
              t("tr", null, [
                e[11] || (e[11] = t("th", null, "Tax", -1)),
                t("td", null, a(l(n).detail.value.taxAmount), 1)
              ]),
              t("tr", null, [
                e[12] || (e[12] = t("th", null, "Sub Total", -1)),
                t("td", null, a(l(n).detail.value.shoppingCart?.currency) + " " + a(l(n).detail.value.subTotal), 1)
              ]),
              t("tr", null, [
                e[13] || (e[13] = t("th", null, "Card Holder", -1)),
                t("td", null, a(l(n).detail.value.creditCardHolderName || "-"), 1)
              ]),
              t("tr", null, [
                e[14] || (e[14] = t("th", null, "Last 4 Digits", -1)),
                t("td", null, a(l(n).detail.value.creditCardLastFourDigits || "-"), 1)
              ]),
              t("tr", null, [
                e[15] || (e[15] = t("th", null, "Authorization Code", -1)),
                t("td", null, a(l(n).detail.value.authorizationCode || "-"), 1)
              ]),
              l(p) ? (s(), u(m, { key: 0 }, [
                t("tr", null, [
                  e[16] || (e[16] = t("th", null, "Payment Method", -1)),
                  t("td", null, a(l(n).detail.value.paymentMethod || "-"), 1)
                ]),
                t("tr", null, [
                  e[17] || (e[17] = t("th", null, "Payfort Authorization Code", -1)),
                  t("td", null, a(l(n).detail.value.payfortAuthorizationCode || "-"), 1)
                ]),
                t("tr", null, [
                  e[18] || (e[18] = t("th", null, "Country", -1)),
                  t("td", null, a(l(n).detail.value.userCountry || "-"), 1)
                ]),
                t("tr", null, [
                  e[19] || (e[19] = t("th", null, "Mindbody Payment Record ID", -1)),
                  t("td", null, a(l(n).detail.value.merchantPurchaseId ?? "-"), 1)
                ]),
                t("tr", null, [
                  e[20] || (e[20] = t("th", null, "Service Expiration", -1)),
                  t("td", null, a(v(l(n).detail.value.serviceExpirationDate ?? null)), 1)
                ])
              ], 64)) : r("", !0),
              t("tr", null, [
                e[21] || (e[21] = t("th", null, "Installments", -1)),
                t("td", null, a(l(n).detail.value.installments), 1)
              ]),
              t("tr", null, [
                e[22] || (e[22] = t("th", null, "Created", -1)),
                t("td", null, a(v(l(n).detail.value.created)), 1)
              ]),
              l(n).detail.value.refundDate ? (s(), u("tr", G, [
                e[23] || (e[23] = t("th", null, "Refund Date", -1)),
                t("td", null, a(v(l(n).detail.value.refundDate)), 1)
              ])) : r("", !0)
            ])
          ]),
          e[29] || (e[29] = t("h5", null, "Items", -1)),
          t("table", J, [
            e[24] || (e[24] = t("thead", null, [
              t("tr", null, [
                t("th", null, "Name"),
                t("th", null, "Quantity"),
                t("th", null, "Price")
              ])
            ], -1)),
            t("tbody", null, [
              l(n).detail.value.shoppingCart ? (s(!0), u(m, { key: 0 }, f(l(n).detail.value.shoppingCart.items, (i) => (s(), u("tr", {
                key: i.id
              }, [
                t("td", null, a(i.variant.name ?? "-"), 1),
                t("td", null, a(i.quantity), 1),
                t("td", null, a(l(n).detail.value.shoppingCart?.currency) + " " + a(i.subtotal ?? i.variant.price), 1)
              ]))), 128)) : (s(!0), u(m, { key: 1 }, f(l(n).detail.value.items, (i) => (s(), u("tr", {
                key: i.id ?? ""
              }, [
                t("td", null, a(i.name), 1),
                t("td", null, a(i.quantity), 1),
                t("td", null, a(i.amount), 1)
              ]))), 128))
            ])
          ]),
          l(p) ? (s(), u(m, { key: 1 }, [
            l(n).detail.value.merchantResponse ? (s(), u("details", K, [
              e[25] || (e[25] = t("summary", null, "Mindbody response", -1)),
              t("pre", Q, a(l(n).detail.value.merchantResponse), 1)
            ])) : r("", !0),
            l(n).detail.value.paymentGatewayResponse ? (s(), u("details", O, [
              e[26] || (e[26] = t("summary", null, "Payfort response", -1)),
              t("pre", W, a(l(n).detail.value.paymentGatewayResponse), 1)
            ])) : r("", !0),
            l(n).detail.value.refundResponse ? (s(), u("details", X, [
              e[27] || (e[27] = t("summary", null, "Payfort refund response", -1)),
              t("pre", Y, a(l(n).detail.value.refundResponse), 1)
            ])) : r("", !0)
          ], 64)) : r("", !0),
          l(n).detail.value.isRefundable ? (s(), u("div", Z, [
            o.value ? (s(), u("div", tt, [
              e[28] || (e[28] = t("p", null, "Are you sure you want to refund this transaction?", -1)),
              t("button", {
                class: "btn btn-danger btn-sm me-2",
                onClick: h,
                disabled: l(n).isRefunding.value
              }, [
                l(n).isRefunding.value ? (s(), u("span", lt, "Processing...")) : (s(), u("span", nt, "Confirm Refund"))
              ], 8, et),
              t("button", {
                class: "btn btn-secondary btn-sm",
                onClick: e[2] || (e[2] = (i) => o.value = !1)
              }, "Cancel")
            ])) : (s(), u("div", _, [
              t("button", {
                class: "btn btn-danger btn-sm",
                onClick: e[1] || (e[1] = (i) => o.value = !0)
              }, "Refund")
            ]))
          ])) : r("", !0)
        ])) : r("", !0)
      ]);
    };
  }
});
export {
  rt as default
};
