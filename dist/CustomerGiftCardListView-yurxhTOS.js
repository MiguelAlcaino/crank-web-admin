import { aq as I, Z as D, ar as N, j as y, d as P, c as a, a as t, w as B, y as p, t as o, b as R, g as T, h, o as l, s as L, D as S, E as A, e as b, F as _, f as E, N as x, J as q, H, ai as V, C as Y } from "./index-BOHbbpdR.js";
const K = 2048 * 1024;
function U(s, d) {
  return s.trim() === "" ? "Paste the gift card code Mindbody issued." : d === null ? "Choose the gift card PDF." : d.type !== "" && d.type !== "application/pdf" ? "The gift card has to be a PDF file." : d.size > K ? "The gift card PDF has to be 2048 KB or smaller." : null;
}
function j(s) {
  switch (s.__typename) {
    case "CustomerGiftCard":
      return null;
    case "CustomerGiftCardNotFoundError":
      return "This gift card order no longer exists.";
    case "GiftCardCodeRequiredError":
      return "Paste the gift card code Mindbody issued.";
    case "InvalidGiftCardPdfError":
      return s.message || "The gift card has to be a PDF of 2048 KB or smaller.";
  }
}
function O(s) {
  return [...s.statusHistory].reverse();
}
const z = (s) => {
  const d = y([]), C = y(!1), u = y(!1), c = y(!1);
  async function v() {
    C.value = !0, u.value = !1;
    try {
      const { data: m } = await s.query({
        query: N,
        fetchPolicy: "network-only"
      });
      d.value = m.customerGiftCards;
    } catch {
      u.value = !0;
    } finally {
      C.value = !1;
    }
  }
  async function f(m, G, r) {
    c.value = !0;
    try {
      const { data: e } = await s.mutate({
        mutation: I,
        variables: { id: m, input: { giftCardCode: G.trim(), pdfGiftCard: r } }
      }), g = e?.updateCustomerGiftCard;
      return g ? j(g) : D;
    } catch {
      return D;
    } finally {
      c.value = !1;
    }
  }
  return { giftCards: d, isLoading: C, hasLoadError: u, isIssuing: c, fetchGiftCards: v, issueCode: f };
}, J = { class: "modal-mask" }, W = {
  class: "modal-dialog modal-lg",
  role: "document"
}, X = { class: "modal-content" }, Z = { class: "modal-header" }, Q = { class: "modal-body" }, tt = { class: "alert alert-danger" }, et = { class: "mb-3" }, st = { class: "mb-3" }, nt = {
  key: 0,
  class: "alert alert-danger mb-0"
}, lt = { class: "modal-footer" }, ot = ["disabled"], at = {
  key: 0,
  class: "spinner-border spinner-border-sm"
}, rt = /* @__PURE__ */ P({
  __name: "IssueGiftCardCodeModal",
  props: {
    giftCard: {},
    isIssuing: { type: Boolean },
    issue: { type: Function }
  },
  emits: ["issued", "close"],
  setup(s, { emit: d }) {
    const C = s, u = d, c = y(""), v = y(null), f = y(null);
    function m(r) {
      const e = r.target.files;
      v.value = e && e.length > 0 ? e[0] : null;
    }
    async function G() {
      f.value = U(c.value, v.value), !(f.value !== null || v.value === null) && (f.value = await C.issue(c.value, v.value), f.value === null && u("issued"));
    }
    return (r, e) => (l(), a("div", J, [
      t("div", W, [
        t("div", X, [
          t("div", Z, [
            e[3] || (e[3] = t("h5", { class: "modal-title" }, "Add gift card code", -1)),
            t("button", {
              type: "button",
              class: "btn-close",
              "aria-label": "Close",
              onClick: e[0] || (e[0] = (g) => u("close"))
            })
          ]),
          t("form", {
            onSubmit: B(G, ["prevent"]),
            autocomplete: "off"
          }, [
            t("div", Q, [
              t("div", tt, [
                e[4] || (e[4] = t("strong", null, "BE CAREFUL HERE!", -1)),
                e[5] || (e[5] = t("br", null, null, -1)),
                e[6] || (e[6] = p(" Go to the Mindbody ", -1)),
                t("strong", null, o(s.giftCard.giftCard.site.name), 1),
                e[7] || (e[7] = p(" admin panel and sell ", -1)),
                t("strong", null, o(s.giftCard.giftCard.description), 1),
                e[8] || (e[8] = p(" to ", -1)),
                t("strong", null, o(s.giftCard.customer.user?.email), 1),
                e[9] || (e[9] = p(", and when paying select ", -1)),
                e[10] || (e[10] = t("strong", null, "Payfort", -1)),
                e[11] || (e[11] = p(".", -1)),
                e[12] || (e[12] = t("br", null, null, -1)),
                e[13] || (e[13] = p(' Copy the gift card code and paste it here, attach the gift card PDF, then press "Send gift card". The PDF is emailed to the customer. ', -1))
              ]),
              t("div", et, [
                e[14] || (e[14] = t("label", {
                  for: "gift-card-code",
                  class: "form-label"
                }, "Gift card code", -1)),
                R(t("input", {
                  id: "gift-card-code",
                  "onUpdate:modelValue": e[1] || (e[1] = (g) => c.value = g),
                  class: "form-control",
                  type: "text"
                }, null, 512), [
                  [T, c.value]
                ])
              ]),
              t("div", st, [
                e[15] || (e[15] = t("label", {
                  for: "gift-card-pdf",
                  class: "form-label"
                }, "Gift card PDF (max 2048 KB)", -1)),
                t("input", {
                  id: "gift-card-pdf",
                  class: "form-control",
                  type: "file",
                  accept: "application/pdf,.pdf",
                  onChange: m
                }, null, 32)
              ]),
              f.value ? (l(), a("div", nt, o(f.value), 1)) : h("", !0)
            ]),
            t("div", lt, [
              t("button", {
                type: "button",
                class: "btn btn-secondary",
                onClick: e[2] || (e[2] = (g) => u("close"))
              }, "Cancel"),
              t("button", {
                type: "submit",
                class: "btn btn-success",
                disabled: s.isIssuing
              }, [
                e[16] || (e[16] = p(" Send gift card ", -1)),
                s.isIssuing ? (l(), a("span", at)) : h("", !0)
              ], 8, ot)
            ])
          ], 32)
        ])
      ])
    ]));
  }
}), it = /* @__PURE__ */ L(rt, [["__scopeId", "data-v-689166f1"]]), dt = {
  key: 0,
  class: "text-center py-4"
}, ut = {
  key: 1,
  class: "alert alert-danger"
}, ct = {
  key: 2,
  class: "table-responsive"
}, ft = { class: "table table-sm table-striped align-middle" }, mt = { key: 0 }, pt = { class: "small text-muted" }, vt = {
  key: 0,
  class: "small text-muted"
}, gt = { class: "mb-0 ps-3 small" }, yt = ["onClick"], bt = /* @__PURE__ */ P({
  __name: "CustomerGiftCardListView",
  setup(s) {
    const d = Y(), C = S("https://payments.crank-fit.com/api/graphql/"), { giftCards: u, isLoading: c, hasLoadError: v, isIssuing: f, fetchGiftCards: m, issueCode: G } = z(C), r = y(null);
    function e(k) {
      return V(k).format("YYYY-MM-DD HH:mm:ss");
    }
    function g(k, i) {
      return G(r.value.id, k, i);
    }
    async function w() {
      d.success("Gift card code saved and the PDF emailed to the customer."), r.value = null, await m();
    }
    return A(m), (k, i) => {
      const $ = q("RouterLink");
      return l(), a("div", null, [
        i[4] || (i[4] = t("h4", { class: "mb-3" }, "Pending Gift Cards", -1)),
        b(c) ? (l(), a("div", dt, [...i[1] || (i[1] = [
          t("div", {
            class: "spinner-border",
            role: "status"
          }, null, -1)
        ])])) : b(v) ? (l(), a("div", ut, "Failed to load the gift cards.")) : (l(), a("div", ct, [
          t("table", ft, [
            i[3] || (i[3] = t("thead", null, [
              t("tr", null, [
                t("th", null, "Id"),
                t("th", null, "Site"),
                t("th", null, "Gift card"),
                t("th", null, "Bought by"),
                t("th", null, "Recipient"),
                t("th", null, "Status history"),
                t("th", null, "Code"),
                t("th")
              ])
            ], -1)),
            t("tbody", null, [
              b(u).length === 0 ? (l(), a("tr", mt, [...i[2] || (i[2] = [
                t("td", {
                  colspan: "8",
                  class: "text-center text-muted py-3"
                }, "No pending gift cards", -1)
              ])])) : h("", !0),
              (l(!0), a(_, null, E(b(u), (n) => (l(), a("tr", {
                key: n.id
              }, [
                t("td", null, o(n.id), 1),
                t("td", null, o(n.giftCard.site.name), 1),
                t("td", null, o(n.giftCard.description), 1),
                t("td", null, [
                  n.customer.id ? (l(), x($, {
                    key: 0,
                    to: { name: "admin_customer_profile", params: { id: n.customer.id } }
                  }, {
                    default: H(() => [
                      p(o(n.customer.user?.firstName) + " " + o(n.customer.user?.lastName), 1)
                    ]),
                    _: 2
                  }, 1032, ["to"])) : h("", !0),
                  t("div", pt, o(n.customer.user?.email), 1)
                ]),
                t("td", null, [
                  p(o(n.recipientName ?? "-") + " ", 1),
                  n.recipientEmail ? (l(), a("div", vt, o(n.recipientEmail), 1)) : h("", !0)
                ]),
                t("td", null, [
                  t("ul", gt, [
                    (l(!0), a(_, null, E(b(O)(n), (F, M) => (l(), a("li", { key: M }, o(F.status) + " at " + o(e(F.createdAt)), 1))), 128))
                  ])
                ]),
                t("td", null, o(n.giftCardCode ?? "-"), 1),
                t("td", null, [
                  t("button", {
                    type: "button",
                    class: "btn btn-primary btn-sm",
                    onClick: (F) => r.value = n
                  }, " Add code ", 8, yt)
                ])
              ]))), 128))
            ])
          ])
        ])),
        r.value ? (l(), x(it, {
          key: r.value.id,
          "gift-card": r.value,
          "is-issuing": b(f),
          issue: g,
          onIssued: w,
          onClose: i[0] || (i[0] = (n) => r.value = null)
        }, null, 8, ["gift-card", "is-issuing"])) : h("", !0)
      ]);
    };
  }
});
export {
  bt as default
};
