import { d as ne, m as ie, j as a, E as ue, c as o, a as e, b as f, v as O, i as re, H as de, h as m, t as r, g as W, e as N, F as j, f as B, y as Z, k as ce, ai as x, J as ve, a4 as me, C as pe, o as n, S as P, w as fe } from "./index-K5ttBSFJ.js";
const be = { class: "card" }, _e = { class: "card-body" }, ye = { class: "row mb-3" }, he = { class: "col-md-4" }, we = { class: "row mb-3" }, ge = { class: "col-md-8" }, Ce = { class: "position-relative" }, Se = ["innerHTML"], Ne = {
  key: 0,
  class: "spinner-border spinner-border-sm text-primary position-absolute",
  style: { top: "50%", right: "12px", transform: "translateY(-50%)" },
  role: "status"
}, xe = {
  key: 0,
  class: "form-text text-success"
}, ke = { key: 0 }, De = { class: "row mb-3" }, Ie = { class: "col-md-5" }, Me = { class: "col-md-4" }, Te = { key: 1 }, Ye = { class: "row mb-3" }, We = { class: "col-md-4" }, Ae = ["value"], Ee = ["value"], Fe = ["value"], Ve = { class: "row mb-3" }, Le = { class: "col-md-7" }, Ue = { class: "position-relative" }, He = ["disabled"], je = ["label"], Be = ["value"], Pe = {
  key: 0,
  class: "spinner-border spinner-border-sm text-primary position-absolute",
  style: { top: "50%", right: "12px", transform: "translateY(-50%)" },
  role: "status"
}, $e = {
  key: 0,
  class: "row mb-3"
}, qe = { class: "col-md-4" }, ze = ["value"], Oe = { class: "col-md-4" }, Ze = {
  key: 1,
  class: "row mb-3"
}, Je = { class: "col-md-5" }, Re = { class: "position-relative" }, Ge = {
  key: 0,
  class: "spinner-border spinner-border-sm text-primary position-absolute",
  style: { top: "50%", right: "12px", transform: "translateY(-50%)" },
  role: "status"
}, Ke = {
  key: 1,
  class: "list-group position-absolute w-100 shadow-sm",
  style: { "z-index": "1000", top: "100%", "max-height": "200px", "overflow-y": "auto" }
}, Qe = ["onMousedown"], Xe = { class: "text-muted me-1" }, et = {
  key: 2,
  class: "position-absolute w-100 bg-body border rounded p-2 text-muted small",
  style: { "z-index": "1000", top: "100%" }
}, tt = { class: "row mt-2" }, st = { class: "col-12" }, lt = ["disabled"], at = { key: 0 }, ot = { key: 1 }, ut = /* @__PURE__ */ ne({
  __name: "SendPushNotificationView",
  setup(nt) {
    const b = me("gqlApiService"), A = pe(), J = ie(), d = a("waitlist-booking"), _ = a([]), u = a(null), E = a(!1), k = a(!1), y = a(""), h = a(""), F = a(""), V = a(""), D = a(""), L = a(""), c = a(""), w = a(""), I = a(J.site), M = a([]), T = a(!1), v = a(null), p = a([]), Y = a(!1), g = a(!1), C = a(!1), R = ce(() => {
      const s = {};
      for (const t of M.value) {
        const i = x(t.startWithNoTimeZone).format("YYYY-MM-DD");
        s[i] || (s[i] = []), s[i].push(t);
      }
      return Object.entries(s).sort(([t], [i]) => t.localeCompare(i));
    });
    async function U() {
      T.value = !0, v.value = null, $();
      const s = /* @__PURE__ */ new Date(), t = x().add(7, "day").toDate();
      M.value = await b.getCalendarClassesForList(I.value, s, t), T.value = !1;
    }
    ue(() => {
      d.value === "late-cancellation" && U();
    });
    function G() {
      u.value = null, _.value = [], q(), d.value === "late-cancellation" && M.value.length === 0 && U();
    }
    function $() {
      F.value = "", V.value = "", D.value = "", L.value = "", c.value = "", p.value = [], C.value = !1;
    }
    function q() {
      y.value = "", h.value = "", w.value = "", $();
    }
    function K(s) {
      const t = s.target.value, i = M.value.find((l) => l.id === t) ?? null;
      v.value = i, i && (L.value = i.id, F.value = i.name, V.value = x(i.startWithNoTimeZone).format("YYYY-MM-DDTHH:mm"), D.value = i.instructorName ?? ""), c.value = "", p.value = [], C.value = !1;
    }
    async function Q() {
      if (!v.value || (g.value = !0, C.value)) return;
      Y.value = !0;
      const s = await b.getClassWaitlistEntries(
        I.value,
        v.value.id
      );
      p.value = s ?? [], C.value = !0, Y.value = !1;
    }
    function X(s) {
      c.value = s.id, g.value = !1;
    }
    function ee() {
      setTimeout(() => {
        g.value = !1;
      }, 150);
    }
    async function te(s) {
      _.value = [], u.value = null, !(s.input.length < 3) && (E.value = !0, _.value = await b.searchUser(s.input), E.value = !1);
    }
    function se(s) {
      u.value = s;
    }
    function le(s) {
      return `${s.user.firstName} ${s.user.lastName} - ${s.user.email}`;
    }
    function H(s) {
      return s ? `${s}:00` : "";
    }
    async function ae() {
      if (u.value) {
        k.value = !0;
        try {
          let s;
          d.value === "waitlist-booking" ? s = await b.adminSendWaitlistBookingNotification({
            customerId: u.value.id,
            className: y.value,
            classStartsAt: H(h.value)
          }) : s = await b.adminSendLateCancellationNotification({
            customerId: u.value.id,
            className: F.value,
            classStartsAt: H(V.value),
            instructorName: D.value,
            classId: L.value,
            waitlistId: c.value,
            expiresAt: H(w.value)
          }), s.__typename === "CustomerNotFoundError" ? A.error("Customer not found") : (A.success("Notification sent successfully"), u.value = null, _.value = [], q());
        } catch {
          A.error("An error occurred while sending the notification");
        } finally {
          k.value = !1;
        }
      }
    }
    const oe = () => u.value ? d.value === "waitlist-booking" ? y.value.trim() !== "" && h.value !== "" : v.value !== null && c.value.trim() !== "" && w.value !== "" : !1;
    return (s, t) => {
      const i = ve("vue3-simple-typeahead");
      return n(), o("div", null, [
        t[19] || (t[19] = e("div", { class: "d-flex justify-content-between align-items-center mb-4" }, [
          e("h4", null, "Send Push Notification")
        ], -1)),
        e("div", be, [
          e("div", _e, [
            e("div", ye, [
              e("div", he, [
                t[7] || (t[7] = e("label", { class: "form-label" }, "Notification Type", -1)),
                f(e("select", {
                  class: "form-select",
                  "onUpdate:modelValue": t[0] || (t[0] = (l) => d.value = l),
                  onChange: G
                }, [...t[6] || (t[6] = [
                  e("option", { value: "waitlist-booking" }, "Out of Waitlist", -1),
                  e("option", { value: "late-cancellation" }, "Late Cancellation", -1)
                ])], 544), [
                  [O, d.value]
                ])
              ])
            ]),
            e("div", we, [
              e("div", ge, [
                t[8] || (t[8] = e("label", { class: "form-label" }, "Customer", -1)),
                e("div", Ce, [
                  re(i, {
                    id: "typeahead_notification_user",
                    class: "form-control",
                    placeholder: "Search by name or email (min. 3 characters)",
                    items: _.value,
                    minInputLength: 3,
                    onSelectItem: se,
                    onOnInput: te,
                    itemProjection: le
                  }, {
                    "list-item-text": de((l) => [
                      e("span", {
                        innerHTML: l.boldMatchText(l.itemProjection(l.item))
                      }, null, 8, Se)
                    ]),
                    _: 1
                  }, 8, ["items"]),
                  E.value ? (n(), o("div", Ne)) : m("", !0)
                ]),
                u.value ? (n(), o("div", xe, " Selected: " + r(u.value.user.firstName) + " " + r(u.value.user.lastName) + " (" + r(u.value.user.email) + ") ", 1)) : m("", !0)
              ])
            ]),
            t[18] || (t[18] = e("hr", null, null, -1)),
            d.value === "waitlist-booking" ? (n(), o("div", ke, [
              e("div", De, [
                e("div", Ie, [
                  t[9] || (t[9] = e("label", { class: "form-label" }, "Class Name", -1)),
                  f(e("input", {
                    type: "text",
                    class: "form-control",
                    "onUpdate:modelValue": t[1] || (t[1] = (l) => y.value = l),
                    placeholder: "e.g. CrankFit Dubai"
                  }, null, 512), [
                    [W, y.value]
                  ])
                ]),
                e("div", Me, [
                  t[10] || (t[10] = e("label", { class: "form-label" }, "Class Starts At", -1)),
                  f(e("input", {
                    type: "datetime-local",
                    class: "form-control",
                    "onUpdate:modelValue": t[2] || (t[2] = (l) => h.value = l)
                  }, null, 512), [
                    [W, h.value]
                  ])
                ])
              ])
            ])) : (n(), o("div", Te, [
              e("div", Ye, [
                e("div", We, [
                  t[11] || (t[11] = e("label", { class: "form-label" }, "Site", -1)),
                  f(e("select", {
                    class: "form-select",
                    "onUpdate:modelValue": t[3] || (t[3] = (l) => I.value = l),
                    onChange: U
                  }, [
                    e("option", {
                      value: N(P).Dubai
                    }, "Dubai", 8, Ae),
                    e("option", {
                      value: N(P).AbuDhabi
                    }, "Abu Dhabi", 8, Ee),
                    e("option", {
                      value: N(P).TownSquare
                    }, "Town Square", 8, Fe)
                  ], 544), [
                    [O, I.value]
                  ])
                ])
              ]),
              e("div", Ve, [
                e("div", Le, [
                  t[13] || (t[13] = e("label", { class: "form-label" }, "Class", -1)),
                  e("div", Ue, [
                    e("select", {
                      class: "form-select",
                      disabled: T.value,
                      onChange: K
                    }, [
                      t[12] || (t[12] = e("option", {
                        value: "",
                        disabled: "",
                        selected: ""
                      }, "Select a class…", -1)),
                      (n(!0), o(j, null, B(R.value, ([l, z]) => (n(), o("optgroup", {
                        key: l,
                        label: N(x)(l).format("dddd, D MMM YYYY")
                      }, [
                        (n(!0), o(j, null, B(z, (S) => (n(), o("option", {
                          key: S.id,
                          value: S.id
                        }, r(N(x)(S.startWithNoTimeZone).format("HH:mm")) + " — " + r(S.name) + " (" + r(S.instructorName) + ") ", 9, Be))), 128))
                      ], 8, je))), 128))
                    ], 40, He),
                    T.value ? (n(), o("div", Pe)) : m("", !0)
                  ])
                ])
              ]),
              v.value ? (n(), o("div", $e, [
                e("div", qe, [
                  t[14] || (t[14] = e("label", { class: "form-label" }, "Instructor Name", -1)),
                  e("input", {
                    type: "text",
                    class: "form-control",
                    value: D.value,
                    readonly: ""
                  }, null, 8, ze)
                ]),
                e("div", Oe, [
                  t[15] || (t[15] = e("label", { class: "form-label" }, "Expires At", -1)),
                  f(e("input", {
                    type: "datetime-local",
                    class: "form-control",
                    "onUpdate:modelValue": t[4] || (t[4] = (l) => w.value = l)
                  }, null, 512), [
                    [W, w.value]
                  ])
                ])
              ])) : m("", !0),
              v.value ? (n(), o("div", Ze, [
                e("div", Je, [
                  t[16] || (t[16] = e("label", { class: "form-label" }, "Waitlist ID", -1)),
                  e("div", Re, [
                    f(e("input", {
                      type: "text",
                      class: "form-control",
                      "onUpdate:modelValue": t[5] || (t[5] = (l) => c.value = l),
                      placeholder: "Waitlist entry ID",
                      onFocus: Q,
                      onBlur: ee,
                      autocomplete: "off"
                    }, null, 544), [
                      [W, c.value]
                    ]),
                    Y.value ? (n(), o("div", Ge)) : m("", !0),
                    g.value && p.value.length > 0 ? (n(), o("ul", Ke, [
                      (n(!0), o(j, null, B(p.value, (l) => (n(), o("li", {
                        key: l.id,
                        class: "list-group-item list-group-item-action",
                        style: { cursor: "pointer", "font-size": "0.875rem" },
                        onMousedown: fe((z) => X(l), ["prevent"])
                      }, [
                        e("span", Xe, r(l.id), 1),
                        Z(" — " + r(l.identifiableSiteUser?.identifiableUser?.user?.email ?? "unknown"), 1)
                      ], 40, Qe))), 128))
                    ])) : g.value && !Y.value && C.value && p.value.length === 0 ? (n(), o("div", et, " No waitlisted entries for this class — you can still enter an ID manually ")) : m("", !0)
                  ])
                ])
              ])) : m("", !0)
            ])),
            e("div", tt, [
              e("div", st, [
                e("button", {
                  class: "btn btn-primary",
                  type: "button",
                  disabled: !oe() || k.value,
                  onClick: ae
                }, [
                  k.value ? (n(), o("span", at, [...t[17] || (t[17] = [
                    e("span", {
                      class: "spinner-border spinner-border-sm",
                      role: "status"
                    }, null, -1),
                    Z(" Sending... ", -1)
                  ])])) : (n(), o("span", ot, "Send Notification"))
                ], 8, lt)
              ])
            ])
          ])
        ])
      ]);
    };
  }
});
export {
  ut as default
};
