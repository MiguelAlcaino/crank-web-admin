import { d as n, c as r, a as s, t as c, k as i, K as m, o as p } from "./index-K5ttBSFJ.js";
const d = { class: "text-center py-5" }, l = { class: "text-muted" }, g = /* @__PURE__ */ n({
  __name: "PlaceholderView",
  setup(u) {
    const e = m(), a = i(() => e.meta.title || e.name?.toString() || "Page");
    return (o, t) => (p(), r("div", d, [
      s("h4", l, c(a.value), 1),
      t[0] || (t[0] = s("p", { class: "text-muted" }, "This page is being migrated. Coming soon.", -1))
    ]));
  }
});
export {
  g as default
};
