import { d as Y, N as A, ah as J, H as K, o as n, a as e, c, i as E, t as o, h as k, F as w, _ as F, ai as W, a2 as X, s as oe, y as V, aj as T, af as re, ak as ie, al as de, j as y, am as ue, an as ce, D as me, E as ge, f as H, e as l, a9 as ye, k as Q, w as fe, x as ve, C as be } from "./index-BOHbbpdR.js";
const Me = { class: "modal-mask" }, De = { class: "modal-wrapper" }, pe = {
  class: "modal-dialog modal-lg",
  role: "document"
}, ke = { class: "modal-content" }, Ee = { class: "modal-header border-0" }, he = { class: "modal-body" }, Fe = {
  key: 0,
  class: "text-center"
}, Ce = {
  key: 1,
  class: "alert alert-danger mb-0",
  role: "alert"
}, $e = { class: "table table-sm table-borderless" }, _e = {
  key: 0,
  class: "mb-3"
}, we = { class: "border rounded p-2 error-message" }, Ae = {
  key: 1,
  class: "card"
}, xe = { class: "card-body" }, Ie = { class: "table table-sm table-borderless mb-0" }, Le = {
  key: 3,
  class: "text-center mb-0"
}, Re = { class: "modal-footer border-0" }, Se = /* @__PURE__ */ Y({
  __name: "FailedMessageDetail",
  props: {
    message: {},
    isLoading: { type: Boolean },
    error: {}
  },
  emits: ["close"],
  setup(s, { emit: g }) {
    const f = g;
    function b(a) {
      return a ? W(a).format("YYYY-MM-DD HH:mm:ss") : "-";
    }
    return (a, t) => (n(), A(J, { name: "modal" }, {
      default: K(() => [
        e("div", Me, [
          e("div", De, [
            e("div", pe, [
              e("div", ke, [
                e("div", Ee, [
                  t[2] || (t[2] = e("h5", { class: "modal-title" }, "Failed message detail", -1)),
                  e("button", {
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    onClick: t[0] || (t[0] = (M) => f("close"))
                  })
                ]),
                e("div", he, [
                  s.isLoading ? (n(), c("div", Fe, [
                    E(X, { text: "Loading..." })
                  ])) : s.error ? (n(), c("div", Ce, o(s.error), 1)) : s.message ? (n(), c(w, { key: 2 }, [
                    e("table", $e, [
                      e("tbody", null, [
                        e("tr", null, [
                          t[3] || (t[3] = e("th", { scope: "row" }, "ID", -1)),
                          e("td", null, [
                            e("code", null, o(s.message.id), 1)
                          ])
                        ]),
                        e("tr", null, [
                          t[4] || (t[4] = e("th", { scope: "row" }, "Message class", -1)),
                          e("td", null, [
                            e("code", null, o(s.message.messageClass), 1)
                          ])
                        ]),
                        e("tr", null, [
                          t[5] || (t[5] = e("th", { scope: "row" }, "Summary", -1)),
                          e("td", null, o(s.message.summary ?? "-"), 1)
                        ]),
                        e("tr", null, [
                          t[6] || (t[6] = e("th", { scope: "row" }, "Exception", -1)),
                          e("td", null, [
                            e("code", null, o(s.message.exceptionClass ?? "-"), 1)
                          ])
                        ]),
                        e("tr", null, [
                          t[7] || (t[7] = e("th", { scope: "row" }, "Failed at", -1)),
                          e("td", null, o(b(s.message.failedAt)), 1)
                        ]),
                        e("tr", null, [
                          t[8] || (t[8] = e("th", { scope: "row" }, "Retries", -1)),
                          e("td", null, o(s.message.retryCount), 1)
                        ]),
                        e("tr", null, [
                          t[9] || (t[9] = e("th", { scope: "row" }, "Original transport", -1)),
                          e("td", null, o(s.message.originalTransport ?? "-"), 1)
                        ])
                      ])
                    ]),
                    s.message.errorMessage ? (n(), c("div", _e, [
                      t[10] || (t[10] = e("h6", null, "Error message", -1)),
                      e("pre", we, o(s.message.errorMessage), 1)
                    ])) : k("", !0),
                    s.message.payfortDetails ? (n(), c("div", Ae, [
                      t[14] || (t[14] = e("div", { class: "card-header" }, "Payfort details", -1)),
                      e("div", xe, [
                        e("table", Ie, [
                          e("tbody", null, [
                            e("tr", null, [
                              t[11] || (t[11] = e("th", { scope: "row" }, "Merchant reference", -1)),
                              e("td", null, o(s.message.payfortDetails.merchantReference ?? "-"), 1)
                            ]),
                            e("tr", null, [
                              t[12] || (t[12] = e("th", { scope: "row" }, "Amount", -1)),
                              e("td", null, o(s.message.payfortDetails.amount ?? "-"), 1)
                            ]),
                            e("tr", null, [
                              t[13] || (t[13] = e("th", { scope: "row" }, "Response message", -1)),
                              e("td", null, o(s.message.payfortDetails.responseMessage ?? "-"), 1)
                            ])
                          ])
                        ])
                      ])
                    ])) : k("", !0)
                  ], 64)) : (n(), c("p", Le, " Message not found. It may have been retried or discarded already. "))
                ]),
                e("div", Re, [
                  E(F, {
                    text: "Close",
                    type: "button",
                    variant: "secondary",
                    onOnClick: t[1] || (t[1] = (M) => f("close"))
                  })
                ])
              ])
            ])
          ])
        ])
      ]),
      _: 1
    }));
  }
}), Oe = /* @__PURE__ */ oe(Se, [["__scopeId", "data-v-03986723"]]), Pe = { class: "modal-mask" }, Te = { class: "modal-wrapper" }, qe = {
  class: "modal-dialog",
  role: "document"
}, Ne = { class: "modal-content" }, Ge = { class: "modal-header border-0" }, Ye = ["disabled"], Be = { class: "modal-body" }, Ue = {
  key: 0,
  class: "text-muted"
}, Ve = { class: "modal-footer border-0" }, He = /* @__PURE__ */ Y({
  __name: "FailedMessageDiscardConfirm",
  props: {
    messageId: {},
    summary: {},
    isLoading: { type: Boolean }
  },
  emits: ["confirm", "cancel"],
  setup(s, { emit: g }) {
    const f = g;
    return (b, a) => (n(), A(J, { name: "modal" }, {
      default: K(() => [
        e("div", Pe, [
          e("div", Te, [
            e("div", qe, [
              e("div", Ne, [
                e("div", Ge, [
                  a[3] || (a[3] = e("h5", { class: "modal-title" }, "Discard failed message", -1)),
                  e("button", {
                    type: "button",
                    class: "btn-close",
                    "aria-label": "Close",
                    disabled: s.isLoading,
                    onClick: a[0] || (a[0] = (t) => f("cancel"))
                  }, null, 8, Ye)
                ]),
                e("div", Be, [
                  e("p", null, [
                    a[4] || (a[4] = V(" This will permanently remove message ", -1)),
                    e("code", null, o(s.messageId), 1),
                    a[5] || (a[5] = V(" from the failure queue. It will NOT be processed. ", -1))
                  ]),
                  s.summary ? (n(), c("p", Ue, o(s.summary), 1)) : k("", !0),
                  a[6] || (a[6] = e("p", { class: "mb-0" }, "Are you sure you want to proceed?", -1))
                ]),
                e("div", Ve, [
                  E(F, {
                    text: "Cancel",
                    type: "button",
                    variant: "secondary",
                    disabled: s.isLoading,
                    onOnClick: a[1] || (a[1] = (t) => f("cancel"))
                  }, null, 8, ["disabled"]),
                  E(F, {
                    text: "Discard",
                    type: "button",
                    variant: "danger",
                    class: "ms-2",
                    "is-loading": s.isLoading,
                    onOnClick: a[2] || (a[2] = (t) => f("confirm"))
                  }, null, 8, ["is-loading"])
                ])
              ])
            ])
          ])
        ])
      ]),
      _: 1
    }));
  }
}), G = [
  {
    label: "Payfort feedback",
    queue: T.PayfortTransactionFeedback,
    hasPayfortDetails: !0
  },
  { label: "Default queue", queue: T.Default, hasPayfortDetails: !1 },
  {
    label: "Partner purchases",
    queue: T.PartnerPurchase,
    hasPayfortDetails: !1
  }
], Qe = G[0].queue, ze = "The failed messages could not be loaded. Please try again later.", je = "The failed message could not be loaded. Please try again later.", Z = "Action failed. Please try again later.", Je = "Message not found. It may have been retried or discarded already.", Ke = "Message re-dispatched for processing.", We = "Failed message discarded.", z = "Only super admins can manage failed messages.", Xe = {
  "user.not_admin": z,
  "user.does_not_have_required_role": z
};
function Ze(s, g) {
  switch (g) {
    case "FailedMessageActionSuccess":
      return {
        kind: "success",
        message: s === "retry" ? Ke : We
      };
    case "FailedMessageNotFoundError":
      return { kind: "notFound", message: Je };
    default:
      return { kind: "error", message: Z };
  }
}
function q(s, g) {
  return re(s, Xe, g);
}
function j(s) {
  return s ? s.split("\\").pop() ?? s : "-";
}
function es(s, g) {
  return g <= 1 && s > 1 ? s - 1 : s;
}
const ss = (s) => {
  const g = y([]), f = y(0), b = y(!1), a = y(null), t = y(null), M = y(!1), C = y(null), $ = y(null), _ = y(null);
  async function h(v, u, m) {
    b.value = !0, a.value = null;
    try {
      const { data: D } = await s.query({
        query: de,
        variables: { queue: v, pagination: { page: u, limit: m } },
        fetchPolicy: "network-only"
      });
      g.value = D.failedMessages.failedMessages, f.value = D.failedMessages.total;
    } catch (D) {
      a.value = q(D, ze), g.value = [], f.value = 0;
    } finally {
      b.value = !1;
    }
  }
  async function x(v, u) {
    M.value = !0, t.value = null, C.value = null;
    try {
      const { data: m } = await s.query({
        query: ie,
        variables: { queue: v, id: u },
        fetchPolicy: "network-only"
      });
      t.value = m.failedMessage ?? null;
    } catch (m) {
      C.value = q(m, je);
    } finally {
      M.value = !1;
    }
  }
  async function I(v, u, m) {
    $.value = u, _.value = v;
    try {
      return Ze(v, await m());
    } catch (D) {
      return { kind: "error", message: q(D, Z) };
    } finally {
      $.value = null, _.value = null;
    }
  }
  function R(v, u) {
    return I("retry", u, async () => {
      const { data: m } = await s.mutate({
        mutation: ue,
        variables: { input: { queue: v, id: u } }
      });
      return m?.retryFailedMessage.__typename;
    });
  }
  function S(v, u) {
    return I("discard", u, async () => {
      const { data: m } = await s.mutate({
        mutation: ce,
        variables: { input: { queue: v, id: u } }
      });
      return m?.discardFailedMessage.__typename;
    });
  }
  return {
    failedMessages: g,
    total: f,
    isLoading: b,
    loadError: a,
    selectedMessage: t,
    isLoadingDetail: M,
    detailError: C,
    actingId: $,
    actingAction: _,
    fetchFailedMessages: h,
    fetchFailedMessage: x,
    retryFailedMessage: R,
    discardFailedMessage: S
  };
}, ts = { class: "nav nav-tabs" }, as = ["onClick"], ls = {
  key: 0,
  class: "alert alert-danger mt-3",
  role: "alert"
}, ns = { class: "mt-3" }, os = { key: 0 }, rs = { class: "table-responsive" }, is = { class: "table table-sm table-striped align-middle" }, ds = { key: 1 }, us = { key: 0 }, cs = ["colspan"], ms = { key: 1 }, gs = ["colspan"], ys = ["title"], fs = ["title"], vs = { class: "text-nowrap" }, bs = { class: "text-center" }, Ms = { class: "text-end text-nowrap" }, N = 25, ps = /* @__PURE__ */ Y({
  __name: "FailedMessagesView",
  setup(s) {
    const g = be(), f = me("https://payments.crank-fit.com/api/graphql/"), {
      failedMessages: b,
      total: a,
      isLoading: t,
      loadError: M,
      selectedMessage: C,
      isLoadingDetail: $,
      detailError: _,
      actingId: h,
      actingAction: x,
      fetchFailedMessages: I,
      fetchFailedMessage: R,
      retryFailedMessage: S,
      discardFailedMessage: v
    } = ss(f), u = y(Qe), m = y(1), D = y(!1), p = y(null), O = Q(
      () => G.find((i) => i.queue === u.value)?.hasPayfortDetails
    ), B = Q(() => O.value ? 8 : 7);
    function L() {
      return I(u.value, m.value, N);
    }
    function ee(i) {
      i !== u.value && (u.value = i, m.value = 1, L());
    }
    function se(i) {
      m.value = i, L();
    }
    function te(i) {
      return i ? W(i).format("YYYY-MM-DD HH:mm:ss") : "-";
    }
    function ae(i) {
      D.value = !0, R(u.value, i.id);
    }
    async function le(i) {
      await U(await S(u.value, i.id));
    }
    async function ne() {
      const i = p.value;
      if (i === null)
        return;
      const r = await v(u.value, i.id);
      p.value = null, await U(r);
    }
    async function U(i) {
      if (i.kind === "error") {
        g.error(i.message);
        return;
      }
      i.kind === "success" ? g.success(i.message) : g.warning(i.message), m.value = es(m.value, b.value.length), await L();
    }
    return ge(L), (i, r) => (n(), c("div", null, [
      r[10] || (r[10] = e("h4", { class: "mb-3" }, "Failed Messages", -1)),
      e("ul", ts, [
        (n(!0), c(w, null, H(l(G), (d) => (n(), c("li", {
          key: d.queue,
          class: "nav-item"
        }, [
          e("a", {
            href: "#",
            class: ve(["nav-link", { active: u.value === d.queue }]),
            onClick: fe((P) => ee(d.queue), ["prevent"])
          }, o(d.label), 11, as)
        ]))), 128))
      ]),
      l(M) ? (n(), c("div", ls, o(l(M)), 1)) : k("", !0),
      e("div", ns, [
        !l(t) && !l(M) ? (n(), c("p", os, o(l(a)) + " record(s) found", 1)) : k("", !0),
        e("div", rs, [
          e("table", is, [
            e("thead", null, [
              e("tr", null, [
                r[4] || (r[4] = e("th", null, "ID", -1)),
                r[5] || (r[5] = e("th", null, "Summary", -1)),
                O.value ? (n(), c(w, { key: 0 }, [
                  r[2] || (r[2] = e("th", null, "Merchant Ref", -1)),
                  r[3] || (r[3] = e("th", null, "Amount", -1))
                ], 64)) : (n(), c("th", ds, "Message Class")),
                r[6] || (r[6] = e("th", null, "Exception", -1)),
                r[7] || (r[7] = e("th", null, "Failed At", -1)),
                r[8] || (r[8] = e("th", { class: "text-center" }, "Retries", -1)),
                r[9] || (r[9] = e("th", null, null, -1))
              ])
            ]),
            e("tbody", null, [
              l(t) ? (n(), c("tr", us, [
                e("td", {
                  colspan: B.value,
                  class: "text-center"
                }, [
                  E(X, { text: "Loading..." })
                ], 8, cs)
              ])) : l(b).length === 0 && !l(M) ? (n(), c("tr", ms, [
                e("td", {
                  colspan: B.value,
                  class: "text-center text-muted py-3"
                }, " No failed messages in this queue ", 8, gs)
              ])) : (n(!0), c(w, { key: 2 }, H(l(b), (d) => (n(), c("tr", {
                key: d.id
              }, [
                e("td", null, [
                  e("code", null, o(d.id), 1)
                ]),
                e("td", null, o(d.summary ?? "-"), 1),
                O.value ? (n(), c(w, { key: 0 }, [
                  e("td", null, o(d.payfortDetails?.merchantReference ?? "-"), 1),
                  e("td", null, o(d.payfortDetails?.amount ?? "-"), 1)
                ], 64)) : (n(), c("td", {
                  key: 1,
                  title: d.messageClass
                }, [
                  e("code", null, o(l(j)(d.messageClass)), 1)
                ], 8, ys)),
                e("td", {
                  title: d.exceptionClass ?? void 0
                }, [
                  e("code", null, o(l(j)(d.exceptionClass)), 1)
                ], 8, fs),
                e("td", vs, o(te(d.failedAt)), 1),
                e("td", bs, o(d.retryCount), 1),
                e("td", Ms, [
                  E(F, {
                    text: "View",
                    type: "button",
                    variant: "secondary",
                    size: "sm",
                    disabled: l(h) !== null,
                    onOnClick: (P) => ae(d)
                  }, null, 8, ["disabled", "onOnClick"]),
                  E(F, {
                    text: "Retry",
                    type: "button",
                    size: "sm",
                    class: "ms-1",
                    "is-loading": l(h) === d.id && l(x) === "retry",
                    disabled: l(h) !== null,
                    onOnClick: (P) => le(d)
                  }, null, 8, ["is-loading", "disabled", "onOnClick"]),
                  E(F, {
                    text: "Discard",
                    type: "button",
                    variant: "danger",
                    size: "sm",
                    class: "ms-1",
                    disabled: l(h) !== null,
                    onOnClick: (P) => p.value = d
                  }, null, 8, ["disabled", "onOnClick"])
                ])
              ]))), 128))
            ])
          ])
        ]),
        l(a) > N ? (n(), A(ye, {
          key: `${u.value}-${l(a)}`,
          page: m.value,
          limit: N,
          total: l(a),
          onPageChanged: se
        }, null, 8, ["page", "total"])) : k("", !0)
      ]),
      D.value ? (n(), A(Oe, {
        key: 1,
        message: l(C),
        "is-loading": l($),
        error: l(_),
        onClose: r[0] || (r[0] = (d) => D.value = !1)
      }, null, 8, ["message", "is-loading", "error"])) : k("", !0),
      p.value !== null ? (n(), A(He, {
        key: 2,
        "message-id": p.value.id,
        summary: p.value.summary ?? null,
        "is-loading": l(h) === p.value.id && l(x) === "discard",
        onConfirm: ne,
        onCancel: r[1] || (r[1] = (d) => p.value = null)
      }, null, 8, ["message-id", "summary", "is-loading"])) : k("", !0)
    ]));
  }
});
export {
  ps as default
};
