import { aa as D, ac as y, j as b, d as N, D as x, E as L, c as l, a as t, e as n, h as m, t as o, x as h, F as B, f as I, k as S, K as F, z as T, J as U, o as a, i as $, H as q, y as V } from "./index-K5ttBSFJ.js";
const M = D`
  mutation CancelSubscription($subscriptionId: ID!) {
    cancelSubscription(input: { subscriptionId: $subscriptionId }) {
      ... on CancelSubscriptionSuccess {
        success
      }
      ... on SubscriptionNotFoundError {
        code
      }
      ... on SubscriptionDoesNotBelongToUserError {
        code
      }
      ... on SubscriptionAlreadyCancelledError {
        code
      }
      ... on UnknownError {
        code
      }
    }
  }
`, R = D`
  query CustomerSubscription($id: ID!) {
    customerSubscription(id: $id) {
      id
      status
      amountCents
      billingInterval
      creditCardLastFourDigits
      createdAt
      cancelledAt
      nextBillingAt
      transactions {
        id
        amount
        status
        created
        customerName
        customerEmail
      }
    }
  }
`, P = (k) => {
  const C = b(null), g = b(!1), s = b(!1), u = b(!1), f = b("");
  async function p(v) {
    g.value = !0, u.value = !1, C.value = null;
    try {
      const { data: i } = await k.query({
        query: R,
        variables: { id: v },
        fetchPolicy: "network-only"
      });
      C.value = i.customerSubscription;
    } catch {
      u.value = !0, f.value = "Failed to load subscription";
    } finally {
      g.value = !1;
    }
  }
  async function w(v) {
    s.value = !0, u.value = !1;
    try {
      const { data: i } = await k.mutate({
        mutation: M,
        variables: { subscriptionId: v }
      }), c = i?.cancelSubscription;
      return c?.success ? { success: !0 } : { success: !1, errorCode: c?.code ?? "UNKNOWN" };
    } catch {
      return u.value = !0, f.value = "Failed to cancel subscription", { success: !1 };
    } finally {
      s.value = !1;
    }
  }
  return {
    detail: y(C),
    isLoading: y(g),
    isCancelling: y(s),
    hasError: y(u),
    errorMessage: y(f),
    fetchDetail: p,
    cancel: w
  };
}, j = { class: "d-flex justify-content-between align-items-center mb-3" }, z = {
  key: 0,
  class: "text-center py-4"
}, H = {
  key: 1,
  class: "alert alert-danger"
}, K = { key: 2 }, O = { class: "table table-bordered" }, J = { key: 0 }, Q = { class: "text-muted" }, W = { key: 1 }, Y = { key: 0 }, G = { key: 1 }, X = {
  key: 0,
  class: "mt-3"
}, Z = { key: 0 }, tt = {
  key: 1,
  class: "alert alert-warning"
}, et = {
  key: 0,
  class: "text-danger mb-2"
}, st = ["disabled"], nt = { key: 0 }, lt = { key: 1 }, at = {
  key: 1,
  class: "text-muted"
}, rt = {
  key: 2,
  class: "table table-sm table-striped"
}, it = /* @__PURE__ */ N({
  __name: "SubscriptionDetailView",
  setup(k) {
    const g = x("https://payments.crank-fit.com/api/graphql/"), s = P(g), u = F(), f = T();
    L(() => {
      s.fetchDetail(u.params.id);
    });
    function p(r) {
      return r ? new Date(r).toLocaleString() : "—";
    }
    function w(r) {
      return (r / 100).toFixed(2);
    }
    const v = S(() => {
      const r = s.detail.value?.transactions;
      return r?.length ? { name: r[0].customerName, email: r[0].customerEmail } : null;
    }), i = b(!1), c = b(null);
    async function A() {
      c.value = null;
      const r = await s.cancel(u.params.id);
      r.success ? (i.value = !1, await s.fetchDetail(u.params.id)) : c.value = r.errorCode ?? "Unknown error";
    }
    const _ = S(() => s.detail.value?.transactions ? [...s.detail.value.transactions].sort((r, e) => !r.created || !e.created ? 0 : new Date(e.created).getTime() - new Date(r.created).getTime()) : []);
    return (r, e) => {
      const E = U("router-link");
      return a(), l("div", null, [
        t("div", j, [
          e[3] || (e[3] = t("h4", null, "Subscription Detail", -1)),
          t("button", {
            class: "btn btn-outline-secondary btn-sm",
            onClick: e[0] || (e[0] = (d) => n(f).back())
          }, "Back")
        ]),
        n(s).isLoading.value ? (a(), l("div", z, [...e[4] || (e[4] = [
          t("div", {
            class: "spinner-border",
            role: "status"
          }, null, -1)
        ])])) : m("", !0),
        n(s).hasError.value ? (a(), l("div", H, o(n(s).errorMessage.value), 1)) : m("", !0),
        n(s).detail.value && !n(s).isLoading.value ? (a(), l("div", K, [
          t("table", O, [
            t("tbody", null, [
              t("tr", null, [
                e[5] || (e[5] = t("th", { width: "200" }, "Customer", -1)),
                t("td", null, [
                  v.value ? (a(), l("div", J, [
                    t("div", null, o(v.value.name || "—"), 1),
                    t("small", Q, o(v.value.email), 1)
                  ])) : (a(), l("span", W, "—"))
                ])
              ]),
              t("tr", null, [
                e[6] || (e[6] = t("th", null, "Plan", -1)),
                t("td", null, o(n(s).detail.value.billingInterval) + " — " + o(w(n(s).detail.value.amountCents)), 1)
              ]),
              t("tr", null, [
                e[7] || (e[7] = t("th", null, "Status", -1)),
                t("td", null, [
                  t("span", {
                    class: h(["badge", n(s).detail.value.status === "active" ? "text-bg-success" : "text-bg-warning"])
                  }, o(n(s).detail.value.status), 3)
                ])
              ]),
              t("tr", null, [
                e[8] || (e[8] = t("th", null, "Card", -1)),
                t("td", null, o(n(s).detail.value.creditCardLastFourDigits ? `****${n(s).detail.value.creditCardLastFourDigits}` : "—"), 1)
              ]),
              t("tr", null, [
                e[9] || (e[9] = t("th", null, "Started", -1)),
                t("td", null, o(p(n(s).detail.value.createdAt)), 1)
              ]),
              n(s).detail.value.cancelledAt ? (a(), l("tr", Y, [
                e[10] || (e[10] = t("th", null, "Cancelled", -1)),
                t("td", null, o(p(n(s).detail.value.cancelledAt)), 1)
              ])) : m("", !0),
              n(s).detail.value.nextBillingAt ? (a(), l("tr", G, [
                e[11] || (e[11] = t("th", null, "Next Billing", -1)),
                t("td", null, o(p(n(s).detail.value.nextBillingAt)), 1)
              ])) : m("", !0)
            ])
          ]),
          n(s).detail.value.status === "active" ? (a(), l("div", X, [
            i.value ? (a(), l("div", tt, [
              e[12] || (e[12] = t("p", null, "Are you sure you want to cancel this subscription?", -1)),
              c.value ? (a(), l("div", et, "Error: " + o(c.value), 1)) : m("", !0),
              t("button", {
                class: "btn btn-danger btn-sm me-2",
                onClick: A,
                disabled: n(s).isCancelling.value
              }, [
                n(s).isCancelling.value ? (a(), l("span", nt, "Processing...")) : (a(), l("span", lt, "Confirm Cancel"))
              ], 8, st),
              t("button", {
                class: "btn btn-secondary btn-sm",
                onClick: e[2] || (e[2] = (d) => {
                  i.value = !1, c.value = null;
                })
              }, " Back ")
            ])) : (a(), l("div", Z, [
              t("button", {
                class: "btn btn-danger btn-sm",
                onClick: e[1] || (e[1] = (d) => i.value = !0)
              }, "Cancel Subscription")
            ]))
          ])) : m("", !0),
          e[15] || (e[15] = t("h5", { class: "mt-4" }, "Renewal History", -1)),
          _.value.length ? (a(), l("table", rt, [
            e[14] || (e[14] = t("thead", null, [
              t("tr", null, [
                t("th", null, "Date"),
                t("th", null, "Amount"),
                t("th", null, "Status"),
                t("th")
              ])
            ], -1)),
            t("tbody", null, [
              (a(!0), l(B, null, I(_.value, (d) => (a(), l("tr", {
                key: d.id
              }, [
                t("td", null, o(p(d.created)), 1),
                t("td", null, o(d.amount ?? "—"), 1),
                t("td", null, [
                  t("span", {
                    class: h(["badge", d.status === "Success" ? "text-bg-success" : "text-bg-warning"])
                  }, o(d.status ?? "—"), 3)
                ]),
                t("td", null, [
                  $(E, {
                    to: { name: "admin_transaction_detail", params: { id: d.id } },
                    class: "btn btn-sm btn-outline-secondary"
                  }, {
                    default: q(() => [...e[13] || (e[13] = [
                      V(" View ", -1)
                    ])]),
                    _: 1
                  }, 8, ["to"])
                ])
              ]))), 128))
            ])
          ])) : (a(), l("div", at, "No renewal records yet."))
        ])) : m("", !0)
      ]);
    };
  }
});
export {
  it as default
};
