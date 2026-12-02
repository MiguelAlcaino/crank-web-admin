import { ab as j, ac as w, L as N, M as D, ad as K, j as g, aa as O, ae as Q, af as z, d as q, c as l, a as e, w as H, y as M, t as i, F, h as _, b as E, g as U, o as r, s as J, D as W, E as X, ag as Z, e as f, f as ee, N as T, a9 as te, J as ae, H as se, r as ne, C as oe } from "./index-BOHbbpdR.js";
const x = {
  "temporal_transaction.not_found": "not_found",
  "temporal_transaction.already_completed": "already_done",
  "temporal_transaction.feedback_in_progress": "in_progress",
  "temporal_transaction.already_sold": "already_sold"
}, L = {
  "Temporal Transaction not found": "not_found",
  "This temporal transactions seemed to be processed successfully already": "already_done"
};
function re(o) {
  const m = j(o);
  if (m && x[m])
    return x[m];
  const b = o?.graphQLErrors?.[0]?.extensions?.debugMessage;
  return typeof b == "string" && L[b] ? L[b] : "error";
}
const le = O`
  query IncompleteFeedbacks(
    $filter: IncompleteTransactionFeedbackFilterInput
    $pagination: PaginationInput
  ) {
    incompleteTransactionFeedbacks(filter: $filter, pagination: $pagination) {
      totalCount
      page
      limit
      items {
        id
        merchantReference
        status
        feedbackTryNumber
        feedbackStatusUpdatedAt
        created
        siteCustomer {
          id
          siteUserInfo {
            site
            externalUserId
          }
          identifiableUser {
            id
            user {
              firstName
              lastName
              email
            }
          }
        }
      }
    }
  }
`, ie = O`
  mutation RetryTransactionFeedback($id: ID!) {
    retryTransactionFeedback(id: $id)
  }
`, de = (o, m = N(D.RecordFromMindbodySale)) => {
  const b = g(null), s = g(!1), c = g(!1), y = g(""), u = g(null);
  async function v(t, h) {
    s.value = !0, c.value = !1;
    try {
      const { data: R } = await o.query({
        query: m ? K : le,
        variables: {
          filter: t && Object.keys(t).length > 0 ? t : void 0,
          pagination: h
        },
        fetchPolicy: "network-only"
      });
      b.value = R.incompleteTransactionFeedbacks;
    } catch {
      c.value = !0, y.value = "Failed to load incomplete feedbacks";
    } finally {
      s.value = !1;
    }
  }
  async function p(t) {
    u.value = t;
    try {
      return await o.mutate({
        mutation: ie,
        variables: { id: t }
      }), "success";
    } catch (h) {
      return re(h);
    } finally {
      u.value = null;
    }
  }
  return {
    listResult: w(b),
    isLoading: w(s),
    hasError: w(c),
    errorMessage: w(y),
    retryingId: w(u),
    fetchList: v,
    retry: p
  };
}, V = {
  "temporal_transaction.not_found": "This transaction no longer exists.",
  "temporal_transaction.already_completed": "This transaction is completed already; there is nothing to record.",
  "temporal_transaction.already_sold": "Mindbody has already sold this transaction and it has a record; finish the rest by hand.",
  "temporal_transaction.not_awaiting_review": "This transaction is not awaiting review: only a paid transaction left with no sale recorded can be completed from a Mindbody sale.",
  "temporal_transaction.feedback_in_progress": "A delivery of this feedback is being processed right now. Try again in a few minutes.",
  "temporal_transaction.paid_with_gift_card": "A gift card paid part of this transaction, so it cannot be completed from a Mindbody sale. Finish it by hand.",
  "mindbody_sale.not_found": "This customer has no Mindbody sale with that id since the transaction was created.",
  "mindbody_sale.returned": "That Mindbody sale was returned.",
  "mindbody_sale.other_service": "That Mindbody sale is not of this transaction's package alone.",
  "mindbody_sale.amount_mismatch": "The amount paid in that Mindbody sale is not this transaction's total.",
  "mindbody_sale.outside_transaction_window": "That Mindbody sale is dated before this transaction was created.",
  "mindbody_sale.other_transaction": "That Mindbody sale is tagged with another transaction's merchant reference: it belongs to that transaction.",
  "mindbody_sale.already_recorded": "That Mindbody sale is already recorded for a transaction.",
  "mindbody_sale.lookup_failed": "Mindbody could not be reached to check the sale. Nothing was recorded; try again later.",
  "user.not_authorized": "Your session has expired. Log in again.",
  "user.not_admin": "Only admins can complete a transaction from a Mindbody sale."
}, I = "Recording the Mindbody sale failed. Please try again later.";
function ce(o) {
  const m = o.trim();
  return /^\d+$/.test(m) && Number(m) > 0 ? m : null;
}
function ue(o) {
  return o ? o.__typename === "TransactionRecord" ? { recorded: !0 } : {
    recorded: !1,
    message: V[o.code] ?? I
  } : { recorded: !1, message: I };
}
async function me(o, m, b) {
  try {
    const { data: s } = await o.mutate({
      mutation: Q,
      variables: { id: m, mindbodySaleId: b }
    });
    return ue(s?.recordTransactionFromMindbodySale);
  } catch (s) {
    return {
      recorded: !1,
      message: z(
        s,
        V,
        I
      )
    };
  }
}
const be = { class: "modal-mask" }, ye = {
  class: "modal-dialog",
  role: "document"
}, fe = { class: "modal-content" }, pe = { class: "modal-header" }, he = { class: "modal-body" }, _e = { class: "mb-2" }, ge = ["disabled"], ve = {
  key: 0,
  class: "alert alert-danger mt-3 mb-0",
  role: "alert"
}, ke = { class: "modal-footer" }, we = ["disabled"], Re = {
  key: 0,
  class: "spinner-border spinner-border-sm"
}, Me = /* @__PURE__ */ q({
  __name: "RecordFromMindbodySaleModal",
  props: {
    feedback: {},
    apolloClient: {}
  },
  emits: ["recorded", "close"],
  setup(o, { emit: m }) {
    const b = o, s = m, c = g(""), y = g(!1), u = g(null);
    async function v() {
      const p = ce(c.value);
      if (p === null) {
        u.value = "Enter the Mindbody sale id: a positive whole number.";
        return;
      }
      u.value = null, y.value = !0;
      try {
        const t = await me(
          b.apolloClient,
          b.feedback.id,
          p
        );
        if (t.recorded) {
          s("recorded");
          return;
        }
        u.value = t.message;
      } finally {
        y.value = !1;
      }
    }
    return (p, t) => (r(), l("div", be, [
      e("div", ye, [
        e("div", fe, [
          e("div", pe, [
            t[3] || (t[3] = e("h5", { class: "modal-title" }, "Record from Mindbody sale", -1)),
            e("button", {
              type: "button",
              class: "btn-close",
              "aria-label": "Close",
              onClick: t[0] || (t[0] = (h) => s("close"))
            })
          ]),
          e("form", {
            onSubmit: H(v, ["prevent"]),
            autocomplete: "off"
          }, [
            e("div", he, [
              e("p", _e, [
                t[4] || (t[4] = M(" Merchant reference ", -1)),
                e("strong", null, i(o.feedback.merchantReference ?? "-"), 1),
                o.feedback.siteCustomer?.identifiableUser?.user ? (r(), l(F, { key: 0 }, [
                  M(" · " + i(o.feedback.siteCustomer.identifiableUser.user.firstName) + " " + i(o.feedback.siteCustomer.identifiableUser.user.lastName) + " (" + i(o.feedback.siteCustomer.identifiableUser.user.email) + ") ", 1)
                ], 64)) : _("", !0)
              ]),
              t[5] || (t[5] = e("div", { class: "alert alert-warning small" }, " Use only after checking in Mindbody that this sale is this customer's purchase of this package. The transaction is completed from the sale without buying it again, as if the payment had gone through: the purchase email, VOD and membership follow. ", -1)),
              t[6] || (t[6] = e("label", {
                for: "record-sale-id",
                class: "form-label"
              }, "Mindbody sale id", -1)),
              E(e("input", {
                id: "record-sale-id",
                "onUpdate:modelValue": t[1] || (t[1] = (h) => c.value = h),
                class: "form-control",
                type: "text",
                inputmode: "numeric",
                placeholder: "e.g. 72463",
                disabled: y.value
              }, null, 8, ge), [
                [U, c.value]
              ]),
              u.value ? (r(), l("div", ve, i(u.value), 1)) : _("", !0)
            ]),
            e("div", ke, [
              e("button", {
                type: "button",
                class: "btn btn-secondary",
                onClick: t[2] || (t[2] = (h) => s("close"))
              }, "Cancel"),
              e("button", {
                type: "submit",
                class: "btn btn-primary",
                disabled: y.value
              }, [
                t[7] || (t[7] = M(" Record sale ", -1)),
                y.value ? (r(), l("span", Re)) : _("", !0)
              ], 8, we)
            ])
          ], 32)
        ])
      ])
    ]));
  }
}), Ce = /* @__PURE__ */ J(Me, [["__scopeId", "data-v-3104a8c8"]]), Te = { class: "row mb-3" }, Se = { class: "col-md-4" }, Fe = { class: "col-md-3" }, Ee = {
  key: 0,
  class: "text-center py-4"
}, Ue = {
  key: 1,
  class: "alert alert-danger"
}, Ie = { key: 2 }, $e = { class: "text-muted small mb-2" }, Ae = { class: "table table-striped table-sm" }, xe = { key: 0 }, Le = { class: "text-muted" }, Ne = {
  key: 1,
  class: "text-muted"
}, De = { class: "badge text-bg-warning" }, Oe = {
  key: 0,
  class: "badge text-bg-danger ms-1",
  title: "Mindbody may already hold this sale: check it in Mindbody before acting"
}, qe = ["disabled", "onClick"], Ve = { key: 0 }, Be = { key: 1 }, Pe = { key: 2 }, Ge = ["onClick"], S = 25, je = /* @__PURE__ */ q({
  __name: "IncompleteTransactionFeedbackListView",
  setup(o) {
    const b = W("https://payments.crank-fit.com/api/graphql/"), s = de(b), c = oe(), y = g(""), u = g(""), v = g(1), p = ne({}), t = N(D.RecordFromMindbodySale), h = g(null);
    async function R() {
      h.value = null, c.success("Transaction completed from the Mindbody sale"), await k();
    }
    function $(d) {
      return d ? new Date(d).toLocaleString() : "-";
    }
    async function k() {
      const d = {};
      y.value && (d.email = y.value), u.value && (d.createdAfter = new Date(u.value).toISOString()), await s.fetchList(
        Object.keys(d).length > 0 ? d : void 0,
        { page: v.value, limit: S }
      );
    }
    async function A() {
      v.value = 1, await k();
    }
    async function B() {
      y.value = "", u.value = "", v.value = 1, await k();
    }
    async function P(d) {
      v.value = d, await k();
    }
    async function G(d) {
      const n = await s.retry(d);
      n === "success" ? c.success("Retry dispatched — the row will disappear once processing completes") : n === "not_found" ? c.warning("Record not found — it may have been completed already") : n === "already_done" ? c.info("Already processed successfully") : n === "in_progress" ? c.info("A delivery of this feedback is being processed right now") : n === "already_sold" ? c.warning("Mindbody has already sold this purchase; finish the rest by hand") : c.error("Retry failed — please try again later"), p[d] = 5;
      const C = setInterval(async () => {
        p[d]--, p[d] <= 0 && (clearInterval(C), delete p[d], await k());
      }, 1e3);
    }
    return X(k), (d, n) => {
      const C = ae("router-link");
      return r(), l("div", null, [
        n[7] || (n[7] = e("h4", null, "Incomplete Transaction Feedbacks", -1)),
        e("div", Te, [
          e("div", Se, [
            E(e("input", {
              type: "text",
              "onUpdate:modelValue": n[0] || (n[0] = (a) => y.value = a),
              class: "form-control form-control-sm",
              placeholder: "Customer email",
              onKeyup: Z(A, ["enter"])
            }, null, 544), [
              [U, y.value]
            ])
          ]),
          e("div", Fe, [
            E(e("input", {
              type: "date",
              "onUpdate:modelValue": n[1] || (n[1] = (a) => u.value = a),
              class: "form-control form-control-sm"
            }, null, 512), [
              [U, u.value]
            ])
          ]),
          e("div", { class: "col-md-2" }, [
            e("button", {
              class: "btn btn-primary btn-sm me-2",
              onClick: A
            }, "Filter"),
            e("button", {
              class: "btn btn-outline-secondary btn-sm",
              onClick: B
            }, "Clear")
          ])
        ]),
        f(s).isLoading.value ? (r(), l("div", Ee, [...n[3] || (n[3] = [
          e("div", {
            class: "spinner-border",
            role: "status"
          }, null, -1)
        ])])) : _("", !0),
        f(s).hasError.value ? (r(), l("div", Ue, i(f(s).errorMessage.value), 1)) : _("", !0),
        f(s).listResult.value && !f(s).isLoading.value ? (r(), l("div", Ie, [
          e("p", $e, i(f(s).listResult.value.totalCount) + " record(s) found ", 1),
          e("table", Ae, [
            n[6] || (n[6] = e("thead", null, [
              e("tr", null, [
                e("th", null, "Merchant Ref"),
                e("th", null, "Customer"),
                e("th", null, "Site"),
                e("th", null, "Status"),
                e("th", null, "Try #"),
                e("th", null, "Last Updated"),
                e("th", null, "Created"),
                e("th", null, "Actions")
              ])
            ], -1)),
            e("tbody", null, [
              f(s).listResult.value.items.length === 0 ? (r(), l("tr", xe, [...n[4] || (n[4] = [
                e("td", {
                  colspan: "8",
                  class: "text-center text-muted py-3"
                }, "No incomplete feedbacks found", -1)
              ])])) : _("", !0),
              (r(!0), l(F, null, ee(f(s).listResult.value.items, (a) => (r(), l("tr", {
                key: a.id
              }, [
                e("td", null, i(a.merchantReference ?? "-"), 1),
                e("td", null, [
                  a.siteCustomer?.identifiableUser ? (r(), l(F, { key: 0 }, [
                    a.siteCustomer.identifiableUser.id ? (r(), T(C, {
                      key: 0,
                      to: { name: "admin_customer_profile", params: { id: a.siteCustomer.identifiableUser.id } }
                    }, {
                      default: se(() => [
                        M(i(a.siteCustomer.identifiableUser.user?.firstName) + " " + i(a.siteCustomer.identifiableUser.user?.lastName), 1)
                      ]),
                      _: 2
                    }, 1032, ["to"])) : _("", !0),
                    n[5] || (n[5] = e("br", null, null, -1)),
                    e("small", Le, i(a.siteCustomer.identifiableUser.user?.email), 1)
                  ], 64)) : (r(), l("span", Ne, "—"))
                ]),
                e("td", null, i(a.siteCustomer?.siteUserInfo?.site ?? "-"), 1),
                e("td", null, [
                  e("span", De, i(a.status), 1),
                  a.awaitingReview ? (r(), l("span", Oe, " Awaiting review ")) : _("", !0)
                ]),
                e("td", null, i(a.feedbackTryNumber), 1),
                e("td", null, i($(a.feedbackStatusUpdatedAt)), 1),
                e("td", null, i($(a.created)), 1),
                e("td", null, [
                  e("button", {
                    class: "btn btn-outline-primary btn-sm",
                    disabled: f(s).retryingId.value === a.id || a.id in p,
                    onClick: (Y) => G(a.id)
                  }, [
                    f(s).retryingId.value === a.id ? (r(), l("span", Ve, "Retrying…")) : a.id in p ? (r(), l("span", Be, "Wait " + i(p[a.id]) + "s", 1)) : (r(), l("span", Pe, "Retry"))
                  ], 8, qe),
                  f(t) && a.awaitingReview ? (r(), l("button", {
                    key: 0,
                    class: "btn btn-outline-success btn-sm ms-1",
                    onClick: (Y) => h.value = a
                  }, " Record from Mindbody sale ", 8, Ge)) : _("", !0)
                ])
              ]))), 128))
            ])
          ]),
          f(s).listResult.value.totalCount > S ? (r(), T(te, {
            key: 0,
            page: v.value,
            limit: S,
            total: f(s).listResult.value.totalCount,
            onPageChanged: P
          }, null, 8, ["page", "total"])) : _("", !0)
        ])) : _("", !0),
        h.value ? (r(), T(Ce, {
          key: 3,
          feedback: h.value,
          "apollo-client": f(b),
          onRecorded: R,
          onClose: n[2] || (n[2] = (a) => h.value = null)
        }, null, 8, ["feedback", "apollo-client"])) : _("", !0)
      ]);
    };
  }
});
export {
  je as default
};
