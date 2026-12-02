import { aa as R, ac as h, j as p, d as L, D as M, E as q, c as i, a as e, b as x, g as E, w as g, e as d, h as f, t as o, F as w, f as N, x as k, k as I, o as u } from "./index-K5ttBSFJ.js";
const $ = R`
  query AdminMindbodyClients($params: AdminMindbodyClientsParams, $pagination: PaginationInput) {
    mindbodyClients(params: $params, pagination: $pagination) {
      items {
        id
        clientId
        firstName
        lastName
        email
        mobilePhone
      }
      totalCount
      page
      limit
    }
  }
`, D = R`
  query AdminMindbodyClient($id: ID!) {
    mindbodyClient(id: $id) {
      id
      clientId
      firstName
      lastName
      email
      mobilePhone
    }
  }
`, A = (b) => {
  const C = p(null), y = p(null), t = p(!1), n = p(!1);
  async function s(r, m) {
    t.value = !0, n.value = !1;
    try {
      const { data: v } = await b.query({
        query: $,
        variables: {
          params: r && Object.keys(r).length > 0 ? r : void 0,
          pagination: m
        },
        fetchPolicy: "network-only"
      });
      C.value = v.mindbodyClients;
    } catch {
      n.value = !0;
    } finally {
      t.value = !1;
    }
  }
  async function c(r) {
    t.value = !0, n.value = !1, y.value = null;
    try {
      const { data: m } = await b.query({
        query: D,
        variables: { id: r },
        fetchPolicy: "network-only"
      });
      y.value = m.mindbodyClient;
    } catch {
      n.value = !0;
    } finally {
      t.value = !1;
    }
  }
  return {
    listResult: h(C),
    detail: h(y),
    isLoading: h(t),
    hasError: h(n),
    fetchList: s,
    fetchDetail: c
  };
}, S = { class: "input-group" }, U = {
  key: 0,
  class: "text-center py-4"
}, B = {
  key: 1,
  class: "alert alert-danger"
}, F = { key: 2 }, T = { class: "text-muted small" }, V = { class: "table table-striped table-sm" }, j = { key: 0 }, Q = { key: 0 }, Y = { class: "pagination pagination-sm" }, z = ["onClick"], P = 50, H = /* @__PURE__ */ L({
  __name: "MindbodyClientListView",
  setup(b) {
    const y = M("https://payments.crank-fit.com/api/graphql/"), t = A(y), n = p(""), s = p(1), c = I(() => t.listResult.value ? Math.ceil(t.listResult.value.totalCount / P) : 1);
    async function r() {
      await t.fetchList(
        n.value ? { search: n.value } : void 0,
        { page: s.value, limit: P }
      );
    }
    async function m() {
      s.value = 1, await r();
    }
    async function v(_) {
      s.value = _, await r();
    }
    return q(r), (_, l) => (u(), i("div", null, [
      l[7] || (l[7] = e("h4", null, "Report - MB Clients", -1)),
      e("form", {
        onSubmit: g(m, ["prevent"]),
        class: "mb-3"
      }, [
        e("div", S, [
          x(e("input", {
            type: "text",
            "onUpdate:modelValue": l[0] || (l[0] = (a) => n.value = a),
            class: "form-control",
            placeholder: "Search by name, email, or phone..."
          }, null, 512), [
            [E, n.value]
          ]),
          l[3] || (l[3] = e("button", {
            type: "submit",
            class: "btn btn-primary"
          }, "Search", -1))
        ])
      ], 32),
      d(t).isLoading.value ? (u(), i("div", U, [...l[4] || (l[4] = [
        e("div", {
          class: "spinner-border",
          role: "status"
        }, null, -1)
      ])])) : f("", !0),
      d(t).hasError.value ? (u(), i("div", B, "Failed to load clients.")) : f("", !0),
      d(t).listResult.value && !d(t).isLoading.value ? (u(), i("div", F, [
        e("p", T, o(d(t).listResult.value.totalCount) + " clients found (page " + o(d(t).listResult.value.page) + " of " + o(c.value) + ") ", 1),
        e("table", V, [
          l[6] || (l[6] = e("thead", null, [
            e("tr", null, [
              e("th", null, "ID"),
              e("th", null, "Client ID"),
              e("th", null, "First Name"),
              e("th", null, "Last Name"),
              e("th", null, "Email"),
              e("th", null, "Phone")
            ])
          ], -1)),
          e("tbody", null, [
            d(t).listResult.value.items.length === 0 ? (u(), i("tr", j, [...l[5] || (l[5] = [
              e("td", {
                colspan: "6",
                class: "text-center text-muted py-3"
              }, "No clients found", -1)
            ])])) : f("", !0),
            (u(!0), i(w, null, N(d(t).listResult.value.items, (a) => (u(), i("tr", {
              key: a.id
            }, [
              e("td", null, o(a.id), 1),
              e("td", null, o(a.clientId || "-"), 1),
              e("td", null, o(a.firstName || "-"), 1),
              e("td", null, o(a.lastName || "-"), 1),
              e("td", null, o(a.email || "-"), 1),
              e("td", null, o(a.mobilePhone || "-"), 1)
            ]))), 128))
          ])
        ]),
        c.value > 1 ? (u(), i("nav", Q, [
          e("ul", Y, [
            e("li", {
              class: k(["page-item", { disabled: s.value === 1 }])
            }, [
              e("a", {
                class: "page-link",
                href: "#",
                onClick: l[1] || (l[1] = g((a) => v(s.value - 1), ["prevent"]))
              }, "Previous")
            ], 2),
            (u(!0), i(w, null, N(Math.min(c.value, 10), (a) => (u(), i("li", {
              key: a,
              class: k(["page-item", { active: a === s.value }])
            }, [
              e("a", {
                class: "page-link",
                href: "#",
                onClick: g((O) => v(a), ["prevent"])
              }, o(a), 9, z)
            ], 2))), 128)),
            e("li", {
              class: k(["page-item", { disabled: s.value === c.value }])
            }, [
              e("a", {
                class: "page-link",
                href: "#",
                onClick: l[2] || (l[2] = g((a) => v(s.value + 1), ["prevent"]))
              }, "Next")
            ], 2)
          ])
        ])) : f("", !0)
      ])) : f("", !0)
    ]));
  }
});
export {
  H as default
};
