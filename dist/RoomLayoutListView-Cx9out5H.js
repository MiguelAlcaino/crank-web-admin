import { d as k, E as x, G as E, c as o, a as t, i as h, e as c, _ as A, F as d, f as g, h as p, k as C, j as m, a4 as N, K as D, o as n, n as b, t as w, m as R } from "./index-K5ttBSFJ.js";
const B = { class: "row" }, O = { class: "col-12 text-right" }, T = { class: "row" }, V = { class: "col-12" }, I = { class: "table" }, S = ["index"], $ = { class: "text-center" }, q = ["onClick"], M = { class: "text-center" }, j = ["onClick"], F = { key: 0 }, G = { key: 1 }, H = /* @__PURE__ */ k({
  __name: "RoomLayoutListView",
  setup(K) {
    const y = N("gqlApiService"), v = D(), l = C(() => v.params.site || R().site || "dubai");
    x(() => {
      u();
    }), E(l, () => {
      u();
    });
    const a = m(!1), i = m([]);
    async function u() {
      a.value = !0, i.value = await y.roomLayouts(l.value, null), a.value = !1;
    }
    function _(r) {
      console.log("DELETE", r);
    }
    return (r, e) => (n(), o(d, null, [
      e[6] || (e[6] = t("h1", null, "Room Layouts", -1)),
      t("div", B, [
        t("div", O, [
          h(A, {
            text: "New Rom Layout",
            onOnClick: e[0] || (e[0] = (s) => c(b).push({ path: "/admin/room-layout/create", query: { site: l.value } })),
            type: "button"
          })
        ])
      ]),
      e[7] || (e[7] = t("br", null, null, -1)),
      t("div", T, [
        t("div", V, [
          t("table", I, [
            e[5] || (e[5] = t("thead", null, [
              t("tr", null, [
                t("th", { class: "text-center" }, "ROOM NAME"),
                t("th", { class: "text-center" }, "EDIT"),
                t("th", { class: "text-center" }, "DELETE")
              ])
            ], -1)),
            t("tbody", null, [
              (n(!0), o(d, null, g(i.value, (s, L) => (n(), o("tr", {
                key: s.id,
                index: L
              }, [
                t("td", null, w(s.name), 1),
                t("td", $, [
                  t("button", {
                    type: "button",
                    class: "btn btn-link btn-sm",
                    onClick: (f) => c(b).push({ path: "/admin/room-layout/edit/" + s.id, query: { site: l.value } })
                  }, [...e[1] || (e[1] = [
                    t("i", { class: "bi bi-pencil-fill" }, null, -1)
                  ])], 8, q)
                ]),
                t("td", M, [
                  t("button", {
                    type: "button",
                    class: "btn btn-link btn-sm",
                    onClick: (f) => _(s)
                  }, [...e[2] || (e[2] = [
                    t("i", { class: "bi bi-trash3-fill" }, null, -1)
                  ])], 8, j)
                ])
              ], 8, S))), 128)),
              !a.value && i.value?.length === 0 ? (n(), o("tr", F, [...e[3] || (e[3] = [
                t("td", {
                  colspan: "3",
                  class: "text-center"
                }, [
                  t("p", null, "NO DATA AVAILABLE IN TABLE")
                ], -1)
              ])])) : p("", !0),
              a.value ? (n(), o("tr", G, [...e[4] || (e[4] = [
                t("td", {
                  colspan: "3",
                  class: "text-center"
                }, "LOADING...", -1)
              ])])) : p("", !0)
            ])
          ])
        ])
      ])
    ], 64));
  }
});
export {
  H as default
};
