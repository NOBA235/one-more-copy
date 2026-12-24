import { App as Ql } from "../js/town-page.js";
function iy(b) {
  return b && b.__esModule && Object.prototype.hasOwnProperty.call(b, "default") ? b.default : b;
}
var bs = { exports: {} }, un = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ih;
function cy() {
  if (Ih) return un;
  Ih = 1;
  var b = Symbol.for("react.transitional.element"), C = Symbol.for("react.fragment");
  function _(g, al, N) {
    var B = null;
    if (N !== void 0 && (B = "" + N), al.key !== void 0 && (B = "" + al.key), "key" in al) {
      N = {};
      for (var L in al)
        L !== "key" && (N[L] = al[L]);
    } else N = al;
    return al = N.ref, {
      $$typeof: b,
      type: g,
      key: B,
      ref: al !== void 0 ? al : null,
      props: N
    };
  }
  return un.Fragment = C, un.jsx = _, un.jsxs = _, un;
}
var Ph;
function fy() {
  return Ph || (Ph = 1, bs.exports = cy()), bs.exports;
}
var f = fy(), ps = { exports: {} }, K = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lm;
function sy() {
  if (lm) return K;
  lm = 1;
  var b = Symbol.for("react.transitional.element"), C = Symbol.for("react.portal"), _ = Symbol.for("react.fragment"), g = Symbol.for("react.strict_mode"), al = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), B = Symbol.for("react.context"), L = Symbol.for("react.forward_ref"), k = Symbol.for("react.suspense"), ul = Symbol.for("react.memo"), H = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), R = Symbol.for("react.view_transition"), j = Symbol.iterator;
  function D(d) {
    return d === null || typeof d != "object" ? null : (d = j && d[j] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var xl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, tl = Object.assign, Sl = {};
  function kl(d, x, Y) {
    this.props = d, this.context = x, this.refs = Sl, this.updater = Y || xl;
  }
  kl.prototype.isReactComponent = {}, kl.prototype.setState = function(d, x) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, x, "setState");
  }, kl.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function le() {
  }
  le.prototype = kl.prototype;
  function pt(d, x, Y) {
    this.props = d, this.context = x, this.refs = Sl, this.updater = Y || xl;
  }
  var Tt = pt.prototype = new le();
  Tt.constructor = pt, tl(Tt, kl.prototype), Tt.isPureReactComponent = !0;
  var el = Array.isArray;
  function $() {
  }
  var sl = { H: null, A: null, T: null, S: null }, Qt = Object.prototype.hasOwnProperty;
  function Et(d, x, Y) {
    var G = Y.ref;
    return {
      $$typeof: b,
      type: d,
      key: x,
      ref: G !== void 0 ? G : null,
      props: Y
    };
  }
  function Nt(d, x) {
    return Et(d.type, x, d.props);
  }
  function ft(d) {
    return typeof d == "object" && d !== null && d.$$typeof === b;
  }
  function Se(d) {
    var x = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(Y) {
      return x[Y];
    });
  }
  var $e = /\/+/g;
  function Hl(d, x) {
    return typeof d == "object" && d !== null && d.key != null ? Se("" + d.key) : x.toString(36);
  }
  function O(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then($, $) : (d.status = "pending", d.then(
          function(x) {
            d.status === "pending" && (d.status = "fulfilled", d.value = x);
          },
          function(x) {
            d.status === "pending" && (d.status = "rejected", d.reason = x);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function X(d, x, Y, G, il) {
    var cl = typeof d;
    (cl === "undefined" || cl === "boolean") && (d = null);
    var ol = !1;
    if (d === null) ol = !0;
    else
      switch (cl) {
        case "bigint":
        case "string":
        case "number":
          ol = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case b:
            case C:
              ol = !0;
              break;
            case H:
              return ol = d._init, X(
                ol(d._payload),
                x,
                Y,
                G,
                il
              );
          }
      }
    if (ol)
      return il = il(d), ol = G === "" ? "." + Hl(d, 0) : G, el(il) ? (Y = "", ol != null && (Y = ol.replace($e, "$&/") + "/"), X(il, x, Y, "", function(ee) {
        return ee;
      })) : il != null && (ft(il) && (il = Nt(
        il,
        Y + (il.key == null || d && d.key === il.key ? "" : ("" + il.key).replace(
          $e,
          "$&/"
        ) + "/") + ol
      )), x.push(il)), 1;
    ol = 0;
    var U = G === "" ? "." : G + ":";
    if (el(d))
      for (var Z = 0; Z < d.length; Z++)
        G = d[Z], cl = U + Hl(G, Z), ol += X(
          G,
          x,
          Y,
          cl,
          il
        );
    else if (Z = D(d), typeof Z == "function")
      for (d = Z.call(d), Z = 0; !(G = d.next()).done; )
        G = G.value, cl = U + Hl(G, Z++), ol += X(
          G,
          x,
          Y,
          cl,
          il
        );
    else if (cl === "object") {
      if (typeof d.then == "function")
        return X(
          O(d),
          x,
          Y,
          G,
          il
        );
      throw x = String(d), Error(
        "Objects are not valid as a React child (found: " + (x === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : x) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ol;
  }
  function V(d, x, Y) {
    if (d == null) return d;
    var G = [], il = 0;
    return X(d, G, "", "", function(cl) {
      return x.call(Y, cl, il++);
    }), G;
  }
  function bl(d) {
    if (d._status === -1) {
      var x = d._result, Y = x();
      Y.then(
        function(G) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = G, Y.status === void 0 && (Y.status = "fulfilled", Y.value = G));
        },
        function(G) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = G, Y.status === void 0 && (Y.status = "rejected", Y.reason = G));
        }
      ), d._status === -1 && (d._status = 0, d._result = Y);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var rl = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var x = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(x)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  };
  function Rt(d) {
    var x = sl.T, Y = {};
    Y.types = x !== null ? x.types : null, sl.T = Y;
    try {
      var G = d(), il = sl.S;
      il !== null && il(Y, G), typeof G == "object" && G !== null && typeof G.then == "function" && G.then($, rl);
    } catch (cl) {
      rl(cl);
    } finally {
      x !== null && Y.types !== null && (x.types = Y.types), sl.T = x;
    }
  }
  function te(d) {
    var x = sl.T;
    if (x !== null) {
      var Y = x.types;
      Y === null ? x.types = [d] : Y.indexOf(d) === -1 && Y.push(d);
    } else Rt(te.bind(null, d));
  }
  var Fe = {
    map: V,
    forEach: function(d, x, Y) {
      V(
        d,
        function() {
          x.apply(this, arguments);
        },
        Y
      );
    },
    count: function(d) {
      var x = 0;
      return V(d, function() {
        x++;
      }), x;
    },
    toArray: function(d) {
      return V(d, function(x) {
        return x;
      }) || [];
    },
    only: function(d) {
      if (!ft(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return K.Activity = p, K.Children = Fe, K.Component = kl, K.Fragment = _, K.Profiler = al, K.PureComponent = pt, K.StrictMode = g, K.Suspense = k, K.ViewTransition = R, K.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = sl, K.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return sl.H.useMemoCache(d);
    }
  }, K.addTransitionType = te, K.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, K.cacheSignal = function() {
    return null;
  }, K.cloneElement = function(d, x, Y) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var G = tl({}, d.props), il = d.key;
    if (x != null)
      for (cl in x.key !== void 0 && (il = "" + x.key), x)
        !Qt.call(x, cl) || cl === "key" || cl === "__self" || cl === "__source" || cl === "ref" && x.ref === void 0 || (G[cl] = x[cl]);
    var cl = arguments.length - 2;
    if (cl === 1) G.children = Y;
    else if (1 < cl) {
      for (var ol = Array(cl), U = 0; U < cl; U++)
        ol[U] = arguments[U + 2];
      G.children = ol;
    }
    return Et(d.type, il, G);
  }, K.createContext = function(d) {
    return d = {
      $$typeof: B,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: N,
      _context: d
    }, d;
  }, K.createElement = function(d, x, Y) {
    var G, il = {}, cl = null;
    if (x != null)
      for (G in x.key !== void 0 && (cl = "" + x.key), x)
        Qt.call(x, G) && G !== "key" && G !== "__self" && G !== "__source" && (il[G] = x[G]);
    var ol = arguments.length - 2;
    if (ol === 1) il.children = Y;
    else if (1 < ol) {
      for (var U = Array(ol), Z = 0; Z < ol; Z++)
        U[Z] = arguments[Z + 2];
      il.children = U;
    }
    if (d && d.defaultProps)
      for (G in ol = d.defaultProps, ol)
        il[G] === void 0 && (il[G] = ol[G]);
    return Et(d, cl, il);
  }, K.createRef = function() {
    return { current: null };
  }, K.forwardRef = function(d) {
    return { $$typeof: L, render: d };
  }, K.isValidElement = ft, K.lazy = function(d) {
    return {
      $$typeof: H,
      _payload: { _status: -1, _result: d },
      _init: bl
    };
  }, K.memo = function(d, x) {
    return {
      $$typeof: ul,
      type: d,
      compare: x === void 0 ? null : x
    };
  }, K.startTransition = Rt, K.unstable_useCacheRefresh = function() {
    return sl.H.useCacheRefresh();
  }, K.use = function(d) {
    return sl.H.use(d);
  }, K.useActionState = function(d, x, Y) {
    return sl.H.useActionState(d, x, Y);
  }, K.useCallback = function(d, x) {
    return sl.H.useCallback(d, x);
  }, K.useContext = function(d) {
    return sl.H.useContext(d);
  }, K.useDebugValue = function() {
  }, K.useDeferredValue = function(d, x) {
    return sl.H.useDeferredValue(d, x);
  }, K.useEffect = function(d, x) {
    return sl.H.useEffect(d, x);
  }, K.useEffectEvent = function(d) {
    return sl.H.useEffectEvent(d);
  }, K.useId = function() {
    return sl.H.useId();
  }, K.useImperativeHandle = function(d, x, Y) {
    return sl.H.useImperativeHandle(d, x, Y);
  }, K.useInsertionEffect = function(d, x) {
    return sl.H.useInsertionEffect(d, x);
  }, K.useLayoutEffect = function(d, x) {
    return sl.H.useLayoutEffect(d, x);
  }, K.useMemo = function(d, x) {
    return sl.H.useMemo(d, x);
  }, K.useOptimistic = function(d, x) {
    return sl.H.useOptimistic(d, x);
  }, K.useReducer = function(d, x, Y) {
    return sl.H.useReducer(d, x, Y);
  }, K.useRef = function(d) {
    return sl.H.useRef(d);
  }, K.useState = function(d) {
    return sl.H.useState(d);
  }, K.useSyncExternalStore = function(d, x, Y) {
    return sl.H.useSyncExternalStore(
      d,
      x,
      Y
    );
  }, K.useTransition = function() {
    return sl.H.useTransition();
  }, K.version = "19.3.1", K;
}
var tm;
function zs() {
  return tm || (tm = 1, ps.exports = sy()), ps.exports;
}
var Xl = zs();
const oy = /* @__PURE__ */ iy(Xl);
var Ts = { exports: {} }, nn = {}, Es = { exports: {} }, Ns = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var em;
function dy() {
  return em || (em = 1, (function(b) {
    function C(O, X) {
      var V = O.length;
      O.push(X);
      l: for (; 0 < V; ) {
        var bl = V - 1 >>> 1, rl = O[bl];
        if (0 < al(rl, X))
          O[bl] = X, O[V] = rl, V = bl;
        else break l;
      }
    }
    function _(O) {
      return O.length === 0 ? null : O[0];
    }
    function g(O) {
      if (O.length === 0) return null;
      var X = O[0], V = O.pop();
      if (V !== X) {
        O[0] = V;
        l: for (var bl = 0, rl = O.length, Rt = rl >>> 1; bl < Rt; ) {
          var te = 2 * (bl + 1) - 1, Fe = O[te], d = te + 1, x = O[d];
          if (0 > al(Fe, V))
            d < rl && 0 > al(x, Fe) ? (O[bl] = x, O[d] = V, bl = d) : (O[bl] = Fe, O[te] = V, bl = te);
          else if (d < rl && 0 > al(x, V))
            O[bl] = x, O[d] = V, bl = d;
          else break l;
        }
      }
      return X;
    }
    function al(O, X) {
      var V = O.sortIndex - X.sortIndex;
      return V !== 0 ? V : O.id - X.id;
    }
    if (b.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var N = performance;
      b.unstable_now = function() {
        return N.now();
      };
    } else {
      var B = Date, L = B.now();
      b.unstable_now = function() {
        return B.now() - L;
      };
    }
    var k = [], ul = [], H = 1, p = null, R = 3, j = !1, D = !1, xl = !1, tl = !1, Sl = typeof setTimeout == "function" ? setTimeout : null, kl = typeof clearTimeout == "function" ? clearTimeout : null, le = typeof setImmediate < "u" ? setImmediate : null;
    function pt(O) {
      for (var X = _(ul); X !== null; ) {
        if (X.callback === null) g(ul);
        else if (X.startTime <= O)
          g(ul), X.sortIndex = X.expirationTime, C(k, X);
        else break;
        X = _(ul);
      }
    }
    function Tt(O) {
      if (xl = !1, pt(O), !D)
        if (_(k) !== null)
          D = !0, el || (el = !0, ft());
        else {
          var X = _(ul);
          X !== null && Hl(Tt, X.startTime - O);
        }
    }
    var el = !1, $ = -1, sl = 5, Qt = -1;
    function Et() {
      return tl ? !0 : !(b.unstable_now() - Qt < sl);
    }
    function Nt() {
      if (tl = !1, el) {
        var O = b.unstable_now();
        Qt = O;
        var X = !0;
        try {
          l: {
            D = !1, xl && (xl = !1, kl($), $ = -1), j = !0;
            var V = R;
            try {
              t: {
                for (pt(O), p = _(k); p !== null && !(p.expirationTime > O && Et()); ) {
                  var bl = p.callback;
                  if (typeof bl == "function") {
                    p.callback = null, R = p.priorityLevel;
                    var rl = bl(
                      p.expirationTime <= O
                    );
                    if (O = b.unstable_now(), typeof rl == "function") {
                      p.callback = rl, pt(O), X = !0;
                      break t;
                    }
                    p === _(k) && g(k), pt(O);
                  } else g(k);
                  p = _(k);
                }
                if (p !== null) X = !0;
                else {
                  var Rt = _(ul);
                  Rt !== null && Hl(
                    Tt,
                    Rt.startTime - O
                  ), X = !1;
                }
              }
              break l;
            } finally {
              p = null, R = V, j = !1;
            }
            X = void 0;
          }
        } finally {
          X ? ft() : el = !1;
        }
      }
    }
    var ft;
    if (typeof le == "function")
      ft = function() {
        le(Nt);
      };
    else if (typeof MessageChannel < "u") {
      var Se = new MessageChannel(), $e = Se.port2;
      Se.port1.onmessage = Nt, ft = function() {
        $e.postMessage(null);
      };
    } else
      ft = function() {
        Sl(Nt, 0);
      };
    function Hl(O, X) {
      $ = Sl(function() {
        O(b.unstable_now());
      }, X);
    }
    b.unstable_IdlePriority = 5, b.unstable_ImmediatePriority = 1, b.unstable_LowPriority = 4, b.unstable_NormalPriority = 3, b.unstable_Profiling = null, b.unstable_UserBlockingPriority = 2, b.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, b.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : sl = 0 < O ? Math.floor(1e3 / O) : 5;
    }, b.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, b.unstable_next = function(O) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = R;
      }
      var V = R;
      R = X;
      try {
        return O();
      } finally {
        R = V;
      }
    }, b.unstable_requestPaint = function() {
      tl = !0;
    }, b.unstable_runWithPriority = function(O, X) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var V = R;
      R = O;
      try {
        return X();
      } finally {
        R = V;
      }
    }, b.unstable_scheduleCallback = function(O, X, V) {
      var bl = b.unstable_now();
      switch (typeof V == "object" && V !== null ? (V = V.delay, V = typeof V == "number" && 0 < V ? bl + V : bl) : V = bl, O) {
        case 1:
          var rl = -1;
          break;
        case 2:
          rl = 250;
          break;
        case 5:
          rl = 1073741823;
          break;
        case 4:
          rl = 1e4;
          break;
        default:
          rl = 5e3;
      }
      return rl = V + rl, O = {
        id: H++,
        callback: X,
        priorityLevel: O,
        startTime: V,
        expirationTime: rl,
        sortIndex: -1
      }, V > bl ? (O.sortIndex = V, C(ul, O), _(k) === null && O === _(ul) && (xl ? (kl($), $ = -1) : xl = !0, Hl(Tt, V - bl))) : (O.sortIndex = rl, C(k, O), D || j || (D = !0, el || (el = !0, ft()))), O;
    }, b.unstable_shouldYield = Et, b.unstable_wrapCallback = function(O) {
      var X = R;
      return function() {
        var V = R;
        R = X;
        try {
          return O.apply(this, arguments);
        } finally {
          R = V;
        }
      };
    };
  })(Ns)), Ns;
}
var am;
function ry() {
  return am || (am = 1, Es.exports = dy()), Es.exports;
}
var xs = { exports: {} }, Fl = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var um;
function hy() {
  if (um) return Fl;
  um = 1;
  var b = zs();
  function C(H) {
    var p = "https://react.dev/errors/" + H;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        p += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + H + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function _() {
  }
  var g = {
    d: {
      f: _,
      r: function() {
        throw Error(C(522));
      },
      D: _,
      C: _,
      L: _,
      m: _,
      X: _,
      S: _,
      M: _
    },
    p: 0,
    findDOMNode: null
  }, al = Symbol.for("react.portal"), N = Symbol.for("react.recoverable"), B = Symbol.for("react.optimistic_key");
  function L(H, p, R) {
    var j = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: al,
      key: j == null ? null : j === B ? B : "" + j,
      children: H,
      containerInfo: p,
      implementation: R
    };
  }
  var k = b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function ul(H, p) {
    if (H === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return Fl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = g, Fl.browser = function(H) {
    return { $$typeof: N, _reason: H };
  }, Fl.createPortal = function(H, p) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(C(299));
    return L(H, p, null, R);
  }, Fl.flushSync = function(H) {
    var p = k.T, R = g.p;
    try {
      if (k.T = null, g.p = 2, H) return H();
    } finally {
      k.T = p, g.p = R, g.d.f();
    }
  }, Fl.preconnect = function(H, p) {
    typeof H == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, g.d.C(H, p));
  }, Fl.prefetchDNS = function(H) {
    typeof H == "string" && g.d.D(H);
  }, Fl.preinit = function(H, p) {
    if (typeof H == "string" && p && typeof p.as == "string") {
      var R = p.as, j = ul(R, p.crossOrigin), D = typeof p.integrity == "string" ? p.integrity : void 0, xl = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      R === "style" ? g.d.S(
        H,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: j,
          integrity: D,
          fetchPriority: xl
        }
      ) : R === "script" && g.d.X(H, {
        crossOrigin: j,
        integrity: D,
        fetchPriority: xl,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, Fl.preinitModule = function(H, p) {
    if (typeof H == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var R = ul(
            p.as,
            p.crossOrigin
          );
          g.d.M(H, {
            crossOrigin: R,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && g.d.M(H);
  }, Fl.preload = function(H, p) {
    if (typeof H == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var R = p.as, j = ul(R, p.crossOrigin);
      g.d.L(H, R, {
        crossOrigin: j,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, Fl.preloadModule = function(H, p) {
    if (typeof H == "string")
      if (p) {
        var R = ul(p.as, p.crossOrigin);
        g.d.m(H, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: R,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else g.d.m(H);
  }, Fl.requestFormReset = function(H) {
    g.d.r(H);
  }, Fl.unstable_batchedUpdates = function(H, p) {
    return H(p);
  }, Fl.useFormState = function(H, p, R) {
    return k.H.useFormState(H, p, R);
  }, Fl.useFormStatus = function() {
    return k.H.useHostTransitionStatus();
  }, Fl.version = "19.3.1", Fl;
}
var nm;
function my() {
  if (nm) return xs.exports;
  nm = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (C) {
        console.error(C);
      }
  }
  return b(), xs.exports = hy(), xs.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var im;
function vy() {
  if (im) return nn;
  im = 1;
  var b = ry(), C = zs(), _ = my();
  function g(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function al(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function N(l) {
    for (var t = l, e = t; e && !e.alternate; )
      t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? l : null;
  }
  function B(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function L(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function k(l) {
    if (N(l) !== l)
      throw Error(g(188));
  }
  function ul(l) {
    var t = l.alternate;
    if (!t) {
      if (t = N(l), t === null) throw Error(g(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return k(u), l;
          if (n === a) return k(u), t;
          n = n.sibling;
        }
        throw Error(g(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(g(189));
        }
      }
      if (e.alternate !== a) throw Error(g(190));
    }
    if (e.tag !== 3) throw Error(g(188));
    return e.stateNode.current === e ? l : t;
  }
  function H(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = H(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  function p(l, t, e, a, u, n) {
    for (; l !== null; ) {
      if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && e(l, a, u, n) || (l.tag !== 22 || l.memoizedState === null) && (t || l.tag !== 5 && l.tag !== 27) && p(
        l.child,
        t,
        e,
        a,
        u,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(l) {
    for (l = l.return; l !== null; ) {
      if (l.tag === 3 || l.tag === 5 || l.tag === 27) return l;
      l = l.return;
    }
    return null;
  }
  function j(l) {
    var t = !1;
    for (l = l.return; l !== null && (l.tag === 4 && (t = !0), !(l.tag === 3 || l.tag === 5 || l.tag === 27)); )
      l = l.return;
    return t;
  }
  function D(l) {
    var t = [null, null], e = R(l);
    return e === null || xl(
      t,
      l,
      e.child,
      { foundSelf: !1 }
    ), t;
  }
  function xl(l, t, e, a) {
    for (; e !== null; ) {
      if (e === t) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return l[1] = e, !0;
        l[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && xl(
        l,
        t,
        e.child,
        a
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function tl(l) {
    switch (l.tag) {
      case 5:
      case 27:
      case 6:
        return l.stateNode;
      case 3:
        return l.stateNode.containerInfo;
      default:
        throw Error(g(559));
    }
  }
  var Sl = null, kl = null;
  function le(l, t, e) {
    return l === e ? !0 : l === t ? (Sl = l, !0) : !1;
  }
  function pt(l, t, e) {
    return l === e ? (kl = l, !1) : l === t ? (kl !== null && (Sl = l), !0) : !1;
  }
  function Tt(l) {
    if (l === null) return null;
    do
      l = l === null ? null : l.return;
    while (l && l.tag !== 5 && l.tag !== 27 && l.tag !== 3);
    return l || null;
  }
  function el(l, t, e) {
    for (var a = 0, u = l; u; u = e(u)) a++;
    u = 0;
    for (var n = t; n; n = e(n)) u++;
    for (; 0 < a - u; ) l = e(l), a--;
    for (; 0 < u - a; ) t = e(t), u--;
    for (; a--; ) {
      if (l === t || t !== null && l === t.alternate)
        return l;
      l = e(l), t = e(t);
    }
    return null;
  }
  var $ = Object.assign, sl = Symbol.for("react.element"), Qt = Symbol.for("react.transitional.element"), Et = Symbol.for("react.portal"), Nt = Symbol.for("react.fragment"), ft = Symbol.for("react.strict_mode"), Se = Symbol.for("react.profiler"), $e = Symbol.for("react.consumer"), Hl = Symbol.for("react.context"), O = Symbol.for("react.forward_ref"), X = Symbol.for("react.suspense"), V = Symbol.for("react.suspense_list"), bl = Symbol.for("react.memo"), rl = Symbol.for("react.lazy"), Rt = Symbol.for("react.activity"), te = Symbol.for("react.legacy_hidden"), Fe = Symbol.for("react.memo_cache_sentinel"), d = Symbol.for("react.view_transition"), x = Symbol.for("react.recoverable"), Y = Symbol.iterator;
  function G(l) {
    return l === null || typeof l != "object" ? null : (l = Y && l[Y] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var il = Symbol.for("react.client.reference");
  function cl(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === il ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case Nt:
        return "Fragment";
      case Se:
        return "Profiler";
      case ft:
        return "StrictMode";
      case X:
        return "Suspense";
      case V:
        return "SuspenseList";
      case Rt:
        return "Activity";
      case d:
        return "ViewTransition";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case Et:
          return "Portal";
        case Hl:
          return l.displayName || "Context";
        case $e:
          return (l._context.displayName || "Context") + ".Consumer";
        case O:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case bl:
          return t = l.displayName || null, t !== null ? t : cl(l.type) || "Memo";
        case rl:
          t = l._payload, l = l._init;
          try {
            return cl(l(t));
          } catch {
          }
      }
    return null;
  }
  var ol = Array.isArray, U = C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Z = _.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ee = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, qi = [], ba = -1;
  function Xt(l) {
    return { current: l };
  }
  function Ll(l) {
    0 > ba || (l.current = qi[ba], qi[ba] = null, ba--);
  }
  function Tl(l, t) {
    ba++, qi[ba] = l.current, l.current = t;
  }
  var Lt = Xt(null), ou = Xt(null), be = Xt(null), cn = Xt(null);
  function fn(l, t) {
    switch (Tl(be, t), Tl(ou, l), Tl(Lt, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? ch(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = ch(t), l = fh(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    Ll(Lt), Tl(Lt, l);
  }
  function pa() {
    Ll(Lt), Ll(ou), Ll(be);
  }
  function Yi(l) {
    var t = l.memoizedState;
    t !== null && (cu._currentValue = t.memoizedState, Tl(cn, l)), t = Lt.current;
    var e = fh(t, l.type);
    t !== e && (Tl(ou, l), Tl(Lt, e));
  }
  function sn(l) {
    ou.current === l && (Ll(Lt), Ll(ou)), cn.current === l && (Ll(cn), cu._currentValue = ee);
  }
  var Gi, Os;
  function pe(l) {
    if (Gi === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        Gi = t && t[1] || "", Os = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Gi + l + Os;
  }
  var Qi = !1;
  function Xi(l, t) {
    if (!l || Qi) return "";
    Qi = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (z) {
                  var r = z;
                }
                Reflect.construct(l, [], E);
              } else {
                try {
                  E.call();
                } catch (z) {
                  r = z;
                }
                E = !1;
                try {
                  var y = Object.getOwnPropertyDescriptor(
                    l.prototype,
                    "props"
                  );
                  Object.defineProperty(l.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), E = !0, new l();
                } finally {
                  E && (y !== void 0 ? Object.defineProperty(l.prototype, "props", y) : delete l.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                r = z;
              }
              (E = l()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (z) {
            if (z && r && typeof z.stack == "string")
              return [z.stack, r.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var s = i.split(`
`), m = c.split(`
`);
        for (u = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < m.length && !m[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === s.length || u === m.length)
          for (a = s.length - 1, u = m.length - 1; 1 <= a && 0 <= u && s[a] !== m[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (s[a] !== m[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || s[a] !== m[u]) {
                  var S = `
` + s[a].replace(" at new ", " at ");
                  return l.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", l.displayName)), S;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Qi = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? pe(e) : "";
  }
  function om(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return pe(l.type);
      case 16:
        return pe("Lazy");
      case 13:
        return l.child !== t && t !== null ? pe("Suspense Fallback") : pe("Suspense");
      case 19:
        return pe("SuspenseList");
      case 0:
      case 15:
        return Xi(l.type, !1);
      case 11:
        return Xi(l.type.render, !1);
      case 1:
        return Xi(l.type, !0);
      case 31:
        return pe("Activity");
      case 30:
        return pe("ViewTransition");
      default:
        return "";
    }
  }
  function js(l) {
    try {
      var t = "", e = null;
      do
        t += om(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Li = Object.prototype.hasOwnProperty, Vi = b.unstable_scheduleCallback, Zi = b.unstable_cancelCallback, dm = b.unstable_shouldYield, rm = b.unstable_requestPaint, st = b.unstable_now, hm = b.unstable_getCurrentPriorityLevel, As = b.unstable_ImmediatePriority, Cs = b.unstable_UserBlockingPriority, on = b.unstable_NormalPriority, mm = b.unstable_LowPriority, Ds = b.unstable_IdlePriority, vm = b.log, ym = b.unstable_setDisableYieldValue, du = null, ot = null;
  function Te(l) {
    if (typeof vm == "function" && ym(l), ot && typeof ot.setStrictMode == "function")
      try {
        ot.setStrictMode(du, l);
      } catch {
      }
  }
  var dt = Math.clz32 ? Math.clz32 : bm, gm = Math.log, Sm = Math.LN2;
  function bm(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (gm(l) / Sm | 0) | 0;
  }
  var dn = 256, rn = 262144, hn = 4194304;
  function ke(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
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
        return 64;
      case 128:
        return 128;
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
        return l & -l;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return l;
    }
  }
  function mn(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? u = ke(a) : (i &= c, i !== 0 ? u = ke(i) : e || (e = c & ~l, e !== 0 && (u = ke(e))))) : (c = a & ~n, c !== 0 ? u = ke(c) : i !== 0 ? u = ke(i) : e || (e = a & ~l, e !== 0 && (u = ke(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function ru(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Ms(l, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var e = l.entangledLanes;
    if (e !== 0)
      for (l = l.entanglements, e &= t; 0 < e; ) {
        var a = 31 - dt(e), u = 1 << a;
        t |= l[a], e &= ~u;
      }
    return t;
  }
  function pm(l, t) {
    switch (l) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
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
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Rs() {
    var l = hn;
    return hn <<= 1, (hn & 62914560) === 0 && (hn = 4194304), l;
  }
  function Ki(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function hu(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function Tm(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, s = l.expirationTimes, m = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var S = 31 - dt(e), E = 1 << S;
      c[S] = 0, s[S] = -1;
      var r = m[S];
      if (r !== null)
        for (m[S] = null, S = 0; S < r.length; S++) {
          var y = r[S];
          y !== null && (y.lane &= -536870913);
        }
      e &= ~E;
    }
    a !== 0 && Us(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function Us(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - dt(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Hs(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - dt(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Bs(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : wi(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function wi(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
        break;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function Ji(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function qs() {
    var l = Z.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : Kh(l.type));
  }
  function Ys(l, t) {
    var e = Z.p;
    try {
      return Z.p = l, t();
    } finally {
      Z.p = e;
    }
  }
  var ae = Math.random().toString(36).slice(2), Vl = "__reactFiber$" + ae, et = "__reactProps$" + ae, Ta = "__reactContainer$" + ae, Gs = "__reactEvents$" + ae, Em = "__reactListeners$" + ae, Nm = "__reactHandles$" + ae, Qs = "__reactResources$" + ae, mu = "__reactMarker$" + ae, vn = "__reactLoad$" + ae;
  function yn(l) {
    delete l[Vl], delete l[et], delete l[Em], delete l[Nm];
  }
  function We(l) {
    var t;
    if (t = l[Vl]) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ta] || e[Vl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = _h(l); l !== null; ) {
            if (e = l[Vl]) return e;
            l = _h(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function Ea(l) {
    if (l = l[Vl] || l[Ta]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function vu(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(g(33));
  }
  function Na(l) {
    var t = l[Qs];
    return t || (t = l[Qs] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Bl(l) {
    l[mu] = !0;
  }
  function Xs(l) {
    l[vn] = void 0;
  }
  var Ls = /* @__PURE__ */ new Set(), Vs = {};
  function Ie(l, t) {
    xa(l, t), xa(l + "Capture", t);
  }
  function xa(l, t) {
    for (Vs[l] = t, l = 0; l < t.length; l++)
      Ls.add(t[l]);
  }
  var xm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Zs = {}, Ks = {};
  function _m(l) {
    return Li.call(Ks, l) ? !0 : Li.call(Zs, l) ? !1 : xm.test(l) ? Ks[l] = !0 : (Zs[l] = !0, !1);
  }
  var fl = !1;
  function ws() {
    var l = fl;
    return fl = !1, l;
  }
  function gn(l, t, e) {
    if (_m(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, e);
      }
  }
  function Sn(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, e);
    }
  }
  function ue(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, a);
    }
  }
  function rt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function Js(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function zm(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function $i(l) {
    if (!l._valueTracker) {
      var t = Js(l) ? "checked" : "value";
      l._valueTracker = zm(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function $s(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = Js(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  var Om = /[\n"\\]/g;
  function xt(l) {
    return l.replace(
      Om,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Fi(l, t, e, a, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + rt(t)) : l.value !== "" + rt(t) && (l.value = "" + rt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? i === "number" && l.value == t ? ki(l, rt(l.value)) : ki(l, rt(t)) : e != null ? ki(l, rt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + rt(c) : l.removeAttribute("name");
  }
  function Fs(l, t, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        $i(l);
        return;
      }
      e = e != null ? "" + rt(e) : "", t = t != null ? "" + rt(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), $i(l);
  }
  function ki(l, t) {
    l.defaultValue !== "" + t && (l.defaultValue = "" + t);
  }
  function _a(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + rt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ks(l, t, e) {
    if (t != null && (t = "" + rt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + rt(e) : "";
  }
  function Ws(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(g(92));
        if (ol(a)) {
          if (1 < a.length) throw Error(g(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = rt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), $i(l);
  }
  function za(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var jm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Is(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || jm.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function Ps(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(g(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "", fl = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && (Is(l, u, a), fl = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && Is(l, n, t[n]);
  }
  function Wi(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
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
  var Am = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Cm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function bn(l) {
    return Cm.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Vt() {
  }
  var Ii = null;
  function Pi(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var Oa = null, ja = null;
  function lo(l) {
    var t = Ea(l);
    if (t && (l = t.stateNode)) {
      var e = l[et] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (Fi(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + xt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[et] || null;
                if (!u) throw Error(g(90));
                Fi(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && $s(a);
          }
          break l;
        case "textarea":
          ks(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && _a(l, !!e.multiple, t, !1);
      }
    }
  }
  var lc = !1;
  function to(l, t, e) {
    if (lc) return l(t, e);
    lc = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (lc = !1, (Oa !== null || ja !== null) && (bi(), Oa && (t = Oa, l = ja, ja = Oa = null, lo(t), l)))
        for (t = 0; t < l.length; t++) lo(l[t]);
    }
  }
  function yu(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[et] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        g(231, t, typeof e)
      );
    return e;
  }
  var ne = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), tc = !1;
  if (ne)
    try {
      var gu = {};
      Object.defineProperty(gu, "passive", {
        get: function() {
          tc = !0;
        }
      }), window.addEventListener("test", gu, gu), window.removeEventListener("test", gu, gu);
    } catch {
      tc = !1;
    }
  var Ee = null, ec = null, pn = null;
  function eo() {
    if (pn) return pn;
    var l, t = ec, e = t.length, a, u = "value" in Ee ? Ee.value : Ee.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return pn = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Tn(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function En() {
    return !0;
  }
  function ao() {
    return !1;
  }
  function Il(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? En : ao, this.isPropagationStopped = ao, this;
    }
    return $(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = En);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = En);
      },
      persist: function() {
      },
      isPersistent: En
    }), t;
  }
  var Ne = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Nn = Il(Ne), Su = $({}, Ne, { view: 0, detail: 0 }), Dm = Il(Su), ac, uc, bu, xn = $({}, Su, {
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
    getModifierState: ic,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== bu && (bu && l.type === "mousemove" ? (ac = l.screenX - bu.screenX, uc = l.screenY - bu.screenY) : uc = ac = 0, bu = l), ac);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : uc;
    }
  }), uo = Il(xn), Mm = $({}, xn, { dataTransfer: 0 }), Rm = Il(Mm), Um = $({}, Su, { relatedTarget: 0 }), nc = Il(Um), Hm = $({}, Ne, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Bm = Il(Hm), qm = $({}, Ne, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Ym = Il(qm), Gm = $({}, Ne, { data: 0 }), no = Il(Gm), Qm = {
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
    MozPrintableKey: "Unidentified"
  }, Xm = {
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
    224: "Meta"
  }, Lm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Vm(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = Lm[l]) ? !!t[l] : !1;
  }
  function ic() {
    return Vm;
  }
  var Zm = $({}, Su, {
    key: function(l) {
      if (l.key) {
        var t = Qm[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Tn(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Xm[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ic,
    charCode: function(l) {
      return l.type === "keypress" ? Tn(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Tn(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Km = Il(Zm), wm = $({}, xn, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), io = Il(wm), Jm = $({}, Ne, { submitter: 0 }), $m = Il(Jm), Fm = $({}, Su, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ic
  }), km = Il(Fm), Wm = $({}, Ne, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Im = Il(Wm), Pm = $({}, xn, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), lv = Il(Pm), tv = $({}, Ne, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ev = Il(tv), av = [9, 13, 27, 32], cc = ne && "CompositionEvent" in window, pu = null;
  ne && "documentMode" in document && (pu = document.documentMode);
  var uv = ne && "TextEvent" in window && !pu, co = ne && (!cc || pu && 8 < pu && 11 >= pu), fo = " ", so = !1;
  function oo(l, t) {
    switch (l) {
      case "keyup":
        return av.indexOf(t.keyCode) !== -1;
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
  function ro(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var Aa = !1;
  function nv(l, t) {
    switch (l) {
      case "compositionend":
        return ro(t);
      case "keypress":
        return t.which !== 32 ? null : (so = !0, fo);
      case "textInput":
        return l = t.data, l === fo && so ? null : l;
      default:
        return null;
    }
  }
  function iv(l, t) {
    if (Aa)
      return l === "compositionend" || !cc && oo(l, t) ? (l = eo(), pn = ec = Ee = null, Aa = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return co && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var cv = {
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
    week: !0
  };
  function ho(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!cv[l.type] : t === "textarea";
  }
  function mo(l, t, e, a) {
    Oa ? ja ? ja.push(a) : ja = [a] : Oa = a, t = _i(t, "onChange"), 0 < t.length && (e = new Nn(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Tu = null, Eu = null;
  function fv(l) {
    th(l, 0);
  }
  function _n(l) {
    var t = vu(l);
    if ($s(t)) return l;
  }
  function vo(l, t) {
    if (l === "change") return t;
  }
  var yo = !1;
  if (ne) {
    var fc;
    if (ne) {
      var sc = "oninput" in document;
      if (!sc) {
        var go = document.createElement("div");
        go.setAttribute("oninput", "return;"), sc = typeof go.oninput == "function";
      }
      fc = sc;
    } else fc = !1;
    yo = fc && (!document.documentMode || 9 < document.documentMode);
  }
  function So() {
    Tu && (Tu.detachEvent("onpropertychange", bo), Eu = Tu = null);
  }
  function bo(l) {
    if (l.propertyName === "value" && _n(Eu)) {
      var t = [];
      mo(
        t,
        Eu,
        l,
        Pi(l)
      ), to(fv, t);
    }
  }
  function sv(l, t, e) {
    l === "focusin" ? (So(), Tu = t, Eu = e, Tu.attachEvent("onpropertychange", bo)) : l === "focusout" && So();
  }
  function ov(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return _n(Eu);
  }
  function dv(l, t) {
    if (l === "click") return _n(t);
  }
  function rv(l, t) {
    if (l === "input" || l === "change")
      return _n(t);
  }
  function hv(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : hv;
  function Nu(l, t) {
    if (ht(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!Li.call(t, u) || !ht(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function oc(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  function po(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function To(l, t) {
    var e = po(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = po(e);
    }
  }
  function Eo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Eo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function No(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = oc(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = oc(l.document);
    }
    return t;
  }
  function dc(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var mv = ne && "documentMode" in document && 11 >= document.documentMode, Ca = null, rc = null, xu = null, hc = !1;
  function xo(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    hc || Ca == null || Ca !== oc(a) || (a = Ca, "selectionStart" in a && dc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), xu && Nu(xu, a) || (xu = a, a = _i(rc, "onSelect"), 0 < a.length && (t = new Nn(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = Ca)));
  }
  function Pe(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var Da = {
    animationend: Pe("Animation", "AnimationEnd"),
    animationiteration: Pe("Animation", "AnimationIteration"),
    animationstart: Pe("Animation", "AnimationStart"),
    transitionrun: Pe("Transition", "TransitionRun"),
    transitionstart: Pe("Transition", "TransitionStart"),
    transitioncancel: Pe("Transition", "TransitionCancel"),
    transitionend: Pe("Transition", "TransitionEnd")
  }, mc = {}, _o = {};
  ne && (_o = document.createElement("div").style, "AnimationEvent" in window || (delete Da.animationend.animation, delete Da.animationiteration.animation, delete Da.animationstart.animation), "TransitionEvent" in window || delete Da.transitionend.transition);
  function la(l) {
    if (mc[l]) return mc[l];
    if (!Da[l]) return l;
    var t = Da[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in _o)
        return mc[l] = t[e];
    return l;
  }
  var zo = la("animationend"), Oo = la("animationiteration"), jo = la("animationstart"), vv = la("transitionrun"), yv = la("transitionstart"), gv = la("transitioncancel"), Ao = la("transitionend"), Co = /* @__PURE__ */ new Map(), vc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  vc.push("scrollEnd");
  function Ut(l, t) {
    Co.set(l, t), Ie(t, [l]);
  }
  var Sv = 0;
  function ie(l, t) {
    if (l.name != null && l.name !== "auto") return l.name;
    if (t.autoName !== null) return t.autoName;
    l = Yt.identifierPrefix;
    var e = Sv++;
    return l = "_" + l + "t_" + e.toString(32) + "_", t.autoName = l;
  }
  function Do(l) {
    if (l == null || typeof l == "string")
      return l;
    var t = null, e = Wa;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = l[e[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? l.default;
  }
  function ce(l, t) {
    return l = Do(l), t = Do(t), t == null ? l === "auto" ? null : l : t === "auto" ? null : t;
  }
  var zn = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, _t = [], Ma = 0, yc = 0;
  function On() {
    for (var l = Ma, t = yc = Ma = 0; t < l; ) {
      var e = _t[t];
      _t[t++] = null;
      var a = _t[t];
      _t[t++] = null;
      var u = _t[t];
      _t[t++] = null;
      var n = _t[t];
      if (_t[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && Mo(e, u, n);
    }
  }
  function jn(l, t, e, a) {
    _t[Ma++] = l, _t[Ma++] = t, _t[Ma++] = e, _t[Ma++] = a, yc |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function gc(l, t, e, a) {
    return jn(l, t, e, a), An(l);
  }
  function ta(l, t) {
    return jn(l, null, null, t), An(l);
  }
  function Mo(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - dt(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function An(l) {
    if (50 < wu)
      throw wu = 0, Si = null, Error(g(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Ra = {};
  function bv(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function at(l, t, e, a) {
    return new bv(l, t, e, a);
  }
  function Sc(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function fe(l, t) {
    var e = l.alternate;
    return e === null ? (e = at(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 1206910976, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Ro(l, t) {
    l.flags &= 1206910978;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Cn(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof a == "function") Sc(a) && (i = 1);
    else if (typeof a == "string")
      i = J0(
        l,
        e,
        Lt.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (a) {
        case Rt:
          return l = at(31, e, t, u), l.elementType = Rt, l.lanes = n, l;
        case Nt:
          return ea(e.children, u, n, t);
        case ft:
          i = 8, u |= 24;
          break;
        case Se:
          return l = at(12, e, t, u | 2), l.elementType = Se, l.lanes = n, l;
        case X:
          return l = at(13, e, t, u), l.elementType = X, l.lanes = n, l;
        case V:
          return l = at(19, e, t, u), l.elementType = V, l.lanes = n, l;
        case te:
        case d:
          return l = u | 32, l = at(30, e, t, l), l.elementType = d, l.lanes = n, l.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, l;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Hl:
                i = 10;
                break l;
              case $e:
                i = 9;
                break l;
              case O:
                i = 11;
                break l;
              case bl:
                i = 14;
                break l;
              case rl:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            g(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = at(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function ea(l, t, e, a) {
    return l = at(7, l, a, t), l.lanes = e, l;
  }
  function bc(l, t, e) {
    return l = at(6, l, null, t), l.lanes = e, l;
  }
  function Uo(l) {
    var t = at(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function pc(l, t, e) {
    return t = at(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var Ho = /* @__PURE__ */ new WeakMap();
  function zt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = Ho.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: js(t)
      }, Ho.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: js(t)
    };
  }
  var Ua = [], Ha = 0, Dn = null, _u = 0, Ot = [], jt = 0, xe = null, Zt = 1, Kt = "";
  function se(l, t) {
    Ua[Ha++] = _u, Ua[Ha++] = Dn, Dn = l, _u = t;
  }
  function Bo(l, t, e) {
    Ot[jt++] = Zt, Ot[jt++] = Kt, Ot[jt++] = xe, xe = l;
    var a = Zt;
    l = Kt;
    var u = 32 - dt(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - dt(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Zt = 1 << 32 - dt(t) + u | e << u | a, Kt = n + l;
    } else
      Zt = 1 << n | e << u | a, Kt = l;
  }
  function Mn(l) {
    l.return !== null && (se(l, 1), Bo(l, 1, 0));
  }
  function Tc(l) {
    for (; l === Dn; )
      Dn = Ua[--Ha], Ua[Ha] = null, _u = Ua[--Ha], Ua[Ha] = null;
    for (; l === xe; )
      xe = Ot[--jt], Ot[jt] = null, Kt = Ot[--jt], Ot[jt] = null, Zt = Ot[--jt], Ot[jt] = null;
  }
  function qo(l, t) {
    Ot[jt++] = Zt, Ot[jt++] = Kt, Ot[jt++] = xe, Zt = t.id, Kt = t.overflow, xe = l;
  }
  var ql = null, El = null, F = !1, _e = null, At = !1, Ec = Error(g(519));
  function ze(l) {
    var t = Error(
      g(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw zu(zt(t, l)), Ec;
  }
  function Yo(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Vl] = l, t[et] = a, e) {
      case "dialog":
        I("cancel", t), I("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        I("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < $u.length; e++)
          I($u[e], t);
        break;
      case "source":
        I("error", t);
        break;
      case "img":
      case "image":
      case "link":
        I("error", t), I("load", t);
        break;
      case "details":
        I("toggle", t);
        break;
      case "input":
        I("invalid", t), Fs(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        I("invalid", t);
        break;
      case "textarea":
        I("invalid", t), Ws(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || nh(t.textContent, e) ? (a.popover != null && (I("beforetoggle", t), I("toggle", t)), a.onScroll != null && I("scroll", t), a.onScrollEnd != null && I("scrollend", t), a.onClick != null && (t.onclick = Vt), t = !0) : t = !1, t || ze(l, !0);
  }
  function Rn(l) {
    for (ql = l.return; ql; )
      switch (ql.tag) {
        case 5:
        case 31:
        case 13:
          At = !1;
          return;
        case 27:
        case 3:
          At = !0;
          return;
        default:
          ql = ql.return;
      }
  }
  function Ba(l) {
    if (l !== ql) return !1;
    if (!F) return Rn(l), F = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || Pf(l.type, l.memoizedProps)), e = !e), e && El && ze(l), Rn(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(g(317));
      El = xh(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(g(317));
      El = xh(l);
    } else
      t === 27 ? (t = El, Le(l.type) ? (l = fs, fs = null, El = l) : El = t) : El = ql ? Dt(l.stateNode.nextSibling) : null;
    return !0;
  }
  function aa() {
    El = ql = null, F = !1;
  }
  function Nc() {
    var l = _e;
    return l !== null && (it === null ? it = l : it.push.apply(
      it,
      l
    ), _e = null), l;
  }
  function zu(l) {
    _e === null ? _e = [l] : _e.push(l);
  }
  var xc = Xt(null), ua = null, oe = null;
  function Oe(l, t, e) {
    Tl(xc, t._currentValue), t._currentValue = e;
  }
  function de(l) {
    l._currentValue = xc.current, Ll(xc);
  }
  function Un(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function _c(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var s = 0; s < t.length; s++)
            if (c.context === t[s]) {
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Un(
                n.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(g(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Un(i, e, l), i = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= e, i = u.alternate, i !== null && (i.lanes |= e), Un(
          u.return,
          e,
          l
        ), i = u.child, i = i !== null ? i.sibling : null) : i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function na(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(g(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          ht(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === cn.current) {
        if (i = u.alternate, i === null) throw Error(g(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(cu) : l = [cu]);
      }
      u = u.return;
    }
    return l !== null && _c(
      t,
      l,
      e,
      a
    ), t.flags |= 262144, l !== null;
  }
  function Hn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!ht(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function ia(l) {
    ua = l, oe = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Zl(l) {
    return Go(ua, l);
  }
  function Bn(l, t) {
    return ua === null && ia(l), Go(l, t);
  }
  function Go(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, oe === null) {
      if (l === null) throw Error(g(308));
      oe = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else oe = oe.next = t;
    return e;
  }
  var pv = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, Tv = b.unstable_scheduleCallback, Ev = b.unstable_NormalPriority, Cl = {
    $$typeof: Hl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function zc() {
    return {
      controller: new pv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ou(l) {
    l.refCount--, l.refCount === 0 && Tv(Ev, function() {
      l.controller.abort();
    });
  }
  function Qo(l, t) {
    if ((l.pendingLanes & 4194048) !== 0) {
      var e = l.transitionTypes;
      for (e === null && (e = l.transitionTypes = []), l = 0; l < t.length; l++) {
        var a = t[l];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var ju = null;
  function Nv(l) {
    var t = l.transitionTypes;
    return l.transitionTypes = null, t;
  }
  var Au = null, Oc = 0, ca = 0, qa = null;
  function xv(l, t) {
    if (Au === null) {
      var e = Au = [];
      Oc = 0, ca = Zf(), qa = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Oc++, t.then(Xo, Xo), t;
  }
  function Xo() {
    if (--Oc === 0 && (ju = null, Au !== null)) {
      qa !== null && (qa.status = "fulfilled");
      var l = Au;
      Au = null, ca = 0, qa = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function _v(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var Lo = U.S;
  U.S = function(l, t) {
    if (Ur = st(), typeof t == "object" && t !== null && typeof t.then == "function" && xv(l, t), ju !== null)
      for (var e = tu; e !== null; )
        Qo(e, ju), e = e.next;
    if (e = l.types, e !== null) {
      for (var a = tu; a !== null; )
        Qo(a, e), a = a.next;
      if (ca !== 0) {
        a = ju, a === null && (a = ju = []);
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Lo !== null && Lo(l, t);
  };
  var fa = Xt(null);
  function jc() {
    var l = fa.current;
    return l !== null ? l : pl.pooledCache;
  }
  function qn(l, t) {
    t === null ? Tl(fa, fa.current) : Tl(fa, t.pool);
  }
  function Vo() {
    var l = jc();
    return l === null ? null : { parent: Cl._currentValue, pool: l };
  }
  var Ya = Error(g(460)), Ac = Error(g(474)), Yn = Error(g(542)), Gn = { then: function() {
  } };
  function Zo(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Ko(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Vt, Vt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Jo(l), l === void 0 && !("reason" in t) ? Error(g(600)) : l;
      default:
        if (typeof t.status == "string") t.then(Vt, Vt);
        else {
          if (l = pl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(g(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Jo(l), l;
        }
        throw oa = t, Ya;
    }
  }
  function sa(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (oa = e, Ya) : e;
    }
  }
  var oa = null;
  function wo() {
    if (oa === null) throw Error(g(459));
    var l = oa;
    return oa = null, l;
  }
  function Jo(l) {
    if (l === Ya || l === Yn)
      throw Error(g(483));
  }
  var Ga = null, Cu = 0;
  function Qn(l) {
    var t = Cu;
    return Cu += 1, Ga === null && (Ga = []), Ko(Ga, l, t);
  }
  function je(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function Xn(l, t) {
    throw t.$$typeof === sl ? Error(g(525)) : (l = Object.prototype.toString.call(t), Error(
      g(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function $o(l) {
    function t(h, o) {
      if (l) {
        var v = h.deletions;
        v === null ? (h.deletions = [o], h.flags |= 16) : v.push(o);
      }
    }
    function e(h, o) {
      if (!l) return null;
      for (; o !== null; )
        t(h, o), o = o.sibling;
      return null;
    }
    function a(h) {
      for (var o = /* @__PURE__ */ new Map(); h !== null; )
        h.key === null ? o.set(h.index, h) : o.set(h.key, h), h = h.sibling;
      return o;
    }
    function u(h, o) {
      return h = fe(h, o), h.index = 0, h.sibling = null, h;
    }
    function n(h, o, v) {
      return h.index = v, l ? (v = h.alternate, v !== null ? (v = v.index, v < o ? (h.flags |= 2, o) : v) : (h.flags |= 134217730, o)) : (h.flags |= 1048576, o);
    }
    function i(h) {
      return l && h.alternate === null && (h.flags |= 134217730), h;
    }
    function c(h, o, v, T) {
      return o === null || o.tag !== 6 ? (o = bc(v, h.mode, T), o.return = h, o) : (o = u(o, v), o.return = h, o);
    }
    function s(h, o, v, T) {
      var A = v.type;
      return A === Nt ? (h = S(
        h,
        o,
        v.props.children,
        T,
        v.key
      ), je(h, v), h) : o !== null && (o.elementType === A || typeof A == "object" && A !== null && A.$$typeof === rl && sa(A) === o.type) ? (o = u(o, v.props), je(o, v), o.return = h, o) : (o = Cn(
        v.type,
        v.key,
        v.props,
        null,
        h.mode,
        T
      ), je(o, v), o.return = h, o);
    }
    function m(h, o, v, T) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== v.containerInfo || o.stateNode.implementation !== v.implementation ? (o = pc(v, h.mode, T), o.return = h, o) : (o = u(o, v.children || []), o.return = h, o);
    }
    function S(h, o, v, T, A) {
      return o === null || o.tag !== 7 ? (o = ea(
        v,
        h.mode,
        T,
        A
      ), o.return = h, o) : (o = u(o, v), o.return = h, o);
    }
    function E(h, o, v) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = bc(
          "" + o,
          h.mode,
          v
        ), o.return = h, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case Qt:
            return v = Cn(
              o.type,
              o.key,
              o.props,
              null,
              h.mode,
              v
            ), je(v, o), v.return = h, v;
          case Et:
            return o = pc(
              o,
              h.mode,
              v
            ), o.return = h, o;
          case rl:
            return o = sa(o), E(h, o, v);
        }
        if (ol(o) || G(o))
          return o = ea(
            o,
            h.mode,
            v,
            null
          ), o.return = h, o;
        if (typeof o.then == "function")
          return E(h, Qn(o), v);
        if (o.$$typeof === Hl)
          return E(
            h,
            Bn(h, o),
            v
          );
        Xn(h, o);
      }
      return null;
    }
    function r(h, o, v, T) {
      var A = o !== null ? o.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return A !== null ? null : c(h, o, "" + v, T);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Qt:
            return v.key === A ? s(h, o, v, T) : null;
          case Et:
            return v.key === A ? m(h, o, v, T) : null;
          case rl:
            return v = sa(v), r(h, o, v, T);
        }
        if (ol(v) || G(v))
          return A !== null ? null : S(h, o, v, T, null);
        if (typeof v.then == "function")
          return r(
            h,
            o,
            Qn(v),
            T
          );
        if (v.$$typeof === Hl)
          return r(
            h,
            o,
            Bn(h, v),
            T
          );
        Xn(h, v);
      }
      return null;
    }
    function y(h, o, v, T, A) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return h = h.get(v) || null, c(o, h, "" + T, A);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case Qt:
            return h = h.get(
              T.key === null ? v : T.key
            ) || null, s(o, h, T, A);
          case Et:
            return h = h.get(
              T.key === null ? v : T.key
            ) || null, m(o, h, T, A);
          case rl:
            return T = sa(T), y(
              h,
              o,
              v,
              T,
              A
            );
        }
        if (ol(T) || G(T))
          return h = h.get(v) || null, S(o, h, T, A, null);
        if (typeof T.then == "function")
          return y(
            h,
            o,
            v,
            Qn(T),
            A
          );
        if (T.$$typeof === Hl)
          return y(
            h,
            o,
            v,
            Bn(o, T),
            A
          );
        Xn(o, T);
      }
      return null;
    }
    function z(h, o, v, T) {
      for (var A = null, ll = null, q = o, Q = o = 0, Rl = null; q !== null && Q < v.length; Q++) {
        q.index > Q ? (Rl = q, q = null) : Rl = q.sibling;
        var nl = r(
          h,
          q,
          v[Q],
          T
        );
        if (nl === null) {
          q === null && (q = Rl);
          break;
        }
        l && q && nl.alternate === null && t(h, q), o = n(nl, o, Q), ll === null ? A = nl : ll.sibling = nl, ll = nl, q = Rl;
      }
      if (Q === v.length)
        return e(h, q), F && se(h, Q), A;
      if (q === null) {
        for (; Q < v.length; Q++)
          q = E(h, v[Q], T), q !== null && (o = n(
            q,
            o,
            Q
          ), ll === null ? A = q : ll.sibling = q, ll = q);
        return F && se(h, Q), A;
      }
      for (q = a(q); Q < v.length; Q++)
        Rl = y(
          q,
          h,
          Q,
          v[Q],
          T
        ), Rl !== null && (l && (nl = Rl.alternate, nl !== null && q.delete(nl.key === null ? Q : nl.key)), o = n(
          Rl,
          o,
          Q
        ), ll === null ? A = Rl : ll.sibling = Rl, ll = Rl);
      return l && q.forEach(function(Je) {
        return t(h, Je);
      }), F && se(h, Q), A;
    }
    function M(h, o, v, T) {
      if (v == null) throw Error(g(151));
      for (var A = null, ll = null, q = o, Q = o = 0, Rl = null, nl = v.next(); q !== null && !nl.done; Q++, nl = v.next()) {
        q.index > Q ? (Rl = q, q = null) : Rl = q.sibling;
        var Je = r(h, q, nl.value, T);
        if (Je === null) {
          q === null && (q = Rl);
          break;
        }
        l && q && Je.alternate === null && t(h, q), o = n(Je, o, Q), ll === null ? A = Je : ll.sibling = Je, ll = Je, q = Rl;
      }
      if (nl.done)
        return e(h, q), F && se(h, Q), A;
      if (q === null) {
        for (; !nl.done; Q++, nl = v.next())
          nl = E(h, nl.value, T), nl !== null && (o = n(nl, o, Q), ll === null ? A = nl : ll.sibling = nl, ll = nl);
        return F && se(h, Q), A;
      }
      for (q = a(q); !nl.done; Q++, nl = v.next())
        nl = y(q, h, Q, nl.value, T), nl !== null && (l && (Rl = nl.alternate, Rl !== null && q.delete(
          Rl.key === null ? Q : Rl.key
        )), o = n(nl, o, Q), ll === null ? A = nl : ll.sibling = nl, ll = nl);
      return l && q.forEach(function(ny) {
        return t(h, ny);
      }), F && se(h, Q), A;
    }
    function J(h, o, v, T) {
      if (typeof v == "object" && v !== null && v.type === Nt && v.key === null && v.props.ref === void 0 && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Qt:
            l: {
              for (var A = v.key; o !== null; ) {
                if (o.key === A) {
                  if (A = v.type, A === Nt) {
                    if (o.tag === 7) {
                      e(
                        h,
                        o.sibling
                      ), T = u(
                        o,
                        v.props.children
                      ), je(T, v), T.return = h, h = T;
                      break l;
                    }
                  } else if (o.elementType === A || typeof A == "object" && A !== null && A.$$typeof === rl && sa(A) === o.type) {
                    e(
                      h,
                      o.sibling
                    ), T = u(o, v.props), je(T, v), T.return = h, h = T;
                    break l;
                  }
                  e(h, o);
                  break;
                } else t(h, o);
                o = o.sibling;
              }
              v.type === Nt ? (T = ea(
                v.props.children,
                h.mode,
                T,
                v.key
              ), je(T, v), T.return = h, h = T) : (T = Cn(
                v.type,
                v.key,
                v.props,
                null,
                h.mode,
                T
              ), je(T, v), T.return = h, h = T);
            }
            return i(h);
          case Et:
            l: {
              for (A = v.key; o !== null; ) {
                if (o.key === A)
                  if (o.tag === 4 && o.stateNode.containerInfo === v.containerInfo && o.stateNode.implementation === v.implementation) {
                    e(
                      h,
                      o.sibling
                    ), T = u(o, v.children || []), T.return = h, h = T;
                    break l;
                  } else {
                    e(h, o);
                    break;
                  }
                else t(h, o);
                o = o.sibling;
              }
              T = pc(v, h.mode, T), T.return = h, h = T;
            }
            return i(h);
          case rl:
            return v = sa(v), J(
              h,
              o,
              v,
              T
            );
        }
        if (ol(v))
          return z(
            h,
            o,
            v,
            T
          );
        if (G(v)) {
          if (A = G(v), typeof A != "function") throw Error(g(150));
          return v = A.call(v), M(
            h,
            o,
            v,
            T
          );
        }
        if (typeof v.then == "function")
          return J(
            h,
            o,
            Qn(v),
            T
          );
        if (v.$$typeof === Hl)
          return J(
            h,
            o,
            Bn(h, v),
            T
          );
        Xn(h, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint" ? (v = "" + v, o !== null && o.tag === 6 ? (e(h, o.sibling), T = u(o, v), T.return = h, h = T) : (e(h, o), T = bc(v, h.mode, T), T.return = h, h = T), i(h)) : e(h, o);
    }
    return function(h, o, v, T) {
      try {
        Cu = 0;
        var A = J(
          h,
          o,
          v,
          T
        );
        return Ga = null, A;
      } catch (q) {
        if (q === Ya || q === Yn) throw q;
        var ll = at(29, q, null, h.mode);
        return ll.lanes = T, ll.return = h, ll;
      } finally {
      }
    };
  }
  var da = $o(!0), Fo = $o(!1), Ae = !1;
  function Cc(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Dc(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function Ce(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function De(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (dl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = An(l), Mo(l, null, e), t;
    }
    return jn(l, a, t, e), An(l);
  }
  function Du(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Hs(l, e);
    }
  }
  function Mc(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Rc = !1;
  function Mu() {
    if (Rc) {
      var l = qa;
      if (l !== null) throw l;
    }
  }
  function Ru(l, t, e, a) {
    Rc = !1;
    var u = l.updateQueue;
    Ae = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var s = c, m = s.next;
      s.next = null, i === null ? n = m : i.next = m, i = s;
      var S = l.alternate;
      S !== null && (S = S.updateQueue, c = S.lastBaseUpdate, c !== i && (c === null ? S.firstBaseUpdate = m : c.next = m, S.lastBaseUpdate = s));
    }
    if (n !== null) {
      var E = u.baseState;
      i = 0, S = m = s = null, c = n;
      do {
        var r = c.lane & -536870913, y = r !== c.lane;
        if (y ? (P & r) === r : (a & r) === r) {
          r !== 0 && r === ca && (Rc = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var z = l, M = c;
            r = t;
            var J = e;
            switch (M.tag) {
              case 1:
                if (z = M.payload, typeof z == "function") {
                  E = z.call(J, E, r);
                  break l;
                }
                E = z;
                break l;
              case 3:
                z.flags = z.flags & -65537 | 128;
              case 0:
                if (z = M.payload, r = typeof z == "function" ? z.call(J, E, r) : z, r == null) break l;
                E = $({}, E, r);
                break l;
              case 2:
                Ae = !0;
            }
          }
          r = c.callback, r !== null && (l.flags |= 64, y && (l.flags |= 8192), y = u.callbacks, y === null ? u.callbacks = [r] : y.push(r));
        } else
          y = {
            lane: r,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, S === null ? (m = S = y, s = E) : S = S.next = y, i |= r;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          y = c, c = y.next, y.next = null, u.lastBaseUpdate = y, u.shared.pending = null;
        }
      } while (!0);
      S === null && (s = E), u.baseState = s, u.firstBaseUpdate = m, u.lastBaseUpdate = S, n === null && (u.shared.lanes = 0), Ye |= i, l.lanes = i, l.memoizedState = E;
    }
  }
  function ko(l, t) {
    if (typeof l != "function")
      throw Error(g(191, l));
    l.call(t);
  }
  function Wo(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        ko(e[l], t);
  }
  var Me = Xt(null), Ln = Xt(0);
  function Io(l, t) {
    l = ye, Tl(Ln, l), Tl(Me, t), ye = l | t.baseLanes;
  }
  function Uc() {
    Tl(Ln, ye), Tl(Me, Me.current);
  }
  function Hc() {
    ye = Ln.current, Ll(Me), Ll(Ln);
  }
  var Kl = Xt(null), Wl = null;
  function Re(l) {
    var t = l.alternate;
    Tl(wl, wl.current & 1), Tl(Kl, l), Wl === null && (t === null || Me.current !== null || t.memoizedState !== null) && (Wl = l);
  }
  function Bc(l) {
    Tl(wl, wl.current), Tl(Kl, l), Wl === null && (Wl = l);
  }
  function Po(l) {
    l.tag === 22 ? (Tl(wl, wl.current), Tl(Kl, l), Wl === null && (Wl = l)) : Ue();
  }
  function Ue() {
    Tl(wl, wl.current), Tl(Kl, Kl.current);
  }
  function mt(l) {
    Ll(Kl), Wl === l && (Wl = null), Ll(wl);
  }
  var wl = Xt(0);
  function Uu(l, t) {
    Tl(Kl, Kl.current), Tl(wl, t);
  }
  function qc(l) {
    Ll(wl), Ll(Kl), Wl === l && (Wl = null);
  }
  function Vn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || is(e) || cs(e)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var re = 0, w = null, gl = null, Dl = null, Zn = !1, Qa = !1, ra = !1, Kn = 0, Hu = 0, Xa = null, zv = 0;
  function Ol() {
    throw Error(g(321));
  }
  function Yc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!ht(l[e], t[e])) return !1;
    return !0;
  }
  function Gc(l, t, e, a, u, n) {
    return re = n, w = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, U.H = l === null || l.memoizedState === null ? Bd : qd, ra = !1, n = e(a, u), ra = !1, Qa && (n = td(
      t,
      e,
      a,
      u
    )), ld(l), n;
  }
  function ld(l) {
    U.H = In;
    var t = gl !== null && gl.next !== null;
    if (re = 0, Dl = gl = w = null, Zn = !1, Hu = 0, Xa = null, t) throw Error(g(300));
    l === null || Ml || (l = l.dependencies, l !== null && Hn(l) && (Ml = !0));
  }
  function td(l, t, e, a) {
    w = l;
    var u = 0;
    do {
      if (Qa && (Xa = null), Hu = 0, Qa = !1, 25 <= u) throw Error(g(301));
      if (u += 1, Dl = gl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      U.H = Uv, n = t(e, a);
    } while (Qa);
    return n;
  }
  function Ov() {
    var l = U.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? Bu(t) : t, l = l.useState()[0], (gl !== null ? gl.memoizedState : null) !== l && (w.flags |= 1024), t;
  }
  function Qc() {
    var l = Kn !== 0;
    return Kn = 0, l;
  }
  function Xc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function Lc(l) {
    if (Zn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      Zn = !1;
    }
    re = 0, Dl = gl = w = null, Qa = !1, Hu = Kn = 0, Xa = null;
  }
  function Pl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Dl === null ? w.memoizedState = Dl = l : Dl = Dl.next = l, Dl;
  }
  function Al() {
    if (gl === null) {
      var l = w.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = gl.next;
    var t = Dl === null ? w.memoizedState : Dl.next;
    if (t !== null)
      Dl = t, gl = l;
    else {
      if (l === null)
        throw w.alternate === null ? Error(g(467)) : Error(g(310));
      gl = l, l = {
        memoizedState: gl.memoizedState,
        baseState: gl.baseState,
        baseQueue: gl.baseQueue,
        queue: gl.queue,
        next: null
      }, Dl === null ? w.memoizedState = Dl = l : Dl = Dl.next = l;
    }
    return Dl;
  }
  function wn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Bu(l) {
    var t = Hu;
    return Hu += 1, Xa === null && (Xa = []), l = Ko(Xa, l, t), t = w, (Dl === null ? t.memoizedState : Dl.next) === null && (t = t.alternate, U.H = t === null || t.memoizedState === null ? Bd : qd), l;
  }
  function Jn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return Bu(l);
      if (l.$$typeof === x) return;
      if (l.$$typeof === Hl) return Zl(l);
    }
    throw Error(g(438, String(l)));
  }
  function Vc(l) {
    var t = null, e = w.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = w.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = wn(), w.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Fe;
    return t.index++, e;
  }
  function he(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function $n(l) {
    var t = Al();
    return Zc(t, gl, l);
  }
  function Zc(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(g(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var c = i = null, s = null, m = t, S = !1;
      do {
        var E = m.lane & -536870913;
        if (E !== m.lane ? (P & E) === E : (re & E) === E) {
          var r = m.revertLane;
          if (r === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }), E === ca && (S = !0);
          else if ((re & r) === r) {
            m = m.next, r === ca && (S = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: m.revertLane,
              gesture: null,
              action: m.action,
              hasEagerState: m.hasEagerState,
              eagerState: m.eagerState,
              next: null
            }, s === null ? (c = s = E, i = n) : s = s.next = E, w.lanes |= r, Ye |= r;
          E = m.action, ra && e(n, E), n = m.hasEagerState ? m.eagerState : e(n, E);
        } else
          r = {
            lane: E,
            revertLane: m.revertLane,
            gesture: m.gesture,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          }, s === null ? (c = s = r, i = n) : s = s.next = r, w.lanes |= E, Ye |= E;
        m = m.next;
      } while (m !== null && m !== t);
      if (s === null ? i = n : s.next = c, !ht(n, l.memoizedState) && (Ml = !0, S && (e = qa, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = s, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function Kc(l) {
    var t = Al(), e = t.queue;
    if (e === null) throw Error(g(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      ht(n, t.memoizedState) || (Ml = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function ed(l, t, e) {
    var a = w, u = Al(), n = F;
    if (n) {
      if (e === void 0) throw Error(g(407));
      e = e();
    } else e = t();
    var i = !ht(
      (gl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Ml = !0), u = u.queue, $c(nd.bind(null, a, u, l), [
      l
    ]), l = u.getSnapshot !== t || i || Dl !== null && (Dl.memoizedState.tag & 1) !== 0, La(
      l ? 9 : 8,
      { destroy: void 0 },
      ud.bind(null, a, u, e, t),
      null
    ), l) {
      if (a.flags |= 2048, pl === null) throw Error(g(349));
      n || (re & 127) !== 0 || ad(a, t, e);
    }
    return e;
  }
  function ad(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = w.updateQueue, t === null ? (t = wn(), w.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function ud(l, t, e, a) {
    t.value = e, t.getSnapshot = a, id(t) && cd(l);
  }
  function nd(l, t, e) {
    return e(function() {
      id(t) && cd(l);
    });
  }
  function id(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !ht(l, e);
    } catch {
      return !0;
    }
  }
  function cd(l) {
    var t = ta(l, 2);
    t !== null && ct(t, l, 2);
  }
  function wc(l) {
    var t = Pl();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), ra) {
        Te(!0);
        try {
          e();
        } finally {
          Te(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: he,
      lastRenderedState: l
    }, t;
  }
  function fd(l, t, e, a) {
    return l.baseState = e, Zc(
      l,
      gl,
      typeof a == "function" ? a : he
    );
  }
  function jv(l, t, e, a, u) {
    if (Wn(l)) throw Error(g(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      U.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, sd(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function sd(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = U.T, i = {};
      i.types = n !== null ? n.types : null, U.T = i;
      try {
        var c = e(u, a), s = U.S;
        s !== null && s(i, c), od(l, t, c);
      } catch (m) {
        Jc(l, t, m);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), U.T = n;
      }
    } else
      try {
        n = e(u, a), od(l, t, n);
      } catch (m) {
        Jc(l, t, m);
      }
  }
  function od(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        dd(l, t, a);
      },
      function(a) {
        return Jc(l, t, a);
      }
    ) : dd(l, t, e);
  }
  function dd(l, t, e) {
    t.status = "fulfilled", t.value = e, rd(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, sd(l, e)));
  }
  function Jc(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, rd(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function rd(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function hd(l, t) {
    return t;
  }
  function md(l, t) {
    if (F) {
      var e = pl.formState;
      if (e !== null) {
        l: {
          var a = w;
          if (F) {
            if (El) {
              t: {
                for (var u = El, n = At; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Dt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                El = Dt(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            ze(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = Pl(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: hd,
      lastRenderedState: t
    }, e.queue = a, e = Rd.bind(
      null,
      w,
      a
    ), a.dispatch = e, a = wc(!1), n = Pc.bind(
      null,
      w,
      !1,
      a.queue
    ), a = Pl(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = jv.bind(
      null,
      w,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function vd(l) {
    var t = Al();
    return yd(t, gl, l);
  }
  function yd(l, t, e) {
    if (t = Zc(
      l,
      t,
      hd
    )[0], l = $n(he)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Bu(t);
      } catch (i) {
        throw i === Ya ? Yn : i;
      }
    else a = t;
    t = Al();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (w.flags |= 2048, La(
      9,
      { destroy: void 0 },
      Av.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Av(l, t) {
    l.action = t;
  }
  function gd(l) {
    var t = Al(), e = gl;
    if (e !== null)
      return yd(t, e, l);
    Al(), t = t.memoizedState, e = Al();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function La(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = w.updateQueue, t === null && (t = wn(), w.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function Sd() {
    return Al().memoizedState;
  }
  function Fn(l, t, e, a) {
    var u = Pl();
    w.flags |= l, u.memoizedState = La(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function kn(l, t, e, a) {
    var u = Al();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    gl !== null && a !== null && Yc(a, gl.memoizedState.deps) ? u.memoizedState = La(t, n, e, a) : (w.flags |= l, u.memoizedState = La(
      1 | t,
      n,
      e,
      a
    ));
  }
  function bd(l, t) {
    Fn(8390656, 8, l, t);
  }
  function $c(l, t) {
    kn(2048, 8, l, t);
  }
  function Cv(l) {
    w.flags |= 4;
    var t = w.updateQueue;
    if (t === null)
      t = wn(), w.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function pd(l) {
    var t = Al().memoizedState;
    return Cv({ ref: t, nextImpl: l }), function() {
      if ((dl & 2) !== 0) throw Error(g(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Td(l, t) {
    return kn(4, 2, l, t);
  }
  function Ed(l, t) {
    return kn(4, 4, l, t);
  }
  function Nd(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function xd(l, t, e) {
    e = e != null ? e.concat([l]) : null, kn(4, 4, Nd.bind(null, t, l), e);
  }
  function Fc() {
  }
  function _d(l, t) {
    var e = Al();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && Yc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function zd(l, t) {
    var e = Al();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && Yc(t, a[1]))
      return a[0];
    if (a = l(), ra) {
      Te(!0);
      try {
        l();
      } finally {
        Te(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function kc(l, t, e) {
    return e === void 0 || (re & 1073741824) !== 0 && (P & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = Br(), w.lanes |= l, Ye |= l, e);
  }
  function Od(l, t, e, a) {
    return ht(e, t) ? e : Me.current !== null ? (l = kc(l, e, a), ht(l, t) || (Ml = !0), l) : (re & 106) === 0 || (re & 1073741824) !== 0 && (P & 261930) === 0 ? (Ml = !0, l.memoizedState = e) : (l = Br(), w.lanes |= l, Ye |= l, t);
  }
  function jd(l, t, e, a, u) {
    var n = Z.p;
    Z.p = n !== 0 && 8 > n ? n : 8;
    var i = U.T, c = {};
    c.types = i !== null ? i.types : null, U.T = c, Pc(l, !1, t, e);
    try {
      var s = u(), m = U.S;
      if (m !== null && m(c, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var S = _v(
          s,
          a
        );
        qu(
          l,
          t,
          S,
          St(l)
        );
      } else
        qu(
          l,
          t,
          a,
          St(l)
        );
    } catch (E) {
      qu(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: E },
        St()
      );
    } finally {
      Z.p = n, i !== null && c.types !== null && (i.types = c.types), U.T = i;
    }
  }
  function Dv() {
  }
  function Wc(l, t, e, a) {
    if (l.tag !== 5) throw Error(g(476));
    var u = Ad(l).queue;
    jd(
      l,
      u,
      t,
      ee,
      e === null ? Dv : function() {
        return Cd(l), e(a);
      }
    );
  }
  function Ad(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ee,
      baseState: ee,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: ee
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: he,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Cd(l) {
    var t = Ad(l);
    t.next === null && (t = l.alternate.memoizedState), qu(
      l,
      t.next.queue,
      {},
      St()
    );
  }
  function Ic() {
    return Zl(cu);
  }
  function Dd() {
    return Al().memoizedState;
  }
  function Md() {
    return Al().memoizedState;
  }
  function Mv(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = St();
          l = Ce(e);
          var a = De(t, l, e);
          a !== null && (ct(a, t, e), Du(a, t, e)), t = { cache: zc() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Rv(l, t, e) {
    var a = St();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Wn(l) ? Ud(t, e) : (e = gc(l, t, e, a), e !== null && (ct(e, l, a), Hd(e, t, a)));
  }
  function Rd(l, t, e) {
    var a = St();
    qu(l, t, e, a);
  }
  function qu(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Wn(l)) Ud(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, ht(c, i))
            return jn(l, t, u, 0), pl === null && On(), !1;
        } catch {
        } finally {
        }
      if (e = gc(l, t, u, a), e !== null)
        return ct(e, l, a), Hd(e, t, a), !0;
    }
    return !1;
  }
  function Pc(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: Zf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Wn(l)) {
      if (t) throw Error(g(479));
    } else
      t = gc(
        l,
        e,
        a,
        2
      ), t !== null && ct(t, l, 2);
  }
  function Wn(l) {
    var t = l.alternate;
    return l === w || t !== null && t === w;
  }
  function Ud(l, t) {
    Qa = Zn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Hd(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Hs(l, e);
    }
  }
  var In = {
    readContext: Zl,
    use: Jn,
    useCallback: Ol,
    useContext: Ol,
    useEffect: Ol,
    useImperativeHandle: Ol,
    useLayoutEffect: Ol,
    useInsertionEffect: Ol,
    useMemo: Ol,
    useReducer: Ol,
    useRef: Ol,
    useState: Ol,
    useDebugValue: Ol,
    useDeferredValue: Ol,
    useTransition: Ol,
    useSyncExternalStore: Ol,
    useId: Ol,
    useHostTransitionStatus: Ol,
    useFormState: Ol,
    useActionState: Ol,
    useOptimistic: Ol,
    useMemoCache: Ol,
    useCacheRefresh: Ol,
    useEffectEvent: Ol
  }, Bd = {
    readContext: Zl,
    use: Jn,
    useCallback: function(l, t) {
      return Pl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Zl,
    useEffect: bd,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, Fn(
        4194308,
        4,
        Nd.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return Fn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      Fn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = Pl();
      t = t === void 0 ? null : t;
      var a = l();
      if (ra) {
        Te(!0);
        try {
          l();
        } finally {
          Te(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = Pl();
      if (e !== void 0) {
        var u = e(t);
        if (ra) {
          Te(!0);
          try {
            e(t);
          } finally {
            Te(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = Rv.bind(
        null,
        w,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = Pl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = wc(l);
      var t = l.queue, e = Rd.bind(null, w, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: Fc,
    useDeferredValue: function(l, t) {
      var e = Pl();
      return kc(e, l, t);
    },
    useTransition: function() {
      var l = wc(!1);
      return l = jd.bind(
        null,
        w,
        l.queue,
        !0,
        !1
      ), Pl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = w, u = Pl();
      if (F) {
        if (e === void 0)
          throw Error(g(407));
        e = e();
      } else {
        if (e = t(), pl === null)
          throw Error(g(349));
        (P & 127) !== 0 || ad(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, bd(nd.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, La(
        9,
        { destroy: void 0 },
        ud.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = Pl(), t = pl.identifierPrefix;
      if (F) {
        var e = Kt, a = Zt;
        e = (a & ~(1 << 32 - dt(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = Kn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = zv++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: Ic,
    useFormState: md,
    useActionState: md,
    useOptimistic: function(l) {
      var t = Pl();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = Pc.bind(
        null,
        w,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: Vc,
    useCacheRefresh: function() {
      return Pl().memoizedState = Mv.bind(
        null,
        w
      );
    },
    useEffectEvent: function(l) {
      var t = Pl(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((dl & 2) !== 0)
          throw Error(g(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, qd = {
    readContext: Zl,
    use: Jn,
    useCallback: _d,
    useContext: Zl,
    useEffect: $c,
    useImperativeHandle: xd,
    useInsertionEffect: Td,
    useLayoutEffect: Ed,
    useMemo: zd,
    useReducer: $n,
    useRef: Sd,
    useState: function() {
      return $n(he);
    },
    useDebugValue: Fc,
    useDeferredValue: function(l, t) {
      var e = Al();
      return Od(
        e,
        gl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = $n(he)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Bu(l),
        t
      ];
    },
    useSyncExternalStore: ed,
    useId: Dd,
    useHostTransitionStatus: Ic,
    useFormState: vd,
    useActionState: vd,
    useOptimistic: function(l, t) {
      var e = Al();
      return fd(e, gl, l, t);
    },
    useMemoCache: Vc,
    useCacheRefresh: Md,
    useEffectEvent: pd
  }, Uv = {
    readContext: Zl,
    use: Jn,
    useCallback: _d,
    useContext: Zl,
    useEffect: $c,
    useImperativeHandle: xd,
    useInsertionEffect: Td,
    useLayoutEffect: Ed,
    useMemo: zd,
    useReducer: Kc,
    useRef: Sd,
    useState: function() {
      return Kc(he);
    },
    useDebugValue: Fc,
    useDeferredValue: function(l, t) {
      var e = Al();
      return gl === null ? kc(e, l, t) : Od(
        e,
        gl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = Kc(he)[0], t = Al().memoizedState;
      return [
        typeof l == "boolean" ? l : Bu(l),
        t
      ];
    },
    useSyncExternalStore: ed,
    useId: Dd,
    useHostTransitionStatus: Ic,
    useFormState: gd,
    useActionState: gd,
    useOptimistic: function(l, t) {
      var e = Al();
      return gl !== null ? fd(e, gl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: Vc,
    useCacheRefresh: Md,
    useEffectEvent: pd
  };
  function lf(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : $({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var tf = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = St(), u = Ce(a);
      u.payload = t, e != null && (u.callback = e), t = De(l, u, a), t !== null && (ct(t, l, a), Du(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = St(), u = Ce(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = De(l, u, a), t !== null && (ct(t, l, a), Du(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = St(), a = Ce(e);
      a.tag = 2, t != null && (a.callback = t), t = De(l, a, e), t !== null && (ct(t, l, e), Du(t, l, e));
    }
  };
  function Yd(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Nu(e, a) || !Nu(u, n) : !0;
  }
  function Gd(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && tf.enqueueReplaceState(t, t.state, null);
  }
  function ha(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = $({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Qd(l) {
    zn(l);
  }
  function Xd(l) {
    console.error(l);
  }
  function Ld(l) {
    zn(l);
  }
  function Pn(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Vd(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function ef(l, t, e) {
    return e = Ce(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      Pn(l, t);
    }, e;
  }
  function Zd(l) {
    return l = Ce(l), l.tag = 3, l;
  }
  function Kd(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Vd(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Vd(t, e, a), typeof u != "function" && (Ge === null ? Ge = /* @__PURE__ */ new Set([this]) : Ge.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Hv(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && na(
        t,
        e,
        u,
        !0
      ), e = Kl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return Wl === null ? pi() : e.alternate === null && jl === 0 && (jl = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === Gn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Xf(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === Gn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Xf(l, a, u)), !1;
        }
        throw Error(g(435, e.tag));
      }
      return Xf(l, a, u), pi(), !1;
    }
    if (F)
      return t = Kl.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Ec && (l = Error(g(422), { cause: a }), zu(zt(l, e)))) : (a !== Ec && (t = Error(g(423), {
        cause: a
      }), zu(
        zt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = zt(a, e), u = ef(
        l.stateNode,
        a,
        u
      ), Mc(l, u), jl !== 4 && (jl = 2)), !1;
    var n = Error(g(520), { cause: a });
    if (n = zt(n, e), Ku === null ? Ku = [n] : Ku.push(n), jl !== 4 && (jl = 2), t === null) return !0;
    a = zt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = ef(e.stateNode, a, l), Mc(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (Ge === null || !Ge.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Zd(u), Kd(
              u,
              l,
              e,
              a
            ), Mc(e, u), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var af = Error(g(461)), Ml = !1;
  function Ul(l, t, e, a) {
    t.child = l === null ? Fo(t, null, e, a) : da(
      t,
      l.child,
      e,
      a
    );
  }
  function wd(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return ia(t), a = Gc(
      l,
      t,
      e,
      i,
      n,
      u
    ), c = Qc(), l !== null && !Ml ? (Xc(l, t, u), me(l, t, u)) : (F && c && Mn(t), t.flags |= 1, Ul(l, t, a, u), t.child);
  }
  function Jd(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Sc(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, $d(
        l,
        t,
        n,
        a,
        u
      )) : (l = Cn(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !rf(l, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Nu, e(i, a) && l.ref === t.ref)
        return me(l, t, u);
    }
    return t.flags |= 1, l = fe(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function $d(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Nu(n, a) && l.ref === t.ref)
        if (Ml = !1, t.pendingProps = a = n, rf(l, u))
          (l.flags & 131072) !== 0 && (Ml = !0);
        else
          return t.lanes = l.lanes, me(l, t, u);
    }
    return uf(
      l,
      t,
      e,
      a,
      u
    );
  }
  function Fd(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return kd(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && qn(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Io(t, n) : Uc(), Po(t);
      else
        return a = t.lanes = 536870912, kd(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (qn(t, n.cachePool), Io(t, n), Ue(), t.memoizedState = null) : (l !== null && qn(t, null), Uc(), Ue());
    return Ul(l, t, u, e), t.child;
  }
  function Yu(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function kd(l, t, e, a, u) {
    var n = jc();
    return n = n === null ? null : { parent: Cl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && qn(t, null), Uc(), Po(t), l !== null && na(l, t, a, !0), t.childLanes = u, null;
  }
  function li(l, t) {
    return t = ti(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Wd(l, t, e) {
    return da(t, l.child, null, e), l = li(t, t.pendingProps), l.flags |= 2, mt(t), t.memoizedState = null, l;
  }
  function Bv(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (F) {
        if (a.mode === "hidden")
          return l = li(t, a), t.lanes = 536870912, l.memoizedState = { baseLanes: 0, cachePool: null }, Yu(null, l);
        if (Bc(t), (l = El) ? (l = Nh(
          l,
          At
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: xe !== null ? { id: Zt, overflow: Kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Uo(l), e.return = t, t.child = e, ql = t, El = null)) : l = null, l === null) throw ze(t);
        return t.lanes = 536870912, null;
      }
      return li(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (Bc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Wd(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(g(558));
      else if (Ml || na(l, t, e, !1), u = (e & l.childLanes) !== 0, Ml || u) {
        if (Me.current === null) {
          if (a = pl, a !== null && (i = Bs(a, e), i !== 0 && i !== n.retryLane))
            throw n.retryLane = i, ta(l, i), ct(a, l, i), af;
          pi();
        }
        t = Wd(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, El = Dt(i.nextSibling), ql = t, F = !0, _e = null, At = !1, l !== null && qo(t, l), t = li(t, a), t.flags |= 134221824;
      return t;
    }
    return l = fe(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function Va(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(g(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function uf(l, t, e, a, u) {
    return ia(t), e = Gc(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = Qc(), l !== null && !Ml ? (Xc(l, t, u), me(l, t, u)) : (F && a && Mn(t), t.flags |= 1, Ul(l, t, e, u), t.child);
  }
  function Id(l, t, e, a, u, n) {
    return ia(t), t.updateQueue = null, e = td(
      t,
      a,
      e,
      u
    ), ld(l), a = Qc(), l !== null && !Ml ? (Xc(l, t, n), me(l, t, n)) : (F && a && Mn(t), t.flags |= 1, Ul(l, t, e, n), t.child);
  }
  function Pd(l, t, e, a, u) {
    if (ia(t), t.stateNode === null) {
      var n = Ra, i = e.contextType;
      typeof i == "object" && i !== null && (n = Zl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = tf, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, Cc(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Zl(i) : Ra, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (lf(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && tf.enqueueReplaceState(n, n.state, null), Ru(t, a, n, u), Mu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, s = ha(e, c);
      n.props = s;
      var m = n.context, S = e.contextType;
      i = Ra, typeof S == "object" && S !== null && (i = Zl(S));
      var E = e.getDerivedStateFromProps;
      S = typeof E == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, S || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || m !== i) && Gd(
        t,
        n,
        a,
        i
      ), Ae = !1;
      var r = t.memoizedState;
      n.state = r, Ru(t, a, n, u), Mu(), m = t.memoizedState, c || r !== m || Ae ? (typeof E == "function" && (lf(
        t,
        e,
        E,
        a
      ), m = t.memoizedState), (s = Ae || Yd(
        t,
        e,
        s,
        a,
        r,
        m,
        i
      )) ? (S || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = m), n.props = a, n.state = m, n.context = i, a = s) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Dc(l, t), i = t.memoizedProps, S = ha(e, i), n.props = S, E = t.pendingProps, r = n.context, m = e.contextType, s = Ra, typeof m == "object" && m !== null && (s = Zl(m)), c = e.getDerivedStateFromProps, (m = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== E || r !== s) && Gd(
        t,
        n,
        a,
        s
      ), Ae = !1, r = t.memoizedState, n.state = r, Ru(t, a, n, u), Mu();
      var y = t.memoizedState;
      i !== E || r !== y || Ae || l !== null && l.dependencies !== null && Hn(l.dependencies) ? (typeof c == "function" && (lf(
        t,
        e,
        c,
        a
      ), y = t.memoizedState), (S = Ae || Yd(
        t,
        e,
        S,
        a,
        r,
        y,
        s
      ) || l !== null && l.dependencies !== null && Hn(l.dependencies)) ? (m || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, y, s), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        y,
        s
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = y), n.props = a, n.state = y, n.context = s, a = S) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && r === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, Va(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = da(
      t,
      l.child,
      null,
      u
    ), t.child = da(
      t,
      null,
      e,
      u
    )) : Ul(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = me(
      l,
      t,
      u
    ), l;
  }
  function lr(l, t, e, a) {
    return aa(), t.flags |= 256, Ul(l, t, e, a), t.child;
  }
  var nf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function cf(l) {
    return { baseLanes: l, cachePool: Vo() };
  }
  function ff(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= gt), l;
  }
  function tr(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (wl.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (F) {
        if (u ? Re(t) : Ue(), (l = El) ? (l = Nh(
          l,
          At
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: xe !== null ? { id: Zt, overflow: Kt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Uo(l), e.return = t, t.child = e, ql = t, El = null)) : l = null, l === null) throw ze(t);
        return cs(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, u ? (Ue(), u = t.mode, n = ti(
        { mode: "hidden", children: n },
        u
      ), a = ea(
        a,
        u,
        e,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = cf(e), a.childLanes = ff(
        l,
        i,
        e
      ), t.memoizedState = nf, Yu(null, a)) : (Re(t), sf(t, n));
    }
    var c = l.memoizedState;
    if (c !== null) {
      var s = c.dehydrated;
      if (s !== null)
        return qv(
          l,
          t,
          n,
          i,
          a,
          s,
          c,
          e
        );
    }
    return u ? (Ue(), u = a.fallback, n = t.mode, c = l.child, s = c.sibling, a = fe(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, s !== null ? u = fe(s, u) : (u = ea(
      u,
      n,
      e,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Yu(null, a), a = t.child, u = l.child.memoizedState, u === null ? u = cf(e) : (n = u.cachePool, n !== null ? (c = Cl._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = Vo(), u = {
      baseLanes: u.baseLanes | e,
      cachePool: n
    }), a.memoizedState = u, a.childLanes = ff(
      l,
      i,
      e
    ), t.memoizedState = nf, Yu(l.child, a)) : (Re(t), e = l.child, l = e.sibling, e = fe(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function sf(l, t) {
    return t = ti(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function ti(l, t) {
    return l = at(22, l, null, t), l.lanes = 0, l;
  }
  function ei(l, t, e) {
    return da(t, l.child, null, e), l = sf(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function qv(l, t, e, a, u, n, i, c) {
    if (e)
      return t.flags & 256 ? (Re(t), t.flags &= -257, ei(
        l,
        t,
        c
      )) : t.memoizedState !== null ? (Ue(), t.child = l.child, t.flags |= 128, null) : (Ue(), n = u.fallback, i = t.mode, u = ti(
        { mode: "visible", children: u.children },
        i
      ), n = ea(
        n,
        i,
        c,
        null
      ), n.flags |= 2, u.return = t, n.return = t, u.sibling = n, t.child = u, da(t, l.child, null, c), u = t.child, u.memoizedState = cf(c), u.childLanes = ff(
        l,
        a,
        c
      ), t.memoizedState = nf, Yu(null, u));
    if (Re(t), cs(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var s = a.dgst;
      return a = s, a !== "" && (u = Error(g(419)), u.stack = "", u.digest = a, zu({ value: u, source: null, stack: null })), ei(
        l,
        t,
        c
      );
    }
    if (Ml || na(l, t, c, !1), a = (c & l.childLanes) !== 0, Ml || a) {
      if (Me.current !== null)
        return ei(
          l,
          t,
          c
        );
      if (a = pl, a !== null && (u = Bs(
        a,
        c
      ), u !== 0 && u !== i.retryLane))
        throw i.retryLane = u, ta(l, u), ct(a, l, u), af;
      return is(n) || pi(), ei(
        l,
        t,
        c
      );
    }
    return is(n) ? (t.flags |= 192, t.child = l.child, null) : (l = i.treeContext, El = Dt(n.nextSibling), ql = t, F = !0, _e = null, At = !1, l !== null && qo(t, l), t = sf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function er(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Un(l.return, t, e);
  }
  function ar(l) {
    for (var t = null; l !== null; ) {
      var e = l.alternate;
      e !== null && Vn(e) === null && (t = l), l = l.sibling;
    }
    return t;
  }
  function ai(l, t, e, a, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function of(l) {
    var t = l.child;
    for (l.child = null; t !== null; ) {
      var e = t.sibling;
      t.sibling = l.child, l.child = t, t = e;
    }
  }
  function df(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = wl.current;
    if (t.flags & 128)
      return Uu(t, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, Uu(t, i), u === "backwards" && l !== null ? (of(l), Ul(l, t, a, e), of(l)) : Ul(l, t, a, e), a = F ? _u : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && er(l, e, t);
        else if (l.tag === 19)
          er(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "backwards":
        e = ar(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null, of(t)), ai(
          t,
          !0,
          u,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && Vn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        ai(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        ai(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        e = ar(t.child), e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), ai(
          t,
          !1,
          u,
          e,
          n,
          a
        );
    }
    return t.child;
  }
  function ur(l, t, e) {
    var a = t.pendingProps;
    return Oe(t, t.type, a.value), Ul(l, t, a.children, e), t.child;
  }
  function me(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), Ye |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (na(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(g(153));
    if (t.child !== null) {
      for (l = t.child, e = fe(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = fe(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function rf(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && Hn(l)));
  }
  function Yv(l, t, e) {
    switch (t.tag) {
      case 3:
        fn(t, t.stateNode.containerInfo), Oe(t, Cl, l.memoizedState.cache), aa();
        break;
      case 27:
      case 5:
        Yi(t);
        break;
      case 4:
        fn(t, t.stateNode.containerInfo);
        break;
      case 10:
        Oe(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Bc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Re(t), t.flags |= 128, null;
          a = na(
            l,
            t,
            e,
            !1
          );
          var u = t.child.childLanes;
          return a || (e & u) !== 0 ? tr(l, t, e) : (Re(t), l = me(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        }
        Re(t);
        break;
      case 19:
        if (t.flags & 128)
          return df(
            l,
            t,
            e
          );
        if (u = (l.flags & 128) !== 0, a = (e & t.childLanes) !== 0, a || (na(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return df(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Uu(t, wl.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Fd(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        Oe(t, Cl, l.memoizedState.cache);
    }
    return me(l, t, e);
  }
  function nr(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Ml = !0;
      else {
        if (!rf(l, e) && (t.flags & 128) === 0)
          return Ml = !1, Yv(
            l,
            t,
            e
          );
        Ml = (l.flags & 131072) !== 0;
      }
    else
      Ml = !1, F && (t.flags & 1048576) !== 0 && Bo(t, _u, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = sa(t.elementType), t.type = l, typeof l == "function")
            Sc(l) ? (a = ha(l, a), t.tag = 1, t = Pd(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = uf(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === O) {
                t.tag = 11, t = wd(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === bl) {
                t.tag = 14, t = Jd(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === Hl) {
                t.tag = 10, t.type = l, t = ur(
                  null,
                  t,
                  e
                );
                break l;
              }
            }
            throw t = cl(l) || l, Error(g(306, t, ""));
          }
        }
        return t;
      case 0:
        return uf(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = ha(
          a,
          t.pendingProps
        ), Pd(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (fn(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(g(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Dc(l, t), Ru(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, Oe(t, Cl, a), a !== n.cache && _c(
            t,
            [Cl],
            e,
            !0
          ), Mu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = lr(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = zt(
                Error(g(424)),
                t
              ), zu(u), t = lr(
                l,
                t,
                a,
                e
              );
              break l;
            } else {
              switch (l = t.stateNode.containerInfo, l.nodeType) {
                case 9:
                  l = l.body;
                  break;
                default:
                  l = l.nodeName === "HTML" ? l.ownerDocument.body : l;
              }
              for (El = Dt(l.firstChild), ql = t, F = !0, _e = null, At = !0, e = Fo(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
            }
          else {
            if (aa(), a === u) {
              t = me(
                l,
                t,
                e
              );
              break l;
            }
            Ul(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Va(l, t), l === null ? (e = Ch(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : F || (t.stateNode = sh(
          t.type,
          t.pendingProps,
          be.current,
          t
        )) : t.memoizedState = Ch(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Yi(t), l === null && F && (a = t.stateNode = zh(
          t.type,
          t.pendingProps,
          be.current
        ), ql = t, At = !0, u = El, Le(t.type) ? (fs = u, El = Dt(a.firstChild)) : El = u), Ul(
          l,
          t,
          t.pendingProps.children,
          e
        ), Va(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && F && ((u = a = El) && (a = M0(
          a,
          t.type,
          t.pendingProps,
          At
        ), a !== null ? (t.stateNode = a, ql = t, El = Dt(a.firstChild), At = !1, u = !0) : u = !1), u || ze(t)), Yi(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, Pf(u, n) ? a = null : i !== null && Pf(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = Gc(
          l,
          t,
          Ov,
          null,
          null,
          e
        ), cu._currentValue = u), Va(l, t), Ul(l, t, a, e), t.child;
      case 6:
        return l === null && F && ((l = e = El) && (e = R0(
          e,
          t.pendingProps,
          At
        ), e !== null ? (t.stateNode = e, ql = t, El = null, l = !0) : l = !1), l || ze(t)), null;
      case 13:
        return tr(l, t, e);
      case 4:
        return fn(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = da(
          t,
          null,
          a,
          e
        ) : Ul(l, t, a, e), t.child;
      case 11:
        return wd(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return a = t.pendingProps, Va(l, t), Ul(l, t, a, e), t.child;
      case 8:
        return Ul(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return Ul(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return ur(l, t, e);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, ia(t), u = Zl(u), a = a(u), t.flags |= 1, Ul(l, t, a, e), t.child;
      case 14:
        return Jd(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return $d(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return df(l, t, e);
      case 31:
        return Bv(l, t, e);
      case 22:
        return Fd(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return ia(t), a = Zl(Cl), l === null ? (u = jc(), u === null && (u = pl, n = zc(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, Cc(t), Oe(t, Cl, u)) : ((l.lanes & e) !== 0 && (Dc(l, t), Ru(t, null, null, e), Mu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Oe(t, Cl, a)) : (a = n.cache, Oe(t, Cl, a), a !== u.cache && _c(
          t,
          [Cl],
          e,
          !0
        ))), Ul(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= l === null ? 18882560 : 18874368 : F && Mn(t), l !== null && l.memoizedProps.name !== a.name ? t.flags |= 4194816 : Va(l, t), Ul(l, t, a.children, e), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(g(156, t.tag));
  }
  function ve(l) {
    l.flags |= 4;
  }
  function hf(l, t, e, a, u) {
    var n;
    if ((n = (l.mode & 32) !== 0) && (n = e === null ? Uh(t, a) : Uh(t, a) && (a.src !== e.src || a.srcSet !== e.srcSet)), n) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Qr()) l.flags |= 8192;
        else
          throw oa = Gn, Ac;
    } else l.flags &= -16777217;
  }
  function ir(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !Hh(t))
      if (Qr()) l.flags |= 8192;
      else
        throw oa = Gn, Ac;
  }
  function ui(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Rs() : 536870912, l.lanes |= t, $a |= t);
  }
  function Gu(l, t) {
    if (!F)
      switch (l.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = l.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = l.tail, e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
      }
  }
  function Nl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Gv(l, t, e) {
    var a = t.pendingProps;
    switch (Tc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Nl(t), null;
      case 1:
        return Nl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), de(Cl), pa(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (Ba(t) ? ve(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nc())), Nl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (ve(t), n !== null ? (Nl(t), ir(t, n)) : (Nl(t), hf(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (ve(t), Nl(t), ir(t, n)) : (Nl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && ve(t), Nl(t), hf(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (sn(t), e = be.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ve(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(g(166));
            return Nl(t), t.subtreeFlags &= -33554433, null;
          }
          l = Lt.current, Ba(t) ? Yo(t) : (l = zh(u, a, e), t.stateNode = l, ve(t));
        }
        return Nl(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (sn(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && ve(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(g(166));
            return Nl(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = Lt.current, Ba(t))
            Yo(t);
          else {
            var i = ku(
              be.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[Vl] = t, n[et] = a;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch ($l(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && ve(t);
          }
        }
        return Nl(t), t.subtreeFlags &= -33554433, hf(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && ve(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(g(166));
          if (l = be.current, Ba(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = ql, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Vl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || nh(l.nodeValue, e)), l || ze(t, !0);
          } else
            l = ku(l).createTextNode(
              a
            ), l[Vl] = t, t.stateNode = l;
        }
        return Nl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = Ba(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(g(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(g(557));
              l[Vl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Nl(t), l = !1;
          } else
            e = Nc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (mt(t), t) : (mt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(g(558));
        }
        return Nl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = Ba(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(g(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(g(317));
              u[Vl] = t;
            } else
              aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Nl(t), u = !1;
          } else
            u = Nc(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (mt(t), t) : (mt(t), null);
        }
        return mt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), ui(t, t.updateQueue), Nl(t), null);
      case 4:
        return pa(), l === null && $f(t.stateNode.containerInfo), t.flags |= 67108864, Nl(t), null;
      case 10:
        return de(t.type), Nl(t), null;
      case 19:
        if (qc(t), a = t.memoizedState, a === null) return Nl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) Gu(a, !1);
          else {
            if (jl !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = Vn(l), n !== null) {
                  for (t.flags |= 128, Gu(a, !1), l = n.updateQueue, t.updateQueue = l, ui(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Ro(e, l), e = e.sibling;
                  return Uu(
                    t,
                    wl.current & 1 | 2
                  ), F && se(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && st() > yi && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = Vn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, ui(t, l), Gu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !F)
                return Nl(t), null;
            } else
              2 * st() - a.renderingStartTime > yi && e !== 536870912 && (t.flags |= 128, u = !0, Gu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        if (a.tail !== null) {
          l = a.tail;
          l: {
            for (e = l; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break l;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return a.rendering = l, a.tail = l.sibling, a.renderingStartTime = st(), l.sibling = null, n = wl.current, n = u ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !e || F ? Uu(t, n) : (e = n, Tl(Kl, t), Tl(wl, e), Wl === null && (Wl = t)), F && se(t, a.treeForkCount), l;
        }
        return Nl(t), null;
      case 22:
      case 23:
        return mt(t), Hc(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Nl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Nl(t), e = t.updateQueue, e !== null && ui(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && Ll(fa), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), de(Cl), Nl(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Nl(t), null;
    }
    throw Error(g(156, t.tag));
  }
  function Qv(l, t) {
    switch (Tc(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return de(Cl), pa(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return sn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (mt(t), t.alternate === null)
            throw Error(g(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (mt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(g(340));
          aa();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return qc(t), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null), t.flags |= 4, t) : null;
      case 4:
        return pa(), null;
      case 10:
        return de(t.type), null;
      case 22:
      case 23:
        return mt(t), Hc(), l !== null && Ll(fa), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return de(Cl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cr(l, t) {
    switch (Tc(t), t.tag) {
      case 3:
        de(Cl), pa();
        break;
      case 26:
      case 27:
      case 5:
        sn(t);
        break;
      case 4:
        pa();
        break;
      case 31:
        t.memoizedState !== null && mt(t);
        break;
      case 13:
        mt(t);
        break;
      case 19:
        qc(t);
        break;
      case 10:
        de(t.type);
        break;
      case 22:
      case 23:
        mt(t), Hc(), l !== null && Ll(fa);
        break;
      case 24:
        de(Cl);
    }
  }
  function Qu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (c) {
      vl(t, t.return, c);
    }
  }
  function He(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = t;
              var s = e, m = c;
              try {
                m();
              } catch (S) {
                vl(
                  u,
                  s,
                  S
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (S) {
      vl(t, t.return, S);
    }
  }
  function fr(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        Wo(t, e);
      } catch (a) {
        vl(l, l.return, a);
      }
    }
  }
  function sr(l, t, e) {
    e.props = ha(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      vl(l, t, a);
    }
  }
  function wt(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            var u = l.stateNode, n = ie(l.memoizedProps, u);
            (u.ref === null || u.ref.name !== n) && (u.ref = yh(n)), a = u.ref;
            break;
          case 7:
            if (l.stateNode === null) {
              var i = new bt(l);
              p(
                l.child,
                !1,
                C0,
                i,
                void 0,
                void 0
              ), l.stateNode = i;
            }
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (c) {
      vl(l, t, c);
    }
  }
  function Jl(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          vl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          vl(l, t, u);
        }
      else e.current = null;
  }
  function ni(l, t) {
    if ((l.tag === 5 || l.tag === 27 || l.tag === 6) && l.alternate === null && t !== null)
      for (var e = 0; e < t.length; e++)
        Eh(
          l.stateNode,
          t[e]
        );
  }
  function or(l) {
    for (var t = l.return; t !== null && (vf(t) && Eh(l.stateNode, t.stateNode), !mf(t)); )
      t = t.return;
  }
  function Xu(l) {
    for (var t = l.return; t !== null && (vf(t) && D0(l.stateNode, t.stateNode), !mf(t)); )
      t = t.return;
  }
  function mf(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 27;
  }
  function vf(l) {
    return l && l.tag === 7 && l.stateNode !== null;
  }
  function yf(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      vl(l, l.return, u);
    }
  }
  function gf(l, t, e) {
    try {
      var a = l.stateNode;
      r0(a, l.type, e, t), a[et] = t;
    } catch (u) {
      vl(l, l.return, u);
    }
  }
  function dr(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && Le(l.type) || l.tag === 4;
  }
  function Sf(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || dr(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && Le(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function bf(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(u, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(u), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Vt)), ni(l, a), fl = !0;
    else if (u !== 4 && (u === 27 && (ni(l, a), a = null, Le(l.type) && (e = l.stateNode, t = null)), l = l.child, l !== null))
      for (bf(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        bf(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function ii(l, t, e, a) {
    var u = l.tag;
    if (u === 5 || u === 6)
      u = l.stateNode, t ? e.insertBefore(u, t) : e.appendChild(u), ni(l, a), fl = !0;
    else if (u !== 4 && (u === 27 && (ni(l, a), a = null, Le(l.type) && (e = l.stateNode)), l = l.child, l !== null))
      for (ii(
        l,
        t,
        e,
        a
      ), l = l.sibling; l !== null; )
        ii(
          l,
          t,
          e,
          a
        ), l = l.sibling;
  }
  function rr(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      $l(t, a, e), t[Vl] = l, t[et] = e;
    } catch (n) {
      vl(l, l.return, n);
    }
  }
  var ci = !1, vt = null;
  function hr(l) {
    (l.tag === 30 || (l.subtreeFlags & 33554432) !== 0) && (ci = !0);
  }
  var Jt = null;
  function mr() {
    var l = Jt;
    return Jt = null, l;
  }
  var ut = 0;
  function Za(l, t, e, a, u) {
    return ut = 0, vr(
      l.child,
      t,
      e,
      a,
      u
    );
  }
  function vr(l, t, e, a, u) {
    for (var n = !1; l !== null; ) {
      if (l.tag === 5) {
        var i = l.stateNode;
        if (a !== null) {
          var c = es(i);
          a.push(c), c.view && (n = !0);
        } else
          n || es(i).view && (n = !0);
        ci = !0, mh(
          i,
          ut === 0 ? t : t + "_" + ut,
          e
        ), ut++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && u || vr(
        l.child,
        t,
        e,
        a,
        u
      ) && (n = !0));
      l = l.sibling;
    }
    return n;
  }
  function $t(l, t) {
    for (; l !== null; )
      l.tag === 5 ? vh(l.stateNode, l.memoizedProps) : (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && t || $t(
        l.child,
        t
      )), l = l.sibling;
  }
  function fi(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if ((l.tag !== 22 || l.memoizedState === null) && (fi(l), l.tag === 30 && (l.flags & 18874368) !== 0 && l.stateNode.paired)) {
          var t = l.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(g(544));
          var e = t.name;
          t = ce(t.default, t.share), t !== "none" && (Za(
            l,
            e,
            t,
            null,
            !1
          ) || $t(l.child, !1));
        }
        l = l.sibling;
      }
  }
  function pf(l, t) {
    if (l.tag === 30) {
      var e = l.stateNode, a = l.memoizedProps, u = ie(a, e), n = ce(
        a.default,
        e.paired ? a.share : a.enter
      );
      n !== "none" ? Za(l, u, n, null, !1) ? (fi(l), e.paired || t || Ia(l, a.onEnter)) : $t(l.child, !1) : fi(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        pf(l, t), l = l.sibling;
    else fi(l);
  }
  function Tf(l) {
    if (vt !== null && vt.size !== 0) {
      var t = vt;
      if ((l.subtreeFlags & 18874368) !== 0)
        for (l = l.child; l !== null; ) {
          if (l.tag !== 22 || l.memoizedState === null) {
            if (l.tag === 30 && (l.flags & 18874368) !== 0) {
              var e = l.memoizedProps, a = e.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var n = ce(
                    e.default,
                    e.share
                  );
                  if (n !== "none" && (Za(
                    l,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = l.stateNode, u.paired = n, n.paired = u, Ia(l, e.onShare)) : $t(l.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Tf(l);
          }
          l = l.sibling;
        }
    }
  }
  function Ef(l) {
    if (l.tag === 30) {
      var t = l.memoizedProps, e = ie(t, l.stateNode), a = vt !== null ? vt.get(e) : void 0, u = ce(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Za(l, e, u, null, !1) ? a !== void 0 ? (u = l.stateNode, a.paired = u, u.paired = a, vt.delete(e), Ia(l, t.onShare)) : Ia(l, t.onExit) : $t(l.child, !1)), vt !== null && Tf(l);
    } else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        Ef(l), l = l.sibling;
    else
      vt !== null && Tf(l);
  }
  function yr(l) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var t = l.memoizedProps, e = ie(t, l.stateNode);
        t = ce(t.default, t.update), l.flags &= -5, t !== "none" && Za(
          l,
          e,
          t,
          l.memoizedState = [],
          !1
        );
      } else
        (l.subtreeFlags & 33554432) !== 0 && yr(l);
      l = l.sibling;
    }
  }
  function Nf(l) {
    if ((l.subtreeFlags & 18874368) !== 0)
      for (l = l.child; l !== null; ) {
        if (l.tag !== 22 || l.memoizedState === null) {
          if (l.tag === 30 && (l.flags & 18874368) !== 0) {
            var t = l.stateNode;
            t.paired !== null && (t.paired = null, $t(l.child, !1));
          }
          Nf(l);
        }
        l = l.sibling;
      }
  }
  function si(l) {
    if (l.tag === 30)
      l.stateNode.paired = null, $t(l.child, !1), Nf(l);
    else if ((l.subtreeFlags & 33554432) !== 0)
      for (l = l.child; l !== null; )
        si(l), l = l.sibling;
    else Nf(l);
  }
  function gr(l) {
    for (l = l.child; l !== null; )
      l.tag === 30 ? $t(l.child, !1) : (l.subtreeFlags & 33554432) !== 0 && gr(l), l = l.sibling;
  }
  function xf(l, t, e, a, u, n, i) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (n !== null && ut < n.length) {
          var m = n[ut], S = es(s);
          (m.view || S.view) && (c = !0);
          var E;
          if (E = (l.flags & 4) === 0)
            if (S.clip) E = !0;
            else {
              E = m.rect;
              var r = S.rect;
              E = E.y !== r.y || E.x !== r.x || E.height !== r.height || E.width !== r.width;
            }
          E && (l.flags |= 4), S.abs ? S = !m.abs : (m = m.rect, S = S.rect, S = m.height !== S.height || m.width !== S.width), S && (l.flags |= 32);
        } else l.flags |= 32;
        (l.flags & 4) !== 0 && mh(
          s,
          ut === 0 ? e : e + "_" + ut,
          u
        ), c && (l.flags & 4) !== 0 || (Jt === null && (Jt = []), Jt.push(
          s,
          ut === 0 ? a : a + "_" + ut,
          t.memoizedProps
        )), ut++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i ? l.flags |= t.flags & 32 : xf(
        l,
        t.child,
        e,
        a,
        u,
        n,
        i
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function Sr(l, t) {
    for (l = l.child; l !== null; ) {
      if (l.tag === 30) {
        var e = l.memoizedProps, a = l.stateNode, u = ie(e, a), n = ce(e.default, e.update), i;
        i = l.memoizedState, l.memoizedState = null, a = l;
        var c = l.child;
        ut = 0, u = xf(
          a,
          c,
          u,
          u,
          n,
          i,
          !1
        ), (l.flags & 4) !== 0 && u && Ia(l, e.onUpdate);
      } else
        (l.subtreeFlags & 33554432) !== 0 && Sr(l);
      l = l.sibling;
    }
  }
  var Yl = !1, hl = !1, Ft = !1, _f = !1, br = typeof WeakSet == "function" ? WeakSet : Set, Gl = null, kt = !1, Lu = !1, oi = !1, zf = !1;
  function Xv(l, t, e) {
    if (l = l.containerInfo, Wf = fu, l = No(l), dc(l)) {
      if ("selectionStart" in l)
        var a = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          a = (a = l.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var n = u.anchorOffset, i = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break l;
            }
            var c = 0, s = -1, m = -1, S = 0, E = 0, r = l, y = null;
            t: for (; ; ) {
              for (var z; r !== a || n !== 0 && r.nodeType !== 3 || (s = c + n), r !== i || u !== 0 && r.nodeType !== 3 || (m = c + u), r.nodeType === 3 && (c += r.nodeValue.length), (z = r.firstChild) !== null; )
                y = r, r = z;
              for (; ; ) {
                if (r === l) break t;
                if (y === a && ++S === n && (s = c), y === i && ++E === u && (m = c), (z = r.nextSibling) !== null) break;
                r = y, y = r.parentNode;
              }
              r = z;
            }
            a = s === -1 || m === -1 ? null : { start: s, end: m };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (If = { focusedElem: l, selectionRange: a }, fu = !1, e = (e & 335544064) === e, Gl = t, t = e ? 9270 : 1024; Gl !== null; ) {
      if (l = Gl, e && (a = l.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          e && Ef(a[n]);
      if (l.alternate === null && (l.flags & 2) !== 0)
        e && hr(l), di(e);
      else {
        if (l.tag === 22) {
          if (a = l.alternate, l.memoizedState !== null) {
            a !== null && a.memoizedState === null && e && Ef(a), di(e);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            e && hr(l), di(e);
            continue;
          }
        }
        a = l.child, (l.subtreeFlags & t) !== 0 && a !== null ? (a.return = l, Gl = a) : (e && yr(l), di(e));
      }
    }
    vt = null;
  }
  function di(l) {
    for (; Gl !== null; ) {
      var t = Gl, e = l, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            e = void 0, u = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var i = ha(
                t.type,
                u
              );
              e = n.getSnapshotBeforeUpdate(
                i,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = e;
            } catch (c) {
              vl(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, e = a.nodeType, e === 9)
              ns(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ns(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          e && a !== null && (e = ie(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = ce(u.default, u.update), u !== "none" && Za(
            a,
            e,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(g(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Gl = a;
        break;
      }
      Gl = t.return;
    }
  }
  function pr(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Wt(l, e), a & 4 && Qu(5, e);
        break;
      case 1:
        if (Wt(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              vl(e, e.return, i);
            }
          else {
            var u = ha(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              vl(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && fr(e), a & 512 && wt(e, e.return);
        break;
      case 3:
        if (Wt(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            Wo(l, t);
          } catch (i) {
            vl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && rr(e);
      case 26:
      case 5:
        Wt(l, e), t === null && a & 4 && yf(e), a & 512 && wt(e, e.return);
        break;
      case 12:
        Wt(l, e);
        break;
      case 31:
        Wt(l, e), a & 4 && xr(l, e);
        break;
      case 13:
        Wt(l, e), a & 4 && _r(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = Pv.bind(
          null,
          e
        ), U0(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || Yl, !a) {
          var n = t !== null && t.memoizedState !== null || hl;
          t = Yl, u = hl, Yl = a, (hl = n) && !u ? (a = 2, (e.subtreeFlags & 8772) !== 0 && (a |= 1), qt(
            l,
            e,
            a
          )) : Wt(l, e), Yl = t, hl = u;
        }
        break;
      case 30:
        Wt(l, e), a & 512 && wt(e, e.return);
        break;
      case 7:
        a & 512 && wt(e, e.return);
      default:
        Wt(l, e);
    }
  }
  function Of(l, t) {
    for (l = l.child; l !== null; )
      Tr(l, t), l = l.sibling;
  }
  function Tr(l, t) {
    switch (l.tag) {
      case 5:
      case 26:
        try {
          var e = l.stateNode;
          if (t) {
            var a = e.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = l.stateNode, n = l.memoizedProps.style, i = n != null && n.hasOwnProperty("display") ? n.display : null;
            u.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (s) {
          vl(l, l.return, s);
        }
        jf(l, t);
        break;
      case 6:
        try {
          l.stateNode.nodeValue = t ? "" : l.memoizedProps, fl = !0;
        } catch (s) {
          vl(l, l.return, s);
        }
        break;
      case 18:
        try {
          var c = l.stateNode;
          t ? hh(c, !0) : hh(l.stateNode, !1);
        } catch (s) {
          vl(l, l.return, s);
        }
        break;
      case 22:
      case 23:
        l.memoizedState === null && Of(l, t);
        break;
      default:
        Of(l, t);
    }
  }
  function jf(l, t) {
    if (l.subtreeFlags & 67108864)
      for (l = l.child; l !== null; ) {
        l: {
          var e = l, a = t;
          switch (e.tag) {
            case 4:
              Tr(e, a);
              break l;
            case 22:
              e.memoizedState === null && jf(e, a);
              break l;
            default:
              jf(e, a);
          }
        }
        l = l.sibling;
      }
  }
  function Er(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, Er(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && yn(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var _l = null, nt = !1;
  function Ht(l, t, e) {
    for (e = e.child; e !== null; )
      Nr(l, t, e), e = e.sibling;
  }
  function Nr(l, t, e) {
    if (ot && typeof ot.onCommitFiberUnmount == "function")
      try {
        ot.onCommitFiberUnmount(du, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        hl || Jl(e, t), Ht(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !hl && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        hl || Jl(e, t), Xu(e);
        var a = _l, u = nt;
        Le(e.type) && (_l = e.stateNode, nt = !1), Ht(
          l,
          t,
          e
        ), Oh(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), _l = a, nt = u;
        break;
      case 5:
        hl || Jl(e, t), Xu(e);
      case 6:
        if (e.tag === 6 && Xu(e), a = _l, u = nt, _l = null, Ht(
          l,
          t,
          e
        ), _l = a, nt = u, _l !== null)
          if (nt)
            try {
              (_l.nodeType === 9 ? _l.body : _l.nodeName === "HTML" ? _l.ownerDocument.body : _l).removeChild(e.stateNode), fl = !0;
            } catch (n) {
              vl(
                e,
                t,
                n
              );
            }
          else
            try {
              _l.removeChild(e.stateNode), fl = !0;
            } catch (n) {
              vl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        _l !== null && (nt ? (l = _l, rh(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), su(l)) : rh(_l, e.stateNode));
        break;
      case 4:
        a = _l, u = nt, _l = e.stateNode.containerInfo, nt = !0, Ht(
          l,
          t,
          e
        ), _l = a, nt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        He(2, e, t), hl || He(4, e, t), Ht(
          l,
          t,
          e
        );
        break;
      case 1:
        hl || (Jl(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && sr(
          e,
          t,
          a
        )), Ht(
          l,
          t,
          e
        );
        break;
      case 21:
        Ht(
          l,
          t,
          e
        );
        break;
      case 22:
        hl = (a = hl) || e.memoizedState !== null, Ht(
          l,
          t,
          e
        ), hl = a;
        break;
      case 30:
        Jl(e, t), Ht(
          l,
          t,
          e
        );
        break;
      case 7:
        hl || Jl(e, t), Ht(
          l,
          t,
          e
        );
        break;
      default:
        Ht(
          l,
          t,
          e
        );
    }
  }
  function xr(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        su(l);
      } catch (e) {
        vl(t, t.return, e);
      }
    }
  }
  function _r(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        su(l);
      } catch (e) {
        vl(t, t.return, e);
      }
  }
  function Lv(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new br()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new br()), t;
      default:
        throw Error(g(435, l.tag));
    }
  }
  function ri(l, t) {
    var e = Lv(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = l0.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function lt(l, t, e) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var n = a[u], i = l, c = t, s = c;
        l: for (; s !== null; ) {
          switch (s.tag) {
            case 27:
              if (Le(s.type)) {
                _l = s.stateNode, nt = !1;
                break l;
              }
              break;
            case 5:
              _l = s.stateNode, nt = !1;
              break l;
            case 3:
            case 4:
              _l = s.stateNode.containerInfo, nt = !0;
              break l;
          }
          s = s.return;
        }
        if (_l === null) throw Error(g(160));
        Nr(i, c, n), _l = null, nt = !1, i = n.alternate, i !== null && (i.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        zr(t, l, e), t = t.sibling;
  }
  var Bt = null;
  function zr(l, t, e) {
    var a = l.alternate, u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = l.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var i = a[n];
            i.ref.impl = i.nextImpl;
          }
        lt(t, l, e), tt(l), u & 4 && (He(3, l, l.return), Qu(3, l), He(5, l, l.return));
        break;
      case 1:
        lt(t, l, e), tt(l), u & 512 && (hl || a === null || Jl(a, a.return)), u & 64 && Yl && (l = l.updateQueue, l !== null && (t = l.callbacks, t !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? t : e.concat(t))));
        break;
      case 26:
        if (n = Bt, lt(t, l, e), tt(l), u & 512 && (hl || a === null || Jl(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, e = l.memoizedState, a === null)
            if (e === null)
              if (l.stateNode === null)
                if (Yl)
                  l.stateNode = sh(
                    l.type,
                    l.memoizedProps,
                    t.containerInfo,
                    l
                  );
                else {
                  l: {
                    t = l.type, e = l.memoizedProps, u = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[mu] || a[Vl] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), $l(a, t, e), a[Vl] = l, Bl(a), t = a;
                        break l;
                      case "link":
                        if (n = Rh(
                          "link",
                          "href",
                          u
                        ).get(t + (e.href || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && a.getAttribute("rel") === (e.rel == null ? null : e.rel) && a.getAttribute("title") === (e.title == null ? null : e.title) && a.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), $l(a, t, e), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = Rh(
                          "meta",
                          "content",
                          u
                        ).get(t + (e.content || ""))) {
                          for (i = 0; i < n.length; i++)
                            if (a = n[i], a.getAttribute("content") === (e.content == null ? null : "" + e.content) && a.getAttribute("name") === (e.name == null ? null : e.name) && a.getAttribute("property") === (e.property == null ? null : e.property) && a.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && a.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              n.splice(i, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), $l(a, t, e), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(g(468, t));
                    }
                    a[Vl] = l, Bl(a), t = a;
                  }
                  l.stateNode = t;
                }
              else
                Yl || rs(n, l.type, l.stateNode);
            else
              l.stateNode = Mh(
                n,
                e,
                l.memoizedProps
              );
          else
            u !== e ? (u === null ? (t = a.stateNode, t === null || hl || t.parentNode.removeChild(t)) : u.count--, e === null ? Yl || rs(n, l.type, l.stateNode) : Mh(n, e, l.memoizedProps)) : e === null && l.stateNode !== null && gf(
              l,
              l.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        lt(t, l, e), tt(l), u & 512 && (hl || a === null || Jl(a, a.return)), a !== null && u & 4 && gf(
          l,
          l.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = Ft, Ft = !1, lt(t, l, e), Ft = n, tt(l), u & 512 && (hl || a === null || Jl(a, a.return)), l.flags & 32) {
          t = l.stateNode;
          try {
            za(t, ""), fl = !0;
          } catch (S) {
            vl(l, l.return, S);
          }
        }
        u & 4 && l.stateNode != null && (t = l.memoizedProps, gf(
          l,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (_f = !0);
        break;
      case 6:
        if (lt(t, l, e), tt(l), u & 4) {
          if (l.stateNode === null)
            throw Error(g(162));
          t = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = t, fl = !0;
          } catch (S) {
            vl(l, l.return, S);
          }
        }
        break;
      case 3:
        if (fl = !1, Oi = null, n = Bt, Bt = Wu(t.containerInfo), lt(t, l, e), Bt = n, tt(l), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            su(t.containerInfo);
          } catch (S) {
            vl(l, l.return, S);
          }
        _f && (_f = !1, Or(l)), fl = !1;
        break;
      case 4:
        u = Ft, Ft = Yl, a = ws(), n = Bt, Bt = Wu(
          l.stateNode.containerInfo
        ), lt(t, l, e), tt(l), Bt = n, fl && Lu && (oi = !0), fl = a, Ft = u;
        break;
      case 12:
        lt(t, l, e), tt(l);
        break;
      case 31:
        lt(t, l, e), tt(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, ri(l, t)));
        break;
      case 13:
        lt(t, l, e), tt(l), l.child.flags & 8192 && l.memoizedState !== null != (a !== null && a.memoizedState !== null) && (vi = st()), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, ri(l, t)));
        break;
      case 22:
        n = l.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = Yl, s = hl, m = Ft;
        Yl = c || n, Ft = m || n, hl = s || i, lt(t, l, e), hl = s, Ft = m, Yl = c, tt(l), u & 8192 && (t = l.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || i || Yl || hl || (t = i || hl, e = Yl, a = hl, Yl = n || Yl, hl = t, Be(l, 2), Yl = e, hl = a), !n && Ft || Of(l, n)), u & 4 && (t = l.updateQueue, t !== null && (e = t.retryQueue, e !== null && (t.retryQueue = null, ri(l, e))));
        break;
      case 19:
        lt(t, l, e), tt(l), u & 4 && (t = l.updateQueue, t !== null && (l.updateQueue = null, ri(l, t)));
        break;
      case 30:
        u & 512 && (hl || a === null || Jl(a, a.return)), u = ws(), n = Lu, i = (e & 335544064) === e, c = l.memoizedProps, Lu = i && ce(
          c.default,
          c.update
        ) !== "none", lt(t, l, e), tt(l), i && a !== null && fl && (l.flags |= 4), Lu = n, fl = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (hl || a === null || Jl(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = l);
      default:
        lt(t, l, e), tt(l);
    }
  }
  function tt(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (dr(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = l.return; u !== null; ) {
          if (vf(u)) {
            var n = u.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (mf(u)) break;
          u = u.return;
        }
        var i = a;
        if (e == null) throw Error(g(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode, s = Sf(l);
            ii(
              l,
              s,
              c,
              i
            );
            break;
          case 5:
            var m = e.stateNode;
            e.flags & 32 && (za(m, ""), e.flags &= -33);
            var S = Sf(l);
            ii(
              l,
              S,
              m,
              i
            );
            break;
          case 3:
          case 4:
            var E = e.stateNode.containerInfo, r = Sf(l);
            bf(
              l,
              r,
              E,
              i
            );
            break;
          default:
            throw Error(g(161));
        }
      } catch (y) {
        vl(l, l.return, y);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function Or(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        Or(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fu = !0, t.reset(), fu = !1), l = l.sibling;
      }
  }
  function Ka(l, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        jr(t, l), t = t.sibling;
    else Sr(t);
  }
  function jr(l, t) {
    var e = l.alternate;
    if (e === null) pf(l, !1);
    else
      switch (l.tag) {
        case 3:
          if (zf = kt = !1, mr(), Ka(t, l), !kt && !oi) {
            if (l = Jt, l !== null)
              for (var a = 0; a < l.length; a += 3) {
                e = l[a];
                var u = l[a + 1];
                vh(e, l[a + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            l = t.containerInfo, l = l.nodeType === 9 ? l.documentElement : l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "" && (l.style.viewTransitionName = "none", l.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), l.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), zf = !0;
          }
          Jt = null;
          break;
        case 5:
          Ka(t, l);
          break;
        case 4:
          a = kt, kt = !1, Ka(t, l), kt && (oi = !0), kt = a;
          break;
        case 22:
          l.memoizedState === null && (e.memoizedState !== null ? pf(l, !1) : Ka(t, l));
          break;
        case 30:
          a = kt, u = mr(), kt = !1, Ka(t, l), kt && (l.flags |= 4);
          var n = l.memoizedProps, i = l.stateNode;
          t = ie(n, i), i = ie(e.memoizedProps, i);
          var c = ce(n.default, n.update);
          c === "none" ? t = !1 : (n = e.memoizedState, e.memoizedState = null, e = l.child, ut = 0, t = xf(
            l,
            e,
            t,
            i,
            c,
            n,
            !0
          ), ut !== (n === null ? 0 : n.length) && (l.flags |= 32)), (l.flags & 4) !== 0 && t ? (Ia(
            l,
            l.memoizedProps.onUpdate
          ), Jt = u) : u !== null && (u.push.apply(u, Jt), Jt = u), kt = (l.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ka(t, l);
      }
  }
  function Wt(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        pr(l, t.alternate, t), t = t.sibling;
  }
  function Be(l, t) {
    for (l = l.child; l !== null; ) {
      var e = l, a = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          He(4, e, e.return), Be(
            e,
            a
          );
          break;
        case 1:
          Jl(e, e.return);
          var u = e.stateNode;
          typeof u.componentWillUnmount == "function" && sr(
            e,
            e.return,
            u
          ), Be(
            e,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Oh(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          Jl(e, e.return), e.tag !== 5 && e.tag !== 27 || Xu(e), Be(
            e,
            a
          );
          break;
        case 6:
          Xu(e);
          break;
        case 26:
          Jl(e, e.return), u = e.stateNode, e.memoizedState !== null || u === null || hl || u.parentNode.removeChild(u), Be(
            e,
            a
          );
          break;
        case 22:
          e.memoizedState === null && Be(
            e,
            a
          );
          break;
        case 30:
          Jl(e, e.return), Be(
            e,
            a
          );
          break;
        case 7:
          Jl(e, e.return);
        default:
          Be(
            e,
            a
          );
      }
      l = l.sibling;
    }
  }
  function qt(l, t, e) {
    for (e = (t.subtreeFlags & 8772) !== 0 ? e : e & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags, c = (e & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          qt(
            u,
            n,
            e
          ), Qu(4, n);
          break;
        case 1:
          if (qt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (S) {
              vl(a, a.return, S);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var s = a.stateNode;
            try {
              var m = u.shared.hiddenCallbacks;
              if (m !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < m.length; u++)
                  ko(m[u], s);
            } catch (S) {
              vl(a, a.return, S);
            }
          }
          c && i & 64 && fr(n), wt(n, n.return);
          break;
        case 27:
          (e & 2) !== 0 && rr(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || or(n), qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && yf(n), wt(n, n.return);
          break;
        case 6:
          or(n);
          break;
        case 26:
          s = n.stateNode, n.memoizedState !== null || s === null || Yl || rs(
            Wu(s.ownerDocument),
            n.type,
            s
          ), qt(
            u,
            n,
            e
          ), c && a === null && i & 4 && yf(n), wt(n, n.return);
          break;
        case 12:
          qt(
            u,
            n,
            e
          );
          break;
        case 31:
          qt(
            u,
            n,
            e
          ), c && i & 4 && xr(u, n);
          break;
        case 13:
          qt(
            u,
            n,
            e
          ), c && i & 4 && _r(u, n);
          break;
        case 22:
          n.memoizedState === null && qt(
            u,
            n,
            e
          ), wt(n, n.return);
          break;
        case 30:
          qt(
            u,
            n,
            e
          ), wt(n, n.return);
          break;
        case 7:
          wt(n, n.return);
        default:
          qt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Af(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && Ou(e));
  }
  function Cf(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && Ou(l));
  }
  function Ct(l, t, e, a) {
    var u = (e & 335544064) === e;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Ar(
          l,
          t,
          e,
          a
        ), t = t.sibling;
    else u && gr(t);
  }
  function Ar(l, t, e, a) {
    var u = (e & 335544064) === e;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && si(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ct(
          l,
          t,
          e,
          a
        ), n & 2048 && Qu(9, t);
        break;
      case 1:
        Ct(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        Ct(
          l,
          t,
          e,
          a
        ), u && zf && (l = l.containerInfo, l = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, l.style.viewTransitionName === "root" && (l.style.viewTransitionName = ""), l = l.ownerDocument.documentElement, l !== null && l.style.viewTransitionName === "none" && (l.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && Ou(n)));
        break;
      case 12:
        if (n & 2048) {
          Ct(
            l,
            t,
            e,
            a
          ), n = t.stateNode;
          try {
            var i = t.memoizedProps, c = i.id, s = i.onPostCommit;
            typeof s == "function" && s(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (m) {
            vl(t, t.return, m);
          }
        } else
          Ct(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        Ct(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        Ct(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        i = t.stateNode, c = t.alternate, t.memoizedState !== null ? (u && c !== null && c.memoizedState === null && si(c), i._visibility & 2 ? Ct(
          l,
          t,
          e,
          a
        ) : Vu(
          l,
          t
        )) : (u && c !== null && c.memoizedState !== null && si(t), i._visibility & 2 ? Ct(
          l,
          t,
          e,
          a
        ) : (i._visibility |= 2, wa(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && Af(c, t);
        break;
      case 24:
        Ct(
          l,
          t,
          e,
          a
        ), n & 2048 && Cf(t.alternate, t);
        break;
      case 30:
        u && (n = t.alternate, n !== null && ($t(n.child, !0), $t(t.child, !0))), Ct(
          l,
          t,
          e,
          a
        );
        break;
      default:
        Ct(
          l,
          t,
          e,
          a
        );
    }
  }
  function wa(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, s = a, m = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          wa(
            n,
            i,
            c,
            s,
            u
          ), Qu(8, i);
          break;
        case 23:
          break;
        case 22:
          var S = i.stateNode;
          i.memoizedState !== null ? S._visibility & 2 ? wa(
            n,
            i,
            c,
            s,
            u
          ) : Vu(
            n,
            i
          ) : (S._visibility |= 2, wa(
            n,
            i,
            c,
            s,
            u
          )), u && m & 2048 && Af(
            i.alternate,
            i
          );
          break;
        case 24:
          wa(
            n,
            i,
            c,
            s,
            u
          ), u && m & 2048 && Cf(i.alternate, i);
          break;
        default:
          wa(
            n,
            i,
            c,
            s,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Vu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Vu(e, a), u & 2048 && Af(
              a.alternate,
              a
            );
            break;
          case 24:
            Vu(e, a), u & 2048 && Cf(a.alternate, a);
            break;
          default:
            Vu(e, a);
        }
        t = t.sibling;
      }
  }
  var ma = 8192;
  function va(l, t, e) {
    if (l.subtreeFlags & ma)
      for (l = l.child; l !== null; )
        Cr(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Cr(l, t, e) {
    switch (l.tag) {
      case 26:
        va(
          l,
          t,
          e
        ), l.flags & ma && (l.memoizedState !== null ? $0(
          e,
          Bt,
          l.memoizedState,
          l.memoizedProps
        ) : (l = l.stateNode, (t & 335544128) === t && qh(e, l)));
        break;
      case 5:
        va(
          l,
          t,
          e
        ), l.flags & ma && (l = l.stateNode, (t & 335544128) === t && qh(e, l));
        break;
      case 3:
      case 4:
        var a = Bt;
        Bt = Wu(l.stateNode.containerInfo), va(
          l,
          t,
          e
        ), Bt = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = ma, ma = 16777216, va(
          l,
          t,
          e
        ), ma = a) : va(
          l,
          t,
          e
        ));
        break;
      case 30:
        if ((l.flags & ma) !== 0 && (a = l.memoizedProps.name, a != null && a !== "auto")) {
          var u = l.stateNode;
          u.paired = null, vt === null && (vt = /* @__PURE__ */ new Map()), vt.set(a, u);
        }
        va(
          l,
          t,
          e
        );
        break;
      default:
        va(
          l,
          t,
          e
        );
    }
  }
  function Dr(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function Zu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Gl = a, Rr(
            a,
            l
          );
        }
      Dr(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Mr(l), l = l.sibling;
  }
  function Mr(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Zu(l), l.flags & 2048 && He(9, l, l.return);
        break;
      case 3:
        Zu(l);
        break;
      case 12:
        Zu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, hi(l)) : Zu(l);
        break;
      default:
        Zu(l);
    }
  }
  function hi(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Gl = a, Rr(
            a,
            l
          );
        }
      Dr(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          He(8, t, t.return), hi(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, hi(t));
          break;
        default:
          hi(t);
      }
      l = l.sibling;
    }
  }
  function Rr(l, t) {
    for (; Gl !== null; ) {
      var e = Gl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          He(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ou(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Gl = a;
      else
        l: for (e = l; Gl !== null; ) {
          a = Gl;
          var u = a.sibling, n = a.return;
          if (Er(a), a === e) {
            Gl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Gl = u;
            break l;
          }
          Gl = n;
        }
    }
  }
  var Vv = {
    getCacheForType: function(l) {
      var t = Zl(Cl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Zl(Cl).controller.signal;
    }
  }, Zv = typeof WeakMap == "function" ? WeakMap : Map, dl = 0, pl = null, W = null, P = 0, ml = 0, yt = null, qe = !1, Ja = !1, Df = !1, ye = 0, jl = 0, Ye = 0, ya = 0, mi = 0, gt = 0, $a = 0, Ku = null, it = null, Mf = !1, vi = 0, Ur = 0, yi = 1 / 0, gi = null, Ge = null, zl = 0, Yt = null, ga = null, It = 0, Rf = 0, Uf = null, Hr = null, Fa = null, ka = null, Wa = null, wu = 0, Si = null;
  function St() {
    return (dl & 2) !== 0 && P !== 0 ? P & -P : U.T !== null ? Zf() : qs();
  }
  function Br() {
    if (gt === 0)
      if ((P & 536870912) === 0 || F) {
        var l = rn;
        rn <<= 1, (rn & 3932160) === 0 && (rn = 262144), gt = l;
      } else gt = 536870912;
    return l = Kl.current, l !== null && (l.flags |= 32), gt;
  }
  function Ia(l, t) {
    if (t != null) {
      var e = l.stateNode, a = e.ref;
      a === null && (a = e.ref = yh(
        ie(l.memoizedProps, e)
      )), ka === null && (ka = []), ka.push(t.bind(null, a));
    }
  }
  function ct(l, t, e) {
    (l === pl && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null) && (Pa(l, 0), Qe(
      l,
      P,
      gt,
      !1
    )), hu(l, e), ((dl & 2) === 0 || l !== pl) && (l === pl && ((dl & 2) === 0 && (ya |= e), jl === 4 && Qe(
      l,
      P,
      gt,
      !1
    )), Pt(l));
  }
  function qr(l, t, e) {
    if ((dl & 6) !== 0) throw Error(g(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || ru(l, t), u = a ? Jv(l, t) : Bf(l, t, !0), n = a;
    do {
      if (u === 0) {
        Ja && !a && Qe(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Kv(e)) {
          u = Bf(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              u = Ku;
              var s = c.current.memoizedState.isDehydrated;
              if (s && (Pa(c, i).flags |= 256), i = Bf(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Df && !s) {
                  c.errorRecoveryDisabledLanes |= n, ya |= n, u = 4;
                  break l;
                }
                n = it, it = u, n !== null && (it === null ? it = n : it.push.apply(
                  it,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Pa(l, 0), Qe(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(g(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Qe(
                a,
                t,
                gt,
                !qe
              );
              break l;
            case 2:
              it = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(g(329));
          }
          if ((t & 62914560) === t && (u = vi + 300 - st(), 10 < u)) {
            if (Qe(
              a,
              t,
              gt,
              !qe
            ), mn(a, 0, !0) !== 0) break l;
            It = t, a.timeoutHandle = ts(
              Yr.bind(
                null,
                a,
                e,
                it,
                gi,
                Mf,
                t,
                gt,
                ya,
                $a,
                qe,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          Yr(
            a,
            e,
            it,
            gi,
            Mf,
            t,
            gt,
            ya,
            $a,
            qe,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Pt(l);
  }
  function Yr(l, t, e, a, u, n, i, c, s, m, S, E, r, y) {
    l.timeoutHandle = -1;
    var z = t.subtreeFlags, M = (n & 335544064) === n;
    if (E = null, (M || z & 8192 || (z & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Vt
    }, vt = null, Cr(
      t,
      n,
      E
    ), M && (z = E, M = l.containerInfo, M = (M.nodeType === 9 ? M : M.ownerDocument).__reactViewTransition, M != null && (z.count++, z.waitingForViewTransition = !0, z = ln.bind(z), M.finished.then(z, z))), z = (n & 62914560) === n ? vi - st() : (n & 4194048) === n ? Ur - st() : 0, z = F0(
      E,
      z
    ), z !== null)) {
      It = n, l.cancelPendingCommit = z(
        wr.bind(
          null,
          l,
          t,
          n,
          e,
          a,
          u,
          i,
          c,
          s,
          m,
          S,
          E,
          null,
          r,
          y
        )
      ), Qe(l, n, i, !m);
      return;
    }
    wr(
      l,
      t,
      n,
      e,
      a,
      u,
      i,
      c,
      s,
      m,
      S,
      E
    );
  }
  function Kv(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!ht(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Qe(l, t, e, a) {
    t = Ms(l, t), t &= ~mi, t &= ~ya, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - dt(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && Us(l, e, t);
  }
  function bi() {
    return (dl & 6) === 0 ? (Ju(0), !1) : !0;
  }
  function Hf() {
    if (W !== null) {
      if (ml === 0)
        var l = W.return;
      else
        l = W, oe = ua = null, Lc(l), Ga = null, Cu = 0, l = W;
      for (; l !== null; )
        cr(l.alternate, l), l = l.return;
      W = null;
    }
  }
  function Pa(l, t) {
    var e = l.timeoutHandle;
    return e !== -1 && (l.timeoutHandle = -1, v0(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), It = 0, Hf(), pl = l, W = e = fe(l.current, null), P = t, ml = 0, yt = null, qe = !1, Ja = ru(l, t), Df = !1, $a = gt = mi = ya = Ye = jl = 0, it = Ku = null, Mf = !1, ye = Ms(l, t), On(), e;
  }
  function Gr(l, t) {
    w = null, U.H = In, t === Ya || t === Yn ? (t = wo(), ml = 3) : t === Ac ? (t = wo(), ml = 4) : ml = t === af ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, yt = t, W === null && (jl = 1, Pn(
      l,
      zt(t, l.current)
    ));
  }
  function Qr() {
    var l = Kl.current;
    return l === null ? !0 : (P & 4194048) === P ? Wl === null : (P & 62914560) === P || (P & 536870912) !== 0 ? l === Wl : !1;
  }
  function Xr() {
    var l = U.H;
    return U.H = In, l === null ? In : l;
  }
  function Lr() {
    var l = U.A;
    return U.A = Vv, l;
  }
  function pi() {
    jl = 4, qe || (P & 4194048) !== P && Kl.current !== null || (Ja = !0), (Ye & 134217727) === 0 && (ya & 134217727) === 0 || pl === null || Qe(
      pl,
      P,
      gt,
      !1
    );
  }
  function Bf(l, t, e) {
    var a = dl;
    dl |= 2;
    var u = Xr(), n = Lr();
    (pl !== l || P !== t) && (gi = null, Pa(l, t)), t = !1;
    var i = jl;
    l: do
      try {
        if (ml !== 0 && W !== null) {
          var c = W, s = yt;
          switch (ml) {
            case 8:
              Hf(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              Kl.current === null && (t = !0);
              var m = ml;
              if (ml = 0, yt = null, lu(l, c, s, m), e && Ja) {
                i = 0;
                break l;
              }
              break;
            default:
              m = ml, ml = 0, yt = null, lu(l, c, s, m);
          }
        }
        wv(), i = jl;
        break;
      } catch (S) {
        Gr(l, S);
      }
    while (!0);
    return t && l.shellSuspendCounter++, oe = ua = null, dl = a, U.H = u, U.A = n, W === null && (pl = null, P = 0, On()), i;
  }
  function wv() {
    for (; W !== null; ) Vr(W);
  }
  function Jv(l, t) {
    var e = dl;
    dl |= 2;
    var a = Xr(), u = Lr();
    pl !== l || P !== t ? (gi = null, yi = st() + 500, Pa(l, t)) : Ja = ru(
      l,
      t
    );
    l: do
      try {
        if (ml !== 0 && W !== null) {
          t = W;
          var n = yt;
          t: switch (ml) {
            case 1:
              ml = 0, yt = null, lu(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Zo(n)) {
                ml = 0, yt = null, Zr(t);
                break;
              }
              t = function() {
                ml !== 2 && ml !== 9 || pl !== l || (ml = 7), Pt(l);
              }, n.then(t, t);
              break l;
            case 3:
              ml = 7;
              break l;
            case 4:
              ml = 5;
              break l;
            case 7:
              Zo(n) ? (ml = 0, yt = null, Zr(t)) : (ml = 0, yt = null, lu(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (W.tag) {
                case 26:
                  i = W.memoizedState;
                case 5:
                case 27:
                  var c = W;
                  if (i ? Hh(i) : c.stateNode.complete) {
                    ml = 0, yt = null;
                    var s = c.sibling;
                    if (s !== null) W = s;
                    else {
                      var m = c.return;
                      m !== null ? (W = m, Ti(m)) : W = null;
                    }
                    break t;
                  }
              }
              ml = 0, yt = null, lu(l, t, n, 5);
              break;
            case 6:
              ml = 0, yt = null, lu(l, t, n, 6);
              break;
            case 8:
              Hf(), jl = 6;
              break l;
            default:
              throw Error(g(462));
          }
        }
        $v();
        break;
      } catch (S) {
        Gr(l, S);
      }
    while (!0);
    return oe = ua = null, U.H = a, U.A = u, dl = e, W !== null ? 0 : (pl = null, P = 0, On(), jl);
  }
  function $v() {
    for (; W !== null && !dm(); )
      Vr(W);
  }
  function Vr(l) {
    var t = nr(l.alternate, l, ye);
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : W = t;
  }
  function Zr(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Id(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          P
        );
        break;
      case 11:
        t = Id(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          P
        );
        break;
      case 5:
        Lc(t);
        var a = t;
        a === ql && (F ? (Rn(a), a.tag === 5 && a.stateNode != null && (El = a.stateNode)) : (Rn(a), F = !0));
      default:
        cr(e, t), t = W = Ro(t, ye), t = nr(e, t, ye);
    }
    l.memoizedProps = l.pendingProps, t === null ? Ti(l) : W = t;
  }
  function lu(l, t, e, a) {
    oe = ua = null, Lc(t), Ga = null, Cu = 0;
    var u = t.return;
    try {
      if (Hv(
        l,
        u,
        t,
        e,
        P
      )) {
        jl = 1, Pn(
          l,
          zt(e, l.current)
        ), W = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw W = u, n;
      jl = 1, Pn(
        l,
        zt(e, l.current)
      ), W = null;
      return;
    }
    t.flags & 32768 ? (F || a === 1 ? l = !0 : Ja || (P & 536870912) !== 0 ? l = !1 : (qe = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Kl.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Kr(t, l)) : Ti(t);
  }
  function Ti(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Kr(
          t,
          qe
        );
        return;
      }
      l = t.return;
      var e = Gv(
        t.alternate,
        t,
        ye
      );
      if (e !== null) {
        W = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        W = t;
        return;
      }
      W = t = l;
    } while (t !== null);
    jl === 0 && (jl = 5);
  }
  function Kr(l, t) {
    do {
      var e = Qv(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, W = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        W = l;
        return;
      }
      W = l = e;
    } while (l !== null);
    jl = 6, W = null;
  }
  function wr(l, t, e, a, u, n, i, c, s, m, S, E) {
    l.cancelPendingCommit = null;
    do
      Ei();
    while (zl !== 0);
    if ((dl & 6) !== 0) throw Error(g(327));
    if (t !== null) {
      if (t === l.current) throw Error(g(177));
      l === pl && (W = pl = null, P = 0), ga = t, Yt = l, It = e, Uf = u, Hr = a, Fv(
        l,
        t,
        e,
        i,
        c,
        s,
        E
      );
    }
  }
  function Fv(l, t, e, a, u, n, i) {
    var c = t.lanes | t.childLanes;
    if (Rf = c, c |= yc, Tm(
      l,
      e,
      c,
      a,
      u,
      n
    ), ka = null, (e & 335544064) === e ? (Wa = Nv(l), a = 10262) : (Wa = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, t0(on, function() {
      return Qf(), null;
    })) : (l.callbackNode = null, l.callbackPriority = 0), ci = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = U.T, U.T = null, u = Z.p, Z.p = 2, n = dl, dl |= 4;
      try {
        Xv(l, t, e);
      } finally {
        dl = n, Z.p = u, U.T = a;
      }
    }
    zl = 1, ci ? Fa = T0(
      i,
      l.containerInfo,
      Wa,
      qf,
      Yf,
      Wv,
      Gf,
      Qf,
      kv
    ) : (qf(), Yf(), Gf());
  }
  function kv(l) {
    if (zl !== 0) {
      var t = Yt.onRecoverableError;
      t(l, { componentStack: null });
    }
  }
  function Wv() {
    zl === 3 && (zl = 0, jr(ga, Yt), zl = 4);
  }
  function qf() {
    if (zl === 1) {
      zl = 0;
      var l = Yt, t = ga, e = It, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = U.T, U.T = null;
        var u = Z.p;
        Z.p = 2;
        var n = dl;
        dl |= 4;
        try {
          Lu = oi = !1, zr(t, l, e), e = If;
          var i = No(l.containerInfo), c = e.focusedElem, s = e.selectionRange;
          if (i !== c && c && c.ownerDocument && Eo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (s !== null && dc(c)) {
              var m = s.start, S = s.end;
              if (S === void 0 && (S = m), "selectionStart" in c)
                c.selectionStart = m, c.selectionEnd = Math.min(
                  S,
                  c.value.length
                );
              else {
                var E = c.ownerDocument || document, r = E && E.defaultView || window;
                if (r.getSelection) {
                  var y = r.getSelection(), z = c.textContent.length, M = Math.min(s.start, z), J = s.end === void 0 ? M : Math.min(s.end, z);
                  !y.extend && M > J && (i = J, J = M, M = i);
                  var h = To(
                    c,
                    M
                  ), o = To(
                    c,
                    J
                  );
                  if (h && o && (y.rangeCount !== 1 || y.anchorNode !== h.node || y.anchorOffset !== h.offset || y.focusNode !== o.node || y.focusOffset !== o.offset)) {
                    var v = E.createRange();
                    v.setStart(h.node, h.offset), y.removeAllRanges(), M > J ? (y.addRange(v), y.extend(o.node, o.offset)) : (v.setEnd(o.node, o.offset), y.addRange(v));
                  }
                }
              }
            }
            for (E = [], y = c; y = y.parentNode; )
              y.nodeType === 1 && E.push({
                element: y,
                left: y.scrollLeft,
                top: y.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < E.length; c++) {
              var T = E[c];
              T.element.scrollLeft = T.left, T.element.scrollTop = T.top;
            }
          }
          fu = !!Wf, If = Wf = null;
        } finally {
          dl = n, Z.p = u, U.T = a;
        }
      }
      l.current = t, zl = 2;
    }
  }
  function Yf() {
    if (zl === 2) {
      zl = 0;
      var l = Yt, t = ga, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = U.T, U.T = null;
        var a = Z.p;
        Z.p = 2;
        var u = dl;
        dl |= 4;
        try {
          pr(l, t.alternate, t);
        } finally {
          dl = u, Z.p = a, U.T = e;
        }
      }
      zl = 3;
    }
  }
  function Gf() {
    if (zl === 4 || zl === 3) {
      zl = 0;
      var l = Fa;
      Fa = null, rm();
      var t = Yt, e = ga, a = It, u = Hr, n = (a & 335544064) === a ? 10262 : 10256;
      if ((e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? zl = 5 : (zl = 0, ga = Yt = null, Jr(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (Ge = null), Ji(a), e = e.stateNode, ot && typeof ot.onCommitFiberRoot == "function")
        try {
          ot.onCommitFiberRoot(
            du,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        e = U.T, n = Z.p, Z.p = 2, U.T = null;
        try {
          for (var i = t.onRecoverableError, c = 0; c < u.length; c++) {
            var s = u[c];
            i(s.value, {
              componentStack: s.stack
            });
          }
        } finally {
          U.T = e, Z.p = n;
        }
      }
      if (u = ka, i = Wa, Wa = null, u !== null && (ka = null, i === null && (i = []), l !== null))
        for (s = 0; s < u.length; s++)
          e = (0, u[s])(
            i
          ), e !== void 0 && l.finished.finally(e);
      (It & 3) !== 0 && Ei(), Pt(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === Si ? wu++ : (wu = 0, Si = t) : (wu = 0, Si = null), Ju(0);
    }
  }
  function Jr(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, Ou(t)));
  }
  function Ei() {
    return Fa !== null && (Fa.skipTransition(), Fa = null), qf(), Yf(), Gf(), Qf();
  }
  function Qf() {
    if (zl !== 5) return !1;
    var l = Yt, t = Rf;
    Rf = 0;
    var e = Ji(It), a = U.T, u = Z.p;
    try {
      Z.p = 32 > e ? 32 : e, U.T = null, e = Uf, Uf = null;
      var n = Yt, i = It;
      if (zl = 0, ga = Yt = null, It = 0, (dl & 6) !== 0) throw Error(g(331));
      var c = dl;
      if (dl |= 4, Mr(n.current), Ar(
        n,
        n.current,
        i,
        e
      ), dl = c, Ju(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function")
        try {
          ot.onPostCommitFiberRoot(du, n);
        } catch {
        }
      return !0;
    } finally {
      Z.p = u, U.T = a, Jr(l, t);
    }
  }
  function $r(l, t, e) {
    t = zt(e, t), t = ef(l.stateNode, t, 2), l = De(l, t, 2), l !== null && (hu(l, 2), Pt(l));
  }
  function vl(l, t, e) {
    if (l.tag === 3)
      $r(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          $r(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ge === null || !Ge.has(a))) {
            l = zt(e, l), e = Zd(2), a = De(t, e, 2), a !== null && (Kd(
              e,
              a,
              t,
              l
            ), hu(a, 2), Pt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Xf(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Zv();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Df = !0, u.add(e), l = Iv.bind(null, l, t, e), t.then(l, l));
  }
  function Iv(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, pl === l && (P & e) === e && ((jl === 4 || jl === 3 && (P & 62914560) === P && 300 > st() - vi) && (dl & 2) === 0 ? Pa(l, 0) : mi |= e, $a === P && ($a = 0)), Pt(l);
  }
  function Fr(l, t) {
    t === 0 && (t = Rs()), l = ta(l, t), l !== null && (hu(l, t), Pt(l));
  }
  function Pv(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Fr(l, e);
  }
  function l0(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(g(314));
    }
    a !== null && a.delete(t), Fr(l, e);
  }
  function t0(l, t) {
    return Vi(l, t);
  }
  var tu = null, eu = null, Lf = !1, Ni = !1, Vf = !1, Xe = 0;
  function Pt(l) {
    l !== eu && l.next === null && (eu === null ? tu = eu = l : eu = eu.next = l), Ni = !0, Lf || (Lf = !0, a0());
  }
  function Ju(l, t) {
    if (!Vf && Ni) {
      Vf = !0;
      do
        for (var e = !1, a = tu; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - dt(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, Pr(a, n));
          } else
            n = P, n = mn(
              a,
              a === pl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || ru(a, n) || (e = !0, Pr(a, n));
          a = a.next;
        }
      while (e);
      Vf = !1;
    }
  }
  function e0() {
    kr();
  }
  function kr() {
    Ni = Lf = !1;
    var l = 0;
    Xe !== 0 && m0() && (l = Xe);
    for (var t = st(), e = null, a = tu; a !== null; ) {
      var u = a.next, n = Wr(a, t);
      n === 0 ? (a.next = null, e === null ? tu = u : e.next = u, u === null && (eu = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Ni = !0)), a = u;
    }
    zl !== 0 && zl !== 5 || Ju(l), Xe !== 0 && (Xe = 0);
  }
  function Wr(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - dt(n), c = 1 << i, s = u[i];
      s === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = pm(c, t)) : s <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = pl, e = P, e = mn(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (ml === 2 || ml === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && Zi(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || ru(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && Zi(a), Ji(e)) {
        case 2:
        case 8:
          e = Cs;
          break;
        case 32:
          e = on;
          break;
        case 268435456:
          e = Ds;
          break;
        default:
          e = on;
      }
      return a = Ir.bind(null, l), e = Vi(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && Zi(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function Ir(l, t) {
    if (zl !== 0 && zl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Ei() && l.callbackNode !== e)
      return null;
    var a = P;
    return a = mn(
      l,
      l === pl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (qr(l, a, t), Wr(l, st()), l.callbackNode != null && l.callbackNode === e ? Ir.bind(null, l) : null);
  }
  function Pr(l, t) {
    if (Ei()) return null;
    qr(l, t, !0);
  }
  function a0() {
    y0(function() {
      (dl & 6) !== 0 ? Vi(
        As,
        e0
      ) : kr();
    });
  }
  function Zf() {
    if (Xe === 0) {
      var l = ca;
      l === 0 && (l = dn, dn <<= 1, (dn & 261888) === 0 && (dn = 256)), Xe = l;
    }
    return Xe;
  }
  function lh(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : bn(l);
  }
  function u0(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = lh(
        (u[et] || null).action
      ), i = a.submitter;
      i && (t = (t = i[et] || null) ? lh(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new Nn(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Xe !== 0) {
                  var s = new FormData(u, i);
                  Wc(
                    e,
                    {
                      pending: !0,
                      data: s,
                      method: u.method,
                      action: n
                    },
                    null,
                    s
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), s = new FormData(u, i), Wc(
                  e,
                  {
                    pending: !0,
                    data: s,
                    method: u.method,
                    action: n
                  },
                  n,
                  s
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Kf = 0; Kf < vc.length; Kf++) {
    var wf = vc[Kf], n0 = wf.toLowerCase(), i0 = wf[0].toUpperCase() + wf.slice(1);
    Ut(
      n0,
      "on" + i0
    );
  }
  Ut(zo, "onAnimationEnd"), Ut(Oo, "onAnimationIteration"), Ut(jo, "onAnimationStart"), Ut("dblclick", "onDoubleClick"), Ut("focusin", "onFocus"), Ut("focusout", "onBlur"), Ut(vv, "onTransitionRun"), Ut(yv, "onTransitionStart"), Ut(gv, "onTransitionCancel"), Ut(Ao, "onTransitionEnd"), xa("onMouseEnter", ["mouseout", "mouseover"]), xa("onMouseLeave", ["mouseout", "mouseover"]), xa("onPointerEnter", ["pointerout", "pointerover"]), xa("onPointerLeave", ["pointerout", "pointerover"]), Ie(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ie(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ie("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ie(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ie(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var $u = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), c0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($u)
  );
  function th(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], s = c.instance, m = c.currentTarget;
            if (c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = m;
            try {
              n(u);
            } catch (S) {
              zn(S);
            }
            u.currentTarget = null, n = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], s = c.instance, m = c.currentTarget, c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = m;
            try {
              n(u);
            } catch (S) {
              zn(S);
            }
            u.currentTarget = null, n = s;
          }
      }
    }
  }
  function I(l, t) {
    var e = t[Gs];
    e === void 0 && (e = t[Gs] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || (eh(t, l, 2, !1), e.add(a));
  }
  function Jf(l, t, e) {
    var a = 0;
    t && (a |= 4), eh(
      e,
      l,
      a,
      t
    );
  }
  var xi = "_reactListening" + Math.random().toString(36).slice(2);
  function $f(l) {
    if (!l[xi]) {
      l[xi] = !0, Ls.forEach(function(e) {
        e !== "selectionchange" && (c0.has(e) || Jf(e, !1, l), Jf(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[xi] || (t[xi] = !0, Jf("selectionchange", !1, t));
    }
  }
  function eh(l, t, e, a) {
    switch (Kh(t)) {
      case 2:
        var u = P0;
        break;
      case 8:
        u = ly;
        break;
      default:
        u = ms;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !tc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function Ff(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var s = i.tag;
              if ((s === 3 || s === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = We(c), i === null) return;
            if (s = i.tag, s === 5 || s === 6 || s === 26 || s === 27) {
              a = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    to(function() {
      var m = n, S = Pi(e), E = [];
      l: {
        var r = Co.get(l);
        if (r !== void 0) {
          var y = Nn, z = l;
          switch (l) {
            case "keypress":
              if (Tn(e) === 0) break l;
            case "keydown":
            case "keyup":
              y = Km;
              break;
            case "focusin":
              z = "focus", y = nc;
              break;
            case "focusout":
              z = "blur", y = nc;
              break;
            case "beforeblur":
            case "afterblur":
              y = nc;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              y = uo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              y = Rm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              y = km;
              break;
            case zo:
            case Oo:
            case jo:
              y = Bm;
              break;
            case Ao:
              y = Im;
              break;
            case "scroll":
            case "scrollend":
              y = Dm;
              break;
            case "wheel":
              y = lv;
              break;
            case "copy":
            case "cut":
            case "paste":
              y = Ym;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              y = io;
              break;
            case "submit":
              y = $m;
              break;
            case "toggle":
            case "beforetoggle":
              y = ev;
          }
          var M = (t & 4) !== 0, J = !M && (l === "scroll" || l === "scrollend"), h = M ? r !== null ? r + "Capture" : null : r;
          M = [];
          for (var o = m, v; o !== null; ) {
            var T = o;
            if (v = T.stateNode, T = T.tag, T !== 5 && T !== 26 && T !== 27 || v === null || h === null || (T = yu(o, h), T != null && M.push(
              Fu(o, T, v)
            )), J) break;
            o = o.return;
          }
          0 < M.length && (r = new y(
            r,
            z,
            null,
            e,
            S
          ), E.push({ event: r, listeners: M }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (y = l === "mouseover" || l === "pointerover", r = l === "mouseout" || l === "pointerout", y && e !== Ii && (z = e.relatedTarget || e.fromElement) && (We(z) || z[Ta]))
            break l;
          (r || y) && (z = S.window === S ? S : (y = S.ownerDocument) ? y.defaultView || y.parentWindow : window, r ? (y = e.relatedTarget || e.toElement, r = m, y = y ? We(y) : null, y !== null && (J = N(y), M = y.tag, y !== J || M !== 5 && M !== 27 && M !== 6) && (y = null)) : (r = null, y = m), r !== y && (M = uo, T = "onMouseLeave", h = "onMouseEnter", o = "mouse", (l === "pointerout" || l === "pointerover") && (M = io, T = "onPointerLeave", h = "onPointerEnter", o = "pointer"), J = r == null ? z : vu(r), v = y == null ? z : vu(y), z = new M(
            T,
            o + "leave",
            r,
            e,
            S
          ), z.target = J, z.relatedTarget = v, T = null, We(S) === m && (M = new M(
            h,
            o + "enter",
            y,
            e,
            S
          ), M.target = v, M.relatedTarget = J, T = M), J = T, M = r && y ? el(
            r,
            y,
            f0
          ) : null, r !== null && ah(
            E,
            z,
            r,
            M,
            !1
          ), y !== null && J !== null && ah(
            E,
            J,
            y,
            M,
            !0
          )));
        }
        l: {
          if (r = m ? vu(m) : window, y = r.nodeName && r.nodeName.toLowerCase(), y === "select" || y === "input" && r.type === "file")
            var A = vo;
          else if (ho(r))
            if (yo)
              A = rv;
            else {
              A = ov;
              var ll = sv;
            }
          else
            y = r.nodeName, !y || y.toLowerCase() !== "input" || r.type !== "checkbox" && r.type !== "radio" ? m && Wi(m.elementType) && (A = vo) : A = dv;
          if (A && (A = A(l, m))) {
            mo(
              E,
              A,
              e,
              S
            );
            break l;
          }
          ll && ll(l, r, m);
        }
        switch (ll = m ? vu(m) : window, l) {
          case "focusin":
            (ho(ll) || ll.contentEditable === "true") && (Ca = ll, rc = m, xu = null);
            break;
          case "focusout":
            xu = rc = Ca = null;
            break;
          case "mousedown":
            hc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            hc = !1, xo(E, e, S);
            break;
          case "selectionchange":
            if (mv) break;
          case "keydown":
          case "keyup":
            xo(E, e, S);
        }
        var q;
        if (cc)
          l: {
            switch (l) {
              case "compositionstart":
                var Q = "onCompositionStart";
                break l;
              case "compositionend":
                Q = "onCompositionEnd";
                break l;
              case "compositionupdate":
                Q = "onCompositionUpdate";
                break l;
            }
            Q = void 0;
          }
        else
          Aa ? oo(l, e) && (Q = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (Q = "onCompositionStart");
        Q && (co && e.locale !== "ko" && (Aa || Q !== "onCompositionStart" ? Q === "onCompositionEnd" && Aa && (q = eo()) : (Ee = S, ec = "value" in Ee ? Ee.value : Ee.textContent, Aa = !0)), ll = _i(m, Q), 0 < ll.length && (Q = new no(
          Q,
          l,
          null,
          e,
          S
        ), E.push({ event: Q, listeners: ll }), q ? Q.data = q : (q = ro(e), q !== null && (Q.data = q)))), (q = uv ? nv(l, e) : iv(l, e)) && (Q = _i(m, "onBeforeInput"), 0 < Q.length && (ll = new no(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          S
        ), E.push({
          event: ll,
          listeners: Q
        }), ll.data = q)), u0(
          E,
          l,
          m,
          e,
          S
        );
      }
      th(E, t);
    });
  }
  function Fu(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function _i(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = yu(l, e), u != null && a.unshift(
        Fu(l, u, n)
      ), u = yu(l, t), u != null && a.push(
        Fu(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function f0(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function ah(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, s = c.alternate, m = c.stateNode;
      if (c = c.tag, s !== null && s === a) break;
      c !== 5 && c !== 26 && c !== 27 || m === null || (s = m, u ? (m = yu(e, n), m != null && i.unshift(
        Fu(e, m, s)
      )) : u || (m = yu(e, n), m != null && i.push(
        Fu(e, m, s)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var s0 = /\r\n?/g, o0 = /\u0000|\uFFFD/g;
  function uh(l) {
    return (typeof l == "string" ? l : "" + l).replace(s0, `
`).replace(o0, "");
  }
  function nh(l, t) {
    return t = uh(t), uh(l) === t;
  }
  function yl(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || za(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && za(l, "" + a);
        else return;
        break;
      case "className":
        Sn(l, "class", a);
        break;
      case "tabIndex":
        Sn(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Sn(l, e, a);
        break;
      case "style":
        Ps(l, a, n);
        return;
      case "data":
        if (t !== "object") {
          Sn(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = bn(a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && yl(l, t, "name", u.name, u, null), yl(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), yl(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), yl(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (yl(l, t, "encType", u.encType, u, null), yl(l, t, "method", u.method, u, null), yl(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = bn(a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Vt);
        return;
      case "onScroll":
        a != null && I("scroll", l);
        return;
      case "onScrollEnd":
        a != null && I("scrollend", l);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(g(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(g(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = bn(a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        I("beforetoggle", l), I("toggle", l), gn(l, "popover", a);
        break;
      case "xlinkActuate":
        ue(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ue(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ue(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ue(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ue(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ue(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ue(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ue(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ue(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        gn(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Am.get(e) || e, gn(l, e, a);
        else return;
    }
    fl = !0;
  }
  function kf(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        Ps(l, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(g(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(g(60));
            n?.__html !== e && (l.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") za(l, a);
        else if (typeof a == "number" || typeof a == "bigint")
          za(l, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && I("scroll", l);
        return;
      case "onScrollEnd":
        a != null && I("scrollend", l);
        return;
      case "onClick":
        a != null && (l.onclick = Vt);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Vs.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), n = e.slice(2, u ? e.length - 7 : void 0), t = l[et] || null, t = t != null ? t[e] : null, typeof t == "function" && l.removeEventListener(n, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(n, a, u);
              break l;
            }
            fl = !0, e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : gn(l, e, a);
          }
        return;
    }
    fl = !0;
  }
  function $l(l, t, e) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        I("error", l), I("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(g(137, t));
                default:
                  yl(l, t, n, i, e, null);
              }
          }
        u && yl(l, t, "srcSet", e.srcSet, e, null), a && yl(l, t, "src", e.src, e, null);
        return;
      case "input":
        I("invalid", l);
        var c = n = i = u = null, s = null, m = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var S = e[a];
            if (S != null)
              switch (a) {
                case "name":
                  u = S;
                  break;
                case "type":
                  i = S;
                  break;
                case "checked":
                  s = S;
                  break;
                case "defaultChecked":
                  m = S;
                  break;
                case "value":
                  n = S;
                  break;
                case "defaultValue":
                  c = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(g(137, t));
                  break;
                default:
                  yl(l, t, a, S, e, null);
              }
          }
        Fs(
          l,
          n,
          c,
          s,
          m,
          i,
          u,
          !1
        );
        return;
      case "select":
        I("invalid", l), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (c = e[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                yl(l, t, u, c, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? _a(l, !!a, t, !1) : e != null && _a(l, !!a, e, !0);
        return;
      case "textarea":
        I("invalid", l), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(g(91));
                break;
              default:
                yl(l, t, i, c, e, null);
            }
        Ws(l, a, u, n);
        return;
      case "option":
        for (s in e)
          if (e.hasOwnProperty(s) && (a = e[s], a != null))
            switch (s) {
              case "selected":
                l.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                yl(l, t, s, a, e, null);
            }
        return;
      case "dialog":
        I("beforetoggle", l), I("toggle", l), I("cancel", l), I("close", l);
        break;
      case "iframe":
      case "object":
        I("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < $u.length; a++)
          I($u[a], l);
        break;
      case "image":
        I("error", l), I("load", l);
        break;
      case "details":
        I("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        I("error", l), I("load", l);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (m in e)
          if (e.hasOwnProperty(m) && (a = e[m], a != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(g(137, t));
              default:
                yl(l, t, m, a, e, null);
            }
        return;
      default:
        if (Wi(t)) {
          for (S in e)
            e.hasOwnProperty(S) && (a = e[S], a !== void 0 && kf(
              l,
              t,
              S,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (a = e[c], a != null && yl(l, t, c, a, e, null));
  }
  var d0 = {};
  function r0(l, t, e, a) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, i = null, c = null, s = null, m = null, S = null;
        for (y in e) {
          var E = e[y];
          if (e.hasOwnProperty(y) && E != null)
            switch (y) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = E;
              default:
                a.hasOwnProperty(y) || yl(l, t, y, null, a, E);
            }
        }
        for (var r in a) {
          var y = a[r];
          if (E = e[r], a.hasOwnProperty(r) && (y != null || E != null))
            switch (r) {
              case "type":
                y !== E && (fl = !0), n = y;
                break;
              case "name":
                y !== E && (fl = !0), u = y;
                break;
              case "checked":
                y !== E && (fl = !0), m = y;
                break;
              case "defaultChecked":
                y !== E && (fl = !0), S = y;
                break;
              case "value":
                y !== E && (fl = !0), i = y;
                break;
              case "defaultValue":
                y !== E && (fl = !0), c = y;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(g(137, t));
                break;
              default:
                y !== E && yl(
                  l,
                  t,
                  r,
                  y,
                  a,
                  E
                );
            }
        }
        Fi(
          l,
          i,
          c,
          s,
          m,
          S,
          n,
          u
        );
        return;
      case "select":
        y = i = c = r = null;
        for (n in e)
          if (s = e[n], e.hasOwnProperty(n) && s != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                y = s;
              default:
                a.hasOwnProperty(n) || yl(
                  l,
                  t,
                  n,
                  null,
                  a,
                  s
                );
            }
        for (u in a)
          if (n = a[u], s = e[u], a.hasOwnProperty(u) && (n != null || s != null))
            switch (u) {
              case "value":
                n !== s && (fl = !0), r = n;
                break;
              case "defaultValue":
                n !== s && (fl = !0), c = n;
                break;
              case "multiple":
                n !== s && (fl = !0), i = n;
              default:
                n !== s && yl(
                  l,
                  t,
                  u,
                  n,
                  a,
                  s
                );
            }
        t = c, e = i, a = y, r != null ? _a(l, !!e, r, !1) : !!a != !!e && (t != null ? _a(l, !!e, t, !0) : _a(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        y = r = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                yl(l, t, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                u !== n && (fl = !0), r = u;
                break;
              case "defaultValue":
                u !== n && (fl = !0), y = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(g(91));
                break;
              default:
                u !== n && yl(l, t, i, u, a, n);
            }
        ks(l, r, y);
        return;
      case "option":
        for (var z in e)
          if (r = e[z], e.hasOwnProperty(z) && r != null && !a.hasOwnProperty(z))
            switch (z) {
              case "selected":
                l.selected = !1;
                break;
              default:
                yl(
                  l,
                  t,
                  z,
                  null,
                  a,
                  r
                );
            }
        for (s in a)
          if (r = a[s], y = e[s], a.hasOwnProperty(s) && r !== y && (r != null || y != null))
            switch (s) {
              case "selected":
                r !== y && (fl = !0), l.selected = r && typeof r != "function" && typeof r != "symbol";
                break;
              default:
                yl(
                  l,
                  t,
                  s,
                  r,
                  a,
                  y
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var M in e)
          r = e[M], e.hasOwnProperty(M) && r != null && !a.hasOwnProperty(M) && yl(l, t, M, null, a, r);
        for (m in a)
          if (r = a[m], y = e[m], a.hasOwnProperty(m) && r !== y && (r != null || y != null))
            switch (m) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (r != null)
                  throw Error(g(137, t));
                break;
              default:
                yl(
                  l,
                  t,
                  m,
                  r,
                  a,
                  y
                );
            }
        return;
      default:
        if (Wi(t)) {
          for (var J in e)
            r = e[J], e.hasOwnProperty(J) && r !== void 0 && !a.hasOwnProperty(J) && kf(
              l,
              t,
              J,
              void 0,
              a,
              r
            );
          for (S in a)
            r = a[S], y = e[S], !a.hasOwnProperty(S) || r === y || r === void 0 && y === void 0 || kf(
              l,
              t,
              S,
              r,
              a,
              y
            );
          return;
        }
    }
    for (var h in e)
      r = e[h], e.hasOwnProperty(h) && r != null && !a.hasOwnProperty(h) && yl(l, t, h, null, a, r);
    for (E in a)
      r = a[E], y = e[E], !a.hasOwnProperty(E) || r === y || r == null && y == null || yl(l, t, E, r, a, y);
  }
  function ih(l) {
    switch (l) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function h0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && ih(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var s = e[a], m = s.startTime;
            if (m > c) break;
            var S = s.transferSize, E = s.initiatorType;
            S && ih(E) && (s = s.responseEnd, i += S * (s < c ? 1 : (c - m) / (s - m)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var Wf = null, If = null;
  function ku(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function ch(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fh(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function sh(l, t, e, a) {
    return e = ku(
      e
    ).createElement(l), e[Vl] = a, e[et] = t, $l(e, l, t), Bl(e), e;
  }
  function Pf(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ls = null;
  function m0() {
    var l = window.event;
    return l && l.type === "popstate" ? l === ls ? !1 : (ls = l, !0) : (ls = null, !1);
  }
  var ts = typeof setTimeout == "function" ? setTimeout : void 0, v0 = typeof clearTimeout == "function" ? clearTimeout : void 0, oh = typeof Promise == "function" ? Promise : void 0, dh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ts, y0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof oh < "u" ? function(l) {
    return oh.resolve(null).then(l).catch(g0);
  } : ts;
  function g0(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function Le(l) {
    return l === "head";
  }
  function rh(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), su(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          ss(
            l.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = l.ownerDocument.head, ss(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[mu] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && ss(l.ownerDocument.body);
      e = u;
    } while (e);
    su(t);
  }
  function hh(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function mh(l, t, e) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, l.style.viewTransitionName = t, e != null && (l.style.viewTransitionClass = e), e = getComputedStyle(l), e.display === "inline") {
      if (t = l.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var n = t[u];
          0 < n.width && 0 < n.height && a++;
        }
      a === 1 && (l = l.style, l.display = t.length === 1 ? "inline-block" : "block", l.marginTop = "-" + e.paddingTop, l.marginBottom = "-" + e.paddingBottom);
    }
  }
  function vh(l, t) {
    l = l.style, t = t.style;
    var e = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    l.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, l.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), l.display === "inline-block" && (t == null ? l.display = l.margin = "" : (e = t.display, l.display = e == null || typeof e == "boolean" ? "" : e, e = t.margin, e != null ? l.margin = e : (e = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], l.marginTop = e == null || typeof e == "boolean" ? "" : e, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], l.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function S0(l, t, e) {
    return e = e.ownerDocument.defaultView, {
      rect: l,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= l.bottom && 0 <= l.right && l.top <= e.innerHeight && l.left <= e.innerWidth
    };
  }
  function es(l) {
    var t = l.getBoundingClientRect(), e = getComputedStyle(l);
    return S0(t, e, l);
  }
  function b0(l) {
    return l.documentElement.clientHeight;
  }
  function p0(l) {
    this.addEventListener("load", l), this.addEventListener("error", l);
  }
  function T0(l, t, e, a, u, n, i, c, s) {
    var m = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var S = m.startViewTransition({
        update: function() {
          var r = m.defaultView, y = r.navigation && r.navigation.transition, z = m.fonts.status;
          a();
          var M = [];
          if (z === "loaded" && (b0(m), m.fonts.status === "loading" && M.push(m.fonts.ready)), z = M.length, l !== null)
            for (var J = l.suspenseyImages, h = 0, o = 0; o < J.length; o++) {
              var v = J[o];
              if (!v.complete) {
                var T = v.getBoundingClientRect();
                if (0 < T.bottom && 0 < T.right && T.top < r.innerHeight && T.left < r.innerWidth) {
                  if (h += Bh(v), h > ji) {
                    M.length = z;
                    break;
                  }
                  v = new Promise(
                    p0.bind(v)
                  ), M.push(v);
                }
              }
            }
          if (0 < M.length)
            return r = Promise.race([
              Promise.all(M),
              new Promise(function(A) {
                return setTimeout(A, 500);
              })
            ]).then(u, u), (y ? Promise.allSettled([y.finished, r]) : r).then(n, n);
          if (u(), y)
            return y.finished.then(
              n,
              n
            );
          n();
        },
        types: e
      });
      m.__reactViewTransition = S;
      var E = [];
      return S.ready.then(
        function() {
          for (var r = m.documentElement.getAnimations({
            subtree: !0
          }), y = 0; y < r.length; y++) {
            var z = r[y], M = z.effect, J = M.pseudoElement;
            if (J != null && J.startsWith("::view-transition")) {
              E.push(z), z = M.getKeyframes();
              for (var h = J = void 0, o = !0, v = 0; v < z.length; v++) {
                var T = z[v], A = T.width;
                if (J === void 0) J = A;
                else if (J !== A) {
                  o = !1;
                  break;
                }
                if (A = T.height, h === void 0) h = A;
                else if (h !== A) {
                  o = !1;
                  break;
                }
                delete T.width, delete T.height, T.transform === "none" && delete T.transform;
              }
              o && J !== void 0 && h !== void 0 && (M.setKeyframes(z), o = getComputedStyle(
                M.target,
                M.pseudoElement
              ), o.width !== J || o.height !== h) && (o = z[0], o.width = J, o.height = h, o = z[z.length - 1], o.width = J, o.height = h, M.setKeyframes(z));
            }
          }
          i();
        },
        function(r) {
          m.__reactViewTransition === S && (m.__reactViewTransition = null);
          try {
            if (typeof r == "object" && r !== null)
              switch (r.name) {
                case "InvalidStateError":
                  (r.message === "View transition was skipped because document visibility state is hidden." || r.message === "Skipping view transition because document visibility state has become hidden." || r.message === "Skipping view transition because viewport size changed." || r.message === "Transition was aborted because of invalid state") && (r = null);
              }
            r !== null && s(r);
          } finally {
            a(), u(), i();
          }
        }
      ), S.finished.finally(function() {
        for (var r = 0; r < E.length; r++)
          E[r].cancel();
        m.__reactViewTransition === S && (m.__reactViewTransition = null), c();
      }), S;
    } catch {
      return a(), u(), i(), null;
    }
  }
  function Sa(l, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + l + "(" + t + ")";
  }
  Sa.prototype.animate = function(l, t) {
    return t = typeof t == "number" ? { duration: t } : $({}, t), t.pseudoElement = this._selector, this._scope.animate(l, t);
  }, Sa.prototype.getAnimations = function() {
    for (var l = this._scope, t = this._selector, e = l.getAnimations({ subtree: !0 }), a = [], u = 0; u < e.length; u++) {
      var n = e[u].effect;
      n !== null && n.target === l && n.pseudoElement === t && a.push(e[u]);
    }
    return a;
  }, Sa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function yh(l) {
    return {
      name: l,
      group: new Sa("group", l),
      imagePair: new Sa("image-pair", l),
      old: new Sa("old", l),
      new: new Sa("new", l)
    };
  }
  function bt(l) {
    this._fragmentFiber = l, this._observers = this._eventListeners = null;
  }
  bt.prototype.addEventListener = function(l, t, e) {
    var a = null, u = null;
    if (!(e != null && typeof e != "boolean" && (a = e.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (Sh(n, l, t, e) === -1) {
        var i = this, c = t;
        e != null && typeof e != "boolean" && e.once === !0 && (c = function(s) {
          i.removeEventListener(
            l,
            t,
            e
          ), typeof t == "function" ? t.call(this, s) : t.handleEvent(s);
        }), a !== null && (u = i.removeEventListener.bind(
          i,
          l,
          t,
          e
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = au(e), n.push({
          type: l,
          listener: t,
          optionsOrUseCapture: e,
          attachedListener: c,
          cleanup: u
        }), p(
          this._fragmentFiber.child,
          !1,
          E0,
          l,
          c,
          a
        );
      }
      this._eventListeners = n;
    }
  };
  function E0(l, t, e, a) {
    return tl(l).addEventListener(
      t,
      e,
      a
    ), !1;
  }
  bt.prototype.removeEventListener = function(l, t, e) {
    var a = this._eventListeners;
    if (a !== null && (t = Sh(
      a,
      l,
      t,
      e
    ), t !== -1)) {
      var u = a[t];
      e = u.attachedListener;
      var n = u.cleanup;
      u = au(u.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        N0,
        l,
        e,
        u
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function N0(l, t, e, a) {
    return tl(l).removeEventListener(
      t,
      e,
      a
    ), !1;
  }
  function au(l) {
    return l != null && typeof l != "boolean" && (l.once === !0 || l.signal instanceof AbortSignal) ? { capture: l.capture, passive: l.passive } : l;
  }
  function gh(l) {
    return l == null ? "c=0" : typeof l == "boolean" ? "c=" + (l ? "1" : "0") : "c=" + (l.capture ? "1" : "0");
  }
  function Sh(l, t, e, a) {
    if (l.length === 0) return -1;
    a = gh(a);
    for (var u = 0; u < l.length; u++) {
      var n = l[u];
      if (n.type === t && n.listener === e && gh(n.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  bt.prototype.dispatchEvent = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = tl(t);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !l.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (e)
        for (var u = 0; u < e.length; u++) {
          var n = e[u];
          a.addEventListener(
            n.type,
            n.attachedListener,
            au(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), l = a.dispatchEvent(l), e)
        for (u = 0; u < e.length; u++)
          n = e[u], a.removeEventListener(
            n.type,
            n.attachedListener,
            au(n.optionsOrUseCapture)
          );
      return t.removeChild(a), l;
    }
    return t.dispatchEvent(l);
  }, bt.prototype.focus = function(l) {
    p(
      this._fragmentFiber.child,
      !0,
      bh,
      l,
      void 0,
      void 0
    );
  };
  function bh(l, t) {
    return l.tag === 6 ? !1 : (l = tl(l), H0(l, t));
  }
  bt.prototype.focusLast = function(l) {
    var t = [];
    p(
      this._fragmentFiber.child,
      !0,
      as,
      t,
      void 0,
      void 0
    );
    for (var e = t.length - 1; 0 <= e && !bh(t[e], l); e--) ;
  };
  function as(l, t) {
    return t.push(l), !1;
  }
  bt.prototype.blur = function() {
    var l = R(
      this._fragmentFiber
    );
    l !== null && (l = tl(l), l = ku(l).activeElement, l !== null && p(
      this._fragmentFiber.child,
      !1,
      x0,
      l,
      void 0,
      void 0
    ));
  };
  function x0(l, t) {
    return l.tag === 6 ? !1 : (l = tl(l), l === t || l.contains(t) ? (t.blur(), !0) : !1);
  }
  bt.prototype.observeUsing = function(l) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(l), p(
      this._fragmentFiber.child,
      !1,
      _0,
      l,
      void 0,
      void 0
    );
  };
  function _0(l, t) {
    return l.tag === 6 || (l = tl(l), t.observe(l)), !1;
  }
  bt.prototype.unobserveUsing = function(l) {
    var t = this._observers;
    if (t !== null && t.has(l)) {
      t.delete(l), p(
        this._fragmentFiber.child,
        !1,
        z0,
        l,
        void 0,
        void 0
      );
      for (var e = t = 0; e < Gt.length; e++) {
        var a = Gt[e];
        a.fragmentInstance === this && a.observer === l ? l.unobserve(a.instance) : Gt[t++] = a;
      }
      Gt.length = t;
    }
  };
  function z0(l, t) {
    return l.tag === 6 || (l = tl(l), t.unobserve(l)), !1;
  }
  var Gt = [], us = !1;
  function O0(l, t, e) {
    Gt.push({
      fragmentInstance: l,
      observer: t,
      instance: e
    }), us || (us = !0, B0(function() {
      us = !1;
      var a = Gt;
      Gt = [];
      for (var u = 0; u < a.length; u++) {
        var n = a[u];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  bt.prototype.getClientRects = function() {
    var l = [];
    return p(
      this._fragmentFiber.child,
      !1,
      j0,
      l,
      void 0,
      void 0
    ), l;
  };
  function j0(l, t) {
    if (l.tag === 6) {
      l = l.stateNode;
      var e = l.ownerDocument.createRange();
      e.selectNodeContents(l), t.push.apply(t, e.getClientRects());
    } else
      l = tl(l), t.push.apply(t, l.getClientRects());
    return !1;
  }
  bt.prototype.getRootNode = function(l) {
    var t = R(
      this._fragmentFiber
    );
    return t === null ? this : tl(t).getRootNode(l);
  }, bt.prototype.compareDocumentPosition = function(l) {
    var t = R(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      as,
      e,
      void 0,
      void 0
    );
    var a = tl(t);
    if (e.length === 0) {
      if (e = a, j(this._fragmentFiber)) {
        l: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break l;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (e = t);
      }
      t = this._fragmentFiber;
      var u = a = e.compareDocumentPosition(l);
      return e === l ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = D(t)[1], e === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (l = tl(e).compareDocumentPosition(
        l
      ), u = l === 0 || l & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = tl(e[0]), u = tl(e[e.length - 1]);
    var n = j(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = t.compareDocumentPosition(l), c = u.compareDocumentPosition(l), s = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === l || n && u === l || s || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === l || !n && u === l ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || A0(
      t,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      l
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function A0(l, t, e, a, u) {
    var n = We(u);
    if (l & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!n)
        l: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              e = !0;
              break l;
            }
            n = n.return;
          }
          e = !1;
        }
      return e;
    }
    if (l & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = u.ownerDocument, u === n || u === n.documentElement || u === n.body;
      l: {
        for (n = t, t = R(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break l;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return l & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === e) && (t = el(
      e,
      n,
      Tt
    ), t === null ? t = !1 : (p(
      t,
      !0,
      le,
      n,
      e
    ), n = Sl, Sl = null, t = n !== null)), t) : l & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = el(
      a,
      n,
      Tt
    ), t === null ? t = !1 : (p(
      t,
      !0,
      pt,
      n,
      a
    ), n = Sl, kl = Sl = null, t = n !== null)), t) : !1;
  }
  function ph(l, t) {
    var e = l.ownerDocument.createRange();
    e.selectNodeContents(l), l = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + l.left,
      t ? window.scrollY + l.top : window.scrollY + l.bottom - window.innerHeight
    );
  }
  bt.prototype.scrollIntoView = function(l) {
    if (typeof l == "object") throw Error(g(566));
    var t = [];
    p(
      this._fragmentFiber.child,
      !1,
      as,
      t,
      void 0,
      void 0
    );
    var e = l !== !1;
    if (t.length === 0) {
      var a = D(
        this._fragmentFiber
      );
      if (a = e ? a[1] || a[0] || R(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        l = tl(a), ph(l, e);
        return;
      }
      if (a = tl(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          e = "host" in a ? a.host : null, e !== null && e.scrollIntoView(l);
          return;
        }
        a.scrollIntoView(l);
      }
    }
    for (a = e ? t.length - 1 : 0; a !== (e ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = tl(u), ph(u, e)) : tl(u).scrollIntoView(l), a += e ? -1 : 1;
    }
  };
  function C0(l, t) {
    return l = tl(l), Th(l, t), !1;
  }
  function Th(l, t) {
    l.reactFragments == null && (l.reactFragments = /* @__PURE__ */ new Set()), l.reactFragments.add(t);
  }
  function Eh(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.addEventListener(
          u.type,
          u.attachedListener,
          au(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      for (var i = 0, c = 0; c < Gt.length; c++) {
        var s = Gt[c];
        (s.fragmentInstance !== t || s.observer !== n || s.instance !== l) && (Gt[i++] = s);
      }
      Gt.length = i, n.observe(l);
    }), Th(l, t));
  }
  function D0(l, t) {
    var e = t._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a];
        l.removeEventListener(
          u.type,
          u.attachedListener,
          au(u.optionsOrUseCapture)
        );
      }
    l.nodeType !== 3 && (e = t._observers, e !== null && e.forEach(function(n) {
      typeof n.rootMargin == "string" ? O0(
        t,
        n,
        l
      ) : n.unobserve(l);
    }), l.reactFragments != null && l.reactFragments.delete(t));
  }
  function ns(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ns(e), yn(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function M0(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[mu])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Dt(l.nextSibling), l === null) break;
    }
    return null;
  }
  function R0(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Dt(l.nextSibling), l === null)) return null;
    return l;
  }
  function Nh(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Dt(l.nextSibling), l === null)) return null;
    return l;
  }
  function is(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function cs(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function U0(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Dt(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var fs = null;
  function xh(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Dt(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function _h(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function H0(l, t) {
    function e() {
      a = !0;
    }
    if (l.ownerDocument.activeElement === l) return !0;
    var a = !1;
    try {
      l.ownerDocument.addEventListener("focus", e, !0), (l.focus || HTMLElement.prototype.focus).call(l, t);
    } finally {
      l.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function B0(l) {
    dh(function() {
      dh(function(t) {
        return l(t);
      });
    });
  }
  function zh(l, t, e) {
    switch (t = ku(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(g(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(g(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(g(454));
        return l;
      default:
        throw Error(g(451));
    }
  }
  function Oh(l, t, e) {
    for (var a in e) {
      var u = e[a];
      e.hasOwnProperty(a) && u != null && yl(l, t, a, null, d0, u);
    }
    e.dangerouslySetInnerHTML != null && (l.textContent = ""), l.onclick === Vt && (l.onclick = null), yn(l);
  }
  function ss(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    yn(l);
  }
  var Mt = /* @__PURE__ */ new Map(), jh = /* @__PURE__ */ new Set();
  function Wu(l) {
    if (typeof l.getRootNode == "function") {
      var t = l.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  var ge = Z.d;
  Z.d = {
    f: q0,
    r: Y0,
    D: G0,
    C: Q0,
    L: X0,
    m: L0,
    X: Z0,
    S: V0,
    M: K0
  };
  function q0() {
    var l = ge.f(), t = bi();
    return l || t;
  }
  function Y0(l) {
    var t = Ea(l);
    t !== null && t.tag === 5 && t.type === "form" ? Cd(t) : ge.r(l);
  }
  var uu = typeof document > "u" ? null : document;
  function Ah(l, t, e) {
    var a = uu;
    if (a && typeof t == "string" && t) {
      var u = xt(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), jh.has(u) || (jh.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), $l(t, "link", l), Bl(t), a.head.appendChild(t)));
    }
  }
  function G0(l) {
    ge.D(l), Ah("dns-prefetch", l, null);
  }
  function Q0(l, t) {
    ge.C(l, t), Ah("preconnect", l, t);
  }
  function X0(l, t, e) {
    ge.L(l, t, e);
    var a = uu;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + xt(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + xt(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + xt(
        e.imageSizes
      ) + '"]')) : u += '[href="' + xt(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = nu(l);
          break;
        case "script":
          n = iu(l);
      }
      if (!(Mt.has(n) || (l = $(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Mt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(Iu(n)) || t === "script" && a.querySelector(Pu(n))))) {
        var i = a.createElement("link");
        $l(i, "link", l), t === "style" && (i[vn] = !0, i.onload = i.onerror = function() {
          Xs(i);
        }), Bl(i), a.head.appendChild(i);
      }
    }
  }
  function L0(l, t) {
    ge.m(l, t);
    var e = uu;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + xt(a) + '"][href="' + xt(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = iu(l);
      }
      if (!Mt.has(n) && (l = $({ rel: "modulepreload", href: l }, t), Mt.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Pu(n)))
              return;
        }
        a = e.createElement("link"), $l(a, "link", l), Bl(a), e.head.appendChild(a);
      }
    }
  }
  function V0(l, t, e) {
    ge.S(l, t, e);
    var a = uu;
    if (a && l) {
      var u = Na(a).hoistableStyles, n = nu(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          Iu(n)
        ))
          c.loading = 5;
        else {
          l = $(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Mt.get(n)) && os(l, e);
          var s = i = a.createElement("link");
          Bl(s), $l(s, "link", l), s._p = new Promise(function(m, S) {
            s.onload = m, s.onerror = S;
          }), s.addEventListener("load", function() {
            c.loading |= 1;
          }), s.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, zi(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function Z0(l, t) {
    ge.X(l, t);
    var e = uu;
    if (e && l) {
      var a = Na(e).hoistableScripts, u = iu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = $({ src: l, async: !0 }, t), (t = Mt.get(u)) && ds(l, t), n = e.createElement("script"), Bl(n), $l(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function K0(l, t) {
    ge.M(l, t);
    var e = uu;
    if (e && l) {
      var a = Na(e).hoistableScripts, u = iu(l), n = a.get(u);
      n || (n = e.querySelector(Pu(u)), n || (l = $({ src: l, async: !0, type: "module" }, t), (t = Mt.get(u)) && ds(l, t), n = e.createElement("script"), Bl(n), $l(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function Ch(l, t, e, a) {
    var u = (u = be.current) ? Wu(u) : null;
    if (!u) throw Error(g(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = nu(e.href), t = Na(
          u
        ).hoistableStyles, a = t.get(e), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = nu(e.href);
          var n = Na(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            Iu(l)
          )) ? n._p || (i.instance = n, i.state.loading = 5) : (n = Mt.get(l), n || (n = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Mt.set(l, n)), w0(
            u,
            l,
            n,
            i.state
          ))), t && a === null)
            throw Error(g(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(g(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (e = iu(e), t = Na(
          u
        ).hoistableScripts, a = t.get(e), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(e, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(g(444, l));
    }
  }
  function nu(l) {
    return 'href="' + xt(l) + '"';
  }
  function Iu(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function Dh(l) {
    return $({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function w0(l, t, e, a) {
    if (t = l.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[vn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = l.createElement("link"), t[vn] = !0, t.onload = t.onerror = Xs.bind(null, t), $l(t, "link", e), Bl(t), l.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function iu(l) {
    return '[src="' + xt(l) + '"]';
  }
  function Pu(l) {
    return "script[async]" + l;
  }
  function Mh(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + xt(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Bl(a), a;
          var u = $({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Bl(a), $l(a, "style", u), zi(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = nu(e.href);
          var n = l.querySelector(
            Iu(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Bl(n), n;
          a = Dh(e), (u = Mt.get(u)) && os(a, u), n = (l.ownerDocument || l).createElement("link"), Bl(n);
          var i = n;
          return i._p = new Promise(function(c, s) {
            i.onload = c, i.onerror = s;
          }), $l(n, "link", a), t.state.loading |= 4, zi(n, e.precedence, l), t.instance = n;
        case "script":
          return n = iu(e.src), (u = l.querySelector(
            Pu(n)
          )) ? (t.instance = u, Bl(u), u) : (a = e, (u = Mt.get(n)) && (a = $({}, e), ds(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Bl(u), $l(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(g(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, zi(a, e.precedence, l));
    return t.instance;
  }
  function zi(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function os(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function ds(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Oi = null;
  function Rh(l, t, e) {
    if (Oi === null) {
      var a = /* @__PURE__ */ new Map(), u = Oi = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Oi, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[mu] || n[Vl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function rs(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function J0(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return l = t.disabled, typeof t.precedence == "string" && l == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Uh(l, t) {
    return l === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Hh(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function Bh(l) {
    return (l.width || 100) * (l.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function qh(l, t) {
    typeof t.decode == "function" && (l.imgCount++, t.complete || (l.imgBytes += Bh(t), l.suspenseyImages.push(t)), l = k0.bind(l), t.decode().then(l, l));
  }
  function $0(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = nu(a.href), n = t.querySelector(
          Iu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = ln.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Bl(n);
          return;
        }
        n = t.ownerDocument || t, a = Dh(a), (u = Mt.get(u)) && os(a, u), n = n.createElement("link"), Bl(n);
        var i = n;
        i._p = new Promise(function(c, s) {
          i.onload = c, i.onerror = s;
        }), $l(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = ln.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var ji = 0;
  function F0(l, t) {
    return l.stylesheets && l.count === 0 && Ci(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Ci(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && ji === 0 && (ji = 62500 * h0());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Ci(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > ji ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Yh(l) {
    if (l.count === 0 && (l.imgCount === 0 || !l.waitingForImages)) {
      if (l.stylesheets) Ci(l, l.stylesheets);
      else if (l.unsuspend) {
        var t = l.unsuspend;
        l.unsuspend = null, t();
      }
    }
  }
  function ln() {
    this.count--, Yh(this);
  }
  function k0() {
    this.imgCount--, Yh(this);
  }
  var Ai = null;
  function Ci(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Ai = /* @__PURE__ */ new Map(), t.forEach(W0, l), Ai = null, ln.call(l));
  }
  function W0(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Ai.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Ai.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = ln.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var cu = {
    $$typeof: Hl,
    Provider: null,
    Consumer: null,
    _currentValue: ee,
    _currentValue2: ee,
    _threadCount: 0
  };
  function I0(l, t, e, a, u, n, i, c, s) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ki(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ki(0), this.hiddenUpdates = Ki(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Gh(l, t, e, a, u, n, i, c, s, m, S, E) {
    return l = new I0(
      l,
      t,
      e,
      i,
      s,
      m,
      S,
      E,
      c
    ), t = 1, n === !0 && (t |= 24), n = at(3, null, null, t), l.current = n, n.stateNode = l, t = zc(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, Cc(n), l;
  }
  function Qh(l) {
    return l ? (l = Ra, l) : Ra;
  }
  function Xh(l, t, e, a, u, n) {
    u = Qh(u), a.context === null ? a.context = u : a.pendingContext = u, a = Ce(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = De(l, a, t), e !== null && (ct(e, l, t), Du(e, l, t));
  }
  function Lh(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function hs(l, t) {
    Lh(l, t), (l = l.alternate) && Lh(l, t);
  }
  function Vh(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = ta(l, 67108864);
      t !== null && ct(t, l, 67108864), hs(l, 67108864);
    }
  }
  function Zh(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = St();
      t = wi(t);
      var e = ta(l, t);
      e !== null && ct(e, l, t), hs(l, t);
    }
  }
  var fu = !0;
  function P0(l, t, e, a) {
    var u = U.T;
    U.T = null;
    var n = Z.p;
    try {
      Z.p = 2, ms(l, t, e, a);
    } finally {
      Z.p = n, U.T = u;
    }
  }
  function ly(l, t, e, a) {
    var u = U.T;
    U.T = null;
    var n = Z.p;
    try {
      Z.p = 8, ms(l, t, e, a);
    } finally {
      Z.p = n, U.T = u;
    }
  }
  function ms(l, t, e, a) {
    if (fu) {
      var u = vs(a);
      if (u === null)
        Ff(
          l,
          t,
          a,
          Di,
          e
        ), wh(l, a);
      else if (ey(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (wh(l, a), t & 4 && -1 < ty.indexOf(l)) {
        for (; u !== null; ) {
          var n = Ea(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = ke(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - dt(i);
                      c.entanglements[1] |= s, i &= ~s;
                    }
                    Pt(n), (dl & 6) === 0 && (yi = st() + 500, Ju(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = ta(n, 2), c !== null && ct(c, n, 2), bi(), hs(n, 2);
            }
          if (n = vs(a), n === null && Ff(
            l,
            t,
            a,
            Di,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        Ff(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function vs(l) {
    return l = Pi(l), ys(l);
  }
  var Di = null;
  function ys(l) {
    if (Di = null, l = We(l), l !== null) {
      var t = N(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = B(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = L(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return Di = l, null;
  }
  function Kh(l) {
    switch (l) {
      case "beforetoggle":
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
      case "seeked":
      case "submit":
      case "toggle":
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
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (hm()) {
          case As:
            return 2;
          case Cs:
            return 8;
          case on:
          case mm:
            return 32;
          case Ds:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var gs = !1, Ve = null, Ze = null, Ke = null, tn = /* @__PURE__ */ new Map(), en = /* @__PURE__ */ new Map(), we = [], ty = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function wh(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Ve = null;
        break;
      case "dragenter":
      case "dragleave":
        Ze = null;
        break;
      case "mouseover":
      case "mouseout":
        Ke = null;
        break;
      case "pointerover":
      case "pointerout":
        tn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        en.delete(t.pointerId);
    }
  }
  function an(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = Ea(t), t !== null && Vh(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function ey(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Ve = an(
          Ve,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Ze = an(
          Ze,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return Ke = an(
          Ke,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return tn.set(
          n,
          an(
            tn.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, en.set(
          n,
          an(
            en.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Jh(l) {
    var t = We(l.target);
    if (t !== null) {
      var e = N(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = B(e), t !== null) {
            l.blockedOn = t, Ys(l.priority, function() {
              Zh(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = L(e), t !== null) {
            l.blockedOn = t, Ys(l.priority, function() {
              Zh(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Mi(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = vs(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        Ii = a, e.target.dispatchEvent(a), Ii = null;
      } else
        return t = Ea(e), t !== null && Vh(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function $h(l, t, e) {
    Mi(l) && e.delete(t);
  }
  function ay() {
    gs = !1, Ve !== null && Mi(Ve) && (Ve = null), Ze !== null && Mi(Ze) && (Ze = null), Ke !== null && Mi(Ke) && (Ke = null), tn.forEach($h), en.forEach($h);
  }
  function Ri(l, t) {
    l.blockedOn === t && (l.blockedOn = null, gs || (gs = !0, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      ay
    )));
  }
  var Ui = null;
  function Fh(l) {
    Ui !== l && (Ui = l, b.unstable_scheduleCallback(
      b.unstable_NormalPriority,
      function() {
        Ui === l && (Ui = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (ys(a || e) === null)
              continue;
            break;
          }
          var n = Ea(e);
          n !== null && (l.splice(t, 3), t -= 3, Wc(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function su(l) {
    function t(s) {
      return Ri(s, l);
    }
    Ve !== null && Ri(Ve, l), Ze !== null && Ri(Ze, l), Ke !== null && Ri(Ke, l), tn.forEach(t), en.forEach(t);
    for (var e = 0; e < we.length; e++) {
      var a = we[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < we.length && (e = we[0], e.blockedOn === null); )
      Jh(e), e.blockedOn === null && we.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[et] || null;
        if (typeof n == "function")
          i || Fh(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[et] || null)
              c = i.formAction;
            else if (ys(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), Fh(e);
        }
      }
  }
  function kh() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Ss(l) {
    this._internalRoot = l;
  }
  Hi.prototype.render = Ss.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(g(409));
    var e = t.current, a = St();
    Xh(e, a, l, t, null, null);
  }, Hi.prototype.unmount = Ss.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      Xh(l.current, 2, null, l, null, null), bi(), t[Ta] = null;
    }
  };
  function Hi(l) {
    this._internalRoot = l;
  }
  Hi.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = qs();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < we.length && t !== 0 && t < we[e].priority; e++) ;
      we.splice(e, 0, l), e === 0 && Jh(l);
    }
  };
  var Wh = C.version;
  if (Wh !== "19.3.1")
    throw Error(
      g(
        527,
        Wh,
        "19.3.1"
      )
    );
  Z.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(g(188)) : (l = Object.keys(l).join(","), Error(g(268, l)));
    return l = ul(t), l = l !== null ? H(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var uy = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bi.isDisabled && Bi.supportsFiber)
      try {
        du = Bi.inject(
          uy
        ), ot = Bi;
      } catch {
      }
  }
  return nn.createRoot = function(l, t) {
    if (!al(l)) throw Error(g(299));
    var e = !1, a = "", u = Qd, n = Xd, i = Ld;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Gh(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      kh
    ), l[Ta] = t.current, $f(l), new Ss(t);
  }, nn.hydrateRoot = function(l, t, e) {
    if (!al(l)) throw Error(g(299));
    var a = !1, u = "", n = Qd, i = Xd, c = Ld, s = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (s = e.formState)), t = Gh(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      s,
      n,
      i,
      c,
      kh
    ), t.context = Qh(null), e = t.current, a = St(), a = wi(a), u = Ce(a), u.callback = null, De(e, u, a), e = a, t.current.lanes = e, hu(t, e), Pt(t), l[Ta] = t.current, $f(l), new Hi(t);
  }, nn.version = "19.3.1", nn;
}
var cm;
function yy() {
  if (cm) return Ts.exports;
  cm = 1;
  function b() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b);
      } catch (C) {
        console.error(C);
      }
  }
  return b(), Ts.exports = vy(), Ts.exports;
}
var gy = yy();
const fm = {
  OS3: {
    code: "OS3",
    titleLines: ["Operating", "Systems"],
    edition: "THIRD EDITION",
    callNumber: "QA76.76 · OS3",
    cloth: "#153C34",
    spine: "#0E2B25",
    accent: "#C29B55",
    ink: "#F7F3E9",
    plateBg: "#F7F3E9",
    plateInk: "#153C34",
    motif: "rings"
  },
  OS2: {
    code: "OS2",
    titleLines: ["Operating", "Systems"],
    edition: "2ND ED · LEGACY",
    callNumber: "QA76.76 · OS2",
    cloth: "#5D544C",
    spine: "#433C36",
    accent: "#D9A99A",
    ink: "#F7F3E9",
    plateBg: "#EFE8DC",
    plateInk: "#5D544C",
    motif: "legacy"
  },
  DB2: {
    code: "DB2",
    titleLines: ["Database", "Systems"],
    edition: "SECOND EDITION",
    callNumber: "QA76.9 · DB2",
    cloth: "#9E7834",
    spine: "#7A5B23",
    accent: "#153C34",
    ink: "#FFFDF8",
    plateBg: "#F7F3E9",
    plateInk: "#202822",
    motif: "grid"
  },
  NET4: {
    code: "NET4",
    titleLines: ["Computer", "Networks"],
    edition: "FOURTH EDITION",
    callNumber: "TK5105 · NET4",
    cloth: "#AF422B",
    spine: "#87301E",
    accent: "#F2D398",
    ink: "#FFFDF8",
    plateBg: "#F7F3E9",
    plateInk: "#87301E",
    motif: "nodes"
  },
  CPP5: {
    code: "CPP5",
    titleLines: ["C++", "Foundations"],
    edition: "FIFTH EDITION",
    callNumber: "QA76.73 · CPP5",
    cloth: "#253A35",
    spine: "#182724",
    accent: "#C29B55",
    ink: "#F7F3E9",
    plateBg: "#EFE8D8",
    plateInk: "#202822",
    motif: "brackets"
  }
};
function Sy(b) {
  const C = String(b || "").toUpperCase();
  return fm[C] ? fm[C] : {
    code: C || "BOOK",
    titleLines: [C || "Textbook"],
    edition: "EDITION",
    callNumber: `CAT · ${C || "TEXT"}`,
    cloth: "#153C34",
    spine: "#0E2B25",
    accent: "#C29B55",
    ink: "#F7F3E9",
    plateBg: "#F7F3E9",
    plateInk: "#153C34",
    motif: "rings"
  };
}
function _s({
  code: b,
  size: C = "hero"
}) {
  const _ = Sy(b), g = C === "hero" ? 156 : 74, al = C === "hero" ? 206 : 96;
  return /* @__PURE__ */ f.jsxs(
    "svg",
    {
      className: `book-cover book-cover--${C}`,
      width: g,
      height: al,
      viewBox: "0 0 160 212",
      "aria-hidden": "true",
      focusable: "false",
      children: [
        /* @__PURE__ */ f.jsx("rect", { x: "14", y: "6", width: "142", height: "202", rx: "3", fill: "#E3DAC6", stroke: "#B7AC96", strokeWidth: "1" }),
        /* @__PURE__ */ f.jsx("line", { x1: "150", y1: "10", x2: "150", y2: "204", stroke: "#CFC4AC", strokeWidth: "1" }),
        /* @__PURE__ */ f.jsx("line", { x1: "153", y1: "10", x2: "153", y2: "204", stroke: "#DDD4C0", strokeWidth: "1" }),
        /* @__PURE__ */ f.jsx("rect", { x: "6", y: "4", width: "142", height: "202", rx: "3", fill: _.cloth }),
        /* @__PURE__ */ f.jsx("rect", { x: "6", y: "4", width: "18", height: "202", rx: "2", fill: _.spine }),
        /* @__PURE__ */ f.jsx("line", { x1: "25", y1: "5", x2: "25", y2: "205", stroke: "rgba(255,255,255,0.16)", strokeWidth: "1.2" }),
        /* @__PURE__ */ f.jsx(
          "rect",
          {
            x: "32",
            y: "14",
            width: "106",
            height: "182",
            fill: "none",
            stroke: _.accent,
            strokeWidth: "1.1",
            strokeDasharray: _.motif === "legacy" ? "4 3" : void 0,
            opacity: "0.88"
          }
        ),
        _.motif === "rings" && /* @__PURE__ */ f.jsxs("g", { stroke: _.accent, fill: "none", opacity: "0.6", strokeWidth: "1.1", children: [
          /* @__PURE__ */ f.jsx("circle", { cx: "85", cy: "130", r: "24" }),
          /* @__PURE__ */ f.jsx("circle", { cx: "85", cy: "130", r: "15" }),
          /* @__PURE__ */ f.jsx("circle", { cx: "85", cy: "130", r: "6" }),
          /* @__PURE__ */ f.jsx("line", { x1: "56", y1: "130", x2: "114", y2: "130" })
        ] }),
        _.motif === "grid" && /* @__PURE__ */ f.jsxs("g", { stroke: _.accent, fill: "none", opacity: "0.55", strokeWidth: "1.2", children: [
          /* @__PURE__ */ f.jsx("rect", { x: "59", y: "110", width: "52", height: "40" }),
          /* @__PURE__ */ f.jsx("line", { x1: "59", y1: "123", x2: "111", y2: "123" }),
          /* @__PURE__ */ f.jsx("line", { x1: "59", y1: "136", x2: "111", y2: "136" }),
          /* @__PURE__ */ f.jsx("line", { x1: "85", y1: "110", x2: "85", y2: "150" })
        ] }),
        _.motif === "nodes" && /* @__PURE__ */ f.jsxs("g", { stroke: _.accent, fill: "none", opacity: "0.72", strokeWidth: "1.2", children: [
          /* @__PURE__ */ f.jsx("line", { x1: "62", y1: "142", x2: "85", y2: "114" }),
          /* @__PURE__ */ f.jsx("line", { x1: "85", y1: "114", x2: "108", y2: "142" }),
          /* @__PURE__ */ f.jsx("line", { x1: "62", y1: "142", x2: "108", y2: "142" }),
          /* @__PURE__ */ f.jsx("circle", { cx: "85", cy: "114", r: "4.5", fill: _.accent }),
          /* @__PURE__ */ f.jsx("circle", { cx: "62", cy: "142", r: "4.5", fill: _.accent }),
          /* @__PURE__ */ f.jsx("circle", { cx: "108", cy: "142", r: "4.5", fill: _.accent })
        ] }),
        _.motif === "brackets" && /* @__PURE__ */ f.jsxs("g", { stroke: _.accent, fill: "none", opacity: "0.7", strokeWidth: "1.5", children: [
          /* @__PURE__ */ f.jsx("polyline", { points: "72,114 58,130 72,146" }),
          /* @__PURE__ */ f.jsx("polyline", { points: "98,114 112,130 98,146" }),
          /* @__PURE__ */ f.jsx("line", { x1: "89", y1: "112", x2: "81", y2: "148" })
        ] }),
        _.motif === "legacy" && /* @__PURE__ */ f.jsxs("g", { stroke: _.accent, fill: "none", opacity: "0.75", strokeWidth: "1.4", children: [
          /* @__PURE__ */ f.jsx("line", { x1: "62", y1: "114", x2: "108", y2: "146" }),
          /* @__PURE__ */ f.jsx("line", { x1: "108", y1: "114", x2: "62", y2: "146" })
        ] }),
        /* @__PURE__ */ f.jsx("rect", { x: "40", y: "23", width: "90", height: "20", fill: _.plateBg }),
        /* @__PURE__ */ f.jsx(
          "text",
          {
            x: "85",
            y: "36.5",
            textAnchor: "middle",
            fill: _.plateInk,
            fontFamily: "ui-monospace, Consolas, monospace",
            fontSize: "9.5",
            fontWeight: "700",
            letterSpacing: "0.6",
            children: _.callNumber
          }
        ),
        _.titleLines.map((N, B) => /* @__PURE__ */ f.jsx(
          "text",
          {
            x: "85",
            y: 68 + B * 20,
            textAnchor: "middle",
            fill: _.ink,
            fontFamily: "Georgia, 'Palatino Linotype', serif",
            fontSize: "16.5",
            fontWeight: "700",
            children: N
          },
          N
        )),
        /* @__PURE__ */ f.jsx("line", { x1: "48", y1: "166", x2: "122", y2: "166", stroke: _.accent, strokeWidth: "0.9", opacity: "0.7" }),
        /* @__PURE__ */ f.jsx(
          "text",
          {
            x: "85",
            y: "182",
            textAnchor: "middle",
            fill: _.accent,
            fontFamily: "ui-monospace, Consolas, monospace",
            fontSize: "8.5",
            fontWeight: "700",
            letterSpacing: "1",
            children: _.edition
          }
        )
      ]
    }
  );
}
function by({
  mode: b,
  boards: C,
  onApproveBoard: _,
  onDeclineBoard: g,
  onToggleExcludeBoard: al,
  onRefreshApproved: N,
  onResetLive: B,
  onSwitchToLive: L
}) {
  const [k, ul] = Xl.useState(null), [H, p] = Xl.useState(!1), R = async (D) => {
    ul(D);
    try {
      await _(D);
    } finally {
      ul(null);
    }
  }, j = async () => {
    p(!0);
    try {
      await N();
    } finally {
      p(!1);
    }
  };
  return /* @__PURE__ */ f.jsxs("section", { id: "connect-boards", className: "boards-section", "aria-labelledby": "boards-heading", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "section-head", children: [
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("p", { className: "eyebrow", children: b === "live" ? "Live Three-Origin Campus Federation · Consent Before Contact" : "Example Snapshot Active · Local Board Toggle" }),
        /* @__PURE__ */ f.jsx("h2", { id: "boards-heading", children: "Connect Campus Boards" })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "boards-head-actions", children: b === "example" ? /* @__PURE__ */ f.jsx("button", { type: "button", className: "btn-secondary", onClick: () => void L(), children: "Switch to Live 3-Origin Mode" }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
        /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            className: "btn-secondary",
            disabled: H,
            onClick: () => void j(),
            children: H ? "Refreshing…" : "Refresh approved boards"
          }
        ),
        /* @__PURE__ */ f.jsx("button", { type: "button", className: "btn-ghost", onClick: B, children: "Start fresh live run" })
      ] }) })
    ] }),
    /* @__PURE__ */ f.jsx("p", { className: "section-desc", children: b === "live" ? "Each campus board lives on its own origin with its own stock format. No manifest or bridge file is fetched from a peer origin until you explicitly approve contact below (or on the agent consent card). Declining prevents any request and never reuses data." : "You are inspecting the labeled local example snapshot. Toggle Hill Book Bank off to watch NET4 overtake OS3, or switch to Live 3-Origin Mode to fetch real peer origins with per-site consent." }),
    /* @__PURE__ */ f.jsx("div", { className: "boards-grid", children: C.map((D) => {
      const xl = D.boardId === "town-shelf", tl = D.status === "local_connected" || D.status === "approved_connected" || D.status === "snapshot", Sl = !!D.excluded;
      return /* @__PURE__ */ f.jsxs(
        "article",
        {
          className: `board-card ${Sl ? "board-card--excluded" : ""} ${D.status === "declined" ? "board-card--declined" : ""}`,
          children: [
            /* @__PURE__ */ f.jsxs("div", { className: "board-card__top", children: [
              /* @__PURE__ */ f.jsxs("div", { children: [
                /* @__PURE__ */ f.jsx("h3", { children: D.boardName }),
                /* @__PURE__ */ f.jsx("p", { className: "board-origin", children: /* @__PURE__ */ f.jsx("code", { children: D.networkUrl }) })
              ] }),
              /* @__PURE__ */ f.jsx(
                "span",
                {
                  className: `status-badge status-badge--${Sl ? "excluded" : D.status === "declined" ? "declined" : D.status === "unreachable" ? "unreachable" : tl ? "connected" : "pending"}`,
                  children: Sl ? "Excluded" : D.status === "local_connected" ? "Local origin" : D.status === "approved_connected" ? "Approved & live" : D.status === "snapshot" ? "Example snapshot" : D.status === "declined" ? "Declined · 0 requests" : D.status === "unreachable" ? "Unavailable" : "Awaiting consent"
                }
              )
            ] }),
            /* @__PURE__ */ f.jsxs("dl", { className: "board-meta", children: [
              /* @__PURE__ */ f.jsx("dt", { children: "Stock format" }),
              /* @__PURE__ */ f.jsx("dd", { children: D.stockFormatLabel || D.stockFormat || "Campus board" }),
              /* @__PURE__ */ f.jsx("dt", { children: "Revision" }),
              /* @__PURE__ */ f.jsx("dd", { children: /* @__PURE__ */ f.jsx("code", { children: D.sourceRevision || "Not fetched" }) }),
              /* @__PURE__ */ f.jsx("dt", { children: "Verified rows" }),
              /* @__PURE__ */ f.jsx("dd", { children: tl ? `${D.recordCount} record(s)` : "0 (no contact)" })
            ] }),
            D.purpose && !xl && b === "live" && D.status === "not_contacted" && /* @__PURE__ */ f.jsxs("p", { className: "board-purpose", children: [
              /* @__PURE__ */ f.jsx("strong", { children: "Purpose:" }),
              " ",
              D.purpose
            ] }),
            D.error && /* @__PURE__ */ f.jsx("p", { className: "board-error", role: "status", children: D.error }),
            /* @__PURE__ */ f.jsxs("div", { className: "board-card__actions", children: [
              !xl && b === "live" && /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
                /* @__PURE__ */ f.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn-primary btn-small",
                    disabled: k === D.boardId,
                    onClick: () => void R(D.boardId),
                    children: k === D.boardId ? "Contacting…" : D.status === "approved_connected" ? "Re-read live bridge" : `Approve ${D.boardName}`
                  }
                ),
                D.status !== "declined" && /* @__PURE__ */ f.jsx(
                  "button",
                  {
                    type: "button",
                    className: "btn-outline btn-small",
                    onClick: () => g(D.boardId),
                    children: "Decline contact"
                  }
                )
              ] }),
              tl && !xl && /* @__PURE__ */ f.jsx(
                "button",
                {
                  type: "button",
                  className: `btn-chip ${Sl ? "btn-chip--active" : ""}`,
                  "aria-pressed": Sl,
                  onClick: () => al(D.boardId),
                  children: Sl ? `Re-include ${D.boardName}` : `Exclude ${D.boardName}`
                }
              ),
              D.pageUrl && /* @__PURE__ */ f.jsx("a", { className: "board-link", href: D.pageUrl, target: "_blank", rel: "noopener", children: "Visit board ↗" })
            ] })
          ]
        },
        D.boardId
      );
    }) })
  ] });
}
function py({
  evaluation: b,
  selectedPath: C,
  droppedPledgeCopyIds: _,
  onToggleDropPledge: g,
  onSelectPath: al
}) {
  if (!b)
    return null;
  const N = b.bestPath ? [b.bestPath, ...b.alternativePaths] : [];
  return /* @__PURE__ */ f.jsxs(
    "section",
    {
      className: "handoff-section",
      "aria-labelledby": "handoff-heading",
      children: [
        /* @__PURE__ */ f.jsxs("div", { className: "section-head", children: [
          /* @__PURE__ */ f.jsxs("div", { children: [
            /* @__PURE__ */ f.jsx("p", { className: "eyebrow", children: "Proposed Handoff Sequence · Exact Solver Output" }),
            /* @__PURE__ */ f.jsxs("h2", { id: "handoff-heading", children: [
              "If you donate one copy of ",
              b.candidate.label,
              " (",
              b.candidate.resourceCode,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ f.jsxs("div", { className: "handoff-summary-badges", children: [
            /* @__PURE__ */ f.jsxs("span", { className: "pill pill--spruce", children: [
              C ? C.recipientCount : 0,
              " possible recipient",
              (C?.recipientCount ?? 0) === 1 ? "" : "s"
            ] }),
            /* @__PURE__ */ f.jsxs("span", { className: "pill pill--neutral", children: [
              b.directRequestCount,
              " direct request",
              b.directRequestCount === 1 ? "" : "s"
            ] }),
            b.truncated && /* @__PURE__ */ f.jsx("span", { className: "pill pill--vermilion", children: "Best found so far · search capped" })
          ] })
        ] }),
        N.length > 1 && /* @__PURE__ */ f.jsxs("div", { className: "path-picker", role: "group", "aria-label": "Alternative valid paths", children: [
          /* @__PURE__ */ f.jsx("span", { className: "path-picker__label", children: "Choose a path (policy defaults to longest):" }),
          /* @__PURE__ */ f.jsx("div", { className: "path-picker__buttons", children: N.map((B, L) => {
            const k = C?.pathId === B.pathId, ul = B.steps.map((R) => R.recipientLabel).join(" → "), H = b.bestPath?.recipientCount ?? 0, p = L === 0 ? `Longest (${B.recipientCount})` : B.recipientCount < H ? `Shorter option (${B.recipientCount})` : `Alternative (${B.recipientCount})`;
            return /* @__PURE__ */ f.jsxs(
              "button",
              {
                type: "button",
                className: `btn-chip ${k ? "btn-chip--active" : ""}`,
                "aria-pressed": k,
                onClick: () => al(b.candidate.candidateId, B.pathId),
                children: [
                  p,
                  ": ",
                  ul
                ]
              },
              B.pathId
            );
          }) })
        ] }),
        !C || C.steps.length === 0 ? /* @__PURE__ */ f.jsxs("div", { className: "blocked-card blocked-card--empty", role: "status", children: [
          /* @__PURE__ */ f.jsx("div", { className: "blocked-card__book", children: /* @__PURE__ */ f.jsx(_s, { code: b.candidate.resourceCode, size: "step" }) }),
          /* @__PURE__ */ f.jsxs("div", { children: [
            /* @__PURE__ */ f.jsxs("h3", { children: [
              "No eligible recipients for ",
              b.candidate.resourceCode
            ] }),
            /* @__PURE__ */ f.jsx("p", { children: b.blockedIfEmpty?.message || "No connected campus request matches this exact edition." }),
            /* @__PURE__ */ f.jsx("p", { className: "muted-note", children: "Exact edition matching is enforced by board-owned validators; compatibility is never inferred from a similar title." })
          ] })
        ] }) : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          /* @__PURE__ */ f.jsx("ol", { className: "handoff-steps", children: C.steps.map((B) => {
            const L = B.unlockedRelease, k = !!(L && _.includes(L.copyId));
            return /* @__PURE__ */ f.jsxs("li", { className: "handoff-step", children: [
              /* @__PURE__ */ f.jsxs("div", { className: "handoff-step__visual", children: [
                /* @__PURE__ */ f.jsxs("span", { className: "step-num", children: [
                  "STEP 0",
                  B.stepNumber
                ] }),
                /* @__PURE__ */ f.jsx(_s, { code: B.resourceCode, size: "step" }),
                /* @__PURE__ */ f.jsx("code", { className: "copy-tag", children: B.copyId })
              ] }),
              /* @__PURE__ */ f.jsxs("div", { className: "handoff-step__body", children: [
                /* @__PURE__ */ f.jsx("p", { className: "step-origin", children: B.copyOrigin === "donor" ? "Donor copy arrives at pickup desk" : `Conditional pledge from ${B.copySourceParticipantLabel} (${B.copySourceBoardName})` }),
                /* @__PURE__ */ f.jsxs("h3", { className: "step-headline", children: [
                  /* @__PURE__ */ f.jsx("strong", { children: B.recipientLabel }),
                  " receives ",
                  /* @__PURE__ */ f.jsx("strong", { children: B.resourceCode })
                ] }),
                /* @__PURE__ */ f.jsxs("p", { className: "step-source", children: [
                  "Fact supplied by ",
                  /* @__PURE__ */ f.jsx("strong", { children: B.recipientBoardName }),
                  " ·",
                  " ",
                  /* @__PURE__ */ f.jsx("code", { children: B.recipientRequestId }),
                  " · rev",
                  " ",
                  /* @__PURE__ */ f.jsx("code", { children: B.recipientSourceRevision }),
                  " · Wait order #",
                  B.waitOrder
                ] }),
                /* @__PURE__ */ f.jsxs("p", { className: "step-rule", children: [
                  "Matched rule: ",
                  /* @__PURE__ */ f.jsx("span", { children: B.eligibilityEvidence.requestedRule })
                ] }),
                B.competingRecipientsByWaitOrder.length > 0 && /* @__PURE__ */ f.jsxs("p", { className: "step-competing", children: [
                  "Other eligible requests by wait order:",
                  " ",
                  B.competingRecipientsByWaitOrder.map((ul) => `${ul.participantLabel} (#${ul.waitOrder}, ${ul.boardName})`).join(" · ")
                ] }),
                /* @__PURE__ */ f.jsx("div", { className: "step-release", children: L ? /* @__PURE__ */ f.jsxs("div", { className: `release-box ${k ? "release-box--dropped" : ""}`, children: [
                  /* @__PURE__ */ f.jsxs("div", { children: [
                    /* @__PURE__ */ f.jsx("span", { className: "release-label", children: k ? "Scenario assumption: pledge falls through (source unchanged)" : "Becomes available only after receipt:" }),
                    /* @__PURE__ */ f.jsxs("p", { className: "release-detail", children: [
                      /* @__PURE__ */ f.jsx("strong", { children: L.resourceCode }),
                      " (",
                      L.rawLabel,
                      ") · copy",
                      " ",
                      /* @__PURE__ */ f.jsx("code", { children: L.copyId })
                    ] })
                  ] }),
                  /* @__PURE__ */ f.jsx(
                    "button",
                    {
                      type: "button",
                      className: `btn-whatif ${k ? "btn-whatif--active" : ""}`,
                      "aria-pressed": k,
                      onClick: () => g(L.copyId),
                      children: k ? `Restore ${B.recipientLabel}'s pledge` : "What if this pledge falls through?"
                    }
                  )
                ] }) : /* @__PURE__ */ f.jsxs("p", { className: "release-none", children: [
                  "No outgoing pledge — ",
                  B.recipientLabel,
                  " participates with nothing to give."
                ] }) })
              ] })
            ] }, B.recipientRequestId);
          }) }),
          /* @__PURE__ */ f.jsxs("div", { className: "blocked-card", role: "status", children: [
            /* @__PURE__ */ f.jsx("span", { className: "blocked-card__code", children: C.blockedContinuation.code }),
            /* @__PURE__ */ f.jsx("p", { className: "blocked-card__msg", children: C.blockedContinuation.message })
          ] })
        ] })
      ]
    },
    `${b.candidate.candidateId}-${C?.pathId || "empty"}-${_.join(",")}`
  );
}
function Ty({ open: b, onClose: C, snapshot: _ }) {
  const g = Xl.useRef(null);
  Xl.useEffect(() => {
    const N = g.current;
    N && (b && !N.open ? N.showModal() : !b && N.open && N.close());
  }, [b]);
  const al = _.boards.filter(
    (N) => N.excluded || N.status === "declined" || N.status === "unreachable" || N.status === "not_contacted"
  );
  return /* @__PURE__ */ f.jsx(
    "dialog",
    {
      ref: g,
      className: "evidence-drawer",
      "aria-labelledby": "how-we-know-title",
      onCancel: (N) => {
        N.preventDefault(), C();
      },
      onClick: (N) => {
        N.target === g.current && C();
      },
      children: /* @__PURE__ */ f.jsxs("div", { className: "evidence-drawer__sheet", children: [
        /* @__PURE__ */ f.jsxs("header", { className: "evidence-drawer__header", children: [
          /* @__PURE__ */ f.jsxs("div", { children: [
            /* @__PURE__ */ f.jsx("p", { className: "eyebrow", children: "Provenance & Verified Tool Events" }),
            /* @__PURE__ */ f.jsx("h1", { id: "how-we-know-title", children: "How we know" })
          ] }),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: "btn-outline btn-small",
              autoFocus: !0,
              onClick: C,
              children: "Close drawer"
            }
          )
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "evidence-drawer__body", children: [
          /* @__PURE__ */ f.jsxs("section", { className: "drawer-block", children: [
            /* @__PURE__ */ f.jsx("h2", { children: "Active Session & Inference Disclosure" }),
            /* @__PURE__ */ f.jsxs("p", { children: [
              /* @__PURE__ */ f.jsx("strong", { children: "Mode:" }),
              " ",
              _.mode === "example" ? "Example mode (local snapshot — no live peer traffic)" : "Live three-origin campus network"
            ] }),
            /* @__PURE__ */ f.jsx("p", { className: "muted-note", children: _.providerDisclosure }),
            /* @__PURE__ */ f.jsx("p", { className: "muted-note", children: "Verified tool results and solver arithmetic are kept strictly separate from free-form model prose. Hidden model reasoning and API keys are never displayed or sent to peers." })
          ] }),
          /* @__PURE__ */ f.jsxs("section", { className: "drawer-block", children: [
            /* @__PURE__ */ f.jsx("h2", { children: "Campus Network URLs & Source Revisions" }),
            /* @__PURE__ */ f.jsx("ul", { className: "provenance-list", children: _.boards.map((N) => /* @__PURE__ */ f.jsxs("li", { children: [
              /* @__PURE__ */ f.jsx("strong", { children: N.boardName }),
              " (",
              N.status,
              N.excluded ? " · excluded" : "",
              ")",
              /* @__PURE__ */ f.jsx("br", {}),
              /* @__PURE__ */ f.jsx("code", { children: N.networkUrl }),
              " · rev ",
              /* @__PURE__ */ f.jsx("code", { children: N.sourceRevision || "none" }),
              N.fetchedUrls?.manifest && /* @__PURE__ */ f.jsxs("div", { className: "sub-meta", children: [
                "Manifest: ",
                /* @__PURE__ */ f.jsx("code", { children: new URL(N.fetchedUrls.manifest).href }),
                /* @__PURE__ */ f.jsx("br", {}),
                "Network: ",
                /* @__PURE__ */ f.jsx("code", { children: N.fetchedUrls.hocon ? new URL(N.fetchedUrls.hocon).href : "" })
              ] })
            ] }, N.boardId)) })
          ] }),
          al.length > 0 && /* @__PURE__ */ f.jsxs("section", { className: "drawer-block", children: [
            /* @__PURE__ */ f.jsx("h2", { children: "Unavailable, Declined, or Uncontacted Boards" }),
            /* @__PURE__ */ f.jsx("ul", { className: "provenance-list", children: al.map((N) => /* @__PURE__ */ f.jsxs("li", { children: [
              /* @__PURE__ */ f.jsx("strong", { children: N.boardName }),
              " — ",
              N.excluded ? "Excluded in scenario" : N.status,
              N.error ? `: ${N.error}` : ". Not silently replaced with demo data."
            ] }, N.boardId)) })
          ] }),
          /* @__PURE__ */ f.jsxs("section", { className: "drawer-block", children: [
            /* @__PURE__ */ f.jsxs("h2", { children: [
              "Approved & Declined Contacts (",
              _.evidence.consentLog.length,
              ")"
            ] }),
            _.evidence.consentLog.length === 0 ? /* @__PURE__ */ f.jsx("p", { className: "muted-note", children: "No third-party contact decisions recorded in this live run yet." }) : /* @__PURE__ */ f.jsx("ul", { className: "provenance-list", children: _.evidence.consentLog.map((N) => /* @__PURE__ */ f.jsxs("li", { children: [
              /* @__PURE__ */ f.jsx("strong", { children: N.decision.toUpperCase() }),
              " · ",
              N.peerLabel,
              " (",
              /* @__PURE__ */ f.jsx("code", { children: N.peerOrigin }),
              ") via",
              " ",
              N.via
            ] }, N.id)) })
          ] }),
          /* @__PURE__ */ f.jsxs("section", { className: "drawer-block", children: [
            /* @__PURE__ */ f.jsx("h2", { children: "Matched & Rejected Edition Rules" }),
            /* @__PURE__ */ f.jsxs("ul", { className: "provenance-list", children: [
              (_.mode === "example" ? _.plan.evaluations.flatMap((N) => N.bestPath?.steps || []) : _.evidence.records).map((N, B) => "eligibilityEvidence" in N ? /* @__PURE__ */ f.jsxs("li", { children: [
                /* @__PURE__ */ f.jsxs("strong", { children: [
                  N.recipientBoardName,
                  ":"
                ] }),
                " ",
                N.eligibilityEvidence.requestedRule
              ] }, `step-${B}`) : /* @__PURE__ */ f.jsxs("li", { children: [
                /* @__PURE__ */ f.jsxs("strong", { children: [
                  N.boardName,
                  ":"
                ] }),
                " ",
                N.requestedRule || N.requestedResourceCode,
                N.releaseRule ? ` | Release: ${N.releaseRule}` : ""
              ] }, N.requestId)),
              _.evidence.editionChecks.map((N) => /* @__PURE__ */ f.jsxs("li", { className: N.status !== "verified" ? "rule-rejected" : "", children: [
                /* @__PURE__ */ f.jsxs("strong", { children: [
                  "[",
                  N.status.toUpperCase(),
                  "]"
                ] }),
                " Query “",
                N.query,
                "” on",
                " ",
                /* @__PURE__ */ f.jsx("code", { children: N.boardId }),
                ": ",
                N.rule || N.reason
              ] }, N.id))
            ] })
          ] }),
          /* @__PURE__ */ f.jsxs("section", { className: "drawer-block", children: [
            /* @__PURE__ */ f.jsxs("h2", { children: [
              "Verified Action Receipts (",
              _.evidence.receipts.length,
              ")"
            ] }),
            _.evidence.receipts.length === 0 ? /* @__PURE__ */ f.jsx("p", { className: "muted-note", children: "No verified tool receipts recorded yet." }) : /* @__PURE__ */ f.jsx("ul", { className: "provenance-list", children: _.evidence.receipts.map((N) => /* @__PURE__ */ f.jsxs("li", { children: [
              /* @__PURE__ */ f.jsx("code", { children: N.action }),
              " on ",
              /* @__PURE__ */ f.jsx("code", { children: N.origin }),
              " (",
              N.effect,
              ") —",
              " ",
              /* @__PURE__ */ f.jsx("strong", { children: N.status }),
              /* @__PURE__ */ f.jsxs("div", { className: "sub-meta", children: [
                "Receipt ID: ",
                /* @__PURE__ */ f.jsx("code", { children: N.requestId }),
                " · ",
                N.summary
              ] })
            ] }, N.id)) })
          ] })
        ] })
      ] })
    }
  );
}
function Ey({
  open: b,
  onClose: C,
  snapshot: _,
  onCheckDraft: g,
  onSaveDraft: al
}) {
  const N = Xl.useRef(null), B = _.selectedEval?.candidate.resourceCode && ["OS3", "NET4", "CPP5", "DB2"].includes(_.selectedEval.candidate.resourceCode) ? _.selectedEval.candidate.resourceCode : "OS3", [L, k] = Xl.useState("Alumni Donor"), [ul, H] = Xl.useState(B), [p, R] = Xl.useState(""), [j, D] = Xl.useState("edit"), [xl, tl] = Xl.useState(""), [Sl, kl] = Xl.useState(null);
  Xl.useEffect(() => {
    H(B);
  }, [B, b]), Xl.useEffect(() => {
    const el = N.current;
    el && (b && !el.open ? (D("edit"), tl(""), kl(null), el.showModal()) : !b && el.open && el.close());
  }, [b]);
  const le = (el) => {
    el.preventDefault();
    const $ = g({
      donorLabel: L,
      candidateCode: ul,
      note: p,
      expectedVersion: _.version
    });
    if (!$.ok) {
      tl($.reason);
      return;
    }
    tl(""), kl($.normalized), D("review");
  }, pt = () => {
    const el = al({
      donorLabel: L,
      candidateCode: ul,
      note: p,
      expectedVersion: _.version
    });
    if (!el.ok) {
      tl(el.reason), D("edit");
      return;
    }
    C();
  }, Tt = JSON.stringify(
    {
      action: "save_draft_plan",
      destination: "Town Shelf (local browser tab only — no external write)",
      arguments: {
        donorLabel: L.trim(),
        candidateCode: ul,
        note: p.trim(),
        expectedVersion: _.version
      }
    },
    null,
    2
  );
  return /* @__PURE__ */ f.jsxs(
    "dialog",
    {
      ref: N,
      className: "proposal-modal",
      "aria-labelledby": "save-proposal-title",
      onCancel: (el) => {
        el.preventDefault(), C();
      },
      children: [
        /* @__PURE__ */ f.jsx("h1", { id: "save-proposal-title", children: j === "edit" ? "Prepare a Local Handoff Proposal" : "Review & Confirm Local Draft" }),
        j === "edit" ? /* @__PURE__ */ f.jsxs("form", { onSubmit: le, className: "modal-form", noValidate: !0, children: [
          /* @__PURE__ */ f.jsx("p", { className: "muted-note", children: "Creates a printable handoff sheet stored only in this browser tab. No payment, real reservation, or student contact is sent." }),
          /* @__PURE__ */ f.jsxs("div", { className: "field-row", children: [
            /* @__PURE__ */ f.jsx("label", { htmlFor: "proposal-donor-label", children: "Donor label or initials" }),
            /* @__PURE__ */ f.jsx(
              "input",
              {
                id: "proposal-donor-label",
                type: "text",
                maxLength: 60,
                value: L,
                onChange: (el) => k(el.target.value),
                required: !0,
                autoFocus: !0
              }
            )
          ] }),
          /* @__PURE__ */ f.jsxs("div", { className: "field-row", children: [
            /* @__PURE__ */ f.jsx("label", { htmlFor: "proposal-book-code", children: "Textbook edition to sponsor" }),
            /* @__PURE__ */ f.jsxs(
              "select",
              {
                id: "proposal-book-code",
                value: ul,
                onChange: (el) => H(el.target.value),
                children: [
                  /* @__PURE__ */ f.jsx("option", { value: "OS3", children: "OS3 · Operating Systems, 3rd edition" }),
                  /* @__PURE__ */ f.jsx("option", { value: "NET4", children: "NET4 · Computer Networks, 4th edition" }),
                  /* @__PURE__ */ f.jsx("option", { value: "CPP5", children: "CPP5 · C++ Foundations, 5th edition" }),
                  /* @__PURE__ */ f.jsx("option", { value: "DB2", children: "DB2 · Database Systems, 2nd edition" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ f.jsxs("div", { className: "field-row", children: [
            /* @__PURE__ */ f.jsx("label", { htmlFor: "proposal-note", children: "Optional exchange-desk note" }),
            /* @__PURE__ */ f.jsx(
              "input",
              {
                id: "proposal-note",
                type: "text",
                maxLength: 240,
                placeholder: "e.g. Bringing copy to Kohima Commons Desk A at 10:00",
                value: p,
                onChange: (el) => R(el.target.value)
              }
            )
          ] }),
          xl && /* @__PURE__ */ f.jsx("p", { className: "form-error", role: "alert", children: xl }),
          /* @__PURE__ */ f.jsxs("div", { className: "modal-actions", children: [
            /* @__PURE__ */ f.jsx("button", { type: "submit", className: "btn-primary", children: "Review exact proposal" }),
            /* @__PURE__ */ f.jsx("button", { type: "button", className: "btn-outline", onClick: C, children: "Keep editing" })
          ] })
        ] }) : /* @__PURE__ */ f.jsxs("div", { className: "modal-review", children: [
          /* @__PURE__ */ f.jsx("p", { children: "Confirm that you want to save this local draft proposal in your browser tab. No external site will be written to." }),
          Sl && /* @__PURE__ */ f.jsxs("dl", { className: "review-dl", children: [
            /* @__PURE__ */ f.jsx("dt", { children: "Destination" }),
            /* @__PURE__ */ f.jsx("dd", { children: "Town Shelf (local browser tab only)" }),
            /* @__PURE__ */ f.jsx("dt", { children: "Donor label" }),
            /* @__PURE__ */ f.jsx("dd", { children: Sl.donorLabel }),
            /* @__PURE__ */ f.jsx("dt", { children: "Sponsored copy" }),
            /* @__PURE__ */ f.jsxs("dd", { children: [
              Sl.bookTitle,
              " (",
              /* @__PURE__ */ f.jsx("code", { children: Sl.candidateCode }),
              ")"
            ] }),
            /* @__PURE__ */ f.jsx("dt", { children: "Proposed chain" }),
            /* @__PURE__ */ f.jsxs("dd", { children: [
              Sl.recipientCount,
              " possible recipients:",
              " ",
              Sl.steps.map((el) => `${el.recipientLabel} (${el.resourceCode})`).join(" → ")
            ] }),
            /* @__PURE__ */ f.jsx("dt", { children: "Pickup desk" }),
            /* @__PURE__ */ f.jsx("dd", { children: Sl.pickupPoint }),
            /* @__PURE__ */ f.jsx("dt", { children: "Status" }),
            /* @__PURE__ */ f.jsx("dd", { children: "Pending physical confirmation" })
          ] }),
          /* @__PURE__ */ f.jsxs("details", { className: "tech-details", children: [
            /* @__PURE__ */ f.jsx("summary", { children: "Technical details (exact local action arguments)" }),
            /* @__PURE__ */ f.jsx("pre", { children: Tt })
          ] }),
          /* @__PURE__ */ f.jsxs("div", { className: "modal-actions", children: [
            /* @__PURE__ */ f.jsx("button", { type: "button", className: "btn-primary", onClick: pt, children: "Save draft proposal" }),
            /* @__PURE__ */ f.jsx("button", { type: "button", className: "btn-outline", autoFocus: !0, onClick: () => D("edit"), children: "Back to edit" }),
            /* @__PURE__ */ f.jsx("button", { type: "button", className: "btn-ghost", onClick: C, children: "Cancel without saving" })
          ] })
        ] })
      ]
    }
  );
}
function Ny({ proposal: b }) {
  return /* @__PURE__ */ f.jsxs("section", { className: "handoff-sheet", "aria-labelledby": "sheet-heading", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "section-head", children: [
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("p", { className: "eyebrow", children: "Printable Exchange-Day Handoff Sheet · Demo Records" }),
        /* @__PURE__ */ f.jsxs("h2", { id: "sheet-heading", children: [
          "Proposal ",
          b.proposalId,
          " · ",
          b.bookTitle,
          " (",
          b.candidateCode,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("button", { type: "button", className: "btn-primary no-print", onClick: () => window.print(), children: "Print handoff sheet" })
    ] }),
    /* @__PURE__ */ f.jsxs("p", { className: "sheet-meta", children: [
      /* @__PURE__ */ f.jsx("strong", { children: "Donor:" }),
      " ",
      b.donorLabel,
      " · ",
      /* @__PURE__ */ f.jsx("strong", { children: "Pickup desk:" }),
      " ",
      b.pickupPoint,
      " ·",
      " ",
      /* @__PURE__ */ f.jsx("strong", { children: "Mode:" }),
      " ",
      b.mode === "example" ? "Example snapshot" : "Live campus network",
      " ·",
      " ",
      /* @__PURE__ */ f.jsx("strong", { children: "Status:" }),
      " ",
      /* @__PURE__ */ f.jsx("span", { className: "pending-stamp", children: "PENDING PHYSICAL CONFIRMATION" })
    ] }),
    /* @__PURE__ */ f.jsx("p", { className: "muted-note", children: "Every physical handoff below must be confirmed in person by real participants. No personal contact details are stored or printed." }),
    /* @__PURE__ */ f.jsx("div", { className: "table-wrap", children: /* @__PURE__ */ f.jsxs("table", { children: [
      /* @__PURE__ */ f.jsxs("caption", { children: [
        "One row per physical textbook copy in proposal ",
        b.proposalId
      ] }),
      /* @__PURE__ */ f.jsx("thead", { children: /* @__PURE__ */ f.jsxs("tr", { children: [
        /* @__PURE__ */ f.jsx("th", { scope: "col", children: "Step" }),
        /* @__PURE__ */ f.jsx("th", { scope: "col", children: "Physical Copy ID" }),
        /* @__PURE__ */ f.jsx("th", { scope: "col", children: "Edition" }),
        /* @__PURE__ */ f.jsx("th", { scope: "col", children: "Origin of Copy" }),
        /* @__PURE__ */ f.jsx("th", { scope: "col", children: "Proposed Recipient" }),
        /* @__PURE__ */ f.jsx("th", { scope: "col", children: "Board & Revision" }),
        /* @__PURE__ */ f.jsx("th", { scope: "col", children: "Status" })
      ] }) }),
      /* @__PURE__ */ f.jsx("tbody", { children: b.steps.map((C) => /* @__PURE__ */ f.jsxs("tr", { children: [
        /* @__PURE__ */ f.jsxs("td", { children: [
          "#",
          C.stepNumber
        ] }),
        /* @__PURE__ */ f.jsx("td", { children: /* @__PURE__ */ f.jsx("code", { children: C.copyId }) }),
        /* @__PURE__ */ f.jsx("td", { children: /* @__PURE__ */ f.jsx("strong", { children: C.resourceCode }) }),
        /* @__PURE__ */ f.jsx("td", { children: C.copyOrigin === "donor" ? `Donor (${b.donorLabel})` : `${C.copySourceParticipantLabel} (${C.copySourceBoardName})` }),
        /* @__PURE__ */ f.jsxs("td", { children: [
          C.recipientLabel,
          " (",
          /* @__PURE__ */ f.jsx("code", { children: C.recipientRequestId }),
          ")"
        ] }),
        /* @__PURE__ */ f.jsxs("td", { children: [
          C.recipientBoardName,
          " · ",
          /* @__PURE__ */ f.jsx("code", { children: C.recipientSourceRevision })
        ] }),
        /* @__PURE__ */ f.jsx("td", { children: /* @__PURE__ */ f.jsx("span", { className: "pending-stamp", children: "PENDING" }) })
      ] }, C.copyId)) })
    ] }) })
  ] });
}
const xy = [
  "I can sponsor one textbook. Which title could help the most students?",
  "Why not C++ Foundations if more people want it?",
  "What if I bring Computer Networks 4th edition instead?",
  "I found the second edition of Operating Systems. Does that change your answer?"
];
function _y() {
  const [b, C] = Xl.useState(() => Ql.page.getUiSnapshot()), [_, g] = Xl.useState(!1), [al, N] = Xl.useState(!1);
  Xl.useEffect(() => (C(Ql.page.getUiSnapshot()), Ql.page.subscribe((j) => C(j))), []);
  const B = b.boards.filter(
    (j) => !j.excluded && (j.status === "local_connected" || j.status === "approved_connected" || j.status === "snapshot")
  ).length, L = b.plan.evaluations.find(
    (j) => j.candidate.candidateId === b.plan.recommendedCandidateId
  ), k = b.plan.tiedWinnerIds.length > 1, ul = b.savedProposals.length > 0 ? b.savedProposals[b.savedProposals.length - 1] : null, H = b.boards.some(
    (j) => j.boardId === "hill-book-bank" && (j.excluded || j.status === "declined")
  );
  let p = "", R = "";
  return b.isTestingOs2 && L ? (p = `With Operating Systems 2nd edition (OS2), ${L.candidate.label} (${L.candidate.resourceCode}) wins with ${L.maxRecipients} possible recipients.`, R = "Town Shelf's exact-edition validator confirmed OS2 does not satisfy Azo's OS3 request (0 recipients).") : H && L ? (p = `Without Hill Book Bank, ${L.candidate.label} (${L.candidate.resourceCode}) becomes the strongest option (${L.maxRecipients} possible recipients).`, R = "OS3 now stops at Azo because Hill Book Bank's DB2 → NET4 link is unavailable or declined; declined data is never reused.") : b.session.droppedPledgeCopyIds.length > 0 && L ? (p = k ? `Without that pledge, ${b.plan.tiedWinnerIds.length} options tie at ${L.maxRecipients} possible recipients each.` : `Without that pledge, ${L.candidate.resourceCode} reaches ${L.maxRecipients} possible recipients.`, R = "Scenario simulation only — the source campus board's published record was not edited or withdrawn.") : B < 3 ? (p = `Partial view: ${B} of 3 campus boards connected (${b.plan.activeBoardIds.join(", ")}).`, R = "Approve Hill Book Bank & River Exchange below for real three-origin handoffs, or click Explore the example to inspect the full 4-student chain immediately with no key.") : L && (p = `${L.candidate.label} (${L.candidate.resourceCode}) has ${L.directRequestCount} direct request, yet could reach ${L.maxRecipients} students.`, R = "The least requested title starts the longest chain: 1 donated copy plus 3 voluntary conditional pledges across three independent campus boards."), /* @__PURE__ */ f.jsxs("div", { className: "exhibition-shell", children: [
    /* @__PURE__ */ f.jsx("div", { className: "visually-hidden", "aria-live": "polite", "aria-atomic": "true", children: b.session.statusAnnouncement }),
    /* @__PURE__ */ f.jsx("header", { className: "site-header", children: /* @__PURE__ */ f.jsxs("div", { className: "container masthead", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "masthead__left", children: [
        /* @__PURE__ */ f.jsxs("p", { id: "demo-banner-text", className: "stamp-kicker", children: [
          b.demoBanner,
          " · ",
          b.eventName,
          " · ",
          b.pickupPoint
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "brand-row", children: [
          /* @__PURE__ */ f.jsx("span", { className: "brand-wordmark", children: "ONE MORE COPY" }),
          /* @__PURE__ */ f.jsx(
            "span",
            {
              className: `mode-badge ${b.mode === "example" ? "mode-badge--example" : "mode-badge--live"}`,
              children: b.mode === "example" ? "Example mode · Local snapshot (no key)" : `Live campus network · ${B}/3 boards`
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "masthead__actions no-print", children: [
        b.mode === "live" ? /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            className: "btn-ochre",
            onClick: () => void Ql.page.setMode("example"),
            children: "Explore the example (no key)"
          }
        ) : /* @__PURE__ */ f.jsx(
          "button",
          {
            type: "button",
            className: "btn-secondary",
            onClick: () => void Ql.page.setMode("live"),
            children: "Return to Live network"
          }
        ),
        /* @__PURE__ */ f.jsxs(
          "button",
          {
            type: "button",
            className: "btn-outline",
            "aria-haspopup": "dialog",
            "aria-expanded": _,
            onClick: () => g(!0),
            children: [
              "How we know (",
              b.evidence.receipts.length,
              ")"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ f.jsxs("main", { id: "main-content", className: "container", tabIndex: -1, children: [
      /* @__PURE__ */ f.jsxs("section", { className: "hero-exhibition", "aria-labelledby": "hero-question", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "hero-copy", children: [
          /* @__PURE__ */ f.jsx("h1", { id: "hero-question", children: "Which book should I give?" }),
          /* @__PURE__ */ f.jsxs("p", { className: "hero-promise", children: [
            "You can sponsor ",
            /* @__PURE__ */ f.jsx("strong", { children: "one textbook" }),
            " for campus exchange day. Direct request counts show popularity; possible recipients show who a single copy could reach when students voluntarily pass on a book they own after receiving what they need."
          ] })
        ] }),
        /* @__PURE__ */ f.jsxs("div", { className: "hero-controls no-print", role: "toolbar", "aria-label": "Planner actions", children: [
          /* @__PURE__ */ f.jsx("a", { className: "btn-primary", href: "#connect-boards", children: "Connect campus boards" }),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: "btn-secondary",
              onClick: () => {
                const j = b.plan.recommendedCandidateId;
                j && Ql.page.selectCandidate(j), document.getElementById("handoff-heading")?.scrollIntoView({ behavior: "auto", block: "start" });
              },
              children: "Compare my options"
            }
          ),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: `btn-chip ${b.isTestingOs2 ? "btn-chip--active" : ""}`,
              "aria-pressed": b.isTestingOs2,
              onClick: () => Ql.page.toggleSecondEditionTest(!b.isTestingOs2),
              children: b.isTestingOs2 ? "Restore OS 3rd ed. (OS3)" : "Test OS 2nd ed. (OS2)"
            }
          ),
          /* @__PURE__ */ f.jsx(
            "button",
            {
              type: "button",
              className: "btn-outline",
              onClick: () => N(!0),
              children: "Save proposal"
            }
          )
        ] }),
        /* @__PURE__ */ f.jsx("div", { className: "shelf-grid", role: "list", "aria-label": "Donor textbook options", children: b.plan.evaluations.map((j) => {
          const D = b.selectedEval?.candidate.candidateId === j.candidate.candidateId, xl = b.plan.tiedWinnerIds.includes(j.candidate.candidateId) && j.maxRecipients > 0;
          return /* @__PURE__ */ f.jsx("div", { role: "listitem", className: "shelf-item", children: /* @__PURE__ */ f.jsxs(
            "button",
            {
              type: "button",
              className: `book-card ${D ? "book-card--selected" : ""} ${xl ? "book-card--winner" : ""}`,
              "aria-pressed": D,
              onClick: () => Ql.page.selectCandidate(j.candidate.candidateId),
              children: [
                /* @__PURE__ */ f.jsxs("div", { className: "book-card__stamp-row", children: [
                  /* @__PURE__ */ f.jsx("code", { className: "book-card__code", children: j.candidate.resourceCode }),
                  xl && /* @__PURE__ */ f.jsx("span", { className: "winner-stamp", children: k ? "Tied strongest" : "Longest chain" }),
                  j.maxRecipients === 0 && /* @__PURE__ */ f.jsx("span", { className: "incompatible-stamp", children: "0 eligible" })
                ] }),
                /* @__PURE__ */ f.jsx("div", { className: "book-card__cover", children: /* @__PURE__ */ f.jsx(_s, { code: j.candidate.resourceCode, size: "hero" }) }),
                /* @__PURE__ */ f.jsxs("div", { className: "book-card__title", children: [
                  /* @__PURE__ */ f.jsx("strong", { children: j.candidate.label }),
                  /* @__PURE__ */ f.jsx("span", { children: j.candidate.subtitle })
                ] }),
                /* @__PURE__ */ f.jsxs("div", { className: "book-metrics", children: [
                  /* @__PURE__ */ f.jsxs("div", { className: "metric", children: [
                    /* @__PURE__ */ f.jsx("span", { className: "metric__label", children: "Direct requests" }),
                    /* @__PURE__ */ f.jsx("span", { className: "metric__value metric__value--muted", children: j.directRequestCount })
                  ] }),
                  /* @__PURE__ */ f.jsxs("div", { className: "metric metric--impact", children: [
                    /* @__PURE__ */ f.jsx("span", { className: "metric__label", children: "Possible recipients" }),
                    /* @__PURE__ */ f.jsx("span", { className: "metric__value", children: j.maxRecipients })
                  ] })
                ] })
              ]
            }
          ) }, j.candidate.candidateId);
        }) }),
        /* @__PURE__ */ f.jsxs("div", { className: "verdict-strip", role: "status", children: [
          /* @__PURE__ */ f.jsx("p", { className: "verdict-strip__lead", children: p }),
          /* @__PURE__ */ f.jsx("p", { className: "verdict-strip__sub", children: R })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx(
        py,
        {
          evaluation: b.selectedEval,
          selectedPath: b.selectedPath,
          droppedPledgeCopyIds: b.session.droppedPledgeCopyIds,
          onToggleDropPledge: (j) => Ql.page.toggleDropPledge(j),
          onSelectPath: (j, D) => Ql.page.selectPath(j, D)
        }
      ),
      ul && /* @__PURE__ */ f.jsx(Ny, { proposal: ul }),
      /* @__PURE__ */ f.jsx(
        by,
        {
          mode: b.mode,
          boards: b.boards,
          onApproveBoard: async (j) => {
            await Ql.page.approveAndFetchPeerBoard(j);
          },
          onDeclineBoard: (j) => {
            Ql.page.declinePeerBoard(j);
          },
          onToggleExcludeBoard: (j) => {
            Ql.page.toggleExcludeBoard(j);
          },
          onRefreshApproved: async () => {
            await Ql.page.refreshApprovedBoards();
          },
          onResetLive: () => {
            Ql.page.resetLiveSession();
          },
          onSwitchToLive: async () => {
            await Ql.page.setMode("live");
          }
        }
      ),
      /* @__PURE__ */ f.jsxs("section", { className: "ask-strip no-print", "aria-labelledby": "ask-strip-heading", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("p", { className: "eyebrow", children: "Natural-Language Agent Questions" }),
          /* @__PURE__ */ f.jsx("h2", { id: "ask-strip-heading", children: "Ask the live multi-campus agents" }),
          /* @__PURE__ */ f.jsx("p", { className: "muted-note", children: "Click any question below to send it to the Open Agentic Web browser assistant (requires an AI key in settings below or a configured inference relay)." })
        ] }),
        /* @__PURE__ */ f.jsx("div", { className: "example-chips", children: xy.map((j) => /* @__PURE__ */ f.jsxs(
          "button",
          {
            type: "button",
            className: "btn-chip",
            onClick: () => {
              window.__omcAskAgent?.(j);
            },
            children: [
              "“",
              j,
              "”"
            ]
          },
          j
        )) })
      ] })
    ] }),
    /* @__PURE__ */ f.jsx(Ty, { open: _, onClose: () => g(!1), snapshot: b }),
    /* @__PURE__ */ f.jsx(
      Ey,
      {
        open: al,
        onClose: () => N(!1),
        snapshot: b,
        onCheckDraft: (j) => Ql.page.checkDraftPlan(j),
        onSaveDraft: (j) => Ql.page.saveDraftPlan(j)
      }
    )
  ] });
}
const sm = document.getElementById("planner-root");
sm && gy.createRoot(sm).render(
  /* @__PURE__ */ f.jsx(oy.StrictMode, { children: /* @__PURE__ */ f.jsx(_y, {}) })
);
