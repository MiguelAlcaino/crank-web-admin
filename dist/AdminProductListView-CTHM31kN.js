import { d as B, o as d, c, a as t, t as f, i as L, H as K, h as k, e as m, V as X, s as W, W as g, r as Y, w as Z, b, g as O, X as D, y as E, j as T, Y as J, Z as U, $ as Q, a0 as ee, a1 as te, D as se, G as oe, E as ae, F as ie, f as le, N as R, k as q, C as ne, K as re, a2 as ue, O as de } from "./index-BOHbbpdR.js";
const ce = { class: "category-section mb-4" }, pe = { class: "category-title" }, me = { class: "list-group-item d-flex justify-content-between align-items-center" }, be = { class: "d-flex align-items-center" }, ye = { class: "fw-bold" }, fe = { class: "ms-2 text-muted" }, ve = {
  key: 0,
  class: "ms-2 small text-muted"
}, ge = {
  key: 1,
  class: "badge bg-secondary ms-2"
}, ke = {
  key: 2,
  class: "badge bg-info ms-2"
}, he = ["onClick"], Pe = {
  key: 0,
  class: "text-muted text-center py-3 empty-placeholder"
}, Te = /* @__PURE__ */ B({
  __name: "AdminProductCategoryList",
  props: {
    title: {},
    products: {},
    groupName: {}
  },
  emits: ["update:products", "edit"],
  setup(s, { emit: n }) {
    const i = n;
    function r(o) {
      return Math.round(o).toString();
    }
    return (o, p) => (d(), c("div", ce, [
      t("h5", pe, f(s.title), 1),
      L(m(X), {
        "model-value": s.products,
        "onUpdate:modelValue": p[0] || (p[0] = (l) => i("update:products", l)),
        group: s.groupName,
        "item-key": "id",
        class: "list-group package-list"
      }, {
        item: K(({ element: l }) => [
          t("div", me, [
            t("div", be, [
              p[1] || (p[1] = t("i", { class: "bi bi-grip-vertical me-2 drag-handle" }, null, -1)),
              t("div", null, [
                t("span", ye, f(l.name), 1),
                t("span", fe, "AED " + f(r(l.price)), 1),
                l.customTitle ? (d(), c("span", ve, ' (shown as "' + f(l.customTitle) + '") ', 1)) : k("", !0),
                l.isVisible ? k("", !0) : (d(), c("span", ge, "Hidden")),
                l.muviEnabled ? (d(), c("span", ke, " VOD " + f(l.muviNumberOfDays) + "d ", 1)) : k("", !0)
              ])
            ]),
            t("button", {
              type: "button",
              class: "btn btn-primary btn-sm",
              onClick: (h) => i("edit", l)
            }, " Edit ", 8, he)
          ])
        ]),
        _: 1
      }, 8, ["model-value", "group"]),
      s.products.length === 0 ? (d(), c("div", Pe, " No packages in this category. Drag packages here. ")) : k("", !0)
    ]));
  }
}), Ce = /* @__PURE__ */ W(Te, [["__scopeId", "data-v-3ad55e5a"]]), I = [
  { category: g.Regular, title: "Regular" },
  { category: g.Trial, title: "Trial" },
  { category: g.Vod, title: "VOD" },
  { category: g.Special, title: "Special" },
  { category: g.Membership, title: "Membership" }
];
function N() {
  return {
    [g.Regular]: [],
    [g.Trial]: [],
    [g.Vod]: [],
    [g.Special]: [],
    [g.Membership]: []
  };
}
function Oe(s) {
  const n = N();
  for (const i of s)
    n[i.category].push(i);
  for (const { category: i } of I)
    n[i] = n[i].map((r, o) => ({ product: r, index: o })).sort((r, o) => r.product.displayOrder - o.product.displayOrder || r.index - o.index).map(({ product: r }) => r);
  return n;
}
function Ve(s) {
  return I.map(({ category: n }) => ({
    category: n,
    productIds: s[n].map((i) => i.id)
  }));
}
function De(s) {
  return {
    isVisible: s.isVisible,
    customTitle: s.customTitle ?? "",
    subtitle: s.subtitle ?? "",
    textPayButton: s.textPayButton ?? "",
    errorMessageWhenTryingToPurchase: s.errorMessageWhenTryingToPurchase ?? "",
    popupTitleAfterClickOnBuy: s.popupTitleAfterClickOnBuy ?? "",
    popupDescriptionAfterClickOnBuy: s.popupDescriptionAfterClickOnBuy ?? "",
    isMembership: s.isMembership,
    isTrialPackage: s.isTrialPackage,
    isClassPassPackage: s.isClassPassPackage,
    doesItRequireSmsVerification: s.doesItRequireSmsVerification,
    muviEnabled: s.muviEnabled,
    muviNumberOfDays: s.muviNumberOfDays ?? null
  };
}
function x(s) {
  const n = s.trim();
  return n === "" ? null : n;
}
function xe(s) {
  return {
    isVisible: s.isVisible,
    customTitle: x(s.customTitle),
    subtitle: x(s.subtitle),
    textPayButton: x(s.textPayButton),
    errorMessageWhenTryingToPurchase: x(s.errorMessageWhenTryingToPurchase),
    popupTitleAfterClickOnBuy: x(s.popupTitleAfterClickOnBuy),
    popupDescriptionAfterClickOnBuy: x(s.popupDescriptionAfterClickOnBuy),
    isMembership: s.isMembership,
    isTrialPackage: s.isTrialPackage,
    isClassPassPackage: s.isClassPassPackage,
    doesItRequireSmsVerification: s.doesItRequireSmsVerification,
    muviEnabled: s.muviEnabled,
    muviNumberOfDays: s.muviEnabled ? s.muviNumberOfDays : null
  };
}
function _e(s) {
  return s.muviEnabled && (s.muviNumberOfDays === null || s.muviNumberOfDays < 1) ? "A package that activates VOD needs at least 1 VOD day." : null;
}
function we(s) {
  switch (s.__typename) {
    case "AdminProduct":
      return null;
    case "ProductNotFound":
      return "This package no longer exists. Sync the packages and try again.";
    case "InvalidProductVodDaysError":
      return "A package that activates VOD needs at least 1 VOD day.";
  }
}
const Ae = { class: "modal-mask" }, Me = {
  class: "modal-dialog modal-lg modal-dialog-scrollable",
  role: "document"
}, Se = { class: "modal-content" }, $e = { class: "modal-header" }, Ee = { class: "modal-title" }, Ne = { class: "modal-body" }, Be = { class: "table table-sm align-middle" }, Ie = { class: "row" }, Ue = { class: "col-md-6 mb-3" }, Re = ["placeholder"], qe = { class: "col-md-6 mb-3" }, Le = { class: "col-md-6 mb-3" }, We = { class: "col-md-6 mb-3" }, Fe = { class: "col-md-12 mb-3" }, je = { class: "col-md-12 mb-3" }, Ge = { class: "form-check mb-2" }, He = { class: "form-check mb-2" }, ze = { class: "form-check mb-2" }, Ke = { class: "form-check mb-2" }, Xe = { class: "form-check mb-3" }, Ye = { class: "form-check mb-2" }, Ze = {
  key: 0,
  class: "mb-3 col-md-6"
}, Je = {
  key: 1,
  class: "alert alert-danger mb-0"
}, Qe = { class: "modal-footer" }, et = ["disabled"], tt = {
  key: 0,
  class: "spinner-border spinner-border-sm"
}, st = /* @__PURE__ */ B({
  __name: "AdminProductEditModal",
  props: {
    product: {},
    apolloClient: {}
  },
  emits: ["saved", "close"],
  setup(s, { emit: n }) {
    const i = s, r = n, o = Y(De(i.product)), p = T(!1), l = T(null);
    async function h() {
      if (l.value = _e(o), l.value === null) {
        p.value = !0;
        try {
          const { data: C } = await i.apolloClient.mutate({
            mutation: J,
            variables: { id: i.product.id, input: xe(o) }
          }), e = C?.updateProduct;
          if (!e) {
            l.value = U;
            return;
          }
          if (e.__typename === "AdminProduct") {
            r("saved", e);
            return;
          }
          l.value = we(e);
        } catch {
          l.value = U;
        } finally {
          p.value = !1;
        }
      }
    }
    return (C, e) => (d(), c("div", Ae, [
      t("div", Me, [
        t("div", Se, [
          t("div", $e, [
            t("h5", Ee, "Editing " + f(s.product.name), 1),
            t("button", {
              type: "button",
              class: "btn-close",
              "aria-label": "Close",
              onClick: e[0] || (e[0] = (a) => r("close"))
            })
          ]),
          t("form", {
            onSubmit: Z(h, ["prevent"]),
            autocomplete: "off"
          }, [
            t("div", Ne, [
              t("table", Be, [
                t("tbody", null, [
                  t("tr", null, [
                    e[15] || (e[15] = t("th", null, "Mindbody ID", -1)),
                    t("td", null, f(s.product.mindbodyId), 1)
                  ]),
                  t("tr", null, [
                    e[16] || (e[16] = t("th", null, "Mindbody title", -1)),
                    t("td", null, f(s.product.name), 1)
                  ]),
                  t("tr", null, [
                    e[17] || (e[17] = t("th", null, "Mindbody price", -1)),
                    t("td", null, "AED " + f(Math.round(s.product.price)), 1)
                  ])
                ])
              ]),
              t("div", Ie, [
                t("div", Ue, [
                  e[18] || (e[18] = t("label", {
                    for: "product-custom-title",
                    class: "form-label"
                  }, "Custom title", -1)),
                  b(t("input", {
                    id: "product-custom-title",
                    "onUpdate:modelValue": e[1] || (e[1] = (a) => o.customTitle = a),
                    class: "form-control",
                    type: "text",
                    placeholder: s.product.name
                  }, null, 8, Re), [
                    [O, o.customTitle]
                  ])
                ]),
                t("div", qe, [
                  e[19] || (e[19] = t("label", {
                    for: "product-subtitle",
                    class: "form-label"
                  }, "Subtitle", -1)),
                  b(t("input", {
                    id: "product-subtitle",
                    "onUpdate:modelValue": e[2] || (e[2] = (a) => o.subtitle = a),
                    class: "form-control"
                  }, null, 512), [
                    [O, o.subtitle]
                  ])
                ]),
                t("div", Le, [
                  e[20] || (e[20] = t("label", {
                    for: "product-pay-button",
                    class: "form-label"
                  }, "Text inside Pay button", -1)),
                  b(t("input", {
                    id: "product-pay-button",
                    "onUpdate:modelValue": e[3] || (e[3] = (a) => o.textPayButton = a),
                    class: "form-control"
                  }, null, 512), [
                    [O, o.textPayButton]
                  ])
                ]),
                t("div", We, [
                  e[21] || (e[21] = t("label", {
                    for: "product-error-message",
                    class: "form-label"
                  }, " Error message when it's not possible to purchase the package ", -1)),
                  b(t("input", {
                    id: "product-error-message",
                    "onUpdate:modelValue": e[4] || (e[4] = (a) => o.errorMessageWhenTryingToPurchase = a),
                    class: "form-control"
                  }, null, 512), [
                    [O, o.errorMessageWhenTryingToPurchase]
                  ])
                ]),
                t("div", Fe, [
                  e[22] || (e[22] = t("label", {
                    for: "product-popup-title",
                    class: "form-label"
                  }, " Terms and conditions popup's title ", -1)),
                  b(t("input", {
                    id: "product-popup-title",
                    "onUpdate:modelValue": e[5] || (e[5] = (a) => o.popupTitleAfterClickOnBuy = a),
                    class: "form-control"
                  }, null, 512), [
                    [O, o.popupTitleAfterClickOnBuy]
                  ])
                ]),
                t("div", je, [
                  e[23] || (e[23] = t("label", {
                    for: "product-popup-description",
                    class: "form-label"
                  }, " Terms and conditions displayed in a popup ", -1)),
                  b(t("textarea", {
                    id: "product-popup-description",
                    "onUpdate:modelValue": e[6] || (e[6] = (a) => o.popupDescriptionAfterClickOnBuy = a),
                    class: "form-control",
                    rows: "4"
                  }, null, 512), [
                    [O, o.popupDescriptionAfterClickOnBuy]
                  ])
                ])
              ]),
              t("div", Ge, [
                b(t("input", {
                  id: "product-is-visible",
                  "onUpdate:modelValue": e[7] || (e[7] = (a) => o.isVisible = a),
                  class: "form-check-input",
                  type: "checkbox"
                }, null, 512), [
                  [D, o.isVisible]
                ]),
                e[24] || (e[24] = t("label", {
                  class: "form-check-label",
                  for: "product-is-visible"
                }, " Is visible? (If not checked, it is hidden from the index but still purchasable directly from a link) ", -1))
              ]),
              t("div", He, [
                b(t("input", {
                  id: "product-is-membership",
                  "onUpdate:modelValue": e[8] || (e[8] = (a) => o.isMembership = a),
                  class: "form-check-input",
                  type: "checkbox"
                }, null, 512), [
                  [D, o.isMembership]
                ]),
                e[25] || (e[25] = t("label", {
                  class: "form-check-label",
                  for: "product-is-membership"
                }, "Is membership?", -1))
              ]),
              t("div", ze, [
                b(t("input", {
                  id: "product-is-trial",
                  "onUpdate:modelValue": e[9] || (e[9] = (a) => o.isTrialPackage = a),
                  class: "form-check-input",
                  type: "checkbox"
                }, null, 512), [
                  [D, o.isTrialPackage]
                ]),
                e[26] || (e[26] = t("label", {
                  class: "form-check-label",
                  for: "product-is-trial"
                }, "Is trial package?", -1))
              ]),
              t("div", Ke, [
                b(t("input", {
                  id: "product-is-class-pass",
                  "onUpdate:modelValue": e[10] || (e[10] = (a) => o.isClassPassPackage = a),
                  class: "form-check-input",
                  type: "checkbox"
                }, null, 512), [
                  [D, o.isClassPassPackage]
                ]),
                e[27] || (e[27] = t("label", {
                  class: "form-check-label",
                  for: "product-is-class-pass"
                }, " Is ClassPass package? ", -1))
              ]),
              t("div", Xe, [
                b(t("input", {
                  id: "product-requires-sms",
                  "onUpdate:modelValue": e[11] || (e[11] = (a) => o.doesItRequireSmsVerification = a),
                  class: "form-check-input",
                  type: "checkbox"
                }, null, 512), [
                  [D, o.doesItRequireSmsVerification]
                ]),
                e[28] || (e[28] = t("label", {
                  class: "form-check-label",
                  for: "product-requires-sms"
                }, " Does it require SMS authentication? ", -1))
              ]),
              e[31] || (e[31] = t("h6", null, "VOD", -1)),
              t("div", Ye, [
                b(t("input", {
                  id: "product-muvi-enabled",
                  "onUpdate:modelValue": e[12] || (e[12] = (a) => o.muviEnabled = a),
                  class: "form-check-input",
                  type: "checkbox"
                }, null, 512), [
                  [D, o.muviEnabled]
                ]),
                e[29] || (e[29] = t("label", {
                  class: "form-check-label",
                  for: "product-muvi-enabled"
                }, " Does it activate VOD for clients? ", -1))
              ]),
              o.muviEnabled ? (d(), c("div", Ze, [
                e[30] || (e[30] = t("label", {
                  for: "product-muvi-days",
                  class: "form-label"
                }, " How many VOD days does this package provide? ", -1)),
                b(t("input", {
                  id: "product-muvi-days",
                  "onUpdate:modelValue": e[13] || (e[13] = (a) => o.muviNumberOfDays = a),
                  class: "form-control",
                  type: "number",
                  min: "1"
                }, null, 512), [
                  [
                    O,
                    o.muviNumberOfDays,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])) : k("", !0),
              l.value ? (d(), c("div", Je, f(l.value), 1)) : k("", !0)
            ]),
            t("div", Qe, [
              t("button", {
                type: "button",
                class: "btn btn-secondary",
                onClick: e[14] || (e[14] = (a) => r("close"))
              }, "Cancel"),
              t("button", {
                type: "submit",
                class: "btn btn-success",
                disabled: p.value
              }, [
                e[32] || (e[32] = E(" Update ", -1)),
                p.value ? (d(), c("span", tt)) : k("", !0)
              ], 8, et)
            ])
          ], 32)
        ])
      ])
    ]));
  }
}), ot = /* @__PURE__ */ W(st, [["__scopeId", "data-v-9edbb436"]]), at = (s, n) => {
  const i = T(N()), r = T(!1), o = T(!1), p = T(!1), l = T(!1);
  function h(u) {
    i.value = Oe(u);
  }
  async function C() {
    r.value = !0, o.value = !1;
    try {
      const { data: u } = await s.query({
        query: te,
        variables: { site: n.value },
        fetchPolicy: "network-only"
      });
      h(u.adminProducts);
    } catch {
      i.value = N(), o.value = !0;
    } finally {
      r.value = !1;
    }
  }
  function e(u, y) {
    i.value = { ...i.value, [u]: y };
  }
  function a(u) {
    const y = { ...i.value };
    for (const A of Object.keys(y))
      y[A] = y[A].map(
        (M) => M.id === u.id ? u : M
      );
    i.value = y;
  }
  async function _() {
    p.value = !0;
    try {
      const { data: u } = await s.mutate({
        mutation: ee,
        variables: {
          site: n.value,
          input: Ve(i.value)
        }
      }), y = u?.updateProductsOrder;
      return y?.__typename === "AdminProductList" ? (h(y.products), "saved") : y?.__typename === "ProductNotFound" ? "not_found" : "error";
    } catch {
      return "error";
    } finally {
      p.value = !1;
    }
  }
  async function w() {
    l.value = !0;
    try {
      const { data: u } = await s.mutate({
        mutation: Q,
        variables: { site: n.value }
      });
      return h(u?.syncProducts ?? []), !0;
    } catch {
      return !1;
    } finally {
      l.value = !1;
    }
  }
  return {
    groups: i,
    isLoading: r,
    hasLoadError: o,
    isSavingOrder: p,
    isSyncing: l,
    fetchProducts: C,
    setCategory: e,
    replaceProduct: a,
    saveOrder: _,
    sync: w
  };
}, it = { class: "d-flex justify-content-between align-items-center mb-3" }, lt = { class: "mb-0" }, nt = ["disabled"], rt = {
  key: 0,
  class: "spinner-border spinner-border-sm"
}, ut = ["disabled"], dt = {
  key: 0,
  class: "spinner-border spinner-border-sm"
}, ct = {
  key: 0,
  class: "text-center py-4"
}, pt = {
  key: 1,
  class: "alert alert-danger"
}, mt = {
  key: 2,
  class: "row"
}, bt = { class: "col-lg-8" }, ft = /* @__PURE__ */ B({
  __name: "AdminProductListView",
  setup(s) {
    const n = re(), i = ne(), r = se("https://payments.crank-fit.com/api/graphql/"), { sites: o, fetchSites: p } = de(r), l = q(() => n.params.site), h = q(
      () => o.value.find((P) => P.code === l.value)?.name ?? l.value
    ), {
      groups: C,
      isLoading: e,
      hasLoadError: a,
      isSavingOrder: _,
      isSyncing: w,
      fetchProducts: u,
      setCategory: y,
      replaceProduct: A,
      saveOrder: M,
      sync: F
    } = at(r, l), V = T(null);
    async function j() {
      const P = await M();
      P === "saved" ? i.success("Packages order updated.") : P === "not_found" ? i.error("A package in the list no longer exists. Nothing was changed; reload and retry.") : i.error("The packages order could not be saved.");
    }
    async function G() {
      await F() ? i.success("Packages synchronized with Mindbody.") : i.error("The packages could not be synchronized with Mindbody.");
    }
    function H(P) {
      A(P), V.value = null, i.success(`${P.name} updated.`);
    }
    return oe(l, u), ae(() => {
      p(), u();
    }), (P, v) => (d(), c("div", null, [
      t("div", it, [
        t("h4", lt, "Packages " + f(h.value), 1),
        t("div", null, [
          t("button", {
            type: "button",
            class: "btn btn-primary me-2",
            disabled: m(w) || m(e),
            onClick: G
          }, [
            v[2] || (v[2] = E(" Sync with Mindbody ", -1)),
            m(w) ? (d(), c("span", rt)) : k("", !0)
          ], 8, nt),
          t("button", {
            type: "button",
            class: "btn btn-success",
            disabled: m(_) || m(e) || m(a),
            onClick: j
          }, [
            v[3] || (v[3] = E(" Save order ", -1)),
            m(_) ? (d(), c("span", dt)) : k("", !0)
          ], 8, ut)
        ])
      ]),
      v[4] || (v[4] = t("div", { class: "alert alert-info" }, ' Drag & drop packages between the sections and set their order, then click "Save order". This only sets how packages are displayed on the main page; it does not change how they behave. ', -1)),
      m(e) ? (d(), c("div", ct, [
        L(ue, { text: "LOADING..." })
      ])) : m(a) ? (d(), c("div", pt, "Failed to load the packages.")) : (d(), c("div", mt, [
        t("div", bt, [
          (d(!0), c(ie, null, le(m(I), ({ category: S, title: z }) => (d(), R(Ce, {
            key: S,
            title: z,
            products: m(C)[S],
            "group-name": "admin-products",
            "onUpdate:products": ($) => m(y)(S, $),
            onEdit: v[0] || (v[0] = ($) => V.value = $)
          }, null, 8, ["title", "products", "onUpdate:products"]))), 128))
        ])
      ])),
      V.value ? (d(), R(ot, {
        key: V.value.id,
        product: V.value,
        "apollo-client": m(r),
        onSaved: H,
        onClose: v[1] || (v[1] = (S) => V.value = null)
      }, null, 8, ["product", "apollo-client"])) : k("", !0)
    ]));
  }
});
export {
  ft as default
};
