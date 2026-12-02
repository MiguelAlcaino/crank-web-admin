import { aa as r, ab as p, ac as o, j as s, L as E, M as g, d as C, c as h, o as A } from "./index-K5ttBSFJ.js";
const f = r`
  fragment TransactionRecordListFields on TransactionRecord {
    id
    amount
    status
    created
    customerName
    customerEmail
    siteName
    isRefundable
    creditCardLastFourDigits
    authorizationCode
    items {
      id
      name
      quantity
      amount
    }
  }
`, m = r`
  fragment TransactionRecordDetailFields on TransactionRecord {
    id
    creditCardChargeId
    creditCardHolderName
    creditCardLastFourDigits
    amount
    taxAmount
    subTotal
    status
    created
    refundDate
    authorizationCode
    installments
    merchantPurchaseId
    siteCustomer {
      identifiableUser {
        id
      }
    }
    customerName
    customerEmail
    siteName
    isRefundable
    items {
      id
      name
      quantity
      amount
    }
  }
`, D = r`
  mutation RefundTransaction($id: ID!) {
    refundTransaction(id: $id)
  }
`, N = r`
  query TransactionRecords($filter: TransactionRecordFilterInput, $pagination: PaginationInput) {
    transactionRecords(filter: $filter, pagination: $pagination) {
      items {
        ...TransactionRecordListFields
        shoppingCart {
          currency
        }
      }
      totalCount
      page
      limit
    }
  }
  ${f}
`, S = r`
  query TransactionRecord($id: ID!) {
    transactionRecord(id: $id) {
      ...TransactionRecordDetailFields
      shoppingCart {
        id
        currency
        items {
          id
          quantity
          subtotal
          variant {
            id
            name
            price
          }
        }
      }
    }
  }
  ${m}
`, O = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  TRANSACTION_RECORDS_QUERY: N,
  TRANSACTION_RECORD_QUERY: S
}, Symbol.toStringTag, { value: "Module" })), v = r`
  query TransactionRecords($filter: TransactionRecordFilterInput, $pagination: PaginationInput) {
    transactionRecords(filter: $filter, pagination: $pagination) {
      items {
        ...TransactionRecordListFields
        paymentMethod
        isPaymentLinkSale
        paymentLinkTitle
      }
      totalCount
      page
      limit
    }
  }
  ${f}
`, I = r`
  query TransactionRecord($id: ID!) {
    transactionRecord(id: $id) {
      ...TransactionRecordDetailFields
      paymentMethod
      isPaymentLinkSale
      paymentLinkTitle
      payfortAuthorizationCode
      serviceExpirationDate
      userCountry
      mindbodyCheckoutFail
      merchantResponse
      paymentGatewayResponse
      refundResponse
    }
  }
  ${m}
`, b = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  TRANSACTION_RECORDS_QUERY: v,
  TRANSACTION_RECORD_QUERY: I
}, Symbol.toStringTag, { value: "Module" })), F = {
  "transaction_record.not_found": "The transaction no longer exists",
  "transaction_record.already_refunded": "This transaction has already been refunded",
  "transaction_record.refund_window_expired": "The refund window for this transaction has expired",
  "transaction_record.payfort_refund_failed": "Payfort rejected the refund"
}, L = "Failed to process refund";
function $(t) {
  const i = p(t);
  return i && F[i] || L;
}
const { TRANSACTION_RECORDS_QUERY: U, TRANSACTION_RECORD_QUERY: k } = E(g.TransactionShoppingCart) ? O : b, M = (t) => {
  const i = s(null), d = s(null), c = s(!1), u = s(!1), a = s(!1), l = s("");
  async function _(n, e) {
    c.value = !0, a.value = !1;
    try {
      const { data: R } = await t.query({
        query: U,
        variables: {
          filter: n && Object.keys(n).length > 0 ? n : void 0,
          pagination: e
        },
        fetchPolicy: "network-only"
      });
      i.value = R.transactionRecords;
    } catch {
      a.value = !0, l.value = "Failed to load transactions";
    } finally {
      c.value = !1;
    }
  }
  async function T(n) {
    c.value = !0, a.value = !1, d.value = null;
    try {
      const { data: e } = await t.query({
        query: k,
        variables: { id: n },
        fetchPolicy: "network-only"
      });
      d.value = e.transactionRecord;
    } catch {
      a.value = !0, l.value = "Failed to load transaction";
    } finally {
      c.value = !1;
    }
  }
  async function y(n) {
    u.value = !0, a.value = !1;
    try {
      const { data: e } = await t.mutate({
        mutation: D,
        variables: { id: n }
      });
      return !!e?.refundTransaction;
    } catch (e) {
      return a.value = !0, l.value = $(e), !1;
    } finally {
      u.value = !1;
    }
  }
  return {
    listResult: o(i),
    detail: o(d),
    isLoading: o(c),
    isRefunding: o(u),
    hasError: o(a),
    errorMessage: o(l),
    fetchList: _,
    fetchDetail: T,
    refund: y
  };
}, q = ["title"], w = /* @__PURE__ */ C({
  __name: "PaymentLinkBadge",
  props: {
    title: {}
  },
  setup(t) {
    return (i, d) => (A(), h("span", {
      class: "badge text-bg-info",
      title: t.title || void 0,
      "data-test": "payment-link-badge"
    }, " Payment link ", 8, q));
  }
});
export {
  w as _,
  M as u
};
