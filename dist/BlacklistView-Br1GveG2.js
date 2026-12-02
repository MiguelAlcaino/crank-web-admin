import { aa as g, ac as E, j as h, d as $, r as w, c as u, w as T, a as e, b as M, v as U, F as S, f as I, g as D, y as F, t as f, k as q, o as r, D as x, E as A, h as _, i as L, e as v, C as V } from "./index-BOHbbpdR.js";
const O = g`
  query MobileNumberBlacklist {
    mobileNumberBlacklist {
      id
      mobilePhoneNumber
      fullPhoneNumber
      countryId
      countryName
      countryPhoneCode
    }
  }
`, R = g`
  query CountriesWithPhoneCodes {
    countriesWithPhoneCodes {
      id
      name
      phoneCode
      formattedPhoneCode
    }
  }
`, j = g`
  mutation CreateMobileNumberBlacklistEntry($input: CreateMobileNumberBlacklistInput!) {
    createMobileNumberBlacklistEntry(input: $input) {
      id
      mobilePhoneNumber
      fullPhoneNumber
      countryId
      countryName
      countryPhoneCode
    }
  }
`, W = g`
  mutation UpdateMobileNumberBlacklistEntry($id: ID!, $input: UpdateMobileNumberBlacklistInput!) {
    updateMobileNumberBlacklistEntry(id: $id, input: $input) {
      id
      mobilePhoneNumber
      fullPhoneNumber
      countryId
      countryName
      countryPhoneCode
    }
  }
`, Q = g`
  mutation DeleteMobileNumberBlacklistEntry($id: ID!) {
    deleteMobileNumberBlacklistEntry(id: $id)
  }
`, Y = (c) => {
  const y = h([]), p = h([]), t = h(!1), n = h(!1), o = h(!1), d = h("");
  async function N() {
    t.value = !0, o.value = !1;
    try {
      const { data: i } = await c.query({
        query: O,
        fetchPolicy: "network-only"
      });
      y.value = i.mobileNumberBlacklist;
    } catch {
      o.value = !0, d.value = "Failed to load blacklist entries";
    } finally {
      t.value = !1;
    }
  }
  async function a() {
    try {
      const { data: i } = await c.query({
        query: R,
        fetchPolicy: "network-only"
      });
      p.value = i.countriesWithPhoneCodes;
    } catch (i) {
      console.error("Failed to load countries", i);
    }
  }
  async function m(i, b) {
    n.value = !0, o.value = !1;
    try {
      const { data: l } = await c.mutate({
        mutation: j,
        variables: { input: { countryId: i, mobilePhoneNumber: b } }
      });
      return l?.createMobileNumberBlacklistEntry && (y.value = [...y.value, l.createMobileNumberBlacklistEntry]), !0;
    } catch {
      return o.value = !0, d.value = "Failed to create entry", !1;
    } finally {
      n.value = !1;
    }
  }
  async function C(i, b, l) {
    n.value = !0, o.value = !1;
    try {
      const { data: s } = await c.mutate({
        mutation: W,
        variables: { id: i, input: { countryId: b, mobilePhoneNumber: l } }
      });
      if (s?.updateMobileNumberBlacklistEntry) {
        const k = y.value.findIndex((P) => P.id === i);
        if (k !== -1) {
          const P = y.value.slice();
          P[k] = s.updateMobileNumberBlacklistEntry, y.value = P;
        }
      }
      return !0;
    } catch {
      return o.value = !0, d.value = "Failed to update entry", !1;
    } finally {
      n.value = !1;
    }
  }
  async function B(i) {
    n.value = !0, o.value = !1;
    try {
      return await c.mutate({
        mutation: Q,
        variables: { id: i }
      }), y.value = y.value.filter((b) => b.id !== i), !0;
    } catch {
      return o.value = !0, d.value = "Failed to delete entry", !1;
    } finally {
      n.value = !1;
    }
  }
  return {
    entries: E(y),
    countries: E(p),
    isLoading: E(t),
    isSaving: E(n),
    hasError: E(o),
    errorMessage: E(d),
    fetchEntries: N,
    fetchCountries: a,
    createEntry: m,
    updateEntry: C,
    deleteEntry: B
  };
}, K = { class: "mb-3" }, z = ["disabled"], G = ["value"], H = { class: "mb-3" }, J = ["disabled"], X = { class: "d-flex justify-content-end" }, Z = ["disabled"], ee = ["disabled"], te = { key: 0 }, ne = { key: 1 }, le = /* @__PURE__ */ $({
  __name: "BlacklistEntryForm",
  props: {
    countries: {},
    entry: {},
    isSaving: { type: Boolean }
  },
  emits: ["submit", "cancel"],
  setup(c, { emit: y }) {
    const p = c, t = y, n = w({
      countryId: p.entry?.countryId || "",
      mobilePhoneNumber: p.entry?.mobilePhoneNumber || ""
    }), o = q(() => !!p.entry);
    function d() {
      !n.countryId || !n.mobilePhoneNumber || t("submit", n.countryId, n.mobilePhoneNumber);
    }
    return (N, a) => (r(), u("form", {
      onSubmit: T(d, ["prevent"])
    }, [
      e("div", K, [
        a[4] || (a[4] = e("label", { for: "country" }, "Country", -1)),
        M(e("select", {
          id: "country",
          "onUpdate:modelValue": a[0] || (a[0] = (m) => n.countryId = m),
          class: "form-control",
          required: "",
          disabled: c.isSaving
        }, [
          a[3] || (a[3] = e("option", {
            value: "",
            disabled: ""
          }, "Select a country", -1)),
          (r(!0), u(S, null, I(c.countries, (m) => (r(), u("option", {
            key: m.id,
            value: m.id
          }, f(m.name) + " (" + f(m.formattedPhoneCode) + ") ", 9, G))), 128))
        ], 8, z), [
          [U, n.countryId]
        ])
      ]),
      e("div", H, [
        a[5] || (a[5] = e("label", { for: "mobilePhoneNumber" }, "Mobile Phone Number", -1)),
        M(e("input", {
          id: "mobilePhoneNumber",
          type: "tel",
          "onUpdate:modelValue": a[1] || (a[1] = (m) => n.mobilePhoneNumber = m),
          class: "form-control",
          placeholder: "e.g. 501234567",
          required: "",
          disabled: c.isSaving
        }, null, 8, J), [
          [D, n.mobilePhoneNumber]
        ])
      ]),
      e("div", X, [
        e("button", {
          type: "button",
          class: "btn btn-secondary me-2",
          onClick: a[2] || (a[2] = (m) => t("cancel")),
          disabled: c.isSaving
        }, " Cancel ", 8, Z),
        e("button", {
          type: "submit",
          class: "btn btn-dark",
          disabled: c.isSaving || !n.countryId || !n.mobilePhoneNumber
        }, [
          c.isSaving ? (r(), u("span", te, [...a[6] || (a[6] = [
            e("span", {
              class: "spinner-border spinner-border-sm",
              role: "status"
            }, null, -1),
            F(" Saving... ", -1)
          ])])) : (r(), u("span", ne, f(o.value ? "Update" : "Create"), 1))
        ], 8, ee)
      ])
    ], 32));
  }
}), se = { class: "d-flex justify-content-between align-items-center mb-3" }, ae = {
  key: 0,
  class: "card mb-3"
}, oe = { class: "card-body" }, ie = { class: "card-title" }, ue = {
  key: 1,
  class: "alert alert-danger"
}, re = {
  key: 2,
  class: "text-center py-4"
}, de = {
  key: 3,
  class: "table table-striped table-sm"
}, ce = { key: 0 }, be = ["onClick", "disabled"], me = ["onClick", "disabled"], ye = { key: 1 }, ve = ["onClick", "disabled"], he = /* @__PURE__ */ $({
  __name: "BlacklistView",
  setup(c) {
    const p = x("https://payments.crank-fit.com/api/graphql/"), t = Y(p), n = V(), o = h(!1), d = h(null), N = h(null);
    A(async () => {
      await Promise.all([t.fetchEntries(), t.fetchCountries()]);
    });
    function a() {
      d.value = null, o.value = !0;
    }
    function m(b) {
      d.value = b, o.value = !0;
    }
    function C() {
      o.value = !1, d.value = null;
    }
    async function B(b, l) {
      let s;
      d.value ? (s = await t.updateEntry(d.value.id, b, l), s && n.success("Entry updated successfully")) : (s = await t.createEntry(b, l), s && n.success("Entry created successfully")), s && C();
    }
    async function i(b) {
      await t.deleteEntry(b) && (n.success("Entry deleted successfully"), N.value = null);
    }
    return (b, l) => (r(), u("div", null, [
      e("div", se, [
        l[1] || (l[1] = e("h4", null, "Blacklisted Phone Numbers", -1)),
        o.value ? _("", !0) : (r(), u("button", {
          key: 0,
          class: "btn btn-primary",
          onClick: a
        }, " + Add Number "))
      ]),
      o.value ? (r(), u("div", ae, [
        e("div", oe, [
          e("h6", ie, f(d.value ? "Edit Entry" : "Add New Entry"), 1),
          L(le, {
            countries: v(t).countries.value,
            entry: d.value,
            "is-saving": v(t).isSaving.value,
            onSubmit: B,
            onCancel: C
          }, null, 8, ["countries", "entry", "is-saving"])
        ])
      ])) : _("", !0),
      v(t).hasError.value ? (r(), u("div", ue, f(v(t).errorMessage.value), 1)) : _("", !0),
      v(t).isLoading.value ? (r(), u("div", re, [...l[2] || (l[2] = [
        e("div", {
          class: "spinner-border",
          role: "status"
        }, [
          e("span", { class: "visually-hidden" }, "Loading...")
        ], -1)
      ])])) : (r(), u("table", de, [
        l[4] || (l[4] = e("thead", null, [
          e("tr", null, [
            e("th", null, "ID"),
            e("th", null, "Country"),
            e("th", null, "Phone Number"),
            e("th", null, "Full Number"),
            e("th", null, "Actions")
          ])
        ], -1)),
        e("tbody", null, [
          v(t).entries.value.length === 0 ? (r(), u("tr", ce, [...l[3] || (l[3] = [
            e("td", {
              colspan: "5",
              class: "text-center text-muted py-3"
            }, "No entries found", -1)
          ])])) : _("", !0),
          (r(!0), u(S, null, I(v(t).entries.value, (s) => (r(), u("tr", {
            key: s.id
          }, [
            e("td", null, f(s.id), 1),
            e("td", null, f(s.countryName) + " (" + f(s.countryPhoneCode) + ")", 1),
            e("td", null, f(s.mobilePhoneNumber), 1),
            e("td", null, f(s.fullPhoneNumber), 1),
            e("td", null, [
              e("button", {
                class: "btn btn-outline-secondary btn-sm me-1",
                onClick: (k) => m(s),
                disabled: v(t).isSaving.value
              }, " Edit ", 8, be),
              N.value !== s.id ? (r(), u("button", {
                key: 0,
                class: "btn btn-outline-danger btn-sm",
                onClick: (k) => N.value = s.id,
                disabled: v(t).isSaving.value
              }, " Delete ", 8, me)) : (r(), u("span", ye, [
                e("button", {
                  class: "btn btn-danger btn-sm me-1",
                  onClick: (k) => i(s.id),
                  disabled: v(t).isSaving.value
                }, " Confirm ", 8, ve),
                e("button", {
                  class: "btn btn-secondary btn-sm",
                  onClick: l[0] || (l[0] = (k) => N.value = null)
                }, " Cancel ")
              ]))
            ])
          ]))), 128))
        ])
      ]))
    ]));
  }
});
export {
  he as default
};
