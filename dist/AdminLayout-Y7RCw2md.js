import { d as G, o as a, c as t, F as y, f as b, x as r, y as o, t as C, a as _, e as s, C as j, s as U, D as J, E as Q, G as X, i as v, H as u, h as l, w as L, b as M, I as E, k as Y, R as D, j as B, J as O, B as V, K as Z, L as c, M as m, N as T, O as ee } from "./index-BOHbbpdR.js";
import { u as se } from "./themeStore-Sc4rqJtS.js";
const ae = { class: "toast-container" }, te = ["onClick"], ne = /* @__PURE__ */ G({
  __name: "AdminToast",
  setup(q) {
    const g = j();
    function R(F) {
      return {
        success: "alert-success",
        error: "alert-danger",
        warning: "alert-warning",
        info: "alert-info"
      }[F] || "alert-info";
    }
    return (F, x) => (a(), t("div", ae, [
      (a(!0), t(y, null, b(s(g).messages.value, (w) => (a(), t("div", {
        key: w.id,
        class: r(["alert", R(w.type)]),
        role: "alert"
      }, [
        o(C(w.message) + " ", 1),
        _("button", {
          type: "button",
          class: "btn-close",
          "aria-label": "Close",
          onClick: (N) => s(g).remove(w.id)
        }, null, 8, te)
      ], 2))), 128))
    ]));
  }
}), ie = /* @__PURE__ */ U(ne, [["__scopeId", "data-v-bb686ea1"]]), le = { class: "container-fluid" }, oe = { class: "layout-row" }, re = { class: "nav nav-pills flex-column" }, de = { class: "nav-item" }, ue = {
  key: 0,
  class: "nav-item"
}, ce = {
  key: 1,
  class: "nav-item"
}, me = {
  key: 2,
  class: "nav-item"
}, ve = {
  key: 3,
  class: "nav-item"
}, _e = {
  key: 4,
  class: "nav-item"
}, ke = {
  key: 5,
  class: "nav-item"
}, fe = { key: 0 }, pe = { class: "dropdown-menu show" }, ye = {
  key: 6,
  class: "nav-item"
}, ge = { key: 0 }, Ce = { class: "dropdown-menu show" }, be = {
  key: 7,
  class: "nav-item"
}, he = { key: 0 }, we = { class: "dropdown-menu show" }, Se = {
  key: 8,
  class: "nav-item"
}, Le = { key: 0 }, Re = { class: "dropdown-menu show" }, Ae = {
  key: 9,
  class: "nav-item"
}, Ke = {
  key: 10,
  class: "nav-item"
}, Pe = {
  key: 11,
  class: "nav-item"
}, Me = {
  key: 12,
  class: "nav-item"
}, Ee = {
  key: 13,
  class: "nav-item"
}, De = {
  key: 14,
  class: "nav-item"
}, Te = {
  key: 15,
  class: "nav-item"
}, Fe = {
  key: 16,
  class: "nav-item"
}, xe = {
  key: 17,
  class: "nav-item"
}, Ie = {
  key: 18,
  class: "nav-item"
}, Ne = {
  key: 19,
  class: "nav-item"
}, $e = {
  key: 20,
  class: "nav-item"
}, Be = {
  key: 21,
  class: "nav-item"
}, Oe = {
  key: 22,
  class: "nav-item"
}, Ve = {
  key: 23,
  class: "nav-item"
}, Ge = {
  role: "main",
  class: "main-content pt-3"
}, Ue = /* @__PURE__ */ G({
  __name: "AdminLayout",
  setup(q) {
    const g = Z(), R = se(), x = J("https://payments.crank-fit.com/api/graphql/"), { sites: w, fetchSites: N } = ee(x), h = Y(
      () => w.value.map((p) => ({ serviceKey: p.code, name: p.name }))
    );
    Q(N);
    function A(p) {
      return V.userHasRole(p);
    }
    function f() {
      return A(D.ROLE_SUPER_ADMIN);
    }
    function I() {
      return A(D.ROLE_STAFF) || A(D.ROLE_SUPER_ADMIN);
    }
    function $() {
      return A(D.ROLE_DEVELOPER);
    }
    function k(p) {
      return g.name === p;
    }
    function K(p, e, d) {
      return g.name === p && g.params[e] === d;
    }
    const S = B(null);
    function P(p) {
      S.value = S.value === p ? null : p;
    }
    const i = B(!1);
    X(
      () => g.name,
      (p) => {
        p === "admin_classes_calendar" ? i.value = !0 : i.value = !1;
      },
      { immediate: !0 }
    );
    function W() {
      i.value = !i.value;
    }
    async function z() {
      await V.logout();
    }
    return (p, e) => {
      const d = O("RouterLink"), H = O("RouterView");
      return a(), t("div", le, [
        _("div", oe, [
          _("nav", {
            style: { "font-size": "14px" },
            class: r(["sidebar d-none d-sm-block", { collapsed: i.value }])
          }, [
            _("ul", re, [
              _("li", de, [
                _("button", {
                  class: "sidebar-toggle nav-link",
                  onClick: W
                }, [
                  _("i", {
                    class: r(i.value ? "bi bi-chevron-right" : "bi bi-chevron-left")
                  }, null, 2)
                ])
              ]),
              s(c)(s(m).CustomersList) && I() && !i.value ? (a(), t("li", ue, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_customers") }]),
                  to: { name: "admin_customers" }
                }, {
                  default: u(() => [...e[5] || (e[5] = [
                    o(" Clients ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).ClassesCalendar) && I() && !i.value ? (a(), t("li", ce, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_classes_calendar") }]),
                  to: { name: "admin_classes_calendar" }
                }, {
                  default: u(() => [...e[6] || (e[6] = [
                    o(" Class Schedule ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).Transactions) && f() && !i.value ? (a(), t("li", me, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_transactions") }]),
                  to: { name: "admin_transactions" }
                }, {
                  default: u(() => [...e[7] || (e[7] = [
                    o(" Transactions ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).IncompleteFeedbacks) && $() && !i.value ? (a(), t("li", ve, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_incomplete_feedbacks") }]),
                  to: { name: "admin_incomplete_feedbacks" }
                }, {
                  default: u(() => [...e[8] || (e[8] = [
                    o(" Incomplete Feedbacks ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).FailedMessages) && $() && !i.value ? (a(), t("li", _e, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_failed_messages") }]),
                  to: { name: "admin_failed_messages" }
                }, {
                  default: u(() => [...e[9] || (e[9] = [
                    o(" Failed Messages ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).ClassScheduleConfig) && f() && !i.value ? (a(), t("li", ke, [
                _("a", {
                  class: r(["nav-link dropdown-toggle", { active: s(g).name === "admin_class_schedule_config" }]),
                  href: "#",
                  onClick: e[0] || (e[0] = L((n) => P("classScheduleConfig"), ["prevent"]))
                }, [
                  e[10] || (e[10] = o(" Class Schedule Config ", -1)),
                  (a(!0), t(y, null, b(h.value, (n) => (a(), t(y, {
                    key: n.serviceKey
                  }, [
                    K("admin_class_schedule_config", "site", n.serviceKey) ? (a(), t("span", fe, C(n.name), 1)) : l("", !0)
                  ], 64))), 128))
                ], 2),
                M(_("div", pe, [
                  (a(!0), t(y, null, b(h.value, (n) => (a(), T(d, {
                    key: n.serviceKey,
                    class: "dropdown-item",
                    to: { name: "admin_class_schedule_config", params: { site: n.serviceKey } }
                  }, {
                    default: u(() => [
                      o(" Class Schedule Config " + C(n.name), 1)
                    ]),
                    _: 2
                  }, 1032, ["to"]))), 128))
                ], 512), [
                  [E, S.value === "classScheduleConfig"]
                ])
              ])) : l("", !0),
              s(c)(s(m).RoomLayouts) && f() && !i.value ? (a(), t("li", ye, [
                _("a", {
                  class: r(["nav-link dropdown-toggle", { active: s(g).name === "admin_room_layout_list" }]),
                  href: "#",
                  onClick: e[1] || (e[1] = L((n) => P("roomLayout"), ["prevent"]))
                }, [
                  e[11] || (e[11] = o(" Room Layout Config ", -1)),
                  (a(!0), t(y, null, b(h.value, (n) => (a(), t(y, {
                    key: n.serviceKey
                  }, [
                    K("admin_room_layout_list", "site", n.serviceKey) ? (a(), t("span", ge, C(n.name), 1)) : l("", !0)
                  ], 64))), 128))
                ], 2),
                M(_("div", Ce, [
                  (a(!0), t(y, null, b(h.value, (n) => (a(), T(d, {
                    key: n.serviceKey,
                    class: "dropdown-item",
                    to: { name: "admin_room_layout_list", params: { site: n.serviceKey } }
                  }, {
                    default: u(() => [
                      o(" Room Layout Config " + C(n.name), 1)
                    ]),
                    _: 2
                  }, 1032, ["to"]))), 128))
                ], 512), [
                  [E, S.value === "roomLayout"]
                ])
              ])) : l("", !0),
              s(c)(s(m).ClassPackages) && f() && !i.value ? (a(), t("li", be, [
                _("a", {
                  class: r(["nav-link dropdown-toggle", { active: s(g).name === "admin_class_packages" }]),
                  href: "#",
                  onClick: e[2] || (e[2] = L((n) => P("packages"), ["prevent"]))
                }, [
                  e[12] || (e[12] = o(" Packages ", -1)),
                  (a(!0), t(y, null, b(h.value, (n) => (a(), t(y, {
                    key: n.serviceKey
                  }, [
                    K("admin_class_packages", "site", n.serviceKey) ? (a(), t("span", he, C(n.name), 1)) : l("", !0)
                  ], 64))), 128))
                ], 2),
                M(_("div", we, [
                  (a(!0), t(y, null, b(h.value, (n) => (a(), T(d, {
                    key: n.serviceKey,
                    class: "dropdown-item",
                    to: { name: "admin_class_packages", params: { site: n.serviceKey } }
                  }, {
                    default: u(() => [
                      o(" Packages " + C(n.name), 1)
                    ]),
                    _: 2
                  }, 1032, ["to"]))), 128))
                ], 512), [
                  [E, S.value === "packages"]
                ])
              ])) : l("", !0),
              s(c)(s(m).AdminProducts) && f() && !i.value ? (a(), t("li", Se, [
                _("a", {
                  class: r(["nav-link dropdown-toggle", { active: s(g).name === "admin_products" }]),
                  href: "#",
                  onClick: e[3] || (e[3] = L((n) => P("adminProducts"), ["prevent"]))
                }, [
                  e[13] || (e[13] = o(" Packages ", -1)),
                  (a(!0), t(y, null, b(h.value, (n) => (a(), t(y, {
                    key: n.serviceKey
                  }, [
                    K("admin_products", "site", n.serviceKey) ? (a(), t("span", Le, C(n.name), 1)) : l("", !0)
                  ], 64))), 128))
                ], 2),
                M(_("div", Re, [
                  (a(!0), t(y, null, b(h.value, (n) => (a(), T(d, {
                    key: n.serviceKey,
                    class: "dropdown-item",
                    to: { name: "admin_products", params: { site: n.serviceKey } }
                  }, {
                    default: u(() => [
                      o(" Packages " + C(n.name), 1)
                    ]),
                    _: 2
                  }, 1032, ["to"]))), 128))
                ], 512), [
                  [E, S.value === "adminProducts"]
                ])
              ])) : l("", !0),
              s(c)(s(m).GiftCards) && f() && !i.value ? (a(), t("li", Ae, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_gift_cards") }]),
                  to: { name: "admin_gift_cards" }
                }, {
                  default: u(() => [...e[14] || (e[14] = [
                    o(" Gift Card ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).CustomerGiftCards) && f() && !i.value ? (a(), t("li", Ke, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_customer_gift_cards") }]),
                  to: { name: "admin_customer_gift_cards" }
                }, {
                  default: u(() => [...e[15] || (e[15] = [
                    o(" Pending Gift Cards ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).PaymentLinks) && f() && !i.value ? (a(), t("li", Pe, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_payment_links") }]),
                  to: { name: "admin_payment_links" }
                }, {
                  default: u(() => [...e[16] || (e[16] = [
                    o(" Payment link ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).SessionTypes) && f() && !i.value ? (a(), t("li", Me, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_session_types") }]),
                  to: { name: "admin_session_types" }
                }, {
                  default: u(() => [...e[17] || (e[17] = [
                    o(" Session Types ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).InstructorProfiles) && f() && !i.value ? (a(), t("li", Ee, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_instructor_profiles") }]),
                  to: { name: "admin_instructor_profiles" }
                }, {
                  default: u(() => [...e[18] || (e[18] = [
                    o(" Instructor Profiles ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).MindbodyStaff) && f() && !i.value ? (a(), t("li", De, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_mindbody_staff") }]),
                  to: { name: "admin_mindbody_staff" }
                }, {
                  default: u(() => [...e[19] || (e[19] = [
                    o(" Staff ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).WebhookEvents) && f() && !i.value ? (a(), t("li", Te, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_webhook_events") }]),
                  to: { name: "admin_webhook_events" }
                }, {
                  default: u(() => [...e[20] || (e[20] = [
                    o(" Webhook Events ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).AdminUsers) && f() && !i.value ? (a(), t("li", Fe, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_users") }]),
                  to: { name: "admin_users" }
                }, {
                  default: u(() => [...e[21] || (e[21] = [
                    o(" Admins ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).SystemSettings) && f() && !i.value ? (a(), t("li", xe, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_settings") }]),
                  to: { name: "admin_settings" }
                }, {
                  default: u(() => [...e[22] || (e[22] = [
                    o(" Settings ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).PushNotifications) && f() && !i.value ? (a(), t("li", Ie, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_send_notification") }]),
                  to: { name: "admin_send_notification" }
                }, {
                  default: u(() => [...e[23] || (e[23] = [
                    o(" Send Notification ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).MySettings) && !i.value ? (a(), t("li", Ne, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_my_settings") }]),
                  to: { name: "admin_my_settings" }
                }, {
                  default: u(() => [...e[24] || (e[24] = [
                    o(" My Settings ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).Blacklist) && I() && !i.value ? (a(), t("li", $e, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_blacklisted_phones") }]),
                  to: { name: "admin_blacklisted_phones" }
                }, {
                  default: u(() => [...e[25] || (e[25] = [
                    o(" Blacklisted phones ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              s(c)(s(m).MindbodyClients) && f() && !i.value ? (a(), t("li", Be, [
                v(d, {
                  class: r(["nav-link", { active: k("admin_mindbody_clients") }]),
                  to: { name: "admin_mindbody_clients" }
                }, {
                  default: u(() => [...e[26] || (e[26] = [
                    o(" Report - MB Clients ", -1)
                  ])]),
                  _: 1
                }, 8, ["class"])
              ])) : l("", !0),
              i.value ? l("", !0) : (a(), t("li", Oe, [
                _("a", {
                  class: "nav-link",
                  href: "#",
                  onClick: e[4] || (e[4] = L((n) => s(R).toggleTheme(), ["prevent"]))
                }, [
                  _("i", {
                    class: r(s(R).isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill")
                  }, null, 2),
                  o(" " + C(s(R).isDark ? "Light Mode" : "Dark Mode"), 1)
                ])
              ])),
              i.value ? l("", !0) : (a(), t("li", Ve, [
                _("a", {
                  class: "nav-link",
                  href: "#",
                  onClick: L(z, ["prevent"])
                }, "Logout")
              ]))
            ])
          ], 2),
          _("main", Ge, [
            v(ie),
            v(H)
          ])
        ])
      ]);
    };
  }
}), ze = /* @__PURE__ */ U(Ue, [["__scopeId", "data-v-9d02f63b"]]);
export {
  ze as default
};
