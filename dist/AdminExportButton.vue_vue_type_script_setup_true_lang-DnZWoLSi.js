import { j as d, d as b, o as c, c as u, a as p, y as E, t as f, e as t, h as m, ai as h } from "./index-BOHbbpdR.js";
function y(n, s = document) {
  const e = s.createElement("a");
  e.href = n.url, e.download = n.fileName, e.rel = "noopener", s.body.appendChild(e), e.click(), e.remove();
}
function A(n) {
  const s = Object.entries(n).filter(
    ([, e]) => e != null && e !== ""
  );
  return s.length > 0 ? Object.fromEntries(s) : null;
}
const _ = (n, s = y) => {
  const e = d(!1), o = d(!1), r = d(null);
  async function l() {
    e.value = !0, o.value = !1;
    try {
      const a = await n();
      return a ? (r.value = a, s(a), !0) : (o.value = !0, !1);
    } catch {
      return o.value = !0, !1;
    } finally {
      e.value = !1;
    }
  }
  return { isExporting: e, hasError: o, lastExport: r, exportFile: l };
}, k = { class: "d-inline-flex align-items-center gap-2" }, g = ["disabled"], v = {
  key: 0,
  class: "spinner-border spinner-border-sm"
}, w = {
  key: 0,
  class: "small text-danger"
}, N = ["href", "download", "title"], B = /* @__PURE__ */ b({
  __name: "AdminExportButton",
  props: {
    text: {},
    runExport: { type: Function }
  },
  setup(n) {
    const s = n, { isExporting: e, hasError: o, lastExport: r, exportFile: l } = _(() => s.runExport());
    return (a, i) => (c(), u("span", k, [
      p("button", {
        type: "button",
        class: "btn btn-outline-success btn-sm",
        disabled: t(e),
        onClick: i[0] || (i[0] = //@ts-ignore
        (...x) => t(l) && t(l)(...x))
      }, [
        i[1] || (i[1] = p("i", { class: "bi bi-file-earmark-excel" }, null, -1)),
        E(" " + f(n.text) + " ", 1),
        t(e) ? (c(), u("span", v)) : m("", !0)
      ], 8, g),
      t(o) ? (c(), u("span", w, "The export failed.")) : t(r) ? (c(), u("a", {
        key: 1,
        class: "small",
        href: t(r).url,
        download: t(r).fileName,
        rel: "noopener",
        title: `Link valid until ${t(h)(t(r).expiresAt).format("HH:mm")}`
      }, " Download " + f(t(r).fileName) + " again ", 9, N)) : m("", !0)
    ]));
  }
});
export {
  B as _,
  A as c
};
