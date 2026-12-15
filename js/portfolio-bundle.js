(() => {
  var gj = Object.create;
  var fp = Object.defineProperty;
  var jj = Object.getOwnPropertyDescriptor;
  var Nj = Object.getOwnPropertyNames;
  var Lj = Object.getPrototypeOf,
    xj = Object.prototype.hasOwnProperty;
  var mp = ((e) =>
    typeof require < "u"
      ? require
      : typeof Proxy < "u"
        ? new Proxy(e, {
            get: (t, n) => (typeof require < "u" ? require : t)[n],
          })
        : e)(function (e) {
    if (typeof require < "u") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + e + '" is not supported');
  });
  var Yt = (e, t) => () => (
    t || e((t = { exports: {} }).exports, t),
    t.exports
  );
  var Tj = (e, t, n, r) => {
    if ((t && typeof t == "object") || typeof t == "function")
      for (let i of Nj(t))
        !xj.call(e, i) &&
          i !== n &&
          fp(e, i, {
            get: () => t[i],
            enumerable: !(r = jj(t, i)) || r.enumerable,
          });
    return e;
  };
  var U = (e, t, n) => (
    (n = e != null ? gj(Lj(e)) : {}),
    Tj(
      t || !e || !e.__esModule
        ? fp(n, "default", { value: e, enumerable: !0 })
        : n,
      e,
    )
  );
  var Dp = Yt((O) => {
    "use strict";
    var wi = Symbol.for("react.element"),
      Dj = Symbol.for("react.portal"),
      Sj = Symbol.for("react.fragment"),
      vj = Symbol.for("react.strict_mode"),
      Ij = Symbol.for("react.profiler"),
      Ej = Symbol.for("react.provider"),
      zj = Symbol.for("react.context"),
      Aj = Symbol.for("react.forward_ref"),
      wj = Symbol.for("react.suspense"),
      Cj = Symbol.for("react.memo"),
      Oj = Symbol.for("react.lazy"),
      pp = Symbol.iterator;
    function kj(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (pp && e[pp]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var hp = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      yp = Object.assign,
      gp = {};
    function Ar(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = gp),
        (this.updater = n || hp));
    }
    Ar.prototype.isReactComponent = {};
    Ar.prototype.setState = function (e, t) {
      if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, e, t, "setState");
    };
    Ar.prototype.forceUpdate = function (e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    };
    function jp() {}
    jp.prototype = Ar.prototype;
    function Ml(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = gp),
        (this.updater = n || hp));
    }
    var hl = (Ml.prototype = new jp());
    hl.constructor = Ml;
    yp(hl, Ar.prototype);
    hl.isPureReactComponent = !0;
    var dp = Array.isArray,
      Np = Object.prototype.hasOwnProperty,
      yl = { current: null },
      Lp = { key: !0, ref: !0, __self: !0, __source: !0 };
    function xp(e, t, n) {
      var r,
        i = {},
        o = null,
        s = null;
      if (t != null)
        for (r in (t.ref !== void 0 && (s = t.ref),
        t.key !== void 0 && (o = "" + t.key),
        t))
          Np.call(t, r) && !Lp.hasOwnProperty(r) && (i[r] = t[r]);
      var a = arguments.length - 2;
      if (a === 1) i.children = n;
      else if (1 < a) {
        for (var u = Array(a), l = 0; l < a; l++) u[l] = arguments[l + 2];
        i.children = u;
      }
      if (e && e.defaultProps)
        for (r in ((a = e.defaultProps), a)) i[r] === void 0 && (i[r] = a[r]);
      return {
        $$typeof: wi,
        type: e,
        key: o,
        ref: s,
        props: i,
        _owner: yl.current,
      };
    }
    function Pj(e, t) {
      return {
        $$typeof: wi,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner,
      };
    }
    function gl(e) {
      return typeof e == "object" && e !== null && e.$$typeof === wi;
    }
    function Yj(e) {
      var t = { "=": "=0", ":": "=2" };
      return (
        "$" +
        e.replace(/[=:]/g, function (n) {
          return t[n];
        })
      );
    }
    var Mp = /\/+/g;
    function dl(e, t) {
      return typeof e == "object" && e !== null && e.key != null
        ? Yj("" + e.key)
        : t.toString(36);
    }
    function Ts(e, t, n, r, i) {
      var o = typeof e;
      (o === "undefined" || o === "boolean") && (e = null);
      var s = !1;
      if (e === null) s = !0;
      else
        switch (o) {
          case "string":
          case "number":
            s = !0;
            break;
          case "object":
            switch (e.$$typeof) {
              case wi:
              case Dj:
                s = !0;
            }
        }
      if (s)
        return (
          (s = e),
          (i = i(s)),
          (e = r === "" ? "." + dl(s, 0) : r),
          dp(i)
            ? ((n = ""),
              e != null && (n = e.replace(Mp, "$&/") + "/"),
              Ts(i, t, n, "", function (l) {
                return l;
              }))
            : i != null &&
              (gl(i) &&
                (i = Pj(
                  i,
                  n +
                    (!i.key || (s && s.key === i.key)
                      ? ""
                      : ("" + i.key).replace(Mp, "$&/") + "/") +
                    e,
                )),
              t.push(i)),
          1
        );
      if (((s = 0), (r = r === "" ? "." : r + ":"), dp(e)))
        for (var a = 0; a < e.length; a++) {
          o = e[a];
          var u = r + dl(o, a);
          s += Ts(o, t, n, u, i);
        }
      else if (((u = kj(e)), typeof u == "function"))
        for (e = u.call(e), a = 0; !(o = e.next()).done;)
          ((o = o.value), (u = r + dl(o, a++)), (s += Ts(o, t, n, u, i)));
      else if (o === "object")
        throw (
          (t = String(e)),
          Error(
            "Objects are not valid as a React child (found: " +
              (t === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : t) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      return s;
    }
    function xs(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        Ts(e, r, "", "", function (o) {
          return t.call(n, o, i++);
        }),
        r
      );
    }
    function Vj(e) {
      if (e._status === -1) {
        var t = e._result;
        ((t = t()),
          t.then(
            function (n) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 1), (e._result = n));
            },
            function (n) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 2), (e._result = n));
            },
          ),
          e._status === -1 && ((e._status = 0), (e._result = t)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var Ie = { current: null },
      Ds = { transition: null },
      Uj = {
        ReactCurrentDispatcher: Ie,
        ReactCurrentBatchConfig: Ds,
        ReactCurrentOwner: yl,
      };
    function Tp() {
      throw Error("act(...) is not supported in production builds of React.");
    }
    O.Children = {
      map: xs,
      forEach: function (e, t, n) {
        xs(
          e,
          function () {
            t.apply(this, arguments);
          },
          n,
        );
      },
      count: function (e) {
        var t = 0;
        return (
          xs(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          xs(e, function (t) {
            return t;
          }) || []
        );
      },
      only: function (e) {
        if (!gl(e))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return e;
      },
    };
    O.Component = Ar;
    O.Fragment = Sj;
    O.Profiler = Ij;
    O.PureComponent = Ml;
    O.StrictMode = vj;
    O.Suspense = wj;
    O.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Uj;
    O.act = Tp;
    O.cloneElement = function (e, t, n) {
      if (e == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            e +
            ".",
        );
      var r = yp({}, e.props),
        i = e.key,
        o = e.ref,
        s = e._owner;
      if (t != null) {
        if (
          (t.ref !== void 0 && ((o = t.ref), (s = yl.current)),
          t.key !== void 0 && (i = "" + t.key),
          e.type && e.type.defaultProps)
        )
          var a = e.type.defaultProps;
        for (u in t)
          Np.call(t, u) &&
            !Lp.hasOwnProperty(u) &&
            (r[u] = t[u] === void 0 && a !== void 0 ? a[u] : t[u]);
      }
      var u = arguments.length - 2;
      if (u === 1) r.children = n;
      else if (1 < u) {
        a = Array(u);
        for (var l = 0; l < u; l++) a[l] = arguments[l + 2];
        r.children = a;
      }
      return {
        $$typeof: wi,
        type: e.type,
        key: i,
        ref: o,
        props: r,
        _owner: s,
      };
    };
    O.createContext = function (e) {
      return (
        (e = {
          $$typeof: zj,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (e.Provider = { $$typeof: Ej, _context: e }),
        (e.Consumer = e)
      );
    };
    O.createElement = xp;
    O.createFactory = function (e) {
      var t = xp.bind(null, e);
      return ((t.type = e), t);
    };
    O.createRef = function () {
      return { current: null };
    };
    O.forwardRef = function (e) {
      return { $$typeof: Aj, render: e };
    };
    O.isValidElement = gl;
    O.lazy = function (e) {
      return { $$typeof: Oj, _payload: { _status: -1, _result: e }, _init: Vj };
    };
    O.memo = function (e, t) {
      return { $$typeof: Cj, type: e, compare: t === void 0 ? null : t };
    };
    O.startTransition = function (e) {
      var t = Ds.transition;
      Ds.transition = {};
      try {
        e();
      } finally {
        Ds.transition = t;
      }
    };
    O.unstable_act = Tp;
    O.useCallback = function (e, t) {
      return Ie.current.useCallback(e, t);
    };
    O.useContext = function (e) {
      return Ie.current.useContext(e);
    };
    O.useDebugValue = function () {};
    O.useDeferredValue = function (e) {
      return Ie.current.useDeferredValue(e);
    };
    O.useEffect = function (e, t) {
      return Ie.current.useEffect(e, t);
    };
    O.useId = function () {
      return Ie.current.useId();
    };
    O.useImperativeHandle = function (e, t, n) {
      return Ie.current.useImperativeHandle(e, t, n);
    };
    O.useInsertionEffect = function (e, t) {
      return Ie.current.useInsertionEffect(e, t);
    };
    O.useLayoutEffect = function (e, t) {
      return Ie.current.useLayoutEffect(e, t);
    };
    O.useMemo = function (e, t) {
      return Ie.current.useMemo(e, t);
    };
    O.useReducer = function (e, t, n) {
      return Ie.current.useReducer(e, t, n);
    };
    O.useRef = function (e) {
      return Ie.current.useRef(e);
    };
    O.useState = function (e) {
      return Ie.current.useState(e);
    };
    O.useSyncExternalStore = function (e, t, n) {
      return Ie.current.useSyncExternalStore(e, t, n);
    };
    O.useTransition = function () {
      return Ie.current.useTransition();
    };
    O.version = "18.3.1";
  });
  var R = Yt((_4, Sp) => {
    "use strict";
    Sp.exports = Dp();
  });
  var Pp = Yt((Q) => {
    "use strict";
    function xl(e, t) {
      var n = e.length;
      e.push(t);
      e: for (; 0 < n;) {
        var r = (n - 1) >>> 1,
          i = e[r];
        if (0 < Ss(i, t)) ((e[r] = t), (e[n] = i), (n = r));
        else break e;
      }
    }
    function mt(e) {
      return e.length === 0 ? null : e[0];
    }
    function Is(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        e: for (var r = 0, i = e.length, o = i >>> 1; r < o;) {
          var s = 2 * (r + 1) - 1,
            a = e[s],
            u = s + 1,
            l = e[u];
          if (0 > Ss(a, n))
            u < i && 0 > Ss(l, a)
              ? ((e[r] = l), (e[u] = n), (r = u))
              : ((e[r] = a), (e[s] = n), (r = s));
          else if (u < i && 0 > Ss(l, n)) ((e[r] = l), (e[u] = n), (r = u));
          else break e;
        }
      }
      return t;
    }
    function Ss(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n !== 0 ? n : e.id - t.id;
    }
    typeof performance == "object" && typeof performance.now == "function"
      ? ((vp = performance),
        (Q.unstable_now = function () {
          return vp.now();
        }))
      : ((jl = Date),
        (Ip = jl.now()),
        (Q.unstable_now = function () {
          return jl.now() - Ip;
        }));
    var vp,
      jl,
      Ip,
      Dt = [],
      on = [],
      Rj = 1,
      Xe = null,
      ge = 3,
      Es = !1,
      Qn = !1,
      Oi = !1,
      Ap = typeof setTimeout == "function" ? setTimeout : null,
      wp = typeof clearTimeout == "function" ? clearTimeout : null,
      Ep = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" &&
      navigator.scheduling !== void 0 &&
      navigator.scheduling.isInputPending !== void 0 &&
      navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Tl(e) {
      for (var t = mt(on); t !== null;) {
        if (t.callback === null) Is(on);
        else if (t.startTime <= e)
          (Is(on), (t.sortIndex = t.expirationTime), xl(Dt, t));
        else break;
        t = mt(on);
      }
    }
    function Dl(e) {
      if (((Oi = !1), Tl(e), !Qn))
        if (mt(Dt) !== null) ((Qn = !0), vl(Sl));
        else {
          var t = mt(on);
          t !== null && Il(Dl, t.startTime - e);
        }
    }
    function Sl(e, t) {
      ((Qn = !1), Oi && ((Oi = !1), wp(ki), (ki = -1)), (Es = !0));
      var n = ge;
      try {
        for (
          Tl(t), Xe = mt(Dt);
          Xe !== null && (!(Xe.expirationTime > t) || (e && !kp()));
        ) {
          var r = Xe.callback;
          if (typeof r == "function") {
            ((Xe.callback = null), (ge = Xe.priorityLevel));
            var i = r(Xe.expirationTime <= t);
            ((t = Q.unstable_now()),
              typeof i == "function"
                ? (Xe.callback = i)
                : Xe === mt(Dt) && Is(Dt),
              Tl(t));
          } else Is(Dt);
          Xe = mt(Dt);
        }
        if (Xe !== null) var o = !0;
        else {
          var s = mt(on);
          (s !== null && Il(Dl, s.startTime - t), (o = !1));
        }
        return o;
      } finally {
        ((Xe = null), (ge = n), (Es = !1));
      }
    }
    var zs = !1,
      vs = null,
      ki = -1,
      Cp = 5,
      Op = -1;
    function kp() {
      return !(Q.unstable_now() - Op < Cp);
    }
    function Nl() {
      if (vs !== null) {
        var e = Q.unstable_now();
        Op = e;
        var t = !0;
        try {
          t = vs(!0, e);
        } finally {
          t ? Ci() : ((zs = !1), (vs = null));
        }
      } else zs = !1;
    }
    var Ci;
    typeof Ep == "function"
      ? (Ci = function () {
          Ep(Nl);
        })
      : typeof MessageChannel < "u"
        ? ((Ll = new MessageChannel()),
          (zp = Ll.port2),
          (Ll.port1.onmessage = Nl),
          (Ci = function () {
            zp.postMessage(null);
          }))
        : (Ci = function () {
            Ap(Nl, 0);
          });
    var Ll, zp;
    function vl(e) {
      ((vs = e), zs || ((zs = !0), Ci()));
    }
    function Il(e, t) {
      ki = Ap(function () {
        e(Q.unstable_now());
      }, t);
    }
    Q.unstable_IdlePriority = 5;
    Q.unstable_ImmediatePriority = 1;
    Q.unstable_LowPriority = 4;
    Q.unstable_NormalPriority = 3;
    Q.unstable_Profiling = null;
    Q.unstable_UserBlockingPriority = 2;
    Q.unstable_cancelCallback = function (e) {
      e.callback = null;
    };
    Q.unstable_continueExecution = function () {
      Qn || Es || ((Qn = !0), vl(Sl));
    };
    Q.unstable_forceFrameRate = function (e) {
      0 > e || 125 < e
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (Cp = 0 < e ? Math.floor(1e3 / e) : 5);
    };
    Q.unstable_getCurrentPriorityLevel = function () {
      return ge;
    };
    Q.unstable_getFirstCallbackNode = function () {
      return mt(Dt);
    };
    Q.unstable_next = function (e) {
      switch (ge) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = ge;
      }
      var n = ge;
      ge = t;
      try {
        return e();
      } finally {
        ge = n;
      }
    };
    Q.unstable_pauseExecution = function () {};
    Q.unstable_requestPaint = function () {};
    Q.unstable_runWithPriority = function (e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var n = ge;
      ge = e;
      try {
        return t();
      } finally {
        ge = n;
      }
    };
    Q.unstable_scheduleCallback = function (e, t, n) {
      var r = Q.unstable_now();
      switch (
        (typeof n == "object" && n !== null
          ? ((n = n.delay), (n = typeof n == "number" && 0 < n ? r + n : r))
          : (n = r),
        e)
      ) {
        case 1:
          var i = -1;
          break;
        case 2:
          i = 250;
          break;
        case 5:
          i = 1073741823;
          break;
        case 4:
          i = 1e4;
          break;
        default:
          i = 5e3;
      }
      return (
        (i = n + i),
        (e = {
          id: Rj++,
          callback: t,
          priorityLevel: e,
          startTime: n,
          expirationTime: i,
          sortIndex: -1,
        }),
        n > r
          ? ((e.sortIndex = n),
            xl(on, e),
            mt(Dt) === null &&
              e === mt(on) &&
              (Oi ? (wp(ki), (ki = -1)) : (Oi = !0), Il(Dl, n - r)))
          : ((e.sortIndex = i), xl(Dt, e), Qn || Es || ((Qn = !0), vl(Sl))),
        e
      );
    };
    Q.unstable_shouldYield = kp;
    Q.unstable_wrapCallback = function (e) {
      var t = ge;
      return function () {
        var n = ge;
        ge = t;
        try {
          return e.apply(this, arguments);
        } finally {
          ge = n;
        }
      };
    };
  });
  var Vp = Yt((Z4, Yp) => {
    "use strict";
    Yp.exports = Pp();
  });
  var Fh = Yt((Ge) => {
    "use strict";
    var Qj = R(),
      We = Vp();
    function T(e) {
      for (
        var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
          n = 1;
        n < arguments.length;
        n++
      )
        t += "&args[]=" + encodeURIComponent(arguments[n]);
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    var _d = new Set(),
      no = {};
    function qn(e, t) {
      (Xr(e, t), Xr(e + "Capture", t));
    }
    function Xr(e, t) {
      for (no[e] = t, e = 0; e < t.length; e++) _d.add(t[e]);
    }
    var Bt = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      $l = Object.prototype.hasOwnProperty,
      Fj =
        /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
      Up = {},
      Rp = {};
    function Bj(e) {
      return $l.call(Rp, e)
        ? !0
        : $l.call(Up, e)
          ? !1
          : Fj.test(e)
            ? (Rp[e] = !0)
            : ((Up[e] = !0), !1);
    }
    function Wj(e, t, n, r) {
      if (n !== null && n.type === 0) return !1;
      switch (typeof t) {
        case "function":
        case "symbol":
          return !0;
        case "boolean":
          return r
            ? !1
            : n !== null
              ? !n.acceptsBooleans
              : ((e = e.toLowerCase().slice(0, 5)),
                e !== "data-" && e !== "aria-");
        default:
          return !1;
      }
    }
    function _j(e, t, n, r) {
      if (t === null || typeof t > "u" || Wj(e, t, n, r)) return !0;
      if (r) return !1;
      if (n !== null)
        switch (n.type) {
          case 3:
            return !t;
          case 4:
            return t === !1;
          case 5:
            return isNaN(t);
          case 6:
            return isNaN(t) || 1 > t;
        }
      return !1;
    }
    function Ae(e, t, n, r, i, o, s) {
      ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
        (this.attributeName = r),
        (this.attributeNamespace = i),
        (this.mustUseProperty = n),
        (this.propertyName = e),
        (this.type = t),
        (this.sanitizeURL = o),
        (this.removeEmptyString = s));
    }
    var he = {};
    "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
      .split(" ")
      .forEach(function (e) {
        he[e] = new Ae(e, 0, !1, e, null, !1, !1);
      });
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      he[t] = new Ae(t, 1, !1, e[1], null, !1, !1);
    });
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        he[e] = new Ae(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    );
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      he[e] = new Ae(e, 2, !1, e, null, !1, !1);
    });
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        he[e] = new Ae(e, 3, !1, e.toLowerCase(), null, !1, !1);
      });
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      he[e] = new Ae(e, 3, !0, e, null, !1, !1);
    });
    ["capture", "download"].forEach(function (e) {
      he[e] = new Ae(e, 4, !1, e, null, !1, !1);
    });
    ["cols", "rows", "size", "span"].forEach(function (e) {
      he[e] = new Ae(e, 6, !1, e, null, !1, !1);
    });
    ["rowSpan", "start"].forEach(function (e) {
      he[e] = new Ae(e, 5, !1, e.toLowerCase(), null, !1, !1);
    });
    var Bc = /[\-:]([a-z])/g;
    function Wc(e) {
      return e[1].toUpperCase();
    }
    "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(Bc, Wc);
        he[t] = new Ae(t, 1, !1, e, null, !1, !1);
      });
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(Bc, Wc);
        he[t] = new Ae(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      });
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(Bc, Wc);
      he[t] = new Ae(
        t,
        1,
        !1,
        e,
        "http://www.w3.org/XML/1998/namespace",
        !1,
        !1,
      );
    });
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      he[e] = new Ae(e, 1, !1, e.toLowerCase(), null, !1, !1);
    });
    he.xlinkHref = new Ae(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    );
    ["src", "href", "action", "formAction"].forEach(function (e) {
      he[e] = new Ae(e, 1, !1, e.toLowerCase(), null, !0, !0);
    });
    function _c(e, t, n, r) {
      var i = he.hasOwnProperty(t) ? he[t] : null;
      (i !== null
        ? i.type !== 0
        : r ||
          !(2 < t.length) ||
          (t[0] !== "o" && t[0] !== "O") ||
          (t[1] !== "n" && t[1] !== "N")) &&
        (_j(t, n, i, r) && (n = null),
        r || i === null
          ? Bj(t) &&
            (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
          : i.mustUseProperty
            ? (e[i.propertyName] = n === null ? (i.type === 3 ? !1 : "") : n)
            : ((t = i.attributeName),
              (r = i.attributeNamespace),
              n === null
                ? e.removeAttribute(t)
                : ((i = i.type),
                  (n = i === 3 || (i === 4 && n === !0) ? "" : "" + n),
                  r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
    }
    var Zt = Qj.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
      As = Symbol.for("react.element"),
      Or = Symbol.for("react.portal"),
      kr = Symbol.for("react.fragment"),
      Gc = Symbol.for("react.strict_mode"),
      Xl = Symbol.for("react.profiler"),
      Gd = Symbol.for("react.provider"),
      Zd = Symbol.for("react.context"),
      Zc = Symbol.for("react.forward_ref"),
      Jl = Symbol.for("react.suspense"),
      ql = Symbol.for("react.suspense_list"),
      Hc = Symbol.for("react.memo"),
      an = Symbol.for("react.lazy");
    Symbol.for("react.scope");
    Symbol.for("react.debug_trace_mode");
    var Hd = Symbol.for("react.offscreen");
    Symbol.for("react.legacy_hidden");
    Symbol.for("react.cache");
    Symbol.for("react.tracing_marker");
    var Qp = Symbol.iterator;
    function Pi(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (Qp && e[Qp]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var K = Object.assign,
      El;
    function Wi(e) {
      if (El === void 0)
        try {
          throw Error();
        } catch (n) {
          var t = n.stack.trim().match(/\n( *(at )?)/);
          El = (t && t[1]) || "";
        }
      return (
        `
` +
        El +
        e
      );
    }
    var zl = !1;
    function Al(e, t) {
      if (!e || zl) return "";
      zl = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        if (t)
          if (
            ((t = function () {
              throw Error();
            }),
            Object.defineProperty(t.prototype, "props", {
              set: function () {
                throw Error();
              },
            }),
            typeof Reflect == "object" && Reflect.construct)
          ) {
            try {
              Reflect.construct(t, []);
            } catch (l) {
              var r = l;
            }
            Reflect.construct(e, [], t);
          } else {
            try {
              t.call();
            } catch (l) {
              r = l;
            }
            e.call(t.prototype);
          }
        else {
          try {
            throw Error();
          } catch (l) {
            r = l;
          }
          e();
        }
      } catch (l) {
        if (l && r && typeof l.stack == "string") {
          for (
            var i = l.stack.split(`
`),
              o = r.stack.split(`
`),
              s = i.length - 1,
              a = o.length - 1;
            1 <= s && 0 <= a && i[s] !== o[a];
          )
            a--;
          for (; 1 <= s && 0 <= a; s--, a--)
            if (i[s] !== o[a]) {
              if (s !== 1 || a !== 1)
                do
                  if ((s--, a--, 0 > a || i[s] !== o[a])) {
                    var u =
                      `
` + i[s].replace(" at new ", " at ");
                    return (
                      e.displayName &&
                        u.includes("<anonymous>") &&
                        (u = u.replace("<anonymous>", e.displayName)),
                      u
                    );
                  }
                while (1 <= s && 0 <= a);
              break;
            }
        }
      } finally {
        ((zl = !1), (Error.prepareStackTrace = n));
      }
      return (e = e ? e.displayName || e.name : "") ? Wi(e) : "";
    }
    function Gj(e) {
      switch (e.tag) {
        case 5:
          return Wi(e.type);
        case 16:
          return Wi("Lazy");
        case 13:
          return Wi("Suspense");
        case 19:
          return Wi("SuspenseList");
        case 0:
        case 2:
        case 15:
          return ((e = Al(e.type, !1)), e);
        case 11:
          return ((e = Al(e.type.render, !1)), e);
        case 1:
          return ((e = Al(e.type, !0)), e);
        default:
          return "";
      }
    }
    function ec(e) {
      if (e == null) return null;
      if (typeof e == "function") return e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case kr:
          return "Fragment";
        case Or:
          return "Portal";
        case Xl:
          return "Profiler";
        case Gc:
          return "StrictMode";
        case Jl:
          return "Suspense";
        case ql:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case Zd:
            return (e.displayName || "Context") + ".Consumer";
          case Gd:
            return (e._context.displayName || "Context") + ".Provider";
          case Zc:
            var t = e.render;
            return (
              (e = e.displayName),
              e ||
                ((e = t.displayName || t.name || ""),
                (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
              e
            );
          case Hc:
            return (
              (t = e.displayName || null),
              t !== null ? t : ec(e.type) || "Memo"
            );
          case an:
            ((t = e._payload), (e = e._init));
            try {
              return ec(e(t));
            } catch {}
        }
      return null;
    }
    function Zj(e) {
      var t = e.type;
      switch (e.tag) {
        case 24:
          return "Cache";
        case 9:
          return (t.displayName || "Context") + ".Consumer";
        case 10:
          return (t._context.displayName || "Context") + ".Provider";
        case 18:
          return "DehydratedFragment";
        case 11:
          return (
            (e = t.render),
            (e = e.displayName || e.name || ""),
            t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
          );
        case 7:
          return "Fragment";
        case 5:
          return t;
        case 4:
          return "Portal";
        case 3:
          return "Root";
        case 6:
          return "Text";
        case 16:
          return ec(t);
        case 8:
          return t === Gc ? "StrictMode" : "Mode";
        case 22:
          return "Offscreen";
        case 12:
          return "Profiler";
        case 21:
          return "Scope";
        case 13:
          return "Suspense";
        case 19:
          return "SuspenseList";
        case 25:
          return "TracingMarker";
        case 1:
        case 0:
        case 17:
        case 2:
        case 14:
        case 15:
          if (typeof t == "function") return t.displayName || t.name || null;
          if (typeof t == "string") return t;
      }
      return null;
    }
    function Ln(e) {
      switch (typeof e) {
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return e;
        case "object":
          return e;
        default:
          return "";
      }
    }
    function bd(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === "input" &&
        (t === "checkbox" || t === "radio")
      );
    }
    function Hj(e) {
      var t = bd(e) ? "checked" : "value",
        n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
        r = "" + e[t];
      if (
        !e.hasOwnProperty(t) &&
        typeof n < "u" &&
        typeof n.get == "function" &&
        typeof n.set == "function"
      ) {
        var i = n.get,
          o = n.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (s) {
              ((r = "" + s), o.call(this, s));
            },
          }),
          Object.defineProperty(e, t, { enumerable: n.enumerable }),
          {
            getValue: function () {
              return r;
            },
            setValue: function (s) {
              r = "" + s;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function ws(e) {
      e._valueTracker || (e._valueTracker = Hj(e));
    }
    function Kd(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = "";
      return (
        e && (r = bd(e) ? (e.checked ? "true" : "false") : e.value),
        (e = r),
        e !== n ? (t.setValue(e), !0) : !1
      );
    }
    function oa(e) {
      if (
        ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
      )
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function tc(e, t) {
      var n = t.checked;
      return K({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked,
      });
    }
    function Fp(e, t) {
      var n = t.defaultValue == null ? "" : t.defaultValue,
        r = t.checked != null ? t.checked : t.defaultChecked;
      ((n = Ln(t.value != null ? t.value : n)),
        (e._wrapperState = {
          initialChecked: r,
          initialValue: n,
          controlled:
            t.type === "checkbox" || t.type === "radio"
              ? t.checked != null
              : t.value != null,
        }));
    }
    function $d(e, t) {
      ((t = t.checked), t != null && _c(e, "checked", t, !1));
    }
    function nc(e, t) {
      $d(e, t);
      var n = Ln(t.value),
        r = t.type;
      if (n != null)
        r === "number"
          ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
          : e.value !== "" + n && (e.value = "" + n);
      else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return;
      }
      (t.hasOwnProperty("value")
        ? rc(e, t.type, n)
        : t.hasOwnProperty("defaultValue") && rc(e, t.type, Ln(t.defaultValue)),
        t.checked == null &&
          t.defaultChecked != null &&
          (e.defaultChecked = !!t.defaultChecked));
    }
    function Bp(e, t, n) {
      if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(
          (r !== "submit" && r !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        ))
          return;
        ((t = "" + e._wrapperState.initialValue),
          n || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((n = e.name),
        n !== "" && (e.name = ""),
        (e.defaultChecked = !!e._wrapperState.initialChecked),
        n !== "" && (e.name = n));
    }
    function rc(e, t, n) {
      (t !== "number" || oa(e.ownerDocument) !== e) &&
        (n == null
          ? (e.defaultValue = "" + e._wrapperState.initialValue)
          : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
    }
    var _i = Array.isArray;
    function Gr(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          ((i = t.hasOwnProperty("$" + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0));
      } else {
        for (n = "" + Ln(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function ic(e, t) {
      if (t.dangerouslySetInnerHTML != null) throw Error(T(91));
      return K({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue,
      });
    }
    function Wp(e, t) {
      var n = t.value;
      if (n == null) {
        if (((n = t.children), (t = t.defaultValue), n != null)) {
          if (t != null) throw Error(T(92));
          if (_i(n)) {
            if (1 < n.length) throw Error(T(93));
            n = n[0];
          }
          t = n;
        }
        (t == null && (t = ""), (n = t));
      }
      e._wrapperState = { initialValue: Ln(n) };
    }
    function Xd(e, t) {
      var n = Ln(t.value),
        r = Ln(t.defaultValue);
      (n != null &&
        ((n = "" + n),
        n !== e.value && (e.value = n),
        t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
        r != null && (e.defaultValue = "" + r));
    }
    function _p(e) {
      var t = e.textContent;
      t === e._wrapperState.initialValue &&
        t !== "" &&
        t !== null &&
        (e.value = t);
    }
    function Jd(e) {
      switch (e) {
        case "svg":
          return "http://www.w3.org/2000/svg";
        case "math":
          return "http://www.w3.org/1998/Math/MathML";
        default:
          return "http://www.w3.org/1999/xhtml";
      }
    }
    function oc(e, t) {
      return e == null || e === "http://www.w3.org/1999/xhtml"
        ? Jd(t)
        : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
          ? "http://www.w3.org/1999/xhtml"
          : e;
    }
    var Cs,
      qd = (function (e) {
        return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
          ? function (t, n, r, i) {
              MSApp.execUnsafeLocalFunction(function () {
                return e(t, n, r, i);
              });
            }
          : e;
      })(function (e, t) {
        if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
          e.innerHTML = t;
        else {
          for (
            Cs = Cs || document.createElement("div"),
              Cs.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
              t = Cs.firstChild;
            e.firstChild;
          )
            e.removeChild(e.firstChild);
          for (; t.firstChild;) e.appendChild(t.firstChild);
        }
      });
    function ro(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var Hi = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0,
      },
      bj = ["Webkit", "ms", "Moz", "O"];
    Object.keys(Hi).forEach(function (e) {
      bj.forEach(function (t) {
        ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Hi[t] = Hi[e]));
      });
    });
    function eM(e, t, n) {
      return t == null || typeof t == "boolean" || t === ""
        ? ""
        : n ||
            typeof t != "number" ||
            t === 0 ||
            (Hi.hasOwnProperty(e) && Hi[e])
          ? ("" + t).trim()
          : t + "px";
    }
    function tM(e, t) {
      e = e.style;
      for (var n in t)
        if (t.hasOwnProperty(n)) {
          var r = n.indexOf("--") === 0,
            i = eM(n, t[n], r);
          (n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, i) : (e[n] = i));
        }
    }
    var Kj = K(
      { menuitem: !0 },
      {
        area: !0,
        base: !0,
        br: !0,
        col: !0,
        embed: !0,
        hr: !0,
        img: !0,
        input: !0,
        keygen: !0,
        link: !0,
        meta: !0,
        param: !0,
        source: !0,
        track: !0,
        wbr: !0,
      },
    );
    function sc(e, t) {
      if (t) {
        if (Kj[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
          throw Error(T(137, e));
        if (t.dangerouslySetInnerHTML != null) {
          if (t.children != null) throw Error(T(60));
          if (
            typeof t.dangerouslySetInnerHTML != "object" ||
            !("__html" in t.dangerouslySetInnerHTML)
          )
            throw Error(T(61));
        }
        if (t.style != null && typeof t.style != "object") throw Error(T(62));
      }
    }
    function ac(e, t) {
      if (e.indexOf("-") === -1) return typeof t.is == "string";
      switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var uc = null;
    function bc(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var lc = null,
      Zr = null,
      Hr = null;
    function Gp(e) {
      if ((e = xo(e))) {
        if (typeof lc != "function") throw Error(T(280));
        var t = e.stateNode;
        t && ((t = Oa(t)), lc(e.stateNode, e.type, t));
      }
    }
    function nM(e) {
      Zr ? (Hr ? Hr.push(e) : (Hr = [e])) : (Zr = e);
    }
    function rM() {
      if (Zr) {
        var e = Zr,
          t = Hr;
        if (((Hr = Zr = null), Gp(e), t))
          for (e = 0; e < t.length; e++) Gp(t[e]);
      }
    }
    function iM(e, t) {
      return e(t);
    }
    function oM() {}
    var wl = !1;
    function sM(e, t, n) {
      if (wl) return e(t, n);
      wl = !0;
      try {
        return iM(e, t, n);
      } finally {
        ((wl = !1), (Zr !== null || Hr !== null) && (oM(), rM()));
      }
    }
    function io(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = Oa(n);
      if (r === null) return null;
      n = r[t];
      e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((r = !r.disabled) ||
            ((e = e.type),
            (r = !(
              e === "button" ||
              e === "input" ||
              e === "select" ||
              e === "textarea"
            ))),
            (e = !r));
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != "function") throw Error(T(231, t, typeof n));
      return n;
    }
    var cc = !1;
    if (Bt)
      try {
        ((wr = {}),
          Object.defineProperty(wr, "passive", {
            get: function () {
              cc = !0;
            },
          }),
          window.addEventListener("test", wr, wr),
          window.removeEventListener("test", wr, wr));
      } catch {
        cc = !1;
      }
    var wr;
    function $j(e, t, n, r, i, o, s, a, u) {
      var l = Array.prototype.slice.call(arguments, 3);
      try {
        t.apply(n, l);
      } catch (c) {
        this.onError(c);
      }
    }
    var bi = !1,
      sa = null,
      aa = !1,
      fc = null,
      Xj = {
        onError: function (e) {
          ((bi = !0), (sa = e));
        },
      };
    function Jj(e, t, n, r, i, o, s, a, u) {
      ((bi = !1), (sa = null), $j.apply(Xj, arguments));
    }
    function qj(e, t, n, r, i, o, s, a, u) {
      if ((Jj.apply(this, arguments), bi)) {
        if (bi) {
          var l = sa;
          ((bi = !1), (sa = null));
        } else throw Error(T(198));
        aa || ((aa = !0), (fc = l));
      }
    }
    function er(e) {
      var t = e,
        n = e;
      if (e.alternate) for (; t.return;) t = t.return;
      else {
        e = t;
        do ((t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return));
        while (e);
      }
      return t.tag === 3 ? n : null;
    }
    function aM(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function Zp(e) {
      if (er(e) !== e) throw Error(T(188));
    }
    function eN(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = er(e)), t === null)) throw Error(T(188));
        return t !== e ? null : e;
      }
      for (var n = e, r = t; ;) {
        var i = n.return;
        if (i === null) break;
        var o = i.alternate;
        if (o === null) {
          if (((r = i.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (i.child === o.child) {
          for (o = i.child; o;) {
            if (o === n) return (Zp(i), e);
            if (o === r) return (Zp(i), t);
            o = o.sibling;
          }
          throw Error(T(188));
        }
        if (n.return !== r.return) ((n = i), (r = o));
        else {
          for (var s = !1, a = i.child; a;) {
            if (a === n) {
              ((s = !0), (n = i), (r = o));
              break;
            }
            if (a === r) {
              ((s = !0), (r = i), (n = o));
              break;
            }
            a = a.sibling;
          }
          if (!s) {
            for (a = o.child; a;) {
              if (a === n) {
                ((s = !0), (n = o), (r = i));
                break;
              }
              if (a === r) {
                ((s = !0), (r = o), (n = i));
                break;
              }
              a = a.sibling;
            }
            if (!s) throw Error(T(189));
          }
        }
        if (n.alternate !== r) throw Error(T(190));
      }
      if (n.tag !== 3) throw Error(T(188));
      return n.stateNode.current === n ? e : t;
    }
    function uM(e) {
      return ((e = eN(e)), e !== null ? lM(e) : null);
    }
    function lM(e) {
      if (e.tag === 5 || e.tag === 6) return e;
      for (e = e.child; e !== null;) {
        var t = lM(e);
        if (t !== null) return t;
        e = e.sibling;
      }
      return null;
    }
    var cM = We.unstable_scheduleCallback,
      Hp = We.unstable_cancelCallback,
      tN = We.unstable_shouldYield,
      nN = We.unstable_requestPaint,
      ne = We.unstable_now,
      rN = We.unstable_getCurrentPriorityLevel,
      Kc = We.unstable_ImmediatePriority,
      fM = We.unstable_UserBlockingPriority,
      ua = We.unstable_NormalPriority,
      iN = We.unstable_LowPriority,
      mM = We.unstable_IdlePriority,
      za = null,
      Et = null;
    function oN(e) {
      if (Et && typeof Et.onCommitFiberRoot == "function")
        try {
          Et.onCommitFiberRoot(za, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
    }
    var yt = Math.clz32 ? Math.clz32 : uN,
      sN = Math.log,
      aN = Math.LN2;
    function uN(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((sN(e) / aN) | 0)) | 0);
    }
    var Os = 64,
      ks = 4194304;
    function Gi(e) {
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 4194240;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          return e & 130023424;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 1073741824;
        default:
          return e;
      }
    }
    function la(e, t) {
      var n = e.pendingLanes;
      if (n === 0) return 0;
      var r = 0,
        i = e.suspendedLanes,
        o = e.pingedLanes,
        s = n & 268435455;
      if (s !== 0) {
        var a = s & ~i;
        a !== 0 ? (r = Gi(a)) : ((o &= s), o !== 0 && (r = Gi(o)));
      } else ((s = n & ~i), s !== 0 ? (r = Gi(s)) : o !== 0 && (r = Gi(o)));
      if (r === 0) return 0;
      if (
        t !== 0 &&
        t !== r &&
        (t & i) === 0 &&
        ((i = r & -r),
        (o = t & -t),
        i >= o || (i === 16 && (o & 4194240) !== 0))
      )
        return t;
      if (((r & 4) !== 0 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
        for (e = e.entanglements, t &= r; 0 < t;)
          ((n = 31 - yt(t)), (i = 1 << n), (r |= e[n]), (t &= ~i));
      return r;
    }
    function lN(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
          return t + 250;
        case 8:
        case 16:
        case 32:
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          return -1;
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function cN(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          o = e.pendingLanes;
        0 < o;
      ) {
        var s = 31 - yt(o),
          a = 1 << s,
          u = i[s];
        (u === -1
          ? ((a & n) === 0 || (a & r) !== 0) && (i[s] = lN(a, t))
          : u <= t && (e.expiredLanes |= a),
          (o &= ~a));
      }
    }
    function mc(e) {
      return (
        (e = e.pendingLanes & -1073741825),
        e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
      );
    }
    function pM() {
      var e = Os;
      return ((Os <<= 1), (Os & 4194240) === 0 && (Os = 64), e);
    }
    function Cl(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function No(e, t, n) {
      ((e.pendingLanes |= t),
        t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
        (e = e.eventTimes),
        (t = 31 - yt(t)),
        (e[t] = n));
    }
    function fN(e, t) {
      var n = e.pendingLanes & ~t;
      ((e.pendingLanes = t),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.expiredLanes &= t),
        (e.mutableReadLanes &= t),
        (e.entangledLanes &= t),
        (t = e.entanglements));
      var r = e.eventTimes;
      for (e = e.expirationTimes; 0 < n;) {
        var i = 31 - yt(n),
          o = 1 << i;
        ((t[i] = 0), (r[i] = -1), (e[i] = -1), (n &= ~o));
      }
    }
    function $c(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n;) {
        var r = 31 - yt(n),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
      }
    }
    var V = 0;
    function dM(e) {
      return (
        (e &= -e),
        1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
      );
    }
    var MM,
      Xc,
      hM,
      yM,
      gM,
      pc = !1,
      Ps = [],
      pn = null,
      dn = null,
      Mn = null,
      oo = new Map(),
      so = new Map(),
      ln = [],
      mN =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
          " ",
        );
    function bp(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          pn = null;
          break;
        case "dragenter":
        case "dragleave":
          dn = null;
          break;
        case "mouseover":
        case "mouseout":
          Mn = null;
          break;
        case "pointerover":
        case "pointerout":
          oo.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          so.delete(t.pointerId);
      }
    }
    function Yi(e, t, n, r, i, o) {
      return e === null || e.nativeEvent !== o
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: o,
            targetContainers: [i],
          }),
          t !== null && ((t = xo(t)), t !== null && Xc(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function pN(e, t, n, r, i) {
      switch (t) {
        case "focusin":
          return ((pn = Yi(pn, e, t, n, r, i)), !0);
        case "dragenter":
          return ((dn = Yi(dn, e, t, n, r, i)), !0);
        case "mouseover":
          return ((Mn = Yi(Mn, e, t, n, r, i)), !0);
        case "pointerover":
          var o = i.pointerId;
          return (oo.set(o, Yi(oo.get(o) || null, e, t, n, r, i)), !0);
        case "gotpointercapture":
          return (
            (o = i.pointerId),
            so.set(o, Yi(so.get(o) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function jM(e) {
      var t = Wn(e.target);
      if (t !== null) {
        var n = er(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = aM(n)), t !== null)) {
              ((e.blockedOn = t),
                gM(e.priority, function () {
                  hM(n);
                }));
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Ks(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = dc(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((uc = r), n.target.dispatchEvent(r), (uc = null));
        } else return ((t = xo(n)), t !== null && Xc(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function Kp(e, t, n) {
      Ks(e) && n.delete(t);
    }
    function dN() {
      ((pc = !1),
        pn !== null && Ks(pn) && (pn = null),
        dn !== null && Ks(dn) && (dn = null),
        Mn !== null && Ks(Mn) && (Mn = null),
        oo.forEach(Kp),
        so.forEach(Kp));
    }
    function Vi(e, t) {
      e.blockedOn === t &&
        ((e.blockedOn = null),
        pc ||
          ((pc = !0),
          We.unstable_scheduleCallback(We.unstable_NormalPriority, dN)));
    }
    function ao(e) {
      function t(i) {
        return Vi(i, e);
      }
      if (0 < Ps.length) {
        Vi(Ps[0], e);
        for (var n = 1; n < Ps.length; n++) {
          var r = Ps[n];
          r.blockedOn === e && (r.blockedOn = null);
        }
      }
      for (
        pn !== null && Vi(pn, e),
          dn !== null && Vi(dn, e),
          Mn !== null && Vi(Mn, e),
          oo.forEach(t),
          so.forEach(t),
          n = 0;
        n < ln.length;
        n++
      )
        ((r = ln[n]), r.blockedOn === e && (r.blockedOn = null));
      for (; 0 < ln.length && ((n = ln[0]), n.blockedOn === null);)
        (jM(n), n.blockedOn === null && ln.shift());
    }
    var br = Zt.ReactCurrentBatchConfig,
      ca = !0;
    function MN(e, t, n, r) {
      var i = V,
        o = br.transition;
      br.transition = null;
      try {
        ((V = 1), Jc(e, t, n, r));
      } finally {
        ((V = i), (br.transition = o));
      }
    }
    function hN(e, t, n, r) {
      var i = V,
        o = br.transition;
      br.transition = null;
      try {
        ((V = 4), Jc(e, t, n, r));
      } finally {
        ((V = i), (br.transition = o));
      }
    }
    function Jc(e, t, n, r) {
      if (ca) {
        var i = dc(e, t, n, r);
        if (i === null) (Rl(e, t, r, fa, n), bp(e, r));
        else if (pN(i, e, t, n, r)) r.stopPropagation();
        else if ((bp(e, r), t & 4 && -1 < mN.indexOf(e))) {
          for (; i !== null;) {
            var o = xo(i);
            if (
              (o !== null && MM(o),
              (o = dc(e, t, n, r)),
              o === null && Rl(e, t, r, fa, n),
              o === i)
            )
              break;
            i = o;
          }
          i !== null && r.stopPropagation();
        } else Rl(e, t, r, null, n);
      }
    }
    var fa = null;
    function dc(e, t, n, r) {
      if (((fa = null), (e = bc(r)), (e = Wn(e)), e !== null))
        if (((t = er(e)), t === null)) e = null;
        else if (((n = t.tag), n === 13)) {
          if (((e = aM(t)), e !== null)) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      return ((fa = e), null);
    }
    function NM(e) {
      switch (e) {
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 1;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "toggle":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 4;
        case "message":
          switch (rN()) {
            case Kc:
              return 1;
            case fM:
              return 4;
            case ua:
            case iN:
              return 16;
            case mM:
              return 536870912;
            default:
              return 16;
          }
        default:
          return 16;
      }
    }
    var fn = null,
      qc = null,
      $s = null;
    function LM() {
      if ($s) return $s;
      var e,
        t = qc,
        n = t.length,
        r,
        i = "value" in fn ? fn.value : fn.textContent,
        o = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var s = n - e;
      for (r = 1; r <= s && t[n - r] === i[o - r]; r++);
      return ($s = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Xs(e) {
      var t = e.keyCode;
      return (
        "charCode" in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Ys() {
      return !0;
    }
    function $p() {
      return !1;
    }
    function _e(e) {
      function t(n, r, i, o, s) {
        ((this._reactName = n),
          (this._targetInst = i),
          (this.type = r),
          (this.nativeEvent = o),
          (this.target = s),
          (this.currentTarget = null));
        for (var a in e)
          e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(o) : o[a]));
        return (
          (this.isDefaultPrevented = (
            o.defaultPrevented != null
              ? o.defaultPrevented
              : o.returnValue === !1
          )
            ? Ys
            : $p),
          (this.isPropagationStopped = $p),
          this
        );
      }
      return (
        K(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n &&
              (n.preventDefault
                ? n.preventDefault()
                : typeof n.returnValue != "unknown" && (n.returnValue = !1),
              (this.isDefaultPrevented = Ys));
          },
          stopPropagation: function () {
            var n = this.nativeEvent;
            n &&
              (n.stopPropagation
                ? n.stopPropagation()
                : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
              (this.isPropagationStopped = Ys));
          },
          persist: function () {},
          isPersistent: Ys,
        }),
        t
      );
    }
    var ii = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      ef = _e(ii),
      Lo = K({}, ii, { view: 0, detail: 0 }),
      yN = _e(Lo),
      Ol,
      kl,
      Ui,
      Aa = K({}, Lo, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: tf,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return "movementX" in e
            ? e.movementX
            : (e !== Ui &&
                (Ui && e.type === "mousemove"
                  ? ((Ol = e.screenX - Ui.screenX),
                    (kl = e.screenY - Ui.screenY))
                  : (kl = Ol = 0),
                (Ui = e)),
              Ol);
        },
        movementY: function (e) {
          return "movementY" in e ? e.movementY : kl;
        },
      }),
      Xp = _e(Aa),
      gN = K({}, Aa, { dataTransfer: 0 }),
      jN = _e(gN),
      NN = K({}, Lo, { relatedTarget: 0 }),
      Pl = _e(NN),
      LN = K({}, ii, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      xN = _e(LN),
      TN = K({}, ii, {
        clipboardData: function (e) {
          return "clipboardData" in e ? e.clipboardData : window.clipboardData;
        },
      }),
      DN = _e(TN),
      SN = K({}, ii, { data: 0 }),
      Jp = _e(SN),
      vN = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      IN = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      EN = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function zN(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = EN[e])
          ? !!t[e]
          : !1;
    }
    function tf() {
      return zN;
    }
    var AN = K({}, Lo, {
        key: function (e) {
          if (e.key) {
            var t = vN[e.key] || e.key;
            if (t !== "Unidentified") return t;
          }
          return e.type === "keypress"
            ? ((e = Xs(e)), e === 13 ? "Enter" : String.fromCharCode(e))
            : e.type === "keydown" || e.type === "keyup"
              ? IN[e.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: tf,
        charCode: function (e) {
          return e.type === "keypress" ? Xs(e) : 0;
        },
        keyCode: function (e) {
          return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
        },
        which: function (e) {
          return e.type === "keypress"
            ? Xs(e)
            : e.type === "keydown" || e.type === "keyup"
              ? e.keyCode
              : 0;
        },
      }),
      wN = _e(AN),
      CN = K({}, Aa, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      qp = _e(CN),
      ON = K({}, Lo, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: tf,
      }),
      kN = _e(ON),
      PN = K({}, ii, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      YN = _e(PN),
      VN = K({}, Aa, {
        deltaX: function (e) {
          return "deltaX" in e
            ? e.deltaX
            : "wheelDeltaX" in e
              ? -e.wheelDeltaX
              : 0;
        },
        deltaY: function (e) {
          return "deltaY" in e
            ? e.deltaY
            : "wheelDeltaY" in e
              ? -e.wheelDeltaY
              : "wheelDelta" in e
                ? -e.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      UN = _e(VN),
      RN = [9, 13, 27, 32],
      nf = Bt && "CompositionEvent" in window,
      Ki = null;
    Bt && "documentMode" in document && (Ki = document.documentMode);
    var QN = Bt && "TextEvent" in window && !Ki,
      xM = Bt && (!nf || (Ki && 8 < Ki && 11 >= Ki)),
      ed = " ",
      td = !1;
    function TM(e, t) {
      switch (e) {
        case "keyup":
          return RN.indexOf(t.keyCode) !== -1;
        case "keydown":
          return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function DM(e) {
      return (
        (e = e.detail),
        typeof e == "object" && "data" in e ? e.data : null
      );
    }
    var Pr = !1;
    function FN(e, t) {
      switch (e) {
        case "compositionend":
          return DM(t);
        case "keypress":
          return t.which !== 32 ? null : ((td = !0), ed);
        case "textInput":
          return ((e = t.data), e === ed && td ? null : e);
        default:
          return null;
      }
    }
    function BN(e, t) {
      if (Pr)
        return e === "compositionend" || (!nf && TM(e, t))
          ? ((e = LM()), ($s = qc = fn = null), (Pr = !1), e)
          : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return xM && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var WN = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function nd(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!WN[e.type] : t === "textarea";
    }
    function SM(e, t, n, r) {
      (nM(r),
        (t = ma(t, "onChange")),
        0 < t.length &&
          ((n = new ef("onChange", "change", null, n, r)),
          e.push({ event: n, listeners: t })));
    }
    var $i = null,
      uo = null;
    function _N(e) {
      YM(e, 0);
    }
    function wa(e) {
      var t = Ur(e);
      if (Kd(t)) return e;
    }
    function GN(e, t) {
      if (e === "change") return t;
    }
    var vM = !1;
    Bt &&
      (Bt
        ? ((Us = "oninput" in document),
          Us ||
            ((Yl = document.createElement("div")),
            Yl.setAttribute("oninput", "return;"),
            (Us = typeof Yl.oninput == "function")),
          (Vs = Us))
        : (Vs = !1),
      (vM = Vs && (!document.documentMode || 9 < document.documentMode)));
    var Vs, Us, Yl;
    function rd() {
      $i && ($i.detachEvent("onpropertychange", IM), (uo = $i = null));
    }
    function IM(e) {
      if (e.propertyName === "value" && wa(uo)) {
        var t = [];
        (SM(t, uo, e, bc(e)), sM(_N, t));
      }
    }
    function ZN(e, t, n) {
      e === "focusin"
        ? (rd(), ($i = t), (uo = n), $i.attachEvent("onpropertychange", IM))
        : e === "focusout" && rd();
    }
    function HN(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return wa(uo);
    }
    function bN(e, t) {
      if (e === "click") return wa(t);
    }
    function KN(e, t) {
      if (e === "input" || e === "change") return wa(t);
    }
    function $N(e, t) {
      return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
    }
    var jt = typeof Object.is == "function" ? Object.is : $N;
    function lo(e, t) {
      if (jt(e, t)) return !0;
      if (
        typeof e != "object" ||
        e === null ||
        typeof t != "object" ||
        t === null
      )
        return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!$l.call(t, i) || !jt(e[i], t[i])) return !1;
      }
      return !0;
    }
    function id(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e;
    }
    function od(e, t) {
      var n = id(e);
      e = 0;
      for (var r; n;) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        e: {
          for (; n;) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break e;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = id(n);
      }
    }
    function EM(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? EM(e, t.parentNode)
              : "contains" in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function zM() {
      for (var e = window, t = oa(); t instanceof e.HTMLIFrameElement;) {
        try {
          var n = typeof t.contentWindow.location.href == "string";
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = oa(e.document);
      }
      return t;
    }
    function rf(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === "input" &&
          (e.type === "text" ||
            e.type === "search" ||
            e.type === "tel" ||
            e.type === "url" ||
            e.type === "password")) ||
          t === "textarea" ||
          e.contentEditable === "true")
      );
    }
    function XN(e) {
      var t = zM(),
        n = e.focusedElem,
        r = e.selectionRange;
      if (
        t !== n &&
        n &&
        n.ownerDocument &&
        EM(n.ownerDocument.documentElement, n)
      ) {
        if (r !== null && rf(n)) {
          if (
            ((t = r.start),
            (e = r.end),
            e === void 0 && (e = t),
            "selectionStart" in n)
          )
            ((n.selectionStart = t),
              (n.selectionEnd = Math.min(e, n.value.length)));
          else if (
            ((e =
              ((t = n.ownerDocument || document) && t.defaultView) || window),
            e.getSelection)
          ) {
            e = e.getSelection();
            var i = n.textContent.length,
              o = Math.min(r.start, i);
            ((r = r.end === void 0 ? o : Math.min(r.end, i)),
              !e.extend && o > r && ((i = r), (r = o), (o = i)),
              (i = od(n, o)));
            var s = od(n, r);
            i &&
              s &&
              (e.rangeCount !== 1 ||
                e.anchorNode !== i.node ||
                e.anchorOffset !== i.offset ||
                e.focusNode !== s.node ||
                e.focusOffset !== s.offset) &&
              ((t = t.createRange()),
              t.setStart(i.node, i.offset),
              e.removeAllRanges(),
              o > r
                ? (e.addRange(t), e.extend(s.node, s.offset))
                : (t.setEnd(s.node, s.offset), e.addRange(t)));
          }
        }
        for (t = [], e = n; (e = e.parentNode);)
          e.nodeType === 1 &&
            t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
        for (
          typeof n.focus == "function" && n.focus(), n = 0;
          n < t.length;
          n++
        )
          ((e = t[n]),
            (e.element.scrollLeft = e.left),
            (e.element.scrollTop = e.top));
      }
    }
    var JN = Bt && "documentMode" in document && 11 >= document.documentMode,
      Yr = null,
      Mc = null,
      Xi = null,
      hc = !1;
    function sd(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      hc ||
        Yr == null ||
        Yr !== oa(r) ||
        ((r = Yr),
        "selectionStart" in r && rf(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Xi && lo(Xi, r)) ||
          ((Xi = r),
          (r = ma(Mc, "onSelect")),
          0 < r.length &&
            ((t = new ef("onSelect", "select", null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = Yr))));
    }
    function Rs(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n["Webkit" + e] = "webkit" + t),
        (n["Moz" + e] = "moz" + t),
        n
      );
    }
    var Vr = {
        animationend: Rs("Animation", "AnimationEnd"),
        animationiteration: Rs("Animation", "AnimationIteration"),
        animationstart: Rs("Animation", "AnimationStart"),
        transitionend: Rs("Transition", "TransitionEnd"),
      },
      Vl = {},
      AM = {};
    Bt &&
      ((AM = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Vr.animationend.animation,
        delete Vr.animationiteration.animation,
        delete Vr.animationstart.animation),
      "TransitionEvent" in window || delete Vr.transitionend.transition);
    function Ca(e) {
      if (Vl[e]) return Vl[e];
      if (!Vr[e]) return e;
      var t = Vr[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in AM) return (Vl[e] = t[n]);
      return e;
    }
    var wM = Ca("animationend"),
      CM = Ca("animationiteration"),
      OM = Ca("animationstart"),
      kM = Ca("transitionend"),
      PM = new Map(),
      ad =
        "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    function Tn(e, t) {
      (PM.set(e, t), qn(t, [e]));
    }
    for (Qs = 0; Qs < ad.length; Qs++)
      ((Fs = ad[Qs]),
        (ud = Fs.toLowerCase()),
        (ld = Fs[0].toUpperCase() + Fs.slice(1)),
        Tn(ud, "on" + ld));
    var Fs, ud, ld, Qs;
    Tn(wM, "onAnimationEnd");
    Tn(CM, "onAnimationIteration");
    Tn(OM, "onAnimationStart");
    Tn("dblclick", "onDoubleClick");
    Tn("focusin", "onFocus");
    Tn("focusout", "onBlur");
    Tn(kM, "onTransitionEnd");
    Xr("onMouseEnter", ["mouseout", "mouseover"]);
    Xr("onMouseLeave", ["mouseout", "mouseover"]);
    Xr("onPointerEnter", ["pointerout", "pointerover"]);
    Xr("onPointerLeave", ["pointerout", "pointerover"]);
    qn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    qn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    qn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    qn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    qn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    qn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var Zi =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      qN = new Set(
        "cancel close invalid load scroll toggle".split(" ").concat(Zi),
      );
    function cd(e, t, n) {
      var r = e.type || "unknown-event";
      ((e.currentTarget = n), qj(r, t, void 0, e), (e.currentTarget = null));
    }
    function YM(e, t) {
      t = (t & 4) !== 0;
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        e: {
          var o = void 0;
          if (t)
            for (var s = r.length - 1; 0 <= s; s--) {
              var a = r[s],
                u = a.instance,
                l = a.currentTarget;
              if (((a = a.listener), u !== o && i.isPropagationStopped()))
                break e;
              (cd(i, a, l), (o = u));
            }
          else
            for (s = 0; s < r.length; s++) {
              if (
                ((a = r[s]),
                (u = a.instance),
                (l = a.currentTarget),
                (a = a.listener),
                u !== o && i.isPropagationStopped())
              )
                break e;
              (cd(i, a, l), (o = u));
            }
        }
      }
      if (aa) throw ((e = fc), (aa = !1), (fc = null), e);
    }
    function W(e, t) {
      var n = t[Lc];
      n === void 0 && (n = t[Lc] = new Set());
      var r = e + "__bubble";
      n.has(r) || (VM(t, e, 2, !1), n.add(r));
    }
    function Ul(e, t, n) {
      var r = 0;
      (t && (r |= 4), VM(n, e, r, t));
    }
    var Bs = "_reactListening" + Math.random().toString(36).slice(2);
    function co(e) {
      if (!e[Bs]) {
        ((e[Bs] = !0),
          _d.forEach(function (n) {
            n !== "selectionchange" &&
              (qN.has(n) || Ul(n, !1, e), Ul(n, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Bs] || ((t[Bs] = !0), Ul("selectionchange", !1, t));
      }
    }
    function VM(e, t, n, r) {
      switch (NM(t)) {
        case 1:
          var i = MN;
          break;
        case 4:
          i = hN;
          break;
        default:
          i = Jc;
      }
      ((n = i.bind(null, t, n, e)),
        (i = void 0),
        !cc ||
          (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
          (i = !0),
        r
          ? i !== void 0
            ? e.addEventListener(t, n, { capture: !0, passive: i })
            : e.addEventListener(t, n, !0)
          : i !== void 0
            ? e.addEventListener(t, n, { passive: i })
            : e.addEventListener(t, n, !1));
    }
    function Rl(e, t, n, r, i) {
      var o = r;
      if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
        e: for (;;) {
          if (r === null) return;
          var s = r.tag;
          if (s === 3 || s === 4) {
            var a = r.stateNode.containerInfo;
            if (a === i || (a.nodeType === 8 && a.parentNode === i)) break;
            if (s === 4)
              for (s = r.return; s !== null;) {
                var u = s.tag;
                if (
                  (u === 3 || u === 4) &&
                  ((u = s.stateNode.containerInfo),
                  u === i || (u.nodeType === 8 && u.parentNode === i))
                )
                  return;
                s = s.return;
              }
            for (; a !== null;) {
              if (((s = Wn(a)), s === null)) return;
              if (((u = s.tag), u === 5 || u === 6)) {
                r = o = s;
                continue e;
              }
              a = a.parentNode;
            }
          }
          r = r.return;
        }
      sM(function () {
        var l = o,
          c = bc(n),
          f = [];
        e: {
          var m = PM.get(e);
          if (m !== void 0) {
            var y = ef,
              h = e;
            switch (e) {
              case "keypress":
                if (Xs(n) === 0) break e;
              case "keydown":
              case "keyup":
                y = wN;
                break;
              case "focusin":
                ((h = "focus"), (y = Pl));
                break;
              case "focusout":
                ((h = "blur"), (y = Pl));
                break;
              case "beforeblur":
              case "afterblur":
                y = Pl;
                break;
              case "click":
                if (n.button === 2) break e;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                y = Xp;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                y = jN;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                y = kN;
                break;
              case wM:
              case CM:
              case OM:
                y = xN;
                break;
              case kM:
                y = YN;
                break;
              case "scroll":
                y = yN;
                break;
              case "wheel":
                y = UN;
                break;
              case "copy":
              case "cut":
              case "paste":
                y = DN;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                y = qp;
            }
            var g = (t & 4) !== 0,
              N = !g && e === "scroll",
              d = g ? (m !== null ? m + "Capture" : null) : m;
            g = [];
            for (var p = l, M; p !== null;) {
              M = p;
              var j = M.stateNode;
              if (
                (M.tag === 5 &&
                  j !== null &&
                  ((M = j),
                  d !== null &&
                    ((j = io(p, d)), j != null && g.push(fo(p, j, M)))),
                N)
              )
                break;
              p = p.return;
            }
            0 < g.length &&
              ((m = new y(m, h, null, n, c)),
              f.push({ event: m, listeners: g }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (
              ((m = e === "mouseover" || e === "pointerover"),
              (y = e === "mouseout" || e === "pointerout"),
              m &&
                n !== uc &&
                (h = n.relatedTarget || n.fromElement) &&
                (Wn(h) || h[Wt]))
            )
              break e;
            if (
              (y || m) &&
              ((m =
                c.window === c
                  ? c
                  : (m = c.ownerDocument)
                    ? m.defaultView || m.parentWindow
                    : window),
              y
                ? ((h = n.relatedTarget || n.toElement),
                  (y = l),
                  (h = h ? Wn(h) : null),
                  h !== null &&
                    ((N = er(h)), h !== N || (h.tag !== 5 && h.tag !== 6)) &&
                    (h = null))
                : ((y = null), (h = l)),
              y !== h)
            ) {
              if (
                ((g = Xp),
                (j = "onMouseLeave"),
                (d = "onMouseEnter"),
                (p = "mouse"),
                (e === "pointerout" || e === "pointerover") &&
                  ((g = qp),
                  (j = "onPointerLeave"),
                  (d = "onPointerEnter"),
                  (p = "pointer")),
                (N = y == null ? m : Ur(y)),
                (M = h == null ? m : Ur(h)),
                (m = new g(j, p + "leave", y, n, c)),
                (m.target = N),
                (m.relatedTarget = M),
                (j = null),
                Wn(c) === l &&
                  ((g = new g(d, p + "enter", h, n, c)),
                  (g.target = M),
                  (g.relatedTarget = N),
                  (j = g)),
                (N = j),
                y && h)
              )
                t: {
                  for (g = y, d = h, p = 0, M = g; M; M = Cr(M)) p++;
                  for (M = 0, j = d; j; j = Cr(j)) M++;
                  for (; 0 < p - M;) ((g = Cr(g)), p--);
                  for (; 0 < M - p;) ((d = Cr(d)), M--);
                  for (; p--;) {
                    if (g === d || (d !== null && g === d.alternate)) break t;
                    ((g = Cr(g)), (d = Cr(d)));
                  }
                  g = null;
                }
              else g = null;
              (y !== null && fd(f, m, y, g, !1),
                h !== null && N !== null && fd(f, N, h, g, !0));
            }
          }
          e: {
            if (
              ((m = l ? Ur(l) : window),
              (y = m.nodeName && m.nodeName.toLowerCase()),
              y === "select" || (y === "input" && m.type === "file"))
            )
              var L = GN;
            else if (nd(m))
              if (vM) L = KN;
              else {
                L = HN;
                var S = ZN;
              }
            else
              (y = m.nodeName) &&
                y.toLowerCase() === "input" &&
                (m.type === "checkbox" || m.type === "radio") &&
                (L = bN);
            if (L && (L = L(e, l))) {
              SM(f, L, n, c);
              break e;
            }
            (S && S(e, m, l),
              e === "focusout" &&
                (S = m._wrapperState) &&
                S.controlled &&
                m.type === "number" &&
                rc(m, "number", m.value));
          }
          switch (((S = l ? Ur(l) : window), e)) {
            case "focusin":
              (nd(S) || S.contentEditable === "true") &&
                ((Yr = S), (Mc = l), (Xi = null));
              break;
            case "focusout":
              Xi = Mc = Yr = null;
              break;
            case "mousedown":
              hc = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((hc = !1), sd(f, n, c));
              break;
            case "selectionchange":
              if (JN) break;
            case "keydown":
            case "keyup":
              sd(f, n, c);
          }
          var D;
          if (nf)
            e: {
              switch (e) {
                case "compositionstart":
                  var x = "onCompositionStart";
                  break e;
                case "compositionend":
                  x = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  x = "onCompositionUpdate";
                  break e;
              }
              x = void 0;
            }
          else
            Pr
              ? TM(e, n) && (x = "onCompositionEnd")
              : e === "keydown" &&
                n.keyCode === 229 &&
                (x = "onCompositionStart");
          (x &&
            (xM &&
              n.locale !== "ko" &&
              (Pr || x !== "onCompositionStart"
                ? x === "onCompositionEnd" && Pr && (D = LM())
                : ((fn = c),
                  (qc = "value" in fn ? fn.value : fn.textContent),
                  (Pr = !0))),
            (S = ma(l, x)),
            0 < S.length &&
              ((x = new Jp(x, e, null, n, c)),
              f.push({ event: x, listeners: S }),
              D ? (x.data = D) : ((D = DM(n)), D !== null && (x.data = D)))),
            (D = QN ? FN(e, n) : BN(e, n)) &&
              ((l = ma(l, "onBeforeInput")),
              0 < l.length &&
                ((c = new Jp("onBeforeInput", "beforeinput", null, n, c)),
                f.push({ event: c, listeners: l }),
                (c.data = D))));
        }
        YM(f, t);
      });
    }
    function fo(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function ma(e, t) {
      for (var n = t + "Capture", r = []; e !== null;) {
        var i = e,
          o = i.stateNode;
        (i.tag === 5 &&
          o !== null &&
          ((i = o),
          (o = io(e, n)),
          o != null && r.unshift(fo(e, o, i)),
          (o = io(e, t)),
          o != null && r.push(fo(e, o, i))),
          (e = e.return));
      }
      return r;
    }
    function Cr(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5);
      return e || null;
    }
    function fd(e, t, n, r, i) {
      for (var o = t._reactName, s = []; n !== null && n !== r;) {
        var a = n,
          u = a.alternate,
          l = a.stateNode;
        if (u !== null && u === r) break;
        (a.tag === 5 &&
          l !== null &&
          ((a = l),
          i
            ? ((u = io(n, o)), u != null && s.unshift(fo(n, u, a)))
            : i || ((u = io(n, o)), u != null && s.push(fo(n, u, a)))),
          (n = n.return));
      }
      s.length !== 0 && e.push({ event: t, listeners: s });
    }
    var eL = /\r\n?/g,
      tL = /\u0000|\uFFFD/g;
    function md(e) {
      return (typeof e == "string" ? e : "" + e)
        .replace(
          eL,
          `
`,
        )
        .replace(tL, "");
    }
    function Ws(e, t, n) {
      if (((t = md(t)), md(e) !== t && n)) throw Error(T(425));
    }
    function pa() {}
    var yc = null,
      gc = null;
    function jc(e, t) {
      return (
        e === "textarea" ||
        e === "noscript" ||
        typeof t.children == "string" ||
        typeof t.children == "number" ||
        (typeof t.dangerouslySetInnerHTML == "object" &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Nc = typeof setTimeout == "function" ? setTimeout : void 0,
      nL = typeof clearTimeout == "function" ? clearTimeout : void 0,
      pd = typeof Promise == "function" ? Promise : void 0,
      rL =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof pd < "u"
            ? function (e) {
                return pd.resolve(null).then(e).catch(iL);
              }
            : Nc;
    function iL(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Ql(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8))
          if (((n = i.data), n === "/$")) {
            if (r === 0) {
              (e.removeChild(i), ao(t));
              return;
            }
            r--;
          } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
        n = i;
      } while (n);
      ao(t);
    }
    function hn(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
          if (t === "/$") return null;
        }
      }
      return e;
    }
    function dd(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "$" || n === "$!" || n === "$?") {
            if (t === 0) return e;
            t--;
          } else n === "/$" && t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    var oi = Math.random().toString(36).slice(2),
      It = "__reactFiber$" + oi,
      mo = "__reactProps$" + oi,
      Wt = "__reactContainer$" + oi,
      Lc = "__reactEvents$" + oi,
      oL = "__reactListeners$" + oi,
      sL = "__reactHandles$" + oi;
    function Wn(e) {
      var t = e[It];
      if (t) return t;
      for (var n = e.parentNode; n;) {
        if ((t = n[Wt] || n[It])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = dd(e); e !== null;) {
              if ((n = e[It])) return n;
              e = dd(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function xo(e) {
      return (
        (e = e[It] || e[Wt]),
        !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
          ? null
          : e
      );
    }
    function Ur(e) {
      if (e.tag === 5 || e.tag === 6) return e.stateNode;
      throw Error(T(33));
    }
    function Oa(e) {
      return e[mo] || null;
    }
    var xc = [],
      Rr = -1;
    function Dn(e) {
      return { current: e };
    }
    function _(e) {
      0 > Rr || ((e.current = xc[Rr]), (xc[Rr] = null), Rr--);
    }
    function F(e, t) {
      (Rr++, (xc[Rr] = e.current), (e.current = t));
    }
    var xn = {},
      xe = Dn(xn),
      Ye = Dn(!1),
      bn = xn;
    function Jr(e, t) {
      var n = e.type.contextTypes;
      if (!n) return xn;
      var r = e.stateNode;
      if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
      var i = {},
        o;
      for (o in n) i[o] = t[o];
      return (
        r &&
          ((e = e.stateNode),
          (e.__reactInternalMemoizedUnmaskedChildContext = t),
          (e.__reactInternalMemoizedMaskedChildContext = i)),
        i
      );
    }
    function Ve(e) {
      return ((e = e.childContextTypes), e != null);
    }
    function da() {
      (_(Ye), _(xe));
    }
    function Md(e, t, n) {
      if (xe.current !== xn) throw Error(T(168));
      (F(xe, t), F(Ye, n));
    }
    function UM(e, t, n) {
      var r = e.stateNode;
      if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
        return n;
      r = r.getChildContext();
      for (var i in r)
        if (!(i in t)) throw Error(T(108, Zj(e) || "Unknown", i));
      return K({}, n, r);
    }
    function Ma(e) {
      return (
        (e =
          ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
          xn),
        (bn = xe.current),
        F(xe, e),
        F(Ye, Ye.current),
        !0
      );
    }
    function hd(e, t, n) {
      var r = e.stateNode;
      if (!r) throw Error(T(169));
      (n
        ? ((e = UM(e, t, bn)),
          (r.__reactInternalMemoizedMergedChildContext = e),
          _(Ye),
          _(xe),
          F(xe, e))
        : _(Ye),
        F(Ye, n));
    }
    var Ut = null,
      ka = !1,
      Fl = !1;
    function RM(e) {
      Ut === null ? (Ut = [e]) : Ut.push(e);
    }
    function aL(e) {
      ((ka = !0), RM(e));
    }
    function Sn() {
      if (!Fl && Ut !== null) {
        Fl = !0;
        var e = 0,
          t = V;
        try {
          var n = Ut;
          for (V = 1; e < n.length; e++) {
            var r = n[e];
            do r = r(!0);
            while (r !== null);
          }
          ((Ut = null), (ka = !1));
        } catch (i) {
          throw (Ut !== null && (Ut = Ut.slice(e + 1)), cM(Kc, Sn), i);
        } finally {
          ((V = t), (Fl = !1));
        }
      }
      return null;
    }
    var Qr = [],
      Fr = 0,
      ha = null,
      ya = 0,
      Je = [],
      qe = 0,
      Kn = null,
      Rt = 1,
      Qt = "";
    function Fn(e, t) {
      ((Qr[Fr++] = ya), (Qr[Fr++] = ha), (ha = e), (ya = t));
    }
    function QM(e, t, n) {
      ((Je[qe++] = Rt), (Je[qe++] = Qt), (Je[qe++] = Kn), (Kn = e));
      var r = Rt;
      e = Qt;
      var i = 32 - yt(r) - 1;
      ((r &= ~(1 << i)), (n += 1));
      var o = 32 - yt(t) + i;
      if (30 < o) {
        var s = i - (i % 5);
        ((o = (r & ((1 << s) - 1)).toString(32)),
          (r >>= s),
          (i -= s),
          (Rt = (1 << (32 - yt(t) + i)) | (n << i) | r),
          (Qt = o + e));
      } else ((Rt = (1 << o) | (n << i) | r), (Qt = e));
    }
    function of(e) {
      e.return !== null && (Fn(e, 1), QM(e, 1, 0));
    }
    function sf(e) {
      for (; e === ha;)
        ((ha = Qr[--Fr]), (Qr[Fr] = null), (ya = Qr[--Fr]), (Qr[Fr] = null));
      for (; e === Kn;)
        ((Kn = Je[--qe]),
          (Je[qe] = null),
          (Qt = Je[--qe]),
          (Je[qe] = null),
          (Rt = Je[--qe]),
          (Je[qe] = null));
    }
    var Be = null,
      Fe = null,
      G = !1,
      ht = null;
    function FM(e, t) {
      var n = et(5, null, null, 0);
      ((n.elementType = "DELETED"),
        (n.stateNode = t),
        (n.return = e),
        (t = e.deletions),
        t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
    }
    function yd(e, t) {
      switch (e.tag) {
        case 5:
          var n = e.type;
          return (
            (t =
              t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
                ? null
                : t),
            t !== null
              ? ((e.stateNode = t), (Be = e), (Fe = hn(t.firstChild)), !0)
              : !1
          );
        case 6:
          return (
            (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
            t !== null ? ((e.stateNode = t), (Be = e), (Fe = null), !0) : !1
          );
        case 13:
          return (
            (t = t.nodeType !== 8 ? null : t),
            t !== null
              ? ((n = Kn !== null ? { id: Rt, overflow: Qt } : null),
                (e.memoizedState = {
                  dehydrated: t,
                  treeContext: n,
                  retryLane: 1073741824,
                }),
                (n = et(18, null, null, 0)),
                (n.stateNode = t),
                (n.return = e),
                (e.child = n),
                (Be = e),
                (Fe = null),
                !0)
              : !1
          );
        default:
          return !1;
      }
    }
    function Tc(e) {
      return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
    }
    function Dc(e) {
      if (G) {
        var t = Fe;
        if (t) {
          var n = t;
          if (!yd(e, t)) {
            if (Tc(e)) throw Error(T(418));
            t = hn(n.nextSibling);
            var r = Be;
            t && yd(e, t)
              ? FM(r, n)
              : ((e.flags = (e.flags & -4097) | 2), (G = !1), (Be = e));
          }
        } else {
          if (Tc(e)) throw Error(T(418));
          ((e.flags = (e.flags & -4097) | 2), (G = !1), (Be = e));
        }
      }
    }
    function gd(e) {
      for (
        e = e.return;
        e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
      )
        e = e.return;
      Be = e;
    }
    function _s(e) {
      if (e !== Be) return !1;
      if (!G) return (gd(e), (G = !0), !1);
      var t;
      if (
        ((t = e.tag !== 3) &&
          !(t = e.tag !== 5) &&
          ((t = e.type),
          (t = t !== "head" && t !== "body" && !jc(e.type, e.memoizedProps))),
        t && (t = Fe))
      ) {
        if (Tc(e)) throw (BM(), Error(T(418)));
        for (; t;) (FM(e, t), (t = hn(t.nextSibling)));
      }
      if ((gd(e), e.tag === 13)) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(T(317));
        e: {
          for (e = e.nextSibling, t = 0; e;) {
            if (e.nodeType === 8) {
              var n = e.data;
              if (n === "/$") {
                if (t === 0) {
                  Fe = hn(e.nextSibling);
                  break e;
                }
                t--;
              } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
            }
            e = e.nextSibling;
          }
          Fe = null;
        }
      } else Fe = Be ? hn(e.stateNode.nextSibling) : null;
      return !0;
    }
    function BM() {
      for (var e = Fe; e;) e = hn(e.nextSibling);
    }
    function qr() {
      ((Fe = Be = null), (G = !1));
    }
    function af(e) {
      ht === null ? (ht = [e]) : ht.push(e);
    }
    var uL = Zt.ReactCurrentBatchConfig;
    function Ri(e, t, n) {
      if (
        ((e = n.ref),
        e !== null && typeof e != "function" && typeof e != "object")
      ) {
        if (n._owner) {
          if (((n = n._owner), n)) {
            if (n.tag !== 1) throw Error(T(309));
            var r = n.stateNode;
          }
          if (!r) throw Error(T(147, e));
          var i = r,
            o = "" + e;
          return t !== null &&
            t.ref !== null &&
            typeof t.ref == "function" &&
            t.ref._stringRef === o
            ? t.ref
            : ((t = function (s) {
                var a = i.refs;
                s === null ? delete a[o] : (a[o] = s);
              }),
              (t._stringRef = o),
              t);
        }
        if (typeof e != "string") throw Error(T(284));
        if (!n._owner) throw Error(T(290, e));
      }
      return e;
    }
    function Gs(e, t) {
      throw (
        (e = Object.prototype.toString.call(t)),
        Error(
          T(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        )
      );
    }
    function jd(e) {
      var t = e._init;
      return t(e._payload);
    }
    function WM(e) {
      function t(d, p) {
        if (e) {
          var M = d.deletions;
          M === null ? ((d.deletions = [p]), (d.flags |= 16)) : M.push(p);
        }
      }
      function n(d, p) {
        if (!e) return null;
        for (; p !== null;) (t(d, p), (p = p.sibling));
        return null;
      }
      function r(d, p) {
        for (d = new Map(); p !== null;)
          (p.key !== null ? d.set(p.key, p) : d.set(p.index, p),
            (p = p.sibling));
        return d;
      }
      function i(d, p) {
        return ((d = Nn(d, p)), (d.index = 0), (d.sibling = null), d);
      }
      function o(d, p, M) {
        return (
          (d.index = M),
          e
            ? ((M = d.alternate),
              M !== null
                ? ((M = M.index), M < p ? ((d.flags |= 2), p) : M)
                : ((d.flags |= 2), p))
            : ((d.flags |= 1048576), p)
        );
      }
      function s(d) {
        return (e && d.alternate === null && (d.flags |= 2), d);
      }
      function a(d, p, M, j) {
        return p === null || p.tag !== 6
          ? ((p = bl(M, d.mode, j)), (p.return = d), p)
          : ((p = i(p, M)), (p.return = d), p);
      }
      function u(d, p, M, j) {
        var L = M.type;
        return L === kr
          ? c(d, p, M.props.children, j, M.key)
          : p !== null &&
              (p.elementType === L ||
                (typeof L == "object" &&
                  L !== null &&
                  L.$$typeof === an &&
                  jd(L) === p.type))
            ? ((j = i(p, M.props)), (j.ref = Ri(d, p, M)), (j.return = d), j)
            : ((j = ia(M.type, M.key, M.props, null, d.mode, j)),
              (j.ref = Ri(d, p, M)),
              (j.return = d),
              j);
      }
      function l(d, p, M, j) {
        return p === null ||
          p.tag !== 4 ||
          p.stateNode.containerInfo !== M.containerInfo ||
          p.stateNode.implementation !== M.implementation
          ? ((p = Kl(M, d.mode, j)), (p.return = d), p)
          : ((p = i(p, M.children || [])), (p.return = d), p);
      }
      function c(d, p, M, j, L) {
        return p === null || p.tag !== 7
          ? ((p = Hn(M, d.mode, j, L)), (p.return = d), p)
          : ((p = i(p, M)), (p.return = d), p);
      }
      function f(d, p, M) {
        if ((typeof p == "string" && p !== "") || typeof p == "number")
          return ((p = bl("" + p, d.mode, M)), (p.return = d), p);
        if (typeof p == "object" && p !== null) {
          switch (p.$$typeof) {
            case As:
              return (
                (M = ia(p.type, p.key, p.props, null, d.mode, M)),
                (M.ref = Ri(d, null, p)),
                (M.return = d),
                M
              );
            case Or:
              return ((p = Kl(p, d.mode, M)), (p.return = d), p);
            case an:
              var j = p._init;
              return f(d, j(p._payload), M);
          }
          if (_i(p) || Pi(p))
            return ((p = Hn(p, d.mode, M, null)), (p.return = d), p);
          Gs(d, p);
        }
        return null;
      }
      function m(d, p, M, j) {
        var L = p !== null ? p.key : null;
        if ((typeof M == "string" && M !== "") || typeof M == "number")
          return L !== null ? null : a(d, p, "" + M, j);
        if (typeof M == "object" && M !== null) {
          switch (M.$$typeof) {
            case As:
              return M.key === L ? u(d, p, M, j) : null;
            case Or:
              return M.key === L ? l(d, p, M, j) : null;
            case an:
              return ((L = M._init), m(d, p, L(M._payload), j));
          }
          if (_i(M) || Pi(M)) return L !== null ? null : c(d, p, M, j, null);
          Gs(d, M);
        }
        return null;
      }
      function y(d, p, M, j, L) {
        if ((typeof j == "string" && j !== "") || typeof j == "number")
          return ((d = d.get(M) || null), a(p, d, "" + j, L));
        if (typeof j == "object" && j !== null) {
          switch (j.$$typeof) {
            case As:
              return (
                (d = d.get(j.key === null ? M : j.key) || null),
                u(p, d, j, L)
              );
            case Or:
              return (
                (d = d.get(j.key === null ? M : j.key) || null),
                l(p, d, j, L)
              );
            case an:
              var S = j._init;
              return y(d, p, M, S(j._payload), L);
          }
          if (_i(j) || Pi(j))
            return ((d = d.get(M) || null), c(p, d, j, L, null));
          Gs(p, j);
        }
        return null;
      }
      function h(d, p, M, j) {
        for (
          var L = null, S = null, D = p, x = (p = 0), z = null;
          D !== null && x < M.length;
          x++
        ) {
          D.index > x ? ((z = D), (D = null)) : (z = D.sibling);
          var v = m(d, D, M[x], j);
          if (v === null) {
            D === null && (D = z);
            break;
          }
          (e && D && v.alternate === null && t(d, D),
            (p = o(v, p, x)),
            S === null ? (L = v) : (S.sibling = v),
            (S = v),
            (D = z));
        }
        if (x === M.length) return (n(d, D), G && Fn(d, x), L);
        if (D === null) {
          for (; x < M.length; x++)
            ((D = f(d, M[x], j)),
              D !== null &&
                ((p = o(D, p, x)),
                S === null ? (L = D) : (S.sibling = D),
                (S = D)));
          return (G && Fn(d, x), L);
        }
        for (D = r(d, D); x < M.length; x++)
          ((z = y(D, d, x, M[x], j)),
            z !== null &&
              (e &&
                z.alternate !== null &&
                D.delete(z.key === null ? x : z.key),
              (p = o(z, p, x)),
              S === null ? (L = z) : (S.sibling = z),
              (S = z)));
        return (
          e &&
            D.forEach(function (C) {
              return t(d, C);
            }),
          G && Fn(d, x),
          L
        );
      }
      function g(d, p, M, j) {
        var L = Pi(M);
        if (typeof L != "function") throw Error(T(150));
        if (((M = L.call(M)), M == null)) throw Error(T(151));
        for (
          var S = (L = null), D = p, x = (p = 0), z = null, v = M.next();
          D !== null && !v.done;
          x++, v = M.next()
        ) {
          D.index > x ? ((z = D), (D = null)) : (z = D.sibling);
          var C = m(d, D, v.value, j);
          if (C === null) {
            D === null && (D = z);
            break;
          }
          (e && D && C.alternate === null && t(d, D),
            (p = o(C, p, x)),
            S === null ? (L = C) : (S.sibling = C),
            (S = C),
            (D = z));
        }
        if (v.done) return (n(d, D), G && Fn(d, x), L);
        if (D === null) {
          for (; !v.done; x++, v = M.next())
            ((v = f(d, v.value, j)),
              v !== null &&
                ((p = o(v, p, x)),
                S === null ? (L = v) : (S.sibling = v),
                (S = v)));
          return (G && Fn(d, x), L);
        }
        for (D = r(d, D); !v.done; x++, v = M.next())
          ((v = y(D, d, x, v.value, j)),
            v !== null &&
              (e &&
                v.alternate !== null &&
                D.delete(v.key === null ? x : v.key),
              (p = o(v, p, x)),
              S === null ? (L = v) : (S.sibling = v),
              (S = v)));
        return (
          e &&
            D.forEach(function (re) {
              return t(d, re);
            }),
          G && Fn(d, x),
          L
        );
      }
      function N(d, p, M, j) {
        if (
          (typeof M == "object" &&
            M !== null &&
            M.type === kr &&
            M.key === null &&
            (M = M.props.children),
          typeof M == "object" && M !== null)
        ) {
          switch (M.$$typeof) {
            case As:
              e: {
                for (var L = M.key, S = p; S !== null;) {
                  if (S.key === L) {
                    if (((L = M.type), L === kr)) {
                      if (S.tag === 7) {
                        (n(d, S.sibling),
                          (p = i(S, M.props.children)),
                          (p.return = d),
                          (d = p));
                        break e;
                      }
                    } else if (
                      S.elementType === L ||
                      (typeof L == "object" &&
                        L !== null &&
                        L.$$typeof === an &&
                        jd(L) === S.type)
                    ) {
                      (n(d, S.sibling),
                        (p = i(S, M.props)),
                        (p.ref = Ri(d, S, M)),
                        (p.return = d),
                        (d = p));
                      break e;
                    }
                    n(d, S);
                    break;
                  } else t(d, S);
                  S = S.sibling;
                }
                M.type === kr
                  ? ((p = Hn(M.props.children, d.mode, j, M.key)),
                    (p.return = d),
                    (d = p))
                  : ((j = ia(M.type, M.key, M.props, null, d.mode, j)),
                    (j.ref = Ri(d, p, M)),
                    (j.return = d),
                    (d = j));
              }
              return s(d);
            case Or:
              e: {
                for (S = M.key; p !== null;) {
                  if (p.key === S)
                    if (
                      p.tag === 4 &&
                      p.stateNode.containerInfo === M.containerInfo &&
                      p.stateNode.implementation === M.implementation
                    ) {
                      (n(d, p.sibling),
                        (p = i(p, M.children || [])),
                        (p.return = d),
                        (d = p));
                      break e;
                    } else {
                      n(d, p);
                      break;
                    }
                  else t(d, p);
                  p = p.sibling;
                }
                ((p = Kl(M, d.mode, j)), (p.return = d), (d = p));
              }
              return s(d);
            case an:
              return ((S = M._init), N(d, p, S(M._payload), j));
          }
          if (_i(M)) return h(d, p, M, j);
          if (Pi(M)) return g(d, p, M, j);
          Gs(d, M);
        }
        return (typeof M == "string" && M !== "") || typeof M == "number"
          ? ((M = "" + M),
            p !== null && p.tag === 6
              ? (n(d, p.sibling), (p = i(p, M)), (p.return = d), (d = p))
              : (n(d, p), (p = bl(M, d.mode, j)), (p.return = d), (d = p)),
            s(d))
          : n(d, p);
      }
      return N;
    }
    var ei = WM(!0),
      _M = WM(!1),
      ga = Dn(null),
      ja = null,
      Br = null,
      uf = null;
    function lf() {
      uf = Br = ja = null;
    }
    function cf(e) {
      var t = ga.current;
      (_(ga), (e._currentValue = t));
    }
    function Sc(e, t, n) {
      for (; e !== null;) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) !== t
            ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
            : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function Kr(e, t) {
      ((ja = e),
        (uf = Br = null),
        (e = e.dependencies),
        e !== null &&
          e.firstContext !== null &&
          ((e.lanes & t) !== 0 && (Pe = !0), (e.firstContext = null)));
    }
    function nt(e) {
      var t = e._currentValue;
      if (uf !== e)
        if (((e = { context: e, memoizedValue: t, next: null }), Br === null)) {
          if (ja === null) throw Error(T(308));
          ((Br = e), (ja.dependencies = { lanes: 0, firstContext: e }));
        } else Br = Br.next = e;
      return t;
    }
    var _n = null;
    function ff(e) {
      _n === null ? (_n = [e]) : _n.push(e);
    }
    function GM(e, t, n, r) {
      var i = t.interleaved;
      return (
        i === null ? ((n.next = n), ff(t)) : ((n.next = i.next), (i.next = n)),
        (t.interleaved = n),
        _t(e, r)
      );
    }
    function _t(e, t) {
      e.lanes |= t;
      var n = e.alternate;
      for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;)
        ((e.childLanes |= t),
          (n = e.alternate),
          n !== null && (n.childLanes |= t),
          (n = e),
          (e = e.return));
      return n.tag === 3 ? n.stateNode : null;
    }
    var un = !1;
    function mf(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, interleaved: null, lanes: 0 },
        effects: null,
      };
    }
    function ZM(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            effects: e.effects,
          }));
    }
    function Ft(e, t) {
      return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null,
      };
    }
    function yn(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), (k & 2) !== 0)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          _t(e, n)
        );
      }
      return (
        (i = r.interleaved),
        i === null ? ((t.next = t), ff(r)) : ((t.next = i.next), (i.next = t)),
        (r.interleaved = t),
        _t(e, n)
      );
    }
    function Js(e, t, n) {
      if (
        ((t = t.updateQueue),
        t !== null && ((t = t.shared), (n & 4194240) !== 0))
      ) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), $c(e, n));
      }
    }
    function Nd(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          o = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var s = {
              eventTime: n.eventTime,
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: n.callback,
              next: null,
            };
            (o === null ? (i = o = s) : (o = o.next = s), (n = n.next));
          } while (n !== null);
          o === null ? (i = o = t) : (o = o.next = t);
        } else i = o = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: o,
          shared: r.shared,
          effects: r.effects,
        }),
          (e.updateQueue = n));
        return;
      }
      ((e = n.lastBaseUpdate),
        e === null ? (n.firstBaseUpdate = t) : (e.next = t),
        (n.lastBaseUpdate = t));
    }
    function Na(e, t, n, r) {
      var i = e.updateQueue;
      un = !1;
      var o = i.firstBaseUpdate,
        s = i.lastBaseUpdate,
        a = i.shared.pending;
      if (a !== null) {
        i.shared.pending = null;
        var u = a,
          l = u.next;
        ((u.next = null), s === null ? (o = l) : (s.next = l), (s = u));
        var c = e.alternate;
        c !== null &&
          ((c = c.updateQueue),
          (a = c.lastBaseUpdate),
          a !== s &&
            (a === null ? (c.firstBaseUpdate = l) : (a.next = l),
            (c.lastBaseUpdate = u)));
      }
      if (o !== null) {
        var f = i.baseState;
        ((s = 0), (c = l = u = null), (a = o));
        do {
          var m = a.lane,
            y = a.eventTime;
          if ((r & m) === m) {
            c !== null &&
              (c = c.next =
                {
                  eventTime: y,
                  lane: 0,
                  tag: a.tag,
                  payload: a.payload,
                  callback: a.callback,
                  next: null,
                });
            e: {
              var h = e,
                g = a;
              switch (((m = t), (y = n), g.tag)) {
                case 1:
                  if (((h = g.payload), typeof h == "function")) {
                    f = h.call(y, f, m);
                    break e;
                  }
                  f = h;
                  break e;
                case 3:
                  h.flags = (h.flags & -65537) | 128;
                case 0:
                  if (
                    ((h = g.payload),
                    (m = typeof h == "function" ? h.call(y, f, m) : h),
                    m == null)
                  )
                    break e;
                  f = K({}, f, m);
                  break e;
                case 2:
                  un = !0;
              }
            }
            a.callback !== null &&
              a.lane !== 0 &&
              ((e.flags |= 64),
              (m = i.effects),
              m === null ? (i.effects = [a]) : m.push(a));
          } else
            ((y = {
              eventTime: y,
              lane: m,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            }),
              c === null ? ((l = c = y), (u = f)) : (c = c.next = y),
              (s |= m));
          if (((a = a.next), a === null)) {
            if (((a = i.shared.pending), a === null)) break;
            ((m = a),
              (a = m.next),
              (m.next = null),
              (i.lastBaseUpdate = m),
              (i.shared.pending = null));
          }
        } while (!0);
        if (
          (c === null && (u = f),
          (i.baseState = u),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = c),
          (t = i.shared.interleaved),
          t !== null)
        ) {
          i = t;
          do ((s |= i.lane), (i = i.next));
          while (i !== t);
        } else o === null && (i.shared.lanes = 0);
        ((Xn |= s), (e.lanes = s), (e.memoizedState = f));
      }
    }
    function Ld(e, t, n) {
      if (((e = t.effects), (t.effects = null), e !== null))
        for (t = 0; t < e.length; t++) {
          var r = e[t],
            i = r.callback;
          if (i !== null) {
            if (((r.callback = null), (r = n), typeof i != "function"))
              throw Error(T(191, i));
            i.call(r);
          }
        }
    }
    var To = {},
      zt = Dn(To),
      po = Dn(To),
      Mo = Dn(To);
    function Gn(e) {
      if (e === To) throw Error(T(174));
      return e;
    }
    function pf(e, t) {
      switch ((F(Mo, t), F(po, e), F(zt, To), (e = t.nodeType), e)) {
        case 9:
        case 11:
          t = (t = t.documentElement) ? t.namespaceURI : oc(null, "");
          break;
        default:
          ((e = e === 8 ? t.parentNode : t),
            (t = e.namespaceURI || null),
            (e = e.tagName),
            (t = oc(t, e)));
      }
      (_(zt), F(zt, t));
    }
    function ti() {
      (_(zt), _(po), _(Mo));
    }
    function HM(e) {
      Gn(Mo.current);
      var t = Gn(zt.current),
        n = oc(t, e.type);
      t !== n && (F(po, e), F(zt, n));
    }
    function df(e) {
      po.current === e && (_(zt), _(po));
    }
    var H = Dn(0);
    function La(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (
            n !== null &&
            ((n = n.dehydrated),
            n === null || n.data === "$?" || n.data === "$!")
          )
            return t;
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var Bl = [];
    function Mf() {
      for (var e = 0; e < Bl.length; e++)
        Bl[e]._workInProgressVersionPrimary = null;
      Bl.length = 0;
    }
    var qs = Zt.ReactCurrentDispatcher,
      Wl = Zt.ReactCurrentBatchConfig,
      $n = 0,
      b = null,
      se = null,
      fe = null,
      xa = !1,
      Ji = !1,
      ho = 0,
      lL = 0;
    function je() {
      throw Error(T(321));
    }
    function hf(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!jt(e[n], t[n])) return !1;
      return !0;
    }
    function yf(e, t, n, r, i, o) {
      if (
        (($n = o),
        (b = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (qs.current = e === null || e.memoizedState === null ? pL : dL),
        (e = n(r, i)),
        Ji)
      ) {
        o = 0;
        do {
          if (((Ji = !1), (ho = 0), 25 <= o)) throw Error(T(301));
          ((o += 1),
            (fe = se = null),
            (t.updateQueue = null),
            (qs.current = ML),
            (e = n(r, i)));
        } while (Ji);
      }
      if (
        ((qs.current = Ta),
        (t = se !== null && se.next !== null),
        ($n = 0),
        (fe = se = b = null),
        (xa = !1),
        t)
      )
        throw Error(T(300));
      return e;
    }
    function gf() {
      var e = ho !== 0;
      return ((ho = 0), e);
    }
    function vt() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        fe === null ? (b.memoizedState = fe = e) : (fe = fe.next = e),
        fe
      );
    }
    function rt() {
      if (se === null) {
        var e = b.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = se.next;
      var t = fe === null ? b.memoizedState : fe.next;
      if (t !== null) ((fe = t), (se = e));
      else {
        if (e === null) throw Error(T(310));
        ((se = e),
          (e = {
            memoizedState: se.memoizedState,
            baseState: se.baseState,
            baseQueue: se.baseQueue,
            queue: se.queue,
            next: null,
          }),
          fe === null ? (b.memoizedState = fe = e) : (fe = fe.next = e));
      }
      return fe;
    }
    function yo(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function _l(e) {
      var t = rt(),
        n = t.queue;
      if (n === null) throw Error(T(311));
      n.lastRenderedReducer = e;
      var r = se,
        i = r.baseQueue,
        o = n.pending;
      if (o !== null) {
        if (i !== null) {
          var s = i.next;
          ((i.next = o.next), (o.next = s));
        }
        ((r.baseQueue = i = o), (n.pending = null));
      }
      if (i !== null) {
        ((o = i.next), (r = r.baseState));
        var a = (s = null),
          u = null,
          l = o;
        do {
          var c = l.lane;
          if (($n & c) === c)
            (u !== null &&
              (u = u.next =
                {
                  lane: 0,
                  action: l.action,
                  hasEagerState: l.hasEagerState,
                  eagerState: l.eagerState,
                  next: null,
                }),
              (r = l.hasEagerState ? l.eagerState : e(r, l.action)));
          else {
            var f = {
              lane: c,
              action: l.action,
              hasEagerState: l.hasEagerState,
              eagerState: l.eagerState,
              next: null,
            };
            (u === null ? ((a = u = f), (s = r)) : (u = u.next = f),
              (b.lanes |= c),
              (Xn |= c));
          }
          l = l.next;
        } while (l !== null && l !== o);
        (u === null ? (s = r) : (u.next = a),
          jt(r, t.memoizedState) || (Pe = !0),
          (t.memoizedState = r),
          (t.baseState = s),
          (t.baseQueue = u),
          (n.lastRenderedState = r));
      }
      if (((e = n.interleaved), e !== null)) {
        i = e;
        do ((o = i.lane), (b.lanes |= o), (Xn |= o), (i = i.next));
        while (i !== e);
      } else i === null && (n.lanes = 0);
      return [t.memoizedState, n.dispatch];
    }
    function Gl(e) {
      var t = rt(),
        n = t.queue;
      if (n === null) throw Error(T(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        i = n.pending,
        o = t.memoizedState;
      if (i !== null) {
        n.pending = null;
        var s = (i = i.next);
        do ((o = e(o, s.action)), (s = s.next));
        while (s !== i);
        (jt(o, t.memoizedState) || (Pe = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o));
      }
      return [o, r];
    }
    function bM() {}
    function KM(e, t) {
      var n = b,
        r = rt(),
        i = t(),
        o = !jt(r.memoizedState, i);
      if (
        (o && ((r.memoizedState = i), (Pe = !0)),
        (r = r.queue),
        jf(JM.bind(null, n, r, e), [e]),
        r.getSnapshot !== t || o || (fe !== null && fe.memoizedState.tag & 1))
      ) {
        if (
          ((n.flags |= 2048),
          go(9, XM.bind(null, n, r, i, t), void 0, null),
          me === null)
        )
          throw Error(T(349));
        ($n & 30) !== 0 || $M(n, t, i);
      }
      return i;
    }
    function $M(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = b.updateQueue),
        t === null
          ? ((t = { lastEffect: null, stores: null }),
            (b.updateQueue = t),
            (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function XM(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), qM(t) && eh(e));
    }
    function JM(e, t, n) {
      return n(function () {
        qM(t) && eh(e);
      });
    }
    function qM(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !jt(e, n);
      } catch {
        return !0;
      }
    }
    function eh(e) {
      var t = _t(e, 1);
      t !== null && gt(t, e, 1, -1);
    }
    function xd(e) {
      var t = vt();
      return (
        typeof e == "function" && (e = e()),
        (t.memoizedState = t.baseState = e),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: yo,
          lastRenderedState: e,
        }),
        (t.queue = e),
        (e = e.dispatch = mL.bind(null, b, e)),
        [t.memoizedState, e]
      );
    }
    function go(e, t, n, r) {
      return (
        (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
        (t = b.updateQueue),
        t === null
          ? ((t = { lastEffect: null, stores: null }),
            (b.updateQueue = t),
            (t.lastEffect = e.next = e))
          : ((n = t.lastEffect),
            n === null
              ? (t.lastEffect = e.next = e)
              : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
        e
      );
    }
    function th() {
      return rt().memoizedState;
    }
    function ea(e, t, n, r) {
      var i = vt();
      ((b.flags |= e),
        (i.memoizedState = go(1 | t, n, void 0, r === void 0 ? null : r)));
    }
    function Pa(e, t, n, r) {
      var i = rt();
      r = r === void 0 ? null : r;
      var o = void 0;
      if (se !== null) {
        var s = se.memoizedState;
        if (((o = s.destroy), r !== null && hf(r, s.deps))) {
          i.memoizedState = go(t, n, o, r);
          return;
        }
      }
      ((b.flags |= e), (i.memoizedState = go(1 | t, n, o, r)));
    }
    function Td(e, t) {
      return ea(8390656, 8, e, t);
    }
    function jf(e, t) {
      return Pa(2048, 8, e, t);
    }
    function nh(e, t) {
      return Pa(4, 2, e, t);
    }
    function rh(e, t) {
      return Pa(4, 4, e, t);
    }
    function ih(e, t) {
      if (typeof t == "function")
        return (
          (e = e()),
          t(e),
          function () {
            t(null);
          }
        );
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function oh(e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Pa(4, 4, ih.bind(null, t, e), n)
      );
    }
    function Nf() {}
    function sh(e, t) {
      var n = rt();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return r !== null && t !== null && hf(t, r[1])
        ? r[0]
        : ((n.memoizedState = [e, t]), e);
    }
    function ah(e, t) {
      var n = rt();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return r !== null && t !== null && hf(t, r[1])
        ? r[0]
        : ((e = e()), (n.memoizedState = [e, t]), e);
    }
    function uh(e, t, n) {
      return ($n & 21) === 0
        ? (e.baseState && ((e.baseState = !1), (Pe = !0)),
          (e.memoizedState = n))
        : (jt(n, t) ||
            ((n = pM()), (b.lanes |= n), (Xn |= n), (e.baseState = !0)),
          t);
    }
    function cL(e, t) {
      var n = V;
      ((V = n !== 0 && 4 > n ? n : 4), e(!0));
      var r = Wl.transition;
      Wl.transition = {};
      try {
        (e(!1), t());
      } finally {
        ((V = n), (Wl.transition = r));
      }
    }
    function lh() {
      return rt().memoizedState;
    }
    function fL(e, t, n) {
      var r = jn(e);
      if (
        ((n = {
          lane: r,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        ch(e))
      )
        fh(t, n);
      else if (((n = GM(e, t, n, r)), n !== null)) {
        var i = ze();
        (gt(n, e, r, i), mh(n, t, r));
      }
    }
    function mL(e, t, n) {
      var r = jn(e),
        i = {
          lane: r,
          action: n,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        };
      if (ch(e)) fh(t, i);
      else {
        var o = e.alternate;
        if (
          e.lanes === 0 &&
          (o === null || o.lanes === 0) &&
          ((o = t.lastRenderedReducer), o !== null)
        )
          try {
            var s = t.lastRenderedState,
              a = o(s, n);
            if (((i.hasEagerState = !0), (i.eagerState = a), jt(a, s))) {
              var u = t.interleaved;
              (u === null
                ? ((i.next = i), ff(t))
                : ((i.next = u.next), (u.next = i)),
                (t.interleaved = i));
              return;
            }
          } catch {
          } finally {
          }
        ((n = GM(e, t, i, r)),
          n !== null && ((i = ze()), gt(n, e, r, i), mh(n, t, r)));
      }
    }
    function ch(e) {
      var t = e.alternate;
      return e === b || (t !== null && t === b);
    }
    function fh(e, t) {
      Ji = xa = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t));
    }
    function mh(e, t, n) {
      if ((n & 4194240) !== 0) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), $c(e, n));
      }
    }
    var Ta = {
        readContext: nt,
        useCallback: je,
        useContext: je,
        useEffect: je,
        useImperativeHandle: je,
        useInsertionEffect: je,
        useLayoutEffect: je,
        useMemo: je,
        useReducer: je,
        useRef: je,
        useState: je,
        useDebugValue: je,
        useDeferredValue: je,
        useTransition: je,
        useMutableSource: je,
        useSyncExternalStore: je,
        useId: je,
        unstable_isNewReconciler: !1,
      },
      pL = {
        readContext: nt,
        useCallback: function (e, t) {
          return ((vt().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: nt,
        useEffect: Td,
        useImperativeHandle: function (e, t, n) {
          return (
            (n = n != null ? n.concat([e]) : null),
            ea(4194308, 4, ih.bind(null, t, e), n)
          );
        },
        useLayoutEffect: function (e, t) {
          return ea(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          return ea(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = vt();
          return (
            (t = t === void 0 ? null : t),
            (e = e()),
            (n.memoizedState = [e, t]),
            e
          );
        },
        useReducer: function (e, t, n) {
          var r = vt();
          return (
            (t = n !== void 0 ? n(t) : t),
            (r.memoizedState = r.baseState = t),
            (e = {
              pending: null,
              interleaved: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: t,
            }),
            (r.queue = e),
            (e = e.dispatch = fL.bind(null, b, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = vt();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: xd,
        useDebugValue: Nf,
        useDeferredValue: function (e) {
          return (vt().memoizedState = e);
        },
        useTransition: function () {
          var e = xd(!1),
            t = e[0];
          return ((e = cL.bind(null, e[1])), (vt().memoizedState = e), [t, e]);
        },
        useMutableSource: function () {},
        useSyncExternalStore: function (e, t, n) {
          var r = b,
            i = vt();
          if (G) {
            if (n === void 0) throw Error(T(407));
            n = n();
          } else {
            if (((n = t()), me === null)) throw Error(T(349));
            ($n & 30) !== 0 || $M(r, t, n);
          }
          i.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (i.queue = o),
            Td(JM.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            go(9, XM.bind(null, r, o, n, t), void 0, null),
            n
          );
        },
        useId: function () {
          var e = vt(),
            t = me.identifierPrefix;
          if (G) {
            var n = Qt,
              r = Rt;
            ((n = (r & ~(1 << (32 - yt(r) - 1))).toString(32) + n),
              (t = ":" + t + "R" + n),
              (n = ho++),
              0 < n && (t += "H" + n.toString(32)),
              (t += ":"));
          } else ((n = lL++), (t = ":" + t + "r" + n.toString(32) + ":"));
          return (e.memoizedState = t);
        },
        unstable_isNewReconciler: !1,
      },
      dL = {
        readContext: nt,
        useCallback: sh,
        useContext: nt,
        useEffect: jf,
        useImperativeHandle: oh,
        useInsertionEffect: nh,
        useLayoutEffect: rh,
        useMemo: ah,
        useReducer: _l,
        useRef: th,
        useState: function () {
          return _l(yo);
        },
        useDebugValue: Nf,
        useDeferredValue: function (e) {
          var t = rt();
          return uh(t, se.memoizedState, e);
        },
        useTransition: function () {
          var e = _l(yo)[0],
            t = rt().memoizedState;
          return [e, t];
        },
        useMutableSource: bM,
        useSyncExternalStore: KM,
        useId: lh,
        unstable_isNewReconciler: !1,
      },
      ML = {
        readContext: nt,
        useCallback: sh,
        useContext: nt,
        useEffect: jf,
        useImperativeHandle: oh,
        useInsertionEffect: nh,
        useLayoutEffect: rh,
        useMemo: ah,
        useReducer: Gl,
        useRef: th,
        useState: function () {
          return Gl(yo);
        },
        useDebugValue: Nf,
        useDeferredValue: function (e) {
          var t = rt();
          return se === null
            ? (t.memoizedState = e)
            : uh(t, se.memoizedState, e);
        },
        useTransition: function () {
          var e = Gl(yo)[0],
            t = rt().memoizedState;
          return [e, t];
        },
        useMutableSource: bM,
        useSyncExternalStore: KM,
        useId: lh,
        unstable_isNewReconciler: !1,
      };
    function dt(e, t) {
      if (e && e.defaultProps) {
        ((t = K({}, t)), (e = e.defaultProps));
        for (var n in e) t[n] === void 0 && (t[n] = e[n]);
        return t;
      }
      return t;
    }
    function vc(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : K({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var Ya = {
      isMounted: function (e) {
        return (e = e._reactInternals) ? er(e) === e : !1;
      },
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = ze(),
          i = jn(e),
          o = Ft(r, i);
        ((o.payload = t),
          n != null && (o.callback = n),
          (t = yn(e, o, i)),
          t !== null && (gt(t, e, i, r), Js(t, e, i)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = ze(),
          i = jn(e),
          o = Ft(r, i);
        ((o.tag = 1),
          (o.payload = t),
          n != null && (o.callback = n),
          (t = yn(e, o, i)),
          t !== null && (gt(t, e, i, r), Js(t, e, i)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = ze(),
          r = jn(e),
          i = Ft(n, r);
        ((i.tag = 2),
          t != null && (i.callback = t),
          (t = yn(e, i, r)),
          t !== null && (gt(t, e, r, n), Js(t, e, r)));
      },
    };
    function Dd(e, t, n, r, i, o, s) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == "function"
          ? e.shouldComponentUpdate(r, o, s)
          : t.prototype && t.prototype.isPureReactComponent
            ? !lo(n, r) || !lo(i, o)
            : !0
      );
    }
    function ph(e, t, n) {
      var r = !1,
        i = xn,
        o = t.contextType;
      return (
        typeof o == "object" && o !== null
          ? (o = nt(o))
          : ((i = Ve(t) ? bn : xe.current),
            (r = t.contextTypes),
            (o = (r = r != null) ? Jr(e, i) : xn)),
        (t = new t(n, o)),
        (e.memoizedState =
          t.state !== null && t.state !== void 0 ? t.state : null),
        (t.updater = Ya),
        (e.stateNode = t),
        (t._reactInternals = e),
        r &&
          ((e = e.stateNode),
          (e.__reactInternalMemoizedUnmaskedChildContext = i),
          (e.__reactInternalMemoizedMaskedChildContext = o)),
        t
      );
    }
    function Sd(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == "function" &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == "function" &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Ya.enqueueReplaceState(t, t.state, null));
    }
    function Ic(e, t, n, r) {
      var i = e.stateNode;
      ((i.props = n), (i.state = e.memoizedState), (i.refs = {}), mf(e));
      var o = t.contextType;
      (typeof o == "object" && o !== null
        ? (i.context = nt(o))
        : ((o = Ve(t) ? bn : xe.current), (i.context = Jr(e, o))),
        (i.state = e.memoizedState),
        (o = t.getDerivedStateFromProps),
        typeof o == "function" && (vc(e, t, o, n), (i.state = e.memoizedState)),
        typeof t.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((t = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          t !== i.state && Ya.enqueueReplaceState(i, i.state, null),
          Na(e, n, i, r),
          (i.state = e.memoizedState)),
        typeof i.componentDidMount == "function" && (e.flags |= 4194308));
    }
    function ni(e, t) {
      try {
        var n = "",
          r = t;
        do ((n += Gj(r)), (r = r.return));
        while (r);
        var i = n;
      } catch (o) {
        i =
          `
Error generating stack: ` +
          o.message +
          `
` +
          o.stack;
      }
      return { value: e, source: t, stack: i, digest: null };
    }
    function Zl(e, t, n) {
      return { value: e, source: null, stack: n ?? null, digest: t ?? null };
    }
    function Ec(e, t) {
      try {
        console.error(t.value);
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    var hL = typeof WeakMap == "function" ? WeakMap : Map;
    function dh(e, t, n) {
      ((n = Ft(-1, n)), (n.tag = 3), (n.payload = { element: null }));
      var r = t.value;
      return (
        (n.callback = function () {
          (Sa || ((Sa = !0), (Uc = r)), Ec(e, t));
        }),
        n
      );
    }
    function Mh(e, t, n) {
      ((n = Ft(-1, n)), (n.tag = 3));
      var r = e.type.getDerivedStateFromError;
      if (typeof r == "function") {
        var i = t.value;
        ((n.payload = function () {
          return r(i);
        }),
          (n.callback = function () {
            Ec(e, t);
          }));
      }
      var o = e.stateNode;
      return (
        o !== null &&
          typeof o.componentDidCatch == "function" &&
          (n.callback = function () {
            (Ec(e, t),
              typeof r != "function" &&
                (gn === null ? (gn = new Set([this])) : gn.add(this)));
            var s = t.stack;
            this.componentDidCatch(t.value, {
              componentStack: s !== null ? s : "",
            });
          }),
        n
      );
    }
    function vd(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new hL();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(n) || (i.add(n), (e = AL.bind(null, e, t, n)), t.then(e, e));
    }
    function Id(e) {
      do {
        var t;
        if (
          ((t = e.tag === 13) &&
            ((t = e.memoizedState),
            (t = t !== null ? t.dehydrated !== null : !0)),
          t)
        )
          return e;
        e = e.return;
      } while (e !== null);
      return null;
    }
    function Ed(e, t, n, r, i) {
      return (e.mode & 1) === 0
        ? (e === t
            ? (e.flags |= 65536)
            : ((e.flags |= 128),
              (n.flags |= 131072),
              (n.flags &= -52805),
              n.tag === 1 &&
                (n.alternate === null
                  ? (n.tag = 17)
                  : ((t = Ft(-1, 1)), (t.tag = 2), yn(n, t, 1))),
              (n.lanes |= 1)),
          e)
        : ((e.flags |= 65536), (e.lanes = i), e);
    }
    var yL = Zt.ReactCurrentOwner,
      Pe = !1;
    function Ee(e, t, n, r) {
      t.child = e === null ? _M(t, null, n, r) : ei(t, e.child, n, r);
    }
    function zd(e, t, n, r, i) {
      n = n.render;
      var o = t.ref;
      return (
        Kr(t, i),
        (r = yf(e, t, n, r, o, i)),
        (n = gf()),
        e !== null && !Pe
          ? ((t.updateQueue = e.updateQueue),
            (t.flags &= -2053),
            (e.lanes &= ~i),
            Gt(e, t, i))
          : (G && n && of(t), (t.flags |= 1), Ee(e, t, r, i), t.child)
      );
    }
    function Ad(e, t, n, r, i) {
      if (e === null) {
        var o = n.type;
        return typeof o == "function" &&
          !Ef(o) &&
          o.defaultProps === void 0 &&
          n.compare === null &&
          n.defaultProps === void 0
          ? ((t.tag = 15), (t.type = o), hh(e, t, o, r, i))
          : ((e = ia(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((o = e.child), (e.lanes & i) === 0)) {
        var s = o.memoizedProps;
        if (
          ((n = n.compare),
          (n = n !== null ? n : lo),
          n(s, r) && e.ref === t.ref)
        )
          return Gt(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = Nn(o, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function hh(e, t, n, r, i) {
      if (e !== null) {
        var o = e.memoizedProps;
        if (lo(o, r) && e.ref === t.ref)
          if (((Pe = !1), (t.pendingProps = r = o), (e.lanes & i) !== 0))
            (e.flags & 131072) !== 0 && (Pe = !0);
          else return ((t.lanes = e.lanes), Gt(e, t, i));
      }
      return zc(e, t, n, r, i);
    }
    function yh(e, t, n) {
      var r = t.pendingProps,
        i = r.children,
        o = e !== null ? e.memoizedState : null;
      if (r.mode === "hidden")
        if ((t.mode & 1) === 0)
          ((t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null,
          }),
            F(_r, Qe),
            (Qe |= n));
        else {
          if ((n & 1073741824) === 0)
            return (
              (e = o !== null ? o.baseLanes | n : n),
              (t.lanes = t.childLanes = 1073741824),
              (t.memoizedState = {
                baseLanes: e,
                cachePool: null,
                transitions: null,
              }),
              (t.updateQueue = null),
              F(_r, Qe),
              (Qe |= e),
              null
            );
          ((t.memoizedState = {
            baseLanes: 0,
            cachePool: null,
            transitions: null,
          }),
            (r = o !== null ? o.baseLanes : n),
            F(_r, Qe),
            (Qe |= r));
        }
      else
        (o !== null
          ? ((r = o.baseLanes | n), (t.memoizedState = null))
          : (r = n),
          F(_r, Qe),
          (Qe |= r));
      return (Ee(e, t, i, n), t.child);
    }
    function gh(e, t) {
      var n = t.ref;
      ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
        ((t.flags |= 512), (t.flags |= 2097152));
    }
    function zc(e, t, n, r, i) {
      var o = Ve(n) ? bn : xe.current;
      return (
        (o = Jr(t, o)),
        Kr(t, i),
        (n = yf(e, t, n, r, o, i)),
        (r = gf()),
        e !== null && !Pe
          ? ((t.updateQueue = e.updateQueue),
            (t.flags &= -2053),
            (e.lanes &= ~i),
            Gt(e, t, i))
          : (G && r && of(t), (t.flags |= 1), Ee(e, t, n, i), t.child)
      );
    }
    function wd(e, t, n, r, i) {
      if (Ve(n)) {
        var o = !0;
        Ma(t);
      } else o = !1;
      if ((Kr(t, i), t.stateNode === null))
        (ta(e, t), ph(t, n, r), Ic(t, n, r, i), (r = !0));
      else if (e === null) {
        var s = t.stateNode,
          a = t.memoizedProps;
        s.props = a;
        var u = s.context,
          l = n.contextType;
        typeof l == "object" && l !== null
          ? (l = nt(l))
          : ((l = Ve(n) ? bn : xe.current), (l = Jr(t, l)));
        var c = n.getDerivedStateFromProps,
          f =
            typeof c == "function" ||
            typeof s.getSnapshotBeforeUpdate == "function";
        (f ||
          (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
            typeof s.componentWillReceiveProps != "function") ||
          ((a !== r || u !== l) && Sd(t, s, r, l)),
          (un = !1));
        var m = t.memoizedState;
        ((s.state = m),
          Na(t, r, s, i),
          (u = t.memoizedState),
          a !== r || m !== u || Ye.current || un
            ? (typeof c == "function" &&
                (vc(t, n, c, r), (u = t.memoizedState)),
              (a = un || Dd(t, n, a, r, m, u, l))
                ? (f ||
                    (typeof s.UNSAFE_componentWillMount != "function" &&
                      typeof s.componentWillMount != "function") ||
                    (typeof s.componentWillMount == "function" &&
                      s.componentWillMount(),
                    typeof s.UNSAFE_componentWillMount == "function" &&
                      s.UNSAFE_componentWillMount()),
                  typeof s.componentDidMount == "function" &&
                    (t.flags |= 4194308))
                : (typeof s.componentDidMount == "function" &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = u)),
              (s.props = r),
              (s.state = u),
              (s.context = l),
              (r = a))
            : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((s = t.stateNode),
          ZM(e, t),
          (a = t.memoizedProps),
          (l = t.type === t.elementType ? a : dt(t.type, a)),
          (s.props = l),
          (f = t.pendingProps),
          (m = s.context),
          (u = n.contextType),
          typeof u == "object" && u !== null
            ? (u = nt(u))
            : ((u = Ve(n) ? bn : xe.current), (u = Jr(t, u))));
        var y = n.getDerivedStateFromProps;
        ((c =
          typeof y == "function" ||
          typeof s.getSnapshotBeforeUpdate == "function") ||
          (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
            typeof s.componentWillReceiveProps != "function") ||
          ((a !== f || m !== u) && Sd(t, s, r, u)),
          (un = !1),
          (m = t.memoizedState),
          (s.state = m),
          Na(t, r, s, i));
        var h = t.memoizedState;
        a !== f || m !== h || Ye.current || un
          ? (typeof y == "function" && (vc(t, n, y, r), (h = t.memoizedState)),
            (l = un || Dd(t, n, l, r, m, h, u) || !1)
              ? (c ||
                  (typeof s.UNSAFE_componentWillUpdate != "function" &&
                    typeof s.componentWillUpdate != "function") ||
                  (typeof s.componentWillUpdate == "function" &&
                    s.componentWillUpdate(r, h, u),
                  typeof s.UNSAFE_componentWillUpdate == "function" &&
                    s.UNSAFE_componentWillUpdate(r, h, u)),
                typeof s.componentDidUpdate == "function" && (t.flags |= 4),
                typeof s.getSnapshotBeforeUpdate == "function" &&
                  (t.flags |= 1024))
              : (typeof s.componentDidUpdate != "function" ||
                  (a === e.memoizedProps && m === e.memoizedState) ||
                  (t.flags |= 4),
                typeof s.getSnapshotBeforeUpdate != "function" ||
                  (a === e.memoizedProps && m === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = h)),
            (s.props = r),
            (s.state = h),
            (s.context = u),
            (r = l))
          : (typeof s.componentDidUpdate != "function" ||
              (a === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 4),
            typeof s.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return Ac(e, t, n, r, o, i);
    }
    function Ac(e, t, n, r, i, o) {
      gh(e, t);
      var s = (t.flags & 128) !== 0;
      if (!r && !s) return (i && hd(t, n, !1), Gt(e, t, o));
      ((r = t.stateNode), (yL.current = t));
      var a =
        s && typeof n.getDerivedStateFromError != "function"
          ? null
          : r.render();
      return (
        (t.flags |= 1),
        e !== null && s
          ? ((t.child = ei(t, e.child, null, o)), (t.child = ei(t, null, a, o)))
          : Ee(e, t, a, o),
        (t.memoizedState = r.state),
        i && hd(t, n, !0),
        t.child
      );
    }
    function jh(e) {
      var t = e.stateNode;
      (t.pendingContext
        ? Md(e, t.pendingContext, t.pendingContext !== t.context)
        : t.context && Md(e, t.context, !1),
        pf(e, t.containerInfo));
    }
    function Cd(e, t, n, r, i) {
      return (qr(), af(i), (t.flags |= 256), Ee(e, t, n, r), t.child);
    }
    var wc = { dehydrated: null, treeContext: null, retryLane: 0 };
    function Cc(e) {
      return { baseLanes: e, cachePool: null, transitions: null };
    }
    function Nh(e, t, n) {
      var r = t.pendingProps,
        i = H.current,
        o = !1,
        s = (t.flags & 128) !== 0,
        a;
      if (
        ((a = s) ||
          (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
        a
          ? ((o = !0), (t.flags &= -129))
          : (e === null || e.memoizedState !== null) && (i |= 1),
        F(H, i & 1),
        e === null)
      )
        return (
          Dc(t),
          (e = t.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)
            ? ((t.mode & 1) === 0
                ? (t.lanes = 1)
                : e.data === "$!"
                  ? (t.lanes = 8)
                  : (t.lanes = 1073741824),
              null)
            : ((s = r.children),
              (e = r.fallback),
              o
                ? ((r = t.mode),
                  (o = t.child),
                  (s = { mode: "hidden", children: s }),
                  (r & 1) === 0 && o !== null
                    ? ((o.childLanes = 0), (o.pendingProps = s))
                    : (o = Ra(s, r, 0, null)),
                  (e = Hn(e, r, n, null)),
                  (o.return = t),
                  (e.return = t),
                  (o.sibling = e),
                  (t.child = o),
                  (t.child.memoizedState = Cc(n)),
                  (t.memoizedState = wc),
                  e)
                : Lf(t, s))
        );
      if (
        ((i = e.memoizedState), i !== null && ((a = i.dehydrated), a !== null))
      )
        return gL(e, t, s, r, a, i, n);
      if (o) {
        ((o = r.fallback), (s = t.mode), (i = e.child), (a = i.sibling));
        var u = { mode: "hidden", children: r.children };
        return (
          (s & 1) === 0 && t.child !== i
            ? ((r = t.child),
              (r.childLanes = 0),
              (r.pendingProps = u),
              (t.deletions = null))
            : ((r = Nn(i, u)), (r.subtreeFlags = i.subtreeFlags & 14680064)),
          a !== null
            ? (o = Nn(a, o))
            : ((o = Hn(o, s, n, null)), (o.flags |= 2)),
          (o.return = t),
          (r.return = t),
          (r.sibling = o),
          (t.child = r),
          (r = o),
          (o = t.child),
          (s = e.child.memoizedState),
          (s =
            s === null
              ? Cc(n)
              : {
                  baseLanes: s.baseLanes | n,
                  cachePool: null,
                  transitions: s.transitions,
                }),
          (o.memoizedState = s),
          (o.childLanes = e.childLanes & ~n),
          (t.memoizedState = wc),
          r
        );
      }
      return (
        (o = e.child),
        (e = o.sibling),
        (r = Nn(o, { mode: "visible", children: r.children })),
        (t.mode & 1) === 0 && (r.lanes = n),
        (r.return = t),
        (r.sibling = null),
        e !== null &&
          ((n = t.deletions),
          n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
        (t.child = r),
        (t.memoizedState = null),
        r
      );
    }
    function Lf(e, t) {
      return (
        (t = Ra({ mode: "visible", children: t }, e.mode, 0, null)),
        (t.return = e),
        (e.child = t)
      );
    }
    function Zs(e, t, n, r) {
      return (
        r !== null && af(r),
        ei(t, e.child, null, n),
        (e = Lf(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function gL(e, t, n, r, i, o, s) {
      if (n)
        return t.flags & 256
          ? ((t.flags &= -257), (r = Zl(Error(T(422)))), Zs(e, t, s, r))
          : t.memoizedState !== null
            ? ((t.child = e.child), (t.flags |= 128), null)
            : ((o = r.fallback),
              (i = t.mode),
              (r = Ra({ mode: "visible", children: r.children }, i, 0, null)),
              (o = Hn(o, i, s, null)),
              (o.flags |= 2),
              (r.return = t),
              (o.return = t),
              (r.sibling = o),
              (t.child = r),
              (t.mode & 1) !== 0 && ei(t, e.child, null, s),
              (t.child.memoizedState = Cc(s)),
              (t.memoizedState = wc),
              o);
      if ((t.mode & 1) === 0) return Zs(e, t, s, null);
      if (i.data === "$!") {
        if (((r = i.nextSibling && i.nextSibling.dataset), r)) var a = r.dgst;
        return (
          (r = a),
          (o = Error(T(419))),
          (r = Zl(o, r, void 0)),
          Zs(e, t, s, r)
        );
      }
      if (((a = (s & e.childLanes) !== 0), Pe || a)) {
        if (((r = me), r !== null)) {
          switch (s & -s) {
            case 4:
              i = 2;
              break;
            case 16:
              i = 8;
              break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
              i = 32;
              break;
            case 536870912:
              i = 268435456;
              break;
            default:
              i = 0;
          }
          ((i = (i & (r.suspendedLanes | s)) !== 0 ? 0 : i),
            i !== 0 &&
              i !== o.retryLane &&
              ((o.retryLane = i), _t(e, i), gt(r, e, i, -1)));
        }
        return (If(), (r = Zl(Error(T(421)))), Zs(e, t, s, r));
      }
      return i.data === "$?"
        ? ((t.flags |= 128),
          (t.child = e.child),
          (t = wL.bind(null, e)),
          (i._reactRetry = t),
          null)
        : ((e = o.treeContext),
          (Fe = hn(i.nextSibling)),
          (Be = t),
          (G = !0),
          (ht = null),
          e !== null &&
            ((Je[qe++] = Rt),
            (Je[qe++] = Qt),
            (Je[qe++] = Kn),
            (Rt = e.id),
            (Qt = e.overflow),
            (Kn = t)),
          (t = Lf(t, r.children)),
          (t.flags |= 4096),
          t);
    }
    function Od(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), Sc(e.return, t, n));
    }
    function Hl(e, t, n, r, i) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i));
    }
    function Lh(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        o = r.tail;
      if ((Ee(e, t, r.children, n), (r = H.current), (r & 2) !== 0))
        ((r = (r & 1) | 2), (t.flags |= 128));
      else {
        if (e !== null && (e.flags & 128) !== 0)
          e: for (e = t.child; e !== null;) {
            if (e.tag === 13) e.memoizedState !== null && Od(e, n, t);
            else if (e.tag === 19) Od(e, n, t);
            else if (e.child !== null) {
              ((e.child.return = e), (e = e.child));
              continue;
            }
            if (e === t) break e;
            for (; e.sibling === null;) {
              if (e.return === null || e.return === t) break e;
              e = e.return;
            }
            ((e.sibling.return = e.return), (e = e.sibling));
          }
        r &= 1;
      }
      if ((F(H, r), (t.mode & 1) === 0)) t.memoizedState = null;
      else
        switch (i) {
          case "forwards":
            for (n = t.child, i = null; n !== null;)
              ((e = n.alternate),
                e !== null && La(e) === null && (i = n),
                (n = n.sibling));
            ((n = i),
              n === null
                ? ((i = t.child), (t.child = null))
                : ((i = n.sibling), (n.sibling = null)),
              Hl(t, !1, i, n, o));
            break;
          case "backwards":
            for (n = null, i = t.child, t.child = null; i !== null;) {
              if (((e = i.alternate), e !== null && La(e) === null)) {
                t.child = i;
                break;
              }
              ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
            }
            Hl(t, !0, n, null, o);
            break;
          case "together":
            Hl(t, !1, null, null, void 0);
            break;
          default:
            t.memoizedState = null;
        }
      return t.child;
    }
    function ta(e, t) {
      (t.mode & 1) === 0 &&
        e !== null &&
        ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
    }
    function Gt(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (Xn |= t.lanes),
        (n & t.childLanes) === 0)
      )
        return null;
      if (e !== null && t.child !== e.child) throw Error(T(153));
      if (t.child !== null) {
        for (
          e = t.child, n = Nn(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (n = n.sibling = Nn(e, e.pendingProps)),
            (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function jL(e, t, n) {
      switch (t.tag) {
        case 3:
          (jh(t), qr());
          break;
        case 5:
          HM(t);
          break;
        case 1:
          Ve(t.type) && Ma(t);
          break;
        case 4:
          pf(t, t.stateNode.containerInfo);
          break;
        case 10:
          var r = t.type._context,
            i = t.memoizedProps.value;
          (F(ga, r._currentValue), (r._currentValue = i));
          break;
        case 13:
          if (((r = t.memoizedState), r !== null))
            return r.dehydrated !== null
              ? (F(H, H.current & 1), (t.flags |= 128), null)
              : (n & t.child.childLanes) !== 0
                ? Nh(e, t, n)
                : (F(H, H.current & 1),
                  (e = Gt(e, t, n)),
                  e !== null ? e.sibling : null);
          F(H, H.current & 1);
          break;
        case 19:
          if (((r = (n & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
            if (r) return Lh(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            F(H, H.current),
            r)
          )
            break;
          return null;
        case 22:
        case 23:
          return ((t.lanes = 0), yh(e, t, n));
      }
      return Gt(e, t, n);
    }
    var xh, Oc, Th, Dh;
    xh = function (e, t) {
      for (var n = t.child; n !== null;) {
        if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
          ((n.child.return = n), (n = n.child));
          continue;
        }
        if (n === t) break;
        for (; n.sibling === null;) {
          if (n.return === null || n.return === t) return;
          n = n.return;
        }
        ((n.sibling.return = n.return), (n = n.sibling));
      }
    };
    Oc = function () {};
    Th = function (e, t, n, r) {
      var i = e.memoizedProps;
      if (i !== r) {
        ((e = t.stateNode), Gn(zt.current));
        var o = null;
        switch (n) {
          case "input":
            ((i = tc(e, i)), (r = tc(e, r)), (o = []));
            break;
          case "select":
            ((i = K({}, i, { value: void 0 })),
              (r = K({}, r, { value: void 0 })),
              (o = []));
            break;
          case "textarea":
            ((i = ic(e, i)), (r = ic(e, r)), (o = []));
            break;
          default:
            typeof i.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = pa);
        }
        sc(n, r);
        var s;
        n = null;
        for (l in i)
          if (!r.hasOwnProperty(l) && i.hasOwnProperty(l) && i[l] != null)
            if (l === "style") {
              var a = i[l];
              for (s in a) a.hasOwnProperty(s) && (n || (n = {}), (n[s] = ""));
            } else
              l !== "dangerouslySetInnerHTML" &&
                l !== "children" &&
                l !== "suppressContentEditableWarning" &&
                l !== "suppressHydrationWarning" &&
                l !== "autoFocus" &&
                (no.hasOwnProperty(l)
                  ? o || (o = [])
                  : (o = o || []).push(l, null));
        for (l in r) {
          var u = r[l];
          if (
            ((a = i?.[l]),
            r.hasOwnProperty(l) && u !== a && (u != null || a != null))
          )
            if (l === "style")
              if (a) {
                for (s in a)
                  !a.hasOwnProperty(s) ||
                    (u && u.hasOwnProperty(s)) ||
                    (n || (n = {}), (n[s] = ""));
                for (s in u)
                  u.hasOwnProperty(s) &&
                    a[s] !== u[s] &&
                    (n || (n = {}), (n[s] = u[s]));
              } else (n || (o || (o = []), o.push(l, n)), (n = u));
            else
              l === "dangerouslySetInnerHTML"
                ? ((u = u ? u.__html : void 0),
                  (a = a ? a.__html : void 0),
                  u != null && a !== u && (o = o || []).push(l, u))
                : l === "children"
                  ? (typeof u != "string" && typeof u != "number") ||
                    (o = o || []).push(l, "" + u)
                  : l !== "suppressContentEditableWarning" &&
                    l !== "suppressHydrationWarning" &&
                    (no.hasOwnProperty(l)
                      ? (u != null && l === "onScroll" && W("scroll", e),
                        o || a === u || (o = []))
                      : (o = o || []).push(l, u));
        }
        n && (o = o || []).push("style", n);
        var l = o;
        (t.updateQueue = l) && (t.flags |= 4);
      }
    };
    Dh = function (e, t, n, r) {
      n !== r && (t.flags |= 4);
    };
    function Qi(e, t) {
      if (!G)
        switch (e.tailMode) {
          case "hidden":
            t = e.tail;
            for (var n = null; t !== null;)
              (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
            break;
          case "collapsed":
            n = e.tail;
            for (var r = null; n !== null;)
              (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function Ne(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 14680064),
            (r |= i.flags & 14680064),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function NL(e, t, n) {
      var r = t.pendingProps;
      switch ((sf(t), t.tag)) {
        case 2:
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (Ne(t), null);
        case 1:
          return (Ve(t.type) && da(), Ne(t), null);
        case 3:
          return (
            (r = t.stateNode),
            ti(),
            _(Ye),
            _(xe),
            Mf(),
            r.pendingContext &&
              ((r.context = r.pendingContext), (r.pendingContext = null)),
            (e === null || e.child === null) &&
              (_s(t)
                ? (t.flags |= 4)
                : e === null ||
                  (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                  ((t.flags |= 1024), ht !== null && (Fc(ht), (ht = null)))),
            Oc(e, t),
            Ne(t),
            null
          );
        case 5:
          df(t);
          var i = Gn(Mo.current);
          if (((n = t.type), e !== null && t.stateNode != null))
            (Th(e, t, n, r, i),
              e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(T(166));
              return (Ne(t), null);
            }
            if (((e = Gn(zt.current)), _s(t))) {
              ((r = t.stateNode), (n = t.type));
              var o = t.memoizedProps;
              switch (((r[It] = t), (r[mo] = o), (e = (t.mode & 1) !== 0), n)) {
                case "dialog":
                  (W("cancel", r), W("close", r));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  W("load", r);
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < Zi.length; i++) W(Zi[i], r);
                  break;
                case "source":
                  W("error", r);
                  break;
                case "img":
                case "image":
                case "link":
                  (W("error", r), W("load", r));
                  break;
                case "details":
                  W("toggle", r);
                  break;
                case "input":
                  (Fp(r, o), W("invalid", r));
                  break;
                case "select":
                  ((r._wrapperState = { wasMultiple: !!o.multiple }),
                    W("invalid", r));
                  break;
                case "textarea":
                  (Wp(r, o), W("invalid", r));
              }
              (sc(n, o), (i = null));
              for (var s in o)
                if (o.hasOwnProperty(s)) {
                  var a = o[s];
                  s === "children"
                    ? typeof a == "string"
                      ? r.textContent !== a &&
                        (o.suppressHydrationWarning !== !0 &&
                          Ws(r.textContent, a, e),
                        (i = ["children", a]))
                      : typeof a == "number" &&
                        r.textContent !== "" + a &&
                        (o.suppressHydrationWarning !== !0 &&
                          Ws(r.textContent, a, e),
                        (i = ["children", "" + a]))
                    : no.hasOwnProperty(s) &&
                      a != null &&
                      s === "onScroll" &&
                      W("scroll", r);
                }
              switch (n) {
                case "input":
                  (ws(r), Bp(r, o, !0));
                  break;
                case "textarea":
                  (ws(r), _p(r));
                  break;
                case "select":
                case "option":
                  break;
                default:
                  typeof o.onClick == "function" && (r.onclick = pa);
              }
              ((r = i), (t.updateQueue = r), r !== null && (t.flags |= 4));
            } else {
              ((s = i.nodeType === 9 ? i : i.ownerDocument),
                e === "http://www.w3.org/1999/xhtml" && (e = Jd(n)),
                e === "http://www.w3.org/1999/xhtml"
                  ? n === "script"
                    ? ((e = s.createElement("div")),
                      (e.innerHTML = "<script><\/script>"),
                      (e = e.removeChild(e.firstChild)))
                    : typeof r.is == "string"
                      ? (e = s.createElement(n, { is: r.is }))
                      : ((e = s.createElement(n)),
                        n === "select" &&
                          ((s = e),
                          r.multiple
                            ? (s.multiple = !0)
                            : r.size && (s.size = r.size)))
                  : (e = s.createElementNS(e, n)),
                (e[It] = t),
                (e[mo] = r),
                xh(e, t, !1, !1),
                (t.stateNode = e));
              e: {
                switch (((s = ac(n, r)), n)) {
                  case "dialog":
                    (W("cancel", e), W("close", e), (i = r));
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    (W("load", e), (i = r));
                    break;
                  case "video":
                  case "audio":
                    for (i = 0; i < Zi.length; i++) W(Zi[i], e);
                    i = r;
                    break;
                  case "source":
                    (W("error", e), (i = r));
                    break;
                  case "img":
                  case "image":
                  case "link":
                    (W("error", e), W("load", e), (i = r));
                    break;
                  case "details":
                    (W("toggle", e), (i = r));
                    break;
                  case "input":
                    (Fp(e, r), (i = tc(e, r)), W("invalid", e));
                    break;
                  case "option":
                    i = r;
                    break;
                  case "select":
                    ((e._wrapperState = { wasMultiple: !!r.multiple }),
                      (i = K({}, r, { value: void 0 })),
                      W("invalid", e));
                    break;
                  case "textarea":
                    (Wp(e, r), (i = ic(e, r)), W("invalid", e));
                    break;
                  default:
                    i = r;
                }
                (sc(n, i), (a = i));
                for (o in a)
                  if (a.hasOwnProperty(o)) {
                    var u = a[o];
                    o === "style"
                      ? tM(e, u)
                      : o === "dangerouslySetInnerHTML"
                        ? ((u = u ? u.__html : void 0), u != null && qd(e, u))
                        : o === "children"
                          ? typeof u == "string"
                            ? (n !== "textarea" || u !== "") && ro(e, u)
                            : typeof u == "number" && ro(e, "" + u)
                          : o !== "suppressContentEditableWarning" &&
                            o !== "suppressHydrationWarning" &&
                            o !== "autoFocus" &&
                            (no.hasOwnProperty(o)
                              ? u != null && o === "onScroll" && W("scroll", e)
                              : u != null && _c(e, o, u, s));
                  }
                switch (n) {
                  case "input":
                    (ws(e), Bp(e, r, !1));
                    break;
                  case "textarea":
                    (ws(e), _p(e));
                    break;
                  case "option":
                    r.value != null &&
                      e.setAttribute("value", "" + Ln(r.value));
                    break;
                  case "select":
                    ((e.multiple = !!r.multiple),
                      (o = r.value),
                      o != null
                        ? Gr(e, !!r.multiple, o, !1)
                        : r.defaultValue != null &&
                          Gr(e, !!r.multiple, r.defaultValue, !0));
                    break;
                  default:
                    typeof i.onClick == "function" && (e.onclick = pa);
                }
                switch (n) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    r = !!r.autoFocus;
                    break e;
                  case "img":
                    r = !0;
                    break e;
                  default:
                    r = !1;
                }
              }
              r && (t.flags |= 4);
            }
            t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
          }
          return (Ne(t), null);
        case 6:
          if (e && t.stateNode != null) Dh(e, t, e.memoizedProps, r);
          else {
            if (typeof r != "string" && t.stateNode === null)
              throw Error(T(166));
            if (((n = Gn(Mo.current)), Gn(zt.current), _s(t))) {
              if (
                ((r = t.stateNode),
                (n = t.memoizedProps),
                (r[It] = t),
                (o = r.nodeValue !== n) && ((e = Be), e !== null))
              )
                switch (e.tag) {
                  case 3:
                    Ws(r.nodeValue, n, (e.mode & 1) !== 0);
                    break;
                  case 5:
                    e.memoizedProps.suppressHydrationWarning !== !0 &&
                      Ws(r.nodeValue, n, (e.mode & 1) !== 0);
                }
              o && (t.flags |= 4);
            } else
              ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
                (r[It] = t),
                (t.stateNode = r));
          }
          return (Ne(t), null);
        case 13:
          if (
            (_(H),
            (r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (G && Fe !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
              (BM(), qr(), (t.flags |= 98560), (o = !1));
            else if (((o = _s(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!o) throw Error(T(318));
                if (
                  ((o = t.memoizedState),
                  (o = o !== null ? o.dehydrated : null),
                  !o)
                )
                  throw Error(T(317));
                o[It] = t;
              } else
                (qr(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (Ne(t), (o = !1));
            } else (ht !== null && (Fc(ht), (ht = null)), (o = !0));
            if (!o) return t.flags & 65536 ? t : null;
          }
          return (t.flags & 128) !== 0
            ? ((t.lanes = n), t)
            : ((r = r !== null),
              r !== (e !== null && e.memoizedState !== null) &&
                r &&
                ((t.child.flags |= 8192),
                (t.mode & 1) !== 0 &&
                  (e === null || (H.current & 1) !== 0
                    ? ae === 0 && (ae = 3)
                    : If())),
              t.updateQueue !== null && (t.flags |= 4),
              Ne(t),
              null);
        case 4:
          return (
            ti(),
            Oc(e, t),
            e === null && co(t.stateNode.containerInfo),
            Ne(t),
            null
          );
        case 10:
          return (cf(t.type._context), Ne(t), null);
        case 17:
          return (Ve(t.type) && da(), Ne(t), null);
        case 19:
          if ((_(H), (o = t.memoizedState), o === null)) return (Ne(t), null);
          if (((r = (t.flags & 128) !== 0), (s = o.rendering), s === null))
            if (r) Qi(o, !1);
            else {
              if (ae !== 0 || (e !== null && (e.flags & 128) !== 0))
                for (e = t.child; e !== null;) {
                  if (((s = La(e)), s !== null)) {
                    for (
                      t.flags |= 128,
                        Qi(o, !1),
                        r = s.updateQueue,
                        r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                        t.subtreeFlags = 0,
                        r = n,
                        n = t.child;
                      n !== null;
                    )
                      ((o = n),
                        (e = r),
                        (o.flags &= 14680066),
                        (s = o.alternate),
                        s === null
                          ? ((o.childLanes = 0),
                            (o.lanes = e),
                            (o.child = null),
                            (o.subtreeFlags = 0),
                            (o.memoizedProps = null),
                            (o.memoizedState = null),
                            (o.updateQueue = null),
                            (o.dependencies = null),
                            (o.stateNode = null))
                          : ((o.childLanes = s.childLanes),
                            (o.lanes = s.lanes),
                            (o.child = s.child),
                            (o.subtreeFlags = 0),
                            (o.deletions = null),
                            (o.memoizedProps = s.memoizedProps),
                            (o.memoizedState = s.memoizedState),
                            (o.updateQueue = s.updateQueue),
                            (o.type = s.type),
                            (e = s.dependencies),
                            (o.dependencies =
                              e === null
                                ? null
                                : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext,
                                  })),
                        (n = n.sibling));
                    return (F(H, (H.current & 1) | 2), t.child);
                  }
                  e = e.sibling;
                }
              o.tail !== null &&
                ne() > ri &&
                ((t.flags |= 128), (r = !0), Qi(o, !1), (t.lanes = 4194304));
            }
          else {
            if (!r)
              if (((e = La(s)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (r = !0),
                  (n = e.updateQueue),
                  n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                  Qi(o, !0),
                  o.tail === null &&
                    o.tailMode === "hidden" &&
                    !s.alternate &&
                    !G)
                )
                  return (Ne(t), null);
              } else
                2 * ne() - o.renderingStartTime > ri &&
                  n !== 1073741824 &&
                  ((t.flags |= 128), (r = !0), Qi(o, !1), (t.lanes = 4194304));
            o.isBackwards
              ? ((s.sibling = t.child), (t.child = s))
              : ((n = o.last),
                n !== null ? (n.sibling = s) : (t.child = s),
                (o.last = s));
          }
          return o.tail !== null
            ? ((t = o.tail),
              (o.rendering = t),
              (o.tail = t.sibling),
              (o.renderingStartTime = ne()),
              (t.sibling = null),
              (n = H.current),
              F(H, r ? (n & 1) | 2 : n & 1),
              t)
            : (Ne(t), null);
        case 22:
        case 23:
          return (
            vf(),
            (r = t.memoizedState !== null),
            e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r && (t.mode & 1) !== 0
              ? (Qe & 1073741824) !== 0 &&
                (Ne(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : Ne(t),
            null
          );
        case 24:
          return null;
        case 25:
          return null;
      }
      throw Error(T(156, t.tag));
    }
    function LL(e, t) {
      switch ((sf(t), t.tag)) {
        case 1:
          return (
            Ve(t.type) && da(),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            ti(),
            _(Ye),
            _(xe),
            Mf(),
            (e = t.flags),
            (e & 65536) !== 0 && (e & 128) === 0
              ? ((t.flags = (e & -65537) | 128), t)
              : null
          );
        case 5:
          return (df(t), null);
        case 13:
          if (
            (_(H), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(T(340));
            qr();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (_(H), null);
        case 4:
          return (ti(), null);
        case 10:
          return (cf(t.type._context), null);
        case 22:
        case 23:
          return (vf(), null);
        case 24:
          return null;
        default:
          return null;
      }
    }
    var Hs = !1,
      Le = !1,
      xL = typeof WeakSet == "function" ? WeakSet : Set,
      E = null;
    function Wr(e, t) {
      var n = e.ref;
      if (n !== null)
        if (typeof n == "function")
          try {
            n(null);
          } catch (r) {
            ee(e, t, r);
          }
        else n.current = null;
    }
    function kc(e, t, n) {
      try {
        n();
      } catch (r) {
        ee(e, t, r);
      }
    }
    var kd = !1;
    function TL(e, t) {
      if (((yc = ca), (e = zM()), rf(e))) {
        if ("selectionStart" in e)
          var n = { start: e.selectionStart, end: e.selectionEnd };
        else
          e: {
            n = ((n = e.ownerDocument) && n.defaultView) || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
              n = r.anchorNode;
              var i = r.anchorOffset,
                o = r.focusNode;
              r = r.focusOffset;
              try {
                (n.nodeType, o.nodeType);
              } catch {
                n = null;
                break e;
              }
              var s = 0,
                a = -1,
                u = -1,
                l = 0,
                c = 0,
                f = e,
                m = null;
              t: for (;;) {
                for (
                  var y;
                  f !== n || (i !== 0 && f.nodeType !== 3) || (a = s + i),
                    f !== o || (r !== 0 && f.nodeType !== 3) || (u = s + r),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (y = f.firstChild) !== null;
                )
                  ((m = f), (f = y));
                for (;;) {
                  if (f === e) break t;
                  if (
                    (m === n && ++l === i && (a = s),
                    m === o && ++c === r && (u = s),
                    (y = f.nextSibling) !== null)
                  )
                    break;
                  ((f = m), (m = f.parentNode));
                }
                f = y;
              }
              n = a === -1 || u === -1 ? null : { start: a, end: u };
            } else n = null;
          }
        n = n || { start: 0, end: 0 };
      } else n = null;
      for (
        gc = { focusedElem: e, selectionRange: n }, ca = !1, E = t;
        E !== null;
      )
        if (
          ((t = E), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
        )
          ((e.return = t), (E = e));
        else
          for (; E !== null;) {
            t = E;
            try {
              var h = t.alternate;
              if ((t.flags & 1024) !== 0)
                switch (t.tag) {
                  case 0:
                  case 11:
                  case 15:
                    break;
                  case 1:
                    if (h !== null) {
                      var g = h.memoizedProps,
                        N = h.memoizedState,
                        d = t.stateNode,
                        p = d.getSnapshotBeforeUpdate(
                          t.elementType === t.type ? g : dt(t.type, g),
                          N,
                        );
                      d.__reactInternalSnapshotBeforeUpdate = p;
                    }
                    break;
                  case 3:
                    var M = t.stateNode.containerInfo;
                    M.nodeType === 1
                      ? (M.textContent = "")
                      : M.nodeType === 9 &&
                        M.documentElement &&
                        M.removeChild(M.documentElement);
                    break;
                  case 5:
                  case 6:
                  case 4:
                  case 17:
                    break;
                  default:
                    throw Error(T(163));
                }
            } catch (j) {
              ee(t, t.return, j);
            }
            if (((e = t.sibling), e !== null)) {
              ((e.return = t.return), (E = e));
              break;
            }
            E = t.return;
          }
      return ((h = kd), (kd = !1), h);
    }
    function qi(e, t, n) {
      var r = t.updateQueue;
      if (((r = r !== null ? r.lastEffect : null), r !== null)) {
        var i = (r = r.next);
        do {
          if ((i.tag & e) === e) {
            var o = i.destroy;
            ((i.destroy = void 0), o !== void 0 && kc(t, n, o));
          }
          i = i.next;
        } while (i !== r);
      }
    }
    function Va(e, t) {
      if (
        ((t = t.updateQueue),
        (t = t !== null ? t.lastEffect : null),
        t !== null)
      ) {
        var n = (t = t.next);
        do {
          if ((n.tag & e) === e) {
            var r = n.create;
            n.destroy = r();
          }
          n = n.next;
        } while (n !== t);
      }
    }
    function Pc(e) {
      var t = e.ref;
      if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
          case 5:
            e = n;
            break;
          default:
            e = n;
        }
        typeof t == "function" ? t(e) : (t.current = e);
      }
    }
    function Sh(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), Sh(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 &&
          ((t = e.stateNode),
          t !== null &&
            (delete t[It],
            delete t[mo],
            delete t[Lc],
            delete t[oL],
            delete t[sL])),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    function vh(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 4;
    }
    function Pd(e) {
      e: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || vh(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Yc(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode),
          t
            ? n.nodeType === 8
              ? n.parentNode.insertBefore(e, t)
              : n.insertBefore(e, t)
            : (n.nodeType === 8
                ? ((t = n.parentNode), t.insertBefore(e, n))
                : ((t = n), t.appendChild(e)),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = pa)));
      else if (r !== 4 && ((e = e.child), e !== null))
        for (Yc(e, t, n), e = e.sibling; e !== null;)
          (Yc(e, t, n), (e = e.sibling));
    }
    function Vc(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
      else if (r !== 4 && ((e = e.child), e !== null))
        for (Vc(e, t, n), e = e.sibling; e !== null;)
          (Vc(e, t, n), (e = e.sibling));
    }
    var de = null,
      Mt = !1;
    function sn(e, t, n) {
      for (n = n.child; n !== null;) (Ih(e, t, n), (n = n.sibling));
    }
    function Ih(e, t, n) {
      if (Et && typeof Et.onCommitFiberUnmount == "function")
        try {
          Et.onCommitFiberUnmount(za, n);
        } catch {}
      switch (n.tag) {
        case 5:
          Le || Wr(n, t);
        case 6:
          var r = de,
            i = Mt;
          ((de = null),
            sn(e, t, n),
            (de = r),
            (Mt = i),
            de !== null &&
              (Mt
                ? ((e = de),
                  (n = n.stateNode),
                  e.nodeType === 8
                    ? e.parentNode.removeChild(n)
                    : e.removeChild(n))
                : de.removeChild(n.stateNode)));
          break;
        case 18:
          de !== null &&
            (Mt
              ? ((e = de),
                (n = n.stateNode),
                e.nodeType === 8
                  ? Ql(e.parentNode, n)
                  : e.nodeType === 1 && Ql(e, n),
                ao(e))
              : Ql(de, n.stateNode));
          break;
        case 4:
          ((r = de),
            (i = Mt),
            (de = n.stateNode.containerInfo),
            (Mt = !0),
            sn(e, t, n),
            (de = r),
            (Mt = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            !Le &&
            ((r = n.updateQueue),
            r !== null && ((r = r.lastEffect), r !== null))
          ) {
            i = r = r.next;
            do {
              var o = i,
                s = o.destroy;
              ((o = o.tag),
                s !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && kc(n, t, s),
                (i = i.next));
            } while (i !== r);
          }
          sn(e, t, n);
          break;
        case 1:
          if (
            !Le &&
            (Wr(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == "function")
          )
            try {
              ((r.props = n.memoizedProps),
                (r.state = n.memoizedState),
                r.componentWillUnmount());
            } catch (a) {
              ee(n, t, a);
            }
          sn(e, t, n);
          break;
        case 21:
          sn(e, t, n);
          break;
        case 22:
          n.mode & 1
            ? ((Le = (r = Le) || n.memoizedState !== null),
              sn(e, t, n),
              (Le = r))
            : sn(e, t, n);
          break;
        default:
          sn(e, t, n);
      }
    }
    function Yd(e) {
      var t = e.updateQueue;
      if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        (n === null && (n = e.stateNode = new xL()),
          t.forEach(function (r) {
            var i = CL.bind(null, e, r);
            n.has(r) || (n.add(r), r.then(i, i));
          }));
      }
    }
    function pt(e, t) {
      var n = t.deletions;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          try {
            var o = e,
              s = t,
              a = s;
            e: for (; a !== null;) {
              switch (a.tag) {
                case 5:
                  ((de = a.stateNode), (Mt = !1));
                  break e;
                case 3:
                  ((de = a.stateNode.containerInfo), (Mt = !0));
                  break e;
                case 4:
                  ((de = a.stateNode.containerInfo), (Mt = !0));
                  break e;
              }
              a = a.return;
            }
            if (de === null) throw Error(T(160));
            (Ih(o, s, i), (de = null), (Mt = !1));
            var u = i.alternate;
            (u !== null && (u.return = null), (i.return = null));
          } catch (l) {
            ee(i, t, l);
          }
        }
      if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null;) (Eh(t, e), (t = t.sibling));
    }
    function Eh(e, t) {
      var n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if ((pt(t, e), St(e), r & 4)) {
            try {
              (qi(3, e, e.return), Va(3, e));
            } catch (g) {
              ee(e, e.return, g);
            }
            try {
              qi(5, e, e.return);
            } catch (g) {
              ee(e, e.return, g);
            }
          }
          break;
        case 1:
          (pt(t, e), St(e), r & 512 && n !== null && Wr(n, n.return));
          break;
        case 5:
          if (
            (pt(t, e),
            St(e),
            r & 512 && n !== null && Wr(n, n.return),
            e.flags & 32)
          ) {
            var i = e.stateNode;
            try {
              ro(i, "");
            } catch (g) {
              ee(e, e.return, g);
            }
          }
          if (r & 4 && ((i = e.stateNode), i != null)) {
            var o = e.memoizedProps,
              s = n !== null ? n.memoizedProps : o,
              a = e.type,
              u = e.updateQueue;
            if (((e.updateQueue = null), u !== null))
              try {
                (a === "input" &&
                  o.type === "radio" &&
                  o.name != null &&
                  $d(i, o),
                  ac(a, s));
                var l = ac(a, o);
                for (s = 0; s < u.length; s += 2) {
                  var c = u[s],
                    f = u[s + 1];
                  c === "style"
                    ? tM(i, f)
                    : c === "dangerouslySetInnerHTML"
                      ? qd(i, f)
                      : c === "children"
                        ? ro(i, f)
                        : _c(i, c, f, l);
                }
                switch (a) {
                  case "input":
                    nc(i, o);
                    break;
                  case "textarea":
                    Xd(i, o);
                    break;
                  case "select":
                    var m = i._wrapperState.wasMultiple;
                    i._wrapperState.wasMultiple = !!o.multiple;
                    var y = o.value;
                    y != null
                      ? Gr(i, !!o.multiple, y, !1)
                      : m !== !!o.multiple &&
                        (o.defaultValue != null
                          ? Gr(i, !!o.multiple, o.defaultValue, !0)
                          : Gr(i, !!o.multiple, o.multiple ? [] : "", !1));
                }
                i[mo] = o;
              } catch (g) {
                ee(e, e.return, g);
              }
          }
          break;
        case 6:
          if ((pt(t, e), St(e), r & 4)) {
            if (e.stateNode === null) throw Error(T(162));
            ((i = e.stateNode), (o = e.memoizedProps));
            try {
              i.nodeValue = o;
            } catch (g) {
              ee(e, e.return, g);
            }
          }
          break;
        case 3:
          if (
            (pt(t, e),
            St(e),
            r & 4 && n !== null && n.memoizedState.isDehydrated)
          )
            try {
              ao(t.containerInfo);
            } catch (g) {
              ee(e, e.return, g);
            }
          break;
        case 4:
          (pt(t, e), St(e));
          break;
        case 13:
          (pt(t, e),
            St(e),
            (i = e.child),
            i.flags & 8192 &&
              ((o = i.memoizedState !== null),
              (i.stateNode.isHidden = o),
              !o ||
                (i.alternate !== null && i.alternate.memoizedState !== null) ||
                (Df = ne())),
            r & 4 && Yd(e));
          break;
        case 22:
          if (
            ((c = n !== null && n.memoizedState !== null),
            e.mode & 1 ? ((Le = (l = Le) || c), pt(t, e), (Le = l)) : pt(t, e),
            St(e),
            r & 8192)
          ) {
            if (
              ((l = e.memoizedState !== null),
              (e.stateNode.isHidden = l) && !c && (e.mode & 1) !== 0)
            )
              for (E = e, c = e.child; c !== null;) {
                for (f = E = c; E !== null;) {
                  switch (((m = E), (y = m.child), m.tag)) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      qi(4, m, m.return);
                      break;
                    case 1:
                      Wr(m, m.return);
                      var h = m.stateNode;
                      if (typeof h.componentWillUnmount == "function") {
                        ((r = m), (n = m.return));
                        try {
                          ((t = r),
                            (h.props = t.memoizedProps),
                            (h.state = t.memoizedState),
                            h.componentWillUnmount());
                        } catch (g) {
                          ee(r, n, g);
                        }
                      }
                      break;
                    case 5:
                      Wr(m, m.return);
                      break;
                    case 22:
                      if (m.memoizedState !== null) {
                        Ud(f);
                        continue;
                      }
                  }
                  y !== null ? ((y.return = m), (E = y)) : Ud(f);
                }
                c = c.sibling;
              }
            e: for (c = null, f = e; ;) {
              if (f.tag === 5) {
                if (c === null) {
                  c = f;
                  try {
                    ((i = f.stateNode),
                      l
                        ? ((o = i.style),
                          typeof o.setProperty == "function"
                            ? o.setProperty("display", "none", "important")
                            : (o.display = "none"))
                        : ((a = f.stateNode),
                          (u = f.memoizedProps.style),
                          (s =
                            u != null && u.hasOwnProperty("display")
                              ? u.display
                              : null),
                          (a.style.display = eM("display", s))));
                  } catch (g) {
                    ee(e, e.return, g);
                  }
                }
              } else if (f.tag === 6) {
                if (c === null)
                  try {
                    f.stateNode.nodeValue = l ? "" : f.memoizedProps;
                  } catch (g) {
                    ee(e, e.return, g);
                  }
              } else if (
                ((f.tag !== 22 && f.tag !== 23) ||
                  f.memoizedState === null ||
                  f === e) &&
                f.child !== null
              ) {
                ((f.child.return = f), (f = f.child));
                continue;
              }
              if (f === e) break e;
              for (; f.sibling === null;) {
                if (f.return === null || f.return === e) break e;
                (c === f && (c = null), (f = f.return));
              }
              (c === f && (c = null),
                (f.sibling.return = f.return),
                (f = f.sibling));
            }
          }
          break;
        case 19:
          (pt(t, e), St(e), r & 4 && Yd(e));
          break;
        case 21:
          break;
        default:
          (pt(t, e), St(e));
      }
    }
    function St(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          e: {
            for (var n = e.return; n !== null;) {
              if (vh(n)) {
                var r = n;
                break e;
              }
              n = n.return;
            }
            throw Error(T(160));
          }
          switch (r.tag) {
            case 5:
              var i = r.stateNode;
              r.flags & 32 && (ro(i, ""), (r.flags &= -33));
              var o = Pd(e);
              Vc(e, o, i);
              break;
            case 3:
            case 4:
              var s = r.stateNode.containerInfo,
                a = Pd(e);
              Yc(e, a, s);
              break;
            default:
              throw Error(T(161));
          }
        } catch (u) {
          ee(e, e.return, u);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function DL(e, t, n) {
      ((E = e), zh(e, t, n));
    }
    function zh(e, t, n) {
      for (var r = (e.mode & 1) !== 0; E !== null;) {
        var i = E,
          o = i.child;
        if (i.tag === 22 && r) {
          var s = i.memoizedState !== null || Hs;
          if (!s) {
            var a = i.alternate,
              u = (a !== null && a.memoizedState !== null) || Le;
            a = Hs;
            var l = Le;
            if (((Hs = s), (Le = u) && !l))
              for (E = i; E !== null;)
                ((s = E),
                  (u = s.child),
                  s.tag === 22 && s.memoizedState !== null
                    ? Rd(i)
                    : u !== null
                      ? ((u.return = s), (E = u))
                      : Rd(i));
            for (; o !== null;) ((E = o), zh(o, t, n), (o = o.sibling));
            ((E = i), (Hs = a), (Le = l));
          }
          Vd(e, t, n);
        } else
          (i.subtreeFlags & 8772) !== 0 && o !== null
            ? ((o.return = i), (E = o))
            : Vd(e, t, n);
      }
    }
    function Vd(e) {
      for (; E !== null;) {
        var t = E;
        if ((t.flags & 8772) !== 0) {
          var n = t.alternate;
          try {
            if ((t.flags & 8772) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  Le || Va(5, t);
                  break;
                case 1:
                  var r = t.stateNode;
                  if (t.flags & 4 && !Le)
                    if (n === null) r.componentDidMount();
                    else {
                      var i =
                        t.elementType === t.type
                          ? n.memoizedProps
                          : dt(t.type, n.memoizedProps);
                      r.componentDidUpdate(
                        i,
                        n.memoizedState,
                        r.__reactInternalSnapshotBeforeUpdate,
                      );
                    }
                  var o = t.updateQueue;
                  o !== null && Ld(t, o, r);
                  break;
                case 3:
                  var s = t.updateQueue;
                  if (s !== null) {
                    if (((n = null), t.child !== null))
                      switch (t.child.tag) {
                        case 5:
                          n = t.child.stateNode;
                          break;
                        case 1:
                          n = t.child.stateNode;
                      }
                    Ld(t, s, n);
                  }
                  break;
                case 5:
                  var a = t.stateNode;
                  if (n === null && t.flags & 4) {
                    n = a;
                    var u = t.memoizedProps;
                    switch (t.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        u.autoFocus && n.focus();
                        break;
                      case "img":
                        u.src && (n.src = u.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (t.memoizedState === null) {
                    var l = t.alternate;
                    if (l !== null) {
                      var c = l.memoizedState;
                      if (c !== null) {
                        var f = c.dehydrated;
                        f !== null && ao(f);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(T(163));
              }
            Le || (t.flags & 512 && Pc(t));
          } catch (m) {
            ee(t, t.return, m);
          }
        }
        if (t === e) {
          E = null;
          break;
        }
        if (((n = t.sibling), n !== null)) {
          ((n.return = t.return), (E = n));
          break;
        }
        E = t.return;
      }
    }
    function Ud(e) {
      for (; E !== null;) {
        var t = E;
        if (t === e) {
          E = null;
          break;
        }
        var n = t.sibling;
        if (n !== null) {
          ((n.return = t.return), (E = n));
          break;
        }
        E = t.return;
      }
    }
    function Rd(e) {
      for (; E !== null;) {
        var t = E;
        try {
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              var n = t.return;
              try {
                Va(4, t);
              } catch (u) {
                ee(t, n, u);
              }
              break;
            case 1:
              var r = t.stateNode;
              if (typeof r.componentDidMount == "function") {
                var i = t.return;
                try {
                  r.componentDidMount();
                } catch (u) {
                  ee(t, i, u);
                }
              }
              var o = t.return;
              try {
                Pc(t);
              } catch (u) {
                ee(t, o, u);
              }
              break;
            case 5:
              var s = t.return;
              try {
                Pc(t);
              } catch (u) {
                ee(t, s, u);
              }
          }
        } catch (u) {
          ee(t, t.return, u);
        }
        if (t === e) {
          E = null;
          break;
        }
        var a = t.sibling;
        if (a !== null) {
          ((a.return = t.return), (E = a));
          break;
        }
        E = t.return;
      }
    }
    var SL = Math.ceil,
      Da = Zt.ReactCurrentDispatcher,
      xf = Zt.ReactCurrentOwner,
      tt = Zt.ReactCurrentBatchConfig,
      k = 0,
      me = null,
      ie = null,
      Me = 0,
      Qe = 0,
      _r = Dn(0),
      ae = 0,
      jo = null,
      Xn = 0,
      Ua = 0,
      Tf = 0,
      eo = null,
      ke = null,
      Df = 0,
      ri = 1 / 0,
      Vt = null,
      Sa = !1,
      Uc = null,
      gn = null,
      bs = !1,
      mn = null,
      va = 0,
      to = 0,
      Rc = null,
      na = -1,
      ra = 0;
    function ze() {
      return (k & 6) !== 0 ? ne() : na !== -1 ? na : (na = ne());
    }
    function jn(e) {
      return (e.mode & 1) === 0
        ? 1
        : (k & 2) !== 0 && Me !== 0
          ? Me & -Me
          : uL.transition !== null
            ? (ra === 0 && (ra = pM()), ra)
            : ((e = V),
              e !== 0 ||
                ((e = window.event), (e = e === void 0 ? 16 : NM(e.type))),
              e);
    }
    function gt(e, t, n, r) {
      if (50 < to) throw ((to = 0), (Rc = null), Error(T(185)));
      (No(e, n, r),
        ((k & 2) === 0 || e !== me) &&
          (e === me && ((k & 2) === 0 && (Ua |= n), ae === 4 && cn(e, Me)),
          Ue(e, r),
          n === 1 &&
            k === 0 &&
            (t.mode & 1) === 0 &&
            ((ri = ne() + 500), ka && Sn())));
    }
    function Ue(e, t) {
      var n = e.callbackNode;
      cN(e, t);
      var r = la(e, e === me ? Me : 0);
      if (r === 0)
        (n !== null && Hp(n),
          (e.callbackNode = null),
          (e.callbackPriority = 0));
      else if (((t = r & -r), e.callbackPriority !== t)) {
        if ((n != null && Hp(n), t === 1))
          (e.tag === 0 ? aL(Qd.bind(null, e)) : RM(Qd.bind(null, e)),
            rL(function () {
              (k & 6) === 0 && Sn();
            }),
            (n = null));
        else {
          switch (dM(r)) {
            case 1:
              n = Kc;
              break;
            case 4:
              n = fM;
              break;
            case 16:
              n = ua;
              break;
            case 536870912:
              n = mM;
              break;
            default:
              n = ua;
          }
          n = Vh(n, Ah.bind(null, e));
        }
        ((e.callbackPriority = t), (e.callbackNode = n));
      }
    }
    function Ah(e, t) {
      if (((na = -1), (ra = 0), (k & 6) !== 0)) throw Error(T(327));
      var n = e.callbackNode;
      if ($r() && e.callbackNode !== n) return null;
      var r = la(e, e === me ? Me : 0);
      if (r === 0) return null;
      if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Ia(e, r);
      else {
        t = r;
        var i = k;
        k |= 2;
        var o = Ch();
        (me !== e || Me !== t) && ((Vt = null), (ri = ne() + 500), Zn(e, t));
        do
          try {
            EL();
            break;
          } catch (a) {
            wh(e, a);
          }
        while (!0);
        (lf(),
          (Da.current = o),
          (k = i),
          ie !== null ? (t = 0) : ((me = null), (Me = 0), (t = ae)));
      }
      if (t !== 0) {
        if (
          (t === 2 && ((i = mc(e)), i !== 0 && ((r = i), (t = Qc(e, i)))),
          t === 1)
        )
          throw ((n = jo), Zn(e, 0), cn(e, r), Ue(e, ne()), n);
        if (t === 6) cn(e, r);
        else {
          if (
            ((i = e.current.alternate),
            (r & 30) === 0 &&
              !vL(i) &&
              ((t = Ia(e, r)),
              t === 2 && ((o = mc(e)), o !== 0 && ((r = o), (t = Qc(e, o)))),
              t === 1))
          )
            throw ((n = jo), Zn(e, 0), cn(e, r), Ue(e, ne()), n);
          switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
            case 0:
            case 1:
              throw Error(T(345));
            case 2:
              Bn(e, ke, Vt);
              break;
            case 3:
              if (
                (cn(e, r),
                (r & 130023424) === r && ((t = Df + 500 - ne()), 10 < t))
              ) {
                if (la(e, 0) !== 0) break;
                if (((i = e.suspendedLanes), (i & r) !== r)) {
                  (ze(), (e.pingedLanes |= e.suspendedLanes & i));
                  break;
                }
                e.timeoutHandle = Nc(Bn.bind(null, e, ke, Vt), t);
                break;
              }
              Bn(e, ke, Vt);
              break;
            case 4:
              if ((cn(e, r), (r & 4194240) === r)) break;
              for (t = e.eventTimes, i = -1; 0 < r;) {
                var s = 31 - yt(r);
                ((o = 1 << s), (s = t[s]), s > i && (i = s), (r &= ~o));
              }
              if (
                ((r = i),
                (r = ne() - r),
                (r =
                  (120 > r
                    ? 120
                    : 480 > r
                      ? 480
                      : 1080 > r
                        ? 1080
                        : 1920 > r
                          ? 1920
                          : 3e3 > r
                            ? 3e3
                            : 4320 > r
                              ? 4320
                              : 1960 * SL(r / 1960)) - r),
                10 < r)
              ) {
                e.timeoutHandle = Nc(Bn.bind(null, e, ke, Vt), r);
                break;
              }
              Bn(e, ke, Vt);
              break;
            case 5:
              Bn(e, ke, Vt);
              break;
            default:
              throw Error(T(329));
          }
        }
      }
      return (Ue(e, ne()), e.callbackNode === n ? Ah.bind(null, e) : null);
    }
    function Qc(e, t) {
      var n = eo;
      return (
        e.current.memoizedState.isDehydrated && (Zn(e, t).flags |= 256),
        (e = Ia(e, t)),
        e !== 2 && ((t = ke), (ke = n), t !== null && Fc(t)),
        e
      );
    }
    function Fc(e) {
      ke === null ? (ke = e) : ke.push.apply(ke, e);
    }
    function vL(e) {
      for (var t = e; ;) {
        if (t.flags & 16384) {
          var n = t.updateQueue;
          if (n !== null && ((n = n.stores), n !== null))
            for (var r = 0; r < n.length; r++) {
              var i = n[r],
                o = i.getSnapshot;
              i = i.value;
              try {
                if (!jt(o(), i)) return !1;
              } catch {
                return !1;
              }
            }
        }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function cn(e, t) {
      for (
        t &= ~Tf,
          t &= ~Ua,
          e.suspendedLanes |= t,
          e.pingedLanes &= ~t,
          e = e.expirationTimes;
        0 < t;
      ) {
        var n = 31 - yt(t),
          r = 1 << n;
        ((e[n] = -1), (t &= ~r));
      }
    }
    function Qd(e) {
      if ((k & 6) !== 0) throw Error(T(327));
      $r();
      var t = la(e, 0);
      if ((t & 1) === 0) return (Ue(e, ne()), null);
      var n = Ia(e, t);
      if (e.tag !== 0 && n === 2) {
        var r = mc(e);
        r !== 0 && ((t = r), (n = Qc(e, r)));
      }
      if (n === 1) throw ((n = jo), Zn(e, 0), cn(e, t), Ue(e, ne()), n);
      if (n === 6) throw Error(T(345));
      return (
        (e.finishedWork = e.current.alternate),
        (e.finishedLanes = t),
        Bn(e, ke, Vt),
        Ue(e, ne()),
        null
      );
    }
    function Sf(e, t) {
      var n = k;
      k |= 1;
      try {
        return e(t);
      } finally {
        ((k = n), k === 0 && ((ri = ne() + 500), ka && Sn()));
      }
    }
    function Jn(e) {
      mn !== null && mn.tag === 0 && (k & 6) === 0 && $r();
      var t = k;
      k |= 1;
      var n = tt.transition,
        r = V;
      try {
        if (((tt.transition = null), (V = 1), e)) return e();
      } finally {
        ((V = r), (tt.transition = n), (k = t), (k & 6) === 0 && Sn());
      }
    }
    function vf() {
      ((Qe = _r.current), _(_r));
    }
    function Zn(e, t) {
      ((e.finishedWork = null), (e.finishedLanes = 0));
      var n = e.timeoutHandle;
      if ((n !== -1 && ((e.timeoutHandle = -1), nL(n)), ie !== null))
        for (n = ie.return; n !== null;) {
          var r = n;
          switch ((sf(r), r.tag)) {
            case 1:
              ((r = r.type.childContextTypes), r != null && da());
              break;
            case 3:
              (ti(), _(Ye), _(xe), Mf());
              break;
            case 5:
              df(r);
              break;
            case 4:
              ti();
              break;
            case 13:
              _(H);
              break;
            case 19:
              _(H);
              break;
            case 10:
              cf(r.type._context);
              break;
            case 22:
            case 23:
              vf();
          }
          n = n.return;
        }
      if (
        ((me = e),
        (ie = e = Nn(e.current, null)),
        (Me = Qe = t),
        (ae = 0),
        (jo = null),
        (Tf = Ua = Xn = 0),
        (ke = eo = null),
        _n !== null)
      ) {
        for (t = 0; t < _n.length; t++)
          if (((n = _n[t]), (r = n.interleaved), r !== null)) {
            n.interleaved = null;
            var i = r.next,
              o = n.pending;
            if (o !== null) {
              var s = o.next;
              ((o.next = i), (r.next = s));
            }
            n.pending = r;
          }
        _n = null;
      }
      return e;
    }
    function wh(e, t) {
      do {
        var n = ie;
        try {
          if ((lf(), (qs.current = Ta), xa)) {
            for (var r = b.memoizedState; r !== null;) {
              var i = r.queue;
              (i !== null && (i.pending = null), (r = r.next));
            }
            xa = !1;
          }
          if (
            (($n = 0),
            (fe = se = b = null),
            (Ji = !1),
            (ho = 0),
            (xf.current = null),
            n === null || n.return === null)
          ) {
            ((ae = 1), (jo = t), (ie = null));
            break;
          }
          e: {
            var o = e,
              s = n.return,
              a = n,
              u = t;
            if (
              ((t = Me),
              (a.flags |= 32768),
              u !== null && typeof u == "object" && typeof u.then == "function")
            ) {
              var l = u,
                c = a,
                f = c.tag;
              if ((c.mode & 1) === 0 && (f === 0 || f === 11 || f === 15)) {
                var m = c.alternate;
                m
                  ? ((c.updateQueue = m.updateQueue),
                    (c.memoizedState = m.memoizedState),
                    (c.lanes = m.lanes))
                  : ((c.updateQueue = null), (c.memoizedState = null));
              }
              var y = Id(s);
              if (y !== null) {
                ((y.flags &= -257),
                  Ed(y, s, a, o, t),
                  y.mode & 1 && vd(o, l, t),
                  (t = y),
                  (u = l));
                var h = t.updateQueue;
                if (h === null) {
                  var g = new Set();
                  (g.add(u), (t.updateQueue = g));
                } else h.add(u);
                break e;
              } else {
                if ((t & 1) === 0) {
                  (vd(o, l, t), If());
                  break e;
                }
                u = Error(T(426));
              }
            } else if (G && a.mode & 1) {
              var N = Id(s);
              if (N !== null) {
                ((N.flags & 65536) === 0 && (N.flags |= 256),
                  Ed(N, s, a, o, t),
                  af(ni(u, a)));
                break e;
              }
            }
            ((o = u = ni(u, a)),
              ae !== 4 && (ae = 2),
              eo === null ? (eo = [o]) : eo.push(o),
              (o = s));
            do {
              switch (o.tag) {
                case 3:
                  ((o.flags |= 65536), (t &= -t), (o.lanes |= t));
                  var d = dh(o, u, t);
                  Nd(o, d);
                  break e;
                case 1:
                  a = u;
                  var p = o.type,
                    M = o.stateNode;
                  if (
                    (o.flags & 128) === 0 &&
                    (typeof p.getDerivedStateFromError == "function" ||
                      (M !== null &&
                        typeof M.componentDidCatch == "function" &&
                        (gn === null || !gn.has(M))))
                  ) {
                    ((o.flags |= 65536), (t &= -t), (o.lanes |= t));
                    var j = Mh(o, a, t);
                    Nd(o, j);
                    break e;
                  }
              }
              o = o.return;
            } while (o !== null);
          }
          kh(n);
        } catch (L) {
          ((t = L), ie === n && n !== null && (ie = n = n.return));
          continue;
        }
        break;
      } while (!0);
    }
    function Ch() {
      var e = Da.current;
      return ((Da.current = Ta), e === null ? Ta : e);
    }
    function If() {
      ((ae === 0 || ae === 3 || ae === 2) && (ae = 4),
        me === null ||
          ((Xn & 268435455) === 0 && (Ua & 268435455) === 0) ||
          cn(me, Me));
    }
    function Ia(e, t) {
      var n = k;
      k |= 2;
      var r = Ch();
      (me !== e || Me !== t) && ((Vt = null), Zn(e, t));
      do
        try {
          IL();
          break;
        } catch (i) {
          wh(e, i);
        }
      while (!0);
      if ((lf(), (k = n), (Da.current = r), ie !== null)) throw Error(T(261));
      return ((me = null), (Me = 0), ae);
    }
    function IL() {
      for (; ie !== null;) Oh(ie);
    }
    function EL() {
      for (; ie !== null && !tN();) Oh(ie);
    }
    function Oh(e) {
      var t = Yh(e.alternate, e, Qe);
      ((e.memoizedProps = e.pendingProps),
        t === null ? kh(e) : (ie = t),
        (xf.current = null));
    }
    function kh(e) {
      var t = e;
      do {
        var n = t.alternate;
        if (((e = t.return), (t.flags & 32768) === 0)) {
          if (((n = NL(n, t, Qe)), n !== null)) {
            ie = n;
            return;
          }
        } else {
          if (((n = LL(n, t)), n !== null)) {
            ((n.flags &= 32767), (ie = n));
            return;
          }
          if (e !== null)
            ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
          else {
            ((ae = 6), (ie = null));
            return;
          }
        }
        if (((t = t.sibling), t !== null)) {
          ie = t;
          return;
        }
        ie = t = e;
      } while (t !== null);
      ae === 0 && (ae = 5);
    }
    function Bn(e, t, n) {
      var r = V,
        i = tt.transition;
      try {
        ((tt.transition = null), (V = 1), zL(e, t, n, r));
      } finally {
        ((tt.transition = i), (V = r));
      }
      return null;
    }
    function zL(e, t, n, r) {
      do $r();
      while (mn !== null);
      if ((k & 6) !== 0) throw Error(T(327));
      n = e.finishedWork;
      var i = e.finishedLanes;
      if (n === null) return null;
      if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
        throw Error(T(177));
      ((e.callbackNode = null), (e.callbackPriority = 0));
      var o = n.lanes | n.childLanes;
      if (
        (fN(e, o),
        e === me && ((ie = me = null), (Me = 0)),
        ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
          bs ||
          ((bs = !0),
          Vh(ua, function () {
            return ($r(), null);
          })),
        (o = (n.flags & 15990) !== 0),
        (n.subtreeFlags & 15990) !== 0 || o)
      ) {
        ((o = tt.transition), (tt.transition = null));
        var s = V;
        V = 1;
        var a = k;
        ((k |= 4),
          (xf.current = null),
          TL(e, n),
          Eh(n, e),
          XN(gc),
          (ca = !!yc),
          (gc = yc = null),
          (e.current = n),
          DL(n, e, i),
          nN(),
          (k = a),
          (V = s),
          (tt.transition = o));
      } else e.current = n;
      if (
        (bs && ((bs = !1), (mn = e), (va = i)),
        (o = e.pendingLanes),
        o === 0 && (gn = null),
        oN(n.stateNode, r),
        Ue(e, ne()),
        t !== null)
      )
        for (r = e.onRecoverableError, n = 0; n < t.length; n++)
          ((i = t[n]),
            r(i.value, { componentStack: i.stack, digest: i.digest }));
      if (Sa) throw ((Sa = !1), (e = Uc), (Uc = null), e);
      return (
        (va & 1) !== 0 && e.tag !== 0 && $r(),
        (o = e.pendingLanes),
        (o & 1) !== 0 ? (e === Rc ? to++ : ((to = 0), (Rc = e))) : (to = 0),
        Sn(),
        null
      );
    }
    function $r() {
      if (mn !== null) {
        var e = dM(va),
          t = tt.transition,
          n = V;
        try {
          if (((tt.transition = null), (V = 16 > e ? 16 : e), mn === null))
            var r = !1;
          else {
            if (((e = mn), (mn = null), (va = 0), (k & 6) !== 0))
              throw Error(T(331));
            var i = k;
            for (k |= 4, E = e.current; E !== null;) {
              var o = E,
                s = o.child;
              if ((E.flags & 16) !== 0) {
                var a = o.deletions;
                if (a !== null) {
                  for (var u = 0; u < a.length; u++) {
                    var l = a[u];
                    for (E = l; E !== null;) {
                      var c = E;
                      switch (c.tag) {
                        case 0:
                        case 11:
                        case 15:
                          qi(8, c, o);
                      }
                      var f = c.child;
                      if (f !== null) ((f.return = c), (E = f));
                      else
                        for (; E !== null;) {
                          c = E;
                          var m = c.sibling,
                            y = c.return;
                          if ((Sh(c), c === l)) {
                            E = null;
                            break;
                          }
                          if (m !== null) {
                            ((m.return = y), (E = m));
                            break;
                          }
                          E = y;
                        }
                    }
                  }
                  var h = o.alternate;
                  if (h !== null) {
                    var g = h.child;
                    if (g !== null) {
                      h.child = null;
                      do {
                        var N = g.sibling;
                        ((g.sibling = null), (g = N));
                      } while (g !== null);
                    }
                  }
                  E = o;
                }
              }
              if ((o.subtreeFlags & 2064) !== 0 && s !== null)
                ((s.return = o), (E = s));
              else
                e: for (; E !== null;) {
                  if (((o = E), (o.flags & 2048) !== 0))
                    switch (o.tag) {
                      case 0:
                      case 11:
                      case 15:
                        qi(9, o, o.return);
                    }
                  var d = o.sibling;
                  if (d !== null) {
                    ((d.return = o.return), (E = d));
                    break e;
                  }
                  E = o.return;
                }
            }
            var p = e.current;
            for (E = p; E !== null;) {
              s = E;
              var M = s.child;
              if ((s.subtreeFlags & 2064) !== 0 && M !== null)
                ((M.return = s), (E = M));
              else
                e: for (s = p; E !== null;) {
                  if (((a = E), (a.flags & 2048) !== 0))
                    try {
                      switch (a.tag) {
                        case 0:
                        case 11:
                        case 15:
                          Va(9, a);
                      }
                    } catch (L) {
                      ee(a, a.return, L);
                    }
                  if (a === s) {
                    E = null;
                    break e;
                  }
                  var j = a.sibling;
                  if (j !== null) {
                    ((j.return = a.return), (E = j));
                    break e;
                  }
                  E = a.return;
                }
            }
            if (
              ((k = i),
              Sn(),
              Et && typeof Et.onPostCommitFiberRoot == "function")
            )
              try {
                Et.onPostCommitFiberRoot(za, e);
              } catch {}
            r = !0;
          }
          return r;
        } finally {
          ((V = n), (tt.transition = t));
        }
      }
      return !1;
    }
    function Fd(e, t, n) {
      ((t = ni(n, t)),
        (t = dh(e, t, 1)),
        (e = yn(e, t, 1)),
        (t = ze()),
        e !== null && (No(e, 1, t), Ue(e, t)));
    }
    function ee(e, t, n) {
      if (e.tag === 3) Fd(e, e, n);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            Fd(t, e, n);
            break;
          } else if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == "function" ||
              (typeof r.componentDidCatch == "function" &&
                (gn === null || !gn.has(r)))
            ) {
              ((e = ni(n, e)),
                (e = Mh(t, e, 1)),
                (t = yn(t, e, 1)),
                (e = ze()),
                t !== null && (No(t, 1, e), Ue(t, e)));
              break;
            }
          }
          t = t.return;
        }
    }
    function AL(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (t = ze()),
        (e.pingedLanes |= e.suspendedLanes & n),
        me === e &&
          (Me & n) === n &&
          (ae === 4 || (ae === 3 && (Me & 130023424) === Me && 500 > ne() - Df)
            ? Zn(e, 0)
            : (Tf |= n)),
        Ue(e, t));
    }
    function Ph(e, t) {
      t === 0 &&
        ((e.mode & 1) === 0
          ? (t = 1)
          : ((t = ks), (ks <<= 1), (ks & 130023424) === 0 && (ks = 4194304)));
      var n = ze();
      ((e = _t(e, t)), e !== null && (No(e, t, n), Ue(e, n)));
    }
    function wL(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), Ph(e, n));
    }
    function CL(e, t) {
      var n = 0;
      switch (e.tag) {
        case 13:
          var r = e.stateNode,
            i = e.memoizedState;
          i !== null && (n = i.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        default:
          throw Error(T(314));
      }
      (r !== null && r.delete(t), Ph(e, n));
    }
    var Yh;
    Yh = function (e, t, n) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Ye.current) Pe = !0;
        else {
          if ((e.lanes & n) === 0 && (t.flags & 128) === 0)
            return ((Pe = !1), jL(e, t, n));
          Pe = (e.flags & 131072) !== 0;
        }
      else ((Pe = !1), G && (t.flags & 1048576) !== 0 && QM(t, ya, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 2:
          var r = t.type;
          (ta(e, t), (e = t.pendingProps));
          var i = Jr(t, xe.current);
          (Kr(t, n), (i = yf(null, t, r, e, i, n)));
          var o = gf();
          return (
            (t.flags |= 1),
            typeof i == "object" &&
            i !== null &&
            typeof i.render == "function" &&
            i.$$typeof === void 0
              ? ((t.tag = 1),
                (t.memoizedState = null),
                (t.updateQueue = null),
                Ve(r) ? ((o = !0), Ma(t)) : (o = !1),
                (t.memoizedState =
                  i.state !== null && i.state !== void 0 ? i.state : null),
                mf(t),
                (i.updater = Ya),
                (t.stateNode = i),
                (i._reactInternals = t),
                Ic(t, r, e, n),
                (t = Ac(null, t, r, !0, o, n)))
              : ((t.tag = 0),
                G && o && of(t),
                Ee(null, t, i, n),
                (t = t.child)),
            t
          );
        case 16:
          r = t.elementType;
          e: {
            switch (
              (ta(e, t),
              (e = t.pendingProps),
              (i = r._init),
              (r = i(r._payload)),
              (t.type = r),
              (i = t.tag = kL(r)),
              (e = dt(r, e)),
              i)
            ) {
              case 0:
                t = zc(null, t, r, e, n);
                break e;
              case 1:
                t = wd(null, t, r, e, n);
                break e;
              case 11:
                t = zd(null, t, r, e, n);
                break e;
              case 14:
                t = Ad(null, t, r, dt(r.type, e), n);
                break e;
            }
            throw Error(T(306, r, ""));
          }
          return t;
        case 0:
          return (
            (r = t.type),
            (i = t.pendingProps),
            (i = t.elementType === r ? i : dt(r, i)),
            zc(e, t, r, i, n)
          );
        case 1:
          return (
            (r = t.type),
            (i = t.pendingProps),
            (i = t.elementType === r ? i : dt(r, i)),
            wd(e, t, r, i, n)
          );
        case 3:
          e: {
            if ((jh(t), e === null)) throw Error(T(387));
            ((r = t.pendingProps),
              (o = t.memoizedState),
              (i = o.element),
              ZM(e, t),
              Na(t, r, null, n));
            var s = t.memoizedState;
            if (((r = s.element), o.isDehydrated))
              if (
                ((o = {
                  element: r,
                  isDehydrated: !1,
                  cache: s.cache,
                  pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                  transitions: s.transitions,
                }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                ((i = ni(Error(T(423)), t)), (t = Cd(e, t, r, n, i)));
                break e;
              } else if (r !== i) {
                ((i = ni(Error(T(424)), t)), (t = Cd(e, t, r, n, i)));
                break e;
              } else
                for (
                  Fe = hn(t.stateNode.containerInfo.firstChild),
                    Be = t,
                    G = !0,
                    ht = null,
                    n = _M(t, null, r, n),
                    t.child = n;
                  n;
                )
                  ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
            else {
              if ((qr(), r === i)) {
                t = Gt(e, t, n);
                break e;
              }
              Ee(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 5:
          return (
            HM(t),
            e === null && Dc(t),
            (r = t.type),
            (i = t.pendingProps),
            (o = e !== null ? e.memoizedProps : null),
            (s = i.children),
            jc(r, i) ? (s = null) : o !== null && jc(r, o) && (t.flags |= 32),
            gh(e, t),
            Ee(e, t, s, n),
            t.child
          );
        case 6:
          return (e === null && Dc(t), null);
        case 13:
          return Nh(e, t, n);
        case 4:
          return (
            pf(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = ei(t, null, r, n)) : Ee(e, t, r, n),
            t.child
          );
        case 11:
          return (
            (r = t.type),
            (i = t.pendingProps),
            (i = t.elementType === r ? i : dt(r, i)),
            zd(e, t, r, i, n)
          );
        case 7:
          return (Ee(e, t, t.pendingProps, n), t.child);
        case 8:
          return (Ee(e, t, t.pendingProps.children, n), t.child);
        case 12:
          return (Ee(e, t, t.pendingProps.children, n), t.child);
        case 10:
          e: {
            if (
              ((r = t.type._context),
              (i = t.pendingProps),
              (o = t.memoizedProps),
              (s = i.value),
              F(ga, r._currentValue),
              (r._currentValue = s),
              o !== null)
            )
              if (jt(o.value, s)) {
                if (o.children === i.children && !Ye.current) {
                  t = Gt(e, t, n);
                  break e;
                }
              } else
                for (o = t.child, o !== null && (o.return = t); o !== null;) {
                  var a = o.dependencies;
                  if (a !== null) {
                    s = o.child;
                    for (var u = a.firstContext; u !== null;) {
                      if (u.context === r) {
                        if (o.tag === 1) {
                          ((u = Ft(-1, n & -n)), (u.tag = 2));
                          var l = o.updateQueue;
                          if (l !== null) {
                            l = l.shared;
                            var c = l.pending;
                            (c === null
                              ? (u.next = u)
                              : ((u.next = c.next), (c.next = u)),
                              (l.pending = u));
                          }
                        }
                        ((o.lanes |= n),
                          (u = o.alternate),
                          u !== null && (u.lanes |= n),
                          Sc(o.return, n, t),
                          (a.lanes |= n));
                        break;
                      }
                      u = u.next;
                    }
                  } else if (o.tag === 10)
                    s = o.type === t.type ? null : o.child;
                  else if (o.tag === 18) {
                    if (((s = o.return), s === null)) throw Error(T(341));
                    ((s.lanes |= n),
                      (a = s.alternate),
                      a !== null && (a.lanes |= n),
                      Sc(s, n, t),
                      (s = o.sibling));
                  } else s = o.child;
                  if (s !== null) s.return = o;
                  else
                    for (s = o; s !== null;) {
                      if (s === t) {
                        s = null;
                        break;
                      }
                      if (((o = s.sibling), o !== null)) {
                        ((o.return = s.return), (s = o));
                        break;
                      }
                      s = s.return;
                    }
                  o = s;
                }
            (Ee(e, t, i.children, n), (t = t.child));
          }
          return t;
        case 9:
          return (
            (i = t.type),
            (r = t.pendingProps.children),
            Kr(t, n),
            (i = nt(i)),
            (r = r(i)),
            (t.flags |= 1),
            Ee(e, t, r, n),
            t.child
          );
        case 14:
          return (
            (r = t.type),
            (i = dt(r, t.pendingProps)),
            (i = dt(r.type, i)),
            Ad(e, t, r, i, n)
          );
        case 15:
          return hh(e, t, t.type, t.pendingProps, n);
        case 17:
          return (
            (r = t.type),
            (i = t.pendingProps),
            (i = t.elementType === r ? i : dt(r, i)),
            ta(e, t),
            (t.tag = 1),
            Ve(r) ? ((e = !0), Ma(t)) : (e = !1),
            Kr(t, n),
            ph(t, r, i),
            Ic(t, r, i, n),
            Ac(null, t, r, !0, e, n)
          );
        case 19:
          return Lh(e, t, n);
        case 22:
          return yh(e, t, n);
      }
      throw Error(T(156, t.tag));
    };
    function Vh(e, t) {
      return cM(e, t);
    }
    function OL(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function et(e, t, n, r) {
      return new OL(e, t, n, r);
    }
    function Ef(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function kL(e) {
      if (typeof e == "function") return Ef(e) ? 1 : 0;
      if (e != null) {
        if (((e = e.$$typeof), e === Zc)) return 11;
        if (e === Hc) return 14;
      }
      return 2;
    }
    function Nn(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = et(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 14680064),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        n
      );
    }
    function ia(e, t, n, r, i, o) {
      var s = 2;
      if (((r = e), typeof e == "function")) Ef(e) && (s = 1);
      else if (typeof e == "string") s = 5;
      else
        e: switch (e) {
          case kr:
            return Hn(n.children, i, o, t);
          case Gc:
            ((s = 8), (i |= 8));
            break;
          case Xl:
            return (
              (e = et(12, n, t, i | 2)),
              (e.elementType = Xl),
              (e.lanes = o),
              e
            );
          case Jl:
            return (
              (e = et(13, n, t, i)),
              (e.elementType = Jl),
              (e.lanes = o),
              e
            );
          case ql:
            return (
              (e = et(19, n, t, i)),
              (e.elementType = ql),
              (e.lanes = o),
              e
            );
          case Hd:
            return Ra(n, i, o, t);
          default:
            if (typeof e == "object" && e !== null)
              switch (e.$$typeof) {
                case Gd:
                  s = 10;
                  break e;
                case Zd:
                  s = 9;
                  break e;
                case Zc:
                  s = 11;
                  break e;
                case Hc:
                  s = 14;
                  break e;
                case an:
                  ((s = 16), (r = null));
                  break e;
              }
            throw Error(T(130, e == null ? e : typeof e, ""));
        }
      return (
        (t = et(s, n, t, i)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function Hn(e, t, n, r) {
      return ((e = et(7, e, r, t)), (e.lanes = n), e);
    }
    function Ra(e, t, n, r) {
      return (
        (e = et(22, e, r, t)),
        (e.elementType = Hd),
        (e.lanes = n),
        (e.stateNode = { isHidden: !1 }),
        e
      );
    }
    function bl(e, t, n) {
      return ((e = et(6, e, null, t)), (e.lanes = n), e);
    }
    function Kl(e, t, n) {
      return (
        (t = et(4, e.children !== null ? e.children : [], e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    function PL(e, t, n, r, i) {
      ((this.tag = t),
        (this.containerInfo = e),
        (this.finishedWork =
          this.pingCache =
          this.current =
          this.pendingChildren =
            null),
        (this.timeoutHandle = -1),
        (this.callbackNode = this.pendingContext = this.context = null),
        (this.callbackPriority = 0),
        (this.eventTimes = Cl(0)),
        (this.expirationTimes = Cl(-1)),
        (this.entangledLanes =
          this.finishedLanes =
          this.mutableReadLanes =
          this.expiredLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = Cl(0)),
        (this.identifierPrefix = r),
        (this.onRecoverableError = i),
        (this.mutableSourceEagerHydrationData = null));
    }
    function zf(e, t, n, r, i, o, s, a, u) {
      return (
        (e = new PL(e, t, n, a, u)),
        t === 1 ? ((t = 1), o === !0 && (t |= 8)) : (t = 0),
        (o = et(3, null, null, t)),
        (e.current = o),
        (o.stateNode = e),
        (o.memoizedState = {
          element: r,
          isDehydrated: n,
          cache: null,
          transitions: null,
          pendingSuspenseBoundaries: null,
        }),
        mf(o),
        e
      );
    }
    function YL(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: Or,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    function Uh(e) {
      if (!e) return xn;
      e = e._reactInternals;
      e: {
        if (er(e) !== e || e.tag !== 1) throw Error(T(170));
        var t = e;
        do {
          switch (t.tag) {
            case 3:
              t = t.stateNode.context;
              break e;
            case 1:
              if (Ve(t.type)) {
                t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                break e;
              }
          }
          t = t.return;
        } while (t !== null);
        throw Error(T(171));
      }
      if (e.tag === 1) {
        var n = e.type;
        if (Ve(n)) return UM(e, n, t);
      }
      return t;
    }
    function Rh(e, t, n, r, i, o, s, a, u) {
      return (
        (e = zf(n, r, !0, e, i, o, s, a, u)),
        (e.context = Uh(null)),
        (n = e.current),
        (r = ze()),
        (i = jn(n)),
        (o = Ft(r, i)),
        (o.callback = t ?? null),
        yn(n, o, i),
        (e.current.lanes = i),
        No(e, i, r),
        Ue(e, r),
        e
      );
    }
    function Qa(e, t, n, r) {
      var i = t.current,
        o = ze(),
        s = jn(i);
      return (
        (n = Uh(n)),
        t.context === null ? (t.context = n) : (t.pendingContext = n),
        (t = Ft(o, s)),
        (t.payload = { element: e }),
        (r = r === void 0 ? null : r),
        r !== null && (t.callback = r),
        (e = yn(i, t, s)),
        e !== null && (gt(e, i, s, o), Js(e, i, s)),
        s
      );
    }
    function Ea(e) {
      if (((e = e.current), !e.child)) return null;
      switch (e.child.tag) {
        case 5:
          return e.child.stateNode;
        default:
          return e.child.stateNode;
      }
    }
    function Bd(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function Af(e, t) {
      (Bd(e, t), (e = e.alternate) && Bd(e, t));
    }
    function VL() {
      return null;
    }
    var Qh =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            console.error(e);
          };
    function wf(e) {
      this._internalRoot = e;
    }
    Fa.prototype.render = wf.prototype.render = function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(T(409));
      Qa(e, t, null, null);
    };
    Fa.prototype.unmount = wf.prototype.unmount = function () {
      var e = this._internalRoot;
      if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        (Jn(function () {
          Qa(null, e, null, null);
        }),
          (t[Wt] = null));
      }
    };
    function Fa(e) {
      this._internalRoot = e;
    }
    Fa.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = yM();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < ln.length && t !== 0 && t < ln[n].priority; n++);
        (ln.splice(n, 0, e), n === 0 && jM(e));
      }
    };
    function Cf(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function Ba(e) {
      return !(
        !e ||
        (e.nodeType !== 1 &&
          e.nodeType !== 9 &&
          e.nodeType !== 11 &&
          (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
      );
    }
    function Wd() {}
    function UL(e, t, n, r, i) {
      if (i) {
        if (typeof r == "function") {
          var o = r;
          r = function () {
            var l = Ea(s);
            o.call(l);
          };
        }
        var s = Rh(t, r, e, 0, null, !1, !1, "", Wd);
        return (
          (e._reactRootContainer = s),
          (e[Wt] = s.current),
          co(e.nodeType === 8 ? e.parentNode : e),
          Jn(),
          s
        );
      }
      for (; (i = e.lastChild);) e.removeChild(i);
      if (typeof r == "function") {
        var a = r;
        r = function () {
          var l = Ea(u);
          a.call(l);
        };
      }
      var u = zf(e, 0, !1, null, null, !1, !1, "", Wd);
      return (
        (e._reactRootContainer = u),
        (e[Wt] = u.current),
        co(e.nodeType === 8 ? e.parentNode : e),
        Jn(function () {
          Qa(t, u, n, r);
        }),
        u
      );
    }
    function Wa(e, t, n, r, i) {
      var o = n._reactRootContainer;
      if (o) {
        var s = o;
        if (typeof i == "function") {
          var a = i;
          i = function () {
            var u = Ea(s);
            a.call(u);
          };
        }
        Qa(t, s, e, i);
      } else s = UL(n, t, e, i, r);
      return Ea(s);
    }
    MM = function (e) {
      switch (e.tag) {
        case 3:
          var t = e.stateNode;
          if (t.current.memoizedState.isDehydrated) {
            var n = Gi(t.pendingLanes);
            n !== 0 &&
              ($c(t, n | 1),
              Ue(t, ne()),
              (k & 6) === 0 && ((ri = ne() + 500), Sn()));
          }
          break;
        case 13:
          (Jn(function () {
            var r = _t(e, 1);
            if (r !== null) {
              var i = ze();
              gt(r, e, 1, i);
            }
          }),
            Af(e, 1));
      }
    };
    Xc = function (e) {
      if (e.tag === 13) {
        var t = _t(e, 134217728);
        if (t !== null) {
          var n = ze();
          gt(t, e, 134217728, n);
        }
        Af(e, 134217728);
      }
    };
    hM = function (e) {
      if (e.tag === 13) {
        var t = jn(e),
          n = _t(e, t);
        if (n !== null) {
          var r = ze();
          gt(n, e, t, r);
        }
        Af(e, t);
      }
    };
    yM = function () {
      return V;
    };
    gM = function (e, t) {
      var n = V;
      try {
        return ((V = e), t());
      } finally {
        V = n;
      }
    };
    lc = function (e, t, n) {
      switch (t) {
        case "input":
          if ((nc(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode;) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var i = Oa(r);
                if (!i) throw Error(T(90));
                (Kd(r), nc(r, i));
              }
            }
          }
          break;
        case "textarea":
          Xd(e, n);
          break;
        case "select":
          ((t = n.value), t != null && Gr(e, !!n.multiple, t, !1));
      }
    };
    iM = Sf;
    oM = Jn;
    var RL = { usingClientEntryPoint: !1, Events: [xo, Ur, Oa, nM, rM, Sf] },
      Fi = {
        findFiberByHostInstance: Wn,
        bundleType: 0,
        version: "18.3.1",
        rendererPackageName: "react-dom",
      },
      QL = {
        bundleType: Fi.bundleType,
        version: Fi.version,
        rendererPackageName: Fi.rendererPackageName,
        rendererConfig: Fi.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: Zt.ReactCurrentDispatcher,
        findHostInstanceByFiber: function (e) {
          return ((e = uM(e)), e === null ? null : e.stateNode);
        },
        findFiberByHostInstance: Fi.findFiberByHostInstance || VL,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
      };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Bi = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Bi.isDisabled && Bi.supportsFiber)
    )
      try {
        ((za = Bi.inject(QL)), (Et = Bi));
      } catch {}
    var Bi;
    Ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = RL;
    Ge.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Cf(t)) throw Error(T(200));
      return YL(e, t, null, n);
    };
    Ge.createRoot = function (e, t) {
      if (!Cf(e)) throw Error(T(299));
      var n = !1,
        r = "",
        i = Qh;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
        (t = zf(e, 1, !1, null, null, n, !1, r, i)),
        (e[Wt] = t.current),
        co(e.nodeType === 8 ? e.parentNode : e),
        new wf(t)
      );
    };
    Ge.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(T(188))
          : ((e = Object.keys(e).join(",")), Error(T(268, e)));
      return ((e = uM(t)), (e = e === null ? null : e.stateNode), e);
    };
    Ge.flushSync = function (e) {
      return Jn(e);
    };
    Ge.hydrate = function (e, t, n) {
      if (!Ba(t)) throw Error(T(200));
      return Wa(null, e, t, !0, n);
    };
    Ge.hydrateRoot = function (e, t, n) {
      if (!Cf(e)) throw Error(T(405));
      var r = (n != null && n.hydratedSources) || null,
        i = !1,
        o = "",
        s = Qh;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (i = !0),
          n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
        (t = Rh(t, null, e, 1, n ?? null, i, !1, o, s)),
        (e[Wt] = t.current),
        co(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          ((n = r[e]),
            (i = n._getVersion),
            (i = i(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, i])
              : t.mutableSourceEagerHydrationData.push(n, i));
      return new Fa(t);
    };
    Ge.render = function (e, t, n) {
      if (!Ba(t)) throw Error(T(200));
      return Wa(null, e, t, !1, n);
    };
    Ge.unmountComponentAtNode = function (e) {
      if (!Ba(e)) throw Error(T(40));
      return e._reactRootContainer
        ? (Jn(function () {
            Wa(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[Wt] = null));
            });
          }),
          !0)
        : !1;
    };
    Ge.unstable_batchedUpdates = Sf;
    Ge.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
      if (!Ba(n)) throw Error(T(200));
      if (e == null || e._reactInternals === void 0) throw Error(T(38));
      return Wa(e, t, n, !1, r);
    };
    Ge.version = "18.3.1-next-f1338f8080-20240426";
  });
  var _h = Yt((b4, Wh) => {
    "use strict";
    function Bh() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bh);
        } catch (e) {
          console.error(e);
        }
    }
    (Bh(), (Wh.exports = Fh()));
  });
  var Zh = Yt((Of) => {
    "use strict";
    var Gh = _h();
    ((Of.createRoot = Gh.createRoot), (Of.hydrateRoot = Gh.hydrateRoot));
    var K4;
  });
  var bh = Yt((_a) => {
    "use strict";
    var FL = R(),
      BL = Symbol.for("react.element"),
      WL = Symbol.for("react.fragment"),
      _L = Object.prototype.hasOwnProperty,
      GL =
        FL.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
      ZL = { key: !0, ref: !0, __self: !0, __source: !0 };
    function Hh(e, t, n) {
      var r,
        i = {},
        o = null,
        s = null;
      (n !== void 0 && (o = "" + n),
        t.key !== void 0 && (o = "" + t.key),
        t.ref !== void 0 && (s = t.ref));
      for (r in t) _L.call(t, r) && !ZL.hasOwnProperty(r) && (i[r] = t[r]);
      if (e && e.defaultProps)
        for (r in ((t = e.defaultProps), t)) i[r] === void 0 && (i[r] = t[r]);
      return {
        $$typeof: BL,
        type: e,
        key: o,
        ref: s,
        props: i,
        _owner: GL.current,
      };
    }
    _a.Fragment = WL;
    _a.jsx = Hh;
    _a.jsxs = Hh;
  });
  var kf = Yt((J4, Kh) => {
    "use strict";
    Kh.exports = bh();
  });
  var Mj = U(R()),
    hj = U(Zh());
  var ft = U(R());
  var $h = U(R(), 1),
    Ga = (0, $h.createContext)({});
  var Xh = U(R(), 1);
  function Za(e) {
    let t = (0, Xh.useRef)(null);
    return (t.current === null && (t.current = e()), t.current);
  }
  var Ha = U(R(), 1);
  var Jh = typeof window < "u";
  var qh = Jh ? Ha.useLayoutEffect : Ha.useEffect;
  var ey = U(R(), 1),
    si = (0, ey.createContext)(null);
  function tr(e, t) {
    e.indexOf(t) === -1 && e.push(t);
  }
  function it(e, t) {
    let n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
  }
  var ue = (e, t, n) => (n > t ? t : n < e ? e : n);
  var Nt = () => {},
    Te = () => {};
  var we = {};
  var Do = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
  var So = (e) => typeof e == "object" && e !== null;
  var vo = (e) => /^0[^.\s]+$/u.test(e);
  function Io(e) {
    let t;
    return () => (t === void 0 && (t = e()), t);
  }
  var $ = (e) => e;
  var Lt = (...e) => e.reduce((t, n) => (r) => n(t(r)));
  var ot = (e, t, n) => {
    let r = t - e;
    return r ? (n - e) / r : 1;
  };
  var Ht = class {
    constructor() {
      this.subscriptions = [];
    }
    add(t) {
      return (tr(this.subscriptions, t), () => it(this.subscriptions, t));
    }
    notify(t, n, r) {
      let i = this.subscriptions.length;
      if (i)
        if (i === 1) this.subscriptions[0](t, n, r);
        else
          for (let o = 0; o < i; o++) {
            let s = this.subscriptions[o];
            s && s(t, n, r);
          }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  };
  var X = (e) => e * 1e3,
    pe = (e) => e / 1e3;
  var Eo = (e, t) => (t ? e * (1e3 / t) : 0);
  var ty = (e, t, n) => {
    let r = t - e;
    return ((((n - e) % r) + r) % r) + e;
  };
  var ny = (e, t, n) =>
      (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
    HL = 1e-7,
    bL = 12;
  function KL(e, t, n, r, i) {
    let o,
      s,
      a = 0;
    do
      ((s = t + (n - t) / 2), (o = ny(s, r, i) - e), o > 0 ? (n = s) : (t = s));
    while (Math.abs(o) > HL && ++a < bL);
    return s;
  }
  function vn(e, t, n, r) {
    if (e === t && n === r) return $;
    let i = (o) => KL(o, 0, 1, e, n);
    return (o) => (o === 0 || o === 1 ? o : ny(i(o), t, r));
  }
  var ba = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2);
  var nr = (e) => (t) => 1 - e(1 - t);
  var Ka = vn(0.33, 1.53, 0.69, 0.99),
    ai = nr(Ka),
    zo = ba(ai);
  var Ao = (e) =>
    e >= 1
      ? 1
      : (e *= 2) < 1
        ? 0.5 * ai(e)
        : 0.5 * (2 - Math.pow(2, -10 * (e - 1)));
  var wo = (e) => 1 - Math.sin(Math.acos(e)),
    Co = nr(wo),
    Oo = ba(wo);
  var Pf = vn(0.42, 0, 1, 1),
    Yf = vn(0, 0, 0.58, 1),
    ko = vn(0.42, 0, 0.58, 1);
  var Po = (e) => Array.isArray(e) && typeof e[0] != "number";
  function Yo(e, t) {
    return Po(e) ? e[ty(0, e.length, t)] : e;
  }
  var Vo = (e) => Array.isArray(e) && typeof e[0] == "number";
  var ry = {
      linear: $,
      easeIn: Pf,
      easeInOut: ko,
      easeOut: Yf,
      circIn: wo,
      circInOut: Oo,
      circOut: Co,
      backIn: ai,
      backInOut: zo,
      backOut: Ka,
      anticipate: Ao,
    },
    $L = (e) => typeof e == "string",
    $a = (e) => {
      if (Vo(e)) {
        Te(
          e.length === 4,
          "Cubic bezier arrays must contain four numerical values.",
          "cubic-bezier-length",
        );
        let [t, n, r, i] = e;
        return vn(t, n, r, i);
      } else if ($L(e))
        return (
          Te(
            ry[e] !== void 0,
            `Invalid easing type '${e}'`,
            "invalid-easing-type",
          ),
          ry[e]
        );
      return e;
    };
  var Uo = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
  function iy(e) {
    let t = new Set(),
      n = new Set(),
      r = !1,
      i = !1,
      o = new WeakSet(),
      s = { delta: 0, timestamp: 0, isProcessing: !1 };
    function a(l) {
      (o.has(l) && (u.schedule(l), e()), l(s));
    }
    let u = {
      schedule: (l, c = !1, f = !1) => {
        let y = f && r ? t : n;
        return (c && o.add(l), y.add(l), l);
      },
      cancel: (l) => {
        (n.delete(l), o.delete(l));
      },
      process: (l) => {
        if (((s = l), r)) {
          i = !0;
          return;
        }
        r = !0;
        let c = t;
        ((t = n),
          (n = c),
          t.forEach(a),
          t.clear(),
          (r = !1),
          i && ((i = !1), u.process(l)));
      },
    };
    return u;
  }
  var XL = 40;
  function Xa(e, t) {
    let n = !1,
      r = !0,
      i = { delta: 0, timestamp: 0, isProcessing: !1 },
      o = () => (n = !0),
      s = Uo.reduce((M, j) => ((M[j] = iy(o)), M), {}),
      {
        setup: a,
        read: u,
        resolveKeyframes: l,
        preUpdate: c,
        update: f,
        preRender: m,
        render: y,
        postRender: h,
      } = s,
      g = () => {
        let M = we.useManualTiming,
          j = M ? i.timestamp : performance.now();
        ((n = !1),
          M ||
            (i.delta = r
              ? 1e3 / 60
              : Math.max(Math.min(j - i.timestamp, XL), 1)),
          (i.timestamp = j),
          (i.isProcessing = !0),
          a.process(i),
          u.process(i),
          l.process(i),
          c.process(i),
          f.process(i),
          m.process(i),
          y.process(i),
          h.process(i),
          (i.isProcessing = !1),
          n && t && ((r = !1), e(g)));
      },
      N = () => {
        ((n = !0), (r = !0), i.isProcessing || e(g));
      };
    return {
      schedule: Uo.reduce((M, j) => {
        let L = s[j];
        return (
          (M[j] = (S, D = !1, x = !1) => (n || N(), L.schedule(S, D, x))),
          M
        );
      }, {}),
      cancel: (M) => {
        for (let j = 0; j < Uo.length; j++) s[Uo[j]].cancel(M);
      },
      state: i,
      steps: s,
    };
  }
  var {
    schedule: A,
    cancel: Re,
    state: te,
    steps: Ro,
  } = Xa(typeof requestAnimationFrame < "u" ? requestAnimationFrame : $, !0);
  var Ja;
  function JL() {
    Ja = void 0;
  }
  var J = {
    now: () => (
      Ja === void 0 &&
        J.set(
          te.isProcessing || we.useManualTiming
            ? te.timestamp
            : performance.now(),
        ),
      Ja
    ),
    set: (e) => {
      ((Ja = e), queueMicrotask(JL));
    },
  };
  var oy = (e) => (t) => typeof t == "string" && t.startsWith(e),
    qa = oy("--"),
    qL = oy("var(--"),
    ui = (e) => (qL(e) ? ex.test(e.split("/*")[0].trim()) : !1),
    ex =
      /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
  function Vf(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
  }
  var At = {
      test: (e) => typeof e == "number",
      parse: parseFloat,
      transform: (e) => e,
    },
    bt = { ...At, transform: (e) => ue(0, 1, e) },
    Qo = { ...At, default: 1 };
  var In = (e) => Math.round(e * 1e5) / 1e5;
  var li = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
  function sy(e) {
    return e == null;
  }
  var ay =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;
  var ci = (e, t) => (n) =>
      !!(
        (typeof n == "string" && ay.test(n) && n.startsWith(e)) ||
        (t && !sy(n) && Object.prototype.hasOwnProperty.call(n, t))
      ),
    eu = (e, t, n) => (r) => {
      if (typeof r != "string") return r;
      let [i, o, s, a] = r.match(li);
      return {
        [e]: parseFloat(i),
        [t]: parseFloat(o),
        [n]: parseFloat(s),
        alpha: a !== void 0 ? parseFloat(a) : 1,
      };
    };
  var tx = (e) => ue(0, 255, e),
    Uf = { ...At, transform: (e) => Math.round(tx(e)) },
    wt = {
      test: ci("rgb", "red"),
      parse: eu("red", "green", "blue"),
      transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
        "rgba(" +
        Uf.transform(e) +
        ", " +
        Uf.transform(t) +
        ", " +
        Uf.transform(n) +
        ", " +
        In(bt.transform(r)) +
        ")",
    };
  function nx(e) {
    let t = "",
      n = "",
      r = "",
      i = "";
    return (
      e.length > 5
        ? ((t = e.substring(1, 3)),
          (n = e.substring(3, 5)),
          (r = e.substring(5, 7)),
          (i = e.substring(7, 9)))
        : ((t = e.substring(1, 2)),
          (n = e.substring(2, 3)),
          (r = e.substring(3, 4)),
          (i = e.substring(4, 5)),
          (t += t),
          (n += n),
          (r += r),
          (i += i)),
      {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1,
      }
    );
  }
  var Fo = { test: ci("#"), parse: nx, transform: wt.transform };
  var Bo = (e) => ({
      test: (t) =>
        typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
      parse: parseFloat,
      transform: (t) => `${t}${e}`,
    }),
    st = Bo("deg"),
    De = Bo("%"),
    I = Bo("px"),
    Rf = Bo("vh"),
    Qf = Bo("vw"),
    tu = {
      ...De,
      parse: (e) => De.parse(e) / 100,
      transform: (e) => De.transform(e * 100),
    };
  var En = {
    test: ci("hsl", "hue"),
    parse: eu("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      De.transform(In(t)) +
      ", " +
      De.transform(In(n)) +
      ", " +
      In(bt.transform(r)) +
      ")",
  };
  var Z = {
    test: (e) => wt.test(e) || Fo.test(e) || En.test(e),
    parse: (e) =>
      wt.test(e) ? wt.parse(e) : En.test(e) ? En.parse(e) : Fo.parse(e),
    transform: (e) =>
      typeof e == "string"
        ? e
        : e.hasOwnProperty("red")
          ? wt.transform(e)
          : En.transform(e),
    getAnimatableNone: (e) => {
      let t = Z.parse(e);
      return ((t.alpha = 0), Z.transform(t));
    },
  };
  var uy =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
  function rx(e) {
    return (
      isNaN(e) &&
      typeof e == "string" &&
      (e.match(li)?.length || 0) + (e.match(uy)?.length || 0) > 0
    );
  }
  var cy = "number",
    fy = "color",
    ix = "var",
    ox = "var(",
    ly = "${}",
    sx =
      /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
  function zn(e) {
    let t = e.toString(),
      n = [],
      r = { color: [], number: [], var: [] },
      i = [],
      o = 0,
      a = t
        .replace(
          sx,
          (u) => (
            Z.test(u)
              ? (r.color.push(o), i.push(fy), n.push(Z.parse(u)))
              : u.startsWith(ox)
                ? (r.var.push(o), i.push(ix), n.push(u))
                : (r.number.push(o), i.push(cy), n.push(parseFloat(u))),
            ++o,
            ly
          ),
        )
        .split(ly);
    return { values: n, split: a, indexes: r, types: i };
  }
  function ax(e) {
    return zn(e).values;
  }
  function my({ split: e, types: t }) {
    let n = e.length;
    return (r) => {
      let i = "";
      for (let o = 0; o < n; o++)
        if (((i += e[o]), r[o] !== void 0)) {
          let s = t[o];
          s === cy
            ? (i += In(r[o]))
            : s === fy
              ? (i += Z.transform(r[o]))
              : (i += r[o]);
        }
      return i;
    };
  }
  function ux(e) {
    return my(zn(e));
  }
  var lx = (e) =>
      typeof e == "number" ? 0 : Z.test(e) ? Z.getAnimatableNone(e) : e,
    cx = (e, t) =>
      typeof e == "number" ? (t?.trim().endsWith("/") ? e : 0) : lx(e);
  function fx(e) {
    let t = zn(e);
    return my(t)(t.values.map((r, i) => cx(r, t.split[i])));
  }
  var le = {
    test: rx,
    parse: ax,
    createTransformer: ux,
    getAnimatableNone: fx,
  };
  function Ff(e, t, n) {
    return (
      n < 0 && (n += 1),
      n > 1 && (n -= 1),
      n < 1 / 6
        ? e + (t - e) * 6 * n
        : n < 1 / 2
          ? t
          : n < 2 / 3
            ? e + (t - e) * (2 / 3 - n) * 6
            : e
    );
  }
  function py({ hue: e, saturation: t, lightness: n, alpha: r }) {
    ((e /= 360), (t /= 100), (n /= 100));
    let i = 0,
      o = 0,
      s = 0;
    if (!t) i = o = s = n;
    else {
      let a = n < 0.5 ? n * (1 + t) : n + t - n * t,
        u = 2 * n - a;
      ((i = Ff(u, a, e + 1 / 3)), (o = Ff(u, a, e)), (s = Ff(u, a, e - 1 / 3)));
    }
    return {
      red: Math.round(i * 255),
      green: Math.round(o * 255),
      blue: Math.round(s * 255),
      alpha: r,
    };
  }
  function fi(e, t) {
    return (n) => (n > 0 ? t : e);
  }
  var w = (e, t, n) => e + (t - e) * n;
  var Bf = (e, t, n) => {
      let r = e * e,
        i = n * (t * t - r) + r;
      return i < 0 ? 0 : Math.sqrt(i);
    },
    mx = [Fo, wt, En],
    px = (e) => mx.find((t) => t.test(e));
  function dy(e) {
    let t = px(e);
    if (
      (Nt(
        !!t,
        `'${e}' is not an animatable color. Use the equivalent color code instead.`,
        "color-not-animatable",
      ),
      !t)
    )
      return !1;
    let n = t.parse(e);
    return (t === En && (n = py(n)), n);
  }
  var Wf = (e, t) => {
    let n = dy(e),
      r = dy(t);
    if (!n || !r) return fi(e, t);
    let i = { ...n };
    return (o) => (
      (i.red = Bf(n.red, r.red, o)),
      (i.green = Bf(n.green, r.green, o)),
      (i.blue = Bf(n.blue, r.blue, o)),
      (i.alpha = w(n.alpha, r.alpha, o)),
      wt.transform(i)
    );
  };
  var nu = new Set(["none", "hidden"]);
  function My(e, t) {
    return nu.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
  }
  function dx(e, t) {
    return (n) => w(e, t, n);
  }
  function ru(e) {
    return typeof e == "number"
      ? dx
      : typeof e == "string"
        ? ui(e)
          ? fi
          : Z.test(e)
            ? Wf
            : yx
        : Array.isArray(e)
          ? hy
          : typeof e == "object"
            ? Z.test(e)
              ? Wf
              : Mx
            : fi;
  }
  function hy(e, t) {
    let n = [...e],
      r = n.length,
      i = e.map((o, s) => ru(o)(o, t[s]));
    return (o) => {
      for (let s = 0; s < r; s++) n[s] = i[s](o);
      return n;
    };
  }
  function Mx(e, t) {
    let n = { ...e, ...t },
      r = {};
    for (let i in n)
      e[i] !== void 0 && t[i] !== void 0 && (r[i] = ru(e[i])(e[i], t[i]));
    return (i) => {
      for (let o in r) n[o] = r[o](i);
      return n;
    };
  }
  function hx(e, t) {
    let n = [],
      r = { color: 0, var: 0, number: 0 };
    for (let i = 0; i < t.values.length; i++) {
      let o = t.types[i],
        s = e.indexes[o][r[o]],
        a = e.values[s] ?? 0;
      ((n[i] = a), r[o]++);
    }
    return n;
  }
  var yx = (e, t) => {
    let n = le.createTransformer(t),
      r = zn(e),
      i = zn(t);
    return r.indexes.var.length === i.indexes.var.length &&
      r.indexes.color.length === i.indexes.color.length &&
      r.indexes.number.length >= i.indexes.number.length
      ? (nu.has(e) && !i.values.length) || (nu.has(t) && !r.values.length)
        ? My(e, t)
        : Lt(hy(hx(r, i), i.values), n)
      : (Nt(
          !0,
          `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,
          "complex-values-different",
        ),
        fi(e, t));
  };
  function iu(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number"
      ? w(e, t, n)
      : ru(e)(e, t);
  }
  var yy = (e) => {
    let t = ({ timestamp: n }) => e(n);
    return {
      start: (n = !0) => A.update(t, n),
      stop: () => Re(t),
      now: () => (te.isProcessing ? te.timestamp : J.now()),
    };
  };
  var ou = (e, t, n = 10) => {
    let r = "",
      i = Math.max(Math.round(t / n), 2);
    for (let o = 0; o < i; o++)
      r += Math.round(e(o / (i - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`;
  };
  function mi(e) {
    let t = 0,
      n = 50,
      r = e.next(t);
    for (; !r.done && t < 2e4;) ((t += n), (r = e.next(t)));
    return t >= 2e4 ? 1 / 0 : t;
  }
  function Wo(e, t = 100, n) {
    let r = n({ ...e, keyframes: [0, t] }),
      i = Math.min(mi(r), 2e4);
    return {
      type: "keyframes",
      ease: (o) => r.next(i * o).value / t,
      duration: pe(i),
    };
  }
  var q = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  };
  function Zf(e, t) {
    return e * Math.sqrt(1 - t * t);
  }
  var gx = 12;
  function jx(e, t, n) {
    let r = n;
    for (let i = 1; i < gx; i++) r = r - e(r) / t(r);
    return r;
  }
  var Gf = 0.001;
  function Nx({
    duration: e = q.duration,
    bounce: t = q.bounce,
    velocity: n = q.velocity,
    mass: r = q.mass,
  }) {
    let i, o;
    Nt(
      e <= X(q.maxDuration),
      "Spring duration must be 10 seconds or less",
      "spring-duration-limit",
    );
    let s = 1 - t;
    ((s = ue(q.minDamping, q.maxDamping, s)),
      (e = ue(q.minDuration, q.maxDuration, pe(e))),
      s < 1
        ? ((i = (l) => {
            let c = l * s,
              f = c * e,
              m = c - n,
              y = Zf(l, s),
              h = Math.exp(-f);
            return Gf - (m / y) * h;
          }),
          (o = (l) => {
            let f = l * s * e,
              m = f * n + n,
              y = Math.pow(s, 2) * Math.pow(l, 2) * e,
              h = Math.exp(-f),
              g = Zf(Math.pow(l, 2), s);
            return ((-i(l) + Gf > 0 ? -1 : 1) * ((m - y) * h)) / g;
          }))
        : ((i = (l) => {
            let c = Math.exp(-l * e),
              f = (l - n) * e + 1;
            return -Gf + c * f;
          }),
          (o = (l) => {
            let c = Math.exp(-l * e),
              f = (n - l) * (e * e);
            return c * f;
          })));
    let a = 5 / e,
      u = jx(i, o, a);
    if (((e = X(e)), isNaN(u)))
      return { stiffness: q.stiffness, damping: q.damping, duration: e };
    {
      let l = Math.pow(u, 2) * r;
      return { stiffness: l, damping: s * 2 * Math.sqrt(r * l), duration: e };
    }
  }
  var Lx = ["duration", "bounce"],
    xx = ["stiffness", "damping", "mass"];
  function gy(e, t) {
    return t.some((n) => e[n] !== void 0);
  }
  function Tx(e) {
    let t = {
      velocity: q.velocity,
      stiffness: q.stiffness,
      damping: q.damping,
      mass: q.mass,
      isResolvedFromDuration: !1,
      ...e,
    };
    if (!gy(e, xx) && gy(e, Lx))
      if (((t.velocity = 0), e.visualDuration)) {
        let n = e.visualDuration,
          r = (2 * Math.PI) / (n * 1.2),
          i = r * r,
          o = 2 * ue(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
        t = { ...t, mass: q.mass, stiffness: i, damping: o };
      } else {
        let n = Nx({ ...e, velocity: 0 });
        ((t = { ...t, ...n, mass: q.mass }), (t.isResolvedFromDuration = !0));
      }
    return t;
  }
  function Kt(e = q.visualDuration, t = q.bounce) {
    let n =
        typeof e != "object"
          ? { visualDuration: e, keyframes: [0, 1], bounce: t }
          : e,
      { restSpeed: r, restDelta: i } = n,
      o = n.keyframes[0],
      s = n.keyframes[n.keyframes.length - 1],
      a = { done: !1, value: o },
      {
        stiffness: u,
        damping: l,
        mass: c,
        duration: f,
        velocity: m,
        isResolvedFromDuration: y,
      } = Tx({ ...n, velocity: -pe(n.velocity || 0) }),
      h = m || 0,
      g = l / (2 * Math.sqrt(u * c)),
      N = s - o,
      d = pe(Math.sqrt(u / c)),
      p = Math.abs(N) < 5;
    (r || (r = p ? q.restSpeed.granular : q.restSpeed.default),
      i || (i = p ? q.restDelta.granular : q.restDelta.default));
    let M, j, L, S, D, x;
    if (g < 1)
      ((L = Zf(d, g)),
        (S = (h + g * d * N) / L),
        (M = (v) => {
          let C = Math.exp(-g * d * v);
          return s - C * (S * Math.sin(L * v) + N * Math.cos(L * v));
        }),
        (D = g * d * S + N * L),
        (x = g * d * N - S * L),
        (j = (v) =>
          Math.exp(-g * d * v) * (D * Math.sin(L * v) + x * Math.cos(L * v))));
    else if (g === 1) {
      M = (C) => s - Math.exp(-d * C) * (N + (h + d * N) * C);
      let v = h + d * N;
      j = (C) => Math.exp(-d * C) * (d * v * C - h);
    } else {
      let v = d * Math.sqrt(g * g - 1);
      M = (Oe) => {
        let Ke = Math.exp(-g * d * Oe),
          $e = Math.min(v * Oe, 300);
        return (
          s -
          (Ke * ((h + g * d * N) * Math.sinh($e) + v * N * Math.cosh($e))) / v
        );
      };
      let C = (h + g * d * N) / v,
        re = g * d * C - N * v,
        ye = g * d * N - C * v;
      j = (Oe) => {
        let Ke = Math.exp(-g * d * Oe),
          $e = Math.min(v * Oe, 300);
        return Ke * (re * Math.sinh($e) + ye * Math.cosh($e));
      };
    }
    let z = {
      calculatedDuration: (y && f) || null,
      velocity: (v) => X(j(v)),
      next: (v) => {
        if (!y && g < 1) {
          let re = Math.exp(-g * d * v),
            ye = Math.sin(L * v),
            Oe = Math.cos(L * v),
            Ke = s - re * (S * ye + N * Oe),
            $e = X(re * (D * ye + x * Oe));
          return (
            (a.done = Math.abs($e) <= r && Math.abs(s - Ke) <= i),
            (a.value = a.done ? s : Ke),
            a
          );
        }
        let C = M(v);
        if (y) a.done = v >= f;
        else {
          let re = X(j(v));
          a.done = Math.abs(re) <= r && Math.abs(s - C) <= i;
        }
        return ((a.value = a.done ? s : C), a);
      },
      toString: () => {
        let v = Math.min(mi(z), 2e4),
          C = ou((re) => z.next(v * re).value, v, 30);
        return v + "ms " + C;
      },
      toTransition: () => {},
    };
    return z;
  }
  Kt.applyToOptions = (e) => {
    let t = Wo(e, 100, Kt);
    return (
      (e.ease = t.ease),
      (e.duration = X(t.duration)),
      (e.type = "keyframes"),
      e
    );
  };
  var Dx = 5;
  function su(e, t, n) {
    let r = Math.max(t - Dx, 0);
    return Eo(n - e(r), t - r);
  }
  function _o({
    keyframes: e,
    velocity: t = 0,
    power: n = 0.8,
    timeConstant: r = 325,
    bounceDamping: i = 10,
    bounceStiffness: o = 500,
    modifyTarget: s,
    min: a,
    max: u,
    restDelta: l = 0.5,
    restSpeed: c,
  }) {
    let f = e[0],
      m = { done: !1, value: f },
      y = (x) => (a !== void 0 && x < a) || (u !== void 0 && x > u),
      h = (x) =>
        a === void 0
          ? u
          : u === void 0 || Math.abs(a - x) < Math.abs(u - x)
            ? a
            : u,
      g = n * t,
      N = f + g,
      d = s === void 0 ? N : s(N);
    d !== N && (g = d - f);
    let p = (x) => -g * Math.exp(-x / r),
      M = (x) => d + p(x),
      j = (x) => {
        let z = p(x),
          v = M(x);
        ((m.done = Math.abs(z) <= l), (m.value = m.done ? d : v));
      },
      L,
      S,
      D = (x) => {
        y(m.value) &&
          ((L = x),
          (S = Kt({
            keyframes: [m.value, h(m.value)],
            velocity: su(M, x, m.value),
            damping: i,
            stiffness: o,
            restDelta: l,
            restSpeed: c,
          })));
      };
    return (
      D(0),
      {
        calculatedDuration: null,
        next: (x) => {
          let z = !1;
          return (
            !S && L === void 0 && ((z = !0), j(x), D(x)),
            L !== void 0 && x >= L ? S.next(x - L) : (!z && j(x), m)
          );
        },
      }
    );
  }
  function Sx(e, t, n) {
    let r = [],
      i = n || we.mix || iu,
      o = e.length - 1;
    for (let s = 0; s < o; s++) {
      let a = i(e[s], e[s + 1]);
      if (t) {
        let u = Array.isArray(t) ? t[s] || $ : t;
        a = Lt(u, a);
      }
      r.push(a);
    }
    return r;
  }
  function jy(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
    let o = e.length;
    if (
      (Te(
        o === t.length,
        "Both input and output ranges must be the same length",
        "range-length",
      ),
      o === 1)
    )
      return () => t[0];
    if (o === 2 && t[0] === t[1]) return () => t[1];
    let s = e[0] === e[1];
    e[0] > e[o - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
    let a = Sx(t, r, i),
      u = a.length,
      l = (c) => {
        if (s && c < e[0]) return t[0];
        let f = 0;
        if (u > 1) for (; f < e.length - 2 && !(c < e[f + 1]); f++);
        let m = ot(e[f], e[f + 1], c);
        return a[f](m);
      };
    return n ? (c) => l(ue(e[0], e[o - 1], c)) : l;
  }
  function Go(e, t) {
    let n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
      let i = ot(0, t, r);
      e.push(w(n, 1, i));
    }
  }
  function Zo(e) {
    let t = [0];
    return (Go(t, e.length - 1), t);
  }
  function Ny(e, t) {
    return e.map((n) => n * t);
  }
  function vx(e, t) {
    return e.map(() => t || ko).splice(0, e.length - 1);
  }
  function rr({
    duration: e = 300,
    keyframes: t,
    times: n,
    ease: r = "easeInOut",
  }) {
    let i = Po(r) ? r.map($a) : $a(r),
      o = { done: !1, value: t[0] },
      s = Ny(n && n.length === t.length ? n : Zo(t), e),
      a = jy(s, t, { ease: Array.isArray(i) ? i : vx(t, i) });
    return {
      calculatedDuration: e,
      next: (u) => ((o.value = a(u)), (o.done = u >= e), o),
    };
  }
  var Ix = (e) => e !== null;
  function An(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
    let o = e.filter(Ix),
      a = i < 0 || (t && n !== "loop" && t % 2 === 1) ? 0 : o.length - 1;
    return !a || r === void 0 ? o[a] : r;
  }
  var Ex = { decay: _o, inertia: _o, tween: rr, keyframes: rr, spring: Kt };
  function au(e) {
    typeof e.type == "string" && (e.type = Ex[e.type]);
  }
  var wn = class {
    constructor() {
      this.updateFinished();
    }
    get finished() {
      return this._finished;
    }
    updateFinished() {
      this._finished = new Promise((t) => {
        this.resolve = t;
      });
    }
    notifyFinished() {
      this.resolve();
    }
    then(t, n) {
      return this.finished.then(t, n);
    }
  };
  var zx = (e) => e / 100,
    $t = class extends wn {
      constructor(t) {
        (super(),
          (this.state = "idle"),
          (this.startTime = null),
          (this.isStopped = !1),
          (this.currentTime = 0),
          (this.holdTime = null),
          (this.playbackSpeed = 1),
          (this.delayState = { done: !1, value: void 0 }),
          (this.stop = () => {
            let { motionValue: n } = this.options;
            (n && n.updatedAt !== J.now() && this.tick(J.now()),
              (this.isStopped = !0),
              this.state !== "idle" &&
                (this.teardown(), this.options.onStop?.()));
          }),
          (this.options = t),
          this.initAnimation(),
          this.play(),
          t.autoplay === !1 && this.pause());
      }
      initAnimation() {
        let { options: t } = this;
        au(t);
        let {
            type: n = rr,
            repeat: r = 0,
            repeatDelay: i = 0,
            repeatType: o,
            velocity: s = 0,
          } = t,
          { keyframes: a } = t,
          u = n || rr;
        u !== rr &&
          typeof a[0] != "number" &&
          ((this.mixKeyframes = Lt(zx, iu(a[0], a[1]))), (a = [0, 100]));
        let l = u({ ...t, keyframes: a });
        (o === "mirror" &&
          (this.mirroredGenerator = u({
            ...t,
            keyframes: [...a].reverse(),
            velocity: -s,
          })),
          l.calculatedDuration === null && (l.calculatedDuration = mi(l)));
        let { calculatedDuration: c } = l;
        ((this.calculatedDuration = c),
          (this.resolvedDuration = c + i),
          (this.totalDuration = this.resolvedDuration * (r + 1) - i),
          (this.generator = l));
      }
      updateTime(t) {
        let n = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null
          ? (this.currentTime = this.holdTime)
          : (this.currentTime = n);
      }
      tick(t, n = !1) {
        let {
          generator: r,
          totalDuration: i,
          mixKeyframes: o,
          mirroredGenerator: s,
          resolvedDuration: a,
          calculatedDuration: u,
        } = this;
        if (this.startTime === null) return r.next(0);
        let {
          delay: l = 0,
          keyframes: c,
          repeat: f,
          repeatType: m,
          repeatDelay: y,
          type: h,
          onUpdate: g,
          finalKeyframe: N,
        } = this.options;
        (this.speed > 0
          ? (this.startTime = Math.min(this.startTime, t))
          : this.speed < 0 &&
            (this.startTime = Math.min(t - i / this.speed, this.startTime)),
          n ? (this.currentTime = t) : this.updateTime(t));
        let d = this.currentTime - l * (this.playbackSpeed >= 0 ? 1 : -1),
          p = this.playbackSpeed >= 0 ? d < 0 : d > i;
        ((this.currentTime = Math.max(d, 0)),
          this.state === "finished" &&
            this.holdTime === null &&
            (this.currentTime = i));
        let M = this.currentTime,
          j = r;
        if (f) {
          let x = Math.min(this.currentTime, i) / a,
            z = Math.floor(x),
            v = x % 1;
          (!v && x >= 1 && (v = 1),
            v === 1 && z--,
            (z = Math.min(z, f + 1)),
            !!(z % 2) &&
              (m === "reverse"
                ? ((v = 1 - v), y && (v -= y / a))
                : m === "mirror" && (j = s)),
            (M = ue(0, 1, v) * a));
        }
        let L;
        (p
          ? ((this.delayState.value = c[0]), (L = this.delayState))
          : (L = j.next(M)),
          o && !p && (L.value = o(L.value)));
        let { done: S } = L;
        !p &&
          u !== null &&
          (S =
            this.playbackSpeed >= 0
              ? this.currentTime >= i
              : this.currentTime <= 0);
        let D =
          this.holdTime === null &&
          (this.state === "finished" || (this.state === "running" && S));
        return (
          D && h !== _o && (L.value = An(c, this.options, N, this.speed)),
          g && g(L.value),
          D && this.finish(),
          L
        );
      }
      then(t, n) {
        return this.finished.then(t, n);
      }
      get duration() {
        return pe(this.calculatedDuration);
      }
      get iterationDuration() {
        let { delay: t = 0 } = this.options || {};
        return this.duration + pe(t);
      }
      get time() {
        return pe(this.currentTime);
      }
      set time(t) {
        ((t = X(t)),
          (this.currentTime = t),
          this.startTime === null ||
          this.holdTime !== null ||
          this.playbackSpeed === 0
            ? (this.holdTime = t)
            : this.driver &&
              (this.startTime = this.driver.now() - t / this.playbackSpeed),
          this.driver
            ? this.driver.start(!1)
            : ((this.startTime = 0),
              (this.state = "paused"),
              (this.holdTime = t),
              this.tick(t)));
      }
      getGeneratorVelocity() {
        let t = this.currentTime;
        if (t <= 0) return this.options.velocity || 0;
        if (this.generator.velocity) return this.generator.velocity(t);
        let n = this.generator.next(t).value;
        return su((r) => this.generator.next(r).value, t, n);
      }
      get speed() {
        return this.playbackSpeed;
      }
      set speed(t) {
        let n = this.playbackSpeed !== t;
        (n && this.driver && this.updateTime(J.now()),
          (this.playbackSpeed = t),
          n && this.driver && (this.time = pe(this.currentTime)));
      }
      play() {
        if (this.isStopped) return;
        let { driver: t = yy, startTime: n } = this.options;
        (this.driver || (this.driver = t((i) => this.tick(i))),
          this.options.onPlay?.());
        let r = this.driver.now();
        (this.state === "finished"
          ? (this.updateFinished(), (this.startTime = r))
          : this.holdTime !== null
            ? (this.startTime = r - this.holdTime)
            : this.startTime || (this.startTime = n ?? r),
          this.state === "finished" &&
            this.speed < 0 &&
            (this.startTime += this.calculatedDuration),
          (this.holdTime = null),
          (this.state = "running"),
          this.driver.start());
      }
      pause() {
        ((this.state = "paused"),
          this.updateTime(J.now()),
          (this.holdTime = this.currentTime));
      }
      complete() {
        (this.state !== "running" && this.play(),
          (this.state = "finished"),
          (this.holdTime = null));
      }
      finish() {
        (this.notifyFinished(),
          this.teardown(),
          (this.state = "finished"),
          this.options.onComplete?.());
      }
      cancel() {
        ((this.holdTime = null),
          (this.startTime = 0),
          this.tick(0),
          this.teardown(),
          this.options.onCancel?.());
      }
      teardown() {
        ((this.state = "idle"),
          this.stopDriver(),
          (this.startTime = this.holdTime = null));
      }
      stopDriver() {
        this.driver && (this.driver.stop(), (this.driver = void 0));
      }
      sample(t) {
        return ((this.startTime = 0), this.tick(t, !0));
      }
      attachTimeline(t) {
        return (
          this.options.allowFlatten &&
            ((this.options.type = "keyframes"),
            (this.options.ease = "linear"),
            this.initAnimation()),
          this.driver?.stop(),
          t.observe(this)
        );
      }
    };
  function Ly(e) {
    for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
  }
  var ir = (e) => (e * 180) / Math.PI,
    Hf = (e) => {
      let t = ir(Math.atan2(e[1], e[0]));
      return bf(t);
    },
    Ax = {
      x: 4,
      y: 5,
      translateX: 4,
      translateY: 5,
      scaleX: 0,
      scaleY: 3,
      scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
      rotate: Hf,
      rotateZ: Hf,
      skewX: (e) => ir(Math.atan(e[1])),
      skewY: (e) => ir(Math.atan(e[2])),
      skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
    },
    bf = (e) => ((e = e % 360), e < 0 && (e += 360), e),
    xy = Hf,
    Ty = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
    Dy = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
    wx = {
      x: 12,
      y: 13,
      z: 14,
      translateX: 12,
      translateY: 13,
      translateZ: 14,
      scaleX: Ty,
      scaleY: Dy,
      scale: (e) => (Ty(e) + Dy(e)) / 2,
      rotateX: (e) => bf(ir(Math.atan2(e[6], e[5]))),
      rotateY: (e) => bf(ir(Math.atan2(-e[2], e[0]))),
      rotateZ: xy,
      rotate: xy,
      skewX: (e) => ir(Math.atan(e[4])),
      skewY: (e) => ir(Math.atan(e[1])),
      skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
    };
  function uu(e) {
    return e.includes("scale") ? 1 : 0;
  }
  function lu(e, t) {
    if (!e || e === "none") return uu(t);
    let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),
      r,
      i;
    if (n) ((r = wx), (i = n));
    else {
      let a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
      ((r = Ax), (i = a));
    }
    if (!i) return uu(t);
    let o = r[t],
      s = i[1].split(",").map(Cx);
    return typeof o == "function" ? o(s) : s[o];
  }
  var Sy = (e, t) => {
    let { transform: n = "none" } = getComputedStyle(e);
    return lu(n, t);
  };
  function Cx(e) {
    return parseFloat(e.trim());
  }
  var Ct = [
      "transformPerspective",
      "x",
      "y",
      "z",
      "translateX",
      "translateY",
      "translateZ",
      "scale",
      "scaleX",
      "scaleY",
      "rotate",
      "rotateX",
      "rotateY",
      "rotateZ",
      "skew",
      "skewX",
      "skewY",
    ],
    at = new Set([...Ct, "pathRotation"]);
  var Kf = (e) => e === At || e === I,
    Ox = new Set(["x", "y", "z"]),
    kx = Ct.filter((e) => !Ox.has(e));
  function vy(e) {
    let t = [];
    return (
      kx.forEach((n) => {
        let r = e.getValue(n);
        r !== void 0 &&
          (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
      }),
      t
    );
  }
  var Xt = {
    width: (
      { x: e },
      { paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r },
    ) => {
      let i = e.max - e.min;
      return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
    },
    height: (
      { y: e },
      { paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r },
    ) => {
      let i = e.max - e.min;
      return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n);
    },
    top: (e, { top: t }) => parseFloat(t),
    left: (e, { left: t }) => parseFloat(t),
    bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
    right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
    x: (e, { transform: t }) => lu(t, "x"),
    y: (e, { transform: t }) => lu(t, "y"),
  };
  Xt.translateX = Xt.x;
  Xt.translateY = Xt.y;
  var or = new Set(),
    $f = !1,
    Xf = !1,
    Jf = !1;
  function Iy() {
    if (Xf) {
      let e = Array.from(or).filter((r) => r.needsMeasurement),
        t = new Set(e.map((r) => r.element)),
        n = new Map();
      (t.forEach((r) => {
        let i = vy(r);
        i.length && (n.set(r, i), r.render());
      }),
        e.forEach((r) => r.measureInitialState()),
        t.forEach((r) => {
          r.render();
          let i = n.get(r);
          i &&
            i.forEach(([o, s]) => {
              r.getValue(o)?.set(s);
            });
        }),
        e.forEach((r) => r.measureEndState()),
        e.forEach((r) => {
          r.suspendedScrollY !== void 0 &&
            window.scrollTo(0, r.suspendedScrollY);
        }));
    }
    ((Xf = !1), ($f = !1), or.forEach((e) => e.complete(Jf)), or.clear());
  }
  function Ey() {
    or.forEach((e) => {
      (e.readKeyframes(), e.needsMeasurement && (Xf = !0));
    });
  }
  function zy() {
    ((Jf = !0), Ey(), Iy(), (Jf = !1));
  }
  var Cn = class {
    constructor(t, n, r, i, o, s = !1) {
      ((this.state = "pending"),
        (this.isAsync = !1),
        (this.needsMeasurement = !1),
        (this.unresolvedKeyframes = [...t]),
        (this.onComplete = n),
        (this.name = r),
        (this.motionValue = i),
        (this.element = o),
        (this.isAsync = s));
    }
    scheduleResolve() {
      ((this.state = "scheduled"),
        this.isAsync
          ? (or.add(this),
            $f || (($f = !0), A.read(Ey), A.resolveKeyframes(Iy)))
          : (this.readKeyframes(), this.complete()));
    }
    readKeyframes() {
      let {
        unresolvedKeyframes: t,
        name: n,
        element: r,
        motionValue: i,
      } = this;
      if (t[0] === null) {
        let o = i?.get(),
          s = t[t.length - 1];
        if (o !== void 0) t[0] = o;
        else if (r && n) {
          let a = r.readValue(n, s);
          a != null && (t[0] = a);
        }
        (t[0] === void 0 && (t[0] = s), i && o === void 0 && i.set(t[0]));
      }
      Ly(t);
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t = !1) {
      ((this.state = "complete"),
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
        or.delete(this));
    }
    cancel() {
      this.state === "scheduled" && (or.delete(this), (this.state = "pending"));
    }
    resume() {
      this.state === "pending" && this.scheduleResolve();
    }
  };
  var Ay = (e) => e.startsWith("--");
  function cu(e, t, n) {
    Ay(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
  }
  var wy = {};
  function fu(e, t) {
    let n = Io(e);
    return () => wy[t] ?? n();
  }
  var Cy = fu(() => window.ScrollTimeline !== void 0, "scrollTimeline");
  var mu = fu(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing");
  var sr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`;
  var qf = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: sr([0, 0.65, 0.55, 1]),
    circOut: sr([0.55, 0, 1, 0.45]),
    backIn: sr([0.31, 0.01, 0.66, -0.59]),
    backOut: sr([0.33, 1.53, 0.69, 0.99]),
  };
  function em(e, t) {
    if (e)
      return typeof e == "function"
        ? mu()
          ? ou(e, t)
          : "ease-out"
        : Vo(e)
          ? sr(e)
          : Array.isArray(e)
            ? e.map((n) => em(n, t) || qf.easeOut)
            : qf[e];
  }
  function Oy(
    e,
    t,
    n,
    {
      delay: r = 0,
      duration: i = 300,
      repeat: o = 0,
      repeatType: s = "loop",
      ease: a = "easeOut",
      times: u,
    } = {},
    l = void 0,
  ) {
    let c = { [t]: n };
    u && (c.offset = u);
    let f = em(a, i);
    Array.isArray(f) && (c.easing = f);
    let m = {
      delay: r,
      duration: i,
      easing: Array.isArray(f) ? "linear" : f,
      fill: "both",
      iterations: o + 1,
      direction: s === "reverse" ? "alternate" : "normal",
    };
    return (l && (m.pseudoElement = l), e.animate(c, m));
  }
  function ar(e) {
    return typeof e == "function" && "applyToOptions" in e;
  }
  function ky({ type: e, ...t }) {
    return ar(e) && mu()
      ? e.applyToOptions(t)
      : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
  }
  var pi = class extends wn {
    constructor(t) {
      if (
        (super(),
        (this.finishedTime = null),
        (this.isStopped = !1),
        (this.manualStartTime = null),
        !t)
      )
        return;
      let {
        element: n,
        name: r,
        keyframes: i,
        pseudoElement: o,
        allowFlatten: s = !1,
        finalKeyframe: a,
        onComplete: u,
      } = t;
      ((this.isPseudoElement = !!o),
        (this.allowFlatten = s),
        (this.options = t),
        Te(
          typeof t.type != "string",
          `Mini animate() doesn't support "type" as a string.`,
          "mini-spring",
        ));
      let l = ky(t);
      ((this.animation = Oy(n, r, i, l, o)),
        l.autoplay === !1 && this.animation.pause(),
        (this.animation.onfinish = () => {
          if (((this.finishedTime = this.time), !o)) {
            let c = An(i, this.options, a, this.speed);
            (this.updateMotionValue && this.updateMotionValue(c),
              cu(n, r, c),
              this.animation.cancel());
          }
          (u?.(), this.notifyFinished());
        }));
    }
    play() {
      this.isStopped ||
        ((this.manualStartTime = null),
        this.animation.play(),
        this.state === "finished" && this.updateFinished());
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.finish?.();
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch {}
    }
    stop() {
      if (this.isStopped) return;
      this.isStopped = !0;
      let { state: t } = this;
      t === "idle" ||
        t === "finished" ||
        (this.updateMotionValue
          ? this.updateMotionValue()
          : this.commitStyles(),
        this.isPseudoElement || this.cancel());
    }
    commitStyles() {
      let t = this.options?.element;
      !this.isPseudoElement &&
        t?.isConnected &&
        this.animation.commitStyles?.();
    }
    get duration() {
      let t = this.animation.effect?.getComputedTiming?.().duration || 0;
      return pe(Number(t));
    }
    get iterationDuration() {
      let { delay: t = 0 } = this.options || {};
      return this.duration + pe(t);
    }
    get time() {
      return pe(Number(this.animation.currentTime) || 0);
    }
    set time(t) {
      let n = this.finishedTime !== null;
      ((this.manualStartTime = null),
        (this.finishedTime = null),
        (this.animation.currentTime = X(t)),
        n && this.animation.pause());
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(t) {
      (t < 0 && (this.finishedTime = null), (this.animation.playbackRate = t));
    }
    get state() {
      return this.finishedTime !== null ? "finished" : this.animation.playState;
    }
    get startTime() {
      return this.manualStartTime ?? Number(this.animation.startTime);
    }
    set startTime(t) {
      this.manualStartTime = this.animation.startTime = t;
    }
    attachTimeline({ timeline: t, rangeStart: n, rangeEnd: r, observe: i }) {
      return (
        this.allowFlatten &&
          this.animation.effect?.updateTiming({ easing: "linear" }),
        (this.animation.onfinish = null),
        t && Cy()
          ? ((this.animation.timeline = t),
            n && (this.animation.rangeStart = n),
            r && (this.animation.rangeEnd = r),
            $)
          : i(this)
      );
    }
  };
  var Py = { anticipate: Ao, backInOut: zo, circInOut: Oo };
  function Px(e) {
    return e in Py;
  }
  function Yy(e) {
    typeof e.ease == "string" && Px(e.ease) && (e.ease = Py[e.ease]);
  }
  var tm = 10,
    pu = class extends pi {
      constructor(t) {
        (Yy(t),
          au(t),
          super(t),
          t.startTime !== void 0 &&
            t.autoplay !== !1 &&
            (this.startTime = t.startTime),
          (this.options = t));
      }
      updateMotionValue(t) {
        let {
          motionValue: n,
          onUpdate: r,
          onComplete: i,
          element: o,
          ...s
        } = this.options;
        if (!n) return;
        if (t !== void 0) {
          n.set(t);
          return;
        }
        let a = new $t({ ...s, autoplay: !1 }),
          u = Math.max(tm, J.now() - this.startTime),
          l = ue(0, tm, u - tm),
          c = a.sample(u).value,
          { name: f } = this.options;
        (o && f && cu(o, f, c),
          n.setWithVelocity(a.sample(Math.max(0, u - l)).value, c, l),
          a.stop());
      }
    };
  var nm = (e, t) =>
    t === "zIndex"
      ? !1
      : !!(
          typeof e == "number" ||
          Array.isArray(e) ||
          (typeof e == "string" &&
            (le.test(e) || e === "0") &&
            !e.startsWith("url("))
        );
  function Yx(e) {
    let t = e[0];
    if (e.length === 1) return !0;
    for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
  }
  function Vy(e, t, n, r) {
    let i = e[0];
    if (i === null) return !1;
    if (t === "display" || t === "visibility") return !0;
    let o = e[e.length - 1],
      s = nm(i, t),
      a = nm(o, t);
    return (
      Nt(
        s === a,
        `You are trying to animate ${t} from "${i}" to "${o}". "${s ? o : i}" is not an animatable value.`,
        "value-not-animatable",
      ),
      !s || !a ? !1 : Yx(e) || ((n === "spring" || ar(n)) && r)
    );
  }
  function Ho(e) {
    ((e.duration = 0), (e.type = "keyframes"));
  }
  var du = new Set([
    "opacity",
    "clipPath",
    "filter",
    "transform",
    "backgroundColor",
  ]);
  var Vx = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
  function Uy(e) {
    for (let t = 0; t < e.length; t++)
      if (typeof e[t] == "string" && Vx.test(e[t])) return !0;
    return !1;
  }
  var Ux = new Set([
      "color",
      "backgroundColor",
      "outlineColor",
      "fill",
      "stroke",
      "borderColor",
      "borderTopColor",
      "borderRightColor",
      "borderBottomColor",
      "borderLeftColor",
    ]),
    Rx = Io(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
  function Ry(e) {
    let {
        motionValue: t,
        name: n,
        repeatDelay: r,
        repeatType: i,
        damping: o,
        type: s,
        keyframes: a,
      } = e,
      u = t?.owner?.current;
    if (!(u instanceof HTMLElement) && !(u instanceof SVGElement)) return !1;
    let { onUpdate: l, transformTemplate: c } = t.owner.getProps();
    return (
      Rx() &&
      n &&
      (du.has(n) || (Ux.has(n) && Uy(a))) &&
      (n !== "transform" || !c) &&
      !l &&
      !r &&
      i !== "mirror" &&
      o !== 0 &&
      s !== "inertia"
    );
  }
  var Qx = 40,
    Mu = class extends wn {
      constructor({
        autoplay: t = !0,
        delay: n = 0,
        type: r = "keyframes",
        repeat: i = 0,
        repeatDelay: o = 0,
        repeatType: s = "loop",
        keyframes: a,
        name: u,
        motionValue: l,
        element: c,
        ...f
      }) {
        (super(),
          (this.stop = () => {
            (this._animation && (this._animation.stop(), this.stopTimeline?.()),
              this.keyframeResolver?.cancel());
          }),
          (this.createdAt = J.now()));
        let m = {
            autoplay: t,
            delay: n,
            type: r,
            repeat: i,
            repeatDelay: o,
            repeatType: s,
            name: u,
            motionValue: l,
            element: c,
            ...f,
          },
          y = c?.KeyframeResolver || Cn;
        ((this.keyframeResolver = new y(
          a,
          (h, g, N) => this.onKeyframesResolved(h, g, m, !N),
          u,
          l,
          c,
        )),
          this.keyframeResolver?.scheduleResolve());
      }
      onKeyframesResolved(t, n, r, i) {
        this.keyframeResolver = void 0;
        let {
          name: o,
          type: s,
          velocity: a,
          delay: u,
          isHandoff: l,
          onUpdate: c,
        } = r;
        this.resolvedAt = J.now();
        let f = !0;
        Vy(t, o, s, a) ||
          ((f = !1),
          (we.instantAnimations || !u) && c?.(An(t, r, n)),
          (t[0] = t[t.length - 1]),
          Ho(r),
          (r.repeat = 0));
        let y = {
            startTime: i
              ? this.resolvedAt
                ? this.resolvedAt - this.createdAt > Qx
                  ? this.resolvedAt
                  : this.createdAt
                : this.createdAt
              : void 0,
            finalKeyframe: n,
            ...r,
            keyframes: t,
          },
          h = f && !l && Ry(y),
          g = y.motionValue?.owner?.current,
          N;
        if (h)
          try {
            N = new pu({ ...y, element: g });
          } catch {
            N = new $t(y);
          }
        else N = new $t(y);
        (N.finished
          .then(() => {
            this.notifyFinished();
          })
          .catch($),
          this.pendingTimeline &&
            ((this.stopTimeline = N.attachTimeline(this.pendingTimeline)),
            (this.pendingTimeline = void 0)),
          (this._animation = N));
      }
      get finished() {
        return this._animation ? this.animation.finished : this._finished;
      }
      then(t, n) {
        return this.finished.finally(t).then(() => {});
      }
      get animation() {
        return (
          this._animation || (this.keyframeResolver?.resume(), zy()),
          this._animation
        );
      }
      get duration() {
        return this.animation.duration;
      }
      get iterationDuration() {
        return this.animation.iterationDuration;
      }
      get time() {
        return this.animation.time;
      }
      set time(t) {
        this.animation.time = t;
      }
      get speed() {
        return this.animation.speed;
      }
      get state() {
        return this.animation.state;
      }
      set speed(t) {
        this.animation.speed = t;
      }
      get startTime() {
        return this.animation.startTime;
      }
      attachTimeline(t) {
        return (
          this._animation
            ? (this.stopTimeline = this.animation.attachTimeline(t))
            : (this.pendingTimeline = t),
          () => this.stop()
        );
      }
      play() {
        this.animation.play();
      }
      pause() {
        this.animation.pause();
      }
      complete() {
        this.animation.complete();
      }
      cancel() {
        (this._animation && this.animation.cancel(),
          this.keyframeResolver?.cancel());
      }
    };
  var hu = class {
    constructor(t) {
      ((this.stop = () => this.runAll("stop")),
        (this.animations = t.filter(Boolean)));
    }
    get finished() {
      return Promise.all(this.animations.map((t) => t.finished));
    }
    getAll(t) {
      return this.animations[0][t];
    }
    setAll(t, n) {
      for (let r = 0; r < this.animations.length; r++)
        this.animations[r][t] = n;
    }
    attachTimeline(t) {
      let n = this.animations.map((r) => r.attachTimeline(t));
      return () => {
        n.forEach((r, i) => {
          (r && r(), this.animations[i].stop());
        });
      };
    }
    get time() {
      return this.getAll("time");
    }
    set time(t) {
      this.setAll("time", t);
    }
    get speed() {
      return this.getAll("speed");
    }
    set speed(t) {
      this.setAll("speed", t);
    }
    get state() {
      return this.getAll("state");
    }
    get startTime() {
      return this.getAll("startTime");
    }
    get duration() {
      return Qy(this.animations, "duration");
    }
    get iterationDuration() {
      return Qy(this.animations, "iterationDuration");
    }
    runAll(t) {
      this.animations.forEach((n) => n[t]());
    }
    play() {
      this.runAll("play");
    }
    pause() {
      this.runAll("pause");
    }
    cancel() {
      this.runAll("cancel");
    }
    complete() {
      this.runAll("complete");
    }
  };
  function Qy(e, t) {
    let n = 0;
    for (let r = 0; r < e.length; r++) {
      let i = e[r][t];
      i !== null && i > n && (n = i);
    }
    return n;
  }
  var bo = class extends hu {
    then(t, n) {
      return this.finished.finally(t).then(() => {});
    }
  };
  function yu(e, t, n, r = 0, i = 1) {
    let o = Array.from(e)
        .sort((l, c) => l.sortNodePosition(c))
        .indexOf(t),
      s = e.size,
      a = (s - 1) * r;
    return typeof n == "function" ? n(o, s) : i === 1 ? o * r : a - o * r;
  }
  var Fy = 30,
    Fx = (e) => !isNaN(parseFloat(e)),
    rm = { current: void 0 },
    gu = class {
      constructor(t, n = {}) {
        ((this.canTrackVelocity = null),
          (this.events = {}),
          (this.updateAndNotify = (r) => {
            let i = J.now();
            if (
              (this.updatedAt !== i && this.setPrevFrameValue(),
              (this.prev = this.current),
              this.setCurrent(r),
              this.current !== this.prev &&
                (this.events.change?.notify(this.current), this.dependents))
            )
              for (let o of this.dependents) o.dirty();
          }),
          (this.hasAnimated = !1),
          this.setCurrent(t),
          (this.owner = n.owner));
      }
      setCurrent(t) {
        ((this.current = t),
          (this.updatedAt = J.now()),
          this.canTrackVelocity === null &&
            t !== void 0 &&
            (this.canTrackVelocity = Fx(this.current)));
      }
      setPrevFrameValue(t = this.current) {
        ((this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt));
      }
      onChange(t) {
        return this.on("change", t);
      }
      on(t, n) {
        this.events[t] || (this.events[t] = new Ht());
        let r = this.events[t].add(n);
        return t === "change"
          ? () => {
              (r(),
                A.read(() => {
                  this.events.change.getSize() || this.stop();
                }));
            }
          : r;
      }
      clearListeners() {
        for (let t in this.events) this.events[t].clear();
      }
      attach(t, n) {
        ((this.passiveEffect = t), (this.stopPassiveEffect = n));
      }
      set(t) {
        this.passiveEffect
          ? this.passiveEffect(t, this.updateAndNotify)
          : this.updateAndNotify(t);
      }
      setWithVelocity(t, n, r) {
        (this.set(n),
          (this.prev = void 0),
          (this.prevFrameValue = t),
          (this.prevUpdatedAt = this.updatedAt - r));
      }
      jump(t, n = !0) {
        (this.updateAndNotify(t),
          (this.prev = t),
          (this.prevUpdatedAt = this.prevFrameValue = void 0),
          n && this.stop(),
          this.stopPassiveEffect && this.stopPassiveEffect());
      }
      dirty() {
        this.events.change?.notify(this.current);
      }
      addDependent(t) {
        (this.dependents || (this.dependents = new Set()),
          this.dependents.add(t));
      }
      removeDependent(t) {
        this.dependents && this.dependents.delete(t);
      }
      get() {
        return (rm.current && rm.current.push(this), this.current);
      }
      getPrevious() {
        return this.prev;
      }
      getVelocity() {
        let t = J.now();
        if (
          !this.canTrackVelocity ||
          this.prevFrameValue === void 0 ||
          t - this.updatedAt > Fy
        )
          return 0;
        let n = Math.min(this.updatedAt - this.prevUpdatedAt, Fy);
        return Eo(
          parseFloat(this.current) - parseFloat(this.prevFrameValue),
          n,
        );
      }
      start(t) {
        return (
          this.stop(),
          new Promise((n) => {
            ((this.hasAnimated = !0),
              (this.animation = t(n)),
              this.events.animationStart &&
                this.events.animationStart.notify());
          }).then(() => {
            (this.events.animationComplete &&
              this.events.animationComplete.notify(),
              this.clearAnimation());
          })
        );
      }
      stop() {
        (this.animation &&
          (this.animation.stop(),
          this.events.animationCancel && this.events.animationCancel.notify()),
          this.clearAnimation());
      }
      isAnimating() {
        return !!this.animation;
      }
      clearAnimation() {
        delete this.animation;
      }
      destroy() {
        (this.dependents?.clear(),
          this.events.destroy?.notify(),
          this.clearListeners(),
          this.stop(),
          this.stopPassiveEffect && this.stopPassiveEffect());
      }
    };
  function Se(e, t) {
    return new gu(e, t);
  }
  function ju(e, t) {
    if (e?.inherit && t) {
      let { inherit: n, ...r } = e;
      return { ...t, ...r };
    }
    return e;
  }
  function di(e, t) {
    let n = e?.[t] ?? e?.default ?? e;
    return n !== e ? ju(n, e) : n;
  }
  var Bx = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
    Wx = (e) => ({
      type: "spring",
      stiffness: 550,
      damping: e === 0 ? 2 * Math.sqrt(550) : 30,
      restSpeed: 10,
    }),
    _x = { type: "keyframes", duration: 0.8 },
    Gx = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
    By = (e, { keyframes: t }) =>
      t.length > 2
        ? _x
        : at.has(e)
          ? e.startsWith("scale")
            ? Wx(t[1])
            : Bx
          : Gx;
  var Zx = new Set([
    "when",
    "delay",
    "delayChildren",
    "staggerChildren",
    "staggerDirection",
    "repeat",
    "repeatType",
    "repeatDelay",
    "from",
    "elapsed",
  ]);
  function Wy(e) {
    for (let t in e) if (!Zx.has(t)) return !0;
    return !1;
  }
  var ur =
    (e, t, n, r = {}, i, o) =>
    (s) => {
      let a = di(r, e) || {},
        u = a.delay || r.delay || 0,
        { elapsed: l = 0 } = r;
      l = l - X(u);
      let c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -l,
        onUpdate: (m) => {
          (t.set(m), a.onUpdate && a.onUpdate(m));
        },
        onComplete: () => {
          (s(), a.onComplete && a.onComplete());
        },
        name: e,
        motionValue: t,
        element: o ? void 0 : i,
      };
      (Wy(a) || Object.assign(c, By(e, c)),
        c.duration && (c.duration = X(c.duration)),
        c.repeatDelay && (c.repeatDelay = X(c.repeatDelay)),
        c.from !== void 0 && (c.keyframes[0] = c.from));
      let f = !1;
      if (
        ((c.type === !1 || (c.duration === 0 && !c.repeatDelay)) &&
          (Ho(c), c.delay === 0 && (f = !0)),
        (we.instantAnimations ||
          we.skipAnimations ||
          i?.shouldSkipAnimations ||
          a.skipAnimations) &&
          ((f = !0), Ho(c), (c.delay = 0)),
        (c.allowFlatten = !a.type && !a.ease),
        f && !o && t.get() !== void 0)
      ) {
        let m = An(c.keyframes, a);
        if (m !== void 0) {
          A.update(() => {
            (c.onUpdate(m), c.onComplete());
          });
          return;
        }
      }
      return a.isSync ? new $t(c) : new Mu(c);
    };
  var Hx = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
  function bx(e) {
    let t = Hx.exec(e);
    if (!t) return [,];
    let [, n, r, i] = t;
    return [`--${n ?? r}`, i];
  }
  var Kx = 4;
  function im(e, t, n = 1) {
    Te(
      n <= Kx,
      `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`,
      "max-css-var-depth",
    );
    let [r, i] = bx(e);
    if (!r) return;
    let o = window.getComputedStyle(t).getPropertyValue(r);
    if (o) {
      let s = o.trim();
      return Do(s) ? parseFloat(s) : s;
    }
    return ui(i) ? im(i, t, n + 1) : i;
  }
  function _y(e) {
    let t = [{}, {}];
    return (
      e?.values.forEach((n, r) => {
        ((t[0][r] = n.get()), (t[1][r] = n.getVelocity()));
      }),
      t
    );
  }
  function lr(e, t, n, r) {
    if (typeof t == "function") {
      let [i, o] = _y(r);
      t = t(n !== void 0 ? n : e.custom, i, o);
    }
    if (
      (typeof t == "string" && (t = e.variants && e.variants[t]),
      typeof t == "function")
    ) {
      let [i, o] = _y(r);
      t = t(n !== void 0 ? n : e.custom, i, o);
    }
    return t;
  }
  function Ze(e, t, n) {
    let r = e.getProps();
    return lr(r, t, n !== void 0 ? n : r.custom, e);
  }
  var Nu = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...Ct,
  ]);
  var Ko = (e) => Array.isArray(e);
  function $x(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Se(n));
  }
  function Xx(e) {
    return Ko(e) ? e[e.length - 1] || 0 : e;
  }
  function Gy(e, t) {
    let n = Ze(e, t),
      { transitionEnd: r = {}, transition: i = {}, ...o } = n || {};
    o = { ...o, ...r };
    for (let s in o) {
      let a = Xx(o[s]);
      $x(e, s, a);
    }
  }
  var P = (e) => !!(e && e.getVelocity);
  function Zy(e) {
    return !!(P(e) && e.add);
  }
  function Mi(e, t) {
    let n = e.getValue("willChange");
    if (Zy(n)) return n.add(t);
    if (!n && we.WillChange) {
      let r = new we.WillChange("auto");
      (e.addValue("willChange", r), r.add(t));
    }
  }
  function hi(e) {
    return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
  }
  var Hy = "framerAppearId",
    $o = "data-" + hi(Hy);
  function Lu(e) {
    return e.props[$o];
  }
  function Jx({ protectedKeys: e, needsAnimating: t }, n) {
    let r = e.hasOwnProperty(n) && t[n] !== !0;
    return ((t[n] = !1), r);
  }
  function cr(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
    let { transition: o, transitionEnd: s, ...a } = t,
      u = e.getDefaultTransition();
    o = o ? ju(o, u) : u;
    let l = o?.reduceMotion,
      c = o?.skipAnimations;
    r && (o = r);
    let f = [],
      m = i && e.animationState && e.animationState.getState()[i],
      y = o?.path;
    y && y.animateVisualElement(e, a, o, n, f);
    for (let h in a) {
      let g = e.getValue(h, e.latestValues[h] ?? null),
        N = a[h];
      if (N === void 0 || (m && Jx(m, h))) continue;
      let d = { delay: n, ...di(o || {}, h) };
      c && (d.skipAnimations = !0);
      let p = g.get();
      if (
        p !== void 0 &&
        !g.isAnimating() &&
        !Array.isArray(N) &&
        N === p &&
        !d.velocity
      ) {
        A.update(() => g.set(N));
        continue;
      }
      let M = !1;
      if (window.MotionHandoffAnimation) {
        let S = Lu(e);
        if (S) {
          let D = window.MotionHandoffAnimation(S, h, A);
          D !== null && ((d.startTime = D), (M = !0));
        }
      }
      Mi(e, h);
      let j = l ?? e.shouldReduceMotion;
      g.start(ur(h, g, N, j && Nu.has(h) ? { type: !1 } : d, e, M));
      let L = g.animation;
      L && f.push(L);
    }
    if (s) {
      let h = () =>
        A.update(() => {
          s && Gy(e, s);
        });
      f.length ? Promise.all(f).then(h) : h();
    }
    return f;
  }
  function xu(e, t, n = {}) {
    let r = Ze(e, t, n.type === "exit" ? e.presenceContext?.custom : void 0),
      { transition: i = e.getDefaultTransition() || {} } = r || {};
    n.transitionOverride && (i = n.transitionOverride);
    let o = r ? () => Promise.all(cr(e, r, n)) : () => Promise.resolve(),
      s =
        e.variantChildren && e.variantChildren.size
          ? (u = 0) => {
              let {
                delayChildren: l = 0,
                staggerChildren: c,
                staggerDirection: f,
              } = i;
              return qx(e, t, u, l, c, f, n);
            }
          : () => Promise.resolve(),
      { when: a } = i;
    if (a) {
      let [u, l] = a === "beforeChildren" ? [o, s] : [s, o];
      return u().then(() => l());
    } else return Promise.all([o(), s(n.delay)]);
  }
  function qx(e, t, n = 0, r = 0, i = 0, o = 1, s) {
    let a = [];
    for (let u of e.variantChildren)
      (u.notify("AnimationStart", t),
        a.push(
          xu(u, t, {
            ...s,
            delay:
              n +
              (typeof r == "function" ? 0 : r) +
              yu(e.variantChildren, u, r, i, o),
          }).then(() => u.notify("AnimationComplete", t)),
        ));
    return Promise.all(a);
  }
  function by(e, t, n = {}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
      let i = t.map((o) => xu(e, o, n));
      r = Promise.all(i);
    } else if (typeof t == "string") r = xu(e, t, n);
    else {
      let i = typeof t == "function" ? Ze(e, t, n.custom) : t;
      r = Promise.all(cr(e, i, n));
    }
    return r.then(() => {
      e.notify("AnimationComplete", t);
    });
  }
  var Ky = { test: (e) => e === "auto", parse: (e) => e };
  var Tu = (e) => (t) => t.test(e);
  var om = [At, I, De, st, Qf, Rf, Ky],
    sm = (e) => om.find(Tu(e));
  function $y(e) {
    return typeof e == "number"
      ? e === 0
      : e !== null
        ? e === "none" || e === "0" || vo(e)
        : !0;
  }
  var eT = new Set(["brightness", "contrast", "saturate", "opacity"]);
  function tT(e) {
    let [t, n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow") return e;
    let [r] = n.match(li) || [];
    if (!r) return e;
    let i = n.replace(r, ""),
      o = eT.has(t) ? 1 : 0;
    return (r !== n && (o *= 100), t + "(" + o + i + ")");
  }
  var nT = /\b([a-z-]*)\(.*?\)/gu,
    Xo = {
      ...le,
      getAnimatableNone: (e) => {
        let t = e.match(nT);
        return t ? t.map(tT).join(" ") : e;
      },
    };
  var Jo = {
    ...le,
    getAnimatableNone: (e) => {
      let t = le.parse(e);
      return le.createTransformer(e)(
        t.map((r) =>
          typeof r == "number"
            ? 0
            : typeof r == "object"
              ? { ...r, alpha: 1 }
              : r,
        ),
      );
    },
  };
  var am = { ...At, transform: Math.round };
  var Xy = {
    rotate: st,
    pathRotation: st,
    rotateX: st,
    rotateY: st,
    rotateZ: st,
    scale: Qo,
    scaleX: Qo,
    scaleY: Qo,
    scaleZ: Qo,
    skew: st,
    skewX: st,
    skewY: st,
    distance: I,
    translateX: I,
    translateY: I,
    translateZ: I,
    x: I,
    y: I,
    z: I,
    perspective: I,
    transformPerspective: I,
    opacity: bt,
    originX: tu,
    originY: tu,
    originZ: I,
  };
  var fr = {
    borderWidth: I,
    borderTopWidth: I,
    borderRightWidth: I,
    borderBottomWidth: I,
    borderLeftWidth: I,
    borderRadius: I,
    borderTopLeftRadius: I,
    borderTopRightRadius: I,
    borderBottomRightRadius: I,
    borderBottomLeftRadius: I,
    width: I,
    maxWidth: I,
    height: I,
    maxHeight: I,
    top: I,
    right: I,
    bottom: I,
    left: I,
    inset: I,
    insetBlock: I,
    insetBlockStart: I,
    insetBlockEnd: I,
    insetInline: I,
    insetInlineStart: I,
    insetInlineEnd: I,
    padding: I,
    paddingTop: I,
    paddingRight: I,
    paddingBottom: I,
    paddingLeft: I,
    paddingBlock: I,
    paddingBlockStart: I,
    paddingBlockEnd: I,
    paddingInline: I,
    paddingInlineStart: I,
    paddingInlineEnd: I,
    margin: I,
    marginTop: I,
    marginRight: I,
    marginBottom: I,
    marginLeft: I,
    marginBlock: I,
    marginBlockStart: I,
    marginBlockEnd: I,
    marginInline: I,
    marginInlineStart: I,
    marginInlineEnd: I,
    fontSize: I,
    backgroundPositionX: I,
    backgroundPositionY: I,
    ...Xy,
    zIndex: am,
    fillOpacity: bt,
    strokeOpacity: bt,
    numOctaves: am,
  };
  var rT = {
      ...fr,
      color: Z,
      backgroundColor: Z,
      outlineColor: Z,
      fill: Z,
      stroke: Z,
      borderColor: Z,
      borderTopColor: Z,
      borderRightColor: Z,
      borderBottomColor: Z,
      borderLeftColor: Z,
      filter: Xo,
      WebkitFilter: Xo,
      mask: Jo,
      WebkitMask: Jo,
    },
    Du = (e) => rT[e];
  var iT = new Set([Xo, Jo]);
  function Su(e, t) {
    let n = Du(e);
    return (
      iT.has(n) || (n = le),
      n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
    );
  }
  var oT = new Set(["auto", "none", "0"]);
  function Jy(e, t, n) {
    let r = 0,
      i;
    for (; r < e.length && !i;) {
      let o = e[r];
      (typeof o == "string" && !oT.has(o) && zn(o).values.length && (i = e[r]),
        r++);
    }
    if (i && n) for (let o of t) e[o] = Su(n, i);
  }
  var vu = class extends Cn {
    constructor(t, n, r, i, o) {
      super(t, n, r, i, o, !0);
    }
    readKeyframes() {
      let { unresolvedKeyframes: t, element: n, name: r } = this;
      if (!n || !n.current) return;
      super.readKeyframes();
      for (let c = 0; c < t.length; c++) {
        let f = t[c];
        if (typeof f == "string" && ((f = f.trim()), ui(f))) {
          let m = im(f, n.current);
          (m !== void 0 && (t[c] = m),
            c === t.length - 1 && (this.finalKeyframe = f));
        }
      }
      if ((this.resolveNoneKeyframes(), !Nu.has(r) || t.length !== 2)) return;
      let [i, o] = t,
        s = sm(i),
        a = sm(o),
        u = Vf(i),
        l = Vf(o);
      if (u !== l && Xt[r]) {
        this.needsMeasurement = !0;
        return;
      }
      if (s !== a)
        if (Kf(s) && Kf(a))
          for (let c = 0; c < t.length; c++) {
            let f = t[c];
            typeof f == "string" && (t[c] = parseFloat(f));
          }
        else Xt[r] && (this.needsMeasurement = !0);
    }
    resolveNoneKeyframes() {
      let { unresolvedKeyframes: t, name: n } = this,
        r = [];
      for (let i = 0; i < t.length; i++)
        (t[i] === null || $y(t[i])) && r.push(i);
      r.length && Jy(t, r, n);
    }
    measureInitialState() {
      let { element: t, unresolvedKeyframes: n, name: r } = this;
      if (!t || !t.current) return;
      (r === "height" && (this.suspendedScrollY = window.pageYOffset),
        (this.measuredOrigin = Xt[r](
          t.measureViewportBox(),
          window.getComputedStyle(t.current),
        )),
        (n[0] = this.measuredOrigin));
      let i = n[n.length - 1];
      i !== void 0 && t.getValue(r, i).jump(i, !1);
    }
    measureEndState() {
      let { element: t, name: n, unresolvedKeyframes: r } = this;
      if (!t || !t.current) return;
      let i = t.getValue(n);
      i && i.jump(this.measuredOrigin, !1);
      let o = r.length - 1,
        s = r[o];
      ((r[o] = Xt[n](
        t.measureViewportBox(),
        window.getComputedStyle(t.current),
      )),
        s !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = s),
        this.removedTransforms?.length &&
          this.removedTransforms.forEach(([a, u]) => {
            t.getValue(a).set(u);
          }),
        this.resolveNoneKeyframes());
    }
  };
  var qo = [
    "borderTopLeftRadius",
    "borderTopRightRadius",
    "borderBottomRightRadius",
    "borderBottomLeftRadius",
  ];
  function mr(e, t, n) {
    if (e == null) return [];
    if (e instanceof EventTarget) return [e];
    if (typeof e == "string") {
      let r = document;
      t && (r = t.current);
      let i = n?.[e] ?? r.querySelectorAll(e);
      return i ? Array.from(i) : [];
    }
    return Array.from(e).filter((r) => r != null);
  }
  var es = (e, t) => (t && typeof e == "number" ? t.transform(e) : e);
  function qy(e) {
    return So(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
  }
  var { schedule: pr, cancel: sT } = Xa(queueMicrotask, !1);
  var ut = { x: !1, y: !1 };
  function Iu() {
    return ut.x || ut.y;
  }
  function um(e) {
    return e === "x" || e === "y"
      ? ut[e]
        ? null
        : ((ut[e] = !0),
          () => {
            ut[e] = !1;
          })
      : ut.x || ut.y
        ? null
        : ((ut.x = ut.y = !0),
          () => {
            ut.x = ut.y = !1;
          });
  }
  function Eu(e, t) {
    let n = mr(e),
      r = new AbortController(),
      i = { passive: !0, ...t, signal: r.signal };
    return [n, i, () => r.abort()];
  }
  function aT(e) {
    return !(e.pointerType === "touch" || Iu());
  }
  function lm(e, t, n = {}) {
    let [r, i, o] = Eu(e, n);
    return (
      r.forEach((s) => {
        let a = !1,
          u = !1,
          l,
          c = () => {
            s.removeEventListener("pointerleave", h);
          },
          f = (N) => {
            (l && (l(N), (l = void 0)), c());
          },
          m = (N) => {
            ((a = !1),
              window.removeEventListener("pointerup", m),
              window.removeEventListener("pointercancel", m),
              u && ((u = !1), f(N)));
          },
          y = () => {
            ((a = !0),
              window.addEventListener("pointerup", m, i),
              window.addEventListener("pointercancel", m, i));
          },
          h = (N) => {
            if (N.pointerType !== "touch") {
              if (a) {
                u = !0;
                return;
              }
              f(N);
            }
          },
          g = (N) => {
            if (!aT(N)) return;
            u = !1;
            let d = t(s, N);
            typeof d == "function" &&
              ((l = d), s.addEventListener("pointerleave", h, i));
          };
        (s.addEventListener("pointerenter", g, i),
          s.addEventListener("pointerdown", y, i));
      }),
      o
    );
  }
  var cm = (e, t) => (t ? (e === t ? !0 : cm(e, t.parentElement)) : !1);
  var dr = (e) =>
    e.pointerType === "mouse"
      ? typeof e.button != "number" || e.button <= 0
      : e.isPrimary !== !1;
  var uT = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
  function fm(e) {
    return uT.has(e.tagName) || e.isContentEditable === !0;
  }
  var lT = new Set(["INPUT", "SELECT", "TEXTAREA"]);
  function mm(e) {
    return lT.has(e.tagName) || e.isContentEditable === !0;
  }
  var yi = new WeakSet();
  function eg(e) {
    return (t) => {
      t.key === "Enter" && e(t);
    };
  }
  function pm(e, t) {
    e.dispatchEvent(
      new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }),
    );
  }
  var tg = (e, t) => {
    let n = e.currentTarget;
    if (!n) return;
    let r = eg(() => {
      if (yi.has(n)) return;
      pm(n, "down");
      let i = eg(() => {
          pm(n, "up");
        }),
        o = () => pm(n, "cancel");
      (n.addEventListener("keyup", i, t), n.addEventListener("blur", o, t));
    });
    (n.addEventListener("keydown", r, t),
      n.addEventListener("blur", () => n.removeEventListener("keydown", r), t));
  };
  function ng(e) {
    return dr(e) && !Iu();
  }
  var rg = new WeakSet();
  function dm(e, t, n = {}) {
    let [r, i, o] = Eu(e, n),
      s = (a) => {
        let u = a.currentTarget;
        if (!ng(a) || rg.has(a)) return;
        (yi.add(u), n.stopPropagation && rg.add(a));
        let l = t(u, a),
          c = { ...i, capture: !0 },
          f = (h, g) => {
            (window.removeEventListener("pointerup", m, c),
              window.removeEventListener("pointercancel", y, c),
              yi.has(u) && yi.delete(u),
              ng(h) && typeof l == "function" && l(h, { success: g }));
          },
          m = (h) => {
            f(
              h,
              u === window ||
                u === document ||
                n.useGlobalTarget ||
                cm(u, h.target),
            );
          },
          y = (h) => {
            f(h, !1);
          };
        (window.addEventListener("pointerup", m, c),
          window.addEventListener("pointercancel", y, c));
      };
    return (
      r.forEach((a) => {
        ((n.useGlobalTarget ? window : a).addEventListener("pointerdown", s, i),
          qy(a) &&
            (a.addEventListener("focus", (l) => tg(l, i)),
            !fm(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0)));
      }),
      o
    );
  }
  function Jt(e) {
    return So(e) && "ownerSVGElement" in e;
  }
  var zu = new WeakMap(),
    Au,
    ig = (e, t, n) => (r, i) =>
      i && i[0]
        ? i[0][e + "Size"]
        : Jt(r) && "getBBox" in r
          ? r.getBBox()[t]
          : r[n],
    cT = ig("inline", "width", "offsetWidth"),
    fT = ig("block", "height", "offsetHeight");
  function mT({ target: e, borderBoxSize: t }) {
    zu.get(e)?.forEach((n) => {
      n(e, {
        get width() {
          return cT(e, t);
        },
        get height() {
          return fT(e, t);
        },
      });
    });
  }
  function pT(e) {
    e.forEach(mT);
  }
  function dT() {
    typeof ResizeObserver > "u" || (Au = new ResizeObserver(pT));
  }
  function og(e, t) {
    Au || dT();
    let n = mr(e);
    return (
      n.forEach((r) => {
        let i = zu.get(r);
        (i || ((i = new Set()), zu.set(r, i)), i.add(t), Au?.observe(r));
      }),
      () => {
        n.forEach((r) => {
          let i = zu.get(r);
          (i?.delete(t), i?.size || Au?.unobserve(r));
        });
      }
    );
  }
  var wu = new Set(),
    gi;
  function MT() {
    ((gi = () => {
      let e = {
        get width() {
          return window.innerWidth;
        },
        get height() {
          return window.innerHeight;
        },
      };
      wu.forEach((t) => t(e));
    }),
      window.addEventListener("resize", gi));
  }
  function sg(e) {
    return (
      wu.add(e),
      gi || MT(),
      () => {
        (wu.delete(e),
          !wu.size &&
            typeof gi == "function" &&
            (window.removeEventListener("resize", gi), (gi = void 0)));
      }
    );
  }
  function Cu(e, t) {
    return typeof e == "function" ? sg(e) : og(e, t);
  }
  var Mr = { value: null, addProjectionMetrics: null };
  function ts(e) {
    return Jt(e) && e.tagName === "svg";
  }
  var hT = [...om, Z, le],
    ag = (e) => hT.find(Tu(e));
  var Mm = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
    On = () => ({ x: Mm(), y: Mm() }),
    hm = () => ({ min: 0, max: 0 }),
    B = () => ({ x: hm(), y: hm() });
  var qt = new WeakMap();
  function en(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function";
  }
  function Ot(e) {
    return typeof e == "string" || Array.isArray(e);
  }
  var Ou = [
      "animate",
      "whileInView",
      "whileFocus",
      "whileHover",
      "whileTap",
      "whileDrag",
      "exit",
    ],
    ns = ["initial", ...Ou];
  function kn(e) {
    return en(e.animate) || ns.some((t) => Ot(e[t]));
  }
  function rs(e) {
    return !!(kn(e) || e.variants);
  }
  function ug(e, t, n) {
    for (let r in t) {
      let i = t[r],
        o = n[r];
      if (P(i)) e.addValue(r, i);
      else if (P(o)) e.addValue(r, Se(i, { owner: e }));
      else if (o !== i)
        if (e.hasValue(r)) {
          let s = e.getValue(r);
          s.liveStyle === !0 ? s.jump(i) : s.hasAnimated || s.set(i);
        } else {
          let s = e.getStaticValue(r);
          e.addValue(r, Se(s !== void 0 ? s : i, { owner: e }));
        }
    }
    for (let r in n) t[r] === void 0 && e.removeValue(r);
    return t;
  }
  var Pn = { current: null },
    hr = { current: !1 };
  var yT = typeof window < "u";
  function is() {
    if (((hr.current = !0), !!yT))
      if (window.matchMedia) {
        let e = window.matchMedia("(prefers-reduced-motion)"),
          t = () => (Pn.current = e.matches);
        (e.addEventListener("change", t), t());
      } else Pn.current = !1;
  }
  var lg = [
      "AnimationStart",
      "AnimationComplete",
      "Update",
      "BeforeLayoutMeasure",
      "LayoutMeasure",
      "LayoutAnimationStart",
      "LayoutAnimationComplete",
    ],
    ku = {};
  function os(e) {
    ku = e;
  }
  function ym() {
    return ku;
  }
  var yr = class {
    scrapeMotionValuesFromProps(t, n, r) {
      return {};
    }
    constructor(
      {
        parent: t,
        props: n,
        presenceContext: r,
        reducedMotionConfig: i,
        skipAnimations: o,
        blockInitialAnimation: s,
        visualState: a,
      },
      u = {},
    ) {
      ((this.current = null),
        (this.children = new Set()),
        (this.isVariantNode = !1),
        (this.isControllingVariants = !1),
        (this.shouldReduceMotion = null),
        (this.shouldSkipAnimations = !1),
        (this.values = new Map()),
        (this.KeyframeResolver = Cn),
        (this.features = {}),
        (this.valueSubscriptions = new Map()),
        (this.prevMotionValues = {}),
        (this.hasBeenMounted = !1),
        (this.events = {}),
        (this.propEventSubscriptions = {}),
        (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
        (this.render = () => {
          this.current &&
            (this.triggerBuild(),
            this.renderInstance(
              this.current,
              this.renderState,
              this.props.style,
              this.projection,
            ));
        }),
        (this.renderScheduledAt = 0),
        (this.scheduleRender = () => {
          let y = J.now();
          this.renderScheduledAt < y &&
            ((this.renderScheduledAt = y), A.render(this.render, !1, !0));
        }));
      let { latestValues: l, renderState: c } = a;
      ((this.latestValues = l),
        (this.baseTarget = { ...l }),
        (this.initialValues = n.initial ? { ...l } : {}),
        (this.renderState = c),
        (this.parent = t),
        (this.props = n),
        (this.presenceContext = r),
        (this.depth = t ? t.depth + 1 : 0),
        (this.reducedMotionConfig = i),
        (this.skipAnimationsConfig = o),
        (this.options = u),
        (this.blockInitialAnimation = !!s),
        (this.isControllingVariants = kn(n)),
        (this.isVariantNode = rs(n)),
        this.isVariantNode && (this.variantChildren = new Set()),
        (this.manuallyAnimateOnMount = !!(t && t.current)));
      let { willChange: f, ...m } = this.scrapeMotionValuesFromProps(
        n,
        {},
        this,
      );
      for (let y in m) {
        let h = m[y];
        l[y] !== void 0 && P(h) && h.set(l[y]);
      }
    }
    mount(t) {
      if (this.hasBeenMounted)
        for (let n in this.initialValues)
          (this.values.get(n)?.jump(this.initialValues[n]),
            (this.latestValues[n] = this.initialValues[n]));
      ((this.current = t),
        qt.set(t, this),
        this.projection &&
          !this.projection.instance &&
          this.projection.mount(t),
        this.parent &&
          this.isVariantNode &&
          !this.isControllingVariants &&
          (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach((n, r) => this.bindToMotionValue(r, n)),
        this.reducedMotionConfig === "never"
          ? (this.shouldReduceMotion = !1)
          : this.reducedMotionConfig === "always"
            ? (this.shouldReduceMotion = !0)
            : (hr.current || is(), (this.shouldReduceMotion = Pn.current)),
        (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
        this.parent?.addChild(this),
        this.update(this.props, this.presenceContext),
        (this.hasBeenMounted = !0));
    }
    unmount() {
      (this.projection && this.projection.unmount(),
        Re(this.notifyUpdate),
        Re(this.render),
        this.valueSubscriptions.forEach((t) => t()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent?.removeChild(this));
      for (let t in this.events) this.events[t].clear();
      for (let t in this.features) {
        let n = this.features[t];
        n && (n.unmount(), (n.isMounted = !1));
      }
      this.current = null;
    }
    addChild(t) {
      (this.children.add(t),
        this.enteringChildren ?? (this.enteringChildren = new Set()),
        this.enteringChildren.add(t));
    }
    removeChild(t) {
      (this.children.delete(t),
        this.enteringChildren && this.enteringChildren.delete(t));
    }
    bindToMotionValue(t, n) {
      if (
        (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(),
        n.accelerate && du.has(t) && this.current instanceof HTMLElement)
      ) {
        let {
            factory: s,
            keyframes: a,
            times: u,
            ease: l,
            duration: c,
          } = n.accelerate,
          f = new pi({
            element: this.current,
            name: t,
            keyframes: a,
            times: u,
            ease: l,
            duration: X(c),
          }),
          m = s(f);
        this.valueSubscriptions.set(t, () => {
          (m(), f.cancel());
        });
        return;
      }
      let r = at.has(t);
      r && this.onBindTransform && this.onBindTransform();
      let i = n.on("change", (s) => {
          ((this.latestValues[t] = s),
            this.props.onUpdate && A.preRender(this.notifyUpdate),
            r && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender());
        }),
        o;
      (typeof window < "u" &&
        window.MotionCheckAppearSync &&
        (o = window.MotionCheckAppearSync(this, t, n)),
        this.valueSubscriptions.set(t, () => {
          (i(), o && o());
        }));
    }
    sortNodePosition(t) {
      return !this.current ||
        !this.sortInstanceNodePosition ||
        this.type !== t.type
        ? 0
        : this.sortInstanceNodePosition(this.current, t.current);
    }
    updateFeatures() {
      let t = "animation";
      for (t in ku) {
        let n = ku[t];
        if (!n) continue;
        let { isEnabled: r, Feature: i } = n;
        if (
          (!this.features[t] &&
            i &&
            r(this.props) &&
            (this.features[t] = new i(this)),
          this.features[t])
        ) {
          let o = this.features[t];
          o.isMounted ? o.update() : (o.mount(), (o.isMounted = !0));
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current
        ? this.measureInstanceViewportBox(this.current, this.props)
        : B();
    }
    getStaticValue(t) {
      return this.latestValues[t];
    }
    setStaticValue(t, n) {
      this.latestValues[t] = n;
    }
    update(t, n) {
      ((t.transformTemplate || this.props.transformTemplate) &&
        this.scheduleRender(),
        (this.prevProps = this.props),
        (this.props = t),
        (this.prevPresenceContext = this.presenceContext),
        (this.presenceContext = n));
      for (let r = 0; r < lg.length; r++) {
        let i = lg[r];
        this.propEventSubscriptions[i] &&
          (this.propEventSubscriptions[i](),
          delete this.propEventSubscriptions[i]);
        let o = "on" + i,
          s = t[o];
        s && (this.propEventSubscriptions[i] = this.on(i, s));
      }
      ((this.prevMotionValues = ug(
        this,
        this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this),
        this.prevMotionValues,
      )),
        this.handleChildMotionValue && this.handleChildMotionValue());
    }
    getProps() {
      return this.props;
    }
    getVariant(t) {
      return this.props.variants ? this.props.variants[t] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode
        ? this
        : this.parent
          ? this.parent.getClosestVariantNode()
          : void 0;
    }
    addVariantChild(t) {
      let n = this.getClosestVariantNode();
      if (n)
        return (
          n.variantChildren && n.variantChildren.add(t),
          () => n.variantChildren.delete(t)
        );
    }
    addValue(t, n) {
      let r = this.values.get(t);
      n !== r &&
        (r && this.removeValue(t),
        this.bindToMotionValue(t, n),
        this.values.set(t, n),
        (this.latestValues[t] = n.get()));
    }
    removeValue(t) {
      this.values.delete(t);
      let n = this.valueSubscriptions.get(t);
      (n && (n(), this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState));
    }
    hasValue(t) {
      return this.values.has(t);
    }
    getValue(t, n) {
      if (this.props.values && this.props.values[t])
        return this.props.values[t];
      let r = this.values.get(t);
      return (
        r === void 0 &&
          n !== void 0 &&
          ((r = Se(n === null ? void 0 : n, { owner: this })),
          this.addValue(t, r)),
        r
      );
    }
    readValue(t, n) {
      let r =
        this.latestValues[t] !== void 0 || !this.current
          ? this.latestValues[t]
          : (this.getBaseTargetFromProps(this.props, t) ??
            this.readValueFromInstance(this.current, t, this.options));
      return (
        r != null &&
          (typeof r == "string" && (Do(r) || vo(r))
            ? (r = parseFloat(r))
            : !ag(r) && le.test(n) && (r = Su(t, n)),
          this.setBaseTarget(t, P(r) ? r.get() : r)),
        P(r) ? r.get() : r
      );
    }
    setBaseTarget(t, n) {
      this.baseTarget[t] = n;
    }
    getBaseTarget(t) {
      let { initial: n } = this.props,
        r;
      if (typeof n == "string" || typeof n == "object") {
        let o = lr(this.props, n, this.presenceContext?.custom);
        o && (r = o[t]);
      }
      if (n && r !== void 0) return r;
      let i = this.getBaseTargetFromProps(this.props, t);
      return i !== void 0 && !P(i)
        ? i
        : this.initialValues[t] !== void 0 && r === void 0
          ? void 0
          : this.baseTarget[t];
    }
    on(t, n) {
      return (
        this.events[t] || (this.events[t] = new Ht()),
        this.events[t].add(n)
      );
    }
    notify(t, ...n) {
      this.events[t] && this.events[t].notify(...n);
    }
    scheduleRenderMicrotask() {
      pr.render(this.render);
    }
  };
  var ji = class extends yr {
    constructor() {
      (super(...arguments), (this.KeyframeResolver = vu));
    }
    sortInstanceNodePosition(t, n) {
      return t.compareDocumentPosition(n) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(t, n) {
      let r = t.style;
      return r ? r[n] : void 0;
    }
    removeValueFromRenderState(t, { vars: n, style: r }) {
      (delete n[t], delete r[t]);
    }
    handleChildMotionValue() {
      this.childSubscription &&
        (this.childSubscription(), delete this.childSubscription);
      let { children: t } = this.props;
      P(t) &&
        (this.childSubscription = t.on("change", (n) => {
          this.current && (this.current.textContent = `${n}`);
        }));
    }
  };
  var ce = class {
    constructor(t) {
      ((this.isMounted = !1), (this.node = t));
    }
    update() {}
  };
  function ss({ top: e, left: t, right: n, bottom: r }) {
    return { x: { min: t, max: n }, y: { min: e, max: r } };
  }
  function gm({ x: e, y: t }) {
    return { top: t.min, right: e.max, bottom: t.max, left: e.min };
  }
  function jm(e, t) {
    if (!t) return e;
    let n = t({ x: e.left, y: e.top }),
      r = t({ x: e.right, y: e.bottom });
    return { top: n.y, left: n.x, bottom: r.y, right: r.x };
  }
  function Nm(e) {
    return e === void 0 || e === 1;
  }
  function Pu({ scale: e, scaleX: t, scaleY: n }) {
    return !Nm(e) || !Nm(t) || !Nm(n);
  }
  function tn(e) {
    return (
      Pu(e) ||
      Lm(e) ||
      e.z ||
      e.rotate ||
      e.rotateX ||
      e.rotateY ||
      e.skewX ||
      e.skewY
    );
  }
  function Lm(e) {
    return cg(e.x) || cg(e.y);
  }
  function cg(e) {
    return e && e !== "0%";
  }
  function as(e, t, n) {
    let r = e - n,
      i = t * r;
    return n + i;
  }
  function fg(e, t, n, r, i) {
    return (i !== void 0 && (e = as(e, i, r)), as(e, n, r) + t);
  }
  function xm(e, t = 0, n = 1, r, i) {
    ((e.min = fg(e.min, t, n, r, i)), (e.max = fg(e.max, t, n, r, i)));
  }
  function Tm(e, { x: t, y: n }) {
    (xm(e.x, t.translate, t.scale, t.originPoint),
      xm(e.y, n.translate, n.scale, n.originPoint));
  }
  var mg = 0.999999999999,
    pg = 1.0000000000001;
  function hg(e, t, n, r = !1) {
    let i = n.length;
    if (!i) return;
    t.x = t.y = 1;
    let o, s;
    for (let a = 0; a < i; a++) {
      ((o = n[a]), (s = o.projectionDelta));
      let { visualElement: u } = o.options;
      (u && u.props.style && u.props.style.display === "contents") ||
        (r &&
          o.options.layoutScroll &&
          o.scroll &&
          o !== o.root &&
          (lt(e.x, -o.scroll.offset.x), lt(e.y, -o.scroll.offset.y)),
        s && ((t.x *= s.x.scale), (t.y *= s.y.scale), Tm(e, s)),
        r && tn(o.latestValues) && us(e, o.latestValues, o.layout?.layoutBox));
    }
    (t.x < pg && t.x > mg && (t.x = 1), t.y < pg && t.y > mg && (t.y = 1));
  }
  function lt(e, t) {
    ((e.min += t), (e.max += t));
  }
  function dg(e, t, n, r, i = 0.5) {
    let o = w(e.min, e.max, i);
    xm(e, t, n, o, r);
  }
  function Mg(e, t) {
    return typeof e == "string" ? (parseFloat(e) / 100) * (t.max - t.min) : e;
  }
  function us(e, t, n) {
    let r = n ?? e;
    (dg(e.x, Mg(t.x, r.x), t.scaleX, t.scale, t.originX),
      dg(e.y, Mg(t.y, r.y), t.scaleY, t.scale, t.originY));
  }
  function Yu(e, t) {
    return ss(jm(e.getBoundingClientRect(), t));
  }
  function Dm(e, t, n) {
    let r = Yu(e, n),
      { scroll: i } = t;
    return (i && (lt(r.x, i.offset.x), lt(r.y, i.offset.y)), r);
  }
  var gT = {
      x: "translateX",
      y: "translateY",
      z: "translateZ",
      transformPerspective: "perspective",
    },
    jT = Ct.length;
  function yg(e, t, n) {
    let r = "",
      i = !0;
    for (let s = 0; s < jT; s++) {
      let a = Ct[s],
        u = e[a];
      if (u === void 0) continue;
      let l = !0;
      if (typeof u == "number") l = u === (a.startsWith("scale") ? 1 : 0);
      else {
        let c = parseFloat(u);
        l = a.startsWith("scale") ? c === 1 : c === 0;
      }
      if (!l || n) {
        let c = es(u, fr[a]);
        if (!l) {
          i = !1;
          let f = gT[a] || a;
          r += `${f}(${c}) `;
        }
        n && (t[a] = c);
      }
    }
    let o = e.pathRotation;
    return (
      o && ((i = !1), (r += `rotate(${es(o, fr.pathRotation)}) `)),
      (r = r.trim()),
      n ? (r = n(t, i ? "" : r)) : i && (r = "none"),
      r
    );
  }
  function gr(e, t, n) {
    let { style: r, vars: i, transformOrigin: o } = e,
      s = !1,
      a = !1;
    for (let u in t) {
      let l = t[u];
      if (at.has(u)) {
        s = !0;
        continue;
      } else if (qa(u)) {
        i[u] = l;
        continue;
      } else {
        let c = es(l, fr[u]);
        u.startsWith("origin") ? ((a = !0), (o[u] = c)) : (r[u] = c);
      }
    }
    if (
      (t.transform ||
        (s || n
          ? (r.transform = yg(t, e.transform, n))
          : r.transform && (r.transform = "none")),
      a)
    ) {
      let { originX: u = "50%", originY: l = "50%", originZ: c = 0 } = o;
      r.transformOrigin = `${u} ${l} ${c}`;
    }
  }
  function Vu(e, { style: t, vars: n }, r, i) {
    let o = e.style,
      s;
    for (s in t) o[s] = t[s];
    i?.applyProjectionStyles(o, r);
    for (s in n) o.setProperty(s, n[s]);
  }
  function gg(e, t) {
    return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
  }
  var Ni = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == "string")
        if (I.test(e)) e = parseFloat(e);
        else return e;
      let n = gg(e, t.target.x),
        r = gg(e, t.target.y);
      return `${n}% ${r}%`;
    },
  };
  var jg = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      let r = e,
        i = le.parse(e);
      if (i.length > 5) return r;
      let o = le.createTransformer(e),
        s = typeof i[0] != "number" ? 1 : 0,
        a = n.x.scale * t.x,
        u = n.y.scale * t.y;
      ((i[0 + s] /= a), (i[1 + s] /= u));
      let l = w(a, u, 0.5);
      return (
        typeof i[2 + s] == "number" && (i[2 + s] /= l),
        typeof i[3 + s] == "number" && (i[3 + s] /= l),
        o(i)
      );
    },
  };
  var ls = {
    borderRadius: { ...Ni, applyTo: [...qo] },
    borderTopLeftRadius: Ni,
    borderTopRightRadius: Ni,
    borderBottomLeftRadius: Ni,
    borderBottomRightRadius: Ni,
    boxShadow: jg,
  };
  function cs(e, { layout: t, layoutId: n }) {
    return (
      at.has(e) ||
      e.startsWith("origin") ||
      ((t || n !== void 0) && (!!ls[e] || e === "opacity"))
    );
  }
  function jr(e, t, n) {
    let r = e.style,
      i = t?.style,
      o = {};
    if (!r) return o;
    for (let s in r)
      (P(r[s]) ||
        (i && P(i[s])) ||
        cs(s, e) ||
        n?.getValue(s)?.liveStyle !== void 0) &&
        (o[s] = r[s]);
    return o;
  }
  function NT(e) {
    return window.getComputedStyle(e);
  }
  var Nr = class extends ji {
    constructor() {
      (super(...arguments), (this.type = "html"), (this.renderInstance = Vu));
    }
    mount(t) {
      (Te(
        !!t.style,
        "motion.create() components must forward their ref to a HTML or SVG element",
        "custom-component-ref",
      ),
        super.mount(t));
    }
    readValueFromInstance(t, n) {
      if (at.has(n)) return this.projection?.isProjecting ? uu(n) : Sy(t, n);
      {
        let r = NT(t),
          i = (qa(n) ? r.getPropertyValue(n) : r[n]) || 0;
        return typeof i == "string" ? i.trim() : i;
      }
    }
    measureInstanceViewportBox(t, { transformPagePoint: n }) {
      return Yu(t, n);
    }
    build(t, n, r) {
      gr(t, n, r.transformTemplate);
    }
    scrapeMotionValuesFromProps(t, n, r) {
      return jr(t, n, r);
    }
  };
  function LT(e, t) {
    return e in t;
  }
  var fs = class extends yr {
    constructor() {
      (super(...arguments), (this.type = "object"));
    }
    readValueFromInstance(t, n) {
      if (LT(n, t)) {
        let r = t[n];
        if (typeof r == "string" || typeof r == "number") return r;
      }
    }
    getBaseTargetFromProps() {}
    removeValueFromRenderState(t, n) {
      delete n.output[t];
    }
    measureInstanceViewportBox() {
      return B();
    }
    build(t, n) {
      Object.assign(t.output, n);
    }
    renderInstance(t, { output: n }) {
      Object.assign(t, n);
    }
    sortInstanceNodePosition() {
      return 0;
    }
  };
  var xT = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
    TT = { offset: "strokeDashoffset", array: "strokeDasharray" };
  function Ng(e, t, n = 1, r = 0, i = !0) {
    e.pathLength = 1;
    let o = i ? xT : TT;
    ((e[o.offset] = `${-r}`), (e[o.array] = `${t} ${n}`));
  }
  var DT = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
  function ms(
    e,
    {
      attrX: t,
      attrY: n,
      attrScale: r,
      pathLength: i,
      pathSpacing: o = 1,
      pathOffset: s = 0,
      ...a
    },
    u,
    l,
    c,
  ) {
    if ((gr(e, a, l), u)) {
      e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
      return;
    }
    ((e.attrs = e.style), (e.style = {}));
    let { attrs: f, style: m } = e;
    (f.transform && ((m.transform = f.transform), delete f.transform),
      (m.transform || f.transformOrigin) &&
        ((m.transformOrigin = f.transformOrigin ?? "50% 50%"),
        delete f.transformOrigin),
      m.transform &&
        ((m.transformBox = c?.transformBox ?? "fill-box"),
        delete f.transformBox));
    for (let y of DT) f[y] !== void 0 && ((m[y] = f[y]), delete f[y]);
    (t !== void 0 && (f.x = t),
      n !== void 0 && (f.y = n),
      r !== void 0 && (f.scale = r),
      i !== void 0 && Ng(f, i, o, s, !1));
  }
  var Uu = new Set([
    "baseFrequency",
    "diffuseConstant",
    "kernelMatrix",
    "kernelUnitLength",
    "keySplines",
    "keyTimes",
    "limitingConeAngle",
    "markerHeight",
    "markerWidth",
    "numOctaves",
    "targetX",
    "targetY",
    "surfaceScale",
    "specularConstant",
    "specularExponent",
    "stdDeviation",
    "tableValues",
    "viewBox",
    "gradientTransform",
    "pathLength",
    "startOffset",
    "textLength",
    "lengthAdjust",
  ]);
  var ps = (e) => typeof e == "string" && e.toLowerCase() === "svg";
  function Lg(e, t, n, r) {
    Vu(e, t, void 0, r);
    for (let i in t.attrs) e.setAttribute(Uu.has(i) ? i : hi(i), t.attrs[i]);
  }
  function ds(e, t, n) {
    let r = jr(e, t, n);
    for (let i in e)
      if (P(e[i]) || P(t[i])) {
        let o =
          Ct.indexOf(i) !== -1
            ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
            : i;
        r[o] = e[i];
      }
    return r;
  }
  var Lr = class extends ji {
    constructor() {
      (super(...arguments),
        (this.type = "svg"),
        (this.isSVGTag = !1),
        (this.measureInstanceViewportBox = B));
    }
    getBaseTargetFromProps(t, n) {
      return t[n];
    }
    readValueFromInstance(t, n) {
      if (at.has(n)) {
        let r = Du(n);
        return (r && r.default) || 0;
      }
      return ((n = Uu.has(n) ? n : hi(n)), t.getAttribute(n));
    }
    scrapeMotionValuesFromProps(t, n, r) {
      return ds(t, n, r);
    }
    build(t, n, r) {
      ms(t, n, this.isSVGTag, r.transformTemplate, r.style);
    }
    renderInstance(t, n, r, i) {
      Lg(t, n, r, i);
    }
    mount(t) {
      ((this.isSVGTag = ps(t.tagName)), super.mount(t));
    }
  };
  var ST = ns.length;
  function Sm(e) {
    if (!e) return;
    if (!e.isControllingVariants) {
      let n = e.parent ? Sm(e.parent) || {} : {};
      return (e.props.initial !== void 0 && (n.initial = e.props.initial), n);
    }
    let t = {};
    for (let n = 0; n < ST; n++) {
      let r = ns[n],
        i = e.props[r];
      (Ot(i) || i === !1) && (t[r] = i);
    }
    return t;
  }
  function vm(e, t) {
    if (!Array.isArray(t)) return !1;
    let n = t.length;
    if (n !== e.length) return !1;
    for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
    return !0;
  }
  var vT = [...Ou].reverse(),
    IT = Ou.length;
  function ET(e) {
    return (t) =>
      Promise.all(t.map(({ animation: n, options: r }) => by(e, n, r)));
  }
  function Im(e) {
    let t = ET(e),
      n = xg(),
      r = !0,
      i = !1,
      o = (l) => (c, f) => {
        let m = Ze(e, f, l === "exit" ? e.presenceContext?.custom : void 0);
        if (m) {
          let { transition: y, transitionEnd: h, ...g } = m;
          c = { ...c, ...g, ...h };
        }
        return c;
      };
    function s(l) {
      t = l(e);
    }
    function a(l) {
      let { props: c } = e,
        f = Sm(e.parent) || {},
        m = [],
        y = new Set(),
        h = {},
        g = 1 / 0;
      for (let d = 0; d < IT; d++) {
        let p = vT[d],
          M = n[p],
          j = c[p] !== void 0 ? c[p] : f[p],
          L = Ot(j),
          S = p === l ? M.isActive : null;
        S === !1 && (g = d);
        let D = j === f[p] && j !== c[p] && L;
        if (
          (D && (r || i) && e.manuallyAnimateOnMount && (D = !1),
          (M.protectedKeys = { ...h }),
          (!M.isActive && S === null) ||
            (!j && !M.prevProp) ||
            en(j) ||
            typeof j == "boolean")
        )
          continue;
        if (p === "exit" && M.isActive && S !== !0) {
          M.prevResolvedValues && (h = { ...h, ...M.prevResolvedValues });
          continue;
        }
        let x = Tg(M.prevProp, j),
          z = x || (p === l && M.isActive && !D && L) || (d > g && L),
          v = !1,
          C = Array.isArray(j) ? j : [j],
          re = C.reduce(o(p), {});
        S === !1 && (re = {});
        let { prevResolvedValues: ye = {} } = M,
          Oe = { ...ye, ...re },
          Ke = (Y) => {
            ((z = !0),
              y.has(Y) && ((v = !0), y.delete(Y)),
              (M.needsAnimating[Y] = !0));
            let ve = e.getValue(Y);
            ve && (ve.liveStyle = !1);
          };
        for (let Y in Oe) {
          let ve = re[Y],
            Tt = ye[Y];
          if (h.hasOwnProperty(Y)) continue;
          let Pt = !1;
          (Ko(ve) && Ko(Tt) ? (Pt = !vm(ve, Tt) || x) : (Pt = ve !== Tt),
            Pt
              ? ve != null
                ? Ke(Y)
                : y.add(Y)
              : ve !== void 0 && y.has(Y)
                ? Ke(Y)
                : (M.protectedKeys[Y] = !0));
        }
        ((M.prevProp = j),
          (M.prevResolvedValues = re),
          M.isActive && (h = { ...h, ...re }),
          (r || i) && e.blockInitialAnimation && (z = !1));
        let $e = D && x;
        z &&
          (!$e || v) &&
          m.push(
            ...C.map((Y) => {
              let ve = { type: p };
              if (
                typeof Y == "string" &&
                (r || i) &&
                !$e &&
                e.manuallyAnimateOnMount &&
                e.parent
              ) {
                let { parent: Tt } = e,
                  Pt = Ze(Tt, Y);
                if (Tt.enteringChildren && Pt) {
                  let { delayChildren: Ns } = Pt.transition || {};
                  ve.delay = yu(Tt.enteringChildren, e, Ns);
                }
              }
              return { animation: Y, options: ve };
            }),
          );
      }
      if (y.size) {
        let d = {};
        if (typeof c.initial != "boolean") {
          let p = Ze(e, Array.isArray(c.initial) ? c.initial[0] : c.initial);
          p && p.transition && (d.transition = p.transition);
        }
        (y.forEach((p) => {
          let M = e.getBaseTarget(p),
            j = e.getValue(p);
          (j && (j.liveStyle = !0), (d[p] = M ?? null));
        }),
          m.push({ animation: d }));
      }
      let N = !!m.length;
      return (
        r &&
          (c.initial === !1 || c.initial === c.animate) &&
          !e.manuallyAnimateOnMount &&
          (N = !1),
        (r = !1),
        (i = !1),
        N ? t(m) : Promise.resolve()
      );
    }
    function u(l, c) {
      if (n[l].isActive === c) return Promise.resolve();
      (e.variantChildren?.forEach((m) => m.animationState?.setActive(l, c)),
        (n[l].isActive = c));
      let f = a(l);
      for (let m in n) n[m].protectedKeys = {};
      return f;
    }
    return {
      animateChanges: a,
      setActive: u,
      setAnimateFunction: s,
      getState: () => n,
      reset: () => {
        ((n = xg()), (i = !0));
      },
    };
  }
  function Tg(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !vm(t, e) : !1;
  }
  function xr(e = !1) {
    return {
      isActive: e,
      protectedKeys: {},
      needsAnimating: {},
      prevResolvedValues: {},
    };
  }
  function xg() {
    return {
      animate: xr(!0),
      whileInView: xr(),
      whileHover: xr(),
      whileTap: xr(),
      whileDrag: xr(),
      whileFocus: xr(),
      exit: xr(),
    };
  }
  function Ru(e, t) {
    ((e.min = t.min), (e.max = t.max));
  }
  function ct(e, t) {
    (Ru(e.x, t.x), Ru(e.y, t.y));
  }
  function Em(e, t) {
    ((e.translate = t.translate),
      (e.scale = t.scale),
      (e.originPoint = t.originPoint),
      (e.origin = t.origin));
  }
  var Dg = 1e-4,
    zT = 1 - Dg,
    AT = 1 + Dg,
    Sg = 0.01,
    wT = 0 - Sg,
    CT = 0 + Sg;
  function oe(e) {
    return e.max - e.min;
  }
  function Cm(e, t, n) {
    return Math.abs(e - t) <= n;
  }
  function zm(e, t, n, r = 0.5) {
    ((e.origin = r),
      (e.originPoint = w(t.min, t.max, e.origin)),
      (e.scale = oe(n) / oe(t)),
      (e.translate = w(n.min, n.max, e.origin) - e.originPoint),
      ((e.scale >= zT && e.scale <= AT) || isNaN(e.scale)) && (e.scale = 1),
      ((e.translate >= wT && e.translate <= CT) || isNaN(e.translate)) &&
        (e.translate = 0));
  }
  function Tr(e, t, n, r) {
    (zm(e.x, t.x, n.x, r ? r.originX : void 0),
      zm(e.y, t.y, n.y, r ? r.originY : void 0));
  }
  function Am(e, t, n, r = 0) {
    let i = r ? w(n.min, n.max, r) : n.min;
    ((e.min = i + t.min), (e.max = e.min + oe(t)));
  }
  function Om(e, t, n, r) {
    (Am(e.x, t.x, n.x, r?.x), Am(e.y, t.y, n.y, r?.y));
  }
  function wm(e, t, n, r = 0) {
    let i = r ? w(n.min, n.max, r) : n.min;
    ((e.min = t.min - i), (e.max = e.min + oe(t)));
  }
  function Li(e, t, n, r) {
    (wm(e.x, t.x, n.x, r?.x), wm(e.y, t.y, n.y, r?.y));
  }
  function vg(e, t, n, r, i) {
    return (
      (e -= t),
      (e = as(e, 1 / n, r)),
      i !== void 0 && (e = as(e, 1 / i, r)),
      e
    );
  }
  function OT(e, t = 0, n = 1, r = 0.5, i, o = e, s = e) {
    if (
      (De.test(t) &&
        ((t = parseFloat(t)), (t = w(s.min, s.max, t / 100) - s.min)),
      typeof t != "number")
    )
      return;
    let a = w(o.min, o.max, r);
    (e === o && (a -= t),
      (e.min = vg(e.min, t, n, a, i)),
      (e.max = vg(e.max, t, n, a, i)));
  }
  function Ig(e, t, [n, r, i], o, s) {
    OT(e, t[n], t[r], t[i], t.scale, o, s);
  }
  var kT = ["x", "scaleX", "originX"],
    PT = ["y", "scaleY", "originY"];
  function km(e, t, n, r) {
    (Ig(e.x, t, kT, n ? n.x : void 0, r ? r.x : void 0),
      Ig(e.y, t, PT, n ? n.y : void 0, r ? r.y : void 0));
  }
  function Eg(e) {
    return e.translate === 0 && e.scale === 1;
  }
  function Pm(e) {
    return Eg(e.x) && Eg(e.y);
  }
  function zg(e, t) {
    return e.min === t.min && e.max === t.max;
  }
  function wg(e, t) {
    return zg(e.x, t.x) && zg(e.y, t.y);
  }
  function Ag(e, t) {
    return (
      Math.round(e.min) === Math.round(t.min) &&
      Math.round(e.max) === Math.round(t.max)
    );
  }
  function Ym(e, t) {
    return Ag(e.x, t.x) && Ag(e.y, t.y);
  }
  function Vm(e) {
    return oe(e.x) / oe(e.y);
  }
  function Um(e, t) {
    return (
      e.translate === t.translate &&
      e.scale === t.scale &&
      e.originPoint === t.originPoint
    );
  }
  function He(e) {
    return [e("x"), e("y")];
  }
  function Cg(e, t, n) {
    let r = "",
      i = e.x.translate / t.x,
      o = e.y.translate / t.y,
      s = n?.z || 0;
    if (
      ((i || o || s) && (r = `translate3d(${i}px, ${o}px, ${s}px) `),
      (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
      n)
    ) {
      let {
        transformPerspective: l,
        rotate: c,
        pathRotation: f,
        rotateX: m,
        rotateY: y,
        skewX: h,
        skewY: g,
      } = n;
      (l && (r = `perspective(${l}px) ${r}`),
        c && (r += `rotate(${c}deg) `),
        f && (r += `rotate(${f}deg) `),
        m && (r += `rotateX(${m}deg) `),
        y && (r += `rotateY(${y}deg) `),
        h && (r += `skewX(${h}deg) `),
        g && (r += `skewY(${g}deg) `));
    }
    let a = e.x.scale * t.x,
      u = e.y.scale * t.y;
    return ((a !== 1 || u !== 1) && (r += `scale(${a}, ${u})`), r || "none");
  }
  var YT = qo.length,
    Og = (e) => (typeof e == "string" ? parseFloat(e) : e),
    kg = (e) => typeof e == "number" || I.test(e);
  function Yg(e, t, n, r, i, o) {
    i
      ? ((e.opacity = w(0, n.opacity ?? 1, VT(r))),
        (e.opacityExit = w(t.opacity ?? 1, 0, UT(r))))
      : o && (e.opacity = w(t.opacity ?? 1, n.opacity ?? 1, r));
    for (let s = 0; s < YT; s++) {
      let a = qo[s],
        u = Pg(t, a),
        l = Pg(n, a);
      if (u === void 0 && l === void 0) continue;
      (u || (u = 0),
        l || (l = 0),
        u === 0 || l === 0 || kg(u) === kg(l)
          ? ((e[a] = Math.max(w(Og(u), Og(l), r), 0)),
            (De.test(l) || De.test(u)) && (e[a] += "%"))
          : (e[a] = l));
    }
    (t.rotate || n.rotate) && (e.rotate = w(t.rotate || 0, n.rotate || 0, r));
  }
  function Pg(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius;
  }
  var VT = Vg(0, 0.5, Co),
    UT = Vg(0.5, 0.95, $);
  function Vg(e, t, n) {
    return (r) => (r < e ? 0 : r > t ? 1 : n(ot(e, t, r)));
  }
  function Ms(e, t, n) {
    let r = P(e) ? e : Se(e);
    return (r.start(ur("", r, t, n)), r.animation);
  }
  function kt(e, t, n, r = { passive: !0 }) {
    return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r));
  }
  var Ug = (e, t) => e.depth - t.depth;
  var Qu = class {
    constructor() {
      ((this.children = []), (this.isDirty = !1));
    }
    add(t) {
      (tr(this.children, t), (this.isDirty = !0));
    }
    remove(t) {
      (it(this.children, t), (this.isDirty = !0));
    }
    forEach(t) {
      (this.isDirty && this.children.sort(Ug),
        (this.isDirty = !1),
        this.children.forEach(t));
    }
  };
  function Rg(e, t) {
    let n = J.now(),
      r = ({ timestamp: i }) => {
        let o = i - n;
        o >= t && (Re(r), e(o - t));
      };
    return (A.setup(r, !0), () => Re(r));
  }
  function Dr(e) {
    return P(e) ? e.get() : e;
  }
  var Fu = class {
    constructor() {
      this.members = [];
    }
    add(t) {
      tr(this.members, t);
      for (let n = this.members.length - 1; n >= 0; n--) {
        let r = this.members[n];
        if (r === t || r === this.lead || r === this.prevLead) continue;
        let i = r.instance;
        (!i || i.isConnected === !1) &&
          !r.snapshot &&
          (it(this.members, r), r.unmount());
      }
      t.scheduleRender();
    }
    remove(t) {
      if (
        (it(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead)
      ) {
        let n = this.members[this.members.length - 1];
        n && this.promote(n);
      }
    }
    relegate(t) {
      for (let n = this.members.indexOf(t) - 1; n >= 0; n--) {
        let r = this.members[n];
        if (r.isPresent !== !1 && r.instance?.isConnected !== !1)
          return (this.promote(r), !0);
      }
      return !1;
    }
    promote(t, n) {
      let r = this.lead;
      if (t !== r && ((this.prevLead = r), (this.lead = t), t.show(), r)) {
        (r.updateSnapshot(), t.scheduleRender());
        let { layoutDependency: i } = r.options,
          { layoutDependency: o } = t.options;
        ((i === void 0 || i !== o) &&
          ((t.resumeFrom = r),
          n && (r.preserveOpacity = !0),
          r.snapshot &&
            ((t.snapshot = r.snapshot),
            (t.snapshot.latestValues = r.animationValues || r.latestValues)),
          t.root?.isUpdating && (t.isLayoutDirty = !0)),
          t.options.crossfade === !1 && r.hide());
      }
    }
    exitAnimationComplete() {
      this.members.forEach((t) => {
        (t.options.onExitComplete?.(),
          t.resumingFrom?.options.onExitComplete?.());
      });
    }
    scheduleRender() {
      this.members.forEach((t) => t.instance && t.scheduleRender(!1));
    }
    removeLeadSnapshot() {
      this.lead?.snapshot && (this.lead.snapshot = void 0);
    }
  };
  var Sr = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
  var vr = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 },
    Rm = ["", "X", "Y", "Z"],
    RT = 1e3,
    QT = 0;
  function Qm(e, t, n, r) {
    let { latestValues: i } = t;
    i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
  }
  function bg(e) {
    if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
    let { visualElement: t } = e.options;
    if (!t) return;
    let n = Lu(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
      let { layout: i, layoutId: o } = e.options;
      window.MotionCancelOptimisedAnimation(n, "transform", A, !(i || o));
    }
    let { parent: r } = e;
    r && !r.hasCheckedOptimisedAppear && bg(r);
  }
  function Bu({
    attachResizeListener: e,
    defaultParent: t,
    measureScroll: n,
    checkIsScrollRoot: r,
    resetTransform: i,
  }) {
    return class {
      constructor(s = {}, a = t?.()) {
        ((this.id = QT++),
          (this.animationId = 0),
          (this.animationCommitId = 0),
          (this.children = new Set()),
          (this.options = {}),
          (this.isTreeAnimating = !1),
          (this.isAnimationBlocked = !1),
          (this.isLayoutDirty = !1),
          (this.isProjectionDirty = !1),
          (this.isSharedProjectionDirty = !1),
          (this.isTransformDirty = !1),
          (this.updateManuallyBlocked = !1),
          (this.updateBlockedByResize = !1),
          (this.isUpdating = !1),
          (this.isSVG = !1),
          (this.needsReset = !1),
          (this.shouldResetTransform = !1),
          (this.hasCheckedOptimisedAppear = !1),
          (this.treeScale = { x: 1, y: 1 }),
          (this.eventHandlers = new Map()),
          (this.hasTreeAnimated = !1),
          (this.layoutVersion = 0),
          (this.updateScheduled = !1),
          (this.scheduleUpdate = () => this.update()),
          (this.projectionUpdateScheduled = !1),
          (this.checkUpdateFailed = () => {
            this.isUpdating &&
              ((this.isUpdating = !1), this.clearAllSnapshots());
          }),
          (this.updateProjection = () => {
            ((this.projectionUpdateScheduled = !1),
              Mr.value &&
                (vr.nodes =
                  vr.calculatedTargetDeltas =
                  vr.calculatedProjections =
                    0),
              this.nodes.forEach(WT),
              this.nodes.forEach(KT),
              this.nodes.forEach($T),
              this.nodes.forEach(_T),
              Mr.addProjectionMetrics && Mr.addProjectionMetrics(vr));
          }),
          (this.resolvedRelativeTargetAt = 0),
          (this.linkedParentVersion = 0),
          (this.hasProjected = !1),
          (this.isVisible = !0),
          (this.animationProgress = 0),
          (this.sharedNodes = new Map()),
          (this.latestValues = s),
          (this.root = a ? a.root || a : this),
          (this.path = a ? [...a.path, a] : []),
          (this.parent = a),
          (this.depth = a ? a.depth + 1 : 0));
        for (let u = 0; u < this.path.length; u++)
          this.path[u].shouldResetTransform = !0;
        this.root === this && (this.nodes = new Qu());
      }
      addEventListener(s, a) {
        return (
          this.eventHandlers.has(s) || this.eventHandlers.set(s, new Ht()),
          this.eventHandlers.get(s).add(a)
        );
      }
      notifyListeners(s, ...a) {
        let u = this.eventHandlers.get(s);
        u && u.notify(...a);
      }
      hasListeners(s) {
        return this.eventHandlers.has(s);
      }
      mount(s) {
        if (this.instance) return;
        ((this.isSVG = Jt(s) && !ts(s)), (this.instance = s));
        let { layoutId: a, layout: u, visualElement: l } = this.options;
        if (
          (l && !l.current && l.mount(s),
          this.root.nodes.add(this),
          this.parent && this.parent.children.add(this),
          this.root.hasTreeAnimated && (u || a) && (this.isLayoutDirty = !0),
          e)
        ) {
          let c,
            f = 0,
            m = () => (this.root.updateBlockedByResize = !1);
          (A.read(() => {
            f = window.innerWidth;
          }),
            e(s, () => {
              let y = window.innerWidth;
              y !== f &&
                ((f = y),
                (this.root.updateBlockedByResize = !0),
                c && c(),
                (c = Rg(m, 250)),
                Sr.hasAnimatedSinceResize &&
                  ((Sr.hasAnimatedSinceResize = !1), this.nodes.forEach(Bg)));
            }));
        }
        (a && this.root.registerSharedNode(a, this),
          this.options.animate !== !1 &&
            l &&
            (a || u) &&
            this.addEventListener(
              "didUpdate",
              ({
                delta: c,
                hasLayoutChanged: f,
                hasRelativeLayoutChanged: m,
                layout: y,
              }) => {
                if (this.isTreeAnimationBlocked()) {
                  ((this.target = void 0), (this.relativeTarget = void 0));
                  return;
                }
                let h =
                    this.options.transition || l.getDefaultTransition() || t4,
                  { onLayoutAnimationStart: g, onLayoutAnimationComplete: N } =
                    l.getProps(),
                  d = !this.targetLayout || !Ym(this.targetLayout, y),
                  p = !f && m;
                if (
                  this.options.layoutRoot ||
                  this.resumeFrom ||
                  p ||
                  (f && (d || !this.currentAnimation))
                ) {
                  this.resumeFrom &&
                    ((this.resumingFrom = this.resumeFrom),
                    (this.resumingFrom.resumingFrom = void 0));
                  let M = { ...di(h, "layout"), onPlay: g, onComplete: N };
                  ((l.shouldReduceMotion || this.options.layoutRoot) &&
                    ((M.delay = 0), (M.type = !1)),
                    this.startAnimation(M),
                    this.setAnimationOrigin(c, p, M.path));
                } else
                  (f || Bg(this),
                    this.isLead() &&
                      this.options.onExitComplete &&
                      this.options.onExitComplete());
                this.targetLayout = y;
              },
            ));
      }
      unmount() {
        (this.options.layoutId && this.willUpdate(),
          this.root.nodes.remove(this));
        let s = this.getStack();
        (s && s.remove(this),
          this.parent && this.parent.children.delete(this),
          (this.instance = void 0),
          this.eventHandlers.clear(),
          Re(this.updateProjection));
      }
      blockUpdate() {
        this.updateManuallyBlocked = !0;
      }
      unblockUpdate() {
        this.updateManuallyBlocked = !1;
      }
      isUpdateBlocked() {
        return this.updateManuallyBlocked || this.updateBlockedByResize;
      }
      isTreeAnimationBlocked() {
        return (
          this.isAnimationBlocked ||
          (this.parent && this.parent.isTreeAnimationBlocked()) ||
          !1
        );
      }
      startUpdate() {
        this.isUpdateBlocked() ||
          ((this.isUpdating = !0),
          this.nodes && this.nodes.forEach(XT),
          this.animationId++);
      }
      getTransformTemplate() {
        let { visualElement: s } = this.options;
        return s && s.getProps().transformTemplate;
      }
      willUpdate(s = !0) {
        if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
          this.options.onExitComplete && this.options.onExitComplete();
          return;
        }
        if (
          (window.MotionCancelOptimisedAnimation &&
            !this.hasCheckedOptimisedAppear &&
            bg(this),
          !this.root.isUpdating && this.root.startUpdate(),
          this.isLayoutDirty)
        )
          return;
        this.isLayoutDirty = !0;
        for (let c = 0; c < this.path.length; c++) {
          let f = this.path[c];
          ((f.shouldResetTransform = !0),
            (typeof f.latestValues.x == "string" ||
              typeof f.latestValues.y == "string") &&
              (f.isLayoutDirty = !0),
            f.updateScroll("snapshot"),
            f.options.layoutRoot && f.willUpdate(!1));
        }
        let { layoutId: a, layout: u } = this.options;
        if (a === void 0 && !u) return;
        let l = this.getTransformTemplate();
        ((this.prevTransformTemplateValue = l
          ? l(this.latestValues, "")
          : void 0),
          this.updateSnapshot(),
          s && this.notifyListeners("willUpdate"));
      }
      update() {
        if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
          let u = this.updateBlockedByResize;
          (this.unblockUpdate(),
            (this.updateBlockedByResize = !1),
            this.clearAllSnapshots(),
            u && this.nodes.forEach(ZT),
            this.nodes.forEach(Qg));
          return;
        }
        if (this.animationId <= this.animationCommitId) {
          this.nodes.forEach(Fg);
          return;
        }
        ((this.animationCommitId = this.animationId),
          this.isUpdating
            ? ((this.isUpdating = !1),
              this.nodes.forEach(HT),
              this.nodes.forEach(bT),
              this.nodes.forEach(FT),
              this.nodes.forEach(BT))
            : this.nodes.forEach(Fg),
          this.clearAllSnapshots());
        let a = J.now();
        ((te.delta = ue(0, 1e3 / 60, a - te.timestamp)),
          (te.timestamp = a),
          (te.isProcessing = !0),
          Ro.update.process(te),
          Ro.preRender.process(te),
          Ro.render.process(te),
          (te.isProcessing = !1));
      }
      didUpdate() {
        this.updateScheduled ||
          ((this.updateScheduled = !0), pr.read(this.scheduleUpdate));
      }
      clearAllSnapshots() {
        (this.nodes.forEach(GT), this.sharedNodes.forEach(JT));
      }
      scheduleUpdateProjection() {
        this.projectionUpdateScheduled ||
          ((this.projectionUpdateScheduled = !0),
          A.preRender(this.updateProjection, !1, !0));
      }
      scheduleCheckAfterUnmount() {
        A.postRender(() => {
          this.isLayoutDirty
            ? this.root.didUpdate()
            : this.root.checkUpdateFailed();
        });
      }
      updateSnapshot() {
        this.snapshot ||
          !this.instance ||
          ((this.snapshot = this.measure()),
          this.snapshot &&
            !oe(this.snapshot.measuredBox.x) &&
            !oe(this.snapshot.measuredBox.y) &&
            (this.snapshot = void 0));
      }
      updateLayout() {
        if (
          !this.instance ||
          (this.updateScroll(),
          !(this.options.alwaysMeasureLayout && this.isLead()) &&
            !this.isLayoutDirty)
        )
          return;
        if (this.resumeFrom && !this.resumeFrom.instance)
          for (let u = 0; u < this.path.length; u++)
            this.path[u].updateScroll();
        let s = this.layout;
        ((this.layout = this.measure(!1)),
          this.layoutVersion++,
          this.layoutCorrected || (this.layoutCorrected = B()),
          (this.isLayoutDirty = !1),
          (this.projectionDelta = void 0),
          this.notifyListeners("measure", this.layout.layoutBox));
        let { visualElement: a } = this.options;
        a &&
          a.notify(
            "LayoutMeasure",
            this.layout.layoutBox,
            s ? s.layoutBox : void 0,
          );
      }
      updateScroll(s = "measure") {
        let a = !!(this.options.layoutScroll && this.instance);
        if (
          (this.scroll &&
            this.scroll.animationId === this.root.animationId &&
            this.scroll.phase === s &&
            (a = !1),
          a && this.instance)
        ) {
          let u = r(this.instance);
          this.scroll = {
            animationId: this.root.animationId,
            phase: s,
            isRoot: u,
            offset: n(this.instance),
            wasRoot: this.scroll ? this.scroll.isRoot : u,
          };
        }
      }
      resetTransform() {
        if (!i) return;
        let s =
            this.isLayoutDirty ||
            this.shouldResetTransform ||
            this.options.alwaysMeasureLayout,
          a = this.projectionDelta && !Pm(this.projectionDelta),
          u = this.getTransformTemplate(),
          l = u ? u(this.latestValues, "") : void 0,
          c = l !== this.prevTransformTemplateValue;
        s &&
          this.instance &&
          (a || tn(this.latestValues) || c) &&
          (i(this.instance, l),
          (this.shouldResetTransform = !1),
          this.scheduleRender());
      }
      measure(s = !0) {
        let a = this.measurePageBox(),
          u = this.removeElementScroll(a);
        return (
          s && (u = this.removeTransform(u)),
          n4(u),
          {
            animationId: this.root.animationId,
            measuredBox: a,
            layoutBox: u,
            latestValues: {},
            source: this.id,
          }
        );
      }
      measurePageBox() {
        let { visualElement: s } = this.options;
        if (!s) return B();
        let a = s.measureViewportBox();
        if (!(this.scroll?.wasRoot || this.path.some(r4))) {
          let { scroll: l } = this.root;
          l && (lt(a.x, l.offset.x), lt(a.y, l.offset.y));
        }
        return a;
      }
      removeElementScroll(s) {
        let a = B();
        if ((ct(a, s), this.scroll?.wasRoot)) return a;
        for (let u = 0; u < this.path.length; u++) {
          let l = this.path[u],
            { scroll: c, options: f } = l;
          l !== this.root &&
            c &&
            f.layoutScroll &&
            (c.wasRoot && ct(a, s), lt(a.x, c.offset.x), lt(a.y, c.offset.y));
        }
        return a;
      }
      applyTransform(s, a = !1, u) {
        let l = u || B();
        ct(l, s);
        for (let c = 0; c < this.path.length; c++) {
          let f = this.path[c];
          (!a &&
            f.options.layoutScroll &&
            f.scroll &&
            f !== f.root &&
            (lt(l.x, -f.scroll.offset.x), lt(l.y, -f.scroll.offset.y)),
            tn(f.latestValues) && us(l, f.latestValues, f.layout?.layoutBox));
        }
        return (
          tn(this.latestValues) &&
            us(l, this.latestValues, this.layout?.layoutBox),
          l
        );
      }
      removeTransform(s) {
        let a = B();
        ct(a, s);
        for (let u = 0; u < this.path.length; u++) {
          let l = this.path[u];
          if (!tn(l.latestValues)) continue;
          let c;
          (l.instance &&
            (Pu(l.latestValues) && l.updateSnapshot(),
            (c = B()),
            ct(c, l.measurePageBox())),
            km(a, l.latestValues, l.snapshot?.layoutBox, c));
        }
        return (tn(this.latestValues) && km(a, this.latestValues), a);
      }
      setTargetDelta(s) {
        ((this.targetDelta = s),
          this.root.scheduleUpdateProjection(),
          (this.isProjectionDirty = !0));
      }
      setOptions(s) {
        this.options = {
          ...this.options,
          ...s,
          crossfade: s.crossfade !== void 0 ? s.crossfade : !0,
        };
      }
      clearMeasurements() {
        ((this.scroll = void 0),
          (this.layout = void 0),
          (this.snapshot = void 0),
          (this.prevTransformTemplateValue = void 0),
          (this.targetDelta = void 0),
          (this.target = void 0),
          (this.isLayoutDirty = !1));
      }
      forceRelativeParentToResolveTarget() {
        this.relativeParent &&
          this.relativeParent.resolvedRelativeTargetAt !== te.timestamp &&
          this.relativeParent.resolveTargetDelta(!0);
      }
      resolveTargetDelta(s = !1) {
        let a = this.getLead();
        (this.isProjectionDirty ||
          (this.isProjectionDirty = a.isProjectionDirty),
          this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
          this.isSharedProjectionDirty ||
            (this.isSharedProjectionDirty = a.isSharedProjectionDirty));
        let u = !!this.resumingFrom || this !== a;
        if (!(
          s ||
          (u && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          this.parent?.isProjectionDirty ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        ))
          return;
        let { layout: c, layoutId: f } = this.options;
        if (!this.layout || !(c || f)) return;
        this.resolvedRelativeTargetAt = te.timestamp;
        let m = this.getClosestProjectingParent();
        (m &&
          this.linkedParentVersion !== m.layoutVersion &&
          !m.options.layoutRoot &&
          this.removeRelativeTarget(),
          !this.targetDelta &&
            !this.relativeTarget &&
            (this.options.layoutAnchor !== !1 && m && m.layout
              ? this.createRelativeTarget(
                  m,
                  this.layout.layoutBox,
                  m.layout.layoutBox,
                )
              : this.removeRelativeTarget()),
          !(!this.relativeTarget && !this.targetDelta) &&
            (this.target ||
              ((this.target = B()), (this.targetWithTransforms = B())),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                Om(
                  this.target,
                  this.relativeTarget,
                  this.relativeParent.target,
                  this.options.layoutAnchor || void 0,
                ))
              : this.targetDelta
                ? (this.resumingFrom
                    ? this.applyTransform(
                        this.layout.layoutBox,
                        !1,
                        this.target,
                      )
                    : ct(this.target, this.layout.layoutBox),
                  Tm(this.target, this.targetDelta))
                : ct(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget &&
              ((this.attemptToResolveRelativeTarget = !1),
              this.options.layoutAnchor !== !1 &&
              m &&
              !!m.resumingFrom == !!this.resumingFrom &&
              !m.options.layoutScroll &&
              m.target &&
              this.animationProgress !== 1
                ? this.createRelativeTarget(m, this.target, m.target)
                : (this.relativeParent = this.relativeTarget = void 0)),
            Mr.value && vr.calculatedTargetDeltas++));
      }
      getClosestProjectingParent() {
        if (!(
          !this.parent ||
          Pu(this.parent.latestValues) ||
          Lm(this.parent.latestValues)
        ))
          return this.parent.isProjecting()
            ? this.parent
            : this.parent.getClosestProjectingParent();
      }
      isProjecting() {
        return !!(
          (this.relativeTarget ||
            this.targetDelta ||
            this.options.layoutRoot) &&
          this.layout
        );
      }
      createRelativeTarget(s, a, u) {
        ((this.relativeParent = s),
          (this.linkedParentVersion = s.layoutVersion),
          this.forceRelativeParentToResolveTarget(),
          (this.relativeTarget = B()),
          (this.relativeTargetOrigin = B()),
          Li(
            this.relativeTargetOrigin,
            a,
            u,
            this.options.layoutAnchor || void 0,
          ),
          ct(this.relativeTarget, this.relativeTargetOrigin));
      }
      removeRelativeTarget() {
        this.relativeParent = this.relativeTarget = void 0;
      }
      calcProjection() {
        let s = this.getLead(),
          a = !!this.resumingFrom || this !== s,
          u = !0;
        if (
          ((this.isProjectionDirty || this.parent?.isProjectionDirty) &&
            (u = !1),
          a &&
            (this.isSharedProjectionDirty || this.isTransformDirty) &&
            (u = !1),
          this.resolvedRelativeTargetAt === te.timestamp && (u = !1),
          u)
        )
          return;
        let { layout: l, layoutId: c } = this.options;
        if (
          ((this.isTreeAnimating = !!(
            (this.parent && this.parent.isTreeAnimating) ||
            this.currentAnimation ||
            this.pendingAnimation
          )),
          this.isTreeAnimating ||
            (this.targetDelta = this.relativeTarget = void 0),
          !this.layout || !(l || c))
        )
          return;
        ct(this.layoutCorrected, this.layout.layoutBox);
        let f = this.treeScale.x,
          m = this.treeScale.y;
        (hg(this.layoutCorrected, this.treeScale, this.path, a),
          s.layout &&
            !s.target &&
            (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
            ((s.target = s.layout.layoutBox), (s.targetWithTransforms = B())));
        let { target: y } = s;
        if (!y) {
          this.prevProjectionDelta &&
            (this.createProjectionDeltas(), this.scheduleRender());
          return;
        }
        (!this.projectionDelta || !this.prevProjectionDelta
          ? this.createProjectionDeltas()
          : (Em(this.prevProjectionDelta.x, this.projectionDelta.x),
            Em(this.prevProjectionDelta.y, this.projectionDelta.y)),
          Tr(this.projectionDelta, this.layoutCorrected, y, this.latestValues),
          (this.treeScale.x !== f ||
            this.treeScale.y !== m ||
            !Um(this.projectionDelta.x, this.prevProjectionDelta.x) ||
            !Um(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
            ((this.hasProjected = !0),
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", y)),
          Mr.value && vr.calculatedProjections++);
      }
      hide() {
        this.isVisible = !1;
      }
      show() {
        this.isVisible = !0;
      }
      scheduleRender(s = !0) {
        if ((this.options.visualElement?.scheduleRender(), s)) {
          let a = this.getStack();
          a && a.scheduleRender();
        }
        this.resumingFrom &&
          !this.resumingFrom.instance &&
          (this.resumingFrom = void 0);
      }
      createProjectionDeltas() {
        ((this.prevProjectionDelta = On()),
          (this.projectionDelta = On()),
          (this.projectionDeltaWithTransform = On()));
      }
      setAnimationOrigin(s, a = !1, u) {
        let l = this.snapshot,
          c = l ? l.latestValues : {},
          f = { ...this.latestValues },
          m = On();
        ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
          (this.relativeTarget = this.relativeTargetOrigin = void 0),
          (this.attemptToResolveRelativeTarget = !a));
        let y = B(),
          h = l ? l.source : void 0,
          g = this.layout ? this.layout.source : void 0,
          N = h !== g,
          d = this.getStack(),
          p = !d || d.members.length <= 1,
          M = !!(
            N &&
            !p &&
            this.options.crossfade === !0 &&
            !this.path.some(e4)
          );
        this.animationProgress = 0;
        let j,
          L = u?.interpolateProjection(s);
        ((this.mixTargetDelta = (S) => {
          let D = S / 1e3,
            x = L?.(D);
          (x
            ? ((m.x.translate = x.x),
              (m.x.scale = w(s.x.scale, 1, D)),
              (m.x.origin = s.x.origin),
              (m.x.originPoint = s.x.originPoint),
              (m.y.translate = x.y),
              (m.y.scale = w(s.y.scale, 1, D)),
              (m.y.origin = s.y.origin),
              (m.y.originPoint = s.y.originPoint))
            : (Wg(m.x, s.x, D), Wg(m.y, s.y, D)),
            this.setTargetDelta(m),
            this.relativeTarget &&
              this.relativeTargetOrigin &&
              this.layout &&
              this.relativeParent &&
              this.relativeParent.layout &&
              (Li(
                y,
                this.layout.layoutBox,
                this.relativeParent.layout.layoutBox,
                this.options.layoutAnchor || void 0,
              ),
              qT(this.relativeTarget, this.relativeTargetOrigin, y, D),
              j && wg(this.relativeTarget, j) && (this.isProjectionDirty = !1),
              j || (j = B()),
              ct(j, this.relativeTarget)),
            N &&
              ((this.animationValues = f),
              Yg(f, c, this.latestValues, D, M, p)),
            x &&
              x.rotate !== void 0 &&
              (this.animationValues || (this.animationValues = f),
              (this.animationValues.pathRotation = x.rotate)),
            this.root.scheduleUpdateProjection(),
            this.scheduleRender(),
            (this.animationProgress = D));
        }),
          this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
      }
      startAnimation(s) {
        (this.notifyListeners("animationStart"),
          this.currentAnimation?.stop(),
          this.resumingFrom?.currentAnimation?.stop(),
          this.pendingAnimation &&
            (Re(this.pendingAnimation), (this.pendingAnimation = void 0)),
          (this.pendingAnimation = A.update(() => {
            ((Sr.hasAnimatedSinceResize = !0),
              this.motionValue || (this.motionValue = Se(0)),
              this.motionValue.jump(0, !1),
              (this.currentAnimation = Ms(this.motionValue, [0, 1e3], {
                ...s,
                velocity: 0,
                isSync: !0,
                onUpdate: (a) => {
                  (this.mixTargetDelta(a), s.onUpdate && s.onUpdate(a));
                },
                onComplete: () => {
                  (s.onComplete && s.onComplete(), this.completeAnimation());
                },
              })),
              this.resumingFrom &&
                (this.resumingFrom.currentAnimation = this.currentAnimation),
              (this.pendingAnimation = void 0));
          })));
      }
      completeAnimation() {
        this.resumingFrom &&
          ((this.resumingFrom.currentAnimation = void 0),
          (this.resumingFrom.preserveOpacity = void 0));
        let s = this.getStack();
        (s && s.exitAnimationComplete(),
          (this.resumingFrom =
            this.currentAnimation =
            this.animationValues =
              void 0),
          this.notifyListeners("animationComplete"));
      }
      finishAnimation() {
        (this.currentAnimation &&
          (this.mixTargetDelta && this.mixTargetDelta(RT),
          this.currentAnimation.stop()),
          this.completeAnimation());
      }
      applyTransformsToTarget() {
        let s = this.getLead(),
          {
            targetWithTransforms: a,
            target: u,
            layout: l,
            latestValues: c,
          } = s;
        if (!(!a || !u || !l)) {
          if (
            this !== s &&
            this.layout &&
            l &&
            Kg(this.options.animationType, this.layout.layoutBox, l.layoutBox)
          ) {
            u = this.target || B();
            let f = oe(this.layout.layoutBox.x);
            ((u.x.min = s.target.x.min), (u.x.max = u.x.min + f));
            let m = oe(this.layout.layoutBox.y);
            ((u.y.min = s.target.y.min), (u.y.max = u.y.min + m));
          }
          (ct(a, u),
            us(a, c),
            Tr(this.projectionDeltaWithTransform, this.layoutCorrected, a, c));
        }
      }
      registerSharedNode(s, a) {
        (this.sharedNodes.has(s) || this.sharedNodes.set(s, new Fu()),
          this.sharedNodes.get(s).add(a));
        let l = a.options.initialPromotionConfig;
        a.promote({
          transition: l ? l.transition : void 0,
          preserveFollowOpacity:
            l && l.shouldPreserveFollowOpacity
              ? l.shouldPreserveFollowOpacity(a)
              : void 0,
        });
      }
      isLead() {
        let s = this.getStack();
        return s ? s.lead === this : !0;
      }
      getLead() {
        let { layoutId: s } = this.options;
        return s ? this.getStack()?.lead || this : this;
      }
      getPrevLead() {
        let { layoutId: s } = this.options;
        return s ? this.getStack()?.prevLead : void 0;
      }
      getStack() {
        let { layoutId: s } = this.options;
        if (s) return this.root.sharedNodes.get(s);
      }
      promote({ needsReset: s, transition: a, preserveFollowOpacity: u } = {}) {
        let l = this.getStack();
        (l && l.promote(this, u),
          s && ((this.projectionDelta = void 0), (this.needsReset = !0)),
          a && this.setOptions({ transition: a }));
      }
      relegate() {
        let s = this.getStack();
        return s ? s.relegate(this) : !1;
      }
      resetSkewAndRotation() {
        let { visualElement: s } = this.options;
        if (!s) return;
        let a = !1,
          { latestValues: u } = s;
        if (
          ((u.z ||
            u.rotate ||
            u.rotateX ||
            u.rotateY ||
            u.rotateZ ||
            u.skewX ||
            u.skewY) &&
            (a = !0),
          !a)
        )
          return;
        let l = {};
        u.z && Qm("z", s, l, this.animationValues);
        for (let c = 0; c < Rm.length; c++)
          (Qm(`rotate${Rm[c]}`, s, l, this.animationValues),
            Qm(`skew${Rm[c]}`, s, l, this.animationValues));
        s.render();
        for (let c in l)
          (s.setStaticValue(c, l[c]),
            this.animationValues && (this.animationValues[c] = l[c]));
        s.scheduleRender();
      }
      applyProjectionStyles(s, a) {
        if (!this.instance || this.isSVG) return;
        if (!this.isVisible) {
          s.visibility = "hidden";
          return;
        }
        let u = this.getTransformTemplate();
        if (this.needsReset) {
          ((this.needsReset = !1),
            (s.visibility = ""),
            (s.opacity = ""),
            (s.pointerEvents = Dr(a?.pointerEvents) || ""),
            (s.transform = u ? u(this.latestValues, "") : "none"));
          return;
        }
        let l = this.getLead();
        if (!this.projectionDelta || !this.layout || !l.target) {
          (this.options.layoutId &&
            ((s.opacity =
              this.latestValues.opacity !== void 0
                ? this.latestValues.opacity
                : 1),
            (s.pointerEvents = Dr(a?.pointerEvents) || "")),
            this.hasProjected &&
              !tn(this.latestValues) &&
              ((s.transform = u ? u({}, "") : "none"),
              (this.hasProjected = !1)));
          return;
        }
        s.visibility = "";
        let c = l.animationValues || l.latestValues;
        this.applyTransformsToTarget();
        let f = Cg(this.projectionDeltaWithTransform, this.treeScale, c);
        (u && (f = u(c, f)), (s.transform = f));
        let { x: m, y } = this.projectionDelta;
        ((s.transformOrigin = `${m.origin * 100}% ${y.origin * 100}% 0`),
          l.animationValues
            ? (s.opacity =
                l === this
                  ? (c.opacity ?? this.latestValues.opacity ?? 1)
                  : this.preserveOpacity
                    ? this.latestValues.opacity
                    : c.opacityExit)
            : (s.opacity =
                l === this
                  ? c.opacity !== void 0
                    ? c.opacity
                    : ""
                  : c.opacityExit !== void 0
                    ? c.opacityExit
                    : 0));
        for (let h in ls) {
          if (c[h] === void 0) continue;
          let { correct: g, applyTo: N, isCSSVariable: d } = ls[h],
            p = f === "none" ? c[h] : g(c[h], l);
          if (N) {
            let M = N.length;
            for (let j = 0; j < M; j++) s[N[j]] = p;
          } else
            d
              ? (this.options.visualElement.renderState.vars[h] = p)
              : (s[h] = p);
        }
        this.options.layoutId &&
          (s.pointerEvents = l === this ? Dr(a?.pointerEvents) || "" : "none");
      }
      clearSnapshot() {
        this.resumeFrom = this.snapshot = void 0;
      }
      resetTree() {
        (this.root.nodes.forEach((s) => s.currentAnimation?.stop()),
          this.root.nodes.forEach(Qg),
          this.root.sharedNodes.clear());
      }
    };
  }
  function FT(e) {
    e.updateLayout();
  }
  function BT(e) {
    let t = e.resumeFrom?.snapshot || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
      let { layoutBox: n, measuredBox: r } = e.layout,
        { animationType: i } = e.options,
        o = t.source !== e.layout.source;
      if (i === "size")
        He((c) => {
          let f = o ? t.measuredBox[c] : t.layoutBox[c],
            m = oe(f);
          ((f.min = n[c].min), (f.max = f.min + m));
        });
      else if (i === "x" || i === "y") {
        let c = i === "x" ? "y" : "x";
        Ru(o ? t.measuredBox[c] : t.layoutBox[c], n[c]);
      } else
        Kg(i, t.layoutBox, n) &&
          He((c) => {
            let f = o ? t.measuredBox[c] : t.layoutBox[c],
              m = oe(n[c]);
            ((f.max = f.min + m),
              e.relativeTarget &&
                !e.currentAnimation &&
                ((e.isProjectionDirty = !0),
                (e.relativeTarget[c].max = e.relativeTarget[c].min + m)));
          });
      let s = On();
      Tr(s, n, t.layoutBox);
      let a = On();
      o ? Tr(a, e.applyTransform(r, !0), t.measuredBox) : Tr(a, n, t.layoutBox);
      let u = !Pm(s),
        l = !1;
      if (!e.resumeFrom) {
        let c = e.getClosestProjectingParent();
        if (c && !c.resumeFrom) {
          let { snapshot: f, layout: m } = c;
          if (f && m) {
            let y = e.options.layoutAnchor || void 0,
              h = B();
            Li(h, t.layoutBox, f.layoutBox, y);
            let g = B();
            (Li(g, n, m.layoutBox, y),
              Ym(h, g) || (l = !0),
              c.options.layoutRoot &&
                ((e.relativeTarget = g),
                (e.relativeTargetOrigin = h),
                (e.relativeParent = c)));
          }
        }
      }
      e.notifyListeners("didUpdate", {
        layout: n,
        snapshot: t,
        delta: a,
        layoutDelta: s,
        hasLayoutChanged: u,
        hasRelativeLayoutChanged: l,
      });
    } else if (e.isLead()) {
      let { onExitComplete: n } = e.options;
      n && n();
    }
    e.options.transition = void 0;
  }
  function WT(e) {
    (Mr.value && vr.nodes++,
      e.parent &&
        (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
        e.isSharedProjectionDirty ||
          (e.isSharedProjectionDirty = !!(
            e.isProjectionDirty ||
            e.parent.isProjectionDirty ||
            e.parent.isSharedProjectionDirty
          )),
        e.isTransformDirty ||
          (e.isTransformDirty = e.parent.isTransformDirty)));
  }
  function _T(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
  }
  function GT(e) {
    e.clearSnapshot();
  }
  function Qg(e) {
    e.clearMeasurements();
  }
  function ZT(e) {
    ((e.isLayoutDirty = !0), e.updateLayout());
  }
  function Fg(e) {
    e.isLayoutDirty = !1;
  }
  function HT(e) {
    e.isAnimationBlocked &&
      e.layout &&
      !e.isLayoutDirty &&
      ((e.snapshot = e.layout), (e.isLayoutDirty = !0));
  }
  function bT(e) {
    let { visualElement: t } = e.options;
    (t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
      e.resetTransform());
  }
  function Bg(e) {
    (e.finishAnimation(),
      (e.targetDelta = e.relativeTarget = e.target = void 0),
      (e.isProjectionDirty = !0));
  }
  function KT(e) {
    e.resolveTargetDelta();
  }
  function $T(e) {
    e.calcProjection();
  }
  function XT(e) {
    e.resetSkewAndRotation();
  }
  function JT(e) {
    e.removeLeadSnapshot();
  }
  function Wg(e, t, n) {
    ((e.translate = w(t.translate, 0, n)),
      (e.scale = w(t.scale, 1, n)),
      (e.origin = t.origin),
      (e.originPoint = t.originPoint));
  }
  function _g(e, t, n, r) {
    ((e.min = w(t.min, n.min, r)), (e.max = w(t.max, n.max, r)));
  }
  function qT(e, t, n, r) {
    (_g(e.x, t.x, n.x, r), _g(e.y, t.y, n.y, r));
  }
  function e4(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0;
  }
  var t4 = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
    Gg = (e) =>
      typeof navigator < "u" &&
      navigator.userAgent &&
      navigator.userAgent.toLowerCase().includes(e),
    Zg = Gg("applewebkit/") && !Gg("chrome/") ? Math.round : $;
  function Hg(e) {
    ((e.min = Zg(e.min)), (e.max = Zg(e.max)));
  }
  function n4(e) {
    (Hg(e.x), Hg(e.y));
  }
  function Kg(e, t, n) {
    return (
      e === "position" || (e === "preserve-aspect" && !Cm(Vm(t), Vm(n), 0.2))
    );
  }
  function r4(e) {
    return e !== e.root && e.scroll?.wasRoot;
  }
  var $g = Bu({
    attachResizeListener: (e, t) => kt(e, "resize", t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    checkIsScrollRoot: () => !0,
  });
  var Wu = { current: void 0 },
    hs = Bu({
      measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
      defaultParent: () => {
        if (!Wu.current) {
          let e = new $g({});
          (e.mount(window),
            e.setOptions({ layoutScroll: !0 }),
            (Wu.current = e));
        }
        return Wu.current;
      },
      resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none";
      },
      checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
    });
  var Xg = U(R(), 1),
    xi = (0, Xg.createContext)({
      transformPagePoint: (e) => e,
      isStatic: !1,
      reducedMotion: "never",
    });
  var Yn = U(R(), 1);
  function Jg(e = !0) {
    let t = (0, Yn.useContext)(si);
    if (t === null) return [!0, null];
    let { isPresent: n, onExitComplete: r, register: i } = t,
      o = (0, Yn.useId)();
    (0, Yn.useEffect)(() => {
      if (e) return i(o);
    }, [e]);
    let s = (0, Yn.useCallback)(() => e && r && r(o), [o, r, e]);
    return !n && r ? [!1, s] : [!0];
  }
  var qg = U(R(), 1),
    _u = (0, qg.createContext)({ strict: !1 });
  var e0 = {
      animation: [
        "animate",
        "variants",
        "whileHover",
        "whileTap",
        "exit",
        "whileInView",
        "whileFocus",
        "whileDrag",
      ],
      exit: ["exit"],
      drag: ["drag", "dragControls"],
      focus: ["whileFocus"],
      hover: ["whileHover", "onHoverStart", "onHoverEnd"],
      tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
      pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
      inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
      layout: ["layout", "layoutId"],
    },
    t0 = !1;
  function i4() {
    if (t0) return;
    let e = {};
    for (let t in e0) e[t] = { isEnabled: (n) => e0[t].some((r) => !!n[r]) };
    (os(e), (t0 = !0));
  }
  function Gu() {
    return (i4(), ym());
  }
  function n0(e) {
    let t = Gu();
    for (let n in e) t[n] = { ...t[n], ...e[n] };
    os(t);
  }
  var o4 = new Set([
    "animate",
    "exit",
    "variants",
    "initial",
    "style",
    "values",
    "variants",
    "transition",
    "transformTemplate",
    "custom",
    "inherit",
    "onBeforeLayoutMeasure",
    "onAnimationStart",
    "onAnimationComplete",
    "onUpdate",
    "onDragStart",
    "onDrag",
    "onDragEnd",
    "onMeasureDragConstraints",
    "onDirectionLock",
    "onDragTransitionEnd",
    "_dragX",
    "_dragY",
    "onHoverStart",
    "onHoverEnd",
    "onViewportEnter",
    "onViewportLeave",
    "globalTapTarget",
    "propagate",
    "ignoreStrict",
    "viewport",
  ]);
  function ys(e) {
    return (
      e.startsWith("while") ||
      (e.startsWith("drag") && e !== "draggable") ||
      e.startsWith("layout") ||
      e.startsWith("onTap") ||
      e.startsWith("onPan") ||
      e.startsWith("onLayout") ||
      o4.has(e)
    );
  }
  var r0 = (e) => !ys(e);
  function s4(e) {
    typeof e == "function" &&
      (r0 = (t) => (t.startsWith("on") ? !ys(t) : e(t)));
  }
  try {
    s4(mp("@emotion/is-prop-valid").default);
  } catch {}
  function i0(e, t, n) {
    let r = {};
    for (let i in e)
      (i === "values" && typeof e.values == "object") ||
        P(e[i]) ||
        ((r0(i) ||
          (n === !0 && ys(i)) ||
          (!t && !ys(i)) ||
          (e.draggable && i.startsWith("onDrag"))) &&
          (r[i] = e[i]));
    return r;
  }
  var $u = U(kf(), 1);
  var vi = U(R(), 1);
  var o0 = U(R(), 1),
    Vn = (0, o0.createContext)({});
  var Zu = U(R(), 1);
  function s0(e, t) {
    if (kn(e)) {
      let { initial: n, animate: r } = e;
      return {
        initial: n === !1 || Ot(n) ? n : void 0,
        animate: Ot(r) ? r : void 0,
      };
    }
    return e.inherit !== !1 ? t : {};
  }
  function u0(e) {
    let { initial: t, animate: n } = s0(e, (0, Zu.useContext)(Vn));
    return (0, Zu.useMemo)(() => ({ initial: t, animate: n }), [a0(t), a0(n)]);
  }
  function a0(e) {
    return Array.isArray(e) ? e.join(" ") : e;
  }
  var Si = U(R(), 1);
  var l0 = U(R(), 1);
  var Ti = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
  function Fm(e, t, n) {
    for (let r in t) !P(t[r]) && !cs(r, n) && (e[r] = t[r]);
  }
  function a4({ transformTemplate: e }, t) {
    return (0, l0.useMemo)(() => {
      let n = Ti();
      return (gr(n, t, e), Object.assign({}, n.vars, n.style));
    }, [t]);
  }
  function u4(e, t) {
    let n = e.style || {},
      r = {};
    return (Fm(r, n, e), Object.assign(r, a4(e, t)), r);
  }
  function c0(e, t) {
    let n = {},
      r = u4(e, t);
    return (
      e.drag &&
        e.dragListener !== !1 &&
        ((n.draggable = !1),
        (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none"),
        (r.touchAction =
          e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
      e.tabIndex === void 0 &&
        (e.onTap || e.onTapStart || e.whileTap) &&
        (n.tabIndex = 0),
      (n.style = r),
      n
    );
  }
  var f0 = U(R(), 1);
  var Hu = () => ({ ...Ti(), attrs: {} });
  function m0(e, t, n, r) {
    let i = (0, f0.useMemo)(() => {
      let o = Hu();
      return (
        ms(o, t, ps(r), e.transformTemplate, e.style),
        { ...o.attrs, style: { ...o.style } }
      );
    }, [t]);
    if (e.style) {
      let o = {};
      (Fm(o, e.style, e), (i.style = { ...o, ...i.style }));
    }
    return i;
  }
  var p0 = [
    "animate",
    "circle",
    "defs",
    "desc",
    "ellipse",
    "g",
    "image",
    "line",
    "filter",
    "marker",
    "mask",
    "metadata",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "rect",
    "stop",
    "switch",
    "symbol",
    "svg",
    "text",
    "tspan",
    "use",
    "view",
  ];
  function Di(e) {
    return typeof e != "string" || e.includes("-")
      ? !1
      : !!(p0.indexOf(e) > -1 || /[A-Z]/u.test(e));
  }
  function d0(e, t, n, { latestValues: r }, i, o = !1, s) {
    let u = ((s ?? Di(e)) ? m0 : c0)(t, r, i, e),
      l = i0(t, typeof e == "string", o),
      c = e !== Si.Fragment ? { ...l, ...u, ref: n } : {},
      { children: f } = t,
      m = (0, Si.useMemo)(() => (P(f) ? f.get() : f), [f]);
    return (0, Si.createElement)(e, { ...c, children: m });
  }
  var Bm = U(R(), 1);
  function l4(
    { scrapeMotionValuesFromProps: e, createRenderState: t },
    n,
    r,
    i,
  ) {
    return { latestValues: c4(n, r, i, e), renderState: t() };
  }
  function c4(e, t, n, r) {
    let i = {},
      o = r(e, {});
    for (let m in o) i[m] = Dr(o[m]);
    let { initial: s, animate: a } = e,
      u = kn(e),
      l = rs(e);
    t &&
      l &&
      !u &&
      e.inherit !== !1 &&
      (s === void 0 && (s = t.initial), a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || s === !1;
    let f = c ? a : s;
    if (f && typeof f != "boolean" && !en(f)) {
      let m = Array.isArray(f) ? f : [f];
      for (let y = 0; y < m.length; y++) {
        let h = lr(e, m[y]);
        if (h) {
          let { transitionEnd: g, transition: N, ...d } = h;
          for (let p in d) {
            let M = d[p];
            if (Array.isArray(M)) {
              let j = c ? M.length - 1 : 0;
              M = M[j];
            }
            M !== null && (i[p] = M);
          }
          for (let p in g) i[p] = g[p];
        }
      }
    }
    return i;
  }
  var bu = (e) => (t, n) => {
    let r = (0, Bm.useContext)(Vn),
      i = (0, Bm.useContext)(si),
      o = () => l4(e, t, r, i);
    return n ? o() : Za(o);
  };
  var M0 = bu({ scrapeMotionValuesFromProps: jr, createRenderState: Ti });
  var h0 = bu({ scrapeMotionValuesFromProps: ds, createRenderState: Hu });
  var y0 = Symbol.for("motionComponentSymbol");
  var Ir = U(R(), 1);
  function g0(e, t, n) {
    let r = (0, Ir.useRef)(n);
    (0, Ir.useInsertionEffect)(() => {
      r.current = n;
    });
    let i = (0, Ir.useRef)(null);
    return (0, Ir.useCallback)(
      (o) => {
        (o && e.onMount?.(o), t && (o ? t.mount(o) : t.unmount()));
        let s = r.current;
        if (typeof s == "function")
          if (o) {
            let a = s(o);
            typeof a == "function" && (i.current = a);
          } else i.current ? (i.current(), (i.current = null)) : s(o);
        else s && (s.current = o);
      },
      [t],
    );
  }
  var Ce = U(R(), 1);
  var j0 = U(R(), 1),
    Ku = (0, j0.createContext)({});
  function Un(e) {
    return (
      e &&
      typeof e == "object" &&
      Object.prototype.hasOwnProperty.call(e, "current")
    );
  }
  function N0(e, t, n, r, i, o) {
    let { visualElement: s } = (0, Ce.useContext)(Vn),
      a = (0, Ce.useContext)(_u),
      u = (0, Ce.useContext)(si),
      l = (0, Ce.useContext)(xi),
      c = l.reducedMotion,
      f = l.skipAnimations,
      m = (0, Ce.useRef)(null),
      y = (0, Ce.useRef)(!1);
    ((r = r || a.renderer),
      !m.current &&
        r &&
        ((m.current = r(e, {
          visualState: t,
          parent: s,
          props: n,
          presenceContext: u,
          blockInitialAnimation: u ? u.initial === !1 : !1,
          reducedMotionConfig: c,
          skipAnimations: f,
          isSVG: o,
        })),
        y.current && m.current && (m.current.manuallyAnimateOnMount = !0)));
    let h = m.current,
      g = (0, Ce.useContext)(Ku);
    h &&
      !h.projection &&
      i &&
      (h.type === "html" || h.type === "svg") &&
      f4(m.current, n, i, g);
    let N = (0, Ce.useRef)(!1);
    (0, Ce.useInsertionEffect)(() => {
      h && N.current && h.update(n, u);
    });
    let d = n[$o],
      p = (0, Ce.useRef)(
        !!d &&
          typeof window < "u" &&
          !window.MotionHandoffIsComplete?.(d) &&
          window.MotionHasOptimisedAnimation?.(d),
      );
    return (
      qh(() => {
        ((y.current = !0),
          h &&
            ((N.current = !0),
            (window.MotionIsMounted = !0),
            h.updateFeatures(),
            h.scheduleRenderMicrotask(),
            p.current &&
              h.animationState &&
              h.animationState.animateChanges()));
      }),
      (0, Ce.useEffect)(() => {
        h &&
          (!p.current && h.animationState && h.animationState.animateChanges(),
          p.current &&
            (queueMicrotask(() => {
              window.MotionHandoffMarkAsComplete?.(d);
            }),
            (p.current = !1)),
          (h.enteringChildren = void 0));
      }),
      h
    );
  }
  function f4(e, t, n, r) {
    let {
      layoutId: i,
      layout: o,
      drag: s,
      dragConstraints: a,
      layoutScroll: u,
      layoutRoot: l,
      layoutAnchor: c,
      layoutCrossfade: f,
    } = t;
    ((e.projection = new n(
      e.latestValues,
      t["data-framer-portal-id"] ? void 0 : L0(e.parent),
    )),
      e.projection.setOptions({
        layoutId: i,
        layout: o,
        alwaysMeasureLayout: !!s || (a && Un(a)),
        visualElement: e,
        animationType: typeof o == "string" ? o : "both",
        initialPromotionConfig: r,
        crossfade: f,
        layoutScroll: u,
        layoutRoot: l,
        layoutAnchor: c,
      }));
  }
  function L0(e) {
    if (e)
      return e.options.allowProjection !== !1 ? e.projection : L0(e.parent);
  }
  function Xu(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
    r && n0(r);
    let o = n ? n === "svg" : Di(e),
      s = o ? h0 : M0;
    function a(l, c) {
      let f,
        m = { ...(0, vi.useContext)(xi), ...l, layoutId: m4(l) },
        { isStatic: y } = m,
        h = u0(l),
        g = s(l, y);
      if (!y && typeof window < "u") {
        p4(m, r);
        let N = d4(m);
        ((f = N.MeasureLayout),
          (h.visualElement = N0(e, g, m, i, N.ProjectionNode, o)));
      }
      return (0, $u.jsxs)(Vn.Provider, {
        value: h,
        children: [
          f && h.visualElement
            ? (0, $u.jsx)(f, { visualElement: h.visualElement, ...m })
            : null,
          d0(e, l, g0(g, h.visualElement, c), g, y, t, o),
        ],
      });
    }
    a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
    let u = (0, vi.forwardRef)(a);
    return ((u[y0] = e), u);
  }
  function m4({ layoutId: e }) {
    let t = (0, vi.useContext)(Ga).id;
    return t && e !== void 0 ? t + "-" + e : e;
  }
  function p4(e, t) {
    let n = (0, vi.useContext)(_u).strict;
  }
  function d4(e) {
    let t = Gu(),
      { drag: n, layout: r } = t;
    if (!n && !r) return {};
    let i = { ...n, ...r };
    return {
      MeasureLayout:
        n?.isEnabled(e) || r?.isEnabled(e) ? i.MeasureLayout : void 0,
      ProjectionNode: i.ProjectionNode,
    };
  }
  function x0(e, t) {
    if (typeof Proxy > "u") return Xu;
    let n = new Map(),
      r = (o, s) => Xu(o, s, e, t),
      i = (o, s) => r(o, s);
    return new Proxy(i, {
      get: (o, s) =>
        s === "create"
          ? r
          : (n.has(s) || n.set(s, Xu(s, void 0, e, t)), n.get(s)),
    });
  }
  var T0 = U(R(), 1);
  var D0 = (e, t) =>
    (t.isSVG ?? Di(e))
      ? new Lr(t)
      : new Nr(t, { allowProjection: e !== T0.Fragment });
  var Ju = class extends ce {
    constructor(t) {
      (super(t), t.animationState || (t.animationState = Im(t)));
    }
    updateAnimationControlsSubscription() {
      let { animate: t } = this.node.getProps();
      en(t) && (this.unmountControls = t.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let { animate: t } = this.node.getProps(),
        { animate: n } = this.node.prevProps || {};
      t !== n && this.updateAnimationControlsSubscription();
    }
    unmount() {
      (this.node.animationState.reset(), this.unmountControls?.());
    }
  };
  var M4 = 0,
    qu = class extends ce {
      constructor() {
        (super(...arguments), (this.id = M4++), (this.isExitComplete = !1));
      }
      update() {
        if (!this.node.presenceContext) return;
        let { isPresent: t, onExitComplete: n } = this.node.presenceContext,
          { isPresent: r } = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r) return;
        if (t && r === !1) {
          if (this.isExitComplete) {
            let { initial: o, custom: s } = this.node.getProps();
            if (
              typeof o == "string" ||
              (typeof o == "object" && o !== null && !Array.isArray(o))
            ) {
              let a = Ze(this.node, o, s);
              if (a) {
                let { transition: u, transitionEnd: l, ...c } = a;
                for (let f in c) this.node.getValue(f)?.jump(c[f]);
              }
            }
            (this.node.animationState.reset(),
              this.node.animationState.animateChanges());
          } else this.node.animationState.setActive("exit", !1);
          this.isExitComplete = !1;
          return;
        }
        let i = this.node.animationState.setActive("exit", !t);
        n &&
          !t &&
          i.then(() => {
            ((this.isExitComplete = !0), n(this.id));
          });
      }
      mount() {
        let { register: t, onExitComplete: n } =
          this.node.presenceContext || {};
        (n && n(this.id), t && (this.unmount = t(this.id)));
      }
      unmount() {}
    };
  var S0 = { animation: { Feature: Ju }, exit: { Feature: qu } };
  function nn(e) {
    return { point: { x: e.pageX, y: e.pageY } };
  }
  var v0 = (e) => (t) => dr(t) && e(t, nn(t));
  function Rn(e, t, n, r) {
    return kt(e, t, v0(n), r);
  }
  var el = ({ current: e }) => (e ? e.ownerDocument.defaultView : null);
  var I0 = (e, t) => Math.abs(e - t);
  function E0(e, t) {
    let n = I0(e.x, t.x),
      r = I0(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2);
  }
  var z0 = new Set(["auto", "scroll"]),
    Ii = class {
      constructor(
        t,
        n,
        {
          transformPagePoint: r,
          contextWindow: i = window,
          dragSnapToOrigin: o = !1,
          distanceThreshold: s = 3,
          element: a,
        } = {},
      ) {
        if (
          ((this.startEvent = null),
          (this.lastMoveEvent = null),
          (this.lastMoveEventInfo = null),
          (this.lastRawMoveEventInfo = null),
          (this.handlers = {}),
          (this.contextWindow = window),
          (this.scrollPositions = new Map()),
          (this.removeScrollListeners = null),
          (this.onElementScroll = (h) => {
            this.handleScroll(h.target);
          }),
          (this.onWindowScroll = () => {
            this.handleScroll(window);
          }),
          (this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
            this.lastRawMoveEventInfo &&
              (this.lastMoveEventInfo = tl(
                this.lastRawMoveEventInfo,
                this.transformPagePoint,
              ));
            let h = Wm(this.lastMoveEventInfo, this.history),
              g = this.startEvent !== null,
              N = E0(h.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
            if (!g && !N) return;
            let { point: d } = h,
              { timestamp: p } = te;
            this.history.push({ ...d, timestamp: p });
            let { onStart: M, onMove: j } = this.handlers;
            (g ||
              (M && M(this.lastMoveEvent, h),
              (this.startEvent = this.lastMoveEvent)),
              j && j(this.lastMoveEvent, h));
          }),
          (this.handlePointerMove = (h, g) => {
            ((this.lastMoveEvent = h),
              (this.lastRawMoveEventInfo = g),
              (this.lastMoveEventInfo = tl(g, this.transformPagePoint)),
              A.update(this.updatePoint, !0));
          }),
          (this.handlePointerUp = (h, g) => {
            this.end();
            let {
              onEnd: N,
              onSessionEnd: d,
              resumeAnimation: p,
            } = this.handlers;
            if (
              ((this.dragSnapToOrigin || !this.startEvent) && p && p(),
              !(this.lastMoveEvent && this.lastMoveEventInfo))
            )
              return;
            let M = Wm(
              h.type === "pointercancel"
                ? this.lastMoveEventInfo
                : tl(g, this.transformPagePoint),
              this.history,
            );
            (this.startEvent && N && N(h, M), d && d(h, M));
          }),
          !dr(t))
        )
          return;
        ((this.dragSnapToOrigin = o),
          (this.handlers = n),
          (this.transformPagePoint = r),
          (this.distanceThreshold = s),
          (this.contextWindow = i || window));
        let u = nn(t),
          l = tl(u, this.transformPagePoint),
          { point: c } = l,
          { timestamp: f } = te;
        this.history = [{ ...c, timestamp: f }];
        let { onSessionStart: m } = n;
        m && m(t, Wm(l, this.history));
        let y = { passive: !0, capture: !0 };
        ((this.removeListeners = Lt(
          Rn(this.contextWindow, "pointermove", this.handlePointerMove, y),
          Rn(this.contextWindow, "pointerup", this.handlePointerUp, y),
          Rn(this.contextWindow, "pointercancel", this.handlePointerUp, y),
        )),
          a && this.startScrollTracking(a));
      }
      startScrollTracking(t) {
        let n = t.parentElement;
        for (; n;) {
          let r = getComputedStyle(n);
          ((z0.has(r.overflowX) || z0.has(r.overflowY)) &&
            this.scrollPositions.set(n, { x: n.scrollLeft, y: n.scrollTop }),
            (n = n.parentElement));
        }
        (this.scrollPositions.set(window, {
          x: window.scrollX,
          y: window.scrollY,
        }),
          window.addEventListener("scroll", this.onElementScroll, {
            capture: !0,
          }),
          window.addEventListener("scroll", this.onWindowScroll),
          (this.removeScrollListeners = () => {
            (window.removeEventListener("scroll", this.onElementScroll, {
              capture: !0,
            }),
              window.removeEventListener("scroll", this.onWindowScroll));
          }));
      }
      handleScroll(t) {
        let n = this.scrollPositions.get(t);
        if (!n) return;
        let r = t === window,
          i = r
            ? { x: window.scrollX, y: window.scrollY }
            : { x: t.scrollLeft, y: t.scrollTop },
          o = { x: i.x - n.x, y: i.y - n.y };
        (o.x === 0 && o.y === 0) ||
          (r
            ? this.lastMoveEventInfo &&
              ((this.lastMoveEventInfo.point.x += o.x),
              (this.lastMoveEventInfo.point.y += o.y))
            : this.history.length > 0 &&
              ((this.history[0].x -= o.x), (this.history[0].y -= o.y)),
          this.scrollPositions.set(t, i),
          A.update(this.updatePoint, !0));
      }
      updateHandlers(t) {
        this.handlers = t;
      }
      end() {
        (this.removeListeners && this.removeListeners(),
          this.removeScrollListeners && this.removeScrollListeners(),
          this.scrollPositions.clear(),
          Re(this.updatePoint));
      }
    };
  function tl(e, t) {
    return t ? { point: t(e.point) } : e;
  }
  function A0(e, t) {
    return { x: e.x - t.x, y: e.y - t.y };
  }
  function Wm({ point: e }, t) {
    return {
      point: e,
      delta: A0(e, w0(t)),
      offset: A0(e, h4(t)),
      velocity: y4(t, 0.1),
    };
  }
  function h4(e) {
    return e[0];
  }
  function w0(e) {
    return e[e.length - 1];
  }
  function y4(e, t) {
    if (e.length < 2) return { x: 0, y: 0 };
    let n = e.length - 1,
      r = null,
      i = w0(e);
    for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > X(t)));) n--;
    if (!r) return { x: 0, y: 0 };
    r === e[0] &&
      e.length > 2 &&
      i.timestamp - r.timestamp > X(t) * 2 &&
      (r = e[1]);
    let o = pe(i.timestamp - r.timestamp);
    if (o === 0) return { x: 0, y: 0 };
    let s = { x: (i.x - r.x) / o, y: (i.y - r.y) / o };
    return (s.x === 1 / 0 && (s.x = 0), s.y === 1 / 0 && (s.y = 0), s);
  }
  function Y0(e, { min: t, max: n }, r) {
    return (
      t !== void 0 && e < t
        ? (e = r ? w(t, e, r.min) : Math.max(e, t))
        : n !== void 0 && e > n && (e = r ? w(n, e, r.max) : Math.min(e, n)),
      e
    );
  }
  function C0(e, t, n) {
    return {
      min: t !== void 0 ? e.min + t : void 0,
      max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0,
    };
  }
  function V0(e, { top: t, left: n, bottom: r, right: i }) {
    return { x: C0(e.x, n, i), y: C0(e.y, t, r) };
  }
  function O0(e, t) {
    let n = t.min - e.min,
      r = t.max - e.max;
    return (
      t.max - t.min < e.max - e.min && ([n, r] = [r, n]),
      { min: n, max: r }
    );
  }
  function U0(e, t) {
    return { x: O0(e.x, t.x), y: O0(e.y, t.y) };
  }
  function R0(e, t) {
    let n = 0.5,
      r = oe(e),
      i = oe(t);
    return (
      i > r
        ? (n = ot(t.min, t.max - r, e.min))
        : r > i && (n = ot(e.min, e.max - i, t.min)),
      ue(0, 1, n)
    );
  }
  function Q0(e, t) {
    let n = {};
    return (
      t.min !== void 0 && (n.min = t.min - e.min),
      t.max !== void 0 && (n.max = t.max - e.min),
      n
    );
  }
  var nl = 0.35;
  function F0(e = nl) {
    return (
      e === !1 ? (e = 0) : e === !0 && (e = nl),
      { x: k0(e, "left", "right"), y: k0(e, "top", "bottom") }
    );
  }
  function k0(e, t, n) {
    return { min: P0(e, t), max: P0(e, n) };
  }
  function P0(e, t) {
    return typeof e == "number" ? e : e[t] || 0;
  }
  var g4 = new WeakMap(),
    il = class {
      constructor(t) {
        ((this.openDragLock = null),
          (this.isDragging = !1),
          (this.currentDirection = null),
          (this.originPoint = { x: 0, y: 0 }),
          (this.constraints = !1),
          (this.hasMutatedConstraints = !1),
          (this.elastic = B()),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null),
          (this.visualElement = t));
      }
      start(t, { snapToCursor: n = !1, distanceThreshold: r } = {}) {
        let { presenceContext: i } = this.visualElement;
        if (i && i.isPresent === !1) return;
        let o = (f) => {
            (n && this.snapToCursor(nn(f).point), this.stopAnimation());
          },
          s = (f, m) => {
            let {
              drag: y,
              dragPropagation: h,
              onDragStart: g,
            } = this.getProps();
            if (
              y &&
              !h &&
              (this.openDragLock && this.openDragLock(),
              (this.openDragLock = um(y)),
              !this.openDragLock)
            )
              return;
            ((this.latestPointerEvent = f),
              (this.latestPanInfo = m),
              (this.isDragging = !0),
              (this.currentDirection = null),
              this.resolveConstraints(),
              this.visualElement.projection &&
                ((this.visualElement.projection.isAnimationBlocked = !0),
                (this.visualElement.projection.target = void 0)),
              He((d) => {
                let p = this.getAxisMotionValue(d).get() || 0;
                if (De.test(p)) {
                  let { projection: M } = this.visualElement;
                  if (M && M.layout) {
                    let j = M.layout.layoutBox[d];
                    j && (p = oe(j) * (parseFloat(p) / 100));
                  }
                }
                this.originPoint[d] = p;
              }),
              g && A.update(() => g(f, m), !1, !0),
              Mi(this.visualElement, "transform"));
            let { animationState: N } = this.visualElement;
            N && N.setActive("whileDrag", !0);
          },
          a = (f, m) => {
            ((this.latestPointerEvent = f), (this.latestPanInfo = m));
            let {
              dragPropagation: y,
              dragDirectionLock: h,
              onDirectionLock: g,
              onDrag: N,
            } = this.getProps();
            if (!y && !this.openDragLock) return;
            let { offset: d } = m;
            if (h && this.currentDirection === null) {
              ((this.currentDirection = N4(d)),
                this.currentDirection !== null &&
                  g &&
                  g(this.currentDirection));
              return;
            }
            (this.updateAxis("x", m.point, d),
              this.updateAxis("y", m.point, d),
              this.visualElement.render(),
              N && A.update(() => N(f, m), !1, !0));
          },
          u = (f, m) => {
            ((this.latestPointerEvent = f),
              (this.latestPanInfo = m),
              this.stop(f, m),
              (this.latestPointerEvent = null),
              (this.latestPanInfo = null));
          },
          l = () => {
            let { dragSnapToOrigin: f } = this.getProps();
            (f || this.constraints) && this.startAnimation({ x: 0, y: 0 });
          },
          { dragSnapToOrigin: c } = this.getProps();
        this.panSession = new Ii(
          t,
          {
            onSessionStart: o,
            onStart: s,
            onMove: a,
            onSessionEnd: u,
            resumeAnimation: l,
          },
          {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            distanceThreshold: r,
            contextWindow: el(this.visualElement),
            element: this.visualElement.current,
          },
        );
      }
      stop(t, n) {
        let r = t || this.latestPointerEvent,
          i = n || this.latestPanInfo,
          o = this.isDragging;
        if ((this.cancel(), !o || !i || !r)) return;
        let { velocity: s } = i;
        this.startAnimation(s);
        let { onDragEnd: a } = this.getProps();
        a && A.postRender(() => a(r, i));
      }
      cancel() {
        this.isDragging = !1;
        let { projection: t, animationState: n } = this.visualElement;
        (t && (t.isAnimationBlocked = !1), this.endPanSession());
        let { dragPropagation: r } = this.getProps();
        (!r &&
          this.openDragLock &&
          (this.openDragLock(), (this.openDragLock = null)),
          n && n.setActive("whileDrag", !1));
      }
      endPanSession() {
        (this.panSession && this.panSession.end(), (this.panSession = void 0));
      }
      updateAxis(t, n, r) {
        let { drag: i } = this.getProps();
        if (!r || !rl(t, i, this.currentDirection)) return;
        let o = this.getAxisMotionValue(t),
          s = this.originPoint[t] + r[t];
        (this.constraints &&
          this.constraints[t] &&
          (s = Y0(s, this.constraints[t], this.elastic[t])),
          o.set(s));
      }
      resolveConstraints() {
        let { dragConstraints: t, dragElastic: n } = this.getProps(),
          r =
            this.visualElement.projection &&
            !this.visualElement.projection.layout
              ? this.visualElement.projection.measure(!1)
              : this.visualElement.projection?.layout,
          i = this.constraints;
        (t && Un(t)
          ? this.constraints ||
            (this.constraints = this.resolveRefConstraints())
          : t && r
            ? (this.constraints = V0(r.layoutBox, t))
            : (this.constraints = !1),
          (this.elastic = F0(n)),
          i !== this.constraints &&
            !Un(t) &&
            r &&
            this.constraints &&
            !this.hasMutatedConstraints &&
            He((o) => {
              this.constraints !== !1 &&
                this.getAxisMotionValue(o) &&
                (this.constraints[o] = Q0(r.layoutBox[o], this.constraints[o]));
            }));
      }
      resolveRefConstraints() {
        let { dragConstraints: t, onMeasureDragConstraints: n } =
          this.getProps();
        if (!t || !Un(t)) return !1;
        let r = t.current;
        Te(
          r !== null,
          "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
          "drag-constraints-ref",
        );
        let { projection: i } = this.visualElement;
        if (!i || !i.layout) return !1;
        i.root && ((i.root.scroll = void 0), i.root.updateScroll());
        let o = Dm(r, i.root, this.visualElement.getTransformPagePoint()),
          s = U0(i.layout.layoutBox, o);
        if (n) {
          let a = n(gm(s));
          ((this.hasMutatedConstraints = !!a), a && (s = ss(a)));
        }
        return s;
      }
      startAnimation(t) {
        let {
            drag: n,
            dragMomentum: r,
            dragElastic: i,
            dragTransition: o,
            dragSnapToOrigin: s,
            onDragTransitionEnd: a,
          } = this.getProps(),
          u = this.constraints || {},
          l = He((c) => {
            if (!rl(c, n, this.currentDirection)) return;
            let f = (u && u[c]) || {};
            (s === !0 || s === c) && (f = { min: 0, max: 0 });
            let m = i ? 200 : 1e6,
              y = i ? 40 : 1e7,
              h = {
                type: "inertia",
                velocity: r ? t[c] : 0,
                bounceStiffness: m,
                bounceDamping: y,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...o,
                ...f,
              };
            return this.startAxisValueAnimation(c, h);
          });
        return Promise.all(l).then(a);
      }
      startAxisValueAnimation(t, n) {
        let r = this.getAxisMotionValue(t);
        return (
          Mi(this.visualElement, t),
          r.start(ur(t, r, 0, n, this.visualElement, !1))
        );
      }
      stopAnimation() {
        He((t) => this.getAxisMotionValue(t).stop());
      }
      getAxisMotionValue(t) {
        let n = `_drag${t.toUpperCase()}`,
          i = this.visualElement.getProps()[n];
        return (
          i ||
          this.visualElement.getValue(
            t,
            this.visualElement.latestValues[t] ?? 0,
          )
        );
      }
      snapToCursor(t) {
        He((n) => {
          let { drag: r } = this.getProps();
          if (!rl(n, r, this.currentDirection)) return;
          let { projection: i } = this.visualElement,
            o = this.getAxisMotionValue(n);
          if (i && i.layout) {
            let { min: s, max: a } = i.layout.layoutBox[n],
              u = o.get() || 0;
            o.set(t[n] - w(s, a, 0.5) + u);
          }
        });
      }
      scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        let { drag: t, dragConstraints: n } = this.getProps(),
          { projection: r } = this.visualElement;
        if (!Un(n) || !r || !this.constraints) return;
        this.stopAnimation();
        let i = { x: 0, y: 0 };
        He((s) => {
          let a = this.getAxisMotionValue(s);
          if (a && this.constraints !== !1) {
            let u = a.get();
            i[s] = R0({ min: u, max: u }, this.constraints[s]);
          }
        });
        let { transformTemplate: o } = this.visualElement.getProps();
        ((this.visualElement.current.style.transform = o ? o({}, "") : "none"),
          r.root && r.root.updateScroll(),
          r.updateLayout(),
          (this.constraints = !1),
          this.resolveConstraints(),
          He((s) => {
            if (!rl(s, t, null)) return;
            let a = this.getAxisMotionValue(s),
              { min: u, max: l } = this.constraints[s];
            a.set(w(u, l, i[s]));
          }),
          this.visualElement.render());
      }
      addListeners() {
        if (!this.visualElement.current) return;
        g4.set(this.visualElement, this);
        let t = this.visualElement.current,
          n = Rn(t, "pointerdown", (l) => {
            let { drag: c, dragListener: f = !0 } = this.getProps(),
              m = l.target,
              y = m !== t && mm(m);
            c && f && !y && this.start(l);
          }),
          r,
          i = () => {
            let { dragConstraints: l } = this.getProps();
            Un(l) &&
              l.current &&
              ((this.constraints = this.resolveRefConstraints()),
              r ||
                (r = j4(t, l.current, () =>
                  this.scalePositionWithinConstraints(),
                )));
          },
          { projection: o } = this.visualElement,
          s = o.addEventListener("measure", i);
        (o && !o.layout && (o.root && o.root.updateScroll(), o.updateLayout()),
          A.read(i));
        let a = kt(window, "resize", () =>
            this.scalePositionWithinConstraints(),
          ),
          u = o.addEventListener(
            "didUpdate",
            ({ delta: l, hasLayoutChanged: c }) => {
              this.isDragging &&
                c &&
                (He((f) => {
                  let m = this.getAxisMotionValue(f);
                  m &&
                    ((this.originPoint[f] += l[f].translate),
                    m.set(m.get() + l[f].translate));
                }),
                this.visualElement.render());
            },
          );
        return () => {
          (a(), n(), s(), u && u(), r && r());
        };
      }
      getProps() {
        let t = this.visualElement.getProps(),
          {
            drag: n = !1,
            dragDirectionLock: r = !1,
            dragPropagation: i = !1,
            dragConstraints: o = !1,
            dragElastic: s = nl,
            dragMomentum: a = !0,
          } = t;
        return {
          ...t,
          drag: n,
          dragDirectionLock: r,
          dragPropagation: i,
          dragConstraints: o,
          dragElastic: s,
          dragMomentum: a,
        };
      }
    };
  function B0(e) {
    let t = !0;
    return () => {
      if (t) {
        t = !1;
        return;
      }
      e();
    };
  }
  function j4(e, t, n) {
    let r = Cu(e, B0(n)),
      i = Cu(t, B0(n));
    return () => {
      (r(), i());
    };
  }
  function rl(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e);
  }
  function N4(e, t = 10) {
    let n = null;
    return (Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n);
  }
  var ol = class extends ce {
    constructor(t) {
      (super(t),
        (this.removeGroupControls = $),
        (this.removeListeners = $),
        (this.controls = new il(t)));
    }
    mount() {
      let { dragControls: t } = this.node.getProps();
      (t && (this.removeGroupControls = t.subscribe(this.controls)),
        (this.removeListeners = this.controls.addListeners() || $));
    }
    update() {
      let { dragControls: t } = this.node.getProps(),
        { dragControls: n } = this.node.prevProps || {};
      t !== n &&
        (this.removeGroupControls(),
        t && (this.removeGroupControls = t.subscribe(this.controls)));
    }
    unmount() {
      (this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession());
    }
  };
  var _m = (e) => (t, n) => {
      e && A.update(() => e(t, n), !1, !0);
    },
    sl = class extends ce {
      constructor() {
        (super(...arguments), (this.removePointerDownListener = $));
      }
      onPointerDown(t) {
        this.session = new Ii(t, this.createPanHandlers(), {
          transformPagePoint: this.node.getTransformPagePoint(),
          contextWindow: el(this.node),
        });
      }
      createPanHandlers() {
        let {
          onPanSessionStart: t,
          onPanStart: n,
          onPan: r,
          onPanEnd: i,
        } = this.node.getProps();
        return {
          onSessionStart: _m(t),
          onStart: _m(n),
          onMove: _m(r),
          onEnd: (o, s) => {
            (delete this.session, i && A.postRender(() => i(o, s)));
          },
        };
      }
      mount() {
        this.removePointerDownListener = Rn(
          this.node.current,
          "pointerdown",
          (t) => this.onPointerDown(t),
        );
      }
      update() {
        this.session && this.session.updateHandlers(this.createPanHandlers());
      }
      unmount() {
        (this.removePointerDownListener(), this.session && this.session.end());
      }
    };
  var W0 = U(kf(), 1);
  var gs = U(R(), 1);
  var Gm = !1,
    Zm = class extends gs.Component {
      componentDidMount() {
        let {
            visualElement: t,
            layoutGroup: n,
            switchLayoutGroup: r,
            layoutId: i,
          } = this.props,
          { projection: o } = t;
        (o &&
          (n.group && n.group.add(o),
          r && r.register && i && r.register(o),
          Gm && o.root.didUpdate(),
          o.addEventListener("animationComplete", () => {
            this.safeToRemove();
          }),
          o.setOptions({
            ...o.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove(),
          })),
          (Sr.hasEverUpdated = !0));
      }
      getSnapshotBeforeUpdate(t) {
        let {
            layoutDependency: n,
            visualElement: r,
            drag: i,
            isPresent: o,
          } = this.props,
          { projection: s } = r;
        return (
          s &&
            ((s.isPresent = o),
            t.layoutDependency !== n &&
              s.setOptions({ ...s.options, layoutDependency: n }),
            (Gm = !0),
            i || t.layoutDependency !== n || n === void 0 || t.isPresent !== o
              ? s.willUpdate()
              : this.safeToRemove(),
            t.isPresent !== o &&
              (o
                ? s.promote()
                : s.relegate() ||
                  A.postRender(() => {
                    let a = s.getStack();
                    (!a || !a.members.length) && this.safeToRemove();
                  }))),
          null
        );
      }
      componentDidUpdate() {
        let { visualElement: t, layoutAnchor: n } = this.props,
          { projection: r } = t;
        r &&
          ((r.options.layoutAnchor = n),
          r.root.didUpdate(),
          pr.postRender(() => {
            !r.currentAnimation && r.isLead() && this.safeToRemove();
          }));
      }
      componentWillUnmount() {
        let {
            visualElement: t,
            layoutGroup: n,
            switchLayoutGroup: r,
          } = this.props,
          { projection: i } = t;
        ((Gm = !0),
          i &&
            (i.scheduleCheckAfterUnmount(),
            n && n.group && n.group.remove(i),
            r && r.deregister && r.deregister(i)));
      }
      safeToRemove() {
        let { safeToRemove: t } = this.props;
        t && t();
      }
      render() {
        return null;
      }
    };
  function al(e) {
    let [t, n] = Jg(),
      r = (0, gs.useContext)(Ga);
    return (0, W0.jsx)(Zm, {
      ...e,
      layoutGroup: r,
      switchLayoutGroup: (0, gs.useContext)(Ku),
      isPresent: t,
      safeToRemove: n,
    });
  }
  var _0 = {
    pan: { Feature: sl },
    drag: { Feature: ol, ProjectionNode: hs, MeasureLayout: al },
  };
  function G0(e, t, n) {
    let { props: r } = e;
    e.animationState &&
      r.whileHover &&
      e.animationState.setActive("whileHover", n === "Start");
    let i = "onHover" + n,
      o = r[i];
    o && A.postRender(() => o(t, nn(t)));
  }
  var ul = class extends ce {
    mount() {
      let { current: t } = this.node;
      t &&
        (this.unmount = lm(
          t,
          (n, r) => (G0(this.node, r, "Start"), (i) => G0(this.node, i, "End")),
        ));
    }
    unmount() {}
  };
  var ll = class extends ce {
    constructor() {
      (super(...arguments), (this.isActive = !1));
    }
    onFocus() {
      let t = !1;
      try {
        t = this.node.current.matches(":focus-visible");
      } catch {
        t = !0;
      }
      !t ||
        !this.node.animationState ||
        (this.node.animationState.setActive("whileFocus", !0),
        (this.isActive = !0));
    }
    onBlur() {
      !this.isActive ||
        !this.node.animationState ||
        (this.node.animationState.setActive("whileFocus", !1),
        (this.isActive = !1));
    }
    mount() {
      this.unmount = Lt(
        kt(this.node.current, "focus", () => this.onFocus()),
        kt(this.node.current, "blur", () => this.onBlur()),
      );
    }
    unmount() {}
  };
  function Z0(e, t, n) {
    let { props: r } = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
    e.animationState &&
      r.whileTap &&
      e.animationState.setActive("whileTap", n === "Start");
    let i = "onTap" + (n === "End" ? "" : n),
      o = r[i];
    o && A.postRender(() => o(t, nn(t)));
  }
  var cl = class extends ce {
    mount() {
      let { current: t } = this.node;
      if (!t) return;
      let { globalTapTarget: n, propagate: r } = this.node.props;
      this.unmount = dm(
        t,
        (i, o) => (
          Z0(this.node, o, "Start"),
          (s, { success: a }) => Z0(this.node, s, a ? "End" : "Cancel")
        ),
        { useGlobalTarget: n, stopPropagation: r?.tap === !1 },
      );
    }
    unmount() {}
  };
  var bm = new WeakMap(),
    Hm = new WeakMap(),
    L4 = (e) => {
      let t = bm.get(e.target);
      t && t(e);
    },
    x4 = (e) => {
      e.forEach(L4);
    };
  function T4({ root: e, ...t }) {
    let n = e || document;
    Hm.has(n) || Hm.set(n, {});
    let r = Hm.get(n),
      i = JSON.stringify(t);
    return (
      r[i] || (r[i] = new IntersectionObserver(x4, { root: e, ...t })),
      r[i]
    );
  }
  function H0(e, t, n) {
    let r = T4(t);
    return (
      bm.set(e, n),
      r.observe(e),
      () => {
        (bm.delete(e), r.unobserve(e));
      }
    );
  }
  var D4 = { some: 0, all: 1 },
    fl = class extends ce {
      constructor() {
        (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
      }
      startObserver() {
        this.stopObserver?.();
        let { viewport: t = {} } = this.node.getProps(),
          { root: n, margin: r, amount: i = "some", once: o } = t,
          s = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof i == "number" ? i : D4[i],
          },
          a = (u) => {
            let { isIntersecting: l } = u;
            if (
              this.isInView === l ||
              ((this.isInView = l), o && !l && this.hasEnteredView)
            )
              return;
            (l && (this.hasEnteredView = !0),
              this.node.animationState &&
                this.node.animationState.setActive("whileInView", l));
            let { onViewportEnter: c, onViewportLeave: f } =
                this.node.getProps(),
              m = l ? c : f;
            m && m(u);
          };
        this.stopObserver = H0(this.node.current, s, a);
      }
      mount() {
        this.startObserver();
      }
      update() {
        if (typeof IntersectionObserver > "u") return;
        let { props: t, prevProps: n } = this.node;
        ["amount", "margin", "root"].some(S4(t, n)) && this.startObserver();
      }
      unmount() {
        (this.stopObserver?.(),
          (this.hasEnteredView = !1),
          (this.isInView = !1));
      }
    };
  function S4({ viewport: e = {} }, { viewport: t = {} } = {}) {
    return (n) => e[n] !== t[n];
  }
  var b0 = {
    inView: { Feature: fl },
    tap: { Feature: cl },
    focus: { Feature: ll },
    hover: { Feature: ul },
  };
  var K0 = { layout: { ProjectionNode: hs, MeasureLayout: al } };
  var $0 = { ...S0, ...b0, ..._0, ...K0 };
  var Km = x0($0, D0);
  var Ei = U(R(), 1);
  function $m(e) {
    let t = Za(() => Se(e)),
      { isStatic: n } = (0, Ei.useContext)(xi);
    if (n) {
      let [, r] = (0, Ei.useState)(e);
      (0, Ei.useEffect)(() => t.on("change", r), []);
    }
    return t;
  }
  var X0 = U(R(), 1);
  function Xm() {
    !hr.current && is();
    let [e] = (0, X0.useState)(Pn.current);
    return e;
  }
  function js(e) {
    return typeof e == "object" && !Array.isArray(e);
  }
  function ml(e, t, n, r) {
    return e == null
      ? []
      : typeof e == "string" && js(t)
        ? mr(e, n, r)
        : e instanceof NodeList
          ? Array.from(e)
          : Array.isArray(e)
            ? e.filter((i) => i != null)
            : [e];
  }
  function J0(e, t, n) {
    return e * (t + 1) + n * t;
  }
  function Jm(e, t, n, r) {
    return typeof t == "number"
      ? t
      : t.startsWith("-") || t.startsWith("+")
        ? Math.max(0, e + parseFloat(t))
        : t === "<"
          ? n
          : t.startsWith("<")
            ? Math.max(0, n + parseFloat(t.slice(1)))
            : (r.get(t) ?? e);
  }
  function v4(e, t, n) {
    for (let r = 0; r < e.length; r++) {
      let i = e[r];
      i.at > t && i.at < n && (it(e, i), r--);
    }
  }
  function q0(e, t, n, r, i, o) {
    v4(e, i, o);
    for (let s = 0; s < t.length; s++)
      e.push({ value: t[s], at: w(i, o, r[s]), easing: Yo(n, s) });
  }
  function ej(e, t, n = 0) {
    let r = t + 1 + t * n;
    for (let i = 0; i < e.length; i++) e[i] = e[i] / r;
  }
  function tj(e, t) {
    return e.at === t.at
      ? e.value === null
        ? 1
        : t.value === null
          ? -1
          : 0
      : e.at - t.at;
  }
  var I4 = "easeInOut",
    qm = 20;
  function ij(e, { defaultTransition: t = {}, ...n } = {}, r, i) {
    let o = t.duration || 0.3,
      s = new Map(),
      a = new Map(),
      u = {},
      l = new Map(),
      c = 0,
      f = 0,
      m = 0;
    for (let y = 0; y < e.length; y++) {
      let h = e[y];
      if (typeof h == "string") {
        l.set(h, f);
        continue;
      } else if (!Array.isArray(h)) {
        l.set(h.name, Jm(f, h.at, c, l));
        continue;
      }
      let [g, N, d = {}] = h;
      d.at !== void 0 && (f = Jm(f, d.at, c, l));
      let p = 0,
        M = (j, L, S, D = 0, x = 0) => {
          let z = E4(j),
            {
              delay: v = 0,
              times: C = Zo(z),
              type: re = t.type || "keyframes",
              repeat: ye,
              repeatType: Oe,
              repeatDelay: Ke = 0,
              ...$e
            } = L,
            { ease: xt = t.ease || "easeOut", duration: Y } = L,
            ve = typeof v == "function" ? v(D, x) : v,
            Tt = z.length,
            Pt = ar(re) ? re : i?.[re || "keyframes"];
          if (Tt <= 2 && Pt) {
            let Er = 100;
            if (Tt === 2 && w4(z)) {
              let zi = z[1] - z[0];
              Er = Math.abs(zi);
            }
            let zr = { ...t, ...$e };
            Y !== void 0 && (zr.duration = X(Y));
            let Ls = Wo(zr, Er, Pt);
            ((xt = Ls.ease), (Y = Ls.duration));
          }
          Y ?? (Y = o);
          let Ns = f + ve;
          C.length === 1 && C[0] === 0 && (C[1] = 1);
          let rp = C.length - z.length;
          if (
            (rp > 0 && Go(C, rp),
            z.length === 1 && z.unshift(null),
            ye &&
              Nt(
                ye < qm,
                `Sequence segments can't repeat ${ye} times \u2014 ignoring repeat option. Use a value below ${qm} or apply repeat at the sequence level instead.`,
              ),
            ye && ye < qm)
          ) {
            let Er = Y > 0 ? Ke / Y : 0;
            Y = J0(Y, ye, Ke);
            let zr = [...z],
              Ls = [...C];
            xt = Array.isArray(xt) ? [...xt] : [xt];
            let zi = [...xt],
              op = Oe === "reverse" || Oe === "mirror",
              sp = zr,
              ap = zi;
            op &&
              ((sp = [...zr].reverse()),
              Oe === "reverse" &&
                (ap = [...zi]
                  .reverse()
                  .map((rn) => (typeof rn == "function" ? nr(rn) : rn))));
            for (let rn = 0; rn < ye; rn++) {
              let up = op && rn % 2 === 0,
                lp = up ? sp : zr,
                yj = up ? ap : zi,
                cp = (rn + 1) * (1 + Er);
              (Er > 0 &&
                (z.push(z[z.length - 1]), C.push(cp), xt.push("linear")),
                z.push(...lp));
              for (let Ai = 0; Ai < lp.length; Ai++)
                (C.push(Ls[Ai] + cp),
                  xt.push(Ai === 0 ? "linear" : Yo(yj, Ai - 1)));
            }
            ej(C, ye, Er);
          }
          let ip = Ns + Y;
          (q0(S, z, xt, C, Ns, ip),
            (p = Math.max(ve + Y, p)),
            (m = Math.max(ip, m)));
        };
      if (P(g)) {
        let j = nj(g, a);
        M(N, d, rj("default", j));
      } else {
        let j = ml(g, N, r, u),
          L = j.length;
        for (let S = 0; S < L; S++) {
          ((N = N), (d = d));
          let D = j[S],
            x = nj(D, a);
          for (let z in N) M(N[z], z4(d, z), rj(z, x), S, L);
        }
      }
      ((c = f), (f += p));
    }
    return (
      a.forEach((y, h) => {
        for (let g in y) {
          let N = y[g];
          N.sort(tj);
          let d = [],
            p = [],
            M = [];
          for (let D = 0; D < N.length; D++) {
            let { at: x, value: z, easing: v } = N[D];
            (d.push(z), p.push(ot(0, m, x)), M.push(v || "easeOut"));
          }
          (p[0] !== 0 && (p.unshift(0), d.unshift(d[0]), M.unshift(I4)),
            p[p.length - 1] !== 1 && (p.push(1), d.push(null)),
            s.has(h) || s.set(h, { keyframes: {}, transition: {} }));
          let j = s.get(h);
          j.keyframes[g] = d;
          let { type: L, ...S } = t;
          j.transition[g] = { ...S, duration: m, ease: M, times: p, ...n };
        }
      }),
      s
    );
  }
  function nj(e, t) {
    return (!t.has(e) && t.set(e, {}), t.get(e));
  }
  function rj(e, t) {
    return (t[e] || (t[e] = []), t[e]);
  }
  function E4(e) {
    return Array.isArray(e) ? e : [e];
  }
  function z4(e, t) {
    return e && e[t] ? { ...e, ...e[t] } : { ...e };
  }
  var A4 = (e) => typeof e == "number",
    w4 = (e) => e.every(A4);
  function oj(e) {
    let t = {
        presenceContext: null,
        props: {},
        visualState: {
          renderState: {
            transform: {},
            transformOrigin: {},
            style: {},
            vars: {},
            attrs: {},
          },
          latestValues: {},
        },
      },
      n = Jt(e) && !ts(e) ? new Lr(t) : new Nr(t);
    (n.mount(e), qt.set(e, n));
  }
  function sj(e) {
    let t = {
        presenceContext: null,
        props: {},
        visualState: { renderState: { output: {} }, latestValues: {} },
      },
      n = new fs(t);
    (n.mount(e), qt.set(e, n));
  }
  function C4(e, t) {
    return P(e) || typeof e == "number" || (typeof e == "string" && !js(t));
  }
  function pl(e, t, n, r) {
    let i = [];
    if (C4(e, t))
      i.push(Ms(e, (js(t) && t.default) || t, n && (n.default || n)));
    else {
      if (e == null) return i;
      let o = ml(e, t, r),
        s = o.length;
      Te(!!s, "No valid elements provided.", "no-valid-elements");
      for (let a = 0; a < s; a++) {
        let u = o[a],
          l = u instanceof Element ? oj : sj;
        qt.has(u) || l(u);
        let c = qt.get(u),
          f = { ...n };
        ("delay" in f &&
          typeof f.delay == "function" &&
          (f.delay = f.delay(a, s)),
          i.push(...cr(c, { ...t, transition: f }, {})));
      }
    }
    return i;
  }
  function aj(e, t, n) {
    let r = [],
      i = e.map((s) => {
        if (Array.isArray(s) && typeof s[0] == "function") {
          let a = s[0],
            u = Se(0);
          return (
            u.on("change", a),
            s.length === 1
              ? [u, [0, 1]]
              : s.length === 2
                ? [u, [0, 1], s[1]]
                : [u, s[1], s[2]]
          );
        }
        return s;
      });
    return (
      ij(i, t, n, { spring: Kt }).forEach(
        ({ keyframes: s, transition: a }, u) => {
          r.push(...pl(u, s, a));
        },
      ),
      r
    );
  }
  function O4(e) {
    return Array.isArray(e) && e.some(Array.isArray);
  }
  function uj(e = {}) {
    let { scope: t, reduceMotion: n, skipAnimations: r } = e;
    function i(o, s, a) {
      let u = [],
        l,
        c = {};
      if (
        (n !== void 0 && (c.reduceMotion = n),
        r !== void 0 && (c.skipAnimations = r),
        O4(o))
      ) {
        let { onComplete: m, ...y } = s || {};
        (typeof m == "function" && (l = m), (u = aj(o, { ...c, ...y }, t)));
      } else {
        let { onComplete: m, ...y } = a || {};
        (typeof m == "function" && (l = m), (u = pl(o, s, { ...c, ...y }, t)));
      }
      let f = new bo(u);
      return (
        l && f.finished.then(l),
        t &&
          (t.animations.push(f),
          f.finished.then(() => {
            it(t.animations, f);
          })),
        f
      );
    }
    return i;
  }
  var ep = uj();
  var lj = Km;
  var be = U(R(), 1);
  function cj(e, t) {
    let n;
    return (...r) => {
      (window.clearTimeout(n), (n = window.setTimeout(() => e(...r), t)));
    };
  }
  function fj(
    { debounce: e, scroll: t, polyfill: n, offsetSize: r } = {
      debounce: 0,
      scroll: !1,
      offsetSize: !1,
    },
  ) {
    let i = n || (typeof window > "u" ? class {} : window.ResizeObserver);
    if (!i)
      throw new Error(
        "This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills",
      );
    let [o, s] = (0, be.useState)({
        left: 0,
        top: 0,
        width: 0,
        height: 0,
        bottom: 0,
        right: 0,
        x: 0,
        y: 0,
      }),
      a = (0, be.useRef)({
        element: null,
        scrollContainers: null,
        resizeObserver: null,
        lastBounds: o,
        orientationHandler: null,
      }),
      u = e ? (typeof e == "number" ? e : e.scroll) : null,
      l = e ? (typeof e == "number" ? e : e.resize) : null,
      c = (0, be.useRef)(!1);
    (0, be.useEffect)(() => ((c.current = !0), () => void (c.current = !1)));
    let [f, m, y] = (0, be.useMemo)(() => {
      let d = () => {
        if (!a.current.element) return;
        let {
            left: p,
            top: M,
            width: j,
            height: L,
            bottom: S,
            right: D,
            x,
            y: z,
          } = a.current.element.getBoundingClientRect(),
          v = {
            left: p,
            top: M,
            width: j,
            height: L,
            bottom: S,
            right: D,
            x,
            y: z,
          };
        (a.current.element instanceof HTMLElement &&
          r &&
          ((v.height = a.current.element.offsetHeight),
          (v.width = a.current.element.offsetWidth)),
          Object.freeze(v),
          c.current &&
            !U4(a.current.lastBounds, v) &&
            s((a.current.lastBounds = v)));
      };
      return [d, l ? cj(d, l) : d, u ? cj(d, u) : d];
    }, [s, r, u, l]);
    function h() {
      (a.current.scrollContainers &&
        (a.current.scrollContainers.forEach((d) =>
          d.removeEventListener("scroll", y, !0),
        ),
        (a.current.scrollContainers = null)),
        a.current.resizeObserver &&
          (a.current.resizeObserver.disconnect(),
          (a.current.resizeObserver = null)),
        a.current.orientationHandler &&
          ("orientation" in screen &&
          "removeEventListener" in screen.orientation
            ? screen.orientation.removeEventListener(
                "change",
                a.current.orientationHandler,
              )
            : "onorientationchange" in window &&
              window.removeEventListener(
                "orientationchange",
                a.current.orientationHandler,
              )));
    }
    function g() {
      a.current.element &&
        ((a.current.resizeObserver = new i(y)),
        a.current.resizeObserver.observe(a.current.element),
        t &&
          a.current.scrollContainers &&
          a.current.scrollContainers.forEach((d) =>
            d.addEventListener("scroll", y, { capture: !0, passive: !0 }),
          ),
        (a.current.orientationHandler = () => {
          y();
        }),
        "orientation" in screen && "addEventListener" in screen.orientation
          ? screen.orientation.addEventListener(
              "change",
              a.current.orientationHandler,
            )
          : "onorientationchange" in window &&
            window.addEventListener(
              "orientationchange",
              a.current.orientationHandler,
            ));
    }
    let N = (d) => {
      !d ||
        d === a.current.element ||
        (h(),
        (a.current.element = d),
        (a.current.scrollContainers = mj(d)),
        g());
    };
    return (
      Y4(y, !!t),
      P4(m),
      (0, be.useEffect)(() => {
        (h(), g());
      }, [t, y, m]),
      (0, be.useEffect)(() => h, []),
      [N, o, f]
    );
  }
  function P4(e) {
    (0, be.useEffect)(() => {
      let t = e;
      return (
        window.addEventListener("resize", t),
        () => void window.removeEventListener("resize", t)
      );
    }, [e]);
  }
  function Y4(e, t) {
    (0, be.useEffect)(() => {
      if (t) {
        let n = e;
        return (
          window.addEventListener("scroll", n, { capture: !0, passive: !0 }),
          () => void window.removeEventListener("scroll", n, !0)
        );
      }
    }, [e, t]);
  }
  function mj(e) {
    let t = [];
    if (!e || e === document.body) return t;
    let {
      overflow: n,
      overflowX: r,
      overflowY: i,
    } = window.getComputedStyle(e);
    return (
      [n, r, i].some((o) => o === "auto" || o === "scroll") && t.push(e),
      [...t, ...mj(e.parentElement)]
    );
  }
  var V4 = ["x", "y", "top", "bottom", "left", "right", "width", "height"],
    U4 = (e, t) => V4.every((n) => e[n] === t[n]);
  var R4 = (0, ft.memo)(function ({ logos: t, className: n = "" }) {
      let [r, { width: i }] = fj(),
        o = $m(0),
        s = Xm(),
        a = (0, ft.useRef)(null);
      return (
        (0, ft.useEffect)(() => {
          if (!i || s) {
            o.set(0);
            return;
          }
          let u = ep(o, [-i / 2, 0], {
            ease: "linear",
            duration: 80,
            repeat: 1 / 0,
          });
          return ((a.current = u), () => u.stop());
        }, [i, s, o]),
        ft.default.createElement(
          "div",
          {
            className: "tools " + n,
            role: "group",
            "aria-label": "Tools I use",
            onMouseEnter: () => {
              a.current && (a.current.speed = 80 / 25);
            },
            onMouseLeave: () => {
              a.current && (a.current.speed = 1);
            },
          },
          ft.default.createElement(
            lj.div,
            { ref: r, className: "toolTrack", style: { x: o } },
            Array.from({ length: s ? 1 : 4 }, (u, l) =>
              ft.default.createElement(
                "div",
                { className: "toolSet", key: l, "aria-hidden": l !== 0 },
                t.map((c) =>
                  ft.default.createElement(
                    "span",
                    { key: c.alt },
                    ft.default.createElement("img", {
                      src: c.src,
                      width: c.width || 36,
                      height: c.height || 36,
                      alt: c.alt,
                    }),
                  ),
                ),
              ),
            ),
          ),
        )
      );
    }),
    pj = R4;
  var dj = [
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU1Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9IlNWR2czOVdsZWVQIiB4MT0iMTIuOTU5JSIgeDI9Ijc5LjYzOSUiIHkxPSIxMi4wMzklIiB5Mj0iNzguMjAxJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzM4N2ViOCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzM2Njk5NCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJTVkdsWG9Sa2M0VCIgeDE9IjE5LjEyOCUiIHgyPSI5MC43NDIlIiB5MT0iMjAuNTc5JSIgeTI9Ijg4LjQyOSUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmZmUwNTIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZmMzMzEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI1NWR2czOVdsZWVQKSIgZD0iTTEyNi45MTYuMDcyYy02NC44MzIgMC02MC43ODQgMjguMTE1LTYwLjc4NCAyOC4xMTVsLjA3MiAyOS4xMjhoNjEuODY4djguNzQ1SDQxLjYzMVMuMTQ1IDYxLjM1NS4xNDUgMTI2Ljc3YzAgNjUuNDE3IDM2LjIxIDYzLjA5NyAzNi4yMSA2My4wOTdoMjEuNjF2LTMwLjM1NnMtMS4xNjUtMzYuMjEgMzUuNjMyLTM2LjIxaDYxLjM2MnMzNC40NzUuNTU3IDM0LjQ3NS0zMy4zMTlWMzMuOTdTMTk0LjY3LjA3MiAxMjYuOTE2LjA3Mk05Mi44MDIgMTkuNjZhMTEuMTIgMTEuMTIgMCAwIDEgMTEuMTMgMTEuMTNhMTEuMTIgMTEuMTIgMCAwIDEtMTEuMTMgMTEuMTNhMTEuMTIgMTEuMTIgMCAwIDEtMTEuMTMtMTEuMTNhMTEuMTIgMTEuMTIgMCAwIDEgMTEuMTMtMTEuMTMiLz48cGF0aCBmaWxsPSJ1cmwoI1NWR2xYb1JrYzRUKSIgZD0iTTEyOC43NTcgMjU0LjEyNmM2NC44MzIgMCA2MC43ODQtMjguMTE1IDYwLjc4NC0yOC4xMTVsLS4wNzItMjkuMTI3SDEyNy42di04Ljc0NWg4Ni40NDFzNDEuNDg2IDQuNzA1IDQxLjQ4Ni02MC43MTJjMC02NS40MTYtMzYuMjEtNjMuMDk2LTM2LjIxLTYzLjA5NmgtMjEuNjF2MzAuMzU1czEuMTY1IDM2LjIxLTM1LjYzMiAzNi4yMWgtNjEuMzYycy0zNC40NzUtLjU1Ny0zNC40NzUgMzMuMzJ2NTYuMDEzcy01LjIzNSAzMy44OTcgNjIuNTE4IDMzLjg5N20zNC4xMTQtMTkuNTg2YTExLjEyIDExLjEyIDAgMCAxLTExLjEzLTExLjEzYTExLjEyIDExLjEyIDAgMCAxIDExLjEzLTExLjEzMWExMS4xMiAxMS4xMiAwIDAgMSAxMS4xMyAxMS4xM2ExMS4xMiAxMS4xMiAwIDAgMS0xMS4xMyAxMS4xMyIvPjwvc3ZnPg==",
      alt: "Python",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjI4Ij48cGF0aCBmaWxsPSIjMDBkOGZmIiBkPSJNMjEwLjQ4MyA3My44MjRhMTcyIDE3MiAwIDAgMC04LjI0LTIuNTk3Yy40NjUtMS45Ljg5My0zLjc3NyAxLjI3My01LjYyMWM2LjIzOC0zMC4yODEgMi4xNi01NC42NzYtMTEuNzY5LTYyLjcwOGMtMTMuMzU1LTcuNy0zNS4xOTYuMzI5LTU3LjI1NCAxOS41MjZhMTcxIDE3MSAwIDAgMC02LjM3NSA1Ljg0OGExNTYgMTU2IDAgMCAwLTQuMjQxLTMuOTE3QzEwMC43NTkgMy44MjkgNzcuNTg3LTQuODIyIDYzLjY3MyAzLjIzM0M1MC4zMyAxMC45NTcgNDYuMzc5IDMzLjg5IDUxLjk5NSA2Mi41ODhhMTcxIDE3MSAwIDAgMCAxLjg5MiA4LjQ4Yy0zLjI4LjkzMi02LjQ0NSAxLjkyNC05LjQ3NCAyLjk4QzE3LjMwOSA4My40OTggMCA5OC4zMDcgMCAxMTMuNjY4YzAgMTUuODY1IDE4LjU4MiAzMS43NzggNDYuODEyIDQxLjQyN2ExNDYgMTQ2IDAgMCAwIDYuOTIxIDIuMTY1YTE2OCAxNjggMCAwIDAtMi4wMSA5LjEzOGMtNS4zNTQgMjguMi0xLjE3MyA1MC41OTEgMTIuMTM0IDU4LjI2NmMxMy43NDQgNy45MjYgMzYuODEyLS4yMiA1OS4yNzMtMTkuODU1YTE0NiAxNDYgMCAwIDAgNS4zNDItNC45MjNhMTY4IDE2OCAwIDAgMCA2LjkyIDYuMzE0YzIxLjc1OCAxOC43MjIgNDMuMjQ2IDI2LjI4MiA1Ni41NCAxOC41ODZjMTMuNzMxLTcuOTQ5IDE4LjE5NC0zMi4wMDMgMTIuNC02MS4yNjhhMTQ1IDE0NSAwIDAgMC0xLjUzNS02Ljg0MmMxLjYyLS40OCAzLjIxLS45NzQgNC43Ni0xLjQ4OGMyOS4zNDgtOS43MjMgNDguNDQzLTI1LjQ0MyA0OC40NDMtNDEuNTJjMC0xNS40MTctMTcuODY4LTMwLjMyNi00NS41MTctMzkuODQ0bS02LjM2NSA3MC45ODRxLTIuMTAyLjY5NC00LjMgMS4zNDVjLTMuMjQtMTAuMjU3LTcuNjEyLTIxLjE2My0xMi45NjMtMzIuNDMyYzUuMTA2LTExIDkuMzEtMjEuNzY3IDEyLjQ1OS0zMS45NTdjMi42MTkuNzU4IDUuMTYgMS41NTcgNy42MSAyLjRjMjMuNjkgOC4xNTYgMzguMTQgMjAuMjEzIDM4LjE0IDI5LjUwNGMwIDkuODk2LTE1LjYwNiAyMi43NDMtNDAuOTQ2IDMxLjE0bS0xMC41MTQgMjAuODM0YzIuNTYyIDEyLjk0IDIuOTI3IDI0LjY0IDEuMjMgMzMuNzg3Yy0xLjUyNCA4LjIxOS00LjU5IDEzLjY5OC04LjM4MiAxNS44OTNjLTguMDY3IDQuNjctMjUuMzItMS40LTQzLjkyNy0xNy40MTJhMTU3IDE1NyAwIDAgMS02LjQzNy01Ljg3YzcuMjE0LTcuODg5IDE0LjQyMy0xNy4wNiAyMS40NTktMjcuMjQ2YzEyLjM3Ni0xLjA5OCAyNC4wNjgtMi44OTQgMzQuNjcxLTUuMzQ1cS43ODUgMy4xNjIgMS4zODYgNi4xOTNNODcuMjc2IDIxNC41MTVjLTcuODgyIDIuNzgzLTE0LjE2IDIuODYzLTE3Ljk1NS42NzVjLTguMDc1LTQuNjU3LTExLjQzMi0yMi42MzYtNi44NTMtNDYuNzUyYTE1NyAxNTcgMCAwIDEgMS44NjktOC40OTljMTAuNDg2IDIuMzIgMjIuMDkzIDMuOTg4IDM0LjQ5OCA0Ljk5NGM3LjA4NCA5Ljk2NyAxNC41MDEgMTkuMTI4IDIxLjk3NiAyNy4xNWExMzUgMTM1IDAgMCAxLTQuODc3IDQuNDkyYy05LjkzMyA4LjY4Mi0xOS44ODYgMTQuODQyLTI4LjY1OCAxNy45NE01MC4zNSAxNDQuNzQ3Yy0xMi40ODMtNC4yNjctMjIuNzkyLTkuODEyLTI5Ljg1OC0xNS44NjNjLTYuMzUtNS40MzctOS41NTUtMTAuODM2LTkuNTU1LTE1LjIxNmMwLTkuMzIyIDEzLjg5Ny0yMS4yMTIgMzcuMDc2LTI5LjI5M2MyLjgxMy0uOTggNS43NTctMS45MDUgOC44MTItMi43NzNjMy4yMDQgMTAuNDIgNy40MDYgMjEuMzE1IDEyLjQ3NyAzMi4zMzJjLTUuMTM3IDExLjE4LTkuMzk5IDIyLjI0OS0xMi42MzQgMzIuNzkyYTEzNSAxMzUgMCAwIDEtNi4zMTgtMS45NzltMTIuMzc4LTg0LjI2Yy00LjgxMS0yNC41ODctMS42MTYtNDMuMTM0IDYuNDI1LTQ3Ljc4OWM4LjU2NC00Ljk1OCAyNy41MDIgMi4xMTEgNDcuNDYzIDE5LjgzNWExNDQgMTQ0IDAgMCAxIDMuODQxIDMuNTQ1Yy03LjQzOCA3Ljk4Ny0xNC43ODcgMTcuMDgtMjEuODA4IDI2Ljk4OGMtMTIuMDQgMS4xMTYtMjMuNTY1IDIuOTA4LTM0LjE2MSA1LjMwOWExNjAgMTYwIDAgMCAxLTEuNzYtNy44ODdtMTEwLjQyNyAyNy4yNjhhMzQ4IDM0OCAwIDAgMC03Ljc4NS0xMi44MDNjOC4xNjggMS4wMzMgMTUuOTk0IDIuNDA0IDIzLjM0MyA0LjA4Yy0yLjIwNiA3LjA3Mi00Ljk1NiAxNC40NjUtOC4xOTMgMjIuMDQ1YTM4MSAzODEgMCAwIDAtNy4zNjUtMTMuMzIybS00NS4wMzItNDMuODYxYzUuMDQ0IDUuNDY1IDEwLjA5NiAxMS41NjYgMTUuMDY1IDE4LjE4NmEzMjIgMzIyIDAgMCAwLTMwLjI1Ny0uMDA2YzQuOTc0LTYuNTU5IDEwLjA2OS0xMi42NTIgMTUuMTkyLTE4LjE4TTgyLjgwMiA4Ny44M2EzMjMgMzIzIDAgMCAwLTcuMjI3IDEzLjIzOGMtMy4xODQtNy41NTMtNS45MDktMTQuOTgtOC4xMzQtMjIuMTUyYzcuMzA0LTEuNjM0IDE1LjA5My0yLjk3IDIzLjIwOS0zLjk4NGEzMjIgMzIyIDAgMCAwLTcuODQ4IDEyLjg5N204LjA4MSA2NS4zNTJjLTguMzg1LS45MzYtMTYuMjkxLTIuMjAzLTIzLjU5My0zLjc5M2MyLjI2LTcuMyA1LjA0NS0xNC44ODUgOC4yOTgtMjIuNmEzMjEgMzIxIDAgMCAwIDcuMjU3IDEzLjI0NmMyLjU5NCA0LjQ4IDUuMjggOC44NjggOC4wMzggMTMuMTQ3bTM3LjU0MiAzMS4wM2MtNS4xODQtNS41OTItMTAuMzU0LTExLjc3OS0xNS40MDMtMTguNDMzYzQuOTAyLjE5MiA5Ljg5OS4yOSAxNC45NzguMjljNS4yMTggMCAxMC4zNzYtLjExNyAxNS40NTMtLjM0M2MtNC45ODUgNi43NzQtMTAuMDE4IDEyLjk3LTE1LjAyOCAxOC40ODZtNTIuMTk4LTU3LjgxN2MzLjQyMiA3LjggNi4zMDYgMTUuMzQ1IDguNTk2IDIyLjUyYy03LjQyMiAxLjY5NC0xNS40MzYgMy4wNTgtMjMuODggNC4wNzFhMzgyIDM4MiAwIDAgMCA3Ljg1OS0xMy4wMjZhMzQ3IDM0NyAwIDAgMCA3LjQyNS0xMy41NjVtLTE2Ljg5OCA4LjEwMWEzNTkgMzU5IDAgMCAxLTEyLjI4MSAxOS44MTVhMzI5IDMyOSAwIDAgMS0yMy40NDQuODIzYy03Ljk2NyAwLTE1LjcxNi0uMjQ4LTIzLjE3OC0uNzMyYTMxMCAzMTAgMCAwIDEtMTIuNTEzLTE5Ljg0NmguMDAxYTMwNyAzMDcgMCAwIDEtMTAuOTIzLTIwLjYyN2EzMTAgMzEwIDAgMCAxIDEwLjg5LTIwLjYzN2wtLjAwMS4wMDFhMzA3IDMwNyAwIDAgMSAxMi40MTMtMTkuNzYxYzcuNjEzLS41NzYgMTUuNDItLjg3NiAyMy4zMS0uODc2SDEyOGM3LjkyNiAwIDE1Ljc0My4zMDMgMjMuMzU0Ljg4M2EzMjkgMzI5IDAgMCAxIDEyLjMzNSAxOS42OTVhMzU5IDM1OSAwIDAgMSAxMS4wMzYgMjAuNTRhMzMwIDMzMCAwIDAgMS0xMSAyMC43MjJtMjIuNTYtMTIyLjEyNGM4LjU3MiA0Ljk0NCAxMS45MDYgMjQuODgxIDYuNTIgNTEuMDI2cS0uNTE4IDIuNTA0LTEuMTUgNS4wOWMtMTAuNjIyLTIuNDUyLTIyLjE1NS00LjI3NS0zNC4yMy01LjQwOGMtNy4wMzQtMTAuMDE3LTE0LjMyMy0xOS4xMjQtMjEuNjQtMjcuMDA4YTE2MSAxNjEgMCAwIDEgNS44ODgtNS40YzE4LjktMTYuNDQ3IDM2LjU2NC0yMi45NDEgNDQuNjEyLTE4LjNNMTI4IDkwLjgwOGMxMi42MjUgMCAyMi44NiAxMC4yMzUgMjIuODYgMjIuODZzLTEwLjIzNSAyMi44Ni0yMi44NiAyMi44NnMtMjIuODYtMTAuMjM1LTIyLjg2LTIyLjg2czEwLjIzNS0yMi44NiAyMi44Ni0yMi44NiIvPjwvc3ZnPg==",
      alt: "React",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJTVkdmcDNIOXFScSIgeDE9Ii0yOTAxLjk1MiIgeDI9Ii0yMDYxLjI0OSIgeTE9IjkyMy41NzMiIHkyPSIxNDIwLjMzMSIgZ3JhZGllbnRUcmFuc2Zvcm09Im1hdHJpeCguMDExMDIgMCAwIC0uMDExMDIgNTYuODA4IDEyNS41MjEpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjOTA5Y2E5Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZWRlZGVlIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9IlNWR2kzZTVBZ2JFIiB4MT0iLTI4ODIuNyIgeDI9Ii0yMjA2LjI0OSIgeTE9IjEwMjg4LjgxIiB5Mj0iMTAyODguODEiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoLjAxMTAyIDAgMCAtLjAxMTAyIDU2LjgwOCAxMjUuNTIxKSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzkzOWZhYiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2RjZGVlMSIvPjwvbGluZWFyR3JhZGllbnQ+PHJhZGlhbEdyYWRpZW50IGlkPSJTVkcwMXd2dFFqUiIgY3g9Ii0xNDIxNy40NDgiIGN5PSI3Mjc3LjcwNSIgcj0iODk4LjEyIiBncmFkaWVudFRyYW5zZm9ybT0ibWF0cml4KC0uMDEwNTkgLS4wMDE2IC0uMDAzMjEgLjAyMTE4IC02NC40NjIgLTEzMC40MykiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNlZTM1MmMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNhOTFkMjIiLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI1NWR2ZwM0g5cVJxKSIgZD0ibTc5LjM2MyA1OS43NTVsLTI1LjYzNCA4LjM3bC0yMi4zIDkuODQybC02LjI0IDEuNjQ4YTEzNiAxMzYgMCAwIDEtNS4wNTcgNC41OTJjLTEuOTc2IDEuNzA0LTMuODE2IDMuMjU1LTUuMjMgNC4zNzhjLTEuNTcgMS4yNC0zLjg5NSAzLjU2NS01LjA3NyA1LjAzOGMtMS43NjQgMi4yMDktMy4xNTggNC41NTMtMy43NTkgNi4zNTVjLTEuMDY2IDMuMjU1LS41NDIgNi41NDkgMS41MTEgOS41OTFjMi42MzYgMy44NzUgNy44ODYgNy44MjggMTQuMDA4IDEwLjUyYzMuMTIgMS4zNzcgOC4zNyAzLjE0IDEyLjMyNCA0LjEyN2M2LjU2NyAxLjY2NyAxOS4yNzggMy40NyAyNi4yNzIgMy43NGMxLjQxNC4wNTkgMy4zMTMuMDU5IDMuMzkgMGMuMTU2LS4wOTcgMS4yNDEtMi4xNyAyLjUwMS00Ljc0NmM0LjMtOC43NzggNy40LTE3LjAxMiA5LjA4Ny0yNC4wNDZjMS4wMDctNC4yNjIgMS44MDEtOS45MzkgMi4zMjQtMTYuNjYyYy4xMzYtMS44OC4xOTQtOC4xNzcuMDc4LTEwLjMwOGMtLjE3NS0zLjQ4Ny0uNDg1LTYuMzE2LS45Ny05LjA4NmMtLjA3Ny0uNDA4LS4wOTYtLjc3Ni0uMDU3LS43OTZjLjA3Ny0uMDU3LjMxLS4xMzUgMy40NjgtMS4wNDZ6bS01Ljg1MSAzLjQzYy4yMzMgMCAuODUyIDUuOTQ3IDEuMDA3IDkuNzA2Yy4wMzkuNzk1LjAyIDEuMzE4LS4wMiAxLjMxOGMtLjE1NCAwLTMuMjc0LTEuODQtNS41MDEtMy4yMzZjLTEuOTM4LTEuMjItNS42Mi0zLjY2MS02LjItNC4xMjdjLS4xOTUtLjEzNS0uMTc2LS4xNTUgMS40MTMtLjY5N2MyLjY5My0uOTEgOS4wODgtMi45NjUgOS4zLTIuOTY1em0tMTMuMDYgNC4zYy4xNzUgMCAuNjIuMjUyIDEuNjg2LjkxMWMzLjk5MSAyLjUgOS40MTcgNS41MjMgMTEuNzQyIDYuNTNjLjcxNi4zMS43OTQuMTkzLS44NTMgMS4zMThjLTMuNTI2IDIuNDAyLTcuOTI0IDQuNzY2LTEzLjMxIDcuMTQ5Yy0uOTUuNDI2LTEuNzQ1Ljc1NS0xLjc2NC43NTVjLS4wMzkgMCAuMDc4LS40ODQuMjMzLTEuMDY1YzEuMjk3LTQuODI1IDIuMDM0LTkuNzA3IDIuMDczLTEzLjYyMWMuMDItMS45MzguMDItMS45MzguMTk0LTEuOTk2Yy0uMDQuMDItLjAyLjAyIDAgLjAyem0tMi42OTIgMS4wMjdjLjExNi4xMTcuMDM4IDQuNDU3LS4xMTcgNS42MzlhNDkuNCA0OS40IDAgMCAxLTEuNzgyIDguNDI4Yy0uMjEzLjcxNy0uNDA3IDEuMzE4LS40NDYgMS4zNTZjLS4wNzguMDk3LTIuNzMyLTIuNS0zLjYwNC0zLjUwN2MtMS41MTEtMS43NDQtMi42OTMtMy40ODctMy41NjUtNS4xOTJjLS40NDUtLjg3Mi0xLjE0My0yLjU3Ny0xLjA4NS0yLjYzNWMuMzEtLjIxNCAxMC41MjEtNC4xNjYgMTAuNTk5LTQuMDg5bS0xMi42NzIgNC45OGMuMDE5IDAgLjAzOCAwIC4wNTguMDE5Yy4wMzkuMDM5LjE3NS4zNS4yOTEuNjk4Yy42MiAxLjY4NSAyLjAxNCA0LjE2NSAzLjIxNiA1Ljc1NGMxLjMxOCAxLjc0NCAzLjA0MiAzLjYwNSA0LjQ3NiA0LjgyNWMuNDY1LjM4Ny44OTEuNzU1Ljk0OS44MTNjLjExNi4xMTcuMTU1LjA5Ny0zLjAwNCAxLjI5OWMtMy42NiAxLjM5NS03LjY1MiAyLjc5LTEyLjIyNSA0LjI2MmE2MTAgNjEwIDAgMCAwLTMuMjc0IDEuMDY2Yy0uMTc1LjA1OC0uMTE2LS4wNC4zODctLjgzNGMyLjI2Ny0zLjU0NCA1LjcxNS0xMC41IDcuNjUzLTE1LjQyMmMuMzMtLjg1My42Ni0xLjcwNS43MTgtMS44OTljLjA3Ny0uMjcxLjE3NC0uMzY4LjQyNS0uNTA0Yy4xMzYtLjAzOC4yNzItLjA3Ny4zMy0uMDc3TTQxLjIxMyA3NS4xYy4wNTguMDM5LS45MyAyLjExMi0xLjg5OSA0LjAxYy0xLjg4IDMuNjYzLTMuOTMzIDcuMjY3LTYuNjg0IDExLjY0NmMtLjQ2Ni43NTUtLjkxIDEuNDUzLS45NyAxLjUzYy0uMDk2LjEzNi0uMTM0LjA5Ny0uNDQ1LS41MDNjLS42NTktMS4yOTktMS4yMDEtMi45NjUtMS40OTItNC40OTZjLS4yOS0xLjUxMS0uMjMyLTQuMTQ2LjA5OC01Ljc3NGMuMjUtMS4yLjIzMi0xLjE4MS44MTMtMS40NzJjMi40OC0xLjI2IDEwLjUwMi01LjAxOCAxMC41OC00Ljk0MXptMzMuNDIyIDEuMzU3di44MTNjMCA0LjMyMS0uNDY1IDEwLjI1LTEuMTQzIDE0LjU3Yy0uMTE2Ljc1Ni0uMjEzIDEuMzc2LS4yMzIgMS4zOTZjMCAwLS41NjItLjE1NS0xLjIyLS4zNDlhNTAgNTAgMCAwIDEtOC45MTQtMy44MTdjLTEuODgtMS4wMjctNC42MS0yLjcxMy00LjUzMy0yLjc5Yy4wMTktLjAyLjgzMy0uNDQ2IDEuNzgyLS45NWMzLjc5OC0xLjk3NiA3LjQ0LTQuMTA3IDEwLjU5OS02LjIyYzEuMTgyLS43OTQgMi45NjQtMi4wNzIgMy4zNTEtMi40MjF6bS00OC4wNSA1LjczNGMuMDc3IDAgLjA1Ny4xNTUtLjA1OS44NTNhMjggMjggMCAwIDAtLjIxMyAyLjA3MmMtLjE1NSAyLjgzLjMxIDQuOTIzIDEuNzA1IDcuNzljLjM4OC43OTQuNjk4IDEuNDUzLjY3OCAxLjQ3MmMtLjEzNS4xMTctMTIuOTYyIDMuODc2LTE2Ljk5MiA0Ljk4Yy0xLjIwMS4zMy0yLjI0Ny42Mi0yLjMyNS42MzljLS4xMzYuMDQtLjE1NS4wMi0uMDk3LS4zMWMuNDQ2LTIuODQ4IDIuNjE2LTYuNTY4IDUuNjM5LTkuNzA3YzIuMDE0LTIuMDkzIDMuNjIzLTMuMzEzIDYuMzc0LTQuODgyYzEuOTc2LTEuMTI0IDUuMDE4LTIuODEgNS4yNS0yLjg4N2MwLS4wMi4wMi0uMDIuMDQtLjAybTMwLjIyNSA1LjQwNmMuMDItLjAyLjQ4NC4yMzMgMS4wNDYuNTYyYzQuMTQ3IDIuNDAzIDkuOTIgNC42MzEgMTQuODQxIDUuNzc0bC40NDYuMDk3bC0uNjIuMzQ5Yy0yLjU3NiAxLjQzNC0xMS4wNDQgNC45Ni0xOS43MDQgOC4xOTVjLTEuMjYuNDY1LTIuNS45My0yLjczMiAxLjAyN3MtLjQ0Ni4xNTUtLjQ0Ni4xMzVzLjM0OS0uNjk3Ljc5NC0xLjUzYzIuNDIyLTQuNTM0IDQuODYzLTEwLjA1NiA2LjEwNC0xMy44OTJjLjE1NS0uMzY4LjI1MS0uNjk3LjI3LS43MTd6bS0zLjA4IDEuMDA3Yy4wMTkuMDItLjEzNi40MjctLjMzLjg5MmMtMS42ODYgNC4wODgtMy44OTUgOC41NDUtNi43MjQgMTMuNTQzYy0uNzE2IDEuMjgtMS4zMTcgMi4zMDYtMS4zMzYgMi4zMDZzLS42MDEtLjM0OS0xLjI5OS0uNzc1Yy00LjEwNy0yLjUxOS03Ljc1LTUuNjE5LTEwLjEzMi04LjYyMmwtLjM1LS40MjZsMS43NjQtLjQ4NWM2LjMxNi0xLjcyNCAxMS42ODMtMy41ODQgMTcuMDExLTUuODdjLjc1Ni0uMzEgMS4zNzYtLjU2MyAxLjM5NS0uNTYzem0xOS4xNDIgNi42ODVzLjAyLjAyIDAgMGMuMDIuNDQ2LS45NjkgNC40MzctMS43ODMgNy4zMjRjLS42NzggMi40MjItMS4yNTkgNC4zMi0yLjMyNSA3LjY3MmMtLjQ2NCAxLjQ3NC0uODcgMi42OTMtLjg5IDIuNjkzcy0uMTM2LS4wMTgtLjI1My0uMDU3Yy01Ljc1NC0xLjA0Ny0xMC45MDgtMi41LTE1Ljc1Mi00LjQzN2MtMS4zNTYtLjU0My0zLjI5My0xLjQxNS0zLjQxLTEuNTEyYy0uMDM4LS4wMzkgMS4xMjQtLjU4MSAyLjU5Ny0xLjIyYzguODE2LTMuODU2IDE3Ljk2LTguMjM1IDIxLjEtMTAuMTE0Yy4zNjgtLjIzMy42NTgtLjM0OS43MTYtLjM0OU0yOC42NzcgOTYuOGMuMDM5LjA0LTIuNDIyIDMuNTg1LTUuODcgOC40MWMtMS4yMDIgMS42ODUtMi41OTcgMy42NjEtMy4xMiA0LjM5N2E3OCA3OCAwIDAgMC0xLjc2MyAyLjU5N2wtLjgxNCAxLjI2bC0uODcyLS43MzdjLTEuMDI3LS44NTMtMi44MDktMi42NzQtMy42MDQtMy42ODFjLTEuNjY2LTIuMDczLTIuNzktNC4yNjMtMy4yMzUtNi4yNThjLS4yMTQtLjkzLS4yMTQtMS4zOTYtLjAyLTEuNDUzYTE0NTkgMTQ1OSAwIDAgMSAxMC4zMDgtMi40MjNhODYyIDg2MiAwIDAgMCA2LjkzNi0xLjYyN2MxLjEyNC0uMjcxIDIuMDM1LS40ODUgMi4wNTQtLjQ4NW0yLjQ4Ljk1bC42Mi42OTdjMi43OSAzLjEyIDUuNjM4IDUuNDI2IDkuMDg3IDcuNDRjLjYyLjM1IDEuMDg1LjY2IDEuMDQ2LjY4Yy0uMTM1LjA5Ni0xMS45NzQgNC4zLTE3LjQ1NyA2LjE5OWE0NjMgNDYzIDAgMCAxLTUuNjM4IDEuOTU3Yy0uMDE5IDAtLjE5NC0uMTE3LS4zODctLjI1MmwtLjM0OS0uMjUybC41NjItLjgxNGMxLjgyLTIuNjM1IDQuMTA3LTUuNTIyIDkuMDg2LTExLjUyOHptMTUuNDYyIDExLjA2M2MuMDE5LS4wMi44NzEuMjkgMS45MTguNjc5YzIuNTE5Ljk0OSA0LjUxNCAxLjU1IDcuMTg4IDIuMjI4YzMuMjk0LjgzMyA4LjA2IDEuNjQ3IDEwLjg3IDEuODhjLjQyNi4wMzguNjU4LjA3Ny41ODEuMTM1Yy0uMTM2LjA3Ny0yLjk4NCAxLjAyNy01LjA3NiAxLjY4NWMtMy4zMzMgMS4wNDctMTMuNTA1IDQuMDUtMjEuNzk4IDYuNDMzYTIxOSAyMTkgMCAwIDEtMi45MjUuODM0Yy0uMTk0LjAzOC0uODM0LS4xMzctLjgzNC0uMjE0YzAtLjAzOC40NjUtLjYzOSAxLjAyNy0xLjI5OGMyLjc5LTMuMzMzIDUuNTYxLTcuMDUzIDcuODY3LTEwLjU3OWMuNjQtLjk2OSAxLjE4Mi0xLjc2NCAxLjE4Mi0xLjc4M20tMy40MS4wOTdjLjAxOS4wMi0xLjM1NyAyLjIyOC0zLjc2IDYuMDI2Yy0xLjAyNiAxLjYwOC0yLjE3IDMuNDMtMi41NzYgNC4wNjljLS4zODguNjItLjk3IDEuNTg5LTEuMjk4IDIuMTMxbC0uNTYyLjk4OGwtLjI5MS0uMDc3Yy0uNjk4LS4xOTQtNS42LTEuOTE5LTYuODk4LTIuNDQyYTQ4IDQ4IDAgMCAxLTQuNTE0LTIuMDcyYy0xLjU1LS44MzQtMy40ODctMi4wNzQtMy4zMzItMi4xMTNjLjAzOC0uMDIgMi42OTMtLjczNiA1Ljg5LTEuNjA4YzguNDg1LTIuMzA2IDEzLjE5NC0zLjY0MiAxNi4yNzUtNC42MTFjLjU2Mi0uMTc1IDEuMDQ2LS4zMSAxLjA2NS0uMjl6bTI0LjEyMiA1LjY1N2guMDJjLjA3Ny4xOTUtMy4wNjIgOC45MTMtNC4yMDYgMTEuNjY0Yy0uMjUxLjYyLS4zNDguNzc2LS40ODQuNzU2Yy0uMzI5LS4wMi00Ljg4Mi0uNjU4LTcuNjUzLTEuMDY1Yy00LjgyNC0uNzM2LTEyLjkyNC0yLjE1MS0xNC45NTctMi42MTZsLS40NjYtLjA5N2wyLjg4Ny0uNjU5YzYuMi0xLjM5NSA5LjE4NC0yLjE1IDEyLjIwNy0zLjA4YTg2IDg2IDAgMCAwIDExLjQxMi00LjM5OWMuNi0uMjcgMS4xMDQtLjQ4NCAxLjI0LS41MDN6Ii8+PHBhdGggZmlsbD0idXJsKCNTVkdpM2U1QWdiRSkiIGQ9Ik01Mi45MzUuMDAxYy0uNDI2LS4wNTgtNy4zMDUgMi40MjItMTEuNzQxIDQuMjI0Yy01Ljk4OCAyLjQ0MS0xMC42MzcgNC43NjYtMTMuNTA1IDYuNzgxYy0xLjA2Ni43NTYtMi40MDMgMi4wOTMtMi42MTYgMi42MTZhMS44IDEuOCAwIDAgMC0uMTE2LjY1OWwyLjU5NyAyLjQ2bDYuMTggMS45NzdsMTQuNzA2IDIuNjM1bDE2LjgxNyAyLjg4N2wuMTc1LTEuNDUzYy0uMDU4IDAtLjA5Ny0uMDItLjE1NS0uMDJsLTIuMjA5LS4zNDhsLS40NDUtLjc5NWMtMi4yODctNC4wMy00LjgwNS05LjAyOS02LjI3OC0xMi40Yy0xLjE0Mi0yLjYxNi0yLjIyOC01LjYzOC0yLjgyOC03LjgwOEM1My4xODcuMDk4IDUzLjE0OS4wMiA1Mi45MzUgMFptLS4zMS45ODhoLjAyYy4wMTkuMDIuMDk2LjU2My4xNzQgMS4yMDJjLjMzIDIuNzEyLjkzIDUuMzI4IDEuODggOC4xNTdjLjcxNiAyLjEzLjcxNiAyLjAxNS0uMTE3IDEuNzYzYy0xLjk3Ni0uNTQyLTEwLjgzLTIuMDczLTE3LjI0NC0yLjk2NWMtMS4wMjctLjEzNS0xLjg5OS0uMjctMS44OTktLjI5Yy0uMDc3LS4wNzggNC42My0yLjUzOCA2LjcwNC0zLjUwN2MyLjY1NC0xLjIyIDkuOTQtNC4yNjMgMTAuNDgyLTQuMzZNMzMuOTQ3IDkuNjdsLjc1Ni4yNTJjNC4xMDggMS4zOTUgMTQuNDM0IDMuMzcyIDIwLjEzMSAzLjgzN2MuNjM5LjA1OCAxLjE4Mi4xMTYgMS4yLjExNmMuMDIuMDItLjUyMi4zMS0xLjIyLjYzOWMtMi43NTEgMS4zNzYtNS43NzQgMy4wNjItNy44NjYgNC4zNmMtLjYyLjM4Ny0xLjE4Mi42OTgtMS4yNi42OThjLS4wNzcgMC0uNDg0LS4wNzgtLjkxLS4xMzdsLS43NzUtLjExNmwtMS45MzgtMS44OTlhODA0IDgwNCAwIDAgMC03LjExLTYuODR6bS0uNzc1LjYwMWwyLjczMiAzLjQxYzEuNDkyIDEuODggMy4wMDQgMy43MiAzLjMzMyA0LjEyN3MuNi43MzYuNTguNzU2Yy0uMDc3LjA1OC0zLjk1Mi0uNjk4LTYuMDA1LTEuMTYyYy0yLjExMi0uNDg1LTIuOTg0LS43MTgtNC4yODItMS4xMjVsLTEuMDY2LS4zNDl2LS4yN2MuMDItMS4zIDEuNjY3LTMuMjM3IDQuNDU2LTUuMjEyem0yMy4yMTIgNC42NWMuMDc3IDAgLjE3NC4xNzQuNDA2LjY5N2MuNjYgMS40NTMgMi43MTMgNS4zNjcgMy4yMTcgNi4xMjNjLjE1NS4yNTIuNDI2LjI3Mi0yLjMwNi0uMTc0Yy02LjU2OC0xLjA2Ni04LjY4LTEuNDE1LTguNjgtMS40NTNjMC0uMDIuMTk0LS4xNTUuNDQ2LS4yOTFjMi4wMzUtMS4xMjQgNC4wODgtMi41NTcgNS45MS00LjA4OGMuNDQ1LS4zNjguODUyLS43MTcuOTMtLjc3NWMuMDE5LS4wMzkuMDU3LS4wNTguMDc3LS4wMzkiLz48cGF0aCBmaWxsPSJ1cmwoI1NWRzAxd3Z0UWpSKSIgZD0iTTI1LjIwOSAxMy4zNXMtLjQyNi42NzktLjAyIDEuNjg3Yy4yNTIuNjIuOTg4IDEuMzc1IDEuODIyIDIuMTVjMCAwIDguNjIxIDguNDA5IDkuNjY4IDkuNjFjNC43NjYgNS41MDMgNi44NCAxMC45MjggNy4wMzMgMTguNDA3Yy4xMTcgNC44MDUtLjc5NCA5LjAyOS0zLjA2MSAxMy45MzFjLTQuMDMgOC43OTYtMTIuNTM2IDE4LjUwNC0yNS42NTMgMjkuMjc2bDEuOTE4LS42NGMxLjI0LS45MyAyLjkyNi0xLjkxNyA2Ljg3OS00LjA4N2M5LjEyNS01IDE5LjM5NC05LjU5MSAzMS45ODgtMTQuMzJjMTguMTM1LTYuODIgNDcuOTU0LTE0LjgwMiA2NC45MjYtMTcuMzk4bDEuNzY0LS4yNzFsLS4yNzItLjQyN2MtMS41NS0yLjQwMy0yLjYxNi0zLjg5NC0zLjg5NS01LjQ4M2MtMy43Mi00LjYxMS04LjIzMy04LjM1LTEzLjc1Ni0xMS40NWMtNy41OTUtNC4yNDQtMTcuNDE4LTcuNTU3LTI5Ljg1Ny0xMC4wMTdjLTIuMzQ1LS40NjYtNy40OTktMS4zNTctMTEuNjg0LTEuOTk2YTExOTQgMTE5NCAwIDAgMS0yMC45MjUtMy40MWMtMi4yNjctLjM4OC01LjY1OC0uOTY5LTcuOTA1LTEuNDU0Yy0xLjE2My0uMjUyLTMuMzktLjc3NS01LjEzNC0xLjM3NWMtMS4zOTUtLjU0My0zLjQxLTEuMDg1LTMuODM3LTIuNzMyWm00Ljk5OSA0Ljg0NGMuMDE5LS4wMTguMzI5LjA5OC43MzYuMjMzYTUwIDUwIDAgMCAwIDIuODEuODUzYTE0MyAxNDMgMCAwIDAgMi41NTcuNjc4YzEuMTYyLjI5IDIuMTMxLjU2MSAyLjE1LjU2MWMuMTM2LjEzNiAyLjA5MyA2LjM5NCAyLjc1MiA4Ljc5N2MuMjUyLjkxLjQ0NiAxLjY4NS40MjcgMS42ODVjLS4wMi4wMi0uMjMzLS4zMS0uNDg1LS43NTVjLTIuMjY3LTMuOTkxLTUuODUxLTguMDQtOS45OTgtMTEuMjk2Yy0uNTQyLS4zODctLjk1LS43MzYtLjk1LS43NTZabTkuNTMyIDIuNjM2Yy4wOTggMCAuNTI0LjA1OCAxLjA0Ny4xNzRjMy4yOTMuNzM2IDkuMjAzIDEuODYgMTIuOTggMi41Yy42NC4wOTcgMS4xNDQuMjEzIDEuMTQ0LjI1MWMwIC4wNC0uMjMyLjE3NS0uNTIzLjMzYy0uNjQuMzI5LTMuMjE2IDEuODYtNC4wNjkgMi40NGMtMi4xNSAxLjQzNS00LjA4OCAyLjk4NS01LjQ4MyA0LjM4Yy0uNTYyLjU2Mi0xLjA0NiAxLjAyNy0xLjA0NiAxLjAyN3MtLjExNi0uMzMtLjIxNC0uNzM2Yy0uNjk3LTIuNjk0LTIuMTUtNi42ODUtMy40NjgtOS40OTVjLS4yMTMtLjQ0NS0uMzg3LS44NTItLjM4Ny0uODljMCAuMDM4IDAgLjAxOS4wMi4wMTl6bTE2Ljc4IDMuMTk2Yy4xMTYuMDQuMzEuNjk4LjY5NyAyLjE1MWEzMS43IDMxLjcgMCAwIDEgLjkzIDguODc0Yy0uMDM5LjgxNC0uMDc4IDEuNTctLjExNyAxLjY2N2wtLjA1OC4xOTNsLTEuMDA3LS4zM2MtMi4wNzMtLjY1OC01LjQ0NC0xLjY0Ni04LjMzMS0yLjQ2Yy0xLjY0Ny0uNDQ2LTIuOTg0LS44NTItMi45ODQtLjg5YzAtLjExNyAyLjQwMy0yLjUyIDMuNDMtMy40M2MxLjk1Ni0xLjcyNSA3LjI2NS01LjgzMiA3LjQ0LTUuNzc1bTEuMzM2LjE5NGMuMDU4LS4wNTggOC4wMjIgMS4zMTcgMTEuNjQ1IDIuMDE1YzIuNjk0LjUyMyA2LjYwNyAxLjMzNyA2Ljg0IDEuNDM0Yy4xMTUuMDM5LS4yOTEuMjctMS41OS44NTNjLTUuMTE1IDIuMzA1LTguOTEyIDQuMzc4LTEyLjY5IDYuODk3Yy0uOTg4LjY1OS0xLjgyMiAxLjIwMi0xLjg0IDEuMjAyYy0uMDIgMC0uMDQtLjU2Mi0uMDQtMS4yNGMwLTMuNjgxLS43MzUtNy40MDItMi4wOTItMTAuNTRjLS4xMzYtLjMxLS4yNTItLjYwMS0uMjMzLS42MnptMjAuNTk2IDQuMDdjLjA1OC4wNTctLjE5MyAxLjYyNy0uNDI2IDIuNTU3Yy0uNjk4IDIuODg3LTIuNTc3IDcuMTY5LTQuODgyIDExLjE5OWMtLjQwOC43MTctLjc3NiAxLjI5OC0uODE1IDEuMzE3Yy0uMDM4LjAyLS41Ni0uMjcxLTEuMTYyLS42MmMtMi4yNDctMS4zMTgtNC44MDUtMi41NTctNy41OTUtMy43MmMtLjc3NS0uMzMtMS40NTMtLjYtMS40NzItLjY0Yy0uMTM2LS4xMTUgNi4xMDMtNC4yNDIgOS4zOTYtNi4yMTljMi42MTctMS41ODkgNi44OC0zLjk1MiA2Ljk1Ni0zLjg3NXptMS40NzMuMjMyYy4xNzQgMCAzLjcuOTY4IDUuNTQxIDEuNTExYzQuNTUzIDEuMzU2IDkuNzg1IDMuMjc0IDEzLjE5NSA0LjgyNGwxLjQxNC42NGwtLjk4OC4yMzJjLTguMzMgMS45MTgtMTUuNDYxIDQuMTI4LTIyLjM0IDYuOTE3Yy0uNTYyLjIzMy0xLjA2Ni40MjctMS4xMDQuNDI3cy4xNTUtLjQ0Ni40MDctLjk4OGMyLjA3My00LjM5OSAzLjQxLTguOTkgMy43NC0xMi45MDVjLjAxOS0uMzY4LjA3Ny0uNjU4LjEzNS0uNjU4bS0zNS4xMDggOC4wNmMuMDU4LS4wNTggMi43NS41ODEgNC4yMDQuOTg4YzIuMjEuNjIgNi44OTggMi4xOSA2Ljg5OCAyLjMwNWMwIC4wMi0uNTIzLjQ2Ni0xLjE0MyAxLjAwOGMtMi41MzggMi4xMTItNC45OCA0LjM0LTcuOTA2IDcuMTY5Yy0uODcxLjgzMy0xLjYwNyAxLjUxMS0xLjY0NiAxLjUxMWMtLjA0IDAtLjA1OC0uMTE2LS4wNC0uMjcxYy40NDYtMy4yNTUuMzUtNy40NC0uMjctMTEuNjgzYy0uMDU5LS41NDMtLjExNy0xLjAwOC0uMDk4LTEuMDI3em01Ni41OTUuMDU4Yy4wMzguMDM5LTEuMjQgMi4wNTMtMi4wNTQgMy4xOTZjLTEuMTYyIDEuNjY3LTIuODY4IDMuODc2LTYuNzIzIDguNzJhMTI5MCAxMjkwIDAgMCAwLTUuMDc2IDYuNDEzYy0uNzc1Ljk2OS0xLjQxNCAxLjc4Mi0xLjQzNSAxLjc4MmMtLjAxOCAwLS4yNy0uMzQ4LS41NDItLjc3NGMtMi4xNy0zLjI1Ni00Ljc2Ni02LjEwNC03Ljg0Ny04LjY2MWE0NSA0NSAwIDAgMC0xLjQzMy0xLjE2M2MtLjIxNC0uMTU1LS4zODgtLjMxLS4zODgtLjMzYzAtLjA1NyAzLjI5My0xLjQ3MiA1Ljc5My0yLjQ3OWM0LjM4LTEuNzgzIDEwLjM0Ni0zLjkxNCAxNC44MjMtNS4yOWMyLjM0NC0uNzM2IDQuODQzLTEuNDUzIDQuODgyLTEuNDE0bTEuNDkyLjM4N2MuMDc3LS4wMTkuNTQzLjIxNCAxLjEwNC41NDNjNC43MDkgMi42OTMgOS4zMiA2LjE2MiAxMi45NjIgOS43MjZjMS4wMjcgMS4wMDggMy41NjYgMy42NDMgMy41MjcgMy42NjJjMCAwLS44OTIuMDc4LTEuOTM4LjE1NWMtOC4xNTcuNjItMTguNiAyLjM0NC0yOC42MzYgNC43NjZjLS42NzkuMTU1LTEuMjguMjktMS4zMTguMjlzLjcxNy0uNzU1IDEuNjY3LTEuNjY1YzUuODktNS42NzcgOC41ODMtOS4yNjEgMTEuNzYtMTUuNjU2Yy40NDYtLjk0OC44MzMtMS43NjIuODcyLTEuODJxLS4wMyAwIDAgMHptLTQzLjE0OSA0LjQxOGMuMjcxLjA1OCAyLjc5IDEuMjQgNC42ODkgMi4xOWMxLjc0NC44NzEgNC4zNiAyLjI2NiA0LjQ5NSAyLjM4M2MuMDIuMDE5LS45MS41MDMtMi4wNTQgMS4wNjZhMTM1IDEzNSAwIDAgMC0xMC4wMTcgNS41MjFjLS45My41NjItMS43MDUgMS4wMjctMS43MjQgMS4wMjdjLS4wNzggMC0uMDU4LS4wNzguNDY1LTEuMDI3YzEuNzQ0LTMuMTc3IDMuMTM5LTYuOTc1IDMuOTMzLTEwLjY3NmMuMDc3LS4yOS4xNTUtLjQ4NC4yMTMtLjQ4NG0tMi41MTkuNDY1Yy4wNTguMDU4LS42IDIuNDQxLTEuMDA3IDMuNzRjLS43OTUgMi40Ni0yLjEzMiA1LjU0LTMuNDMgNy44NjZjLS4zMS41NDItLjc3NSAxLjMzNy0xLjAyNyAxLjc4MmwtLjQ4NC43NzVsLTEuMDg1LTEuMDQ2Yy0xLjI2LTEuMjItMi4yODYtMS45NzYtMy42MDMtMi42NTVjLS41MjQtLjI3LS45MzEtLjUwMy0uOTMxLS41NDJjMC0uMTU1IDMuMzE0LTMuMTU4IDUuODUyLTUuMzI4YzEuODItMS41NyA1LjY1Ny00LjY1IDUuNzE1LTQuNTkybTE1LjQwNCA2LjMzNmwuOTUuNjJjMi4xNyAxLjQxNSA0LjcyNyAzLjI5NCA2LjY4NCA0Ljk0YzEuMTA0LjkxIDMuMjM1IDIuODMgMy42NjIgMy4yOTRsLjIzMi4yNTJsLTEuNTcuNDQ2Yy04Ljg3MyAyLjQ2LTE1LjczMiA0LjY1LTIzLjczNCA3LjU5NWMtLjg5Mi4zMy0xLjY0Ny42LTEuNzA1LjZjLS4xMTYgMC0uMjEzLjA5NyAxLjc4My0xLjc0NGM1LjExNS00LjcwNyA5LjY0OC05LjkgMTMuMDItMTQuOTU3em0tNC4wNSAxLjAwN2MuMDQuMDM5LTIuNjE1IDMuNzc4LTQuMjA0IDUuODljLTEuODk5IDIuNTE5LTUuMjcgNi43NDMtNy41OTYgOS40OTRjLS45NjggMS4xNDQtMS44IDIuMDkzLTEuODQgMi4xMTJjLS4wNTguMDItLjA3OC0uMjctLjA3OC0uNzE3YzAtMi4zNDQtLjYtNC44NDQtMS42NDYtNi45NzVjLS40NDYtLjg5MS0uNTI0LTEuMTA0LS40MjYtMS4yMDFjLjM2OC0uMzMgNi4wMDYtMy41NDYgOS41Ny01LjQ2NGMyLjQwNC0xLjI3OSA2LjE2Mi0zLjE3NyA2LjIyLTMuMTM5TTQ0LjEgNTUuMjZjLjA1OCAwIC41MDMuMjMyIDEuMDA4LjUwM2EyMS4zIDIxLjMgMCAwIDEgMy4zMzIgMi4yNDhjLjAzOS4wMzgtLjQ2NS40NDYtMS4xMjQuOTNjLTEuODQgMS4zMTctNC42MyAzLjQzLTYuMjU4IDQuNzI4Yy0xLjcwNSAxLjM1Ni0xLjc2MyAxLjM5NC0xLjU3IDEuMTA0YzEuMjgtMS45NTcgMS45MTktMy4wNjEgMi41OTctNC40NzZhMzYgMzYgMCAwIDAgMS42MjctNC4wNWMuMTU1LS41Ni4zNDktLjk4Ny4zODgtLjk4N202LjUzIDUuMTE0Yy4wOTYtLjAxOC4yMTMuMTU2LjczNS45MzFjMS4xMDQgMS42NDcgMS45NTcgMy44NTYgMi4xNyA1LjYzOGwuMDQuMzg3bC0yLjY1NSAxLjAyOGMtNC43NDcgMS44NC05LjEyNiAzLjY2MS0xMi4wOSA1LjAxOGEyMTcgMjE3IDAgMCAwLTMuMjM2IDEuNTVjLS45NS40ODQtMS43MjQuODUyLTEuNzI0LjgzM3MuNi0uNDY1IDEuMzM2LTEuMDA4QzQxIDcwLjU0NyA0Ni4wMTggNjUuOTM1IDQ5Ljc3NyA2MS4zMjRjLjQwNy0uNDg0Ljc3NS0uOTMuODEzLS45NDl6bS0zLjAwNC43MzdjLjA3OC4wNzctMi4xMzEgMi41NzctMy42NDIgNC4xMDhjLTMuNzQgMy44MTYtNy40NCA2LjgtMTIuMDMyIDkuNzA2Yy0uNTgyLjM2OC0xLjEwNS42OTgtMS4xNjMuNzM2Yy0uMTM1LjA3OC4wMzgtLjExNiAyLjA1NC0yLjMwNWE1MyA1MyAwIDAgMCAzLjM1Mi0zLjk3MmMuNzM2LS45NS44NzEtMS4wODUgMS45MzctMS44NGMyLjg0OS0yLjA1NSA5LjQxNy02LjUxMSA5LjQ5NC02LjQzNHoiLz48L3N2Zz4=",
      alt: "SQL Server",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzg0Ij48cGF0aCBmaWxsPSIjMGFjZjgzIiBkPSJNNjQgMzg0YzM1LjMyOCAwIDY0LTI4LjY3MiA2NC02NHYtNjRINjRjLTM1LjMyOCAwLTY0IDI4LjY3Mi02NCA2NHMyOC42NzIgNjQgNjQgNjQiLz48cGF0aCBmaWxsPSIjYTI1OWZmIiBkPSJNMCAxOTJjMC0zNS4zMjggMjguNjcyLTY0IDY0LTY0aDY0djEyOEg2NGMtMzUuMzI4IDAtNjQtMjguNjcyLTY0LTY0Ii8+PHBhdGggZmlsbD0iI2YyNGUxZSIgZD0iTTAgNjRDMCAyOC42NzIgMjguNjcyIDAgNjQgMGg2NHYxMjhINjRDMjguNjcyIDEyOCAwIDk5LjMyOCAwIDY0Ii8+PHBhdGggZmlsbD0iI2ZmNzI2MiIgZD0iTTEyOCAwaDY0YzM1LjMyOCAwIDY0IDI4LjY3MiA2NCA2NHMtMjguNjcyIDY0LTY0IDY0aC02NHoiLz48cGF0aCBmaWxsPSIjMWFiY2ZlIiBkPSJNMjU2IDE5MmMwIDM1LjMyOC0yOC42NzIgNjQtNjQgNjRzLTY0LTI4LjY3Mi02NC02NHMyOC42NzItNjQgNjQtNjRzNjQgMjguNjcyIDY0IDY0Ii8+PC9zdmc+",
      alt: "Figma",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBmaWxsPSIjZjdkZjFlIiBkPSJNMCAwaDI1NnYyNTZIMHoiLz48cGF0aCBkPSJtNjcuMzEyIDIxMy45MzJsMTkuNTktMTEuODU2YzMuNzggNi43MDEgNy4yMTggMTIuMzcxIDE1LjQ2NSAxMi4zNzFjNy45MDUgMCAxMi44OS0zLjA5MiAxMi44OS0xNS4xMnYtODEuNzk4aDI0LjA1N3Y4Mi4xMzhjMCAyNC45MTctMTQuNjA2IDM2LjI1OS0zNS45MTYgMzYuMjU5Yy0xOS4yNDUgMC0zMC40MTYtOS45NjctMzYuMDg3LTIxLjk5Nm04NS4wNy0yLjU3NmwxOS41ODgtMTEuMzQxYzUuMTU3IDguNDIxIDExLjg1OSAxNC42MDcgMjMuNzE1IDE0LjYwN2M5Ljk2OSAwIDE2LjMyNS00Ljk4NCAxNi4zMjUtMTEuODU4YzAtOC4yNDgtNi41My0xMS4xNy0xNy41MjgtMTUuOThsLTYuMDEzLTIuNThjLTE3LjM1Ny03LjM4Ny0yOC44Ny0xNi42NjctMjguODctMzYuMjU3YzAtMTguMDQ0IDEzLjc0Ny0zMS43OTIgMzUuMjI4LTMxLjc5MmMxNS4yOTQgMCAyNi4yOTIgNS4zMjggMzQuMTk2IDE5LjI0N2wtMTguNzMyIDEyLjAzYy00LjEyNS03LjM4OS04LjU5MS0xMC4zMS0xNS40NjUtMTAuMzFjLTcuMDQ2IDAtMTEuNTE0IDQuNDY4LTExLjUxNCAxMC4zMWMwIDcuMjE3IDQuNDY4IDEwLjE0IDE0Ljc3OCAxNC42MDhsNi4wMTQgMi41NzdjMjAuNDUgOC43NjUgMzEuOTYzIDE3LjcgMzEuOTYzIDM3LjgwNGMwIDIxLjY1NC0xNy4wMTIgMzMuNTEtMzkuODY3IDMzLjUxYy0yMi4zMzkgMC0zNi43NzQtMTAuNjU0LTQzLjgxOS0yNC41NzQiLz48L3N2Zz4=",
      alt: "JavaScript",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzQyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9IlNWR0NkZ2huYmxGIiB4MT0iNDIuNTkzJSIgeDI9IjU3LjI0NSUiIHkxPSIwJSIgeTI9IjkzLjE3NCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNlNmFkMTAiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNjODdlMGUiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iU1ZHNXRhcEtkb2YiIHgxPSI0MC4xMjIlIiB4Mj0iNjIuMDI4JSIgeTE9IjAlIiB5Mj0iOTUuNTkyJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2Y2ZDc1MSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2U2YWQxMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJTVkdSdmp3c2NWcCIgeDE9IjI3Ljc3NCUiIHgyPSI1NS4wMTIlIiB5MT0iMCUiIHkyPSI5Ni44MjglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZjllNTg5Ii8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZjZkNzUxIi8+PC9saW5lYXJHcmFkaWVudD48cGF0aCBpZD0iU1ZHdkF2Z05jNFQiIGQ9Ik0xNDIuMjIyIDE0LjIyMkMxNDIuMjIyIDYuMzY4IDE0OC41OSAwIDE1Ni40NDQgMGg4NS4zMzRDMjQ5LjYzMiAwIDI1NiA2LjM2OCAyNTYgMTQuMjIydjMxMi44OWMwIDcuODU0LTYuMzY4IDE0LjIyMS0xNC4yMjIgMTQuMjIxSDE0LjIyMkM2LjM2OCAzNDEuMzMzIDAgMzM0Ljk2NiAwIDMyNy4xMTFWMTg0Ljg5YzAtNy44NTUgNi4zNjgtMTQuMjIyIDE0LjIyMi0xNC4yMjJoNTYuODlWOTkuNTU2YzAtNy44NTUgNi4zNjctMTQuMjIzIDE0LjIyMi0xNC4yMjNoNTYuODg4eiIvPjwvZGVmcz48bWFzayBpZD0iU1ZHdkNWNXdjbEwiIGZpbGw9IiNmZmYiPjx1c2UgaHJlZj0iI1NWR3ZBdmdOYzRUIi8+PC9tYXNrPjxwYXRoIGZpbGw9InVybCgjU1ZHQ2RnaG5ibEYpIiBkPSJNMjU2IDB2MzQxLjMzM0gxNDIuMjIyVjB6IiBtYXNrPSJ1cmwoI1NWR3ZDVjV3Y2xMKSIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjIiIGQ9Ik0xODQuODg5IDEwMC45Nzh2MjQxLjc3OEg3MS4xMXYtMjU2aDk5LjU1NmM3Ljg1NCAwIDE0LjIyMiA2LjM2NyAxNC4yMjIgMTQuMjIyIiBtYXNrPSJ1cmwoI1NWR3ZDVjV3Y2xMKSIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjE4IiBkPSJNMTg0Ljg4OSAxMDYuNjY3djI0MS43NzdINzEuMTF2LTI1Nmg5OS41NTZjNy44NTQgMCAxNC4yMjIgNi4zNjggMTQuMjIyIDE0LjIyMyIgbWFzaz0idXJsKCNTVkd2Q1Y1d2NsTCkiLz48cGF0aCBmaWxsPSJ1cmwoI1NWRzV0YXBLZG9mKSIgZD0iTTE4NC44ODkgOTkuNTU2djI0MS43NzdINzEuMTF2LTI1Nmg5OS41NTZjNy44NTQgMCAxNC4yMjIgNi4zNjggMTQuMjIyIDE0LjIyMyIgbWFzaz0idXJsKCNTVkd2Q1Y1d2NsTCkiLz48cGF0aCBmaWxsPSJ1cmwoI1NWR1J2andzY1ZwKSIgZD0iTTAgMTcwLjY2N3YxNzAuNjY2aDExMy43NzhWMTg0Ljg5YzAtNy44NTUtNi4zNjgtMTQuMjIyLTE0LjIyMi0xNC4yMjJ6IiBtYXNrPSJ1cmwoI1NWR3ZDVjV3Y2xMKSIvPjwvc3ZnPg==",
      alt: "Power BI",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUwIj48cGF0aCBmaWxsPSIjMTYxNjE0IiBkPSJNMTI4LjAwMSAwQzU3LjMxNyAwIDAgNTcuMzA3IDAgMTI4LjAwMWMwIDU2LjU1NCAzNi42NzYgMTA0LjUzNSA4Ny41MzUgMTIxLjQ2YzYuMzk3IDEuMTg1IDguNzQ2LTIuNzc3IDguNzQ2LTYuMTU4YzAtMy4wNTItLjEyLTEzLjEzNS0uMTc0LTIzLjgzYy0zNS42MSA3Ljc0Mi00My4xMjQtMTUuMTAzLTQzLjEyNC0xNS4xMDNjLTUuODIzLTE0Ljc5NS0xNC4yMTMtMTguNzMtMTQuMjEzLTE4LjczYy0xMS42MTMtNy45NDQuODc2LTcuNzguODc2LTcuNzhjMTIuODUzLjkwMiAxOS42MjEgMTMuMTkgMTkuNjIxIDEzLjE5YzExLjQxNyAxOS41NjggMjkuOTQ1IDEzLjkxMSAzNy4yNDkgMTAuNjRjMS4xNDktOC4yNzIgNC40NjYtMTMuOTIgOC4xMjctMTcuMTE2Yy0yOC40MzEtMy4yMzYtNTguMzE4LTE0LjIxMi01OC4zMTgtNjMuMjU4YzAtMTMuOTc1IDUtMjUuMzk0IDEzLjE4OC0zNC4zNThjLTEuMzI5LTMuMjI0LTUuNzEtMTYuMjQyIDEuMjQtMzMuODc0YzAgMCAxMC43NDktMy40NCAzNS4yMSAxMy4xMjFjMTAuMjEtMi44MzYgMjEuMTYtNC4yNTggMzIuMDM4LTQuMzA3YzEwLjg3OC4wNDkgMjEuODM3IDEuNDcgMzIuMDY2IDQuMzA3YzI0LjQzMS0xNi41NiAzNS4xNjUtMTMuMTIgMzUuMTY1LTEzLjEyYzYuOTY3IDE3LjYzIDIuNTg0IDMwLjY1IDEuMjU1IDMzLjg3M2M4LjIwNyA4Ljk2NCAxMy4xNzMgMjAuMzgzIDEzLjE3MyAzNC4zNThjMCA0OS4xNjMtMjkuOTQ0IDU5Ljk4OC01OC40NDcgNjMuMTU3YzQuNTkxIDMuOTcyIDguNjgyIDExLjc2MiA4LjY4MiAyMy43MDRjMCAxNy4xMjYtLjE0OCAzMC45MS0uMTQ4IDM1LjEyNmMwIDMuNDA3IDIuMzA0IDcuMzk4IDguNzkyIDYuMTRDMjE5LjM3IDIzMi41IDI1NiAxODQuNTM3IDI1NiAxMjguMDAyQzI1NiA1Ny4zMDcgMTk4LjY5MSAwIDEyOC4wMDEgMG0tODAuMDYgMTgyLjM0Yy0uMjgyLjYzNi0xLjI4My44MjctMi4xOTQuMzljLS45MjktLjQxNy0xLjQ1LTEuMjg0LTEuMTUtMS45MjJjLjI3Ni0uNjU1IDEuMjc5LS44MzggMi4yMDUtLjM5OWMuOTMuNDE4IDEuNDYgMS4yOTMgMS4xMzkgMS45MzFtNi4yOTYgNS42MThjLS42MS41NjYtMS44MDQuMzAzLTIuNjE0LS41OTFjLS44MzctLjg5Mi0uOTk0LTIuMDg2LS4zNzUtMi42NmMuNjMtLjU2NiAxLjc4Ny0uMzAxIDIuNjI2LjU5MWMuODM4LjkwMyAxIDIuMDg4LjM2MyAyLjY2bTQuMzIgNy4xODhjLS43ODUuNTQ1LTIuMDY3LjAzNC0yLjg2LTEuMTA0Yy0uNzg0LTEuMTM4LS43ODQtMi41MDMuMDE3LTMuMDVjLjc5NS0uNTQ3IDIuMDU4LS4wNTUgMi44NjEgMS4wNzVjLjc4MiAxLjE1Ny43ODIgMi41MjItLjAxOSAzLjA4bTcuMzA0IDguMzI1Yy0uNzAxLjc3NC0yLjE5Ni41NjYtMy4yOS0uNDljLTEuMTE5LTEuMDMyLTEuNDMtMi40OTYtLjcyNi0zLjI3Yy43MS0uNzc2IDIuMjEzLS41NTggMy4zMTUuNDljMS4xMSAxLjAzIDEuNDUgMi41MDUuNzAxIDMuMjdtOS40NDIgMi44MWMtLjMxIDEuMDAzLTEuNzUgMS40NTktMy4xOTkgMS4wMzNjLTEuNDQ4LS40MzktMi4zOTUtMS42MTMtMi4xMDMtMi42MjZjLjMwMS0xLjAxIDEuNzQ3LTEuNDg0IDMuMjA3LTEuMDI4YzEuNDQ2LjQzNiAyLjM5NiAxLjYwMiAyLjA5NSAyLjYyMm0xMC43NDQgMS4xOTNjLjAzNiAxLjA1NS0xLjE5MyAxLjkzLTIuNzE1IDEuOTVjLTEuNTMuMDM0LTIuNzY5LS44Mi0yLjc4Ni0xLjg2YzAtMS4wNjUgMS4yMDItMS45MzIgMi43MzMtMS45NThjMS41MjItLjAzIDIuNzY4LjgxOCAyLjc2OCAxLjg2OG0xMC41NTUtLjQwNWMuMTgyIDEuMDMtLjg3NSAyLjA4OC0yLjM4NyAyLjM3Yy0xLjQ4NS4yNzEtMi44NjEtLjM2NS0zLjA1LTEuMzg2Yy0uMTg0LTEuMDU2Ljg5My0yLjExNCAyLjM3Ni0yLjM4N2MxLjUxNC0uMjYzIDIuODY4LjM1NiAzLjA2MSAxLjQwMyIvPjwvc3ZnPg==",
      alt: "GitHub",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCI+PGcgZmlsbD0iIzAwYzRjYyI+PHBhdGggZD0iTTU5LjM5LjE1MmMtLjQ4NC4wNTEtMS45OTUuMjMtMy4zMjguMzg3Yy01LjM3NC42MTMtMTEuNDY4IDIuMjI3LTE2LjgxNiA0LjQ4QzE5Ljg5MSAxMy4xMDYgNS4zMjQgMzAuODQ5IDEuMzA1IDUxLjJDLjM1OSA1Ni4wNC4xMjkgNTguNDE4LjEyOSA2NGMwIDcuMTk1LjcxNSAxMi4xNiAyLjYxIDE4LjQzNGM2LjE5NSAyMC41MyAyMi4zMjMgMzYuNjMyIDQyLjkwNiA0Mi44NTFjNi4xOTUgMS44NzEgMTEuMTg3IDIuNTg2IDE4LjM1NSAyLjU4NmM3LjE5NSAwIDEyLjE2LS43MTUgMTguNDM0LTIuNjFjMjAuNTMtNi4xOTUgMzYuNjMyLTIyLjMyMyA0Mi44NTEtNDIuOTA2YzEuODcxLTYuMTk1IDIuNTg2LTExLjE4NyAyLjU4Ni0xOC4zNTVjMC0zLjA0Ny0uMTUyLTYuNTI3LS4zMzItNy44MDljLTIuMDc0LTE0Ljc5Ni04LjE2OC0yNy4yMzgtMTguMzI4LTM3LjQwMkM5OS4wNyA4LjcwMyA4Ni42OCAyLjU4NiA3Mi4xOS41MTJjLTEuOTk2LS4yODItMTEuMjM4LS41NC0xMi44LS4zNm0tMjAuODYzIDQwLjMyYzEuMzYuNDEgMS45OTYuNzk0IDIuOTE4IDEuNzE1YzEuNzkzIDEuODIgMi4yMDMgMi44MTcgMi4yMDMgNS41NTVjMCAyLjA1MS0uMDc4IDIuNDM0LS42OTEgMy41MDhjLTEuMTggMS45OTYtMy45MTggMy44NC01LjgxMiAzLjg5Yy0xLjMzMy4wMjgtMS4yNzgtLjU2Mi4xOC0yLjA5N2MxLjk0NS0yLjAyMyAyLjIyNi0yLjc5IDIuMjI2LTUuODEzYy0uMDI0LTIuOTE3LS4zODMtMy45MTQtMS43MzktNC43MzRjLTEuMTI4LS42OTEtMi4zNTUtLjY0LTQuMTQ4LjIwM2MtNC42NiAyLjIzLTkuNzAzIDkuNjUzLTExLjY3MiAxNy4yNThjLTIuNjEzIDEwLjEzNyAyLjAyIDE4LjI1IDkuNjQ5IDE2Ljg2N2MyLjIyNi0uNDEgNi40MjUtMi41NTggOC4yNDYtNC4yNWMxLjUwOC0xLjM3OSAxLjUwOC0xLjQwNiAxLjY2LTMuMTJjLjMzNi0zLjU4NyAyLjg2Ny03LjE2OSA2LjI1LTguODMzYzEuNTU4LS43NyAxLjk0NS0uODQ0IDQuMDQzLS44NDRjMS45OTYgMCAyLjQ1Ny4xMDIgMy40My42MzdjMy4wOTcgMS43NyAyLjQ1NyA1Ljg5LS44OTUgNS44OWMtMS45NDUgMC0yLjk0NS0xLTEuNTM1LTEuNTM0YzEuMzgzLS41MTIuODY3LTIuNDM0LS43NDItMi44NjhjLTEuODk1LS40ODgtNC4wNDcuNzkzLTUuNDAzIDMuMjVjLTEuNjQgMi45Ny0xLjcxNSA2LjUwNC0uMTU2IDguMTE0YzEuNTEyIDEuNjEzIDMuNDA2LjMzNiA0Ljg2Ny0zLjMyOWMuNzY2LTEuODY3IDEuODY3LTIuODY3IDMuMTQ5LTIuODY3YzEuMTI1IDAgMS4zMzIuNjkyLjg0MyAyLjc5M2MtLjcxOCAzLjI1LS4yMyA0LjA5NCAxLjc5MyAzLjA5OGMuNjY0LS4zMDkgMS43NjYtMS4wMjMgMi40My0xLjUzNWwxLjI1NC0xbC44NDgtNC40M2MuOTIyLTQuOTY1IDEuMjc3LTUuNjMzIDMuMTcyLTUuOTg4YzEuODItLjMzNiAyLjIzLjU2MiAxLjU2MiAzLjQwMmwtLjM2IDEuNTlsMS4zMzMtMS4zNmMzLjE0OC0zLjIyNiA3LjAxNS00LjgxMiA4LjM0Ny0zLjQ4Yy43MTUuNzE1LjYzNyAxLjYxMy0uMzg2IDQuNzg1Yy0uNDg1IDEuNTEyLTEuMTUzIDMuODk1LTEuNDU3IDUuMjVjLS40NjEgMi4wNDctLjQ4OSAyLjUzNS0uMjMgMi44NjhjLjgyLjk3MiAzLjMyNy0uMDI4IDUuNTU0LTIuMjA0bDEuMzA1LTEuMjc3bC4xNTYtMi44NDRjLjE1Mi0zLjI3Ny40NTctNC40NTMgMS4zMjgtNS41MDRjLjgyLS45NzIgMi4zMDUtMS42ODcgMy4wOTgtMS40ODRjLjc5My4yMDcuNzkzLjk3My4wNzggMy4yMjdjLTEgMy4wOTctLjg5NSAxMC4yMzguMTI5IDEwLjIzOGMuNDEgMCAyLjUwNy0yLjIgMy44NC00LjA0M2wuOTk2LTEuMzZsLS43OTMtLjgxNmMtMS4zODMtMS40Ni0xLjcxNS0yLjQwNi0xLjcxNS00Ljc4OWMwLTEuNzM4LjEyOS0yLjM3OS41NjItMy4yMjdjLjcxOS0xLjMyOCAxLjg0NC0yLjMgMy4xNzYtMi42ODdjMS40MDYtLjQzNCAzLjE0OC4yODEgMy44NjMgMS41NjJjLjcxOSAxLjMwNS41NCA0LjIyMy0uMzgzIDYuMjIzbC0uNjY0IDEuNDU3aC44OTVjMS4yMyAwIDEuNzE1LS4zMDUgMy45MTgtMi4zNzljMS4xNTItMS4xMDEgMi40ODQtMi4wNSAzLjQ4LTIuNTExYzMuOTE4LTEuODQgOC41MjgtLjg5NSA5LjI5MyAxLjkyMWMuNjQgMi4yNTQtLjc2NSAzLjg0LTMuMjI2IDMuNjZjLTEuNzY2LS4xMjgtMi4wOTgtLjU5LTEuMDc0LTEuNDU2YzEuODQzLTEuNTQgMC0zLjUwOC0yLjYzNy0yLjc5M2MtMS40MzQuMzg2LTMuMDQ3IDEuOTk2LTMuODkgMy44NjdjLTEuNjkyIDMuNzM4LS43OTQgOC4xNCAxLjYzNiA4LjE0Yy45NzMgMCAyLjY5MS0xLjkyMSAzLjM1NS0zLjc4OWMuNzkzLTIuMTUyIDIuNDU3LTMuNTA3IDMuNzExLTMuMDJjLjY5Mi4yNTUuNzQzLjk0Ni4zMDkgMy4xMjJjLS40ODggMi4zODMtLjU2MyA0LjYxLS4xOCA1LjYzM2MuMTUzLjM4Mi42MTQgMS4xMDEgMS4wNTEgMS41ODZjLjgxNi45MjEuODQ0IDEuMjU0LjE1MiAxLjY5MWMtLjMzMi4yMy0uNzcuMTI5LTEuODQzLS40NmMtMS40ODUtLjc3LTIuNzY2LTIuMTUzLTMuMjI3LTMuNDU4bC0uMjgxLS43NjZsLTEuMDI0Ljc2NmMtLjU5LjQxLTEuNTExLjg3MS0yLjA0NyAxLjAyM2MtMi4xMjUuNTYzLTQuNzM4LS44OTQtNS45NjQtMy4zNTFjLS40ODktLjk1LS42NDEtMy43MzgtLjI4Mi00LjgxM2MuMjA0LS41OS4yMDQtLjU5LS42MTctLjE4Yy0uNDMzLjIzMS0xLjM1NS40ODUtMi4wNy41NjNjLTEuMTguMTMtMS4zNi4yNTgtMi41MzUgMS43NDJjLTEuNjY0IDIuMDctNC42MSA0Ljg2NC01LjgxMyA1LjQ1NGMtMi41NTggMS4yNzctMy40MDIuOTE4LTQuMDctMS43MmwtLjQ2MS0xLjc2NWwtMS4xMDIuOTczYy0xLjQwNiAxLjIzLTQuMjIyIDIuNzE1LTUuODM2IDMuMDc0Yy0xLjUzNS4zMzItMy4xNzUtLjE1Ni0zLjg0LTEuMThjLS45OTUtMS41MzUtLjY2My00Ljc4NS45MjItOS4xNjRjMS4xNzYtMy4yNS4zMzMtMy4zLTIuNjM2LS4yMDNjLTIuMjAzIDIuMzI4LTMuMTQ5IDMuOTkyLTMuNzYyIDYuNTc4Yy0uNjQgMi42ODgtMS40MSAzLjY2LTMuMTQ4IDQuMDdjLTEuMDUxLjIzMS0xLjU0LS40MS0xLjMzMi0xLjgxNmwuMTUyLTEuMTI5bC0uOTczLjY2OGMtMS4zODMuOTQ2LTMuMTI1IDEuODE3LTQuMzI4IDIuMTQ5cy0yLjc4OS0uMDI0LTMuMTcyLS42OTJjLS42OTEtMS4xNzUtLjY5MS0xLjE3NS0xLjc2NS0uMzMyYy0yLjMzMiAxLjg5NS01LjY2IDEuMzU2LTcuMzQ4LTEuMTUybC0uNTQtLjc5M2wtMS42ODcgMS41NjJjLTQuODY3IDQuNDU0LTEwLjk1NyA2LjQ1LTE1LjQ2NCA1LjA2N2MtNS43MzUtMS43MzgtOC45MDctNi42NTYtOC44NTYtMTMuNzQ2Yy4wMjQtNy4xMTcgMy4xNzItMTQuNjE3IDguNDczLTIwLjE3MmMyLjk5Ni0zLjEyNSA1LjgxMi00Ljk2OSA4LjY4LTUuNjZjMi4wNy0uNTEyIDMuMzI4LS40ODUgNS4yOTYuMTI5em0wIDAiLz48cGF0aCBkPSJNOTAuNDE4IDU4LjY3NmMtLjU2My41NjItLjM1NiAyLjgxNi4zNiA0LjI1Yy4zNTkuNzQyLjc0MiAxLjMzMi44NyAxLjMzMmMuMTAyIDAgLjMzMi0uNTkuNTEyLTEuMzA5Yy42NC0yLjY2LS41MTItNS41MDQtMS43NDItNC4yNzNtMCAwIi8+PC9nPjwvc3ZnPg==",
      alt: "Canva",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMzIgMzIiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iU1ZHU3VVaWkwcHQiIHgxPSI0LjQ5NCIgeDI9IjEzLjgzMiIgeTE9Ii0yMDkyLjA4NiIgeTI9Ii0yMDc1LjkxNCIgZ3JhZGllbnRUcmFuc2Zvcm09InRyYW5zbGF0ZSgwIDIxMDApIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMTg4ODRmIi8+PHN0b3Agb2Zmc2V0PSIuNSIgc3RvcC1jb2xvcj0iIzExN2U0MyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzBiNjYzMSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMxODVjMzciIGQ9Ik0xOS41ODEgMTUuMzVMOC41MTIgMTMuNHYxNC40MDlBMS4xOSAxLjE5IDAgMCAwIDkuNzA1IDI5aDE5LjFBMS4xOSAxLjE5IDAgMCAwIDMwIDI3LjgwOVYyMi41WiIvPjxwYXRoIGZpbGw9IiMyMWEzNjYiIGQ9Ik0xOS41ODEgM0g5LjcwNWExLjE5IDEuMTkgMCAwIDAtMS4xOTMgMS4xOTFWOS41TDE5LjU4MSAxNmw1Ljg2MSAxLjk1TDMwIDE2VjkuNVoiLz48cGF0aCBmaWxsPSIjMTA3YzQxIiBkPSJNOC41MTIgOS41aDExLjA2OVYxNkg4LjUxMloiLz48cGF0aCBkPSJNMTYuNDM0IDguMkg4LjUxMnYxNi4yNWg3LjkyMmExLjIgMS4yIDAgMCAwIDEuMTk0LTEuMTkxVjkuMzkxQTEuMiAxLjIgMCAwIDAgMTYuNDM0IDguMiIgb3BhY2l0eT0iLjEiLz48cGF0aCBkPSJNMTUuNzgzIDguODVIOC41MTJWMjUuMWg3LjI3MWExLjIgMS4yIDAgMCAwIDEuMTk0LTEuMTkxVjEwLjA0MWExLjIgMS4yIDAgMCAwLTEuMTk0LTEuMTkxIiBvcGFjaXR5PSIuMiIvPjxwYXRoIGQ9Ik0xNS43ODMgOC44NUg4LjUxMlYyMy44aDcuMjcxYTEuMiAxLjIgMCAwIDAgMS4xOTQtMS4xOTFWMTAuMDQxYTEuMiAxLjIgMCAwIDAtMS4xOTQtMS4xOTEiIG9wYWNpdHk9Ii4yIi8+PHBhdGggZD0iTTE1LjEzMiA4Ljg1aC02LjYyVjIzLjhoNi42MmExLjIgMS4yIDAgMCAwIDEuMTk0LTEuMTkxVjEwLjA0MWExLjIgMS4yIDAgMCAwLTEuMTk0LTEuMTkxIiBvcGFjaXR5PSIuMiIvPjxwYXRoIGZpbGw9InVybCgjU1ZHU3VVaWkwcHQpIiBkPSJNMy4xOTQgOC44NWgxMS45MzhhMS4xOTMgMS4xOTMgMCAwIDEgMS4xOTQgMS4xOTF2MTEuOTE4YTEuMTkzIDEuMTkzIDAgMCAxLTEuMTk0IDEuMTkxSDMuMTk0QTEuMTkgMS4xOSAwIDAgMSAyIDIxLjk1OVYxMC4wNDFBMS4xOSAxLjE5IDAgMCAxIDMuMTk0IDguODUiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtNS43IDE5Ljg3M2wyLjUxMS0zLjg4NGwtMi4zLTMuODYyaDEuODQ3TDkuMDEzIDE0LjZjLjExNi4yMzQuMi40MDguMjM4LjUyNGguMDE3cS4xMjMtLjI4MS4yNi0uNTQ2bDEuMzQyLTIuNDQ3aDEuN2wtMi4zNTkgMy44NGwyLjQxOSAzLjkwNWgtMS44MDlsLTEuNDUtMi43MTFBMi40IDIuNCAwIDAgMSA5LjIgMTYuOGgtLjAyNGExLjcgMS43IDAgMCAxLS4xNjguMzUxbC0xLjQ5MyAyLjcyMloiLz48cGF0aCBmaWxsPSIjMzNjNDgxIiBkPSJNMjguODA2IDNoLTkuMjI1djYuNUgzMFY0LjE5MUExLjE5IDEuMTkgMCAwIDAgMjguODA2IDMiLz48cGF0aCBmaWxsPSIjMTA3YzQxIiBkPSJNMTkuNTgxIDE2SDMwdjYuNUgxOS41ODFaIi8+PC9zdmc+",
      alt: "Excel",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzYxIj48cGF0aCBmaWxsPSIjZTQ0ZDI2IiBkPSJtMjU1LjU1NSA3MC43NjZsLTIzLjI0MSAyNjAuMzZsLTEwNC40NyAyOC45NjJsLTEwNC4xODItMjguOTIyTC40NDUgNzAuNzY2eiIvPjxwYXRoIGZpbGw9IiNmMTY1MjkiIGQ9Im0xMjggMzM3Ljk1bDg0LjQxNy0yMy40MDNsMTkuODYtMjIyLjQ5SDEyOHoiLz48cGF0aCBmaWxsPSIjZWJlYmViIiBkPSJNODIuODIgMTU1LjkzMkgxMjh2LTMxLjkzN0g0Ny45MTdsLjc2NCA4LjU2OGw3Ljg1IDg4LjAxSDEyOHYtMzEuOTM3SDg1LjczOXptNy4xOTggODAuNjFoLTMyLjA2bDQuNDc0IDUwLjE0Nmw2NS40MjEgMTguMTZsLjE0Ny0uMDRWMjcxLjU4bC0uMTQuMDM3bC0zNS41NjgtOS42MDR6Ii8+PHBhdGggZD0iTTI0LjE4IDBoMTYuMjN2MTYuMDM1aDE0Ljg0N1YwaDE2LjIzMXY0OC41NThoLTE2LjIzdi0xNi4yNkg0MC40MTF2MTYuMjZoLTE2LjIzVjBNOTIuODMgMTYuMTAzSDc4LjU0NFYwaDQ0LjgxNHYxNi4xMDNoLTE0LjI5NXYzMi40NTVoLTE2LjIzVjE2LjEwM3pNMTMwLjQ3IDBoMTYuOTIzbDEwLjQxIDE3LjA2MkwxNjguMjAzIDBoMTYuOTN2NDguNTU4aC0xNi4xNjRWMjQuNDlsLTExLjE2NiAxNy4yNjVoLS4yOEwxNDYuMzUgMjQuNDl2MjQuMDY4aC0xNS44OHptNjIuNzQgMGgxNi4yMzV2MzIuNTA4aDIyLjgyNHYxNi4wNWgtMzkuMDZ6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTEyNy44OSAyMjAuNTczaDM5LjMyN2wtMy43MDggNDEuNDJsLTM1LjYyIDkuNjE0djMzLjIyNmw2NS40NzMtMTguMTQ1bC40OC01LjM5Nmw3LjUwNi04NC4wOGwuNzc5LTguNTc2SDEyNy44OXptMC02NC43MTl2LjA3OGg3Ny4xNDNsLjY0LTcuMTc4bDEuNDU2LTE2LjE5MWwuNzYzLTguNTY4SDEyNy44OXoiLz48L3N2Zz4=",
      alt: "HTML5",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48cGF0aCBmaWxsPSIjZGU0YzM2IiBkPSJNMjUxLjE3MiAxMTYuNTk0TDEzOS40IDQuODI4Yy02LjQzMy02LjQzNy0xNi44NzMtNi40MzctMjMuMzE0IDBsLTIzLjIxIDIzLjIxbDI5LjQ0MyAyOS40NDNjNi44NDItMi4zMTIgMTQuNjg4LS43NjEgMjAuMTQyIDQuNjkzYzUuNDggNS40ODkgNy4wMiAxMy40MDIgNC42NTIgMjAuMjY2bDI4LjM3NSAyOC4zNzZjNi44NjUtMi4zNjUgMTQuNzg2LS44MzUgMjAuMjY5IDQuNjU3YzcuNjYzIDcuNjYgNy42NjMgMjAuMDc1IDAgMjcuNzRjLTcuNjY1IDcuNjY2LTIwLjA4IDcuNjY2LTI3Ljc0OSAwYy01Ljc2NC01Ljc3LTcuMTg4LTE0LjIzNS00LjI3LTIxLjMzNmwtMjYuNDYyLTI2LjQ2MmwtLjAwMyA2OS42MzdhMTkuOCAxOS44IDAgMCAxIDUuMTg4IDMuNzFjNy42NjMgNy42NiA3LjY2MyAyMC4wNzYgMCAyNy43NDdjLTcuNjY1IDcuNjYyLTIwLjA4NiA3LjY2Mi0yNy43NCAwYy03LjY2My03LjY3MS03LjY2My0yMC4wODYgMC0yNy43NDZhMTkuNyAxOS43IDAgMCAxIDYuNDIxLTQuMjgxVjk0LjE5NmExOS40IDE5LjQgMCAwIDEtNi40MjEtNC4yODFjLTUuODA2LTUuNzk4LTcuMjAyLTE0LjMxNy00LjIyNy0yMS40NDZMODEuNDcgMzkuNDQyTDQuODMgMTE2LjA3N2MtNi40NCA2LjQ0My02LjQ0IDE2Ljg4NCAwIDIzLjMyMmwxMTEuNzc0IDExMS43NjhjNi40MzUgNi40MzggMTYuODczIDYuNDM4IDIzLjMxNiAwbDExMS4yNTEtMTExLjI0OWM2LjQzOC02LjQ0IDYuNDM4LTE2Ljg4NyAwLTIzLjMyNCIvPjwvc3ZnPg==",
      alt: "Git",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzYxIj48cGF0aCBmaWxsPSIjMjY0REU0IiBkPSJNMTI3Ljg0NCAzNjAuMDg4TDIzLjY2MiAzMzEuMTY2TC40NDUgNzAuNzY2aDI1NS4xMWwtMjMuMjQxIDI2MC4zNnoiLz48cGF0aCBmaWxsPSIjMjk2NUYxIiBkPSJtMjEyLjQxNyAzMTQuNTQ3bDE5Ljg2LTIyMi40OUgxMjhWMzM3Ljk1eiIvPjxwYXRoIGZpbGw9IiNFQkVCRUIiIGQ9Im01My42NjkgMTg4LjYzNmwyLjg2MiAzMS45MzdIMTI4di0zMS45Mzd6bS01Ljc1Mi02NC42NDFsMi45MDMgMzEuOTM3SDEyOHYtMzEuOTM3ek0xMjggMjcxLjU4bC0uMTQuMDM3bC0zNS41NjgtOS42MDRsLTIuMjc0LTI1LjQ3MWgtMzIuMDZsNC40NzQgNTAuMTQ2bDY1LjQyMSAxOC4xNmwuMTQ3LS4wNHoiLz48cGF0aCBkPSJNNjAuNDg0IDBoMzguNjh2MTYuMTc2SDc2LjY2djE2LjE3NmgyMi41MDZ2MTYuMTc1SDYwLjQ4NHptNDYuNDE3IDBoMzguNjgxdjE0LjA2NmgtMjIuNTA1djIuODEzaDIyLjUwNXYzMi4zNTJoLTM4LjY4VjM0LjQ2aDIyLjUwNXYtMi44MTNIMTA2Ljl6bTQ2LjQxOCAwSDE5MnYxNC4wNjZoLTIyLjUwNXYyLjgxM0gxOTJ2MzIuMzUyaC0zOC42ODFWMzQuNDZoMjIuNTA1di0yLjgxM0gxNTMuMzJ6Ii8+PHBhdGggZmlsbD0iI0ZGRiIgZD0ibTIwMi4xMjcgMTg4LjYzNmw1Ljc2NS02NC42NDFIMTI3Ljg5djMxLjkzN2g0NS4wMDJsLTIuOTA2IDMyLjcwNEgxMjcuODl2MzEuOTM3aDM5LjMyN2wtMy43MDggNDEuNDJsLTM1LjYyIDkuNjE0djMzLjIyNmw2NS40NzMtMTguMTQ1bC40OC01LjM5Nmw3LjUwNi04NC4wOHoiLz48L3N2Zz4=",
      alt: "CSS3",
    },
    {
      src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjIyIj48cGF0aCBkPSJtMTI4IDBsMTI4IDIyMS43MDVIMHoiLz48L3N2Zz4=",
      alt: "Vercel",
    },
  ];
  (0, hj.createRoot)(document.getElementById("stack")).render(
    Mj.default.createElement(pj, { logos: dj }),
  );
  var tp = [...document.querySelectorAll("nav.bar a")],
    F4 = tp.map((e) => document.querySelector(e.hash));
  function np() {
    let e = 0;
    (F4.forEach((t, n) => {
      t.getBoundingClientRect().top <= Math.max(115, innerHeight * 0.29) &&
        (e = n);
    }),
      scrollY + innerHeight >= document.documentElement.scrollHeight - 3 &&
        (e = tp.length - 1),
      tp.forEach((t, n) =>
        n === e
          ? t.setAttribute("aria-current", "location")
          : t.removeAttribute("aria-current"),
      ));
  }
  addEventListener("scroll", np, { passive: !0 });
  addEventListener("resize", np);
  np();
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
