import { aa as I, ac as y, j as r, d as _, D as O, c as p, a as s, e as i, t as g, h as D, b as V, ap as h, g as A, y as P, w as T, o as b, C as w } from "./index-K5ttBSFJ.js";
const B = I`
  mutation BulkActivateVod($input: BulkActivateVodInput!) {
    bulkActivateVod(input: $input) {
      processedCount
    }
  }
`, M = I`
  mutation BulkDeactivateVod($mindbodyIds: [Int!]!) {
    bulkDeactivateVod(mindbodyIds: $mindbodyIds) {
      processedCount
    }
  }
`, C = (k) => {
  const u = r(!1), d = r(!1), t = r(""), o = r(null);
  async function c(l, m) {
    u.value = !0, d.value = !1, o.value = null;
    try {
      const { data: f } = await k.mutate({
        mutation: B,
        variables: { input: { mindbodyIds: l, vodDays: m } }
      });
      return o.value = f?.bulkActivateVod ?? null, !0;
    } catch {
      return d.value = !0, t.value = "Failed to activate VOD periods", !1;
    } finally {
      u.value = !1;
    }
  }
  async function v(l) {
    u.value = !0, d.value = !1, o.value = null;
    try {
      const { data: m } = await k.mutate({
        mutation: M,
        variables: { mindbodyIds: l }
      });
      return o.value = m?.bulkDeactivateVod ?? null, !0;
    } catch {
      return d.value = !0, t.value = "Failed to deactivate VOD periods", !1;
    } finally {
      u.value = !1;
    }
  }
  return {
    isProcessing: y(u),
    hasError: y(d),
    errorMessage: y(t),
    lastResult: y(o),
    activateVod: c,
    deactivateVod: v
  };
}, U = {
  key: 0,
  class: "alert alert-danger"
}, x = { class: "mb-3" }, E = { class: "form-check form-check-inline" }, N = ["disabled"], q = { class: "form-check form-check-inline" }, $ = ["disabled"], R = { class: "mb-3" }, S = ["disabled"], F = {
  key: 0,
  class: "mb-3"
}, K = ["disabled"], L = ["disabled"], j = { key: 0 }, z = { key: 1 }, H = /* @__PURE__ */ _({
  __name: "BulkVodActivatorView",
  setup(k) {
    const d = O("https://payments.crank-fit.com/api/graphql/"), t = C(d), o = w(), c = r(""), v = r(30), l = r("add");
    function m() {
      return c.value.split(",").map((a) => a.trim()).filter((a) => a.length > 0).map((a) => parseInt(a, 10)).filter((a) => !isNaN(a));
    }
    async function f() {
      const a = m();
      if (a.length === 0) {
        o.error("Please enter at least one valid Mindbody ID");
        return;
      }
      let e;
      if (l.value === "add") {
        if (v.value < 1) {
          o.error("VOD days must be at least 1");
          return;
        }
        e = await t.activateVod(a, v.value);
      } else
        e = await t.deactivateVod(a);
      if (e) {
        const n = t.lastResult.value?.processedCount ?? a.length;
        o.success(`${n} of ${a.length} customers have been processed successfully`), c.value = "";
      }
    }
    return (a, e) => (b(), p("div", null, [
      e[10] || (e[10] = s("h4", null, "Bulk VOD Activator", -1)),
      i(t).hasError.value ? (b(), p("div", U, g(i(t).errorMessage.value), 1)) : D("", !0),
      s("form", {
        onSubmit: T(f, ["prevent"])
      }, [
        s("div", x, [
          e[6] || (e[6] = s("label", null, "Operation", -1)),
          s("div", null, [
            s("div", E, [
              V(s("input", {
                type: "radio",
                id: "op-add",
                value: "add",
                "onUpdate:modelValue": e[0] || (e[0] = (n) => l.value = n),
                class: "form-check-input",
                disabled: i(t).isProcessing.value
              }, null, 8, N), [
                [h, l.value]
              ]),
              e[4] || (e[4] = s("label", {
                for: "op-add",
                class: "form-check-label"
              }, "Add VOD Periods", -1))
            ]),
            s("div", q, [
              V(s("input", {
                type: "radio",
                id: "op-remove",
                value: "remove",
                "onUpdate:modelValue": e[1] || (e[1] = (n) => l.value = n),
                class: "form-check-input",
                disabled: i(t).isProcessing.value
              }, null, 8, $), [
                [h, l.value]
              ]),
              e[5] || (e[5] = s("label", {
                for: "op-remove",
                class: "form-check-label"
              }, "Remove VOD Periods", -1))
            ])
          ])
        ]),
        s("div", R, [
          e[7] || (e[7] = s("label", { for: "mindbodyIds" }, "Mindbody IDs (comma-separated)", -1)),
          V(s("textarea", {
            id: "mindbodyIds",
            "onUpdate:modelValue": e[2] || (e[2] = (n) => c.value = n),
            class: "form-control",
            rows: "4",
            placeholder: "e.g. 100001234, 100005678, 100009012",
            required: "",
            disabled: i(t).isProcessing.value
          }, null, 8, S), [
            [A, c.value]
          ])
        ]),
        l.value === "add" ? (b(), p("div", F, [
          e[8] || (e[8] = s("label", { for: "vodDays" }, "VOD Days", -1)),
          V(s("input", {
            id: "vodDays",
            type: "number",
            "onUpdate:modelValue": e[3] || (e[3] = (n) => v.value = n),
            class: "form-control",
            min: "1",
            required: "",
            disabled: i(t).isProcessing.value,
            style: { "max-width": "200px" }
          }, null, 8, K), [
            [
              A,
              v.value,
              void 0,
              { number: !0 }
            ]
          ])
        ])) : D("", !0),
        s("button", {
          type: "submit",
          class: "btn btn-dark",
          disabled: i(t).isProcessing.value
        }, [
          i(t).isProcessing.value ? (b(), p("span", j, [...e[9] || (e[9] = [
            s("span", {
              class: "spinner-border spinner-border-sm",
              role: "status"
            }, null, -1),
            P(" Processing... ", -1)
          ])])) : (b(), p("span", z, g(l.value === "add" ? "Activate VOD" : "Deactivate VOD"), 1))
        ], 8, L)
      ], 32)
    ]));
  }
});
export {
  H as default
};
