"use client";
(() => {
  var Qn = { LEFT: 0, MIDDLE: 1, RIGHT: 2, ROTATE: 0, DOLLY: 1, PAN: 2 },
    ti = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 },
    zc = 0,
    $a = 1,
    Hc = 2;
  var Ka = 1,
    kc = 2,
    Sn = 3,
    Ln = 0,
    Ce = 1,
    je = 2,
    Qe = 0,
    fi = 1,
    ln = 2,
    Ja = 3,
    ja = 4,
    Vc = 5,
    Yn = 100,
    Gc = 101,
    Wc = 102,
    Xc = 103,
    qc = 104,
    Yc = 200,
    Zc = 201,
    $c = 202,
    Kc = 203,
    Fr = 204,
    Nr = 205,
    Jc = 206,
    jc = 207,
    Qc = 208,
    th = 209,
    eh = 210,
    nh = 211,
    ih = 212,
    sh = 213,
    rh = 214,
    no = 0,
    io = 1,
    so = 2,
    pi = 3,
    ro = 4,
    oo = 5,
    ao = 6,
    lo = 7,
    Qa = 0,
    oh = 1,
    ah = 2,
    pn = 0,
    lh = 1,
    ch = 2,
    hh = 3,
    uh = 4,
    dh = 5,
    fh = 6,
    ph = 7;
  var tl = 300,
    Si = 301,
    bi = 302,
    co = 303,
    ho = 304,
    Qs = 306,
    Yi = 1e3,
    xn = 1001,
    Or = 1002,
    ye = 1003,
    mh = 1004;
  var tr = 1005;
  var Ae = 1006,
    uo = 1007;
  var bn = 1008;
  var tn = 1009,
    el = 1010,
    nl = 1011,
    ls = 1012,
    fo = 1013,
    ei = 1014,
    We = 1015,
    en = 1016,
    po = 1017,
    mo = 1018,
    cs = 1020,
    il = 35902,
    sl = 35899,
    rl = 1021,
    ol = 1022,
    Ue = 1023,
    Zi = 1026,
    hs = 1027,
    go = 1028,
    _o = 1029,
    al = 1030,
    vo = 1031;
  var xo = 1033,
    er = 33776,
    nr = 33777,
    ir = 33778,
    sr = 33779,
    yo = 35840,
    Mo = 35841,
    So = 35842,
    bo = 35843,
    Eo = 36196,
    To = 37492,
    wo = 37496,
    Ao = 37808,
    Ro = 37809,
    Co = 37810,
    Io = 37811,
    Po = 37812,
    Do = 37813,
    Lo = 37814,
    Uo = 37815,
    Fo = 37816,
    No = 37817,
    Oo = 37818,
    Bo = 37819,
    zo = 37820,
    Ho = 37821,
    ko = 36492,
    Vo = 36494,
    Go = 36495,
    Wo = 36283,
    Xo = 36284,
    qo = 36285,
    Yo = 36286;
  var Ls = 2300,
    Br = 2301,
    Ur = 2302,
    za = 2400,
    Ha = 2401,
    ka = 2402;
  var gh = 3200,
    _h = 3201;
  var ll = 0,
    vh = 1,
    zn = "",
    Be = "srgb",
    mi = "srgb-linear",
    Us = "linear",
    Zt = "srgb";
  var di = 7680;
  var Va = 519,
    xh = 512,
    yh = 513,
    Mh = 514,
    cl = 515,
    Sh = 516,
    bh = 517,
    Eh = 518,
    Th = 519,
    Ga = 35044;
  var hl = "300 es",
    dn = 2e3,
    Fs = 2001;
  var yn = class {
      addEventListener(t, e) {
        this._listeners === void 0 && (this._listeners = {});
        let n = this._listeners;
        (n[t] === void 0 && (n[t] = []),
          n[t].indexOf(e) === -1 && n[t].push(e));
      }
      hasEventListener(t, e) {
        let n = this._listeners;
        return n === void 0 ? !1 : n[t] !== void 0 && n[t].indexOf(e) !== -1;
      }
      removeEventListener(t, e) {
        let n = this._listeners;
        if (n === void 0) return;
        let s = n[t];
        if (s !== void 0) {
          let r = s.indexOf(e);
          r !== -1 && s.splice(r, 1);
        }
      }
      dispatchEvent(t) {
        let e = this._listeners;
        if (e === void 0) return;
        let n = e[t.type];
        if (n !== void 0) {
          t.target = this;
          let s = n.slice(0);
          for (let r = 0, o = s.length; r < o; r++) s[r].call(this, t);
          t.target = null;
        }
      }
    },
    Pe = [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "0a",
      "0b",
      "0c",
      "0d",
      "0e",
      "0f",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17",
      "18",
      "19",
      "1a",
      "1b",
      "1c",
      "1d",
      "1e",
      "1f",
      "20",
      "21",
      "22",
      "23",
      "24",
      "25",
      "26",
      "27",
      "28",
      "29",
      "2a",
      "2b",
      "2c",
      "2d",
      "2e",
      "2f",
      "30",
      "31",
      "32",
      "33",
      "34",
      "35",
      "36",
      "37",
      "38",
      "39",
      "3a",
      "3b",
      "3c",
      "3d",
      "3e",
      "3f",
      "40",
      "41",
      "42",
      "43",
      "44",
      "45",
      "46",
      "47",
      "48",
      "49",
      "4a",
      "4b",
      "4c",
      "4d",
      "4e",
      "4f",
      "50",
      "51",
      "52",
      "53",
      "54",
      "55",
      "56",
      "57",
      "58",
      "59",
      "5a",
      "5b",
      "5c",
      "5d",
      "5e",
      "5f",
      "60",
      "61",
      "62",
      "63",
      "64",
      "65",
      "66",
      "67",
      "68",
      "69",
      "6a",
      "6b",
      "6c",
      "6d",
      "6e",
      "6f",
      "70",
      "71",
      "72",
      "73",
      "74",
      "75",
      "76",
      "77",
      "78",
      "79",
      "7a",
      "7b",
      "7c",
      "7d",
      "7e",
      "7f",
      "80",
      "81",
      "82",
      "83",
      "84",
      "85",
      "86",
      "87",
      "88",
      "89",
      "8a",
      "8b",
      "8c",
      "8d",
      "8e",
      "8f",
      "90",
      "91",
      "92",
      "93",
      "94",
      "95",
      "96",
      "97",
      "98",
      "99",
      "9a",
      "9b",
      "9c",
      "9d",
      "9e",
      "9f",
      "a0",
      "a1",
      "a2",
      "a3",
      "a4",
      "a5",
      "a6",
      "a7",
      "a8",
      "a9",
      "aa",
      "ab",
      "ac",
      "ad",
      "ae",
      "af",
      "b0",
      "b1",
      "b2",
      "b3",
      "b4",
      "b5",
      "b6",
      "b7",
      "b8",
      "b9",
      "ba",
      "bb",
      "bc",
      "bd",
      "be",
      "bf",
      "c0",
      "c1",
      "c2",
      "c3",
      "c4",
      "c5",
      "c6",
      "c7",
      "c8",
      "c9",
      "ca",
      "cb",
      "cc",
      "cd",
      "ce",
      "cf",
      "d0",
      "d1",
      "d2",
      "d3",
      "d4",
      "d5",
      "d6",
      "d7",
      "d8",
      "d9",
      "da",
      "db",
      "dc",
      "dd",
      "de",
      "df",
      "e0",
      "e1",
      "e2",
      "e3",
      "e4",
      "e5",
      "e6",
      "e7",
      "e8",
      "e9",
      "ea",
      "eb",
      "ec",
      "ed",
      "ee",
      "ef",
      "f0",
      "f1",
      "f2",
      "f3",
      "f4",
      "f5",
      "f6",
      "f7",
      "f8",
      "f9",
      "fa",
      "fb",
      "fc",
      "fd",
      "fe",
      "ff",
    ],
    dc = 1234567,
    Ps = Math.PI / 180,
    $i = 180 / Math.PI;
  function us() {
    let i = (Math.random() * 4294967295) | 0,
      t = (Math.random() * 4294967295) | 0,
      e = (Math.random() * 4294967295) | 0,
      n = (Math.random() * 4294967295) | 0;
    return (
      Pe[i & 255] +
      Pe[(i >> 8) & 255] +
      Pe[(i >> 16) & 255] +
      Pe[(i >> 24) & 255] +
      "-" +
      Pe[t & 255] +
      Pe[(t >> 8) & 255] +
      "-" +
      Pe[((t >> 16) & 15) | 64] +
      Pe[(t >> 24) & 255] +
      "-" +
      Pe[(e & 63) | 128] +
      Pe[(e >> 8) & 255] +
      "-" +
      Pe[(e >> 16) & 255] +
      Pe[(e >> 24) & 255] +
      Pe[n & 255] +
      Pe[(n >> 8) & 255] +
      Pe[(n >> 16) & 255] +
      Pe[(n >> 24) & 255]
    ).toLowerCase();
  }
  function Bt(i, t, e) {
    return Math.max(t, Math.min(e, i));
  }
  function ul(i, t) {
    return ((i % t) + t) % t;
  }
  function Iu(i, t, e, n, s) {
    return n + ((i - t) * (s - n)) / (e - t);
  }
  function Pu(i, t, e) {
    return i !== t ? (e - i) / (t - i) : 0;
  }
  function Ds(i, t, e) {
    return (1 - e) * i + e * t;
  }
  function Du(i, t, e, n) {
    return Ds(i, t, 1 - Math.exp(-e * n));
  }
  function Lu(i, t = 1) {
    return t - Math.abs(ul(i, t * 2) - t);
  }
  function Uu(i, t, e) {
    return i <= t
      ? 0
      : i >= e
        ? 1
        : ((i = (i - t) / (e - t)), i * i * (3 - 2 * i));
  }
  function Fu(i, t, e) {
    return i <= t
      ? 0
      : i >= e
        ? 1
        : ((i = (i - t) / (e - t)), i * i * i * (i * (i * 6 - 15) + 10));
  }
  function Nu(i, t) {
    return i + Math.floor(Math.random() * (t - i + 1));
  }
  function Ou(i, t) {
    return i + Math.random() * (t - i);
  }
  function Bu(i) {
    return i * (0.5 - Math.random());
  }
  function zu(i) {
    i !== void 0 && (dc = i);
    let t = (dc += 1831565813);
    return (
      (t = Math.imul(t ^ (t >>> 15), t | 1)),
      (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
      ((t ^ (t >>> 14)) >>> 0) / 4294967296
    );
  }
  function Hu(i) {
    return i * Ps;
  }
  function ku(i) {
    return i * $i;
  }
  function Vu(i) {
    return (i & (i - 1)) === 0 && i !== 0;
  }
  function Gu(i) {
    return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
  }
  function Wu(i) {
    return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
  }
  function Xu(i, t, e, n, s) {
    let r = Math.cos,
      o = Math.sin,
      a = r(e / 2),
      l = o(e / 2),
      c = r((t + n) / 2),
      h = o((t + n) / 2),
      u = r((t - n) / 2),
      d = o((t - n) / 2),
      p = r((n - t) / 2),
      g = o((n - t) / 2);
    switch (s) {
      case "XYX":
        i.set(a * h, l * u, l * d, a * c);
        break;
      case "YZY":
        i.set(l * d, a * h, l * u, a * c);
        break;
      case "ZXZ":
        i.set(l * u, l * d, a * h, a * c);
        break;
      case "XZX":
        i.set(a * h, l * g, l * p, a * c);
        break;
      case "YXY":
        i.set(l * p, a * h, l * g, a * c);
        break;
      case "ZYZ":
        i.set(l * g, l * p, a * h, a * c);
        break;
      default:
        console.warn(
          "THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " +
            s,
        );
    }
  }
  function Xi(i, t) {
    switch (t.constructor) {
      case Float32Array:
        return i;
      case Uint32Array:
        return i / 4294967295;
      case Uint16Array:
        return i / 65535;
      case Uint8Array:
        return i / 255;
      case Int32Array:
        return Math.max(i / 2147483647, -1);
      case Int16Array:
        return Math.max(i / 32767, -1);
      case Int8Array:
        return Math.max(i / 127, -1);
      default:
        throw new Error("Invalid component type.");
    }
  }
  function Oe(i, t) {
    switch (t.constructor) {
      case Float32Array:
        return i;
      case Uint32Array:
        return Math.round(i * 4294967295);
      case Uint16Array:
        return Math.round(i * 65535);
      case Uint8Array:
        return Math.round(i * 255);
      case Int32Array:
        return Math.round(i * 2147483647);
      case Int16Array:
        return Math.round(i * 32767);
      case Int8Array:
        return Math.round(i * 127);
      default:
        throw new Error("Invalid component type.");
    }
  }
  var ds = {
      DEG2RAD: Ps,
      RAD2DEG: $i,
      generateUUID: us,
      clamp: Bt,
      euclideanModulo: ul,
      mapLinear: Iu,
      inverseLerp: Pu,
      lerp: Ds,
      damp: Du,
      pingpong: Lu,
      smoothstep: Uu,
      smootherstep: Fu,
      randInt: Nu,
      randFloat: Ou,
      randFloatSpread: Bu,
      seededRandom: zu,
      degToRad: Hu,
      radToDeg: ku,
      isPowerOfTwo: Vu,
      ceilPowerOfTwo: Gu,
      floorPowerOfTwo: Wu,
      setQuaternionFromProperEuler: Xu,
      normalize: Oe,
      denormalize: Xi,
    },
    ct = class i {
      constructor(t = 0, e = 0) {
        ((i.prototype.isVector2 = !0), (this.x = t), (this.y = e));
      }
      get width() {
        return this.x;
      }
      set width(t) {
        this.x = t;
      }
      get height() {
        return this.y;
      }
      set height(t) {
        this.y = t;
      }
      set(t, e) {
        return ((this.x = t), (this.y = e), this);
      }
      setScalar(t) {
        return ((this.x = t), (this.y = t), this);
      }
      setX(t) {
        return ((this.x = t), this);
      }
      setY(t) {
        return ((this.y = t), this);
      }
      setComponent(t, e) {
        switch (t) {
          case 0:
            this.x = e;
            break;
          case 1:
            this.y = e;
            break;
          default:
            throw new Error("index is out of range: " + t);
        }
        return this;
      }
      getComponent(t) {
        switch (t) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          default:
            throw new Error("index is out of range: " + t);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y);
      }
      copy(t) {
        return ((this.x = t.x), (this.y = t.y), this);
      }
      add(t) {
        return ((this.x += t.x), (this.y += t.y), this);
      }
      addScalar(t) {
        return ((this.x += t), (this.y += t), this);
      }
      addVectors(t, e) {
        return ((this.x = t.x + e.x), (this.y = t.y + e.y), this);
      }
      addScaledVector(t, e) {
        return ((this.x += t.x * e), (this.y += t.y * e), this);
      }
      sub(t) {
        return ((this.x -= t.x), (this.y -= t.y), this);
      }
      subScalar(t) {
        return ((this.x -= t), (this.y -= t), this);
      }
      subVectors(t, e) {
        return ((this.x = t.x - e.x), (this.y = t.y - e.y), this);
      }
      multiply(t) {
        return ((this.x *= t.x), (this.y *= t.y), this);
      }
      multiplyScalar(t) {
        return ((this.x *= t), (this.y *= t), this);
      }
      divide(t) {
        return ((this.x /= t.x), (this.y /= t.y), this);
      }
      divideScalar(t) {
        return this.multiplyScalar(1 / t);
      }
      applyMatrix3(t) {
        let e = this.x,
          n = this.y,
          s = t.elements;
        return (
          (this.x = s[0] * e + s[3] * n + s[6]),
          (this.y = s[1] * e + s[4] * n + s[7]),
          this
        );
      }
      min(t) {
        return (
          (this.x = Math.min(this.x, t.x)),
          (this.y = Math.min(this.y, t.y)),
          this
        );
      }
      max(t) {
        return (
          (this.x = Math.max(this.x, t.x)),
          (this.y = Math.max(this.y, t.y)),
          this
        );
      }
      clamp(t, e) {
        return (
          (this.x = Bt(this.x, t.x, e.x)),
          (this.y = Bt(this.y, t.y, e.y)),
          this
        );
      }
      clampScalar(t, e) {
        return ((this.x = Bt(this.x, t, e)), (this.y = Bt(this.y, t, e)), this);
      }
      clampLength(t, e) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(Bt(n, t, e));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          this
        );
      }
      negate() {
        return ((this.x = -this.x), (this.y = -this.y), this);
      }
      dot(t) {
        return this.x * t.x + this.y * t.y;
      }
      cross(t) {
        return this.x * t.y - this.y * t.x;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      angle() {
        return Math.atan2(-this.y, -this.x) + Math.PI;
      }
      angleTo(t) {
        let e = Math.sqrt(this.lengthSq() * t.lengthSq());
        if (e === 0) return Math.PI / 2;
        let n = this.dot(t) / e;
        return Math.acos(Bt(n, -1, 1));
      }
      distanceTo(t) {
        return Math.sqrt(this.distanceToSquared(t));
      }
      distanceToSquared(t) {
        let e = this.x - t.x,
          n = this.y - t.y;
        return e * e + n * n;
      }
      manhattanDistanceTo(t) {
        return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
      }
      setLength(t) {
        return this.normalize().multiplyScalar(t);
      }
      lerp(t, e) {
        return (
          (this.x += (t.x - this.x) * e),
          (this.y += (t.y - this.y) * e),
          this
        );
      }
      lerpVectors(t, e, n) {
        return (
          (this.x = t.x + (e.x - t.x) * n),
          (this.y = t.y + (e.y - t.y) * n),
          this
        );
      }
      equals(t) {
        return t.x === this.x && t.y === this.y;
      }
      fromArray(t, e = 0) {
        return ((this.x = t[e]), (this.y = t[e + 1]), this);
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.x), (t[e + 1] = this.y), t);
      }
      fromBufferAttribute(t, e) {
        return ((this.x = t.getX(e)), (this.y = t.getY(e)), this);
      }
      rotateAround(t, e) {
        let n = Math.cos(e),
          s = Math.sin(e),
          r = this.x - t.x,
          o = this.y - t.y;
        return (
          (this.x = r * n - o * s + t.x),
          (this.y = r * s + o * n + t.y),
          this
        );
      }
      random() {
        return ((this.x = Math.random()), (this.y = Math.random()), this);
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y);
      }
    },
    Ve = class {
      constructor(t = 0, e = 0, n = 0, s = 1) {
        ((this.isQuaternion = !0),
          (this._x = t),
          (this._y = e),
          (this._z = n),
          (this._w = s));
      }
      static slerpFlat(t, e, n, s, r, o, a) {
        let l = n[s + 0],
          c = n[s + 1],
          h = n[s + 2],
          u = n[s + 3],
          d = r[o + 0],
          p = r[o + 1],
          g = r[o + 2],
          v = r[o + 3];
        if (a === 0) {
          ((t[e + 0] = l), (t[e + 1] = c), (t[e + 2] = h), (t[e + 3] = u));
          return;
        }
        if (a === 1) {
          ((t[e + 0] = d), (t[e + 1] = p), (t[e + 2] = g), (t[e + 3] = v));
          return;
        }
        if (u !== v || l !== d || c !== p || h !== g) {
          let m = 1 - a,
            f = l * d + c * p + h * g + u * v,
            T = f >= 0 ? 1 : -1,
            b = 1 - f * f;
          if (b > Number.EPSILON) {
            let R = Math.sqrt(b),
              w = Math.atan2(R, f * T);
            ((m = Math.sin(m * w) / R), (a = Math.sin(a * w) / R));
          }
          let S = a * T;
          if (
            ((l = l * m + d * S),
            (c = c * m + p * S),
            (h = h * m + g * S),
            (u = u * m + v * S),
            m === 1 - a)
          ) {
            let R = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
            ((l *= R), (c *= R), (h *= R), (u *= R));
          }
        }
        ((t[e] = l), (t[e + 1] = c), (t[e + 2] = h), (t[e + 3] = u));
      }
      static multiplyQuaternionsFlat(t, e, n, s, r, o) {
        let a = n[s],
          l = n[s + 1],
          c = n[s + 2],
          h = n[s + 3],
          u = r[o],
          d = r[o + 1],
          p = r[o + 2],
          g = r[o + 3];
        return (
          (t[e] = a * g + h * u + l * p - c * d),
          (t[e + 1] = l * g + h * d + c * u - a * p),
          (t[e + 2] = c * g + h * p + a * d - l * u),
          (t[e + 3] = h * g - a * u - l * d - c * p),
          t
        );
      }
      get x() {
        return this._x;
      }
      set x(t) {
        ((this._x = t), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(t) {
        ((this._y = t), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(t) {
        ((this._z = t), this._onChangeCallback());
      }
      get w() {
        return this._w;
      }
      set w(t) {
        ((this._w = t), this._onChangeCallback());
      }
      set(t, e, n, s) {
        return (
          (this._x = t),
          (this._y = e),
          (this._z = n),
          (this._w = s),
          this._onChangeCallback(),
          this
        );
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._w);
      }
      copy(t) {
        return (
          (this._x = t.x),
          (this._y = t.y),
          (this._z = t.z),
          (this._w = t.w),
          this._onChangeCallback(),
          this
        );
      }
      setFromEuler(t, e = !0) {
        let n = t._x,
          s = t._y,
          r = t._z,
          o = t._order,
          a = Math.cos,
          l = Math.sin,
          c = a(n / 2),
          h = a(s / 2),
          u = a(r / 2),
          d = l(n / 2),
          p = l(s / 2),
          g = l(r / 2);
        switch (o) {
          case "XYZ":
            ((this._x = d * h * u + c * p * g),
              (this._y = c * p * u - d * h * g),
              (this._z = c * h * g + d * p * u),
              (this._w = c * h * u - d * p * g));
            break;
          case "YXZ":
            ((this._x = d * h * u + c * p * g),
              (this._y = c * p * u - d * h * g),
              (this._z = c * h * g - d * p * u),
              (this._w = c * h * u + d * p * g));
            break;
          case "ZXY":
            ((this._x = d * h * u - c * p * g),
              (this._y = c * p * u + d * h * g),
              (this._z = c * h * g + d * p * u),
              (this._w = c * h * u - d * p * g));
            break;
          case "ZYX":
            ((this._x = d * h * u - c * p * g),
              (this._y = c * p * u + d * h * g),
              (this._z = c * h * g - d * p * u),
              (this._w = c * h * u + d * p * g));
            break;
          case "YZX":
            ((this._x = d * h * u + c * p * g),
              (this._y = c * p * u + d * h * g),
              (this._z = c * h * g - d * p * u),
              (this._w = c * h * u - d * p * g));
            break;
          case "XZY":
            ((this._x = d * h * u - c * p * g),
              (this._y = c * p * u - d * h * g),
              (this._z = c * h * g + d * p * u),
              (this._w = c * h * u + d * p * g));
            break;
          default:
            console.warn(
              "THREE.Quaternion: .setFromEuler() encountered an unknown order: " +
                o,
            );
        }
        return (e === !0 && this._onChangeCallback(), this);
      }
      setFromAxisAngle(t, e) {
        let n = e / 2,
          s = Math.sin(n);
        return (
          (this._x = t.x * s),
          (this._y = t.y * s),
          (this._z = t.z * s),
          (this._w = Math.cos(n)),
          this._onChangeCallback(),
          this
        );
      }
      setFromRotationMatrix(t) {
        let e = t.elements,
          n = e[0],
          s = e[4],
          r = e[8],
          o = e[1],
          a = e[5],
          l = e[9],
          c = e[2],
          h = e[6],
          u = e[10],
          d = n + a + u;
        if (d > 0) {
          let p = 0.5 / Math.sqrt(d + 1);
          ((this._w = 0.25 / p),
            (this._x = (h - l) * p),
            (this._y = (r - c) * p),
            (this._z = (o - s) * p));
        } else if (n > a && n > u) {
          let p = 2 * Math.sqrt(1 + n - a - u);
          ((this._w = (h - l) / p),
            (this._x = 0.25 * p),
            (this._y = (s + o) / p),
            (this._z = (r + c) / p));
        } else if (a > u) {
          let p = 2 * Math.sqrt(1 + a - n - u);
          ((this._w = (r - c) / p),
            (this._x = (s + o) / p),
            (this._y = 0.25 * p),
            (this._z = (l + h) / p));
        } else {
          let p = 2 * Math.sqrt(1 + u - n - a);
          ((this._w = (o - s) / p),
            (this._x = (r + c) / p),
            (this._y = (l + h) / p),
            (this._z = 0.25 * p));
        }
        return (this._onChangeCallback(), this);
      }
      setFromUnitVectors(t, e) {
        let n = t.dot(e) + 1;
        return (
          n < 1e-8
            ? ((n = 0),
              Math.abs(t.x) > Math.abs(t.z)
                ? ((this._x = -t.y),
                  (this._y = t.x),
                  (this._z = 0),
                  (this._w = n))
                : ((this._x = 0),
                  (this._y = -t.z),
                  (this._z = t.y),
                  (this._w = n)))
            : ((this._x = t.y * e.z - t.z * e.y),
              (this._y = t.z * e.x - t.x * e.z),
              (this._z = t.x * e.y - t.y * e.x),
              (this._w = n)),
          this.normalize()
        );
      }
      angleTo(t) {
        return 2 * Math.acos(Math.abs(Bt(this.dot(t), -1, 1)));
      }
      rotateTowards(t, e) {
        let n = this.angleTo(t);
        if (n === 0) return this;
        let s = Math.min(1, e / n);
        return (this.slerp(t, s), this);
      }
      identity() {
        return this.set(0, 0, 0, 1);
      }
      invert() {
        return this.conjugate();
      }
      conjugate() {
        return (
          (this._x *= -1),
          (this._y *= -1),
          (this._z *= -1),
          this._onChangeCallback(),
          this
        );
      }
      dot(t) {
        return (
          this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w
        );
      }
      lengthSq() {
        return (
          this._x * this._x +
          this._y * this._y +
          this._z * this._z +
          this._w * this._w
        );
      }
      length() {
        return Math.sqrt(
          this._x * this._x +
            this._y * this._y +
            this._z * this._z +
            this._w * this._w,
        );
      }
      normalize() {
        let t = this.length();
        return (
          t === 0
            ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
            : ((t = 1 / t),
              (this._x = this._x * t),
              (this._y = this._y * t),
              (this._z = this._z * t),
              (this._w = this._w * t)),
          this._onChangeCallback(),
          this
        );
      }
      multiply(t) {
        return this.multiplyQuaternions(this, t);
      }
      premultiply(t) {
        return this.multiplyQuaternions(t, this);
      }
      multiplyQuaternions(t, e) {
        let n = t._x,
          s = t._y,
          r = t._z,
          o = t._w,
          a = e._x,
          l = e._y,
          c = e._z,
          h = e._w;
        return (
          (this._x = n * h + o * a + s * c - r * l),
          (this._y = s * h + o * l + r * a - n * c),
          (this._z = r * h + o * c + n * l - s * a),
          (this._w = o * h - n * a - s * l - r * c),
          this._onChangeCallback(),
          this
        );
      }
      slerp(t, e) {
        if (e === 0) return this;
        if (e === 1) return this.copy(t);
        let n = this._x,
          s = this._y,
          r = this._z,
          o = this._w,
          a = o * t._w + n * t._x + s * t._y + r * t._z;
        if (
          (a < 0
            ? ((this._w = -t._w),
              (this._x = -t._x),
              (this._y = -t._y),
              (this._z = -t._z),
              (a = -a))
            : this.copy(t),
          a >= 1)
        )
          return (
            (this._w = o),
            (this._x = n),
            (this._y = s),
            (this._z = r),
            this
          );
        let l = 1 - a * a;
        if (l <= Number.EPSILON) {
          let p = 1 - e;
          return (
            (this._w = p * o + e * this._w),
            (this._x = p * n + e * this._x),
            (this._y = p * s + e * this._y),
            (this._z = p * r + e * this._z),
            this.normalize(),
            this
          );
        }
        let c = Math.sqrt(l),
          h = Math.atan2(c, a),
          u = Math.sin((1 - e) * h) / c,
          d = Math.sin(e * h) / c;
        return (
          (this._w = o * u + this._w * d),
          (this._x = n * u + this._x * d),
          (this._y = s * u + this._y * d),
          (this._z = r * u + this._z * d),
          this._onChangeCallback(),
          this
        );
      }
      slerpQuaternions(t, e, n) {
        return this.copy(t).slerp(e, n);
      }
      random() {
        let t = 2 * Math.PI * Math.random(),
          e = 2 * Math.PI * Math.random(),
          n = Math.random(),
          s = Math.sqrt(1 - n),
          r = Math.sqrt(n);
        return this.set(
          s * Math.sin(t),
          s * Math.cos(t),
          r * Math.sin(e),
          r * Math.cos(e),
        );
      }
      equals(t) {
        return (
          t._x === this._x &&
          t._y === this._y &&
          t._z === this._z &&
          t._w === this._w
        );
      }
      fromArray(t, e = 0) {
        return (
          (this._x = t[e]),
          (this._y = t[e + 1]),
          (this._z = t[e + 2]),
          (this._w = t[e + 3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(t = [], e = 0) {
        return (
          (t[e] = this._x),
          (t[e + 1] = this._y),
          (t[e + 2] = this._z),
          (t[e + 3] = this._w),
          t
        );
      }
      fromBufferAttribute(t, e) {
        return (
          (this._x = t.getX(e)),
          (this._y = t.getY(e)),
          (this._z = t.getZ(e)),
          (this._w = t.getW(e)),
          this._onChangeCallback(),
          this
        );
      }
      toJSON() {
        return this.toArray();
      }
      _onChange(t) {
        return ((this._onChangeCallback = t), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._w);
      }
    },
    C = class i {
      constructor(t = 0, e = 0, n = 0) {
        ((i.prototype.isVector3 = !0),
          (this.x = t),
          (this.y = e),
          (this.z = n));
      }
      set(t, e, n) {
        return (
          n === void 0 && (n = this.z),
          (this.x = t),
          (this.y = e),
          (this.z = n),
          this
        );
      }
      setScalar(t) {
        return ((this.x = t), (this.y = t), (this.z = t), this);
      }
      setX(t) {
        return ((this.x = t), this);
      }
      setY(t) {
        return ((this.y = t), this);
      }
      setZ(t) {
        return ((this.z = t), this);
      }
      setComponent(t, e) {
        switch (t) {
          case 0:
            this.x = e;
            break;
          case 1:
            this.y = e;
            break;
          case 2:
            this.z = e;
            break;
          default:
            throw new Error("index is out of range: " + t);
        }
        return this;
      }
      getComponent(t) {
        switch (t) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          default:
            throw new Error("index is out of range: " + t);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z);
      }
      copy(t) {
        return ((this.x = t.x), (this.y = t.y), (this.z = t.z), this);
      }
      add(t) {
        return ((this.x += t.x), (this.y += t.y), (this.z += t.z), this);
      }
      addScalar(t) {
        return ((this.x += t), (this.y += t), (this.z += t), this);
      }
      addVectors(t, e) {
        return (
          (this.x = t.x + e.x),
          (this.y = t.y + e.y),
          (this.z = t.z + e.z),
          this
        );
      }
      addScaledVector(t, e) {
        return (
          (this.x += t.x * e),
          (this.y += t.y * e),
          (this.z += t.z * e),
          this
        );
      }
      sub(t) {
        return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), this);
      }
      subScalar(t) {
        return ((this.x -= t), (this.y -= t), (this.z -= t), this);
      }
      subVectors(t, e) {
        return (
          (this.x = t.x - e.x),
          (this.y = t.y - e.y),
          (this.z = t.z - e.z),
          this
        );
      }
      multiply(t) {
        return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), this);
      }
      multiplyScalar(t) {
        return ((this.x *= t), (this.y *= t), (this.z *= t), this);
      }
      multiplyVectors(t, e) {
        return (
          (this.x = t.x * e.x),
          (this.y = t.y * e.y),
          (this.z = t.z * e.z),
          this
        );
      }
      applyEuler(t) {
        return this.applyQuaternion(fc.setFromEuler(t));
      }
      applyAxisAngle(t, e) {
        return this.applyQuaternion(fc.setFromAxisAngle(t, e));
      }
      applyMatrix3(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.elements;
        return (
          (this.x = r[0] * e + r[3] * n + r[6] * s),
          (this.y = r[1] * e + r[4] * n + r[7] * s),
          (this.z = r[2] * e + r[5] * n + r[8] * s),
          this
        );
      }
      applyNormalMatrix(t) {
        return this.applyMatrix3(t).normalize();
      }
      applyMatrix4(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.elements,
          o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
        return (
          (this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o),
          (this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o),
          (this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o),
          this
        );
      }
      applyQuaternion(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.x,
          o = t.y,
          a = t.z,
          l = t.w,
          c = 2 * (o * s - a * n),
          h = 2 * (a * e - r * s),
          u = 2 * (r * n - o * e);
        return (
          (this.x = e + l * c + o * u - a * h),
          (this.y = n + l * h + a * c - r * u),
          (this.z = s + l * u + r * h - o * c),
          this
        );
      }
      project(t) {
        return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(
          t.projectionMatrix,
        );
      }
      unproject(t) {
        return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(
          t.matrixWorld,
        );
      }
      transformDirection(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = t.elements;
        return (
          (this.x = r[0] * e + r[4] * n + r[8] * s),
          (this.y = r[1] * e + r[5] * n + r[9] * s),
          (this.z = r[2] * e + r[6] * n + r[10] * s),
          this.normalize()
        );
      }
      divide(t) {
        return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), this);
      }
      divideScalar(t) {
        return this.multiplyScalar(1 / t);
      }
      min(t) {
        return (
          (this.x = Math.min(this.x, t.x)),
          (this.y = Math.min(this.y, t.y)),
          (this.z = Math.min(this.z, t.z)),
          this
        );
      }
      max(t) {
        return (
          (this.x = Math.max(this.x, t.x)),
          (this.y = Math.max(this.y, t.y)),
          (this.z = Math.max(this.z, t.z)),
          this
        );
      }
      clamp(t, e) {
        return (
          (this.x = Bt(this.x, t.x, e.x)),
          (this.y = Bt(this.y, t.y, e.y)),
          (this.z = Bt(this.z, t.z, e.z)),
          this
        );
      }
      clampScalar(t, e) {
        return (
          (this.x = Bt(this.x, t, e)),
          (this.y = Bt(this.y, t, e)),
          (this.z = Bt(this.z, t, e)),
          this
        );
      }
      clampLength(t, e) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(Bt(n, t, e));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          (this.z = Math.floor(this.z)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          (this.z = Math.ceil(this.z)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          (this.z = Math.round(this.z)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          (this.z = Math.trunc(this.z)),
          this
        );
      }
      negate() {
        return (
          (this.x = -this.x),
          (this.y = -this.y),
          (this.z = -this.z),
          this
        );
      }
      dot(t) {
        return this.x * t.x + this.y * t.y + this.z * t.z;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(t) {
        return this.normalize().multiplyScalar(t);
      }
      lerp(t, e) {
        return (
          (this.x += (t.x - this.x) * e),
          (this.y += (t.y - this.y) * e),
          (this.z += (t.z - this.z) * e),
          this
        );
      }
      lerpVectors(t, e, n) {
        return (
          (this.x = t.x + (e.x - t.x) * n),
          (this.y = t.y + (e.y - t.y) * n),
          (this.z = t.z + (e.z - t.z) * n),
          this
        );
      }
      cross(t) {
        return this.crossVectors(this, t);
      }
      crossVectors(t, e) {
        let n = t.x,
          s = t.y,
          r = t.z,
          o = e.x,
          a = e.y,
          l = e.z;
        return (
          (this.x = s * l - r * a),
          (this.y = r * o - n * l),
          (this.z = n * a - s * o),
          this
        );
      }
      projectOnVector(t) {
        let e = t.lengthSq();
        if (e === 0) return this.set(0, 0, 0);
        let n = t.dot(this) / e;
        return this.copy(t).multiplyScalar(n);
      }
      projectOnPlane(t) {
        return (ga.copy(this).projectOnVector(t), this.sub(ga));
      }
      reflect(t) {
        return this.sub(ga.copy(t).multiplyScalar(2 * this.dot(t)));
      }
      angleTo(t) {
        let e = Math.sqrt(this.lengthSq() * t.lengthSq());
        if (e === 0) return Math.PI / 2;
        let n = this.dot(t) / e;
        return Math.acos(Bt(n, -1, 1));
      }
      distanceTo(t) {
        return Math.sqrt(this.distanceToSquared(t));
      }
      distanceToSquared(t) {
        let e = this.x - t.x,
          n = this.y - t.y,
          s = this.z - t.z;
        return e * e + n * n + s * s;
      }
      manhattanDistanceTo(t) {
        return (
          Math.abs(this.x - t.x) +
          Math.abs(this.y - t.y) +
          Math.abs(this.z - t.z)
        );
      }
      setFromSpherical(t) {
        return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
      }
      setFromSphericalCoords(t, e, n) {
        let s = Math.sin(e) * t;
        return (
          (this.x = s * Math.sin(n)),
          (this.y = Math.cos(e) * t),
          (this.z = s * Math.cos(n)),
          this
        );
      }
      setFromCylindrical(t) {
        return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
      }
      setFromCylindricalCoords(t, e, n) {
        return (
          (this.x = t * Math.sin(e)),
          (this.y = n),
          (this.z = t * Math.cos(e)),
          this
        );
      }
      setFromMatrixPosition(t) {
        let e = t.elements;
        return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), this);
      }
      setFromMatrixScale(t) {
        let e = this.setFromMatrixColumn(t, 0).length(),
          n = this.setFromMatrixColumn(t, 1).length(),
          s = this.setFromMatrixColumn(t, 2).length();
        return ((this.x = e), (this.y = n), (this.z = s), this);
      }
      setFromMatrixColumn(t, e) {
        return this.fromArray(t.elements, e * 4);
      }
      setFromMatrix3Column(t, e) {
        return this.fromArray(t.elements, e * 3);
      }
      setFromEuler(t) {
        return ((this.x = t._x), (this.y = t._y), (this.z = t._z), this);
      }
      setFromColor(t) {
        return ((this.x = t.r), (this.y = t.g), (this.z = t.b), this);
      }
      equals(t) {
        return t.x === this.x && t.y === this.y && t.z === this.z;
      }
      fromArray(t, e = 0) {
        return (
          (this.x = t[e]),
          (this.y = t[e + 1]),
          (this.z = t[e + 2]),
          this
        );
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), t);
      }
      fromBufferAttribute(t, e) {
        return (
          (this.x = t.getX(e)),
          (this.y = t.getY(e)),
          (this.z = t.getZ(e)),
          this
        );
      }
      random() {
        return (
          (this.x = Math.random()),
          (this.y = Math.random()),
          (this.z = Math.random()),
          this
        );
      }
      randomDirection() {
        let t = Math.random() * Math.PI * 2,
          e = Math.random() * 2 - 1,
          n = Math.sqrt(1 - e * e);
        return (
          (this.x = n * Math.cos(t)),
          (this.y = e),
          (this.z = n * Math.sin(t)),
          this
        );
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z);
      }
    },
    ga = new C(),
    fc = new Ve(),
    Ut = class i {
      constructor(t, e, n, s, r, o, a, l, c) {
        ((i.prototype.isMatrix3 = !0),
          (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
          t !== void 0 && this.set(t, e, n, s, r, o, a, l, c));
      }
      set(t, e, n, s, r, o, a, l, c) {
        let h = this.elements;
        return (
          (h[0] = t),
          (h[1] = s),
          (h[2] = a),
          (h[3] = e),
          (h[4] = r),
          (h[5] = l),
          (h[6] = n),
          (h[7] = o),
          (h[8] = c),
          this
        );
      }
      identity() {
        return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
      }
      copy(t) {
        let e = this.elements,
          n = t.elements;
        return (
          (e[0] = n[0]),
          (e[1] = n[1]),
          (e[2] = n[2]),
          (e[3] = n[3]),
          (e[4] = n[4]),
          (e[5] = n[5]),
          (e[6] = n[6]),
          (e[7] = n[7]),
          (e[8] = n[8]),
          this
        );
      }
      extractBasis(t, e, n) {
        return (
          t.setFromMatrix3Column(this, 0),
          e.setFromMatrix3Column(this, 1),
          n.setFromMatrix3Column(this, 2),
          this
        );
      }
      setFromMatrix4(t) {
        let e = t.elements;
        return (
          this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]),
          this
        );
      }
      multiply(t) {
        return this.multiplyMatrices(this, t);
      }
      premultiply(t) {
        return this.multiplyMatrices(t, this);
      }
      multiplyMatrices(t, e) {
        let n = t.elements,
          s = e.elements,
          r = this.elements,
          o = n[0],
          a = n[3],
          l = n[6],
          c = n[1],
          h = n[4],
          u = n[7],
          d = n[2],
          p = n[5],
          g = n[8],
          v = s[0],
          m = s[3],
          f = s[6],
          T = s[1],
          b = s[4],
          S = s[7],
          R = s[2],
          w = s[5],
          I = s[8];
        return (
          (r[0] = o * v + a * T + l * R),
          (r[3] = o * m + a * b + l * w),
          (r[6] = o * f + a * S + l * I),
          (r[1] = c * v + h * T + u * R),
          (r[4] = c * m + h * b + u * w),
          (r[7] = c * f + h * S + u * I),
          (r[2] = d * v + p * T + g * R),
          (r[5] = d * m + p * b + g * w),
          (r[8] = d * f + p * S + g * I),
          this
        );
      }
      multiplyScalar(t) {
        let e = this.elements;
        return (
          (e[0] *= t),
          (e[3] *= t),
          (e[6] *= t),
          (e[1] *= t),
          (e[4] *= t),
          (e[7] *= t),
          (e[2] *= t),
          (e[5] *= t),
          (e[8] *= t),
          this
        );
      }
      determinant() {
        let t = this.elements,
          e = t[0],
          n = t[1],
          s = t[2],
          r = t[3],
          o = t[4],
          a = t[5],
          l = t[6],
          c = t[7],
          h = t[8];
        return (
          e * o * h - e * a * c - n * r * h + n * a * l + s * r * c - s * o * l
        );
      }
      invert() {
        let t = this.elements,
          e = t[0],
          n = t[1],
          s = t[2],
          r = t[3],
          o = t[4],
          a = t[5],
          l = t[6],
          c = t[7],
          h = t[8],
          u = h * o - a * c,
          d = a * l - h * r,
          p = c * r - o * l,
          g = e * u + n * d + s * p;
        if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        let v = 1 / g;
        return (
          (t[0] = u * v),
          (t[1] = (s * c - h * n) * v),
          (t[2] = (a * n - s * o) * v),
          (t[3] = d * v),
          (t[4] = (h * e - s * l) * v),
          (t[5] = (s * r - a * e) * v),
          (t[6] = p * v),
          (t[7] = (n * l - c * e) * v),
          (t[8] = (o * e - n * r) * v),
          this
        );
      }
      transpose() {
        let t,
          e = this.elements;
        return (
          (t = e[1]),
          (e[1] = e[3]),
          (e[3] = t),
          (t = e[2]),
          (e[2] = e[6]),
          (e[6] = t),
          (t = e[5]),
          (e[5] = e[7]),
          (e[7] = t),
          this
        );
      }
      getNormalMatrix(t) {
        return this.setFromMatrix4(t).invert().transpose();
      }
      transposeIntoArray(t) {
        let e = this.elements;
        return (
          (t[0] = e[0]),
          (t[1] = e[3]),
          (t[2] = e[6]),
          (t[3] = e[1]),
          (t[4] = e[4]),
          (t[5] = e[7]),
          (t[6] = e[2]),
          (t[7] = e[5]),
          (t[8] = e[8]),
          this
        );
      }
      setUvTransform(t, e, n, s, r, o, a) {
        let l = Math.cos(r),
          c = Math.sin(r);
        return (
          this.set(
            n * l,
            n * c,
            -n * (l * o + c * a) + o + t,
            -s * c,
            s * l,
            -s * (-c * o + l * a) + a + e,
            0,
            0,
            1,
          ),
          this
        );
      }
      scale(t, e) {
        return (this.premultiply(_a.makeScale(t, e)), this);
      }
      rotate(t) {
        return (this.premultiply(_a.makeRotation(-t)), this);
      }
      translate(t, e) {
        return (this.premultiply(_a.makeTranslation(t, e)), this);
      }
      makeTranslation(t, e) {
        return (
          t.isVector2
            ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1)
            : this.set(1, 0, t, 0, 1, e, 0, 0, 1),
          this
        );
      }
      makeRotation(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (this.set(e, -n, 0, n, e, 0, 0, 0, 1), this);
      }
      makeScale(t, e) {
        return (this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this);
      }
      equals(t) {
        let e = this.elements,
          n = t.elements;
        for (let s = 0; s < 9; s++) if (e[s] !== n[s]) return !1;
        return !0;
      }
      fromArray(t, e = 0) {
        for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
        return this;
      }
      toArray(t = [], e = 0) {
        let n = this.elements;
        return (
          (t[e] = n[0]),
          (t[e + 1] = n[1]),
          (t[e + 2] = n[2]),
          (t[e + 3] = n[3]),
          (t[e + 4] = n[4]),
          (t[e + 5] = n[5]),
          (t[e + 6] = n[6]),
          (t[e + 7] = n[7]),
          (t[e + 8] = n[8]),
          t
        );
      }
      clone() {
        return new this.constructor().fromArray(this.elements);
      }
    },
    _a = new Ut();
  function dl(i) {
    for (let t = i.length - 1; t >= 0; --t) if (i[t] >= 65535) return !0;
    return !1;
  }
  function Ns(i) {
    return document.createElementNS("http://www.w3.org/1999/xhtml", i);
  }
  function wh() {
    let i = Ns("canvas");
    return ((i.style.display = "block"), i);
  }
  var pc = {};
  function Ki(i) {
    i in pc || ((pc[i] = !0), console.warn(i));
  }
  function Ah(i, t, e) {
    return new Promise(function (n, s) {
      function r() {
        switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
          case i.WAIT_FAILED:
            s();
            break;
          case i.TIMEOUT_EXPIRED:
            setTimeout(r, e);
            break;
          default:
            n();
        }
      }
      setTimeout(r, e);
    });
  }
  var mc = new Ut().set(
      0.4123908,
      0.3575843,
      0.1804808,
      0.212639,
      0.7151687,
      0.0721923,
      0.0193308,
      0.1191948,
      0.9505322,
    ),
    gc = new Ut().set(
      3.2409699,
      -1.5373832,
      -0.4986108,
      -0.9692436,
      1.8759675,
      0.0415551,
      0.0556301,
      -0.203977,
      1.0569715,
    );
  function qu() {
    let i = {
        enabled: !0,
        workingColorSpace: mi,
        spaces: {},
        convert: function (s, r, o) {
          return (
            this.enabled === !1 ||
              r === o ||
              !r ||
              !o ||
              (this.spaces[r].transfer === Zt &&
                ((s.r = Dn(s.r)), (s.g = Dn(s.g)), (s.b = Dn(s.b))),
              this.spaces[r].primaries !== this.spaces[o].primaries &&
                (s.applyMatrix3(this.spaces[r].toXYZ),
                s.applyMatrix3(this.spaces[o].fromXYZ)),
              this.spaces[o].transfer === Zt &&
                ((s.r = qi(s.r)), (s.g = qi(s.g)), (s.b = qi(s.b)))),
            s
          );
        },
        workingToColorSpace: function (s, r) {
          return this.convert(s, this.workingColorSpace, r);
        },
        colorSpaceToWorking: function (s, r) {
          return this.convert(s, r, this.workingColorSpace);
        },
        getPrimaries: function (s) {
          return this.spaces[s].primaries;
        },
        getTransfer: function (s) {
          return s === zn ? Us : this.spaces[s].transfer;
        },
        getToneMappingMode: function (s) {
          return (
            this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard"
          );
        },
        getLuminanceCoefficients: function (s, r = this.workingColorSpace) {
          return s.fromArray(this.spaces[r].luminanceCoefficients);
        },
        define: function (s) {
          Object.assign(this.spaces, s);
        },
        _getMatrix: function (s, r, o) {
          return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ);
        },
        _getDrawingBufferColorSpace: function (s) {
          return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
        },
        _getUnpackColorSpace: function (s = this.workingColorSpace) {
          return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
        },
        fromWorkingColorSpace: function (s, r) {
          return (
            Ki(
              "THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().",
            ),
            i.workingToColorSpace(s, r)
          );
        },
        toWorkingColorSpace: function (s, r) {
          return (
            Ki(
              "THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().",
            ),
            i.colorSpaceToWorking(s, r)
          );
        },
      },
      t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
      e = [0.2126, 0.7152, 0.0722],
      n = [0.3127, 0.329];
    return (
      i.define({
        [mi]: {
          primaries: t,
          whitePoint: n,
          transfer: Us,
          toXYZ: mc,
          fromXYZ: gc,
          luminanceCoefficients: e,
          workingColorSpaceConfig: { unpackColorSpace: Be },
          outputColorSpaceConfig: { drawingBufferColorSpace: Be },
        },
        [Be]: {
          primaries: t,
          whitePoint: n,
          transfer: Zt,
          toXYZ: mc,
          fromXYZ: gc,
          luminanceCoefficients: e,
          outputColorSpaceConfig: { drawingBufferColorSpace: Be },
        },
      }),
      i
    );
  }
  var Vt = qu();
  function Dn(i) {
    return i < 0.04045
      ? i * 0.0773993808
      : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
  }
  function qi(i) {
    return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
  }
  var Di,
    zr = class {
      static getDataURL(t, e = "image/png") {
        if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
          return t.src;
        let n;
        if (t instanceof HTMLCanvasElement) n = t;
        else {
          (Di === void 0 && (Di = Ns("canvas")),
            (Di.width = t.width),
            (Di.height = t.height));
          let s = Di.getContext("2d");
          (t instanceof ImageData
            ? s.putImageData(t, 0, 0)
            : s.drawImage(t, 0, 0, t.width, t.height),
            (n = Di));
        }
        return n.toDataURL(e);
      }
      static sRGBToLinear(t) {
        if (
          (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && t instanceof ImageBitmap)
        ) {
          let e = Ns("canvas");
          ((e.width = t.width), (e.height = t.height));
          let n = e.getContext("2d");
          n.drawImage(t, 0, 0, t.width, t.height);
          let s = n.getImageData(0, 0, t.width, t.height),
            r = s.data;
          for (let o = 0; o < r.length; o++) r[o] = Dn(r[o] / 255) * 255;
          return (n.putImageData(s, 0, 0), e);
        } else if (t.data) {
          let e = t.data.slice(0);
          for (let n = 0; n < e.length; n++)
            e instanceof Uint8Array || e instanceof Uint8ClampedArray
              ? (e[n] = Math.floor(Dn(e[n] / 255) * 255))
              : (e[n] = Dn(e[n]));
          return { data: e, width: t.width, height: t.height };
        } else
          return (
            console.warn(
              "THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.",
            ),
            t
          );
      }
    },
    Yu = 0,
    Ji = class {
      constructor(t = null) {
        ((this.isSource = !0),
          Object.defineProperty(this, "id", { value: Yu++ }),
          (this.uuid = us()),
          (this.data = t),
          (this.dataReady = !0),
          (this.version = 0));
      }
      getSize(t) {
        let e = this.data;
        return (
          typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement
            ? t.set(e.videoWidth, e.videoHeight, 0)
            : e instanceof VideoFrame
              ? t.set(e.displayHeight, e.displayWidth, 0)
              : e !== null
                ? t.set(e.width, e.height, e.depth || 0)
                : t.set(0, 0, 0),
          t
        );
      }
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
        let n = { uuid: this.uuid, url: "" },
          s = this.data;
        if (s !== null) {
          let r;
          if (Array.isArray(s)) {
            r = [];
            for (let o = 0, a = s.length; o < a; o++)
              s[o].isDataTexture ? r.push(va(s[o].image)) : r.push(va(s[o]));
          } else r = va(s);
          n.url = r;
        }
        return (e || (t.images[this.uuid] = n), n);
      }
    };
  function va(i) {
    return (typeof HTMLImageElement < "u" && i instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && i instanceof ImageBitmap)
      ? zr.getDataURL(i)
      : i.data
        ? {
            data: Array.from(i.data),
            width: i.width,
            height: i.height,
            type: i.data.constructor.name,
          }
        : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
  }
  var Zu = 0,
    xa = new C(),
    Ge = class i extends yn {
      constructor(
        t = i.DEFAULT_IMAGE,
        e = i.DEFAULT_MAPPING,
        n = xn,
        s = xn,
        r = Ae,
        o = bn,
        a = Ue,
        l = tn,
        c = i.DEFAULT_ANISOTROPY,
        h = zn,
      ) {
        (super(),
          (this.isTexture = !0),
          Object.defineProperty(this, "id", { value: Zu++ }),
          (this.uuid = us()),
          (this.name = ""),
          (this.source = new Ji(t)),
          (this.mipmaps = []),
          (this.mapping = e),
          (this.channel = 0),
          (this.wrapS = n),
          (this.wrapT = s),
          (this.magFilter = r),
          (this.minFilter = o),
          (this.anisotropy = c),
          (this.format = a),
          (this.internalFormat = null),
          (this.type = l),
          (this.offset = new ct(0, 0)),
          (this.repeat = new ct(1, 1)),
          (this.center = new ct(0, 0)),
          (this.rotation = 0),
          (this.matrixAutoUpdate = !0),
          (this.matrix = new Ut()),
          (this.generateMipmaps = !0),
          (this.premultiplyAlpha = !1),
          (this.flipY = !0),
          (this.unpackAlignment = 4),
          (this.colorSpace = h),
          (this.userData = {}),
          (this.updateRanges = []),
          (this.version = 0),
          (this.onUpdate = null),
          (this.renderTarget = null),
          (this.isRenderTargetTexture = !1),
          (this.isArrayTexture = !!(t && t.depth && t.depth > 1)),
          (this.pmremVersion = 0));
      }
      get width() {
        return this.source.getSize(xa).x;
      }
      get height() {
        return this.source.getSize(xa).y;
      }
      get depth() {
        return this.source.getSize(xa).z;
      }
      get image() {
        return this.source.data;
      }
      set image(t = null) {
        this.source.data = t;
      }
      updateMatrix() {
        this.matrix.setUvTransform(
          this.offset.x,
          this.offset.y,
          this.repeat.x,
          this.repeat.y,
          this.rotation,
          this.center.x,
          this.center.y,
        );
      }
      addUpdateRange(t, e) {
        this.updateRanges.push({ start: t, count: e });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return (
          (this.name = t.name),
          (this.source = t.source),
          (this.mipmaps = t.mipmaps.slice(0)),
          (this.mapping = t.mapping),
          (this.channel = t.channel),
          (this.wrapS = t.wrapS),
          (this.wrapT = t.wrapT),
          (this.magFilter = t.magFilter),
          (this.minFilter = t.minFilter),
          (this.anisotropy = t.anisotropy),
          (this.format = t.format),
          (this.internalFormat = t.internalFormat),
          (this.type = t.type),
          this.offset.copy(t.offset),
          this.repeat.copy(t.repeat),
          this.center.copy(t.center),
          (this.rotation = t.rotation),
          (this.matrixAutoUpdate = t.matrixAutoUpdate),
          this.matrix.copy(t.matrix),
          (this.generateMipmaps = t.generateMipmaps),
          (this.premultiplyAlpha = t.premultiplyAlpha),
          (this.flipY = t.flipY),
          (this.unpackAlignment = t.unpackAlignment),
          (this.colorSpace = t.colorSpace),
          (this.renderTarget = t.renderTarget),
          (this.isRenderTargetTexture = t.isRenderTargetTexture),
          (this.isArrayTexture = t.isArrayTexture),
          (this.userData = JSON.parse(JSON.stringify(t.userData))),
          (this.needsUpdate = !0),
          this
        );
      }
      setValues(t) {
        for (let e in t) {
          let n = t[e];
          if (n === void 0) {
            console.warn(
              `THREE.Texture.setValues(): parameter '${e}' has value of undefined.`,
            );
            continue;
          }
          let s = this[e];
          if (s === void 0) {
            console.warn(
              `THREE.Texture.setValues(): property '${e}' does not exist.`,
            );
            continue;
          }
          (s && n && s.isVector2 && n.isVector2) ||
          (s && n && s.isVector3 && n.isVector3) ||
          (s && n && s.isMatrix3 && n.isMatrix3)
            ? s.copy(n)
            : (this[e] = n);
        }
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        if (!e && t.textures[this.uuid] !== void 0)
          return t.textures[this.uuid];
        let n = {
          metadata: {
            version: 4.7,
            type: "Texture",
            generator: "Texture.toJSON",
          },
          uuid: this.uuid,
          name: this.name,
          image: this.source.toJSON(t).uuid,
          mapping: this.mapping,
          channel: this.channel,
          repeat: [this.repeat.x, this.repeat.y],
          offset: [this.offset.x, this.offset.y],
          center: [this.center.x, this.center.y],
          rotation: this.rotation,
          wrap: [this.wrapS, this.wrapT],
          format: this.format,
          internalFormat: this.internalFormat,
          type: this.type,
          colorSpace: this.colorSpace,
          minFilter: this.minFilter,
          magFilter: this.magFilter,
          anisotropy: this.anisotropy,
          flipY: this.flipY,
          generateMipmaps: this.generateMipmaps,
          premultiplyAlpha: this.premultiplyAlpha,
          unpackAlignment: this.unpackAlignment,
        };
        return (
          Object.keys(this.userData).length > 0 && (n.userData = this.userData),
          e || (t.textures[this.uuid] = n),
          n
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      transformUv(t) {
        if (this.mapping !== tl) return t;
        if ((t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1))
          switch (this.wrapS) {
            case Yi:
              t.x = t.x - Math.floor(t.x);
              break;
            case xn:
              t.x = t.x < 0 ? 0 : 1;
              break;
            case Or:
              Math.abs(Math.floor(t.x) % 2) === 1
                ? (t.x = Math.ceil(t.x) - t.x)
                : (t.x = t.x - Math.floor(t.x));
              break;
          }
        if (t.y < 0 || t.y > 1)
          switch (this.wrapT) {
            case Yi:
              t.y = t.y - Math.floor(t.y);
              break;
            case xn:
              t.y = t.y < 0 ? 0 : 1;
              break;
            case Or:
              Math.abs(Math.floor(t.y) % 2) === 1
                ? (t.y = Math.ceil(t.y) - t.y)
                : (t.y = t.y - Math.floor(t.y));
              break;
          }
        return (this.flipY && (t.y = 1 - t.y), t);
      }
      set needsUpdate(t) {
        t === !0 && (this.version++, (this.source.needsUpdate = !0));
      }
      set needsPMREMUpdate(t) {
        t === !0 && this.pmremVersion++;
      }
    };
  Ge.DEFAULT_IMAGE = null;
  Ge.DEFAULT_MAPPING = tl;
  Ge.DEFAULT_ANISOTROPY = 1;
  var Yt = class i {
      constructor(t = 0, e = 0, n = 0, s = 1) {
        ((i.prototype.isVector4 = !0),
          (this.x = t),
          (this.y = e),
          (this.z = n),
          (this.w = s));
      }
      get width() {
        return this.z;
      }
      set width(t) {
        this.z = t;
      }
      get height() {
        return this.w;
      }
      set height(t) {
        this.w = t;
      }
      set(t, e, n, s) {
        return ((this.x = t), (this.y = e), (this.z = n), (this.w = s), this);
      }
      setScalar(t) {
        return ((this.x = t), (this.y = t), (this.z = t), (this.w = t), this);
      }
      setX(t) {
        return ((this.x = t), this);
      }
      setY(t) {
        return ((this.y = t), this);
      }
      setZ(t) {
        return ((this.z = t), this);
      }
      setW(t) {
        return ((this.w = t), this);
      }
      setComponent(t, e) {
        switch (t) {
          case 0:
            this.x = e;
            break;
          case 1:
            this.y = e;
            break;
          case 2:
            this.z = e;
            break;
          case 3:
            this.w = e;
            break;
          default:
            throw new Error("index is out of range: " + t);
        }
        return this;
      }
      getComponent(t) {
        switch (t) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          case 3:
            return this.w;
          default:
            throw new Error("index is out of range: " + t);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z, this.w);
      }
      copy(t) {
        return (
          (this.x = t.x),
          (this.y = t.y),
          (this.z = t.z),
          (this.w = t.w !== void 0 ? t.w : 1),
          this
        );
      }
      add(t) {
        return (
          (this.x += t.x),
          (this.y += t.y),
          (this.z += t.z),
          (this.w += t.w),
          this
        );
      }
      addScalar(t) {
        return (
          (this.x += t),
          (this.y += t),
          (this.z += t),
          (this.w += t),
          this
        );
      }
      addVectors(t, e) {
        return (
          (this.x = t.x + e.x),
          (this.y = t.y + e.y),
          (this.z = t.z + e.z),
          (this.w = t.w + e.w),
          this
        );
      }
      addScaledVector(t, e) {
        return (
          (this.x += t.x * e),
          (this.y += t.y * e),
          (this.z += t.z * e),
          (this.w += t.w * e),
          this
        );
      }
      sub(t) {
        return (
          (this.x -= t.x),
          (this.y -= t.y),
          (this.z -= t.z),
          (this.w -= t.w),
          this
        );
      }
      subScalar(t) {
        return (
          (this.x -= t),
          (this.y -= t),
          (this.z -= t),
          (this.w -= t),
          this
        );
      }
      subVectors(t, e) {
        return (
          (this.x = t.x - e.x),
          (this.y = t.y - e.y),
          (this.z = t.z - e.z),
          (this.w = t.w - e.w),
          this
        );
      }
      multiply(t) {
        return (
          (this.x *= t.x),
          (this.y *= t.y),
          (this.z *= t.z),
          (this.w *= t.w),
          this
        );
      }
      multiplyScalar(t) {
        return (
          (this.x *= t),
          (this.y *= t),
          (this.z *= t),
          (this.w *= t),
          this
        );
      }
      applyMatrix4(t) {
        let e = this.x,
          n = this.y,
          s = this.z,
          r = this.w,
          o = t.elements;
        return (
          (this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r),
          (this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r),
          (this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r),
          (this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r),
          this
        );
      }
      divide(t) {
        return (
          (this.x /= t.x),
          (this.y /= t.y),
          (this.z /= t.z),
          (this.w /= t.w),
          this
        );
      }
      divideScalar(t) {
        return this.multiplyScalar(1 / t);
      }
      setAxisAngleFromQuaternion(t) {
        this.w = 2 * Math.acos(t.w);
        let e = Math.sqrt(1 - t.w * t.w);
        return (
          e < 1e-4
            ? ((this.x = 1), (this.y = 0), (this.z = 0))
            : ((this.x = t.x / e), (this.y = t.y / e), (this.z = t.z / e)),
          this
        );
      }
      setAxisAngleFromRotationMatrix(t) {
        let e,
          n,
          s,
          r,
          l = t.elements,
          c = l[0],
          h = l[4],
          u = l[8],
          d = l[1],
          p = l[5],
          g = l[9],
          v = l[2],
          m = l[6],
          f = l[10];
        if (
          Math.abs(h - d) < 0.01 &&
          Math.abs(u - v) < 0.01 &&
          Math.abs(g - m) < 0.01
        ) {
          if (
            Math.abs(h + d) < 0.1 &&
            Math.abs(u + v) < 0.1 &&
            Math.abs(g + m) < 0.1 &&
            Math.abs(c + p + f - 3) < 0.1
          )
            return (this.set(1, 0, 0, 0), this);
          e = Math.PI;
          let b = (c + 1) / 2,
            S = (p + 1) / 2,
            R = (f + 1) / 2,
            w = (h + d) / 4,
            I = (u + v) / 4,
            L = (g + m) / 4;
          return (
            b > S && b > R
              ? b < 0.01
                ? ((n = 0), (s = 0.707106781), (r = 0.707106781))
                : ((n = Math.sqrt(b)), (s = w / n), (r = I / n))
              : S > R
                ? S < 0.01
                  ? ((n = 0.707106781), (s = 0), (r = 0.707106781))
                  : ((s = Math.sqrt(S)), (n = w / s), (r = L / s))
                : R < 0.01
                  ? ((n = 0.707106781), (s = 0.707106781), (r = 0))
                  : ((r = Math.sqrt(R)), (n = I / r), (s = L / r)),
            this.set(n, s, r, e),
            this
          );
        }
        let T = Math.sqrt(
          (m - g) * (m - g) + (u - v) * (u - v) + (d - h) * (d - h),
        );
        return (
          Math.abs(T) < 0.001 && (T = 1),
          (this.x = (m - g) / T),
          (this.y = (u - v) / T),
          (this.z = (d - h) / T),
          (this.w = Math.acos((c + p + f - 1) / 2)),
          this
        );
      }
      setFromMatrixPosition(t) {
        let e = t.elements;
        return (
          (this.x = e[12]),
          (this.y = e[13]),
          (this.z = e[14]),
          (this.w = e[15]),
          this
        );
      }
      min(t) {
        return (
          (this.x = Math.min(this.x, t.x)),
          (this.y = Math.min(this.y, t.y)),
          (this.z = Math.min(this.z, t.z)),
          (this.w = Math.min(this.w, t.w)),
          this
        );
      }
      max(t) {
        return (
          (this.x = Math.max(this.x, t.x)),
          (this.y = Math.max(this.y, t.y)),
          (this.z = Math.max(this.z, t.z)),
          (this.w = Math.max(this.w, t.w)),
          this
        );
      }
      clamp(t, e) {
        return (
          (this.x = Bt(this.x, t.x, e.x)),
          (this.y = Bt(this.y, t.y, e.y)),
          (this.z = Bt(this.z, t.z, e.z)),
          (this.w = Bt(this.w, t.w, e.w)),
          this
        );
      }
      clampScalar(t, e) {
        return (
          (this.x = Bt(this.x, t, e)),
          (this.y = Bt(this.y, t, e)),
          (this.z = Bt(this.z, t, e)),
          (this.w = Bt(this.w, t, e)),
          this
        );
      }
      clampLength(t, e) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(Bt(n, t, e));
      }
      floor() {
        return (
          (this.x = Math.floor(this.x)),
          (this.y = Math.floor(this.y)),
          (this.z = Math.floor(this.z)),
          (this.w = Math.floor(this.w)),
          this
        );
      }
      ceil() {
        return (
          (this.x = Math.ceil(this.x)),
          (this.y = Math.ceil(this.y)),
          (this.z = Math.ceil(this.z)),
          (this.w = Math.ceil(this.w)),
          this
        );
      }
      round() {
        return (
          (this.x = Math.round(this.x)),
          (this.y = Math.round(this.y)),
          (this.z = Math.round(this.z)),
          (this.w = Math.round(this.w)),
          this
        );
      }
      roundToZero() {
        return (
          (this.x = Math.trunc(this.x)),
          (this.y = Math.trunc(this.y)),
          (this.z = Math.trunc(this.z)),
          (this.w = Math.trunc(this.w)),
          this
        );
      }
      negate() {
        return (
          (this.x = -this.x),
          (this.y = -this.y),
          (this.z = -this.z),
          (this.w = -this.w),
          this
        );
      }
      dot(t) {
        return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
      }
      lengthSq() {
        return (
          this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
        );
      }
      length() {
        return Math.sqrt(
          this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w,
        );
      }
      manhattanLength() {
        return (
          Math.abs(this.x) +
          Math.abs(this.y) +
          Math.abs(this.z) +
          Math.abs(this.w)
        );
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(t) {
        return this.normalize().multiplyScalar(t);
      }
      lerp(t, e) {
        return (
          (this.x += (t.x - this.x) * e),
          (this.y += (t.y - this.y) * e),
          (this.z += (t.z - this.z) * e),
          (this.w += (t.w - this.w) * e),
          this
        );
      }
      lerpVectors(t, e, n) {
        return (
          (this.x = t.x + (e.x - t.x) * n),
          (this.y = t.y + (e.y - t.y) * n),
          (this.z = t.z + (e.z - t.z) * n),
          (this.w = t.w + (e.w - t.w) * n),
          this
        );
      }
      equals(t) {
        return (
          t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w
        );
      }
      fromArray(t, e = 0) {
        return (
          (this.x = t[e]),
          (this.y = t[e + 1]),
          (this.z = t[e + 2]),
          (this.w = t[e + 3]),
          this
        );
      }
      toArray(t = [], e = 0) {
        return (
          (t[e] = this.x),
          (t[e + 1] = this.y),
          (t[e + 2] = this.z),
          (t[e + 3] = this.w),
          t
        );
      }
      fromBufferAttribute(t, e) {
        return (
          (this.x = t.getX(e)),
          (this.y = t.getY(e)),
          (this.z = t.getZ(e)),
          (this.w = t.getW(e)),
          this
        );
      }
      random() {
        return (
          (this.x = Math.random()),
          (this.y = Math.random()),
          (this.z = Math.random()),
          (this.w = Math.random()),
          this
        );
      }
      *[Symbol.iterator]() {
        (yield this.x, yield this.y, yield this.z, yield this.w);
      }
    },
    Hr = class extends yn {
      constructor(t = 1, e = 1, n = {}) {
        (super(),
          (n = Object.assign(
            {
              generateMipmaps: !1,
              internalFormat: null,
              minFilter: Ae,
              depthBuffer: !0,
              stencilBuffer: !1,
              resolveDepthBuffer: !0,
              resolveStencilBuffer: !0,
              depthTexture: null,
              samples: 0,
              count: 1,
              depth: 1,
              multiview: !1,
            },
            n,
          )),
          (this.isRenderTarget = !0),
          (this.width = t),
          (this.height = e),
          (this.depth = n.depth),
          (this.scissor = new Yt(0, 0, t, e)),
          (this.scissorTest = !1),
          (this.viewport = new Yt(0, 0, t, e)));
        let s = { width: t, height: e, depth: n.depth },
          r = new Ge(s);
        this.textures = [];
        let o = n.count;
        for (let a = 0; a < o; a++)
          ((this.textures[a] = r.clone()),
            (this.textures[a].isRenderTargetTexture = !0),
            (this.textures[a].renderTarget = this));
        (this._setTextureOptions(n),
          (this.depthBuffer = n.depthBuffer),
          (this.stencilBuffer = n.stencilBuffer),
          (this.resolveDepthBuffer = n.resolveDepthBuffer),
          (this.resolveStencilBuffer = n.resolveStencilBuffer),
          (this._depthTexture = null),
          (this.depthTexture = n.depthTexture),
          (this.samples = n.samples),
          (this.multiview = n.multiview));
      }
      _setTextureOptions(t = {}) {
        let e = {
          minFilter: Ae,
          generateMipmaps: !1,
          flipY: !1,
          internalFormat: null,
        };
        (t.mapping !== void 0 && (e.mapping = t.mapping),
          t.wrapS !== void 0 && (e.wrapS = t.wrapS),
          t.wrapT !== void 0 && (e.wrapT = t.wrapT),
          t.wrapR !== void 0 && (e.wrapR = t.wrapR),
          t.magFilter !== void 0 && (e.magFilter = t.magFilter),
          t.minFilter !== void 0 && (e.minFilter = t.minFilter),
          t.format !== void 0 && (e.format = t.format),
          t.type !== void 0 && (e.type = t.type),
          t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy),
          t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace),
          t.flipY !== void 0 && (e.flipY = t.flipY),
          t.generateMipmaps !== void 0 &&
            (e.generateMipmaps = t.generateMipmaps),
          t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat));
        for (let n = 0; n < this.textures.length; n++)
          this.textures[n].setValues(e);
      }
      get texture() {
        return this.textures[0];
      }
      set texture(t) {
        this.textures[0] = t;
      }
      set depthTexture(t) {
        (this._depthTexture !== null &&
          (this._depthTexture.renderTarget = null),
          t !== null && (t.renderTarget = this),
          (this._depthTexture = t));
      }
      get depthTexture() {
        return this._depthTexture;
      }
      setSize(t, e, n = 1) {
        if (this.width !== t || this.height !== e || this.depth !== n) {
          ((this.width = t), (this.height = e), (this.depth = n));
          for (let s = 0, r = this.textures.length; s < r; s++)
            ((this.textures[s].image.width = t),
              (this.textures[s].image.height = e),
              (this.textures[s].image.depth = n),
              (this.textures[s].isArrayTexture =
                this.textures[s].image.depth > 1));
          this.dispose();
        }
        (this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        ((this.width = t.width),
          (this.height = t.height),
          (this.depth = t.depth),
          this.scissor.copy(t.scissor),
          (this.scissorTest = t.scissorTest),
          this.viewport.copy(t.viewport),
          (this.textures.length = 0));
        for (let e = 0, n = t.textures.length; e < n; e++) {
          ((this.textures[e] = t.textures[e].clone()),
            (this.textures[e].isRenderTargetTexture = !0),
            (this.textures[e].renderTarget = this));
          let s = Object.assign({}, t.textures[e].image);
          this.textures[e].source = new Ji(s);
        }
        return (
          (this.depthBuffer = t.depthBuffer),
          (this.stencilBuffer = t.stencilBuffer),
          (this.resolveDepthBuffer = t.resolveDepthBuffer),
          (this.resolveStencilBuffer = t.resolveStencilBuffer),
          t.depthTexture !== null &&
            (this.depthTexture = t.depthTexture.clone()),
          (this.samples = t.samples),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    Le = class extends Hr {
      constructor(t = 1, e = 1, n = {}) {
        (super(t, e, n), (this.isWebGLRenderTarget = !0));
      }
    },
    Os = class extends Ge {
      constructor(t = null, e = 1, n = 1, s = 1) {
        (super(null),
          (this.isDataArrayTexture = !0),
          (this.image = { data: t, width: e, height: n, depth: s }),
          (this.magFilter = ye),
          (this.minFilter = ye),
          (this.wrapR = xn),
          (this.generateMipmaps = !1),
          (this.flipY = !1),
          (this.unpackAlignment = 1),
          (this.layerUpdates = new Set()));
      }
      addLayerUpdate(t) {
        this.layerUpdates.add(t);
      }
      clearLayerUpdates() {
        this.layerUpdates.clear();
      }
    };
  var kr = class extends Ge {
    constructor(t = null, e = 1, n = 1, s = 1) {
      (super(null),
        (this.isData3DTexture = !0),
        (this.image = { data: t, width: e, height: n, depth: s }),
        (this.magFilter = ye),
        (this.minFilter = ye),
        (this.wrapR = xn),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1));
    }
  };
  var Mn = class {
      constructor(
        t = new C(1 / 0, 1 / 0, 1 / 0),
        e = new C(-1 / 0, -1 / 0, -1 / 0),
      ) {
        ((this.isBox3 = !0), (this.min = t), (this.max = e));
      }
      set(t, e) {
        return (this.min.copy(t), this.max.copy(e), this);
      }
      setFromArray(t) {
        this.makeEmpty();
        for (let e = 0, n = t.length; e < n; e += 3)
          this.expandByPoint(cn.fromArray(t, e));
        return this;
      }
      setFromBufferAttribute(t) {
        this.makeEmpty();
        for (let e = 0, n = t.count; e < n; e++)
          this.expandByPoint(cn.fromBufferAttribute(t, e));
        return this;
      }
      setFromPoints(t) {
        this.makeEmpty();
        for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
        return this;
      }
      setFromCenterAndSize(t, e) {
        let n = cn.copy(e).multiplyScalar(0.5);
        return (this.min.copy(t).sub(n), this.max.copy(t).add(n), this);
      }
      setFromObject(t, e = !1) {
        return (this.makeEmpty(), this.expandByObject(t, e));
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return (this.min.copy(t.min), this.max.copy(t.max), this);
      }
      makeEmpty() {
        return (
          (this.min.x = this.min.y = this.min.z = 1 / 0),
          (this.max.x = this.max.y = this.max.z = -1 / 0),
          this
        );
      }
      isEmpty() {
        return (
          this.max.x < this.min.x ||
          this.max.y < this.min.y ||
          this.max.z < this.min.z
        );
      }
      getCenter(t) {
        return this.isEmpty()
          ? t.set(0, 0, 0)
          : t.addVectors(this.min, this.max).multiplyScalar(0.5);
      }
      getSize(t) {
        return this.isEmpty()
          ? t.set(0, 0, 0)
          : t.subVectors(this.max, this.min);
      }
      expandByPoint(t) {
        return (this.min.min(t), this.max.max(t), this);
      }
      expandByVector(t) {
        return (this.min.sub(t), this.max.add(t), this);
      }
      expandByScalar(t) {
        return (this.min.addScalar(-t), this.max.addScalar(t), this);
      }
      expandByObject(t, e = !1) {
        t.updateWorldMatrix(!1, !1);
        let n = t.geometry;
        if (n !== void 0) {
          let r = n.getAttribute("position");
          if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
            for (let o = 0, a = r.count; o < a; o++)
              (t.isMesh === !0
                ? t.getVertexPosition(o, cn)
                : cn.fromBufferAttribute(r, o),
                cn.applyMatrix4(t.matrixWorld),
                this.expandByPoint(cn));
          else
            (t.boundingBox !== void 0
              ? (t.boundingBox === null && t.computeBoundingBox(),
                fr.copy(t.boundingBox))
              : (n.boundingBox === null && n.computeBoundingBox(),
                fr.copy(n.boundingBox)),
              fr.applyMatrix4(t.matrixWorld),
              this.union(fr));
        }
        let s = t.children;
        for (let r = 0, o = s.length; r < o; r++) this.expandByObject(s[r], e);
        return this;
      }
      containsPoint(t) {
        return (
          t.x >= this.min.x &&
          t.x <= this.max.x &&
          t.y >= this.min.y &&
          t.y <= this.max.y &&
          t.z >= this.min.z &&
          t.z <= this.max.z
        );
      }
      containsBox(t) {
        return (
          this.min.x <= t.min.x &&
          t.max.x <= this.max.x &&
          this.min.y <= t.min.y &&
          t.max.y <= this.max.y &&
          this.min.z <= t.min.z &&
          t.max.z <= this.max.z
        );
      }
      getParameter(t, e) {
        return e.set(
          (t.x - this.min.x) / (this.max.x - this.min.x),
          (t.y - this.min.y) / (this.max.y - this.min.y),
          (t.z - this.min.z) / (this.max.z - this.min.z),
        );
      }
      intersectsBox(t) {
        return (
          t.max.x >= this.min.x &&
          t.min.x <= this.max.x &&
          t.max.y >= this.min.y &&
          t.min.y <= this.max.y &&
          t.max.z >= this.min.z &&
          t.min.z <= this.max.z
        );
      }
      intersectsSphere(t) {
        return (
          this.clampPoint(t.center, cn),
          cn.distanceToSquared(t.center) <= t.radius * t.radius
        );
      }
      intersectsPlane(t) {
        let e, n;
        return (
          t.normal.x > 0
            ? ((e = t.normal.x * this.min.x), (n = t.normal.x * this.max.x))
            : ((e = t.normal.x * this.max.x), (n = t.normal.x * this.min.x)),
          t.normal.y > 0
            ? ((e += t.normal.y * this.min.y), (n += t.normal.y * this.max.y))
            : ((e += t.normal.y * this.max.y), (n += t.normal.y * this.min.y)),
          t.normal.z > 0
            ? ((e += t.normal.z * this.min.z), (n += t.normal.z * this.max.z))
            : ((e += t.normal.z * this.max.z), (n += t.normal.z * this.min.z)),
          e <= -t.constant && n >= -t.constant
        );
      }
      intersectsTriangle(t) {
        if (this.isEmpty()) return !1;
        (this.getCenter(Es),
          pr.subVectors(this.max, Es),
          Li.subVectors(t.a, Es),
          Ui.subVectors(t.b, Es),
          Fi.subVectors(t.c, Es),
          Hn.subVectors(Ui, Li),
          kn.subVectors(Fi, Ui),
          li.subVectors(Li, Fi));
        let e = [
          0,
          -Hn.z,
          Hn.y,
          0,
          -kn.z,
          kn.y,
          0,
          -li.z,
          li.y,
          Hn.z,
          0,
          -Hn.x,
          kn.z,
          0,
          -kn.x,
          li.z,
          0,
          -li.x,
          -Hn.y,
          Hn.x,
          0,
          -kn.y,
          kn.x,
          0,
          -li.y,
          li.x,
          0,
        ];
        return !ya(e, Li, Ui, Fi, pr) ||
          ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !ya(e, Li, Ui, Fi, pr))
          ? !1
          : (mr.crossVectors(Hn, kn),
            (e = [mr.x, mr.y, mr.z]),
            ya(e, Li, Ui, Fi, pr));
      }
      clampPoint(t, e) {
        return e.copy(t).clamp(this.min, this.max);
      }
      distanceToPoint(t) {
        return this.clampPoint(t, cn).distanceTo(t);
      }
      getBoundingSphere(t) {
        return (
          this.isEmpty()
            ? t.makeEmpty()
            : (this.getCenter(t.center),
              (t.radius = this.getSize(cn).length() * 0.5)),
          t
        );
      }
      intersect(t) {
        return (
          this.min.max(t.min),
          this.max.min(t.max),
          this.isEmpty() && this.makeEmpty(),
          this
        );
      }
      union(t) {
        return (this.min.min(t.min), this.max.max(t.max), this);
      }
      applyMatrix4(t) {
        return this.isEmpty()
          ? this
          : (An[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t),
            An[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
            An[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t),
            An[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t),
            An[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t),
            An[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t),
            An[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
            An[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t),
            this.setFromPoints(An),
            this);
      }
      translate(t) {
        return (this.min.add(t), this.max.add(t), this);
      }
      equals(t) {
        return t.min.equals(this.min) && t.max.equals(this.max);
      }
      toJSON() {
        return { min: this.min.toArray(), max: this.max.toArray() };
      }
      fromJSON(t) {
        return (this.min.fromArray(t.min), this.max.fromArray(t.max), this);
      }
    },
    An = [
      new C(),
      new C(),
      new C(),
      new C(),
      new C(),
      new C(),
      new C(),
      new C(),
    ],
    cn = new C(),
    fr = new Mn(),
    Li = new C(),
    Ui = new C(),
    Fi = new C(),
    Hn = new C(),
    kn = new C(),
    li = new C(),
    Es = new C(),
    pr = new C(),
    mr = new C(),
    ci = new C();
  function ya(i, t, e, n, s) {
    for (let r = 0, o = i.length - 3; r <= o; r += 3) {
      ci.fromArray(i, r);
      let a =
          s.x * Math.abs(ci.x) + s.y * Math.abs(ci.y) + s.z * Math.abs(ci.z),
        l = t.dot(ci),
        c = e.dot(ci),
        h = n.dot(ci);
      if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a) return !1;
    }
    return !0;
  }
  var $u = new Mn(),
    Ts = new C(),
    Ma = new C(),
    Un = class {
      constructor(t = new C(), e = -1) {
        ((this.isSphere = !0), (this.center = t), (this.radius = e));
      }
      set(t, e) {
        return (this.center.copy(t), (this.radius = e), this);
      }
      setFromPoints(t, e) {
        let n = this.center;
        e !== void 0 ? n.copy(e) : $u.setFromPoints(t).getCenter(n);
        let s = 0;
        for (let r = 0, o = t.length; r < o; r++)
          s = Math.max(s, n.distanceToSquared(t[r]));
        return ((this.radius = Math.sqrt(s)), this);
      }
      copy(t) {
        return (this.center.copy(t.center), (this.radius = t.radius), this);
      }
      isEmpty() {
        return this.radius < 0;
      }
      makeEmpty() {
        return (this.center.set(0, 0, 0), (this.radius = -1), this);
      }
      containsPoint(t) {
        return t.distanceToSquared(this.center) <= this.radius * this.radius;
      }
      distanceToPoint(t) {
        return t.distanceTo(this.center) - this.radius;
      }
      intersectsSphere(t) {
        let e = this.radius + t.radius;
        return t.center.distanceToSquared(this.center) <= e * e;
      }
      intersectsBox(t) {
        return t.intersectsSphere(this);
      }
      intersectsPlane(t) {
        return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
      }
      clampPoint(t, e) {
        let n = this.center.distanceToSquared(t);
        return (
          e.copy(t),
          n > this.radius * this.radius &&
            (e.sub(this.center).normalize(),
            e.multiplyScalar(this.radius).add(this.center)),
          e
        );
      }
      getBoundingBox(t) {
        return this.isEmpty()
          ? (t.makeEmpty(), t)
          : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
      }
      applyMatrix4(t) {
        return (
          this.center.applyMatrix4(t),
          (this.radius = this.radius * t.getMaxScaleOnAxis()),
          this
        );
      }
      translate(t) {
        return (this.center.add(t), this);
      }
      expandByPoint(t) {
        if (this.isEmpty())
          return (this.center.copy(t), (this.radius = 0), this);
        Ts.subVectors(t, this.center);
        let e = Ts.lengthSq();
        if (e > this.radius * this.radius) {
          let n = Math.sqrt(e),
            s = (n - this.radius) * 0.5;
          (this.center.addScaledVector(Ts, s / n), (this.radius += s));
        }
        return this;
      }
      union(t) {
        return t.isEmpty()
          ? this
          : this.isEmpty()
            ? (this.copy(t), this)
            : (this.center.equals(t.center) === !0
                ? (this.radius = Math.max(this.radius, t.radius))
                : (Ma.subVectors(t.center, this.center).setLength(t.radius),
                  this.expandByPoint(Ts.copy(t.center).add(Ma)),
                  this.expandByPoint(Ts.copy(t.center).sub(Ma))),
              this);
      }
      equals(t) {
        return t.center.equals(this.center) && t.radius === this.radius;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        return { radius: this.radius, center: this.center.toArray() };
      }
      fromJSON(t) {
        return (
          (this.radius = t.radius),
          this.center.fromArray(t.center),
          this
        );
      }
    },
    Rn = new C(),
    Sa = new C(),
    gr = new C(),
    Vn = new C(),
    ba = new C(),
    _r = new C(),
    Ea = new C(),
    Zn = class {
      constructor(t = new C(), e = new C(0, 0, -1)) {
        ((this.origin = t), (this.direction = e));
      }
      set(t, e) {
        return (this.origin.copy(t), this.direction.copy(e), this);
      }
      copy(t) {
        return (
          this.origin.copy(t.origin),
          this.direction.copy(t.direction),
          this
        );
      }
      at(t, e) {
        return e.copy(this.origin).addScaledVector(this.direction, t);
      }
      lookAt(t) {
        return (this.direction.copy(t).sub(this.origin).normalize(), this);
      }
      recast(t) {
        return (this.origin.copy(this.at(t, Rn)), this);
      }
      closestPointToPoint(t, e) {
        e.subVectors(t, this.origin);
        let n = e.dot(this.direction);
        return n < 0
          ? e.copy(this.origin)
          : e.copy(this.origin).addScaledVector(this.direction, n);
      }
      distanceToPoint(t) {
        return Math.sqrt(this.distanceSqToPoint(t));
      }
      distanceSqToPoint(t) {
        let e = Rn.subVectors(t, this.origin).dot(this.direction);
        return e < 0
          ? this.origin.distanceToSquared(t)
          : (Rn.copy(this.origin).addScaledVector(this.direction, e),
            Rn.distanceToSquared(t));
      }
      distanceSqToSegment(t, e, n, s) {
        (Sa.copy(t).add(e).multiplyScalar(0.5),
          gr.copy(e).sub(t).normalize(),
          Vn.copy(this.origin).sub(Sa));
        let r = t.distanceTo(e) * 0.5,
          o = -this.direction.dot(gr),
          a = Vn.dot(this.direction),
          l = -Vn.dot(gr),
          c = Vn.lengthSq(),
          h = Math.abs(1 - o * o),
          u,
          d,
          p,
          g;
        if (h > 0)
          if (((u = o * l - a), (d = o * a - l), (g = r * h), u >= 0))
            if (d >= -g)
              if (d <= g) {
                let v = 1 / h;
                ((u *= v),
                  (d *= v),
                  (p = u * (u + o * d + 2 * a) + d * (o * u + d + 2 * l) + c));
              } else
                ((d = r),
                  (u = Math.max(0, -(o * d + a))),
                  (p = -u * u + d * (d + 2 * l) + c));
            else
              ((d = -r),
                (u = Math.max(0, -(o * d + a))),
                (p = -u * u + d * (d + 2 * l) + c));
          else
            d <= -g
              ? ((u = Math.max(0, -(-o * r + a))),
                (d = u > 0 ? -r : Math.min(Math.max(-r, -l), r)),
                (p = -u * u + d * (d + 2 * l) + c))
              : d <= g
                ? ((u = 0),
                  (d = Math.min(Math.max(-r, -l), r)),
                  (p = d * (d + 2 * l) + c))
                : ((u = Math.max(0, -(o * r + a))),
                  (d = u > 0 ? r : Math.min(Math.max(-r, -l), r)),
                  (p = -u * u + d * (d + 2 * l) + c));
        else
          ((d = o > 0 ? -r : r),
            (u = Math.max(0, -(o * d + a))),
            (p = -u * u + d * (d + 2 * l) + c));
        return (
          n && n.copy(this.origin).addScaledVector(this.direction, u),
          s && s.copy(Sa).addScaledVector(gr, d),
          p
        );
      }
      intersectSphere(t, e) {
        Rn.subVectors(t.center, this.origin);
        let n = Rn.dot(this.direction),
          s = Rn.dot(Rn) - n * n,
          r = t.radius * t.radius;
        if (s > r) return null;
        let o = Math.sqrt(r - s),
          a = n - o,
          l = n + o;
        return l < 0 ? null : a < 0 ? this.at(l, e) : this.at(a, e);
      }
      intersectsSphere(t) {
        return t.radius < 0
          ? !1
          : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
      }
      distanceToPlane(t) {
        let e = t.normal.dot(this.direction);
        if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
        let n = -(this.origin.dot(t.normal) + t.constant) / e;
        return n >= 0 ? n : null;
      }
      intersectPlane(t, e) {
        let n = this.distanceToPlane(t);
        return n === null ? null : this.at(n, e);
      }
      intersectsPlane(t) {
        let e = t.distanceToPoint(this.origin);
        return e === 0 || t.normal.dot(this.direction) * e < 0;
      }
      intersectBox(t, e) {
        let n,
          s,
          r,
          o,
          a,
          l,
          c = 1 / this.direction.x,
          h = 1 / this.direction.y,
          u = 1 / this.direction.z,
          d = this.origin;
        return (
          c >= 0
            ? ((n = (t.min.x - d.x) * c), (s = (t.max.x - d.x) * c))
            : ((n = (t.max.x - d.x) * c), (s = (t.min.x - d.x) * c)),
          h >= 0
            ? ((r = (t.min.y - d.y) * h), (o = (t.max.y - d.y) * h))
            : ((r = (t.max.y - d.y) * h), (o = (t.min.y - d.y) * h)),
          n > o ||
          r > s ||
          ((r > n || isNaN(n)) && (n = r),
          (o < s || isNaN(s)) && (s = o),
          u >= 0
            ? ((a = (t.min.z - d.z) * u), (l = (t.max.z - d.z) * u))
            : ((a = (t.max.z - d.z) * u), (l = (t.min.z - d.z) * u)),
          n > l || a > s) ||
          ((a > n || n !== n) && (n = a), (l < s || s !== s) && (s = l), s < 0)
            ? null
            : this.at(n >= 0 ? n : s, e)
        );
      }
      intersectsBox(t) {
        return this.intersectBox(t, Rn) !== null;
      }
      intersectTriangle(t, e, n, s, r) {
        (ba.subVectors(e, t), _r.subVectors(n, t), Ea.crossVectors(ba, _r));
        let o = this.direction.dot(Ea),
          a;
        if (o > 0) {
          if (s) return null;
          a = 1;
        } else if (o < 0) ((a = -1), (o = -o));
        else return null;
        Vn.subVectors(this.origin, t);
        let l = a * this.direction.dot(_r.crossVectors(Vn, _r));
        if (l < 0) return null;
        let c = a * this.direction.dot(ba.cross(Vn));
        if (c < 0 || l + c > o) return null;
        let h = -a * Vn.dot(Ea);
        return h < 0 ? null : this.at(h / o, r);
      }
      applyMatrix4(t) {
        return (
          this.origin.applyMatrix4(t),
          this.direction.transformDirection(t),
          this
        );
      }
      equals(t) {
        return (
          t.origin.equals(this.origin) && t.direction.equals(this.direction)
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    qt = class i {
      constructor(t, e, n, s, r, o, a, l, c, h, u, d, p, g, v, m) {
        ((i.prototype.isMatrix4 = !0),
          (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
          t !== void 0 &&
            this.set(t, e, n, s, r, o, a, l, c, h, u, d, p, g, v, m));
      }
      set(t, e, n, s, r, o, a, l, c, h, u, d, p, g, v, m) {
        let f = this.elements;
        return (
          (f[0] = t),
          (f[4] = e),
          (f[8] = n),
          (f[12] = s),
          (f[1] = r),
          (f[5] = o),
          (f[9] = a),
          (f[13] = l),
          (f[2] = c),
          (f[6] = h),
          (f[10] = u),
          (f[14] = d),
          (f[3] = p),
          (f[7] = g),
          (f[11] = v),
          (f[15] = m),
          this
        );
      }
      identity() {
        return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
      }
      clone() {
        return new i().fromArray(this.elements);
      }
      copy(t) {
        let e = this.elements,
          n = t.elements;
        return (
          (e[0] = n[0]),
          (e[1] = n[1]),
          (e[2] = n[2]),
          (e[3] = n[3]),
          (e[4] = n[4]),
          (e[5] = n[5]),
          (e[6] = n[6]),
          (e[7] = n[7]),
          (e[8] = n[8]),
          (e[9] = n[9]),
          (e[10] = n[10]),
          (e[11] = n[11]),
          (e[12] = n[12]),
          (e[13] = n[13]),
          (e[14] = n[14]),
          (e[15] = n[15]),
          this
        );
      }
      copyPosition(t) {
        let e = this.elements,
          n = t.elements;
        return ((e[12] = n[12]), (e[13] = n[13]), (e[14] = n[14]), this);
      }
      setFromMatrix3(t) {
        let e = t.elements;
        return (
          this.set(
            e[0],
            e[3],
            e[6],
            0,
            e[1],
            e[4],
            e[7],
            0,
            e[2],
            e[5],
            e[8],
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      extractBasis(t, e, n) {
        return (
          t.setFromMatrixColumn(this, 0),
          e.setFromMatrixColumn(this, 1),
          n.setFromMatrixColumn(this, 2),
          this
        );
      }
      makeBasis(t, e, n) {
        return (
          this.set(
            t.x,
            e.x,
            n.x,
            0,
            t.y,
            e.y,
            n.y,
            0,
            t.z,
            e.z,
            n.z,
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      extractRotation(t) {
        let e = this.elements,
          n = t.elements,
          s = 1 / Ni.setFromMatrixColumn(t, 0).length(),
          r = 1 / Ni.setFromMatrixColumn(t, 1).length(),
          o = 1 / Ni.setFromMatrixColumn(t, 2).length();
        return (
          (e[0] = n[0] * s),
          (e[1] = n[1] * s),
          (e[2] = n[2] * s),
          (e[3] = 0),
          (e[4] = n[4] * r),
          (e[5] = n[5] * r),
          (e[6] = n[6] * r),
          (e[7] = 0),
          (e[8] = n[8] * o),
          (e[9] = n[9] * o),
          (e[10] = n[10] * o),
          (e[11] = 0),
          (e[12] = 0),
          (e[13] = 0),
          (e[14] = 0),
          (e[15] = 1),
          this
        );
      }
      makeRotationFromEuler(t) {
        let e = this.elements,
          n = t.x,
          s = t.y,
          r = t.z,
          o = Math.cos(n),
          a = Math.sin(n),
          l = Math.cos(s),
          c = Math.sin(s),
          h = Math.cos(r),
          u = Math.sin(r);
        if (t.order === "XYZ") {
          let d = o * h,
            p = o * u,
            g = a * h,
            v = a * u;
          ((e[0] = l * h),
            (e[4] = -l * u),
            (e[8] = c),
            (e[1] = p + g * c),
            (e[5] = d - v * c),
            (e[9] = -a * l),
            (e[2] = v - d * c),
            (e[6] = g + p * c),
            (e[10] = o * l));
        } else if (t.order === "YXZ") {
          let d = l * h,
            p = l * u,
            g = c * h,
            v = c * u;
          ((e[0] = d + v * a),
            (e[4] = g * a - p),
            (e[8] = o * c),
            (e[1] = o * u),
            (e[5] = o * h),
            (e[9] = -a),
            (e[2] = p * a - g),
            (e[6] = v + d * a),
            (e[10] = o * l));
        } else if (t.order === "ZXY") {
          let d = l * h,
            p = l * u,
            g = c * h,
            v = c * u;
          ((e[0] = d - v * a),
            (e[4] = -o * u),
            (e[8] = g + p * a),
            (e[1] = p + g * a),
            (e[5] = o * h),
            (e[9] = v - d * a),
            (e[2] = -o * c),
            (e[6] = a),
            (e[10] = o * l));
        } else if (t.order === "ZYX") {
          let d = o * h,
            p = o * u,
            g = a * h,
            v = a * u;
          ((e[0] = l * h),
            (e[4] = g * c - p),
            (e[8] = d * c + v),
            (e[1] = l * u),
            (e[5] = v * c + d),
            (e[9] = p * c - g),
            (e[2] = -c),
            (e[6] = a * l),
            (e[10] = o * l));
        } else if (t.order === "YZX") {
          let d = o * l,
            p = o * c,
            g = a * l,
            v = a * c;
          ((e[0] = l * h),
            (e[4] = v - d * u),
            (e[8] = g * u + p),
            (e[1] = u),
            (e[5] = o * h),
            (e[9] = -a * h),
            (e[2] = -c * h),
            (e[6] = p * u + g),
            (e[10] = d - v * u));
        } else if (t.order === "XZY") {
          let d = o * l,
            p = o * c,
            g = a * l,
            v = a * c;
          ((e[0] = l * h),
            (e[4] = -u),
            (e[8] = c * h),
            (e[1] = d * u + v),
            (e[5] = o * h),
            (e[9] = p * u - g),
            (e[2] = g * u - p),
            (e[6] = a * h),
            (e[10] = v * u + d));
        }
        return (
          (e[3] = 0),
          (e[7] = 0),
          (e[11] = 0),
          (e[12] = 0),
          (e[13] = 0),
          (e[14] = 0),
          (e[15] = 1),
          this
        );
      }
      makeRotationFromQuaternion(t) {
        return this.compose(Ku, t, Ju);
      }
      lookAt(t, e, n) {
        let s = this.elements;
        return (
          Ze.subVectors(t, e),
          Ze.lengthSq() === 0 && (Ze.z = 1),
          Ze.normalize(),
          Gn.crossVectors(n, Ze),
          Gn.lengthSq() === 0 &&
            (Math.abs(n.z) === 1 ? (Ze.x += 1e-4) : (Ze.z += 1e-4),
            Ze.normalize(),
            Gn.crossVectors(n, Ze)),
          Gn.normalize(),
          vr.crossVectors(Ze, Gn),
          (s[0] = Gn.x),
          (s[4] = vr.x),
          (s[8] = Ze.x),
          (s[1] = Gn.y),
          (s[5] = vr.y),
          (s[9] = Ze.y),
          (s[2] = Gn.z),
          (s[6] = vr.z),
          (s[10] = Ze.z),
          this
        );
      }
      multiply(t) {
        return this.multiplyMatrices(this, t);
      }
      premultiply(t) {
        return this.multiplyMatrices(t, this);
      }
      multiplyMatrices(t, e) {
        let n = t.elements,
          s = e.elements,
          r = this.elements,
          o = n[0],
          a = n[4],
          l = n[8],
          c = n[12],
          h = n[1],
          u = n[5],
          d = n[9],
          p = n[13],
          g = n[2],
          v = n[6],
          m = n[10],
          f = n[14],
          T = n[3],
          b = n[7],
          S = n[11],
          R = n[15],
          w = s[0],
          I = s[4],
          L = s[8],
          M = s[12],
          y = s[1],
          P = s[5],
          O = s[9],
          H = s[13],
          G = s[2],
          q = s[6],
          W = s[10],
          et = s[14],
          k = s[3],
          rt = s[7],
          ht = s[11],
          bt = s[15];
        return (
          (r[0] = o * w + a * y + l * G + c * k),
          (r[4] = o * I + a * P + l * q + c * rt),
          (r[8] = o * L + a * O + l * W + c * ht),
          (r[12] = o * M + a * H + l * et + c * bt),
          (r[1] = h * w + u * y + d * G + p * k),
          (r[5] = h * I + u * P + d * q + p * rt),
          (r[9] = h * L + u * O + d * W + p * ht),
          (r[13] = h * M + u * H + d * et + p * bt),
          (r[2] = g * w + v * y + m * G + f * k),
          (r[6] = g * I + v * P + m * q + f * rt),
          (r[10] = g * L + v * O + m * W + f * ht),
          (r[14] = g * M + v * H + m * et + f * bt),
          (r[3] = T * w + b * y + S * G + R * k),
          (r[7] = T * I + b * P + S * q + R * rt),
          (r[11] = T * L + b * O + S * W + R * ht),
          (r[15] = T * M + b * H + S * et + R * bt),
          this
        );
      }
      multiplyScalar(t) {
        let e = this.elements;
        return (
          (e[0] *= t),
          (e[4] *= t),
          (e[8] *= t),
          (e[12] *= t),
          (e[1] *= t),
          (e[5] *= t),
          (e[9] *= t),
          (e[13] *= t),
          (e[2] *= t),
          (e[6] *= t),
          (e[10] *= t),
          (e[14] *= t),
          (e[3] *= t),
          (e[7] *= t),
          (e[11] *= t),
          (e[15] *= t),
          this
        );
      }
      determinant() {
        let t = this.elements,
          e = t[0],
          n = t[4],
          s = t[8],
          r = t[12],
          o = t[1],
          a = t[5],
          l = t[9],
          c = t[13],
          h = t[2],
          u = t[6],
          d = t[10],
          p = t[14],
          g = t[3],
          v = t[7],
          m = t[11],
          f = t[15];
        return (
          g *
            (+r * l * u -
              s * c * u -
              r * a * d +
              n * c * d +
              s * a * p -
              n * l * p) +
          v *
            (+e * l * p -
              e * c * d +
              r * o * d -
              s * o * p +
              s * c * h -
              r * l * h) +
          m *
            (+e * c * u -
              e * a * p -
              r * o * u +
              n * o * p +
              r * a * h -
              n * c * h) +
          f *
            (-s * a * h -
              e * l * u +
              e * a * d +
              s * o * u -
              n * o * d +
              n * l * h)
        );
      }
      transpose() {
        let t = this.elements,
          e;
        return (
          (e = t[1]),
          (t[1] = t[4]),
          (t[4] = e),
          (e = t[2]),
          (t[2] = t[8]),
          (t[8] = e),
          (e = t[6]),
          (t[6] = t[9]),
          (t[9] = e),
          (e = t[3]),
          (t[3] = t[12]),
          (t[12] = e),
          (e = t[7]),
          (t[7] = t[13]),
          (t[13] = e),
          (e = t[11]),
          (t[11] = t[14]),
          (t[14] = e),
          this
        );
      }
      setPosition(t, e, n) {
        let s = this.elements;
        return (
          t.isVector3
            ? ((s[12] = t.x), (s[13] = t.y), (s[14] = t.z))
            : ((s[12] = t), (s[13] = e), (s[14] = n)),
          this
        );
      }
      invert() {
        let t = this.elements,
          e = t[0],
          n = t[1],
          s = t[2],
          r = t[3],
          o = t[4],
          a = t[5],
          l = t[6],
          c = t[7],
          h = t[8],
          u = t[9],
          d = t[10],
          p = t[11],
          g = t[12],
          v = t[13],
          m = t[14],
          f = t[15],
          T =
            u * m * c -
            v * d * c +
            v * l * p -
            a * m * p -
            u * l * f +
            a * d * f,
          b =
            g * d * c -
            h * m * c -
            g * l * p +
            o * m * p +
            h * l * f -
            o * d * f,
          S =
            h * v * c -
            g * u * c +
            g * a * p -
            o * v * p -
            h * a * f +
            o * u * f,
          R =
            g * u * l -
            h * v * l -
            g * a * d +
            o * v * d +
            h * a * m -
            o * u * m,
          w = e * T + n * b + s * S + r * R;
        if (w === 0)
          return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        let I = 1 / w;
        return (
          (t[0] = T * I),
          (t[1] =
            (v * d * r -
              u * m * r -
              v * s * p +
              n * m * p +
              u * s * f -
              n * d * f) *
            I),
          (t[2] =
            (a * m * r -
              v * l * r +
              v * s * c -
              n * m * c -
              a * s * f +
              n * l * f) *
            I),
          (t[3] =
            (u * l * r -
              a * d * r -
              u * s * c +
              n * d * c +
              a * s * p -
              n * l * p) *
            I),
          (t[4] = b * I),
          (t[5] =
            (h * m * r -
              g * d * r +
              g * s * p -
              e * m * p -
              h * s * f +
              e * d * f) *
            I),
          (t[6] =
            (g * l * r -
              o * m * r -
              g * s * c +
              e * m * c +
              o * s * f -
              e * l * f) *
            I),
          (t[7] =
            (o * d * r -
              h * l * r +
              h * s * c -
              e * d * c -
              o * s * p +
              e * l * p) *
            I),
          (t[8] = S * I),
          (t[9] =
            (g * u * r -
              h * v * r -
              g * n * p +
              e * v * p +
              h * n * f -
              e * u * f) *
            I),
          (t[10] =
            (o * v * r -
              g * a * r +
              g * n * c -
              e * v * c -
              o * n * f +
              e * a * f) *
            I),
          (t[11] =
            (h * a * r -
              o * u * r -
              h * n * c +
              e * u * c +
              o * n * p -
              e * a * p) *
            I),
          (t[12] = R * I),
          (t[13] =
            (h * v * s -
              g * u * s +
              g * n * d -
              e * v * d -
              h * n * m +
              e * u * m) *
            I),
          (t[14] =
            (g * a * s -
              o * v * s -
              g * n * l +
              e * v * l +
              o * n * m -
              e * a * m) *
            I),
          (t[15] =
            (o * u * s -
              h * a * s +
              h * n * l -
              e * u * l -
              o * n * d +
              e * a * d) *
            I),
          this
        );
      }
      scale(t) {
        let e = this.elements,
          n = t.x,
          s = t.y,
          r = t.z;
        return (
          (e[0] *= n),
          (e[4] *= s),
          (e[8] *= r),
          (e[1] *= n),
          (e[5] *= s),
          (e[9] *= r),
          (e[2] *= n),
          (e[6] *= s),
          (e[10] *= r),
          (e[3] *= n),
          (e[7] *= s),
          (e[11] *= r),
          this
        );
      }
      getMaxScaleOnAxis() {
        let t = this.elements,
          e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
          n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
          s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
        return Math.sqrt(Math.max(e, n, s));
      }
      makeTranslation(t, e, n) {
        return (
          t.isVector3
            ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1)
            : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1),
          this
        );
      }
      makeRotationX(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (
          this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1),
          this
        );
      }
      makeRotationY(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (
          this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1),
          this
        );
      }
      makeRotationZ(t) {
        let e = Math.cos(t),
          n = Math.sin(t);
        return (
          this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1),
          this
        );
      }
      makeRotationAxis(t, e) {
        let n = Math.cos(e),
          s = Math.sin(e),
          r = 1 - n,
          o = t.x,
          a = t.y,
          l = t.z,
          c = r * o,
          h = r * a;
        return (
          this.set(
            c * o + n,
            c * a - s * l,
            c * l + s * a,
            0,
            c * a + s * l,
            h * a + n,
            h * l - s * o,
            0,
            c * l - s * a,
            h * l + s * o,
            r * l * l + n,
            0,
            0,
            0,
            0,
            1,
          ),
          this
        );
      }
      makeScale(t, e, n) {
        return (this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this);
      }
      makeShear(t, e, n, s, r, o) {
        return (this.set(1, n, r, 0, t, 1, o, 0, e, s, 1, 0, 0, 0, 0, 1), this);
      }
      compose(t, e, n) {
        let s = this.elements,
          r = e._x,
          o = e._y,
          a = e._z,
          l = e._w,
          c = r + r,
          h = o + o,
          u = a + a,
          d = r * c,
          p = r * h,
          g = r * u,
          v = o * h,
          m = o * u,
          f = a * u,
          T = l * c,
          b = l * h,
          S = l * u,
          R = n.x,
          w = n.y,
          I = n.z;
        return (
          (s[0] = (1 - (v + f)) * R),
          (s[1] = (p + S) * R),
          (s[2] = (g - b) * R),
          (s[3] = 0),
          (s[4] = (p - S) * w),
          (s[5] = (1 - (d + f)) * w),
          (s[6] = (m + T) * w),
          (s[7] = 0),
          (s[8] = (g + b) * I),
          (s[9] = (m - T) * I),
          (s[10] = (1 - (d + v)) * I),
          (s[11] = 0),
          (s[12] = t.x),
          (s[13] = t.y),
          (s[14] = t.z),
          (s[15] = 1),
          this
        );
      }
      decompose(t, e, n) {
        let s = this.elements,
          r = Ni.set(s[0], s[1], s[2]).length(),
          o = Ni.set(s[4], s[5], s[6]).length(),
          a = Ni.set(s[8], s[9], s[10]).length();
        (this.determinant() < 0 && (r = -r),
          (t.x = s[12]),
          (t.y = s[13]),
          (t.z = s[14]),
          hn.copy(this));
        let c = 1 / r,
          h = 1 / o,
          u = 1 / a;
        return (
          (hn.elements[0] *= c),
          (hn.elements[1] *= c),
          (hn.elements[2] *= c),
          (hn.elements[4] *= h),
          (hn.elements[5] *= h),
          (hn.elements[6] *= h),
          (hn.elements[8] *= u),
          (hn.elements[9] *= u),
          (hn.elements[10] *= u),
          e.setFromRotationMatrix(hn),
          (n.x = r),
          (n.y = o),
          (n.z = a),
          this
        );
      }
      makePerspective(t, e, n, s, r, o, a = dn, l = !1) {
        let c = this.elements,
          h = (2 * r) / (e - t),
          u = (2 * r) / (n - s),
          d = (e + t) / (e - t),
          p = (n + s) / (n - s),
          g,
          v;
        if (l) ((g = r / (o - r)), (v = (o * r) / (o - r)));
        else if (a === dn)
          ((g = -(o + r) / (o - r)), (v = (-2 * o * r) / (o - r)));
        else if (a === Fs) ((g = -o / (o - r)), (v = (-o * r) / (o - r)));
        else
          throw new Error(
            "THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a,
          );
        return (
          (c[0] = h),
          (c[4] = 0),
          (c[8] = d),
          (c[12] = 0),
          (c[1] = 0),
          (c[5] = u),
          (c[9] = p),
          (c[13] = 0),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = g),
          (c[14] = v),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = -1),
          (c[15] = 0),
          this
        );
      }
      makeOrthographic(t, e, n, s, r, o, a = dn, l = !1) {
        let c = this.elements,
          h = 2 / (e - t),
          u = 2 / (n - s),
          d = -(e + t) / (e - t),
          p = -(n + s) / (n - s),
          g,
          v;
        if (l) ((g = 1 / (o - r)), (v = o / (o - r)));
        else if (a === dn) ((g = -2 / (o - r)), (v = -(o + r) / (o - r)));
        else if (a === Fs) ((g = -1 / (o - r)), (v = -r / (o - r)));
        else
          throw new Error(
            "THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a,
          );
        return (
          (c[0] = h),
          (c[4] = 0),
          (c[8] = 0),
          (c[12] = d),
          (c[1] = 0),
          (c[5] = u),
          (c[9] = 0),
          (c[13] = p),
          (c[2] = 0),
          (c[6] = 0),
          (c[10] = g),
          (c[14] = v),
          (c[3] = 0),
          (c[7] = 0),
          (c[11] = 0),
          (c[15] = 1),
          this
        );
      }
      equals(t) {
        let e = this.elements,
          n = t.elements;
        for (let s = 0; s < 16; s++) if (e[s] !== n[s]) return !1;
        return !0;
      }
      fromArray(t, e = 0) {
        for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
        return this;
      }
      toArray(t = [], e = 0) {
        let n = this.elements;
        return (
          (t[e] = n[0]),
          (t[e + 1] = n[1]),
          (t[e + 2] = n[2]),
          (t[e + 3] = n[3]),
          (t[e + 4] = n[4]),
          (t[e + 5] = n[5]),
          (t[e + 6] = n[6]),
          (t[e + 7] = n[7]),
          (t[e + 8] = n[8]),
          (t[e + 9] = n[9]),
          (t[e + 10] = n[10]),
          (t[e + 11] = n[11]),
          (t[e + 12] = n[12]),
          (t[e + 13] = n[13]),
          (t[e + 14] = n[14]),
          (t[e + 15] = n[15]),
          t
        );
      }
    },
    Ni = new C(),
    hn = new qt(),
    Ku = new C(0, 0, 0),
    Ju = new C(1, 1, 1),
    Gn = new C(),
    vr = new C(),
    Ze = new C(),
    _c = new qt(),
    vc = new Ve(),
    fn = class i {
      constructor(t = 0, e = 0, n = 0, s = i.DEFAULT_ORDER) {
        ((this.isEuler = !0),
          (this._x = t),
          (this._y = e),
          (this._z = n),
          (this._order = s));
      }
      get x() {
        return this._x;
      }
      set x(t) {
        ((this._x = t), this._onChangeCallback());
      }
      get y() {
        return this._y;
      }
      set y(t) {
        ((this._y = t), this._onChangeCallback());
      }
      get z() {
        return this._z;
      }
      set z(t) {
        ((this._z = t), this._onChangeCallback());
      }
      get order() {
        return this._order;
      }
      set order(t) {
        ((this._order = t), this._onChangeCallback());
      }
      set(t, e, n, s = this._order) {
        return (
          (this._x = t),
          (this._y = e),
          (this._z = n),
          (this._order = s),
          this._onChangeCallback(),
          this
        );
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._order);
      }
      copy(t) {
        return (
          (this._x = t._x),
          (this._y = t._y),
          (this._z = t._z),
          (this._order = t._order),
          this._onChangeCallback(),
          this
        );
      }
      setFromRotationMatrix(t, e = this._order, n = !0) {
        let s = t.elements,
          r = s[0],
          o = s[4],
          a = s[8],
          l = s[1],
          c = s[5],
          h = s[9],
          u = s[2],
          d = s[6],
          p = s[10];
        switch (e) {
          case "XYZ":
            ((this._y = Math.asin(Bt(a, -1, 1))),
              Math.abs(a) < 0.9999999
                ? ((this._x = Math.atan2(-h, p)), (this._z = Math.atan2(-o, r)))
                : ((this._x = Math.atan2(d, c)), (this._z = 0)));
            break;
          case "YXZ":
            ((this._x = Math.asin(-Bt(h, -1, 1))),
              Math.abs(h) < 0.9999999
                ? ((this._y = Math.atan2(a, p)), (this._z = Math.atan2(l, c)))
                : ((this._y = Math.atan2(-u, r)), (this._z = 0)));
            break;
          case "ZXY":
            ((this._x = Math.asin(Bt(d, -1, 1))),
              Math.abs(d) < 0.9999999
                ? ((this._y = Math.atan2(-u, p)), (this._z = Math.atan2(-o, c)))
                : ((this._y = 0), (this._z = Math.atan2(l, r))));
            break;
          case "ZYX":
            ((this._y = Math.asin(-Bt(u, -1, 1))),
              Math.abs(u) < 0.9999999
                ? ((this._x = Math.atan2(d, p)), (this._z = Math.atan2(l, r)))
                : ((this._x = 0), (this._z = Math.atan2(-o, c))));
            break;
          case "YZX":
            ((this._z = Math.asin(Bt(l, -1, 1))),
              Math.abs(l) < 0.9999999
                ? ((this._x = Math.atan2(-h, c)), (this._y = Math.atan2(-u, r)))
                : ((this._x = 0), (this._y = Math.atan2(a, p))));
            break;
          case "XZY":
            ((this._z = Math.asin(-Bt(o, -1, 1))),
              Math.abs(o) < 0.9999999
                ? ((this._x = Math.atan2(d, c)), (this._y = Math.atan2(a, r)))
                : ((this._x = Math.atan2(-h, p)), (this._y = 0)));
            break;
          default:
            console.warn(
              "THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " +
                e,
            );
        }
        return ((this._order = e), n === !0 && this._onChangeCallback(), this);
      }
      setFromQuaternion(t, e, n) {
        return (
          _c.makeRotationFromQuaternion(t),
          this.setFromRotationMatrix(_c, e, n)
        );
      }
      setFromVector3(t, e = this._order) {
        return this.set(t.x, t.y, t.z, e);
      }
      reorder(t) {
        return (vc.setFromEuler(this), this.setFromQuaternion(vc, t));
      }
      equals(t) {
        return (
          t._x === this._x &&
          t._y === this._y &&
          t._z === this._z &&
          t._order === this._order
        );
      }
      fromArray(t) {
        return (
          (this._x = t[0]),
          (this._y = t[1]),
          (this._z = t[2]),
          t[3] !== void 0 && (this._order = t[3]),
          this._onChangeCallback(),
          this
        );
      }
      toArray(t = [], e = 0) {
        return (
          (t[e] = this._x),
          (t[e + 1] = this._y),
          (t[e + 2] = this._z),
          (t[e + 3] = this._order),
          t
        );
      }
      _onChange(t) {
        return ((this._onChangeCallback = t), this);
      }
      _onChangeCallback() {}
      *[Symbol.iterator]() {
        (yield this._x, yield this._y, yield this._z, yield this._order);
      }
    };
  fn.DEFAULT_ORDER = "XYZ";
  var ji = class {
      constructor() {
        this.mask = 1;
      }
      set(t) {
        this.mask = ((1 << t) | 0) >>> 0;
      }
      enable(t) {
        this.mask |= (1 << t) | 0;
      }
      enableAll() {
        this.mask = -1;
      }
      toggle(t) {
        this.mask ^= (1 << t) | 0;
      }
      disable(t) {
        this.mask &= ~((1 << t) | 0);
      }
      disableAll() {
        this.mask = 0;
      }
      test(t) {
        return (this.mask & t.mask) !== 0;
      }
      isEnabled(t) {
        return (this.mask & ((1 << t) | 0)) !== 0;
      }
    },
    ju = 0,
    xc = new C(),
    Oi = new Ve(),
    Cn = new qt(),
    xr = new C(),
    ws = new C(),
    Qu = new C(),
    td = new Ve(),
    yc = new C(1, 0, 0),
    Mc = new C(0, 1, 0),
    Sc = new C(0, 0, 1),
    bc = { type: "added" },
    ed = { type: "removed" },
    Bi = { type: "childadded", child: null },
    Ta = { type: "childremoved", child: null },
    Re = class i extends yn {
      constructor() {
        (super(),
          (this.isObject3D = !0),
          Object.defineProperty(this, "id", { value: ju++ }),
          (this.uuid = us()),
          (this.name = ""),
          (this.type = "Object3D"),
          (this.parent = null),
          (this.children = []),
          (this.up = i.DEFAULT_UP.clone()));
        let t = new C(),
          e = new fn(),
          n = new Ve(),
          s = new C(1, 1, 1);
        function r() {
          n.setFromEuler(e, !1);
        }
        function o() {
          e.setFromQuaternion(n, void 0, !1);
        }
        (e._onChange(r),
          n._onChange(o),
          Object.defineProperties(this, {
            position: { configurable: !0, enumerable: !0, value: t },
            rotation: { configurable: !0, enumerable: !0, value: e },
            quaternion: { configurable: !0, enumerable: !0, value: n },
            scale: { configurable: !0, enumerable: !0, value: s },
            modelViewMatrix: { value: new qt() },
            normalMatrix: { value: new Ut() },
          }),
          (this.matrix = new qt()),
          (this.matrixWorld = new qt()),
          (this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE),
          (this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
          (this.matrixWorldNeedsUpdate = !1),
          (this.layers = new ji()),
          (this.visible = !0),
          (this.castShadow = !1),
          (this.receiveShadow = !1),
          (this.frustumCulled = !0),
          (this.renderOrder = 0),
          (this.animations = []),
          (this.customDepthMaterial = void 0),
          (this.customDistanceMaterial = void 0),
          (this.userData = {}));
      }
      onBeforeShadow() {}
      onAfterShadow() {}
      onBeforeRender() {}
      onAfterRender() {}
      applyMatrix4(t) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          this.matrix.premultiply(t),
          this.matrix.decompose(this.position, this.quaternion, this.scale));
      }
      applyQuaternion(t) {
        return (this.quaternion.premultiply(t), this);
      }
      setRotationFromAxisAngle(t, e) {
        this.quaternion.setFromAxisAngle(t, e);
      }
      setRotationFromEuler(t) {
        this.quaternion.setFromEuler(t, !0);
      }
      setRotationFromMatrix(t) {
        this.quaternion.setFromRotationMatrix(t);
      }
      setRotationFromQuaternion(t) {
        this.quaternion.copy(t);
      }
      rotateOnAxis(t, e) {
        return (Oi.setFromAxisAngle(t, e), this.quaternion.multiply(Oi), this);
      }
      rotateOnWorldAxis(t, e) {
        return (
          Oi.setFromAxisAngle(t, e),
          this.quaternion.premultiply(Oi),
          this
        );
      }
      rotateX(t) {
        return this.rotateOnAxis(yc, t);
      }
      rotateY(t) {
        return this.rotateOnAxis(Mc, t);
      }
      rotateZ(t) {
        return this.rotateOnAxis(Sc, t);
      }
      translateOnAxis(t, e) {
        return (
          xc.copy(t).applyQuaternion(this.quaternion),
          this.position.add(xc.multiplyScalar(e)),
          this
        );
      }
      translateX(t) {
        return this.translateOnAxis(yc, t);
      }
      translateY(t) {
        return this.translateOnAxis(Mc, t);
      }
      translateZ(t) {
        return this.translateOnAxis(Sc, t);
      }
      localToWorld(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          t.applyMatrix4(this.matrixWorld)
        );
      }
      worldToLocal(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          t.applyMatrix4(Cn.copy(this.matrixWorld).invert())
        );
      }
      lookAt(t, e, n) {
        t.isVector3 ? xr.copy(t) : xr.set(t, e, n);
        let s = this.parent;
        (this.updateWorldMatrix(!0, !1),
          ws.setFromMatrixPosition(this.matrixWorld),
          this.isCamera || this.isLight
            ? Cn.lookAt(ws, xr, this.up)
            : Cn.lookAt(xr, ws, this.up),
          this.quaternion.setFromRotationMatrix(Cn),
          s &&
            (Cn.extractRotation(s.matrixWorld),
            Oi.setFromRotationMatrix(Cn),
            this.quaternion.premultiply(Oi.invert())));
      }
      add(t) {
        if (arguments.length > 1) {
          for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
          return this;
        }
        return t === this
          ? (console.error(
              "THREE.Object3D.add: object can't be added as a child of itself.",
              t,
            ),
            this)
          : (t && t.isObject3D
              ? (t.removeFromParent(),
                (t.parent = this),
                this.children.push(t),
                t.dispatchEvent(bc),
                (Bi.child = t),
                this.dispatchEvent(Bi),
                (Bi.child = null))
              : console.error(
                  "THREE.Object3D.add: object not an instance of THREE.Object3D.",
                  t,
                ),
            this);
      }
      remove(t) {
        if (arguments.length > 1) {
          for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
          return this;
        }
        let e = this.children.indexOf(t);
        return (
          e !== -1 &&
            ((t.parent = null),
            this.children.splice(e, 1),
            t.dispatchEvent(ed),
            (Ta.child = t),
            this.dispatchEvent(Ta),
            (Ta.child = null)),
          this
        );
      }
      removeFromParent() {
        let t = this.parent;
        return (t !== null && t.remove(this), this);
      }
      clear() {
        return this.remove(...this.children);
      }
      attach(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          Cn.copy(this.matrixWorld).invert(),
          t.parent !== null &&
            (t.parent.updateWorldMatrix(!0, !1),
            Cn.multiply(t.parent.matrixWorld)),
          t.applyMatrix4(Cn),
          t.removeFromParent(),
          (t.parent = this),
          this.children.push(t),
          t.updateWorldMatrix(!1, !0),
          t.dispatchEvent(bc),
          (Bi.child = t),
          this.dispatchEvent(Bi),
          (Bi.child = null),
          this
        );
      }
      getObjectById(t) {
        return this.getObjectByProperty("id", t);
      }
      getObjectByName(t) {
        return this.getObjectByProperty("name", t);
      }
      getObjectByProperty(t, e) {
        if (this[t] === e) return this;
        for (let n = 0, s = this.children.length; n < s; n++) {
          let o = this.children[n].getObjectByProperty(t, e);
          if (o !== void 0) return o;
        }
      }
      getObjectsByProperty(t, e, n = []) {
        this[t] === e && n.push(this);
        let s = this.children;
        for (let r = 0, o = s.length; r < o; r++)
          s[r].getObjectsByProperty(t, e, n);
        return n;
      }
      getWorldPosition(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          t.setFromMatrixPosition(this.matrixWorld)
        );
      }
      getWorldQuaternion(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          this.matrixWorld.decompose(ws, t, Qu),
          t
        );
      }
      getWorldScale(t) {
        return (
          this.updateWorldMatrix(!0, !1),
          this.matrixWorld.decompose(ws, td, t),
          t
        );
      }
      getWorldDirection(t) {
        this.updateWorldMatrix(!0, !1);
        let e = this.matrixWorld.elements;
        return t.set(e[8], e[9], e[10]).normalize();
      }
      raycast() {}
      traverse(t) {
        t(this);
        let e = this.children;
        for (let n = 0, s = e.length; n < s; n++) e[n].traverse(t);
      }
      traverseVisible(t) {
        if (this.visible === !1) return;
        t(this);
        let e = this.children;
        for (let n = 0, s = e.length; n < s; n++) e[n].traverseVisible(t);
      }
      traverseAncestors(t) {
        let e = this.parent;
        e !== null && (t(e), e.traverseAncestors(t));
      }
      updateMatrix() {
        (this.matrix.compose(this.position, this.quaternion, this.scale),
          (this.matrixWorldNeedsUpdate = !0));
      }
      updateMatrixWorld(t) {
        (this.matrixAutoUpdate && this.updateMatrix(),
          (this.matrixWorldNeedsUpdate || t) &&
            (this.matrixWorldAutoUpdate === !0 &&
              (this.parent === null
                ? this.matrixWorld.copy(this.matrix)
                : this.matrixWorld.multiplyMatrices(
                    this.parent.matrixWorld,
                    this.matrix,
                  )),
            (this.matrixWorldNeedsUpdate = !1),
            (t = !0)));
        let e = this.children;
        for (let n = 0, s = e.length; n < s; n++) e[n].updateMatrixWorld(t);
      }
      updateWorldMatrix(t, e) {
        let n = this.parent;
        if (
          (t === !0 && n !== null && n.updateWorldMatrix(!0, !1),
          this.matrixAutoUpdate && this.updateMatrix(),
          this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(
                  this.parent.matrixWorld,
                  this.matrix,
                )),
          e === !0)
        ) {
          let s = this.children;
          for (let r = 0, o = s.length; r < o; r++)
            s[r].updateWorldMatrix(!1, !0);
        }
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string",
          n = {};
        e &&
          ((t = {
            geometries: {},
            materials: {},
            textures: {},
            images: {},
            shapes: {},
            skeletons: {},
            animations: {},
            nodes: {},
          }),
          (n.metadata = {
            version: 4.7,
            type: "Object",
            generator: "Object3D.toJSON",
          }));
        let s = {};
        ((s.uuid = this.uuid),
          (s.type = this.type),
          this.name !== "" && (s.name = this.name),
          this.castShadow === !0 && (s.castShadow = !0),
          this.receiveShadow === !0 && (s.receiveShadow = !0),
          this.visible === !1 && (s.visible = !1),
          this.frustumCulled === !1 && (s.frustumCulled = !1),
          this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
          Object.keys(this.userData).length > 0 && (s.userData = this.userData),
          (s.layers = this.layers.mask),
          (s.matrix = this.matrix.toArray()),
          (s.up = this.up.toArray()),
          this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1),
          this.isInstancedMesh &&
            ((s.type = "InstancedMesh"),
            (s.count = this.count),
            (s.instanceMatrix = this.instanceMatrix.toJSON()),
            this.instanceColor !== null &&
              (s.instanceColor = this.instanceColor.toJSON())),
          this.isBatchedMesh &&
            ((s.type = "BatchedMesh"),
            (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
            (s.sortObjects = this.sortObjects),
            (s.drawRanges = this._drawRanges),
            (s.reservedRanges = this._reservedRanges),
            (s.geometryInfo = this._geometryInfo.map((a) => ({
              ...a,
              boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
              boundingSphere: a.boundingSphere
                ? a.boundingSphere.toJSON()
                : void 0,
            }))),
            (s.instanceInfo = this._instanceInfo.map((a) => ({ ...a }))),
            (s.availableInstanceIds = this._availableInstanceIds.slice()),
            (s.availableGeometryIds = this._availableGeometryIds.slice()),
            (s.nextIndexStart = this._nextIndexStart),
            (s.nextVertexStart = this._nextVertexStart),
            (s.geometryCount = this._geometryCount),
            (s.maxInstanceCount = this._maxInstanceCount),
            (s.maxVertexCount = this._maxVertexCount),
            (s.maxIndexCount = this._maxIndexCount),
            (s.geometryInitialized = this._geometryInitialized),
            (s.matricesTexture = this._matricesTexture.toJSON(t)),
            (s.indirectTexture = this._indirectTexture.toJSON(t)),
            this._colorsTexture !== null &&
              (s.colorsTexture = this._colorsTexture.toJSON(t)),
            this.boundingSphere !== null &&
              (s.boundingSphere = this.boundingSphere.toJSON()),
            this.boundingBox !== null &&
              (s.boundingBox = this.boundingBox.toJSON())));
        function r(a, l) {
          return (a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(t)), l.uuid);
        }
        if (this.isScene)
          (this.background &&
            (this.background.isColor
              ? (s.background = this.background.toJSON())
              : this.background.isTexture &&
                (s.background = this.background.toJSON(t).uuid)),
            this.environment &&
              this.environment.isTexture &&
              this.environment.isRenderTargetTexture !== !0 &&
              (s.environment = this.environment.toJSON(t).uuid));
        else if (this.isMesh || this.isLine || this.isPoints) {
          s.geometry = r(t.geometries, this.geometry);
          let a = this.geometry.parameters;
          if (a !== void 0 && a.shapes !== void 0) {
            let l = a.shapes;
            if (Array.isArray(l))
              for (let c = 0, h = l.length; c < h; c++) {
                let u = l[c];
                r(t.shapes, u);
              }
            else r(t.shapes, l);
          }
        }
        if (
          (this.isSkinnedMesh &&
            ((s.bindMode = this.bindMode),
            (s.bindMatrix = this.bindMatrix.toArray()),
            this.skeleton !== void 0 &&
              (r(t.skeletons, this.skeleton),
              (s.skeleton = this.skeleton.uuid))),
          this.material !== void 0)
        )
          if (Array.isArray(this.material)) {
            let a = [];
            for (let l = 0, c = this.material.length; l < c; l++)
              a.push(r(t.materials, this.material[l]));
            s.material = a;
          } else s.material = r(t.materials, this.material);
        if (this.children.length > 0) {
          s.children = [];
          for (let a = 0; a < this.children.length; a++)
            s.children.push(this.children[a].toJSON(t).object);
        }
        if (this.animations.length > 0) {
          s.animations = [];
          for (let a = 0; a < this.animations.length; a++) {
            let l = this.animations[a];
            s.animations.push(r(t.animations, l));
          }
        }
        if (e) {
          let a = o(t.geometries),
            l = o(t.materials),
            c = o(t.textures),
            h = o(t.images),
            u = o(t.shapes),
            d = o(t.skeletons),
            p = o(t.animations),
            g = o(t.nodes);
          (a.length > 0 && (n.geometries = a),
            l.length > 0 && (n.materials = l),
            c.length > 0 && (n.textures = c),
            h.length > 0 && (n.images = h),
            u.length > 0 && (n.shapes = u),
            d.length > 0 && (n.skeletons = d),
            p.length > 0 && (n.animations = p),
            g.length > 0 && (n.nodes = g));
        }
        return ((n.object = s), n);
        function o(a) {
          let l = [];
          for (let c in a) {
            let h = a[c];
            (delete h.metadata, l.push(h));
          }
          return l;
        }
      }
      clone(t) {
        return new this.constructor().copy(this, t);
      }
      copy(t, e = !0) {
        if (
          ((this.name = t.name),
          this.up.copy(t.up),
          this.position.copy(t.position),
          (this.rotation.order = t.rotation.order),
          this.quaternion.copy(t.quaternion),
          this.scale.copy(t.scale),
          this.matrix.copy(t.matrix),
          this.matrixWorld.copy(t.matrixWorld),
          (this.matrixAutoUpdate = t.matrixAutoUpdate),
          (this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate),
          (this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate),
          (this.layers.mask = t.layers.mask),
          (this.visible = t.visible),
          (this.castShadow = t.castShadow),
          (this.receiveShadow = t.receiveShadow),
          (this.frustumCulled = t.frustumCulled),
          (this.renderOrder = t.renderOrder),
          (this.animations = t.animations.slice()),
          (this.userData = JSON.parse(JSON.stringify(t.userData))),
          e === !0)
        )
          for (let n = 0; n < t.children.length; n++) {
            let s = t.children[n];
            this.add(s.clone());
          }
        return this;
      }
    };
  Re.DEFAULT_UP = new C(0, 1, 0);
  Re.DEFAULT_MATRIX_AUTO_UPDATE = !0;
  Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
  var un = new C(),
    In = new C(),
    wa = new C(),
    Pn = new C(),
    zi = new C(),
    Hi = new C(),
    Ec = new C(),
    Aa = new C(),
    Ra = new C(),
    Ca = new C(),
    Ia = new Yt(),
    Pa = new Yt(),
    Da = new Yt(),
    qn = class i {
      constructor(t = new C(), e = new C(), n = new C()) {
        ((this.a = t), (this.b = e), (this.c = n));
      }
      static getNormal(t, e, n, s) {
        (s.subVectors(n, e), un.subVectors(t, e), s.cross(un));
        let r = s.lengthSq();
        return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
      }
      static getBarycoord(t, e, n, s, r) {
        (un.subVectors(s, e), In.subVectors(n, e), wa.subVectors(t, e));
        let o = un.dot(un),
          a = un.dot(In),
          l = un.dot(wa),
          c = In.dot(In),
          h = In.dot(wa),
          u = o * c - a * a;
        if (u === 0) return (r.set(0, 0, 0), null);
        let d = 1 / u,
          p = (c * l - a * h) * d,
          g = (o * h - a * l) * d;
        return r.set(1 - p - g, g, p);
      }
      static containsPoint(t, e, n, s) {
        return this.getBarycoord(t, e, n, s, Pn) === null
          ? !1
          : Pn.x >= 0 && Pn.y >= 0 && Pn.x + Pn.y <= 1;
      }
      static getInterpolation(t, e, n, s, r, o, a, l) {
        return this.getBarycoord(t, e, n, s, Pn) === null
          ? ((l.x = 0),
            (l.y = 0),
            "z" in l && (l.z = 0),
            "w" in l && (l.w = 0),
            null)
          : (l.setScalar(0),
            l.addScaledVector(r, Pn.x),
            l.addScaledVector(o, Pn.y),
            l.addScaledVector(a, Pn.z),
            l);
      }
      static getInterpolatedAttribute(t, e, n, s, r, o) {
        return (
          Ia.setScalar(0),
          Pa.setScalar(0),
          Da.setScalar(0),
          Ia.fromBufferAttribute(t, e),
          Pa.fromBufferAttribute(t, n),
          Da.fromBufferAttribute(t, s),
          o.setScalar(0),
          o.addScaledVector(Ia, r.x),
          o.addScaledVector(Pa, r.y),
          o.addScaledVector(Da, r.z),
          o
        );
      }
      static isFrontFacing(t, e, n, s) {
        return (
          un.subVectors(n, e),
          In.subVectors(t, e),
          un.cross(In).dot(s) < 0
        );
      }
      set(t, e, n) {
        return (this.a.copy(t), this.b.copy(e), this.c.copy(n), this);
      }
      setFromPointsAndIndices(t, e, n, s) {
        return (this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this);
      }
      setFromAttributeAndIndices(t, e, n, s) {
        return (
          this.a.fromBufferAttribute(t, e),
          this.b.fromBufferAttribute(t, n),
          this.c.fromBufferAttribute(t, s),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        return (this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this);
      }
      getArea() {
        return (
          un.subVectors(this.c, this.b),
          In.subVectors(this.a, this.b),
          un.cross(In).length() * 0.5
        );
      }
      getMidpoint(t) {
        return t
          .addVectors(this.a, this.b)
          .add(this.c)
          .multiplyScalar(1 / 3);
      }
      getNormal(t) {
        return i.getNormal(this.a, this.b, this.c, t);
      }
      getPlane(t) {
        return t.setFromCoplanarPoints(this.a, this.b, this.c);
      }
      getBarycoord(t, e) {
        return i.getBarycoord(t, this.a, this.b, this.c, e);
      }
      getInterpolation(t, e, n, s, r) {
        return i.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
      }
      containsPoint(t) {
        return i.containsPoint(t, this.a, this.b, this.c);
      }
      isFrontFacing(t) {
        return i.isFrontFacing(this.a, this.b, this.c, t);
      }
      intersectsBox(t) {
        return t.intersectsTriangle(this);
      }
      closestPointToPoint(t, e) {
        let n = this.a,
          s = this.b,
          r = this.c,
          o,
          a;
        (zi.subVectors(s, n), Hi.subVectors(r, n), Aa.subVectors(t, n));
        let l = zi.dot(Aa),
          c = Hi.dot(Aa);
        if (l <= 0 && c <= 0) return e.copy(n);
        Ra.subVectors(t, s);
        let h = zi.dot(Ra),
          u = Hi.dot(Ra);
        if (h >= 0 && u <= h) return e.copy(s);
        let d = l * u - h * c;
        if (d <= 0 && l >= 0 && h <= 0)
          return ((o = l / (l - h)), e.copy(n).addScaledVector(zi, o));
        Ca.subVectors(t, r);
        let p = zi.dot(Ca),
          g = Hi.dot(Ca);
        if (g >= 0 && p <= g) return e.copy(r);
        let v = p * c - l * g;
        if (v <= 0 && c >= 0 && g <= 0)
          return ((a = c / (c - g)), e.copy(n).addScaledVector(Hi, a));
        let m = h * g - p * u;
        if (m <= 0 && u - h >= 0 && p - g >= 0)
          return (
            Ec.subVectors(r, s),
            (a = (u - h) / (u - h + (p - g))),
            e.copy(s).addScaledVector(Ec, a)
          );
        let f = 1 / (m + v + d);
        return (
          (o = v * f),
          (a = d * f),
          e.copy(n).addScaledVector(zi, o).addScaledVector(Hi, a)
        );
      }
      equals(t) {
        return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
      }
    },
    Rh = {
      aliceblue: 15792383,
      antiquewhite: 16444375,
      aqua: 65535,
      aquamarine: 8388564,
      azure: 15794175,
      beige: 16119260,
      bisque: 16770244,
      black: 0,
      blanchedalmond: 16772045,
      blue: 255,
      blueviolet: 9055202,
      brown: 10824234,
      burlywood: 14596231,
      cadetblue: 6266528,
      chartreuse: 8388352,
      chocolate: 13789470,
      coral: 16744272,
      cornflowerblue: 6591981,
      cornsilk: 16775388,
      crimson: 14423100,
      cyan: 65535,
      darkblue: 139,
      darkcyan: 35723,
      darkgoldenrod: 12092939,
      darkgray: 11119017,
      darkgreen: 25600,
      darkgrey: 11119017,
      darkkhaki: 12433259,
      darkmagenta: 9109643,
      darkolivegreen: 5597999,
      darkorange: 16747520,
      darkorchid: 10040012,
      darkred: 9109504,
      darksalmon: 15308410,
      darkseagreen: 9419919,
      darkslateblue: 4734347,
      darkslategray: 3100495,
      darkslategrey: 3100495,
      darkturquoise: 52945,
      darkviolet: 9699539,
      deeppink: 16716947,
      deepskyblue: 49151,
      dimgray: 6908265,
      dimgrey: 6908265,
      dodgerblue: 2003199,
      firebrick: 11674146,
      floralwhite: 16775920,
      forestgreen: 2263842,
      fuchsia: 16711935,
      gainsboro: 14474460,
      ghostwhite: 16316671,
      gold: 16766720,
      goldenrod: 14329120,
      gray: 8421504,
      green: 32768,
      greenyellow: 11403055,
      grey: 8421504,
      honeydew: 15794160,
      hotpink: 16738740,
      indianred: 13458524,
      indigo: 4915330,
      ivory: 16777200,
      khaki: 15787660,
      lavender: 15132410,
      lavenderblush: 16773365,
      lawngreen: 8190976,
      lemonchiffon: 16775885,
      lightblue: 11393254,
      lightcoral: 15761536,
      lightcyan: 14745599,
      lightgoldenrodyellow: 16448210,
      lightgray: 13882323,
      lightgreen: 9498256,
      lightgrey: 13882323,
      lightpink: 16758465,
      lightsalmon: 16752762,
      lightseagreen: 2142890,
      lightskyblue: 8900346,
      lightslategray: 7833753,
      lightslategrey: 7833753,
      lightsteelblue: 11584734,
      lightyellow: 16777184,
      lime: 65280,
      limegreen: 3329330,
      linen: 16445670,
      magenta: 16711935,
      maroon: 8388608,
      mediumaquamarine: 6737322,
      mediumblue: 205,
      mediumorchid: 12211667,
      mediumpurple: 9662683,
      mediumseagreen: 3978097,
      mediumslateblue: 8087790,
      mediumspringgreen: 64154,
      mediumturquoise: 4772300,
      mediumvioletred: 13047173,
      midnightblue: 1644912,
      mintcream: 16121850,
      mistyrose: 16770273,
      moccasin: 16770229,
      navajowhite: 16768685,
      navy: 128,
      oldlace: 16643558,
      olive: 8421376,
      olivedrab: 7048739,
      orange: 16753920,
      orangered: 16729344,
      orchid: 14315734,
      palegoldenrod: 15657130,
      palegreen: 10025880,
      paleturquoise: 11529966,
      palevioletred: 14381203,
      papayawhip: 16773077,
      peachpuff: 16767673,
      peru: 13468991,
      pink: 16761035,
      plum: 14524637,
      powderblue: 11591910,
      purple: 8388736,
      rebeccapurple: 6697881,
      red: 16711680,
      rosybrown: 12357519,
      royalblue: 4286945,
      saddlebrown: 9127187,
      salmon: 16416882,
      sandybrown: 16032864,
      seagreen: 3050327,
      seashell: 16774638,
      sienna: 10506797,
      silver: 12632256,
      skyblue: 8900331,
      slateblue: 6970061,
      slategray: 7372944,
      slategrey: 7372944,
      snow: 16775930,
      springgreen: 65407,
      steelblue: 4620980,
      tan: 13808780,
      teal: 32896,
      thistle: 14204888,
      tomato: 16737095,
      turquoise: 4251856,
      violet: 15631086,
      wheat: 16113331,
      white: 16777215,
      whitesmoke: 16119285,
      yellow: 16776960,
      yellowgreen: 10145074,
    },
    Wn = { h: 0, s: 0, l: 0 },
    yr = { h: 0, s: 0, l: 0 };
  function La(i, t, e) {
    return (
      e < 0 && (e += 1),
      e > 1 && (e -= 1),
      e < 1 / 6
        ? i + (t - i) * 6 * e
        : e < 1 / 2
          ? t
          : e < 2 / 3
            ? i + (t - i) * 6 * (2 / 3 - e)
            : i
    );
  }
  var wt = class {
      constructor(t, e, n) {
        return (
          (this.isColor = !0),
          (this.r = 1),
          (this.g = 1),
          (this.b = 1),
          this.set(t, e, n)
        );
      }
      set(t, e, n) {
        if (e === void 0 && n === void 0) {
          let s = t;
          s && s.isColor
            ? this.copy(s)
            : typeof s == "number"
              ? this.setHex(s)
              : typeof s == "string" && this.setStyle(s);
        } else this.setRGB(t, e, n);
        return this;
      }
      setScalar(t) {
        return ((this.r = t), (this.g = t), (this.b = t), this);
      }
      setHex(t, e = Be) {
        return (
          (t = Math.floor(t)),
          (this.r = ((t >> 16) & 255) / 255),
          (this.g = ((t >> 8) & 255) / 255),
          (this.b = (t & 255) / 255),
          Vt.colorSpaceToWorking(this, e),
          this
        );
      }
      setRGB(t, e, n, s = Vt.workingColorSpace) {
        return (
          (this.r = t),
          (this.g = e),
          (this.b = n),
          Vt.colorSpaceToWorking(this, s),
          this
        );
      }
      setHSL(t, e, n, s = Vt.workingColorSpace) {
        if (((t = ul(t, 1)), (e = Bt(e, 0, 1)), (n = Bt(n, 0, 1)), e === 0))
          this.r = this.g = this.b = n;
        else {
          let r = n <= 0.5 ? n * (1 + e) : n + e - n * e,
            o = 2 * n - r;
          ((this.r = La(o, r, t + 1 / 3)),
            (this.g = La(o, r, t)),
            (this.b = La(o, r, t - 1 / 3)));
        }
        return (Vt.colorSpaceToWorking(this, s), this);
      }
      setStyle(t, e = Be) {
        function n(r) {
          r !== void 0 &&
            parseFloat(r) < 1 &&
            console.warn(
              "THREE.Color: Alpha component of " + t + " will be ignored.",
            );
        }
        let s;
        if ((s = /^(\w+)\(([^\)]*)\)/.exec(t))) {
          let r,
            o = s[1],
            a = s[2];
          switch (o) {
            case "rgb":
            case "rgba":
              if (
                (r =
                  /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                    a,
                  ))
              )
                return (
                  n(r[4]),
                  this.setRGB(
                    Math.min(255, parseInt(r[1], 10)) / 255,
                    Math.min(255, parseInt(r[2], 10)) / 255,
                    Math.min(255, parseInt(r[3], 10)) / 255,
                    e,
                  )
                );
              if (
                (r =
                  /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                    a,
                  ))
              )
                return (
                  n(r[4]),
                  this.setRGB(
                    Math.min(100, parseInt(r[1], 10)) / 100,
                    Math.min(100, parseInt(r[2], 10)) / 100,
                    Math.min(100, parseInt(r[3], 10)) / 100,
                    e,
                  )
                );
              break;
            case "hsl":
            case "hsla":
              if (
                (r =
                  /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                    a,
                  ))
              )
                return (
                  n(r[4]),
                  this.setHSL(
                    parseFloat(r[1]) / 360,
                    parseFloat(r[2]) / 100,
                    parseFloat(r[3]) / 100,
                    e,
                  )
                );
              break;
            default:
              console.warn("THREE.Color: Unknown color model " + t);
          }
        } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(t))) {
          let r = s[1],
            o = r.length;
          if (o === 3)
            return this.setRGB(
              parseInt(r.charAt(0), 16) / 15,
              parseInt(r.charAt(1), 16) / 15,
              parseInt(r.charAt(2), 16) / 15,
              e,
            );
          if (o === 6) return this.setHex(parseInt(r, 16), e);
          console.warn("THREE.Color: Invalid hex color " + t);
        } else if (t && t.length > 0) return this.setColorName(t, e);
        return this;
      }
      setColorName(t, e = Be) {
        let n = Rh[t.toLowerCase()];
        return (
          n !== void 0
            ? this.setHex(n, e)
            : console.warn("THREE.Color: Unknown color " + t),
          this
        );
      }
      clone() {
        return new this.constructor(this.r, this.g, this.b);
      }
      copy(t) {
        return ((this.r = t.r), (this.g = t.g), (this.b = t.b), this);
      }
      copySRGBToLinear(t) {
        return (
          (this.r = Dn(t.r)),
          (this.g = Dn(t.g)),
          (this.b = Dn(t.b)),
          this
        );
      }
      copyLinearToSRGB(t) {
        return (
          (this.r = qi(t.r)),
          (this.g = qi(t.g)),
          (this.b = qi(t.b)),
          this
        );
      }
      convertSRGBToLinear() {
        return (this.copySRGBToLinear(this), this);
      }
      convertLinearToSRGB() {
        return (this.copyLinearToSRGB(this), this);
      }
      getHex(t = Be) {
        return (
          Vt.workingToColorSpace(De.copy(this), t),
          Math.round(Bt(De.r * 255, 0, 255)) * 65536 +
            Math.round(Bt(De.g * 255, 0, 255)) * 256 +
            Math.round(Bt(De.b * 255, 0, 255))
        );
      }
      getHexString(t = Be) {
        return ("000000" + this.getHex(t).toString(16)).slice(-6);
      }
      getHSL(t, e = Vt.workingColorSpace) {
        Vt.workingToColorSpace(De.copy(this), e);
        let n = De.r,
          s = De.g,
          r = De.b,
          o = Math.max(n, s, r),
          a = Math.min(n, s, r),
          l,
          c,
          h = (a + o) / 2;
        if (a === o) ((l = 0), (c = 0));
        else {
          let u = o - a;
          switch (((c = h <= 0.5 ? u / (o + a) : u / (2 - o - a)), o)) {
            case n:
              l = (s - r) / u + (s < r ? 6 : 0);
              break;
            case s:
              l = (r - n) / u + 2;
              break;
            case r:
              l = (n - s) / u + 4;
              break;
          }
          l /= 6;
        }
        return ((t.h = l), (t.s = c), (t.l = h), t);
      }
      getRGB(t, e = Vt.workingColorSpace) {
        return (
          Vt.workingToColorSpace(De.copy(this), e),
          (t.r = De.r),
          (t.g = De.g),
          (t.b = De.b),
          t
        );
      }
      getStyle(t = Be) {
        Vt.workingToColorSpace(De.copy(this), t);
        let e = De.r,
          n = De.g,
          s = De.b;
        return t !== Be
          ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`
          : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
      }
      offsetHSL(t, e, n) {
        return (this.getHSL(Wn), this.setHSL(Wn.h + t, Wn.s + e, Wn.l + n));
      }
      add(t) {
        return ((this.r += t.r), (this.g += t.g), (this.b += t.b), this);
      }
      addColors(t, e) {
        return (
          (this.r = t.r + e.r),
          (this.g = t.g + e.g),
          (this.b = t.b + e.b),
          this
        );
      }
      addScalar(t) {
        return ((this.r += t), (this.g += t), (this.b += t), this);
      }
      sub(t) {
        return (
          (this.r = Math.max(0, this.r - t.r)),
          (this.g = Math.max(0, this.g - t.g)),
          (this.b = Math.max(0, this.b - t.b)),
          this
        );
      }
      multiply(t) {
        return ((this.r *= t.r), (this.g *= t.g), (this.b *= t.b), this);
      }
      multiplyScalar(t) {
        return ((this.r *= t), (this.g *= t), (this.b *= t), this);
      }
      lerp(t, e) {
        return (
          (this.r += (t.r - this.r) * e),
          (this.g += (t.g - this.g) * e),
          (this.b += (t.b - this.b) * e),
          this
        );
      }
      lerpColors(t, e, n) {
        return (
          (this.r = t.r + (e.r - t.r) * n),
          (this.g = t.g + (e.g - t.g) * n),
          (this.b = t.b + (e.b - t.b) * n),
          this
        );
      }
      lerpHSL(t, e) {
        (this.getHSL(Wn), t.getHSL(yr));
        let n = Ds(Wn.h, yr.h, e),
          s = Ds(Wn.s, yr.s, e),
          r = Ds(Wn.l, yr.l, e);
        return (this.setHSL(n, s, r), this);
      }
      setFromVector3(t) {
        return ((this.r = t.x), (this.g = t.y), (this.b = t.z), this);
      }
      applyMatrix3(t) {
        let e = this.r,
          n = this.g,
          s = this.b,
          r = t.elements;
        return (
          (this.r = r[0] * e + r[3] * n + r[6] * s),
          (this.g = r[1] * e + r[4] * n + r[7] * s),
          (this.b = r[2] * e + r[5] * n + r[8] * s),
          this
        );
      }
      equals(t) {
        return t.r === this.r && t.g === this.g && t.b === this.b;
      }
      fromArray(t, e = 0) {
        return (
          (this.r = t[e]),
          (this.g = t[e + 1]),
          (this.b = t[e + 2]),
          this
        );
      }
      toArray(t = [], e = 0) {
        return ((t[e] = this.r), (t[e + 1] = this.g), (t[e + 2] = this.b), t);
      }
      fromBufferAttribute(t, e) {
        return (
          (this.r = t.getX(e)),
          (this.g = t.getY(e)),
          (this.b = t.getZ(e)),
          this
        );
      }
      toJSON() {
        return this.getHex();
      }
      *[Symbol.iterator]() {
        (yield this.r, yield this.g, yield this.b);
      }
    },
    De = new wt();
  wt.NAMES = Rh;
  var nd = 0,
    Fn = class extends yn {
      constructor() {
        (super(),
          (this.isMaterial = !0),
          Object.defineProperty(this, "id", { value: nd++ }),
          (this.uuid = us()),
          (this.name = ""),
          (this.type = "Material"),
          (this.blending = fi),
          (this.side = Ln),
          (this.vertexColors = !1),
          (this.opacity = 1),
          (this.transparent = !1),
          (this.alphaHash = !1),
          (this.blendSrc = Fr),
          (this.blendDst = Nr),
          (this.blendEquation = Yn),
          (this.blendSrcAlpha = null),
          (this.blendDstAlpha = null),
          (this.blendEquationAlpha = null),
          (this.blendColor = new wt(0, 0, 0)),
          (this.blendAlpha = 0),
          (this.depthFunc = pi),
          (this.depthTest = !0),
          (this.depthWrite = !0),
          (this.stencilWriteMask = 255),
          (this.stencilFunc = Va),
          (this.stencilRef = 0),
          (this.stencilFuncMask = 255),
          (this.stencilFail = di),
          (this.stencilZFail = di),
          (this.stencilZPass = di),
          (this.stencilWrite = !1),
          (this.clippingPlanes = null),
          (this.clipIntersection = !1),
          (this.clipShadows = !1),
          (this.shadowSide = null),
          (this.colorWrite = !0),
          (this.precision = null),
          (this.polygonOffset = !1),
          (this.polygonOffsetFactor = 0),
          (this.polygonOffsetUnits = 0),
          (this.dithering = !1),
          (this.alphaToCoverage = !1),
          (this.premultipliedAlpha = !1),
          (this.forceSinglePass = !1),
          (this.allowOverride = !0),
          (this.visible = !0),
          (this.toneMapped = !0),
          (this.userData = {}),
          (this.version = 0),
          (this._alphaTest = 0));
      }
      get alphaTest() {
        return this._alphaTest;
      }
      set alphaTest(t) {
        (this._alphaTest > 0 != t > 0 && this.version++, (this._alphaTest = t));
      }
      onBeforeRender() {}
      onBeforeCompile() {}
      customProgramCacheKey() {
        return this.onBeforeCompile.toString();
      }
      setValues(t) {
        if (t !== void 0)
          for (let e in t) {
            let n = t[e];
            if (n === void 0) {
              console.warn(
                `THREE.Material: parameter '${e}' has value of undefined.`,
              );
              continue;
            }
            let s = this[e];
            if (s === void 0) {
              console.warn(
                `THREE.Material: '${e}' is not a property of THREE.${this.type}.`,
              );
              continue;
            }
            s && s.isColor
              ? s.set(n)
              : s && s.isVector3 && n && n.isVector3
                ? s.copy(n)
                : (this[e] = n);
          }
      }
      toJSON(t) {
        let e = t === void 0 || typeof t == "string";
        e && (t = { textures: {}, images: {} });
        let n = {
          metadata: {
            version: 4.7,
            type: "Material",
            generator: "Material.toJSON",
          },
        };
        ((n.uuid = this.uuid),
          (n.type = this.type),
          this.name !== "" && (n.name = this.name),
          this.color && this.color.isColor && (n.color = this.color.getHex()),
          this.roughness !== void 0 && (n.roughness = this.roughness),
          this.metalness !== void 0 && (n.metalness = this.metalness),
          this.sheen !== void 0 && (n.sheen = this.sheen),
          this.sheenColor &&
            this.sheenColor.isColor &&
            (n.sheenColor = this.sheenColor.getHex()),
          this.sheenRoughness !== void 0 &&
            (n.sheenRoughness = this.sheenRoughness),
          this.emissive &&
            this.emissive.isColor &&
            (n.emissive = this.emissive.getHex()),
          this.emissiveIntensity !== void 0 &&
            this.emissiveIntensity !== 1 &&
            (n.emissiveIntensity = this.emissiveIntensity),
          this.specular &&
            this.specular.isColor &&
            (n.specular = this.specular.getHex()),
          this.specularIntensity !== void 0 &&
            (n.specularIntensity = this.specularIntensity),
          this.specularColor &&
            this.specularColor.isColor &&
            (n.specularColor = this.specularColor.getHex()),
          this.shininess !== void 0 && (n.shininess = this.shininess),
          this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
          this.clearcoatRoughness !== void 0 &&
            (n.clearcoatRoughness = this.clearcoatRoughness),
          this.clearcoatMap &&
            this.clearcoatMap.isTexture &&
            (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid),
          this.clearcoatRoughnessMap &&
            this.clearcoatRoughnessMap.isTexture &&
            (n.clearcoatRoughnessMap =
              this.clearcoatRoughnessMap.toJSON(t).uuid),
          this.clearcoatNormalMap &&
            this.clearcoatNormalMap.isTexture &&
            ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid),
            (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
          this.sheenColorMap &&
            this.sheenColorMap.isTexture &&
            (n.sheenColorMap = this.sheenColorMap.toJSON(t).uuid),
          this.sheenRoughnessMap &&
            this.sheenRoughnessMap.isTexture &&
            (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid),
          this.dispersion !== void 0 && (n.dispersion = this.dispersion),
          this.iridescence !== void 0 && (n.iridescence = this.iridescence),
          this.iridescenceIOR !== void 0 &&
            (n.iridescenceIOR = this.iridescenceIOR),
          this.iridescenceThicknessRange !== void 0 &&
            (n.iridescenceThicknessRange = this.iridescenceThicknessRange),
          this.iridescenceMap &&
            this.iridescenceMap.isTexture &&
            (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
          this.iridescenceThicknessMap &&
            this.iridescenceThicknessMap.isTexture &&
            (n.iridescenceThicknessMap =
              this.iridescenceThicknessMap.toJSON(t).uuid),
          this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
          this.anisotropyRotation !== void 0 &&
            (n.anisotropyRotation = this.anisotropyRotation),
          this.anisotropyMap &&
            this.anisotropyMap.isTexture &&
            (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid),
          this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid),
          this.matcap &&
            this.matcap.isTexture &&
            (n.matcap = this.matcap.toJSON(t).uuid),
          this.alphaMap &&
            this.alphaMap.isTexture &&
            (n.alphaMap = this.alphaMap.toJSON(t).uuid),
          this.lightMap &&
            this.lightMap.isTexture &&
            ((n.lightMap = this.lightMap.toJSON(t).uuid),
            (n.lightMapIntensity = this.lightMapIntensity)),
          this.aoMap &&
            this.aoMap.isTexture &&
            ((n.aoMap = this.aoMap.toJSON(t).uuid),
            (n.aoMapIntensity = this.aoMapIntensity)),
          this.bumpMap &&
            this.bumpMap.isTexture &&
            ((n.bumpMap = this.bumpMap.toJSON(t).uuid),
            (n.bumpScale = this.bumpScale)),
          this.normalMap &&
            this.normalMap.isTexture &&
            ((n.normalMap = this.normalMap.toJSON(t).uuid),
            (n.normalMapType = this.normalMapType),
            (n.normalScale = this.normalScale.toArray())),
          this.displacementMap &&
            this.displacementMap.isTexture &&
            ((n.displacementMap = this.displacementMap.toJSON(t).uuid),
            (n.displacementScale = this.displacementScale),
            (n.displacementBias = this.displacementBias)),
          this.roughnessMap &&
            this.roughnessMap.isTexture &&
            (n.roughnessMap = this.roughnessMap.toJSON(t).uuid),
          this.metalnessMap &&
            this.metalnessMap.isTexture &&
            (n.metalnessMap = this.metalnessMap.toJSON(t).uuid),
          this.emissiveMap &&
            this.emissiveMap.isTexture &&
            (n.emissiveMap = this.emissiveMap.toJSON(t).uuid),
          this.specularMap &&
            this.specularMap.isTexture &&
            (n.specularMap = this.specularMap.toJSON(t).uuid),
          this.specularIntensityMap &&
            this.specularIntensityMap.isTexture &&
            (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
          this.specularColorMap &&
            this.specularColorMap.isTexture &&
            (n.specularColorMap = this.specularColorMap.toJSON(t).uuid),
          this.envMap &&
            this.envMap.isTexture &&
            ((n.envMap = this.envMap.toJSON(t).uuid),
            this.combine !== void 0 && (n.combine = this.combine)),
          this.envMapRotation !== void 0 &&
            (n.envMapRotation = this.envMapRotation.toArray()),
          this.envMapIntensity !== void 0 &&
            (n.envMapIntensity = this.envMapIntensity),
          this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
          this.refractionRatio !== void 0 &&
            (n.refractionRatio = this.refractionRatio),
          this.gradientMap &&
            this.gradientMap.isTexture &&
            (n.gradientMap = this.gradientMap.toJSON(t).uuid),
          this.transmission !== void 0 && (n.transmission = this.transmission),
          this.transmissionMap &&
            this.transmissionMap.isTexture &&
            (n.transmissionMap = this.transmissionMap.toJSON(t).uuid),
          this.thickness !== void 0 && (n.thickness = this.thickness),
          this.thicknessMap &&
            this.thicknessMap.isTexture &&
            (n.thicknessMap = this.thicknessMap.toJSON(t).uuid),
          this.attenuationDistance !== void 0 &&
            this.attenuationDistance !== 1 / 0 &&
            (n.attenuationDistance = this.attenuationDistance),
          this.attenuationColor !== void 0 &&
            (n.attenuationColor = this.attenuationColor.getHex()),
          this.size !== void 0 && (n.size = this.size),
          this.shadowSide !== null && (n.shadowSide = this.shadowSide),
          this.sizeAttenuation !== void 0 &&
            (n.sizeAttenuation = this.sizeAttenuation),
          this.blending !== fi && (n.blending = this.blending),
          this.side !== Ln && (n.side = this.side),
          this.vertexColors === !0 && (n.vertexColors = !0),
          this.opacity < 1 && (n.opacity = this.opacity),
          this.transparent === !0 && (n.transparent = !0),
          this.blendSrc !== Fr && (n.blendSrc = this.blendSrc),
          this.blendDst !== Nr && (n.blendDst = this.blendDst),
          this.blendEquation !== Yn && (n.blendEquation = this.blendEquation),
          this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
          this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha),
          this.blendEquationAlpha !== null &&
            (n.blendEquationAlpha = this.blendEquationAlpha),
          this.blendColor &&
            this.blendColor.isColor &&
            (n.blendColor = this.blendColor.getHex()),
          this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
          this.depthFunc !== pi && (n.depthFunc = this.depthFunc),
          this.depthTest === !1 && (n.depthTest = this.depthTest),
          this.depthWrite === !1 && (n.depthWrite = this.depthWrite),
          this.colorWrite === !1 && (n.colorWrite = this.colorWrite),
          this.stencilWriteMask !== 255 &&
            (n.stencilWriteMask = this.stencilWriteMask),
          this.stencilFunc !== Va && (n.stencilFunc = this.stencilFunc),
          this.stencilRef !== 0 && (n.stencilRef = this.stencilRef),
          this.stencilFuncMask !== 255 &&
            (n.stencilFuncMask = this.stencilFuncMask),
          this.stencilFail !== di && (n.stencilFail = this.stencilFail),
          this.stencilZFail !== di && (n.stencilZFail = this.stencilZFail),
          this.stencilZPass !== di && (n.stencilZPass = this.stencilZPass),
          this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite),
          this.rotation !== void 0 &&
            this.rotation !== 0 &&
            (n.rotation = this.rotation),
          this.polygonOffset === !0 && (n.polygonOffset = !0),
          this.polygonOffsetFactor !== 0 &&
            (n.polygonOffsetFactor = this.polygonOffsetFactor),
          this.polygonOffsetUnits !== 0 &&
            (n.polygonOffsetUnits = this.polygonOffsetUnits),
          this.linewidth !== void 0 &&
            this.linewidth !== 1 &&
            (n.linewidth = this.linewidth),
          this.dashSize !== void 0 && (n.dashSize = this.dashSize),
          this.gapSize !== void 0 && (n.gapSize = this.gapSize),
          this.scale !== void 0 && (n.scale = this.scale),
          this.dithering === !0 && (n.dithering = !0),
          this.alphaTest > 0 && (n.alphaTest = this.alphaTest),
          this.alphaHash === !0 && (n.alphaHash = !0),
          this.alphaToCoverage === !0 && (n.alphaToCoverage = !0),
          this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0),
          this.forceSinglePass === !0 && (n.forceSinglePass = !0),
          this.wireframe === !0 && (n.wireframe = !0),
          this.wireframeLinewidth > 1 &&
            (n.wireframeLinewidth = this.wireframeLinewidth),
          this.wireframeLinecap !== "round" &&
            (n.wireframeLinecap = this.wireframeLinecap),
          this.wireframeLinejoin !== "round" &&
            (n.wireframeLinejoin = this.wireframeLinejoin),
          this.flatShading === !0 && (n.flatShading = !0),
          this.visible === !1 && (n.visible = !1),
          this.toneMapped === !1 && (n.toneMapped = !1),
          this.fog === !1 && (n.fog = !1),
          Object.keys(this.userData).length > 0 &&
            (n.userData = this.userData));
        function s(r) {
          let o = [];
          for (let a in r) {
            let l = r[a];
            (delete l.metadata, o.push(l));
          }
          return o;
        }
        if (e) {
          let r = s(t.textures),
            o = s(t.images);
          (r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o));
        }
        return n;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        ((this.name = t.name),
          (this.blending = t.blending),
          (this.side = t.side),
          (this.vertexColors = t.vertexColors),
          (this.opacity = t.opacity),
          (this.transparent = t.transparent),
          (this.blendSrc = t.blendSrc),
          (this.blendDst = t.blendDst),
          (this.blendEquation = t.blendEquation),
          (this.blendSrcAlpha = t.blendSrcAlpha),
          (this.blendDstAlpha = t.blendDstAlpha),
          (this.blendEquationAlpha = t.blendEquationAlpha),
          this.blendColor.copy(t.blendColor),
          (this.blendAlpha = t.blendAlpha),
          (this.depthFunc = t.depthFunc),
          (this.depthTest = t.depthTest),
          (this.depthWrite = t.depthWrite),
          (this.stencilWriteMask = t.stencilWriteMask),
          (this.stencilFunc = t.stencilFunc),
          (this.stencilRef = t.stencilRef),
          (this.stencilFuncMask = t.stencilFuncMask),
          (this.stencilFail = t.stencilFail),
          (this.stencilZFail = t.stencilZFail),
          (this.stencilZPass = t.stencilZPass),
          (this.stencilWrite = t.stencilWrite));
        let e = t.clippingPlanes,
          n = null;
        if (e !== null) {
          let s = e.length;
          n = new Array(s);
          for (let r = 0; r !== s; ++r) n[r] = e[r].clone();
        }
        return (
          (this.clippingPlanes = n),
          (this.clipIntersection = t.clipIntersection),
          (this.clipShadows = t.clipShadows),
          (this.shadowSide = t.shadowSide),
          (this.colorWrite = t.colorWrite),
          (this.precision = t.precision),
          (this.polygonOffset = t.polygonOffset),
          (this.polygonOffsetFactor = t.polygonOffsetFactor),
          (this.polygonOffsetUnits = t.polygonOffsetUnits),
          (this.dithering = t.dithering),
          (this.alphaTest = t.alphaTest),
          (this.alphaHash = t.alphaHash),
          (this.alphaToCoverage = t.alphaToCoverage),
          (this.premultipliedAlpha = t.premultipliedAlpha),
          (this.forceSinglePass = t.forceSinglePass),
          (this.visible = t.visible),
          (this.toneMapped = t.toneMapped),
          (this.userData = JSON.parse(JSON.stringify(t.userData))),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
    },
    Nn = class extends Fn {
      constructor(t) {
        (super(),
          (this.isMeshBasicMaterial = !0),
          (this.type = "MeshBasicMaterial"),
          (this.color = new wt(16777215)),
          (this.map = null),
          (this.lightMap = null),
          (this.lightMapIntensity = 1),
          (this.aoMap = null),
          (this.aoMapIntensity = 1),
          (this.specularMap = null),
          (this.alphaMap = null),
          (this.envMap = null),
          (this.envMapRotation = new fn()),
          (this.combine = Qa),
          (this.reflectivity = 1),
          (this.refractionRatio = 0.98),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.wireframeLinecap = "round"),
          (this.wireframeLinejoin = "round"),
          (this.fog = !0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          this.color.copy(t.color),
          (this.map = t.map),
          (this.lightMap = t.lightMap),
          (this.lightMapIntensity = t.lightMapIntensity),
          (this.aoMap = t.aoMap),
          (this.aoMapIntensity = t.aoMapIntensity),
          (this.specularMap = t.specularMap),
          (this.alphaMap = t.alphaMap),
          (this.envMap = t.envMap),
          this.envMapRotation.copy(t.envMapRotation),
          (this.combine = t.combine),
          (this.reflectivity = t.reflectivity),
          (this.refractionRatio = t.refractionRatio),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          (this.wireframeLinecap = t.wireframeLinecap),
          (this.wireframeLinejoin = t.wireframeLinejoin),
          (this.fog = t.fog),
          this
        );
      }
    };
  var _e = new C(),
    Mr = new ct(),
    id = 0,
    pe = class {
      constructor(t, e, n = !1) {
        if (Array.isArray(t))
          throw new TypeError(
            "THREE.BufferAttribute: array should be a Typed Array.",
          );
        ((this.isBufferAttribute = !0),
          Object.defineProperty(this, "id", { value: id++ }),
          (this.name = ""),
          (this.array = t),
          (this.itemSize = e),
          (this.count = t !== void 0 ? t.length / e : 0),
          (this.normalized = n),
          (this.usage = Ga),
          (this.updateRanges = []),
          (this.gpuType = We),
          (this.version = 0));
      }
      onUploadCallback() {}
      set needsUpdate(t) {
        t === !0 && this.version++;
      }
      setUsage(t) {
        return ((this.usage = t), this);
      }
      addUpdateRange(t, e) {
        this.updateRanges.push({ start: t, count: e });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(t) {
        return (
          (this.name = t.name),
          (this.array = new t.array.constructor(t.array)),
          (this.itemSize = t.itemSize),
          (this.count = t.count),
          (this.normalized = t.normalized),
          (this.usage = t.usage),
          (this.gpuType = t.gpuType),
          this
        );
      }
      copyAt(t, e, n) {
        ((t *= this.itemSize), (n *= e.itemSize));
        for (let s = 0, r = this.itemSize; s < r; s++)
          this.array[t + s] = e.array[n + s];
        return this;
      }
      copyArray(t) {
        return (this.array.set(t), this);
      }
      applyMatrix3(t) {
        if (this.itemSize === 2)
          for (let e = 0, n = this.count; e < n; e++)
            (Mr.fromBufferAttribute(this, e),
              Mr.applyMatrix3(t),
              this.setXY(e, Mr.x, Mr.y));
        else if (this.itemSize === 3)
          for (let e = 0, n = this.count; e < n; e++)
            (_e.fromBufferAttribute(this, e),
              _e.applyMatrix3(t),
              this.setXYZ(e, _e.x, _e.y, _e.z));
        return this;
      }
      applyMatrix4(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (_e.fromBufferAttribute(this, e),
            _e.applyMatrix4(t),
            this.setXYZ(e, _e.x, _e.y, _e.z));
        return this;
      }
      applyNormalMatrix(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (_e.fromBufferAttribute(this, e),
            _e.applyNormalMatrix(t),
            this.setXYZ(e, _e.x, _e.y, _e.z));
        return this;
      }
      transformDirection(t) {
        for (let e = 0, n = this.count; e < n; e++)
          (_e.fromBufferAttribute(this, e),
            _e.transformDirection(t),
            this.setXYZ(e, _e.x, _e.y, _e.z));
        return this;
      }
      set(t, e = 0) {
        return (this.array.set(t, e), this);
      }
      getComponent(t, e) {
        let n = this.array[t * this.itemSize + e];
        return (this.normalized && (n = Xi(n, this.array)), n);
      }
      setComponent(t, e, n) {
        return (
          this.normalized && (n = Oe(n, this.array)),
          (this.array[t * this.itemSize + e] = n),
          this
        );
      }
      getX(t) {
        let e = this.array[t * this.itemSize];
        return (this.normalized && (e = Xi(e, this.array)), e);
      }
      setX(t, e) {
        return (
          this.normalized && (e = Oe(e, this.array)),
          (this.array[t * this.itemSize] = e),
          this
        );
      }
      getY(t) {
        let e = this.array[t * this.itemSize + 1];
        return (this.normalized && (e = Xi(e, this.array)), e);
      }
      setY(t, e) {
        return (
          this.normalized && (e = Oe(e, this.array)),
          (this.array[t * this.itemSize + 1] = e),
          this
        );
      }
      getZ(t) {
        let e = this.array[t * this.itemSize + 2];
        return (this.normalized && (e = Xi(e, this.array)), e);
      }
      setZ(t, e) {
        return (
          this.normalized && (e = Oe(e, this.array)),
          (this.array[t * this.itemSize + 2] = e),
          this
        );
      }
      getW(t) {
        let e = this.array[t * this.itemSize + 3];
        return (this.normalized && (e = Xi(e, this.array)), e);
      }
      setW(t, e) {
        return (
          this.normalized && (e = Oe(e, this.array)),
          (this.array[t * this.itemSize + 3] = e),
          this
        );
      }
      setXY(t, e, n) {
        return (
          (t *= this.itemSize),
          this.normalized && ((e = Oe(e, this.array)), (n = Oe(n, this.array))),
          (this.array[t + 0] = e),
          (this.array[t + 1] = n),
          this
        );
      }
      setXYZ(t, e, n, s) {
        return (
          (t *= this.itemSize),
          this.normalized &&
            ((e = Oe(e, this.array)),
            (n = Oe(n, this.array)),
            (s = Oe(s, this.array))),
          (this.array[t + 0] = e),
          (this.array[t + 1] = n),
          (this.array[t + 2] = s),
          this
        );
      }
      setXYZW(t, e, n, s, r) {
        return (
          (t *= this.itemSize),
          this.normalized &&
            ((e = Oe(e, this.array)),
            (n = Oe(n, this.array)),
            (s = Oe(s, this.array)),
            (r = Oe(r, this.array))),
          (this.array[t + 0] = e),
          (this.array[t + 1] = n),
          (this.array[t + 2] = s),
          (this.array[t + 3] = r),
          this
        );
      }
      onUpload(t) {
        return ((this.onUploadCallback = t), this);
      }
      clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
      }
      toJSON() {
        let t = {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: Array.from(this.array),
          normalized: this.normalized,
        };
        return (
          this.name !== "" && (t.name = this.name),
          this.usage !== Ga && (t.usage = this.usage),
          t
        );
      }
    };
  var Bs = class extends pe {
    constructor(t, e, n) {
      super(new Uint16Array(t), e, n);
    }
  };
  var zs = class extends pe {
    constructor(t, e, n) {
      super(new Uint32Array(t), e, n);
    }
  };
  var ee = class extends pe {
      constructor(t, e, n) {
        super(new Float32Array(t), e, n);
      }
    },
    sd = 0,
    on = new qt(),
    Ua = new Re(),
    ki = new C(),
    $e = new Mn(),
    As = new Mn(),
    Te = new C(),
    ge = class i extends yn {
      constructor() {
        (super(),
          (this.isBufferGeometry = !0),
          Object.defineProperty(this, "id", { value: sd++ }),
          (this.uuid = us()),
          (this.name = ""),
          (this.type = "BufferGeometry"),
          (this.index = null),
          (this.indirect = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.morphTargetsRelative = !1),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null),
          (this.drawRange = { start: 0, count: 1 / 0 }),
          (this.userData = {}));
      }
      getIndex() {
        return this.index;
      }
      setIndex(t) {
        return (
          Array.isArray(t)
            ? (this.index = new (dl(t) ? zs : Bs)(t, 1))
            : (this.index = t),
          this
        );
      }
      setIndirect(t) {
        return ((this.indirect = t), this);
      }
      getIndirect() {
        return this.indirect;
      }
      getAttribute(t) {
        return this.attributes[t];
      }
      setAttribute(t, e) {
        return ((this.attributes[t] = e), this);
      }
      deleteAttribute(t) {
        return (delete this.attributes[t], this);
      }
      hasAttribute(t) {
        return this.attributes[t] !== void 0;
      }
      addGroup(t, e, n = 0) {
        this.groups.push({ start: t, count: e, materialIndex: n });
      }
      clearGroups() {
        this.groups = [];
      }
      setDrawRange(t, e) {
        ((this.drawRange.start = t), (this.drawRange.count = e));
      }
      applyMatrix4(t) {
        let e = this.attributes.position;
        e !== void 0 && (e.applyMatrix4(t), (e.needsUpdate = !0));
        let n = this.attributes.normal;
        if (n !== void 0) {
          let r = new Ut().getNormalMatrix(t);
          (n.applyNormalMatrix(r), (n.needsUpdate = !0));
        }
        let s = this.attributes.tangent;
        return (
          s !== void 0 && (s.transformDirection(t), (s.needsUpdate = !0)),
          this.boundingBox !== null && this.computeBoundingBox(),
          this.boundingSphere !== null && this.computeBoundingSphere(),
          this
        );
      }
      applyQuaternion(t) {
        return (on.makeRotationFromQuaternion(t), this.applyMatrix4(on), this);
      }
      rotateX(t) {
        return (on.makeRotationX(t), this.applyMatrix4(on), this);
      }
      rotateY(t) {
        return (on.makeRotationY(t), this.applyMatrix4(on), this);
      }
      rotateZ(t) {
        return (on.makeRotationZ(t), this.applyMatrix4(on), this);
      }
      translate(t, e, n) {
        return (on.makeTranslation(t, e, n), this.applyMatrix4(on), this);
      }
      scale(t, e, n) {
        return (on.makeScale(t, e, n), this.applyMatrix4(on), this);
      }
      lookAt(t) {
        return (
          Ua.lookAt(t),
          Ua.updateMatrix(),
          this.applyMatrix4(Ua.matrix),
          this
        );
      }
      center() {
        return (
          this.computeBoundingBox(),
          this.boundingBox.getCenter(ki).negate(),
          this.translate(ki.x, ki.y, ki.z),
          this
        );
      }
      setFromPoints(t) {
        let e = this.getAttribute("position");
        if (e === void 0) {
          let n = [];
          for (let s = 0, r = t.length; s < r; s++) {
            let o = t[s];
            n.push(o.x, o.y, o.z || 0);
          }
          this.setAttribute("position", new ee(n, 3));
        } else {
          let n = Math.min(t.length, e.count);
          for (let s = 0; s < n; s++) {
            let r = t[s];
            e.setXYZ(s, r.x, r.y, r.z || 0);
          }
          (t.length > e.count &&
            console.warn(
              "THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
            ),
            (e.needsUpdate = !0));
        }
        return this;
      }
      computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new Mn());
        let t = this.attributes.position,
          e = this.morphAttributes.position;
        if (t && t.isGLBufferAttribute) {
          (console.error(
            "THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
            this,
          ),
            this.boundingBox.set(
              new C(-1 / 0, -1 / 0, -1 / 0),
              new C(1 / 0, 1 / 0, 1 / 0),
            ));
          return;
        }
        if (t !== void 0) {
          if ((this.boundingBox.setFromBufferAttribute(t), e))
            for (let n = 0, s = e.length; n < s; n++) {
              let r = e[n];
              ($e.setFromBufferAttribute(r),
                this.morphTargetsRelative
                  ? (Te.addVectors(this.boundingBox.min, $e.min),
                    this.boundingBox.expandByPoint(Te),
                    Te.addVectors(this.boundingBox.max, $e.max),
                    this.boundingBox.expandByPoint(Te))
                  : (this.boundingBox.expandByPoint($e.min),
                    this.boundingBox.expandByPoint($e.max)));
            }
        } else this.boundingBox.makeEmpty();
        (isNaN(this.boundingBox.min.x) ||
          isNaN(this.boundingBox.min.y) ||
          isNaN(this.boundingBox.min.z)) &&
          console.error(
            'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
            this,
          );
      }
      computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new Un());
        let t = this.attributes.position,
          e = this.morphAttributes.position;
        if (t && t.isGLBufferAttribute) {
          (console.error(
            "THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
            this,
          ),
            this.boundingSphere.set(new C(), 1 / 0));
          return;
        }
        if (t) {
          let n = this.boundingSphere.center;
          if (($e.setFromBufferAttribute(t), e))
            for (let r = 0, o = e.length; r < o; r++) {
              let a = e[r];
              (As.setFromBufferAttribute(a),
                this.morphTargetsRelative
                  ? (Te.addVectors($e.min, As.min),
                    $e.expandByPoint(Te),
                    Te.addVectors($e.max, As.max),
                    $e.expandByPoint(Te))
                  : ($e.expandByPoint(As.min), $e.expandByPoint(As.max)));
            }
          $e.getCenter(n);
          let s = 0;
          for (let r = 0, o = t.count; r < o; r++)
            (Te.fromBufferAttribute(t, r),
              (s = Math.max(s, n.distanceToSquared(Te))));
          if (e)
            for (let r = 0, o = e.length; r < o; r++) {
              let a = e[r],
                l = this.morphTargetsRelative;
              for (let c = 0, h = a.count; c < h; c++)
                (Te.fromBufferAttribute(a, c),
                  l && (ki.fromBufferAttribute(t, c), Te.add(ki)),
                  (s = Math.max(s, n.distanceToSquared(Te))));
            }
          ((this.boundingSphere.radius = Math.sqrt(s)),
            isNaN(this.boundingSphere.radius) &&
              console.error(
                'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
                this,
              ));
        }
      }
      computeTangents() {
        let t = this.index,
          e = this.attributes;
        if (
          t === null ||
          e.position === void 0 ||
          e.normal === void 0 ||
          e.uv === void 0
        ) {
          console.error(
            "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
          );
          return;
        }
        let n = e.position,
          s = e.normal,
          r = e.uv;
        this.hasAttribute("tangent") === !1 &&
          this.setAttribute(
            "tangent",
            new pe(new Float32Array(4 * n.count), 4),
          );
        let o = this.getAttribute("tangent"),
          a = [],
          l = [];
        for (let L = 0; L < n.count; L++) ((a[L] = new C()), (l[L] = new C()));
        let c = new C(),
          h = new C(),
          u = new C(),
          d = new ct(),
          p = new ct(),
          g = new ct(),
          v = new C(),
          m = new C();
        function f(L, M, y) {
          (c.fromBufferAttribute(n, L),
            h.fromBufferAttribute(n, M),
            u.fromBufferAttribute(n, y),
            d.fromBufferAttribute(r, L),
            p.fromBufferAttribute(r, M),
            g.fromBufferAttribute(r, y),
            h.sub(c),
            u.sub(c),
            p.sub(d),
            g.sub(d));
          let P = 1 / (p.x * g.y - g.x * p.y);
          isFinite(P) &&
            (v
              .copy(h)
              .multiplyScalar(g.y)
              .addScaledVector(u, -p.y)
              .multiplyScalar(P),
            m
              .copy(u)
              .multiplyScalar(p.x)
              .addScaledVector(h, -g.x)
              .multiplyScalar(P),
            a[L].add(v),
            a[M].add(v),
            a[y].add(v),
            l[L].add(m),
            l[M].add(m),
            l[y].add(m));
        }
        let T = this.groups;
        T.length === 0 && (T = [{ start: 0, count: t.count }]);
        for (let L = 0, M = T.length; L < M; ++L) {
          let y = T[L],
            P = y.start,
            O = y.count;
          for (let H = P, G = P + O; H < G; H += 3)
            f(t.getX(H + 0), t.getX(H + 1), t.getX(H + 2));
        }
        let b = new C(),
          S = new C(),
          R = new C(),
          w = new C();
        function I(L) {
          (R.fromBufferAttribute(s, L), w.copy(R));
          let M = a[L];
          (b.copy(M),
            b.sub(R.multiplyScalar(R.dot(M))).normalize(),
            S.crossVectors(w, M));
          let P = S.dot(l[L]) < 0 ? -1 : 1;
          o.setXYZW(L, b.x, b.y, b.z, P);
        }
        for (let L = 0, M = T.length; L < M; ++L) {
          let y = T[L],
            P = y.start,
            O = y.count;
          for (let H = P, G = P + O; H < G; H += 3)
            (I(t.getX(H + 0)), I(t.getX(H + 1)), I(t.getX(H + 2)));
        }
      }
      computeVertexNormals() {
        let t = this.index,
          e = this.getAttribute("position");
        if (e !== void 0) {
          let n = this.getAttribute("normal");
          if (n === void 0)
            ((n = new pe(new Float32Array(e.count * 3), 3)),
              this.setAttribute("normal", n));
          else for (let d = 0, p = n.count; d < p; d++) n.setXYZ(d, 0, 0, 0);
          let s = new C(),
            r = new C(),
            o = new C(),
            a = new C(),
            l = new C(),
            c = new C(),
            h = new C(),
            u = new C();
          if (t)
            for (let d = 0, p = t.count; d < p; d += 3) {
              let g = t.getX(d + 0),
                v = t.getX(d + 1),
                m = t.getX(d + 2);
              (s.fromBufferAttribute(e, g),
                r.fromBufferAttribute(e, v),
                o.fromBufferAttribute(e, m),
                h.subVectors(o, r),
                u.subVectors(s, r),
                h.cross(u),
                a.fromBufferAttribute(n, g),
                l.fromBufferAttribute(n, v),
                c.fromBufferAttribute(n, m),
                a.add(h),
                l.add(h),
                c.add(h),
                n.setXYZ(g, a.x, a.y, a.z),
                n.setXYZ(v, l.x, l.y, l.z),
                n.setXYZ(m, c.x, c.y, c.z));
            }
          else
            for (let d = 0, p = e.count; d < p; d += 3)
              (s.fromBufferAttribute(e, d + 0),
                r.fromBufferAttribute(e, d + 1),
                o.fromBufferAttribute(e, d + 2),
                h.subVectors(o, r),
                u.subVectors(s, r),
                h.cross(u),
                n.setXYZ(d + 0, h.x, h.y, h.z),
                n.setXYZ(d + 1, h.x, h.y, h.z),
                n.setXYZ(d + 2, h.x, h.y, h.z));
          (this.normalizeNormals(), (n.needsUpdate = !0));
        }
      }
      normalizeNormals() {
        let t = this.attributes.normal;
        for (let e = 0, n = t.count; e < n; e++)
          (Te.fromBufferAttribute(t, e),
            Te.normalize(),
            t.setXYZ(e, Te.x, Te.y, Te.z));
      }
      toNonIndexed() {
        function t(a, l) {
          let c = a.array,
            h = a.itemSize,
            u = a.normalized,
            d = new c.constructor(l.length * h),
            p = 0,
            g = 0;
          for (let v = 0, m = l.length; v < m; v++) {
            a.isInterleavedBufferAttribute
              ? (p = l[v] * a.data.stride + a.offset)
              : (p = l[v] * h);
            for (let f = 0; f < h; f++) d[g++] = c[p++];
          }
          return new pe(d, h, u);
        }
        if (this.index === null)
          return (
            console.warn(
              "THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.",
            ),
            this
          );
        let e = new i(),
          n = this.index.array,
          s = this.attributes;
        for (let a in s) {
          let l = s[a],
            c = t(l, n);
          e.setAttribute(a, c);
        }
        let r = this.morphAttributes;
        for (let a in r) {
          let l = [],
            c = r[a];
          for (let h = 0, u = c.length; h < u; h++) {
            let d = c[h],
              p = t(d, n);
            l.push(p);
          }
          e.morphAttributes[a] = l;
        }
        e.morphTargetsRelative = this.morphTargetsRelative;
        let o = this.groups;
        for (let a = 0, l = o.length; a < l; a++) {
          let c = o[a];
          e.addGroup(c.start, c.count, c.materialIndex);
        }
        return e;
      }
      toJSON() {
        let t = {
          metadata: {
            version: 4.7,
            type: "BufferGeometry",
            generator: "BufferGeometry.toJSON",
          },
        };
        if (
          ((t.uuid = this.uuid),
          (t.type = this.type),
          this.name !== "" && (t.name = this.name),
          Object.keys(this.userData).length > 0 && (t.userData = this.userData),
          this.parameters !== void 0)
        ) {
          let l = this.parameters;
          for (let c in l) l[c] !== void 0 && (t[c] = l[c]);
          return t;
        }
        t.data = { attributes: {} };
        let e = this.index;
        e !== null &&
          (t.data.index = {
            type: e.array.constructor.name,
            array: Array.prototype.slice.call(e.array),
          });
        let n = this.attributes;
        for (let l in n) {
          let c = n[l];
          t.data.attributes[l] = c.toJSON(t.data);
        }
        let s = {},
          r = !1;
        for (let l in this.morphAttributes) {
          let c = this.morphAttributes[l],
            h = [];
          for (let u = 0, d = c.length; u < d; u++) {
            let p = c[u];
            h.push(p.toJSON(t.data));
          }
          h.length > 0 && ((s[l] = h), (r = !0));
        }
        r &&
          ((t.data.morphAttributes = s),
          (t.data.morphTargetsRelative = this.morphTargetsRelative));
        let o = this.groups;
        o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
        let a = this.boundingSphere;
        return (a !== null && (t.data.boundingSphere = a.toJSON()), t);
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(t) {
        ((this.index = null),
          (this.attributes = {}),
          (this.morphAttributes = {}),
          (this.groups = []),
          (this.boundingBox = null),
          (this.boundingSphere = null));
        let e = {};
        this.name = t.name;
        let n = t.index;
        n !== null && this.setIndex(n.clone());
        let s = t.attributes;
        for (let c in s) {
          let h = s[c];
          this.setAttribute(c, h.clone(e));
        }
        let r = t.morphAttributes;
        for (let c in r) {
          let h = [],
            u = r[c];
          for (let d = 0, p = u.length; d < p; d++) h.push(u[d].clone(e));
          this.morphAttributes[c] = h;
        }
        this.morphTargetsRelative = t.morphTargetsRelative;
        let o = t.groups;
        for (let c = 0, h = o.length; c < h; c++) {
          let u = o[c];
          this.addGroup(u.start, u.count, u.materialIndex);
        }
        let a = t.boundingBox;
        a !== null && (this.boundingBox = a.clone());
        let l = t.boundingSphere;
        return (
          l !== null && (this.boundingSphere = l.clone()),
          (this.drawRange.start = t.drawRange.start),
          (this.drawRange.count = t.drawRange.count),
          (this.userData = t.userData),
          this
        );
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    },
    Tc = new qt(),
    hi = new Zn(),
    Sr = new Un(),
    wc = new C(),
    br = new C(),
    Er = new C(),
    Tr = new C(),
    Fa = new C(),
    wr = new C(),
    Ac = new C(),
    Ar = new C(),
    re = class extends Re {
      constructor(t = new ge(), e = new Nn()) {
        (super(),
          (this.isMesh = !0),
          (this.type = "Mesh"),
          (this.geometry = t),
          (this.material = e),
          (this.morphTargetDictionary = void 0),
          (this.morphTargetInfluences = void 0),
          (this.count = 1),
          this.updateMorphTargets());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          t.morphTargetInfluences !== void 0 &&
            (this.morphTargetInfluences = t.morphTargetInfluences.slice()),
          t.morphTargetDictionary !== void 0 &&
            (this.morphTargetDictionary = Object.assign(
              {},
              t.morphTargetDictionary,
            )),
          (this.material = Array.isArray(t.material)
            ? t.material.slice()
            : t.material),
          (this.geometry = t.geometry),
          this
        );
      }
      updateMorphTargets() {
        let e = this.geometry.morphAttributes,
          n = Object.keys(e);
        if (n.length > 0) {
          let s = e[n[0]];
          if (s !== void 0) {
            ((this.morphTargetInfluences = []),
              (this.morphTargetDictionary = {}));
            for (let r = 0, o = s.length; r < o; r++) {
              let a = s[r].name || String(r);
              (this.morphTargetInfluences.push(0),
                (this.morphTargetDictionary[a] = r));
            }
          }
        }
      }
      getVertexPosition(t, e) {
        let n = this.geometry,
          s = n.attributes.position,
          r = n.morphAttributes.position,
          o = n.morphTargetsRelative;
        e.fromBufferAttribute(s, t);
        let a = this.morphTargetInfluences;
        if (r && a) {
          wr.set(0, 0, 0);
          for (let l = 0, c = r.length; l < c; l++) {
            let h = a[l],
              u = r[l];
            h !== 0 &&
              (Fa.fromBufferAttribute(u, t),
              o ? wr.addScaledVector(Fa, h) : wr.addScaledVector(Fa.sub(e), h));
          }
          e.add(wr);
        }
        return e;
      }
      raycast(t, e) {
        let n = this.geometry,
          s = this.material,
          r = this.matrixWorld;
        s !== void 0 &&
          (n.boundingSphere === null && n.computeBoundingSphere(),
          Sr.copy(n.boundingSphere),
          Sr.applyMatrix4(r),
          hi.copy(t.ray).recast(t.near),
          !(
            Sr.containsPoint(hi.origin) === !1 &&
            (hi.intersectSphere(Sr, wc) === null ||
              hi.origin.distanceToSquared(wc) > (t.far - t.near) ** 2)
          ) &&
            (Tc.copy(r).invert(),
            hi.copy(t.ray).applyMatrix4(Tc),
            !(
              n.boundingBox !== null && hi.intersectsBox(n.boundingBox) === !1
            ) && this._computeIntersections(t, e, hi)));
      }
      _computeIntersections(t, e, n) {
        let s,
          r = this.geometry,
          o = this.material,
          a = r.index,
          l = r.attributes.position,
          c = r.attributes.uv,
          h = r.attributes.uv1,
          u = r.attributes.normal,
          d = r.groups,
          p = r.drawRange;
        if (a !== null)
          if (Array.isArray(o))
            for (let g = 0, v = d.length; g < v; g++) {
              let m = d[g],
                f = o[m.materialIndex],
                T = Math.max(m.start, p.start),
                b = Math.min(
                  a.count,
                  Math.min(m.start + m.count, p.start + p.count),
                );
              for (let S = T, R = b; S < R; S += 3) {
                let w = a.getX(S),
                  I = a.getX(S + 1),
                  L = a.getX(S + 2);
                ((s = Rr(this, f, t, n, c, h, u, w, I, L)),
                  s &&
                    ((s.faceIndex = Math.floor(S / 3)),
                    (s.face.materialIndex = m.materialIndex),
                    e.push(s)));
              }
            }
          else {
            let g = Math.max(0, p.start),
              v = Math.min(a.count, p.start + p.count);
            for (let m = g, f = v; m < f; m += 3) {
              let T = a.getX(m),
                b = a.getX(m + 1),
                S = a.getX(m + 2);
              ((s = Rr(this, o, t, n, c, h, u, T, b, S)),
                s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
            }
          }
        else if (l !== void 0)
          if (Array.isArray(o))
            for (let g = 0, v = d.length; g < v; g++) {
              let m = d[g],
                f = o[m.materialIndex],
                T = Math.max(m.start, p.start),
                b = Math.min(
                  l.count,
                  Math.min(m.start + m.count, p.start + p.count),
                );
              for (let S = T, R = b; S < R; S += 3) {
                let w = S,
                  I = S + 1,
                  L = S + 2;
                ((s = Rr(this, f, t, n, c, h, u, w, I, L)),
                  s &&
                    ((s.faceIndex = Math.floor(S / 3)),
                    (s.face.materialIndex = m.materialIndex),
                    e.push(s)));
              }
            }
          else {
            let g = Math.max(0, p.start),
              v = Math.min(l.count, p.start + p.count);
            for (let m = g, f = v; m < f; m += 3) {
              let T = m,
                b = m + 1,
                S = m + 2;
              ((s = Rr(this, o, t, n, c, h, u, T, b, S)),
                s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
            }
          }
      }
    };
  function rd(i, t, e, n, s, r, o, a) {
    let l;
    if (
      (t.side === Ce
        ? (l = n.intersectTriangle(o, r, s, !0, a))
        : (l = n.intersectTriangle(s, r, o, t.side === Ln, a)),
      l === null)
    )
      return null;
    (Ar.copy(a), Ar.applyMatrix4(i.matrixWorld));
    let c = e.ray.origin.distanceTo(Ar);
    return c < e.near || c > e.far
      ? null
      : { distance: c, point: Ar.clone(), object: i };
  }
  function Rr(i, t, e, n, s, r, o, a, l, c) {
    (i.getVertexPosition(a, br),
      i.getVertexPosition(l, Er),
      i.getVertexPosition(c, Tr));
    let h = rd(i, t, e, n, br, Er, Tr, Ac);
    if (h) {
      let u = new C();
      (qn.getBarycoord(Ac, br, Er, Tr, u),
        s && (h.uv = qn.getInterpolatedAttribute(s, a, l, c, u, new ct())),
        r && (h.uv1 = qn.getInterpolatedAttribute(r, a, l, c, u, new ct())),
        o &&
          ((h.normal = qn.getInterpolatedAttribute(o, a, l, c, u, new C())),
          h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1)));
      let d = { a, b: l, c, normal: new C(), materialIndex: 0 };
      (qn.getNormal(br, Er, Tr, d.normal), (h.face = d), (h.barycoord = u));
    }
    return h;
  }
  var On = class i extends ge {
    constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) {
      (super(),
        (this.type = "BoxGeometry"),
        (this.parameters = {
          width: t,
          height: e,
          depth: n,
          widthSegments: s,
          heightSegments: r,
          depthSegments: o,
        }));
      let a = this;
      ((s = Math.floor(s)), (r = Math.floor(r)), (o = Math.floor(o)));
      let l = [],
        c = [],
        h = [],
        u = [],
        d = 0,
        p = 0;
      (g("z", "y", "x", -1, -1, n, e, t, o, r, 0),
        g("z", "y", "x", 1, -1, n, e, -t, o, r, 1),
        g("x", "z", "y", 1, 1, t, n, e, s, o, 2),
        g("x", "z", "y", 1, -1, t, n, -e, s, o, 3),
        g("x", "y", "z", 1, -1, t, e, n, s, r, 4),
        g("x", "y", "z", -1, -1, t, e, -n, s, r, 5),
        this.setIndex(l),
        this.setAttribute("position", new ee(c, 3)),
        this.setAttribute("normal", new ee(h, 3)),
        this.setAttribute("uv", new ee(u, 2)));
      function g(v, m, f, T, b, S, R, w, I, L, M) {
        let y = S / I,
          P = R / L,
          O = S / 2,
          H = R / 2,
          G = w / 2,
          q = I + 1,
          W = L + 1,
          et = 0,
          k = 0,
          rt = new C();
        for (let ht = 0; ht < W; ht++) {
          let bt = ht * P - H;
          for (let zt = 0; zt < q; zt++) {
            let Qt = zt * y - O;
            ((rt[v] = Qt * T),
              (rt[m] = bt * b),
              (rt[f] = G),
              c.push(rt.x, rt.y, rt.z),
              (rt[v] = 0),
              (rt[m] = 0),
              (rt[f] = w > 0 ? 1 : -1),
              h.push(rt.x, rt.y, rt.z),
              u.push(zt / I),
              u.push(1 - ht / L),
              (et += 1));
          }
        }
        for (let ht = 0; ht < L; ht++)
          for (let bt = 0; bt < I; bt++) {
            let zt = d + bt + q * ht,
              Qt = d + bt + q * (ht + 1),
              ae = d + (bt + 1) + q * (ht + 1),
              Wt = d + (bt + 1) + q * ht;
            (l.push(zt, Qt, Wt), l.push(Qt, ae, Wt), (k += 6));
          }
        (a.addGroup(p, k, M), (p += k), (d += et));
      }
    }
    copy(t) {
      return (
        super.copy(t),
        (this.parameters = Object.assign({}, t.parameters)),
        this
      );
    }
    static fromJSON(t) {
      return new i(
        t.width,
        t.height,
        t.depth,
        t.widthSegments,
        t.heightSegments,
        t.depthSegments,
      );
    }
  };
  function Ei(i) {
    let t = {};
    for (let e in i) {
      t[e] = {};
      for (let n in i[e]) {
        let s = i[e][n];
        s &&
        (s.isColor ||
          s.isMatrix3 ||
          s.isMatrix4 ||
          s.isVector2 ||
          s.isVector3 ||
          s.isVector4 ||
          s.isTexture ||
          s.isQuaternion)
          ? s.isRenderTargetTexture
            ? (console.warn(
                "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
              ),
              (t[e][n] = null))
            : (t[e][n] = s.clone())
          : Array.isArray(s)
            ? (t[e][n] = s.slice())
            : (t[e][n] = s);
      }
    }
    return t;
  }
  function Fe(i) {
    let t = {};
    for (let e = 0; e < i.length; e++) {
      let n = Ei(i[e]);
      for (let s in n) t[s] = n[s];
    }
    return t;
  }
  function od(i) {
    let t = [];
    for (let e = 0; e < i.length; e++) t.push(i[e].clone());
    return t;
  }
  function fl(i) {
    let t = i.getRenderTarget();
    return t === null
      ? i.outputColorSpace
      : t.isXRRenderTarget === !0
        ? t.texture.colorSpace
        : Vt.workingColorSpace;
  }
  var Zo = { clone: Ei, merge: Fe },
    ad = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
    ld = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
    oe = class extends Fn {
      constructor(t) {
        (super(),
          (this.isShaderMaterial = !0),
          (this.type = "ShaderMaterial"),
          (this.defines = {}),
          (this.uniforms = {}),
          (this.uniformsGroups = []),
          (this.vertexShader = ad),
          (this.fragmentShader = ld),
          (this.linewidth = 1),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          (this.fog = !1),
          (this.lights = !1),
          (this.clipping = !1),
          (this.forceSinglePass = !0),
          (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
          (this.defaultAttributeValues = {
            color: [1, 1, 1],
            uv: [0, 0],
            uv1: [0, 0],
          }),
          (this.index0AttributeName = void 0),
          (this.uniformsNeedUpdate = !1),
          (this.glslVersion = null),
          t !== void 0 && this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.fragmentShader = t.fragmentShader),
          (this.vertexShader = t.vertexShader),
          (this.uniforms = Ei(t.uniforms)),
          (this.uniformsGroups = od(t.uniformsGroups)),
          (this.defines = Object.assign({}, t.defines)),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          (this.fog = t.fog),
          (this.lights = t.lights),
          (this.clipping = t.clipping),
          (this.extensions = Object.assign({}, t.extensions)),
          (this.glslVersion = t.glslVersion),
          this
        );
      }
      toJSON(t) {
        let e = super.toJSON(t);
        ((e.glslVersion = this.glslVersion), (e.uniforms = {}));
        for (let s in this.uniforms) {
          let o = this.uniforms[s].value;
          o && o.isTexture
            ? (e.uniforms[s] = { type: "t", value: o.toJSON(t).uuid })
            : o && o.isColor
              ? (e.uniforms[s] = { type: "c", value: o.getHex() })
              : o && o.isVector2
                ? (e.uniforms[s] = { type: "v2", value: o.toArray() })
                : o && o.isVector3
                  ? (e.uniforms[s] = { type: "v3", value: o.toArray() })
                  : o && o.isVector4
                    ? (e.uniforms[s] = { type: "v4", value: o.toArray() })
                    : o && o.isMatrix3
                      ? (e.uniforms[s] = { type: "m3", value: o.toArray() })
                      : o && o.isMatrix4
                        ? (e.uniforms[s] = { type: "m4", value: o.toArray() })
                        : (e.uniforms[s] = { value: o });
        }
        (Object.keys(this.defines).length > 0 && (e.defines = this.defines),
          (e.vertexShader = this.vertexShader),
          (e.fragmentShader = this.fragmentShader),
          (e.lights = this.lights),
          (e.clipping = this.clipping));
        let n = {};
        for (let s in this.extensions) this.extensions[s] === !0 && (n[s] = !0);
        return (Object.keys(n).length > 0 && (e.extensions = n), e);
      }
    },
    Hs = class extends Re {
      constructor() {
        (super(),
          (this.isCamera = !0),
          (this.type = "Camera"),
          (this.matrixWorldInverse = new qt()),
          (this.projectionMatrix = new qt()),
          (this.projectionMatrixInverse = new qt()),
          (this.coordinateSystem = dn),
          (this._reversedDepth = !1));
      }
      get reversedDepth() {
        return this._reversedDepth;
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          this.matrixWorldInverse.copy(t.matrixWorldInverse),
          this.projectionMatrix.copy(t.projectionMatrix),
          this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
          (this.coordinateSystem = t.coordinateSystem),
          this
        );
      }
      getWorldDirection(t) {
        return super.getWorldDirection(t).negate();
      }
      updateMatrixWorld(t) {
        (super.updateMatrixWorld(t),
          this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      updateWorldMatrix(t, e) {
        (super.updateWorldMatrix(t, e),
          this.matrixWorldInverse.copy(this.matrixWorld).invert());
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    Xn = new C(),
    Rc = new ct(),
    Cc = new ct(),
    we = class extends Hs {
      constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
        (super(),
          (this.isPerspectiveCamera = !0),
          (this.type = "PerspectiveCamera"),
          (this.fov = t),
          (this.zoom = 1),
          (this.near = n),
          (this.far = s),
          (this.focus = 10),
          (this.aspect = e),
          (this.view = null),
          (this.filmGauge = 35),
          (this.filmOffset = 0),
          this.updateProjectionMatrix());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.fov = t.fov),
          (this.zoom = t.zoom),
          (this.near = t.near),
          (this.far = t.far),
          (this.focus = t.focus),
          (this.aspect = t.aspect),
          (this.view = t.view === null ? null : Object.assign({}, t.view)),
          (this.filmGauge = t.filmGauge),
          (this.filmOffset = t.filmOffset),
          this
        );
      }
      setFocalLength(t) {
        let e = (0.5 * this.getFilmHeight()) / t;
        ((this.fov = $i * 2 * Math.atan(e)), this.updateProjectionMatrix());
      }
      getFocalLength() {
        let t = Math.tan(Ps * 0.5 * this.fov);
        return (0.5 * this.getFilmHeight()) / t;
      }
      getEffectiveFOV() {
        return $i * 2 * Math.atan(Math.tan(Ps * 0.5 * this.fov) / this.zoom);
      }
      getFilmWidth() {
        return this.filmGauge * Math.min(this.aspect, 1);
      }
      getFilmHeight() {
        return this.filmGauge / Math.max(this.aspect, 1);
      }
      getViewBounds(t, e, n) {
        (Xn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          e.set(Xn.x, Xn.y).multiplyScalar(-t / Xn.z),
          Xn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
          n.set(Xn.x, Xn.y).multiplyScalar(-t / Xn.z));
      }
      getViewSize(t, e) {
        return (this.getViewBounds(t, Rc, Cc), e.subVectors(Cc, Rc));
      }
      setViewOffset(t, e, n, s, r, o) {
        ((this.aspect = t / e),
          this.view === null &&
            (this.view = {
              enabled: !0,
              fullWidth: 1,
              fullHeight: 1,
              offsetX: 0,
              offsetY: 0,
              width: 1,
              height: 1,
            }),
          (this.view.enabled = !0),
          (this.view.fullWidth = t),
          (this.view.fullHeight = e),
          (this.view.offsetX = n),
          (this.view.offsetY = s),
          (this.view.width = r),
          (this.view.height = o),
          this.updateProjectionMatrix());
      }
      clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1),
          this.updateProjectionMatrix());
      }
      updateProjectionMatrix() {
        let t = this.near,
          e = (t * Math.tan(Ps * 0.5 * this.fov)) / this.zoom,
          n = 2 * e,
          s = this.aspect * n,
          r = -0.5 * s,
          o = this.view;
        if (this.view !== null && this.view.enabled) {
          let l = o.fullWidth,
            c = o.fullHeight;
          ((r += (o.offsetX * s) / l),
            (e -= (o.offsetY * n) / c),
            (s *= o.width / l),
            (n *= o.height / c));
        }
        let a = this.filmOffset;
        (a !== 0 && (r += (t * a) / this.getFilmWidth()),
          this.projectionMatrix.makePerspective(
            r,
            r + s,
            e,
            e - n,
            t,
            this.far,
            this.coordinateSystem,
            this.reversedDepth,
          ),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          (e.object.fov = this.fov),
          (e.object.zoom = this.zoom),
          (e.object.near = this.near),
          (e.object.far = this.far),
          (e.object.focus = this.focus),
          (e.object.aspect = this.aspect),
          this.view !== null && (e.object.view = Object.assign({}, this.view)),
          (e.object.filmGauge = this.filmGauge),
          (e.object.filmOffset = this.filmOffset),
          e
        );
      }
    },
    Vi = -90,
    Gi = 1,
    Qi = class extends Re {
      constructor(t, e, n) {
        (super(),
          (this.type = "CubeCamera"),
          (this.renderTarget = n),
          (this.coordinateSystem = null),
          (this.activeMipmapLevel = 0));
        let s = new we(Vi, Gi, t, e);
        ((s.layers = this.layers), this.add(s));
        let r = new we(Vi, Gi, t, e);
        ((r.layers = this.layers), this.add(r));
        let o = new we(Vi, Gi, t, e);
        ((o.layers = this.layers), this.add(o));
        let a = new we(Vi, Gi, t, e);
        ((a.layers = this.layers), this.add(a));
        let l = new we(Vi, Gi, t, e);
        ((l.layers = this.layers), this.add(l));
        let c = new we(Vi, Gi, t, e);
        ((c.layers = this.layers), this.add(c));
      }
      updateCoordinateSystem() {
        let t = this.coordinateSystem,
          e = this.children.concat(),
          [n, s, r, o, a, l] = e;
        for (let c of e) this.remove(c);
        if (t === dn)
          (n.up.set(0, 1, 0),
            n.lookAt(1, 0, 0),
            s.up.set(0, 1, 0),
            s.lookAt(-1, 0, 0),
            r.up.set(0, 0, -1),
            r.lookAt(0, 1, 0),
            o.up.set(0, 0, 1),
            o.lookAt(0, -1, 0),
            a.up.set(0, 1, 0),
            a.lookAt(0, 0, 1),
            l.up.set(0, 1, 0),
            l.lookAt(0, 0, -1));
        else if (t === Fs)
          (n.up.set(0, -1, 0),
            n.lookAt(-1, 0, 0),
            s.up.set(0, -1, 0),
            s.lookAt(1, 0, 0),
            r.up.set(0, 0, 1),
            r.lookAt(0, 1, 0),
            o.up.set(0, 0, -1),
            o.lookAt(0, -1, 0),
            a.up.set(0, -1, 0),
            a.lookAt(0, 0, 1),
            l.up.set(0, -1, 0),
            l.lookAt(0, 0, -1));
        else
          throw new Error(
            "THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " +
              t,
          );
        for (let c of e) (this.add(c), c.updateMatrixWorld());
      }
      update(t, e) {
        this.parent === null && this.updateMatrixWorld();
        let { renderTarget: n, activeMipmapLevel: s } = this;
        this.coordinateSystem !== t.coordinateSystem &&
          ((this.coordinateSystem = t.coordinateSystem),
          this.updateCoordinateSystem());
        let [r, o, a, l, c, h] = this.children,
          u = t.getRenderTarget(),
          d = t.getActiveCubeFace(),
          p = t.getActiveMipmapLevel(),
          g = t.xr.enabled;
        t.xr.enabled = !1;
        let v = n.texture.generateMipmaps;
        ((n.texture.generateMipmaps = !1),
          t.setRenderTarget(n, 0, s),
          t.render(e, r),
          t.setRenderTarget(n, 1, s),
          t.render(e, o),
          t.setRenderTarget(n, 2, s),
          t.render(e, a),
          t.setRenderTarget(n, 3, s),
          t.render(e, l),
          t.setRenderTarget(n, 4, s),
          t.render(e, c),
          (n.texture.generateMipmaps = v),
          t.setRenderTarget(n, 5, s),
          t.render(e, h),
          t.setRenderTarget(u, d, p),
          (t.xr.enabled = g),
          (n.texture.needsPMREMUpdate = !0));
      }
    },
    ks = class extends Ge {
      constructor(t = [], e = Si, n, s, r, o, a, l, c, h) {
        (super(t, e, n, s, r, o, a, l, c, h),
          (this.isCubeTexture = !0),
          (this.flipY = !1));
      }
      get images() {
        return this.image;
      }
      set images(t) {
        this.image = t;
      }
    },
    ts = class extends Le {
      constructor(t = 1, e = {}) {
        (super(t, t, e), (this.isWebGLCubeRenderTarget = !0));
        let n = { width: t, height: t, depth: 1 },
          s = [n, n, n, n, n, n];
        ((this.texture = new ks(s)),
          this._setTextureOptions(e),
          (this.texture.isRenderTargetTexture = !0));
      }
      fromEquirectangularTexture(t, e) {
        ((this.texture.type = e.type),
          (this.texture.colorSpace = e.colorSpace),
          (this.texture.generateMipmaps = e.generateMipmaps),
          (this.texture.minFilter = e.minFilter),
          (this.texture.magFilter = e.magFilter));
        let n = {
            uniforms: { tEquirect: { value: null } },
            vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
            fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
          },
          s = new On(5, 5, 5),
          r = new oe({
            name: "CubemapFromEquirect",
            uniforms: Ei(n.uniforms),
            vertexShader: n.vertexShader,
            fragmentShader: n.fragmentShader,
            side: Ce,
            blending: Qe,
          });
        r.uniforms.tEquirect.value = e;
        let o = new re(s, r),
          a = e.minFilter;
        return (
          e.minFilter === bn && (e.minFilter = Ae),
          new Qi(1, 10, this).update(t, o),
          (e.minFilter = a),
          o.geometry.dispose(),
          o.material.dispose(),
          this
        );
      }
      clear(t, e = !0, n = !0, s = !0) {
        let r = t.getRenderTarget();
        for (let o = 0; o < 6; o++)
          (t.setRenderTarget(this, o), t.clear(e, n, s));
        t.setRenderTarget(r);
      }
    },
    Ke = class extends Re {
      constructor() {
        (super(), (this.isGroup = !0), (this.type = "Group"));
      }
    },
    cd = { type: "move" },
    es = class {
      constructor() {
        ((this._targetRay = null), (this._grip = null), (this._hand = null));
      }
      getHandSpace() {
        return (
          this._hand === null &&
            ((this._hand = new Ke()),
            (this._hand.matrixAutoUpdate = !1),
            (this._hand.visible = !1),
            (this._hand.joints = {}),
            (this._hand.inputState = { pinching: !1 })),
          this._hand
        );
      }
      getTargetRaySpace() {
        return (
          this._targetRay === null &&
            ((this._targetRay = new Ke()),
            (this._targetRay.matrixAutoUpdate = !1),
            (this._targetRay.visible = !1),
            (this._targetRay.hasLinearVelocity = !1),
            (this._targetRay.linearVelocity = new C()),
            (this._targetRay.hasAngularVelocity = !1),
            (this._targetRay.angularVelocity = new C())),
          this._targetRay
        );
      }
      getGripSpace() {
        return (
          this._grip === null &&
            ((this._grip = new Ke()),
            (this._grip.matrixAutoUpdate = !1),
            (this._grip.visible = !1),
            (this._grip.hasLinearVelocity = !1),
            (this._grip.linearVelocity = new C()),
            (this._grip.hasAngularVelocity = !1),
            (this._grip.angularVelocity = new C())),
          this._grip
        );
      }
      dispatchEvent(t) {
        return (
          this._targetRay !== null && this._targetRay.dispatchEvent(t),
          this._grip !== null && this._grip.dispatchEvent(t),
          this._hand !== null && this._hand.dispatchEvent(t),
          this
        );
      }
      connect(t) {
        if (t && t.hand) {
          let e = this._hand;
          if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
        }
        return (this.dispatchEvent({ type: "connected", data: t }), this);
      }
      disconnect(t) {
        return (
          this.dispatchEvent({ type: "disconnected", data: t }),
          this._targetRay !== null && (this._targetRay.visible = !1),
          this._grip !== null && (this._grip.visible = !1),
          this._hand !== null && (this._hand.visible = !1),
          this
        );
      }
      update(t, e, n) {
        let s = null,
          r = null,
          o = null,
          a = this._targetRay,
          l = this._grip,
          c = this._hand;
        if (t && e.session.visibilityState !== "visible-blurred") {
          if (c && t.hand) {
            o = !0;
            for (let v of t.hand.values()) {
              let m = e.getJointPose(v, n),
                f = this._getHandJoint(c, v);
              (m !== null &&
                (f.matrix.fromArray(m.transform.matrix),
                f.matrix.decompose(f.position, f.rotation, f.scale),
                (f.matrixWorldNeedsUpdate = !0),
                (f.jointRadius = m.radius)),
                (f.visible = m !== null));
            }
            let h = c.joints["index-finger-tip"],
              u = c.joints["thumb-tip"],
              d = h.position.distanceTo(u.position),
              p = 0.02,
              g = 0.005;
            c.inputState.pinching && d > p + g
              ? ((c.inputState.pinching = !1),
                this.dispatchEvent({
                  type: "pinchend",
                  handedness: t.handedness,
                  target: this,
                }))
              : !c.inputState.pinching &&
                d <= p - g &&
                ((c.inputState.pinching = !0),
                this.dispatchEvent({
                  type: "pinchstart",
                  handedness: t.handedness,
                  target: this,
                }));
          } else
            l !== null &&
              t.gripSpace &&
              ((r = e.getPose(t.gripSpace, n)),
              r !== null &&
                (l.matrix.fromArray(r.transform.matrix),
                l.matrix.decompose(l.position, l.rotation, l.scale),
                (l.matrixWorldNeedsUpdate = !0),
                r.linearVelocity
                  ? ((l.hasLinearVelocity = !0),
                    l.linearVelocity.copy(r.linearVelocity))
                  : (l.hasLinearVelocity = !1),
                r.angularVelocity
                  ? ((l.hasAngularVelocity = !0),
                    l.angularVelocity.copy(r.angularVelocity))
                  : (l.hasAngularVelocity = !1)));
          a !== null &&
            ((s = e.getPose(t.targetRaySpace, n)),
            s === null && r !== null && (s = r),
            s !== null &&
              (a.matrix.fromArray(s.transform.matrix),
              a.matrix.decompose(a.position, a.rotation, a.scale),
              (a.matrixWorldNeedsUpdate = !0),
              s.linearVelocity
                ? ((a.hasLinearVelocity = !0),
                  a.linearVelocity.copy(s.linearVelocity))
                : (a.hasLinearVelocity = !1),
              s.angularVelocity
                ? ((a.hasAngularVelocity = !0),
                  a.angularVelocity.copy(s.angularVelocity))
                : (a.hasAngularVelocity = !1),
              this.dispatchEvent(cd)));
        }
        return (
          a !== null && (a.visible = s !== null),
          l !== null && (l.visible = r !== null),
          c !== null && (c.visible = o !== null),
          this
        );
      }
      _getHandJoint(t, e) {
        if (t.joints[e.jointName] === void 0) {
          let n = new Ke();
          ((n.matrixAutoUpdate = !1),
            (n.visible = !1),
            (t.joints[e.jointName] = n),
            t.add(n));
        }
        return t.joints[e.jointName];
      }
    };
  var gi = class extends Re {
    constructor() {
      (super(),
        (this.isScene = !0),
        (this.type = "Scene"),
        (this.background = null),
        (this.environment = null),
        (this.fog = null),
        (this.backgroundBlurriness = 0),
        (this.backgroundIntensity = 1),
        (this.backgroundRotation = new fn()),
        (this.environmentIntensity = 1),
        (this.environmentRotation = new fn()),
        (this.overrideMaterial = null),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(
            new CustomEvent("observe", { detail: this }),
          ));
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        t.background !== null && (this.background = t.background.clone()),
        t.environment !== null && (this.environment = t.environment.clone()),
        t.fog !== null && (this.fog = t.fog.clone()),
        (this.backgroundBlurriness = t.backgroundBlurriness),
        (this.backgroundIntensity = t.backgroundIntensity),
        this.backgroundRotation.copy(t.backgroundRotation),
        (this.environmentIntensity = t.environmentIntensity),
        this.environmentRotation.copy(t.environmentRotation),
        t.overrideMaterial !== null &&
          (this.overrideMaterial = t.overrideMaterial.clone()),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        this
      );
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        this.fog !== null && (e.object.fog = this.fog.toJSON()),
        this.backgroundBlurriness > 0 &&
          (e.object.backgroundBlurriness = this.backgroundBlurriness),
        this.backgroundIntensity !== 1 &&
          (e.object.backgroundIntensity = this.backgroundIntensity),
        (e.object.backgroundRotation = this.backgroundRotation.toArray()),
        this.environmentIntensity !== 1 &&
          (e.object.environmentIntensity = this.environmentIntensity),
        (e.object.environmentRotation = this.environmentRotation.toArray()),
        e
      );
    }
  };
  var _i = class extends Ge {
    constructor(t = null, e = 1, n = 1, s, r, o, a, l, c = ye, h = ye, u, d) {
      (super(null, o, a, l, c, h, s, r, u, d),
        (this.isDataTexture = !0),
        (this.image = { data: t, width: e, height: n }),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1));
    }
  };
  var ns = class extends pe {
      constructor(t, e, n, s = 1) {
        (super(t, e, n),
          (this.isInstancedBufferAttribute = !0),
          (this.meshPerAttribute = s));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.meshPerAttribute = t.meshPerAttribute),
          this
        );
      }
      toJSON() {
        let t = super.toJSON();
        return (
          (t.meshPerAttribute = this.meshPerAttribute),
          (t.isInstancedBufferAttribute = !0),
          t
        );
      }
    },
    Wi = new qt(),
    Ic = new qt(),
    Cr = [],
    Pc = new Mn(),
    hd = new qt(),
    Rs = new re(),
    Cs = new Un(),
    $n = class extends re {
      constructor(t, e, n) {
        (super(t, e),
          (this.isInstancedMesh = !0),
          (this.instanceMatrix = new ns(new Float32Array(n * 16), 16)),
          (this.instanceColor = null),
          (this.morphTexture = null),
          (this.count = n),
          (this.boundingBox = null),
          (this.boundingSphere = null));
        for (let s = 0; s < n; s++) this.setMatrixAt(s, hd);
      }
      computeBoundingBox() {
        let t = this.geometry,
          e = this.count;
        (this.boundingBox === null && (this.boundingBox = new Mn()),
          t.boundingBox === null && t.computeBoundingBox(),
          this.boundingBox.makeEmpty());
        for (let n = 0; n < e; n++)
          (this.getMatrixAt(n, Wi),
            Pc.copy(t.boundingBox).applyMatrix4(Wi),
            this.boundingBox.union(Pc));
      }
      computeBoundingSphere() {
        let t = this.geometry,
          e = this.count;
        (this.boundingSphere === null && (this.boundingSphere = new Un()),
          t.boundingSphere === null && t.computeBoundingSphere(),
          this.boundingSphere.makeEmpty());
        for (let n = 0; n < e; n++)
          (this.getMatrixAt(n, Wi),
            Cs.copy(t.boundingSphere).applyMatrix4(Wi),
            this.boundingSphere.union(Cs));
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          this.instanceMatrix.copy(t.instanceMatrix),
          t.morphTexture !== null &&
            (this.morphTexture = t.morphTexture.clone()),
          t.instanceColor !== null &&
            (this.instanceColor = t.instanceColor.clone()),
          (this.count = t.count),
          t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()),
          t.boundingSphere !== null &&
            (this.boundingSphere = t.boundingSphere.clone()),
          this
        );
      }
      getColorAt(t, e) {
        e.fromArray(this.instanceColor.array, t * 3);
      }
      getMatrixAt(t, e) {
        e.fromArray(this.instanceMatrix.array, t * 16);
      }
      getMorphAt(t, e) {
        let n = e.morphTargetInfluences,
          s = this.morphTexture.source.data.data,
          r = n.length + 1,
          o = t * r + 1;
        for (let a = 0; a < n.length; a++) n[a] = s[o + a];
      }
      raycast(t, e) {
        let n = this.matrixWorld,
          s = this.count;
        if (
          ((Rs.geometry = this.geometry),
          (Rs.material = this.material),
          Rs.material !== void 0 &&
            (this.boundingSphere === null && this.computeBoundingSphere(),
            Cs.copy(this.boundingSphere),
            Cs.applyMatrix4(n),
            t.ray.intersectsSphere(Cs) !== !1))
        )
          for (let r = 0; r < s; r++) {
            (this.getMatrixAt(r, Wi),
              Ic.multiplyMatrices(n, Wi),
              (Rs.matrixWorld = Ic),
              Rs.raycast(t, Cr));
            for (let o = 0, a = Cr.length; o < a; o++) {
              let l = Cr[o];
              ((l.instanceId = r), (l.object = this), e.push(l));
            }
            Cr.length = 0;
          }
      }
      setColorAt(t, e) {
        (this.instanceColor === null &&
          (this.instanceColor = new ns(
            new Float32Array(this.instanceMatrix.count * 3).fill(1),
            3,
          )),
          e.toArray(this.instanceColor.array, t * 3));
      }
      setMatrixAt(t, e) {
        e.toArray(this.instanceMatrix.array, t * 16);
      }
      setMorphAt(t, e) {
        let n = e.morphTargetInfluences,
          s = n.length + 1;
        this.morphTexture === null &&
          (this.morphTexture = new _i(
            new Float32Array(s * this.count),
            s,
            this.count,
            go,
            We,
          ));
        let r = this.morphTexture.source.data.data,
          o = 0;
        for (let c = 0; c < n.length; c++) o += n[c];
        let a = this.geometry.morphTargetsRelative ? 1 : 1 - o,
          l = s * t;
        ((r[l] = a), r.set(n, l + 1));
      }
      updateMorphTargets() {}
      dispose() {
        (this.dispatchEvent({ type: "dispose" }),
          this.morphTexture !== null &&
            (this.morphTexture.dispose(), (this.morphTexture = null)));
      }
    },
    Na = new C(),
    ud = new C(),
    dd = new Ut(),
    an = class {
      constructor(t = new C(1, 0, 0), e = 0) {
        ((this.isPlane = !0), (this.normal = t), (this.constant = e));
      }
      set(t, e) {
        return (this.normal.copy(t), (this.constant = e), this);
      }
      setComponents(t, e, n, s) {
        return (this.normal.set(t, e, n), (this.constant = s), this);
      }
      setFromNormalAndCoplanarPoint(t, e) {
        return (
          this.normal.copy(t),
          (this.constant = -e.dot(this.normal)),
          this
        );
      }
      setFromCoplanarPoints(t, e, n) {
        let s = Na.subVectors(n, e).cross(ud.subVectors(t, e)).normalize();
        return (this.setFromNormalAndCoplanarPoint(s, t), this);
      }
      copy(t) {
        return (this.normal.copy(t.normal), (this.constant = t.constant), this);
      }
      normalize() {
        let t = 1 / this.normal.length();
        return (this.normal.multiplyScalar(t), (this.constant *= t), this);
      }
      negate() {
        return ((this.constant *= -1), this.normal.negate(), this);
      }
      distanceToPoint(t) {
        return this.normal.dot(t) + this.constant;
      }
      distanceToSphere(t) {
        return this.distanceToPoint(t.center) - t.radius;
      }
      projectPoint(t, e) {
        return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
      }
      intersectLine(t, e) {
        let n = t.delta(Na),
          s = this.normal.dot(n);
        if (s === 0)
          return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
        let r = -(t.start.dot(this.normal) + this.constant) / s;
        return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
      }
      intersectsLine(t) {
        let e = this.distanceToPoint(t.start),
          n = this.distanceToPoint(t.end);
        return (e < 0 && n > 0) || (n < 0 && e > 0);
      }
      intersectsBox(t) {
        return t.intersectsPlane(this);
      }
      intersectsSphere(t) {
        return t.intersectsPlane(this);
      }
      coplanarPoint(t) {
        return t.copy(this.normal).multiplyScalar(-this.constant);
      }
      applyMatrix4(t, e) {
        let n = e || dd.getNormalMatrix(t),
          s = this.coplanarPoint(Na).applyMatrix4(t),
          r = this.normal.applyMatrix3(n).normalize();
        return ((this.constant = -s.dot(r)), this);
      }
      translate(t) {
        return ((this.constant -= t.dot(this.normal)), this);
      }
      equals(t) {
        return t.normal.equals(this.normal) && t.constant === this.constant;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    },
    ui = new Un(),
    fd = new ct(0.5, 0.5),
    Ir = new C(),
    is = class {
      constructor(
        t = new an(),
        e = new an(),
        n = new an(),
        s = new an(),
        r = new an(),
        o = new an(),
      ) {
        this.planes = [t, e, n, s, r, o];
      }
      set(t, e, n, s, r, o) {
        let a = this.planes;
        return (
          a[0].copy(t),
          a[1].copy(e),
          a[2].copy(n),
          a[3].copy(s),
          a[4].copy(r),
          a[5].copy(o),
          this
        );
      }
      copy(t) {
        let e = this.planes;
        for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
        return this;
      }
      setFromProjectionMatrix(t, e = dn, n = !1) {
        let s = this.planes,
          r = t.elements,
          o = r[0],
          a = r[1],
          l = r[2],
          c = r[3],
          h = r[4],
          u = r[5],
          d = r[6],
          p = r[7],
          g = r[8],
          v = r[9],
          m = r[10],
          f = r[11],
          T = r[12],
          b = r[13],
          S = r[14],
          R = r[15];
        if (
          (s[0].setComponents(c - o, p - h, f - g, R - T).normalize(),
          s[1].setComponents(c + o, p + h, f + g, R + T).normalize(),
          s[2].setComponents(c + a, p + u, f + v, R + b).normalize(),
          s[3].setComponents(c - a, p - u, f - v, R - b).normalize(),
          n)
        )
          (s[4].setComponents(l, d, m, S).normalize(),
            s[5].setComponents(c - l, p - d, f - m, R - S).normalize());
        else if (
          (s[4].setComponents(c - l, p - d, f - m, R - S).normalize(), e === dn)
        )
          s[5].setComponents(c + l, p + d, f + m, R + S).normalize();
        else if (e === Fs) s[5].setComponents(l, d, m, S).normalize();
        else
          throw new Error(
            "THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " +
              e,
          );
        return this;
      }
      intersectsObject(t) {
        if (t.boundingSphere !== void 0)
          (t.boundingSphere === null && t.computeBoundingSphere(),
            ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld));
        else {
          let e = t.geometry;
          (e.boundingSphere === null && e.computeBoundingSphere(),
            ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld));
        }
        return this.intersectsSphere(ui);
      }
      intersectsSprite(t) {
        ui.center.set(0, 0, 0);
        let e = fd.distanceTo(t.center);
        return (
          (ui.radius = 0.7071067811865476 + e),
          ui.applyMatrix4(t.matrixWorld),
          this.intersectsSphere(ui)
        );
      }
      intersectsSphere(t) {
        let e = this.planes,
          n = t.center,
          s = -t.radius;
        for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < s) return !1;
        return !0;
      }
      intersectsBox(t) {
        let e = this.planes;
        for (let n = 0; n < 6; n++) {
          let s = e[n];
          if (
            ((Ir.x = s.normal.x > 0 ? t.max.x : t.min.x),
            (Ir.y = s.normal.y > 0 ? t.max.y : t.min.y),
            (Ir.z = s.normal.z > 0 ? t.max.z : t.min.z),
            s.distanceToPoint(Ir) < 0)
          )
            return !1;
        }
        return !0;
      }
      containsPoint(t) {
        let e = this.planes;
        for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return !1;
        return !0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    };
  var Vr = class extends Fn {
      constructor(t) {
        (super(),
          (this.isPointsMaterial = !0),
          (this.type = "PointsMaterial"),
          (this.color = new wt(16777215)),
          (this.map = null),
          (this.alphaMap = null),
          (this.size = 1),
          (this.sizeAttenuation = !0),
          (this.fog = !0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          this.color.copy(t.color),
          (this.map = t.map),
          (this.alphaMap = t.alphaMap),
          (this.size = t.size),
          (this.sizeAttenuation = t.sizeAttenuation),
          (this.fog = t.fog),
          this
        );
      }
    },
    Dc = new qt(),
    Wa = new Zn(),
    Pr = new Un(),
    Dr = new C(),
    ss = class extends Re {
      constructor(t = new ge(), e = new Vr()) {
        (super(),
          (this.isPoints = !0),
          (this.type = "Points"),
          (this.geometry = t),
          (this.material = e),
          (this.morphTargetDictionary = void 0),
          (this.morphTargetInfluences = void 0),
          this.updateMorphTargets());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.material = Array.isArray(t.material)
            ? t.material.slice()
            : t.material),
          (this.geometry = t.geometry),
          this
        );
      }
      raycast(t, e) {
        let n = this.geometry,
          s = this.matrixWorld,
          r = t.params.Points.threshold,
          o = n.drawRange;
        if (
          (n.boundingSphere === null && n.computeBoundingSphere(),
          Pr.copy(n.boundingSphere),
          Pr.applyMatrix4(s),
          (Pr.radius += r),
          t.ray.intersectsSphere(Pr) === !1)
        )
          return;
        (Dc.copy(s).invert(), Wa.copy(t.ray).applyMatrix4(Dc));
        let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
          l = a * a,
          c = n.index,
          u = n.attributes.position;
        if (c !== null) {
          let d = Math.max(0, o.start),
            p = Math.min(c.count, o.start + o.count);
          for (let g = d, v = p; g < v; g++) {
            let m = c.getX(g);
            (Dr.fromBufferAttribute(u, m), Lc(Dr, m, l, s, t, e, this));
          }
        } else {
          let d = Math.max(0, o.start),
            p = Math.min(u.count, o.start + o.count);
          for (let g = d, v = p; g < v; g++)
            (Dr.fromBufferAttribute(u, g), Lc(Dr, g, l, s, t, e, this));
        }
      }
      updateMorphTargets() {
        let e = this.geometry.morphAttributes,
          n = Object.keys(e);
        if (n.length > 0) {
          let s = e[n[0]];
          if (s !== void 0) {
            ((this.morphTargetInfluences = []),
              (this.morphTargetDictionary = {}));
            for (let r = 0, o = s.length; r < o; r++) {
              let a = s[r].name || String(r);
              (this.morphTargetInfluences.push(0),
                (this.morphTargetDictionary[a] = r));
            }
          }
        }
      }
    };
  function Lc(i, t, e, n, s, r, o) {
    let a = Wa.distanceSqToPoint(i);
    if (a < e) {
      let l = new C();
      (Wa.closestPointToPoint(i, l), l.applyMatrix4(n));
      let c = s.ray.origin.distanceTo(l);
      if (c < s.near || c > s.far) return;
      r.push({
        distance: c,
        distanceToRay: Math.sqrt(a),
        point: l,
        index: t,
        face: null,
        faceIndex: null,
        barycoord: null,
        object: o,
      });
    }
  }
  var Vs = class extends Ge {
      constructor(t, e, n = ei, s, r, o, a = ye, l = ye, c, h = Zi, u = 1) {
        if (h !== Zi && h !== hs)
          throw new Error(
            "DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat",
          );
        let d = { width: t, height: e, depth: u };
        (super(d, s, r, o, a, l, h, n, c),
          (this.isDepthTexture = !0),
          (this.flipY = !1),
          (this.generateMipmaps = !1),
          (this.compareFunction = null));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.source = new Ji(Object.assign({}, t.image))),
          (this.compareFunction = t.compareFunction),
          this
        );
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          this.compareFunction !== null &&
            (e.compareFunction = this.compareFunction),
          e
        );
      }
    },
    Gs = class extends Ge {
      constructor(t = null) {
        (super(), (this.sourceTexture = t), (this.isExternalTexture = !0));
      }
      copy(t) {
        return (super.copy(t), (this.sourceTexture = t.sourceTexture), this);
      }
    };
  var rs = class i extends ge {
      constructor(
        t = 1,
        e = 1,
        n = 1,
        s = 32,
        r = 1,
        o = !1,
        a = 0,
        l = Math.PI * 2,
      ) {
        (super(),
          (this.type = "CylinderGeometry"),
          (this.parameters = {
            radiusTop: t,
            radiusBottom: e,
            height: n,
            radialSegments: s,
            heightSegments: r,
            openEnded: o,
            thetaStart: a,
            thetaLength: l,
          }));
        let c = this;
        ((s = Math.floor(s)), (r = Math.floor(r)));
        let h = [],
          u = [],
          d = [],
          p = [],
          g = 0,
          v = [],
          m = n / 2,
          f = 0;
        (T(),
          o === !1 && (t > 0 && b(!0), e > 0 && b(!1)),
          this.setIndex(h),
          this.setAttribute("position", new ee(u, 3)),
          this.setAttribute("normal", new ee(d, 3)),
          this.setAttribute("uv", new ee(p, 2)));
        function T() {
          let S = new C(),
            R = new C(),
            w = 0,
            I = (e - t) / n;
          for (let L = 0; L <= r; L++) {
            let M = [],
              y = L / r,
              P = y * (e - t) + t;
            for (let O = 0; O <= s; O++) {
              let H = O / s,
                G = H * l + a,
                q = Math.sin(G),
                W = Math.cos(G);
              ((R.x = P * q),
                (R.y = -y * n + m),
                (R.z = P * W),
                u.push(R.x, R.y, R.z),
                S.set(q, I, W).normalize(),
                d.push(S.x, S.y, S.z),
                p.push(H, 1 - y),
                M.push(g++));
            }
            v.push(M);
          }
          for (let L = 0; L < s; L++)
            for (let M = 0; M < r; M++) {
              let y = v[M][L],
                P = v[M + 1][L],
                O = v[M + 1][L + 1],
                H = v[M][L + 1];
              ((t > 0 || M !== 0) && (h.push(y, P, H), (w += 3)),
                (e > 0 || M !== r - 1) && (h.push(P, O, H), (w += 3)));
            }
          (c.addGroup(f, w, 0), (f += w));
        }
        function b(S) {
          let R = g,
            w = new ct(),
            I = new C(),
            L = 0,
            M = S === !0 ? t : e,
            y = S === !0 ? 1 : -1;
          for (let O = 1; O <= s; O++)
            (u.push(0, m * y, 0), d.push(0, y, 0), p.push(0.5, 0.5), g++);
          let P = g;
          for (let O = 0; O <= s; O++) {
            let G = (O / s) * l + a,
              q = Math.cos(G),
              W = Math.sin(G);
            ((I.x = M * W),
              (I.y = m * y),
              (I.z = M * q),
              u.push(I.x, I.y, I.z),
              d.push(0, y, 0),
              (w.x = q * 0.5 + 0.5),
              (w.y = W * 0.5 * y + 0.5),
              p.push(w.x, w.y),
              g++);
          }
          for (let O = 0; O < s; O++) {
            let H = R + O,
              G = P + O;
            (S === !0 ? h.push(G, G + 1, H) : h.push(G + 1, G, H), (L += 3));
          }
          (c.addGroup(f, L, S === !0 ? 1 : 2), (f += L));
        }
      }
      copy(t) {
        return (
          super.copy(t),
          (this.parameters = Object.assign({}, t.parameters)),
          this
        );
      }
      static fromJSON(t) {
        return new i(
          t.radiusTop,
          t.radiusBottom,
          t.height,
          t.radialSegments,
          t.heightSegments,
          t.openEnded,
          t.thetaStart,
          t.thetaLength,
        );
      }
    },
    Ws = class i extends rs {
      constructor(t = 1, e = 1, n = 32, s = 1, r = !1, o = 0, a = Math.PI * 2) {
        (super(0, t, e, n, s, r, o, a),
          (this.type = "ConeGeometry"),
          (this.parameters = {
            radius: t,
            height: e,
            radialSegments: n,
            heightSegments: s,
            openEnded: r,
            thetaStart: o,
            thetaLength: a,
          }));
      }
      static fromJSON(t) {
        return new i(
          t.radius,
          t.height,
          t.radialSegments,
          t.heightSegments,
          t.openEnded,
          t.thetaStart,
          t.thetaLength,
        );
      }
    };
  var Xs = class i extends ge {
    constructor(
      t = [new ct(0, -0.5), new ct(0.5, 0), new ct(0, 0.5)],
      e = 12,
      n = 0,
      s = Math.PI * 2,
    ) {
      (super(),
        (this.type = "LatheGeometry"),
        (this.parameters = {
          points: t,
          segments: e,
          phiStart: n,
          phiLength: s,
        }),
        (e = Math.floor(e)),
        (s = Bt(s, 0, Math.PI * 2)));
      let r = [],
        o = [],
        a = [],
        l = [],
        c = [],
        h = 1 / e,
        u = new C(),
        d = new ct(),
        p = new C(),
        g = new C(),
        v = new C(),
        m = 0,
        f = 0;
      for (let T = 0; T <= t.length - 1; T++)
        switch (T) {
          case 0:
            ((m = t[T + 1].x - t[T].x),
              (f = t[T + 1].y - t[T].y),
              (p.x = f * 1),
              (p.y = -m),
              (p.z = f * 0),
              v.copy(p),
              p.normalize(),
              l.push(p.x, p.y, p.z));
            break;
          case t.length - 1:
            l.push(v.x, v.y, v.z);
            break;
          default:
            ((m = t[T + 1].x - t[T].x),
              (f = t[T + 1].y - t[T].y),
              (p.x = f * 1),
              (p.y = -m),
              (p.z = f * 0),
              g.copy(p),
              (p.x += v.x),
              (p.y += v.y),
              (p.z += v.z),
              p.normalize(),
              l.push(p.x, p.y, p.z),
              v.copy(g));
        }
      for (let T = 0; T <= e; T++) {
        let b = n + T * h * s,
          S = Math.sin(b),
          R = Math.cos(b);
        for (let w = 0; w <= t.length - 1; w++) {
          ((u.x = t[w].x * S),
            (u.y = t[w].y),
            (u.z = t[w].x * R),
            o.push(u.x, u.y, u.z),
            (d.x = T / e),
            (d.y = w / (t.length - 1)),
            a.push(d.x, d.y));
          let I = l[3 * w + 0] * S,
            L = l[3 * w + 1],
            M = l[3 * w + 0] * R;
          c.push(I, L, M);
        }
      }
      for (let T = 0; T < e; T++)
        for (let b = 0; b < t.length - 1; b++) {
          let S = b + T * t.length,
            R = S,
            w = S + t.length,
            I = S + t.length + 1,
            L = S + 1;
          (r.push(R, w, L), r.push(I, L, w));
        }
      (this.setIndex(r),
        this.setAttribute("position", new ee(o, 3)),
        this.setAttribute("uv", new ee(a, 2)),
        this.setAttribute("normal", new ee(c, 3)));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.parameters = Object.assign({}, t.parameters)),
        this
      );
    }
    static fromJSON(t) {
      return new i(t.points, t.segments, t.phiStart, t.phiLength);
    }
  };
  var Kn = class i extends ge {
    constructor(t = 1, e = 1, n = 1, s = 1) {
      (super(),
        (this.type = "PlaneGeometry"),
        (this.parameters = {
          width: t,
          height: e,
          widthSegments: n,
          heightSegments: s,
        }));
      let r = t / 2,
        o = e / 2,
        a = Math.floor(n),
        l = Math.floor(s),
        c = a + 1,
        h = l + 1,
        u = t / a,
        d = e / l,
        p = [],
        g = [],
        v = [],
        m = [];
      for (let f = 0; f < h; f++) {
        let T = f * d - o;
        for (let b = 0; b < c; b++) {
          let S = b * u - r;
          (g.push(S, -T, 0), v.push(0, 0, 1), m.push(b / a), m.push(1 - f / l));
        }
      }
      for (let f = 0; f < l; f++)
        for (let T = 0; T < a; T++) {
          let b = T + c * f,
            S = T + c * (f + 1),
            R = T + 1 + c * (f + 1),
            w = T + 1 + c * f;
          (p.push(b, S, w), p.push(S, R, w));
        }
      (this.setIndex(p),
        this.setAttribute("position", new ee(g, 3)),
        this.setAttribute("normal", new ee(v, 3)),
        this.setAttribute("uv", new ee(m, 2)));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.parameters = Object.assign({}, t.parameters)),
        this
      );
    }
    static fromJSON(t) {
      return new i(t.width, t.height, t.widthSegments, t.heightSegments);
    }
  };
  var vi = class i extends ge {
    constructor(
      t = 1,
      e = 32,
      n = 16,
      s = 0,
      r = Math.PI * 2,
      o = 0,
      a = Math.PI,
    ) {
      (super(),
        (this.type = "SphereGeometry"),
        (this.parameters = {
          radius: t,
          widthSegments: e,
          heightSegments: n,
          phiStart: s,
          phiLength: r,
          thetaStart: o,
          thetaLength: a,
        }),
        (e = Math.max(3, Math.floor(e))),
        (n = Math.max(2, Math.floor(n))));
      let l = Math.min(o + a, Math.PI),
        c = 0,
        h = [],
        u = new C(),
        d = new C(),
        p = [],
        g = [],
        v = [],
        m = [];
      for (let f = 0; f <= n; f++) {
        let T = [],
          b = f / n,
          S = 0;
        f === 0 && o === 0
          ? (S = 0.5 / e)
          : f === n && l === Math.PI && (S = -0.5 / e);
        for (let R = 0; R <= e; R++) {
          let w = R / e;
          ((u.x = -t * Math.cos(s + w * r) * Math.sin(o + b * a)),
            (u.y = t * Math.cos(o + b * a)),
            (u.z = t * Math.sin(s + w * r) * Math.sin(o + b * a)),
            g.push(u.x, u.y, u.z),
            d.copy(u).normalize(),
            v.push(d.x, d.y, d.z),
            m.push(w + S, 1 - b),
            T.push(c++));
        }
        h.push(T);
      }
      for (let f = 0; f < n; f++)
        for (let T = 0; T < e; T++) {
          let b = h[f][T + 1],
            S = h[f][T],
            R = h[f + 1][T],
            w = h[f + 1][T + 1];
          ((f !== 0 || o > 0) && p.push(b, S, w),
            (f !== n - 1 || l < Math.PI) && p.push(S, R, w));
        }
      (this.setIndex(p),
        this.setAttribute("position", new ee(g, 3)),
        this.setAttribute("normal", new ee(v, 3)),
        this.setAttribute("uv", new ee(m, 2)));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.parameters = Object.assign({}, t.parameters)),
        this
      );
    }
    static fromJSON(t) {
      return new i(
        t.radius,
        t.widthSegments,
        t.heightSegments,
        t.phiStart,
        t.phiLength,
        t.thetaStart,
        t.thetaLength,
      );
    }
  };
  var xi = class extends Fn {
    constructor(t) {
      (super(),
        (this.isMeshStandardMaterial = !0),
        (this.type = "MeshStandardMaterial"),
        (this.defines = { STANDARD: "" }),
        (this.color = new wt(16777215)),
        (this.roughness = 1),
        (this.metalness = 0),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.emissive = new wt(0)),
        (this.emissiveIntensity = 1),
        (this.emissiveMap = null),
        (this.bumpMap = null),
        (this.bumpScale = 1),
        (this.normalMap = null),
        (this.normalMapType = ll),
        (this.normalScale = new ct(1, 1)),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.roughnessMap = null),
        (this.metalnessMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new fn()),
        (this.envMapIntensity = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.flatShading = !1),
        (this.fog = !0),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.defines = { STANDARD: "" }),
        this.color.copy(t.color),
        (this.roughness = t.roughness),
        (this.metalness = t.metalness),
        (this.map = t.map),
        (this.lightMap = t.lightMap),
        (this.lightMapIntensity = t.lightMapIntensity),
        (this.aoMap = t.aoMap),
        (this.aoMapIntensity = t.aoMapIntensity),
        this.emissive.copy(t.emissive),
        (this.emissiveMap = t.emissiveMap),
        (this.emissiveIntensity = t.emissiveIntensity),
        (this.bumpMap = t.bumpMap),
        (this.bumpScale = t.bumpScale),
        (this.normalMap = t.normalMap),
        (this.normalMapType = t.normalMapType),
        this.normalScale.copy(t.normalScale),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        (this.roughnessMap = t.roughnessMap),
        (this.metalnessMap = t.metalnessMap),
        (this.alphaMap = t.alphaMap),
        (this.envMap = t.envMap),
        this.envMapRotation.copy(t.envMapRotation),
        (this.envMapIntensity = t.envMapIntensity),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.wireframeLinecap = t.wireframeLinecap),
        (this.wireframeLinejoin = t.wireframeLinejoin),
        (this.flatShading = t.flatShading),
        (this.fog = t.fog),
        this
      );
    }
  };
  var Gr = class extends Fn {
      constructor(t) {
        (super(),
          (this.isMeshDepthMaterial = !0),
          (this.type = "MeshDepthMaterial"),
          (this.depthPacking = gh),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          (this.wireframe = !1),
          (this.wireframeLinewidth = 1),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.depthPacking = t.depthPacking),
          (this.map = t.map),
          (this.alphaMap = t.alphaMap),
          (this.displacementMap = t.displacementMap),
          (this.displacementScale = t.displacementScale),
          (this.displacementBias = t.displacementBias),
          (this.wireframe = t.wireframe),
          (this.wireframeLinewidth = t.wireframeLinewidth),
          this
        );
      }
    },
    Wr = class extends Fn {
      constructor(t) {
        (super(),
          (this.isMeshDistanceMaterial = !0),
          (this.type = "MeshDistanceMaterial"),
          (this.map = null),
          (this.alphaMap = null),
          (this.displacementMap = null),
          (this.displacementScale = 1),
          (this.displacementBias = 0),
          this.setValues(t));
      }
      copy(t) {
        return (
          super.copy(t),
          (this.map = t.map),
          (this.alphaMap = t.alphaMap),
          (this.displacementMap = t.displacementMap),
          (this.displacementScale = t.displacementScale),
          (this.displacementBias = t.displacementBias),
          this
        );
      }
    };
  function Lr(i, t) {
    return !i || i.constructor === t
      ? i
      : typeof t.BYTES_PER_ELEMENT == "number"
        ? new t(i)
        : Array.prototype.slice.call(i);
  }
  function pd(i) {
    return ArrayBuffer.isView(i) && !(i instanceof DataView);
  }
  var yi = class {
      constructor(t, e, n, s) {
        ((this.parameterPositions = t),
          (this._cachedIndex = 0),
          (this.resultBuffer = s !== void 0 ? s : new e.constructor(n)),
          (this.sampleValues = e),
          (this.valueSize = n),
          (this.settings = null),
          (this.DefaultSettings_ = {}));
      }
      evaluate(t) {
        let e = this.parameterPositions,
          n = this._cachedIndex,
          s = e[n],
          r = e[n - 1];
        n: {
          t: {
            let o;
            e: {
              i: if (!(t < s)) {
                for (let a = n + 2; ;) {
                  if (s === void 0) {
                    if (t < r) break i;
                    return (
                      (n = e.length),
                      (this._cachedIndex = n),
                      this.copySampleValue_(n - 1)
                    );
                  }
                  if (n === a) break;
                  if (((r = s), (s = e[++n]), t < s)) break t;
                }
                o = e.length;
                break e;
              }
              if (!(t >= r)) {
                let a = e[1];
                t < a && ((n = 2), (r = a));
                for (let l = n - 2; ;) {
                  if (r === void 0)
                    return ((this._cachedIndex = 0), this.copySampleValue_(0));
                  if (n === l) break;
                  if (((s = r), (r = e[--n - 1]), t >= r)) break t;
                }
                ((o = n), (n = 0));
                break e;
              }
              break n;
            }
            for (; n < o;) {
              let a = (n + o) >>> 1;
              t < e[a] ? (o = a) : (n = a + 1);
            }
            if (((s = e[n]), (r = e[n - 1]), r === void 0))
              return ((this._cachedIndex = 0), this.copySampleValue_(0));
            if (s === void 0)
              return (
                (n = e.length),
                (this._cachedIndex = n),
                this.copySampleValue_(n - 1)
              );
          }
          ((this._cachedIndex = n), this.intervalChanged_(n, r, s));
        }
        return this.interpolate_(n, r, t, s);
      }
      getSettings_() {
        return this.settings || this.DefaultSettings_;
      }
      copySampleValue_(t) {
        let e = this.resultBuffer,
          n = this.sampleValues,
          s = this.valueSize,
          r = t * s;
        for (let o = 0; o !== s; ++o) e[o] = n[r + o];
        return e;
      }
      interpolate_() {
        throw new Error("call to abstract method");
      }
      intervalChanged_() {}
    },
    Xr = class extends yi {
      constructor(t, e, n, s) {
        (super(t, e, n, s),
          (this._weightPrev = -0),
          (this._offsetPrev = -0),
          (this._weightNext = -0),
          (this._offsetNext = -0),
          (this.DefaultSettings_ = { endingStart: za, endingEnd: za }));
      }
      intervalChanged_(t, e, n) {
        let s = this.parameterPositions,
          r = t - 2,
          o = t + 1,
          a = s[r],
          l = s[o];
        if (a === void 0)
          switch (this.getSettings_().endingStart) {
            case Ha:
              ((r = t), (a = 2 * e - n));
              break;
            case ka:
              ((r = s.length - 2), (a = e + s[r] - s[r + 1]));
              break;
            default:
              ((r = t), (a = n));
          }
        if (l === void 0)
          switch (this.getSettings_().endingEnd) {
            case Ha:
              ((o = t), (l = 2 * n - e));
              break;
            case ka:
              ((o = 1), (l = n + s[1] - s[0]));
              break;
            default:
              ((o = t - 1), (l = e));
          }
        let c = (n - e) * 0.5,
          h = this.valueSize;
        ((this._weightPrev = c / (e - a)),
          (this._weightNext = c / (l - n)),
          (this._offsetPrev = r * h),
          (this._offsetNext = o * h));
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          o = this.sampleValues,
          a = this.valueSize,
          l = t * a,
          c = l - a,
          h = this._offsetPrev,
          u = this._offsetNext,
          d = this._weightPrev,
          p = this._weightNext,
          g = (n - e) / (s - e),
          v = g * g,
          m = v * g,
          f = -d * m + 2 * d * v - d * g,
          T = (1 + d) * m + (-1.5 - 2 * d) * v + (-0.5 + d) * g + 1,
          b = (-1 - p) * m + (1.5 + p) * v + 0.5 * g,
          S = p * m - p * v;
        for (let R = 0; R !== a; ++R)
          r[R] = f * o[h + R] + T * o[c + R] + b * o[l + R] + S * o[u + R];
        return r;
      }
    },
    qr = class extends yi {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          o = this.sampleValues,
          a = this.valueSize,
          l = t * a,
          c = l - a,
          h = (n - e) / (s - e),
          u = 1 - h;
        for (let d = 0; d !== a; ++d) r[d] = o[c + d] * u + o[l + d] * h;
        return r;
      }
    },
    Yr = class extends yi {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      interpolate_(t) {
        return this.copySampleValue_(t - 1);
      }
    },
    Je = class {
      constructor(t, e, n, s) {
        if (t === void 0)
          throw new Error("THREE.KeyframeTrack: track name is undefined");
        if (e === void 0 || e.length === 0)
          throw new Error(
            "THREE.KeyframeTrack: no keyframes in track named " + t,
          );
        ((this.name = t),
          (this.times = Lr(e, this.TimeBufferType)),
          (this.values = Lr(n, this.ValueBufferType)),
          this.setInterpolation(s || this.DefaultInterpolation));
      }
      static toJSON(t) {
        let e = t.constructor,
          n;
        if (e.toJSON !== this.toJSON) n = e.toJSON(t);
        else {
          n = {
            name: t.name,
            times: Lr(t.times, Array),
            values: Lr(t.values, Array),
          };
          let s = t.getInterpolation();
          s !== t.DefaultInterpolation && (n.interpolation = s);
        }
        return ((n.type = t.ValueTypeName), n);
      }
      InterpolantFactoryMethodDiscrete(t) {
        return new Yr(this.times, this.values, this.getValueSize(), t);
      }
      InterpolantFactoryMethodLinear(t) {
        return new qr(this.times, this.values, this.getValueSize(), t);
      }
      InterpolantFactoryMethodSmooth(t) {
        return new Xr(this.times, this.values, this.getValueSize(), t);
      }
      setInterpolation(t) {
        let e;
        switch (t) {
          case Ls:
            e = this.InterpolantFactoryMethodDiscrete;
            break;
          case Br:
            e = this.InterpolantFactoryMethodLinear;
            break;
          case Ur:
            e = this.InterpolantFactoryMethodSmooth;
            break;
        }
        if (e === void 0) {
          let n =
            "unsupported interpolation for " +
            this.ValueTypeName +
            " keyframe track named " +
            this.name;
          if (this.createInterpolant === void 0)
            if (t !== this.DefaultInterpolation)
              this.setInterpolation(this.DefaultInterpolation);
            else throw new Error(n);
          return (console.warn("THREE.KeyframeTrack:", n), this);
        }
        return ((this.createInterpolant = e), this);
      }
      getInterpolation() {
        switch (this.createInterpolant) {
          case this.InterpolantFactoryMethodDiscrete:
            return Ls;
          case this.InterpolantFactoryMethodLinear:
            return Br;
          case this.InterpolantFactoryMethodSmooth:
            return Ur;
        }
      }
      getValueSize() {
        return this.values.length / this.times.length;
      }
      shift(t) {
        if (t !== 0) {
          let e = this.times;
          for (let n = 0, s = e.length; n !== s; ++n) e[n] += t;
        }
        return this;
      }
      scale(t) {
        if (t !== 1) {
          let e = this.times;
          for (let n = 0, s = e.length; n !== s; ++n) e[n] *= t;
        }
        return this;
      }
      trim(t, e) {
        let n = this.times,
          s = n.length,
          r = 0,
          o = s - 1;
        for (; r !== s && n[r] < t;) ++r;
        for (; o !== -1 && n[o] > e;) --o;
        if ((++o, r !== 0 || o !== s)) {
          r >= o && ((o = Math.max(o, 1)), (r = o - 1));
          let a = this.getValueSize();
          ((this.times = n.slice(r, o)),
            (this.values = this.values.slice(r * a, o * a)));
        }
        return this;
      }
      validate() {
        let t = !0,
          e = this.getValueSize();
        e - Math.floor(e) !== 0 &&
          (console.error(
            "THREE.KeyframeTrack: Invalid value size in track.",
            this,
          ),
          (t = !1));
        let n = this.times,
          s = this.values,
          r = n.length;
        r === 0 &&
          (console.error("THREE.KeyframeTrack: Track is empty.", this),
          (t = !1));
        let o = null;
        for (let a = 0; a !== r; a++) {
          let l = n[a];
          if (typeof l == "number" && isNaN(l)) {
            (console.error(
              "THREE.KeyframeTrack: Time is not a valid number.",
              this,
              a,
              l,
            ),
              (t = !1));
            break;
          }
          if (o !== null && o > l) {
            (console.error(
              "THREE.KeyframeTrack: Out of order keys.",
              this,
              a,
              l,
              o,
            ),
              (t = !1));
            break;
          }
          o = l;
        }
        if (s !== void 0 && pd(s))
          for (let a = 0, l = s.length; a !== l; ++a) {
            let c = s[a];
            if (isNaN(c)) {
              (console.error(
                "THREE.KeyframeTrack: Value is not a valid number.",
                this,
                a,
                c,
              ),
                (t = !1));
              break;
            }
          }
        return t;
      }
      optimize() {
        let t = this.times.slice(),
          e = this.values.slice(),
          n = this.getValueSize(),
          s = this.getInterpolation() === Ur,
          r = t.length - 1,
          o = 1;
        for (let a = 1; a < r; ++a) {
          let l = !1,
            c = t[a],
            h = t[a + 1];
          if (c !== h && (a !== 1 || c !== t[0]))
            if (s) l = !0;
            else {
              let u = a * n,
                d = u - n,
                p = u + n;
              for (let g = 0; g !== n; ++g) {
                let v = e[u + g];
                if (v !== e[d + g] || v !== e[p + g]) {
                  l = !0;
                  break;
                }
              }
            }
          if (l) {
            if (a !== o) {
              t[o] = t[a];
              let u = a * n,
                d = o * n;
              for (let p = 0; p !== n; ++p) e[d + p] = e[u + p];
            }
            ++o;
          }
        }
        if (r > 0) {
          t[o] = t[r];
          for (let a = r * n, l = o * n, c = 0; c !== n; ++c)
            e[l + c] = e[a + c];
          ++o;
        }
        return (
          o !== t.length
            ? ((this.times = t.slice(0, o)), (this.values = e.slice(0, o * n)))
            : ((this.times = t), (this.values = e)),
          this
        );
      }
      clone() {
        let t = this.times.slice(),
          e = this.values.slice(),
          n = this.constructor,
          s = new n(this.name, t, e);
        return ((s.createInterpolant = this.createInterpolant), s);
      }
    };
  Je.prototype.ValueTypeName = "";
  Je.prototype.TimeBufferType = Float32Array;
  Je.prototype.ValueBufferType = Float32Array;
  Je.prototype.DefaultInterpolation = Br;
  var Jn = class extends Je {
    constructor(t, e, n) {
      super(t, e, n);
    }
  };
  Jn.prototype.ValueTypeName = "bool";
  Jn.prototype.ValueBufferType = Array;
  Jn.prototype.DefaultInterpolation = Ls;
  Jn.prototype.InterpolantFactoryMethodLinear = void 0;
  Jn.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Zr = class extends Je {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
  };
  Zr.prototype.ValueTypeName = "color";
  var $r = class extends Je {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
  };
  $r.prototype.ValueTypeName = "number";
  var Kr = class extends yi {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      interpolate_(t, e, n, s) {
        let r = this.resultBuffer,
          o = this.sampleValues,
          a = this.valueSize,
          l = (n - e) / (s - e),
          c = t * a;
        for (let h = c + a; c !== h; c += 4)
          Ve.slerpFlat(r, 0, o, c - a, o, c, l);
        return r;
      }
    },
    qs = class extends Je {
      constructor(t, e, n, s) {
        super(t, e, n, s);
      }
      InterpolantFactoryMethodLinear(t) {
        return new Kr(this.times, this.values, this.getValueSize(), t);
      }
    };
  qs.prototype.ValueTypeName = "quaternion";
  qs.prototype.InterpolantFactoryMethodSmooth = void 0;
  var jn = class extends Je {
    constructor(t, e, n) {
      super(t, e, n);
    }
  };
  jn.prototype.ValueTypeName = "string";
  jn.prototype.ValueBufferType = Array;
  jn.prototype.DefaultInterpolation = Ls;
  jn.prototype.InterpolantFactoryMethodLinear = void 0;
  jn.prototype.InterpolantFactoryMethodSmooth = void 0;
  var Jr = class extends Je {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
  };
  Jr.prototype.ValueTypeName = "vector";
  var jr = class {
      constructor(t, e, n) {
        let s = this,
          r = !1,
          o = 0,
          a = 0,
          l,
          c = [];
        ((this.onStart = void 0),
          (this.onLoad = t),
          (this.onProgress = e),
          (this.onError = n),
          (this.abortController = new AbortController()),
          (this.itemStart = function (h) {
            (a++,
              r === !1 && s.onStart !== void 0 && s.onStart(h, o, a),
              (r = !0));
          }),
          (this.itemEnd = function (h) {
            (o++,
              s.onProgress !== void 0 && s.onProgress(h, o, a),
              o === a && ((r = !1), s.onLoad !== void 0 && s.onLoad()));
          }),
          (this.itemError = function (h) {
            s.onError !== void 0 && s.onError(h);
          }),
          (this.resolveURL = function (h) {
            return l ? l(h) : h;
          }),
          (this.setURLModifier = function (h) {
            return ((l = h), this);
          }),
          (this.addHandler = function (h, u) {
            return (c.push(h, u), this);
          }),
          (this.removeHandler = function (h) {
            let u = c.indexOf(h);
            return (u !== -1 && c.splice(u, 2), this);
          }),
          (this.getHandler = function (h) {
            for (let u = 0, d = c.length; u < d; u += 2) {
              let p = c[u],
                g = c[u + 1];
              if ((p.global && (p.lastIndex = 0), p.test(h))) return g;
            }
            return null;
          }),
          (this.abort = function () {
            return (
              this.abortController.abort(),
              (this.abortController = new AbortController()),
              this
            );
          }));
      }
    },
    Ch = new jr(),
    Qr = class {
      constructor(t) {
        ((this.manager = t !== void 0 ? t : Ch),
          (this.crossOrigin = "anonymous"),
          (this.withCredentials = !1),
          (this.path = ""),
          (this.resourcePath = ""),
          (this.requestHeader = {}));
      }
      load() {}
      loadAsync(t, e) {
        let n = this;
        return new Promise(function (s, r) {
          n.load(t, s, e, r);
        });
      }
      parse() {}
      setCrossOrigin(t) {
        return ((this.crossOrigin = t), this);
      }
      setWithCredentials(t) {
        return ((this.withCredentials = t), this);
      }
      setPath(t) {
        return ((this.path = t), this);
      }
      setResourcePath(t) {
        return ((this.resourcePath = t), this);
      }
      setRequestHeader(t) {
        return ((this.requestHeader = t), this);
      }
      abort() {
        return this;
      }
    };
  Qr.DEFAULT_MATERIAL_NAME = "__DEFAULT";
  var os = class extends Re {
      constructor(t, e = 1) {
        (super(),
          (this.isLight = !0),
          (this.type = "Light"),
          (this.color = new wt(t)),
          (this.intensity = e));
      }
      dispose() {}
      copy(t, e) {
        return (
          super.copy(t, e),
          this.color.copy(t.color),
          (this.intensity = t.intensity),
          this
        );
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          (e.object.color = this.color.getHex()),
          (e.object.intensity = this.intensity),
          this.groundColor !== void 0 &&
            (e.object.groundColor = this.groundColor.getHex()),
          this.distance !== void 0 && (e.object.distance = this.distance),
          this.angle !== void 0 && (e.object.angle = this.angle),
          this.decay !== void 0 && (e.object.decay = this.decay),
          this.penumbra !== void 0 && (e.object.penumbra = this.penumbra),
          this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()),
          this.target !== void 0 && (e.object.target = this.target.uuid),
          e
        );
      }
    },
    Ys = class extends os {
      constructor(t, e, n) {
        (super(t, n),
          (this.isHemisphereLight = !0),
          (this.type = "HemisphereLight"),
          this.position.copy(Re.DEFAULT_UP),
          this.updateMatrix(),
          (this.groundColor = new wt(e)));
      }
      copy(t, e) {
        return (super.copy(t, e), this.groundColor.copy(t.groundColor), this);
      }
    },
    Oa = new qt(),
    Uc = new C(),
    Fc = new C(),
    to = class {
      constructor(t) {
        ((this.camera = t),
          (this.intensity = 1),
          (this.bias = 0),
          (this.normalBias = 0),
          (this.radius = 1),
          (this.blurSamples = 8),
          (this.mapSize = new ct(512, 512)),
          (this.mapType = tn),
          (this.map = null),
          (this.mapPass = null),
          (this.matrix = new qt()),
          (this.autoUpdate = !0),
          (this.needsUpdate = !1),
          (this._frustum = new is()),
          (this._frameExtents = new ct(1, 1)),
          (this._viewportCount = 1),
          (this._viewports = [new Yt(0, 0, 1, 1)]));
      }
      getViewportCount() {
        return this._viewportCount;
      }
      getFrustum() {
        return this._frustum;
      }
      updateMatrices(t) {
        let e = this.camera,
          n = this.matrix;
        (Uc.setFromMatrixPosition(t.matrixWorld),
          e.position.copy(Uc),
          Fc.setFromMatrixPosition(t.target.matrixWorld),
          e.lookAt(Fc),
          e.updateMatrixWorld(),
          Oa.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
          this._frustum.setFromProjectionMatrix(
            Oa,
            e.coordinateSystem,
            e.reversedDepth,
          ),
          e.reversedDepth
            ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1)
            : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
          n.multiply(Oa));
      }
      getViewport(t) {
        return this._viewports[t];
      }
      getFrameExtents() {
        return this._frameExtents;
      }
      dispose() {
        (this.map && this.map.dispose(),
          this.mapPass && this.mapPass.dispose());
      }
      copy(t) {
        return (
          (this.camera = t.camera.clone()),
          (this.intensity = t.intensity),
          (this.bias = t.bias),
          (this.radius = t.radius),
          (this.autoUpdate = t.autoUpdate),
          (this.needsUpdate = t.needsUpdate),
          (this.normalBias = t.normalBias),
          (this.blurSamples = t.blurSamples),
          this.mapSize.copy(t.mapSize),
          this
        );
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        let t = {};
        return (
          this.intensity !== 1 && (t.intensity = this.intensity),
          this.bias !== 0 && (t.bias = this.bias),
          this.normalBias !== 0 && (t.normalBias = this.normalBias),
          this.radius !== 1 && (t.radius = this.radius),
          (this.mapSize.x !== 512 || this.mapSize.y !== 512) &&
            (t.mapSize = this.mapSize.toArray()),
          (t.camera = this.camera.toJSON(!1).object),
          delete t.camera.matrix,
          t
        );
      }
    };
  var Nc = new qt(),
    Is = new C(),
    Ba = new C(),
    Xa = class extends to {
      constructor() {
        (super(new we(90, 1, 0.5, 500)),
          (this.isPointLightShadow = !0),
          (this._frameExtents = new ct(4, 2)),
          (this._viewportCount = 6),
          (this._viewports = [
            new Yt(2, 1, 1, 1),
            new Yt(0, 1, 1, 1),
            new Yt(3, 1, 1, 1),
            new Yt(1, 1, 1, 1),
            new Yt(3, 0, 1, 1),
            new Yt(1, 0, 1, 1),
          ]),
          (this._cubeDirections = [
            new C(1, 0, 0),
            new C(-1, 0, 0),
            new C(0, 0, 1),
            new C(0, 0, -1),
            new C(0, 1, 0),
            new C(0, -1, 0),
          ]),
          (this._cubeUps = [
            new C(0, 1, 0),
            new C(0, 1, 0),
            new C(0, 1, 0),
            new C(0, 1, 0),
            new C(0, 0, 1),
            new C(0, 0, -1),
          ]));
      }
      updateMatrices(t, e = 0) {
        let n = this.camera,
          s = this.matrix,
          r = t.distance || n.far;
        (r !== n.far && ((n.far = r), n.updateProjectionMatrix()),
          Is.setFromMatrixPosition(t.matrixWorld),
          n.position.copy(Is),
          Ba.copy(n.position),
          Ba.add(this._cubeDirections[e]),
          n.up.copy(this._cubeUps[e]),
          n.lookAt(Ba),
          n.updateMatrixWorld(),
          s.makeTranslation(-Is.x, -Is.y, -Is.z),
          Nc.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse),
          this._frustum.setFromProjectionMatrix(
            Nc,
            n.coordinateSystem,
            n.reversedDepth,
          ));
      }
    },
    Zs = class extends os {
      constructor(t, e, n = 0, s = 2) {
        (super(t, e),
          (this.isPointLight = !0),
          (this.type = "PointLight"),
          (this.distance = n),
          (this.decay = s),
          (this.shadow = new Xa()));
      }
      get power() {
        return this.intensity * 4 * Math.PI;
      }
      set power(t) {
        this.intensity = t / (4 * Math.PI);
      }
      dispose() {
        this.shadow.dispose();
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.distance = t.distance),
          (this.decay = t.decay),
          (this.shadow = t.shadow.clone()),
          this
        );
      }
    },
    Bn = class extends Hs {
      constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
        (super(),
          (this.isOrthographicCamera = !0),
          (this.type = "OrthographicCamera"),
          (this.zoom = 1),
          (this.view = null),
          (this.left = t),
          (this.right = e),
          (this.top = n),
          (this.bottom = s),
          (this.near = r),
          (this.far = o),
          this.updateProjectionMatrix());
      }
      copy(t, e) {
        return (
          super.copy(t, e),
          (this.left = t.left),
          (this.right = t.right),
          (this.top = t.top),
          (this.bottom = t.bottom),
          (this.near = t.near),
          (this.far = t.far),
          (this.zoom = t.zoom),
          (this.view = t.view === null ? null : Object.assign({}, t.view)),
          this
        );
      }
      setViewOffset(t, e, n, s, r, o) {
        (this.view === null &&
          (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1,
          }),
          (this.view.enabled = !0),
          (this.view.fullWidth = t),
          (this.view.fullHeight = e),
          (this.view.offsetX = n),
          (this.view.offsetY = s),
          (this.view.width = r),
          (this.view.height = o),
          this.updateProjectionMatrix());
      }
      clearViewOffset() {
        (this.view !== null && (this.view.enabled = !1),
          this.updateProjectionMatrix());
      }
      updateProjectionMatrix() {
        let t = (this.right - this.left) / (2 * this.zoom),
          e = (this.top - this.bottom) / (2 * this.zoom),
          n = (this.right + this.left) / 2,
          s = (this.top + this.bottom) / 2,
          r = n - t,
          o = n + t,
          a = s + e,
          l = s - e;
        if (this.view !== null && this.view.enabled) {
          let c = (this.right - this.left) / this.view.fullWidth / this.zoom,
            h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
          ((r += c * this.view.offsetX),
            (o = r + c * this.view.width),
            (a -= h * this.view.offsetY),
            (l = a - h * this.view.height));
        }
        (this.projectionMatrix.makeOrthographic(
          r,
          o,
          a,
          l,
          this.near,
          this.far,
          this.coordinateSystem,
          this.reversedDepth,
        ),
          this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
      }
      toJSON(t) {
        let e = super.toJSON(t);
        return (
          (e.object.zoom = this.zoom),
          (e.object.left = this.left),
          (e.object.right = this.right),
          (e.object.top = this.top),
          (e.object.bottom = this.bottom),
          (e.object.near = this.near),
          (e.object.far = this.far),
          this.view !== null && (e.object.view = Object.assign({}, this.view)),
          e
        );
      }
    },
    qa = class extends to {
      constructor() {
        (super(new Bn(-5, 5, 5, -5, 0.5, 500)),
          (this.isDirectionalLightShadow = !0));
      }
    },
    Mi = class extends os {
      constructor(t, e) {
        (super(t, e),
          (this.isDirectionalLight = !0),
          (this.type = "DirectionalLight"),
          this.position.copy(Re.DEFAULT_UP),
          this.updateMatrix(),
          (this.target = new Re()),
          (this.shadow = new qa()));
      }
      dispose() {
        this.shadow.dispose();
      }
      copy(t) {
        return (
          super.copy(t),
          (this.target = t.target.clone()),
          (this.shadow = t.shadow.clone()),
          this
        );
      }
    };
  var $s = class extends ge {
    constructor() {
      (super(),
        (this.isInstancedBufferGeometry = !0),
        (this.type = "InstancedBufferGeometry"),
        (this.instanceCount = 1 / 0));
    }
    copy(t) {
      return (super.copy(t), (this.instanceCount = t.instanceCount), this);
    }
    toJSON() {
      let t = super.toJSON();
      return (
        (t.instanceCount = this.instanceCount),
        (t.isInstancedBufferGeometry = !0),
        t
      );
    }
  };
  var eo = class extends we {
      constructor(t = []) {
        (super(),
          (this.isArrayCamera = !0),
          (this.isMultiViewCamera = !1),
          (this.cameras = t));
      }
    },
    Ks = class {
      constructor(t = !0) {
        ((this.autoStart = t),
          (this.startTime = 0),
          (this.oldTime = 0),
          (this.elapsedTime = 0),
          (this.running = !1));
      }
      start() {
        ((this.startTime = performance.now()),
          (this.oldTime = this.startTime),
          (this.elapsedTime = 0),
          (this.running = !0));
      }
      stop() {
        (this.getElapsedTime(), (this.running = !1), (this.autoStart = !1));
      }
      getElapsedTime() {
        return (this.getDelta(), this.elapsedTime);
      }
      getDelta() {
        let t = 0;
        if (this.autoStart && !this.running) return (this.start(), 0);
        if (this.running) {
          let e = performance.now();
          ((t = (e - this.oldTime) / 1e3),
            (this.oldTime = e),
            (this.elapsedTime += t));
        }
        return t;
      }
    };
  var pl = "\\[\\]\\.:\\/",
    md = new RegExp("[" + pl + "]", "g"),
    ml = "[^" + pl + "]",
    gd = "[^" + pl.replace("\\.", "") + "]",
    _d = /((?:WC+[\/:])*)/.source.replace("WC", ml),
    vd = /(WCOD+)?/.source.replace("WCOD", gd),
    xd = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", ml),
    yd = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", ml),
    Md = new RegExp("^" + _d + vd + xd + yd + "$"),
    Sd = ["material", "materials", "bones", "map"],
    Ya = class {
      constructor(t, e, n) {
        let s = n || se.parseTrackName(e);
        ((this._targetGroup = t), (this._bindings = t.subscribe_(e, s)));
      }
      getValue(t, e) {
        this.bind();
        let n = this._targetGroup.nCachedObjects_,
          s = this._bindings[n];
        s !== void 0 && s.getValue(t, e);
      }
      setValue(t, e) {
        let n = this._bindings;
        for (
          let s = this._targetGroup.nCachedObjects_, r = n.length;
          s !== r;
          ++s
        )
          n[s].setValue(t, e);
      }
      bind() {
        let t = this._bindings;
        for (
          let e = this._targetGroup.nCachedObjects_, n = t.length;
          e !== n;
          ++e
        )
          t[e].bind();
      }
      unbind() {
        let t = this._bindings;
        for (
          let e = this._targetGroup.nCachedObjects_, n = t.length;
          e !== n;
          ++e
        )
          t[e].unbind();
      }
    },
    se = class i {
      constructor(t, e, n) {
        ((this.path = e),
          (this.parsedPath = n || i.parseTrackName(e)),
          (this.node = i.findNode(t, this.parsedPath.nodeName)),
          (this.rootNode = t),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound));
      }
      static create(t, e, n) {
        return t && t.isAnimationObjectGroup
          ? new i.Composite(t, e, n)
          : new i(t, e, n);
      }
      static sanitizeNodeName(t) {
        return t.replace(/\s/g, "_").replace(md, "");
      }
      static parseTrackName(t) {
        let e = Md.exec(t);
        if (e === null)
          throw new Error("PropertyBinding: Cannot parse trackName: " + t);
        let n = {
            nodeName: e[2],
            objectName: e[3],
            objectIndex: e[4],
            propertyName: e[5],
            propertyIndex: e[6],
          },
          s = n.nodeName && n.nodeName.lastIndexOf(".");
        if (s !== void 0 && s !== -1) {
          let r = n.nodeName.substring(s + 1);
          Sd.indexOf(r) !== -1 &&
            ((n.nodeName = n.nodeName.substring(0, s)), (n.objectName = r));
        }
        if (n.propertyName === null || n.propertyName.length === 0)
          throw new Error(
            "PropertyBinding: can not parse propertyName from trackName: " + t,
          );
        return n;
      }
      static findNode(t, e) {
        if (
          e === void 0 ||
          e === "" ||
          e === "." ||
          e === -1 ||
          e === t.name ||
          e === t.uuid
        )
          return t;
        if (t.skeleton) {
          let n = t.skeleton.getBoneByName(e);
          if (n !== void 0) return n;
        }
        if (t.children) {
          let n = function (r) {
              for (let o = 0; o < r.length; o++) {
                let a = r[o];
                if (a.name === e || a.uuid === e) return a;
                let l = n(a.children);
                if (l) return l;
              }
              return null;
            },
            s = n(t.children);
          if (s) return s;
        }
        return null;
      }
      _getValue_unavailable() {}
      _setValue_unavailable() {}
      _getValue_direct(t, e) {
        t[e] = this.targetObject[this.propertyName];
      }
      _getValue_array(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) t[e++] = n[s];
      }
      _getValue_arrayElement(t, e) {
        t[e] = this.resolvedProperty[this.propertyIndex];
      }
      _getValue_toArray(t, e) {
        this.resolvedProperty.toArray(t, e);
      }
      _setValue_direct(t, e) {
        this.targetObject[this.propertyName] = t[e];
      }
      _setValue_direct_setNeedsUpdate(t, e) {
        ((this.targetObject[this.propertyName] = t[e]),
          (this.targetObject.needsUpdate = !0));
      }
      _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
        ((this.targetObject[this.propertyName] = t[e]),
          (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_array(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
      }
      _setValue_array_setNeedsUpdate(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
        this.targetObject.needsUpdate = !0;
      }
      _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
        this.targetObject.matrixWorldNeedsUpdate = !0;
      }
      _setValue_arrayElement(t, e) {
        this.resolvedProperty[this.propertyIndex] = t[e];
      }
      _setValue_arrayElement_setNeedsUpdate(t, e) {
        ((this.resolvedProperty[this.propertyIndex] = t[e]),
          (this.targetObject.needsUpdate = !0));
      }
      _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
        ((this.resolvedProperty[this.propertyIndex] = t[e]),
          (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _setValue_fromArray(t, e) {
        this.resolvedProperty.fromArray(t, e);
      }
      _setValue_fromArray_setNeedsUpdate(t, e) {
        (this.resolvedProperty.fromArray(t, e),
          (this.targetObject.needsUpdate = !0));
      }
      _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
        (this.resolvedProperty.fromArray(t, e),
          (this.targetObject.matrixWorldNeedsUpdate = !0));
      }
      _getValue_unbound(t, e) {
        (this.bind(), this.getValue(t, e));
      }
      _setValue_unbound(t, e) {
        (this.bind(), this.setValue(t, e));
      }
      bind() {
        let t = this.node,
          e = this.parsedPath,
          n = e.objectName,
          s = e.propertyName,
          r = e.propertyIndex;
        if (
          (t || ((t = i.findNode(this.rootNode, e.nodeName)), (this.node = t)),
          (this.getValue = this._getValue_unavailable),
          (this.setValue = this._setValue_unavailable),
          !t)
        ) {
          console.warn(
            "THREE.PropertyBinding: No target node found for track: " +
              this.path +
              ".",
          );
          return;
        }
        if (n) {
          let c = e.objectIndex;
          switch (n) {
            case "materials":
              if (!t.material) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                  this,
                );
                return;
              }
              if (!t.material.materials) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
                  this,
                );
                return;
              }
              t = t.material.materials;
              break;
            case "bones":
              if (!t.skeleton) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",
                  this,
                );
                return;
              }
              t = t.skeleton.bones;
              for (let h = 0; h < t.length; h++)
                if (t[h].name === c) {
                  c = h;
                  break;
                }
              break;
            case "map":
              if ("map" in t) {
                t = t.map;
                break;
              }
              if (!t.material) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material as node does not have a material.",
                  this,
                );
                return;
              }
              if (!t.material.map) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",
                  this,
                );
                return;
              }
              t = t.material.map;
              break;
            default:
              if (t[n] === void 0) {
                console.error(
                  "THREE.PropertyBinding: Can not bind to objectName of node undefined.",
                  this,
                );
                return;
              }
              t = t[n];
          }
          if (c !== void 0) {
            if (t[c] === void 0) {
              console.error(
                "THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
                this,
                t,
              );
              return;
            }
            t = t[c];
          }
        }
        let o = t[s];
        if (o === void 0) {
          let c = e.nodeName;
          console.error(
            "THREE.PropertyBinding: Trying to update property for track: " +
              c +
              "." +
              s +
              " but it wasn't found.",
            t,
          );
          return;
        }
        let a = this.Versioning.None;
        ((this.targetObject = t),
          t.isMaterial === !0
            ? (a = this.Versioning.NeedsUpdate)
            : t.isObject3D === !0 &&
              (a = this.Versioning.MatrixWorldNeedsUpdate));
        let l = this.BindingType.Direct;
        if (r !== void 0) {
          if (s === "morphTargetInfluences") {
            if (!t.geometry) {
              console.error(
                "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
                this,
              );
              return;
            }
            if (!t.geometry.morphAttributes) {
              console.error(
                "THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
                this,
              );
              return;
            }
            t.morphTargetDictionary[r] !== void 0 &&
              (r = t.morphTargetDictionary[r]);
          }
          ((l = this.BindingType.ArrayElement),
            (this.resolvedProperty = o),
            (this.propertyIndex = r));
        } else
          o.fromArray !== void 0 && o.toArray !== void 0
            ? ((l = this.BindingType.HasFromToArray),
              (this.resolvedProperty = o))
            : Array.isArray(o)
              ? ((l = this.BindingType.EntireArray),
                (this.resolvedProperty = o))
              : (this.propertyName = s);
        ((this.getValue = this.GetterByBindingType[l]),
          (this.setValue = this.SetterByBindingTypeAndVersioning[l][a]));
      }
      unbind() {
        ((this.node = null),
          (this.getValue = this._getValue_unbound),
          (this.setValue = this._setValue_unbound));
      }
    };
  se.Composite = Ya;
  se.prototype.BindingType = {
    Direct: 0,
    EntireArray: 1,
    ArrayElement: 2,
    HasFromToArray: 3,
  };
  se.prototype.Versioning = {
    None: 0,
    NeedsUpdate: 1,
    MatrixWorldNeedsUpdate: 2,
  };
  se.prototype.GetterByBindingType = [
    se.prototype._getValue_direct,
    se.prototype._getValue_array,
    se.prototype._getValue_arrayElement,
    se.prototype._getValue_toArray,
  ];
  se.prototype.SetterByBindingTypeAndVersioning = [
    [
      se.prototype._setValue_direct,
      se.prototype._setValue_direct_setNeedsUpdate,
      se.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
    ],
    [
      se.prototype._setValue_array,
      se.prototype._setValue_array_setNeedsUpdate,
      se.prototype._setValue_array_setMatrixWorldNeedsUpdate,
    ],
    [
      se.prototype._setValue_arrayElement,
      se.prototype._setValue_arrayElement_setNeedsUpdate,
      se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
    ],
    [
      se.prototype._setValue_fromArray,
      se.prototype._setValue_fromArray_setNeedsUpdate,
      se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
    ],
  ];
  var d_ = new Float32Array(1);
  var Oc = new qt(),
    Js = class {
      constructor(t, e, n = 0, s = 1 / 0) {
        ((this.ray = new Zn(t, e)),
          (this.near = n),
          (this.far = s),
          (this.camera = null),
          (this.layers = new ji()),
          (this.params = {
            Mesh: {},
            Line: { threshold: 1 },
            LOD: {},
            Points: { threshold: 1 },
            Sprite: {},
          }));
      }
      set(t, e) {
        this.ray.set(t, e);
      }
      setFromCamera(t, e) {
        e.isPerspectiveCamera
          ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld),
            this.ray.direction
              .set(t.x, t.y, 0.5)
              .unproject(e)
              .sub(this.ray.origin)
              .normalize(),
            (this.camera = e))
          : e.isOrthographicCamera
            ? (this.ray.origin
                .set(t.x, t.y, (e.near + e.far) / (e.near - e.far))
                .unproject(e),
              this.ray.direction
                .set(0, 0, -1)
                .transformDirection(e.matrixWorld),
              (this.camera = e))
            : console.error(
                "THREE.Raycaster: Unsupported camera type: " + e.type,
              );
      }
      setFromXRController(t) {
        return (
          Oc.identity().extractRotation(t.matrixWorld),
          this.ray.origin.setFromMatrixPosition(t.matrixWorld),
          this.ray.direction.set(0, 0, -1).applyMatrix4(Oc),
          this
        );
      }
      intersectObject(t, e = !0, n = []) {
        return (Za(t, this, n, e), n.sort(Bc), n);
      }
      intersectObjects(t, e = !0, n = []) {
        for (let s = 0, r = t.length; s < r; s++) Za(t[s], this, n, e);
        return (n.sort(Bc), n);
      }
    };
  function Bc(i, t) {
    return i.distance - t.distance;
  }
  function Za(i, t, e, n) {
    let s = !0;
    if (
      (i.layers.test(t.layers) && i.raycast(t, e) === !1 && (s = !1),
      s === !0 && n === !0)
    ) {
      let r = i.children;
      for (let o = 0, a = r.length; o < a; o++) Za(r[o], t, e, !0);
    }
  }
  var as = class {
    constructor(t = 1, e = 0, n = 0) {
      ((this.radius = t), (this.phi = e), (this.theta = n));
    }
    set(t, e, n) {
      return ((this.radius = t), (this.phi = e), (this.theta = n), this);
    }
    copy(t) {
      return (
        (this.radius = t.radius),
        (this.phi = t.phi),
        (this.theta = t.theta),
        this
      );
    }
    makeSafe() {
      return ((this.phi = Bt(this.phi, 1e-6, Math.PI - 1e-6)), this);
    }
    setFromVector3(t) {
      return this.setFromCartesianCoords(t.x, t.y, t.z);
    }
    setFromCartesianCoords(t, e, n) {
      return (
        (this.radius = Math.sqrt(t * t + e * e + n * n)),
        this.radius === 0
          ? ((this.theta = 0), (this.phi = 0))
          : ((this.theta = Math.atan2(t, n)),
            (this.phi = Math.acos(Bt(e / this.radius, -1, 1)))),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
  var js = class extends yn {
    constructor(t, e = null) {
      (super(),
        (this.object = t),
        (this.domElement = e),
        (this.enabled = !0),
        (this.state = -1),
        (this.keys = {}),
        (this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }),
        (this.touches = { ONE: null, TWO: null }));
    }
    connect(t) {
      if (t === void 0) {
        console.warn("THREE.Controls: connect() now requires an element.");
        return;
      }
      (this.domElement !== null && this.disconnect(), (this.domElement = t));
    }
    disconnect() {}
    dispose() {}
    update() {}
  };
  function gl(i, t, e, n) {
    let s = bd(n);
    switch (e) {
      case rl:
        return i * t;
      case go:
        return ((i * t) / s.components) * s.byteLength;
      case _o:
        return ((i * t) / s.components) * s.byteLength;
      case al:
        return ((i * t * 2) / s.components) * s.byteLength;
      case vo:
        return ((i * t * 2) / s.components) * s.byteLength;
      case ol:
        return ((i * t * 3) / s.components) * s.byteLength;
      case Ue:
        return ((i * t * 4) / s.components) * s.byteLength;
      case xo:
        return ((i * t * 4) / s.components) * s.byteLength;
      case er:
      case nr:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
      case ir:
      case sr:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
      case Mo:
      case bo:
        return (Math.max(i, 16) * Math.max(t, 8)) / 4;
      case yo:
      case So:
        return (Math.max(i, 8) * Math.max(t, 8)) / 2;
      case Eo:
      case To:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
      case wo:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
      case Ao:
        return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
      case Ro:
        return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
      case Co:
        return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
      case Io:
        return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
      case Po:
        return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
      case Do:
        return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
      case Lo:
        return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
      case Uo:
        return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
      case Fo:
        return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
      case No:
        return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
      case Oo:
        return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
      case Bo:
        return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
      case zo:
        return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
      case Ho:
        return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
      case ko:
      case Vo:
      case Go:
        return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
      case Wo:
      case Xo:
        return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
      case qo:
      case Yo:
        return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    }
    throw new Error(`Unable to determine texture byte length for ${e} format.`);
  }
  function bd(i) {
    switch (i) {
      case tn:
      case el:
        return { byteLength: 1, components: 1 };
      case ls:
      case nl:
      case en:
        return { byteLength: 2, components: 1 };
      case po:
      case mo:
        return { byteLength: 2, components: 4 };
      case ei:
      case fo:
      case We:
        return { byteLength: 4, components: 1 };
      case il:
      case sl:
        return { byteLength: 4, components: 3 };
    }
    throw new Error(`Unknown texture type ${i}.`);
  }
  typeof __THREE_DEVTOOLS__ < "u" &&
    __THREE_DEVTOOLS__.dispatchEvent(
      new CustomEvent("register", { detail: { revision: "180" } }),
    );
  typeof window < "u" &&
    (window.__THREE__
      ? console.warn("WARNING: Multiple instances of Three.js being imported.")
      : (window.__THREE__ = "180"));
  function Qh() {
    let i = null,
      t = !1,
      e = null,
      n = null;
    function s(r, o) {
      (e(r, o), (n = i.requestAnimationFrame(s)));
    }
    return {
      start: function () {
        t !== !0 && e !== null && ((n = i.requestAnimationFrame(s)), (t = !0));
      },
      stop: function () {
        (i.cancelAnimationFrame(n), (t = !1));
      },
      setAnimationLoop: function (r) {
        e = r;
      },
      setContext: function (r) {
        i = r;
      },
    };
  }
  function Id(i) {
    let t = new WeakMap();
    function e(a, l) {
      let c = a.array,
        h = a.usage,
        u = c.byteLength,
        d = i.createBuffer();
      (i.bindBuffer(l, d), i.bufferData(l, c, h), a.onUploadCallback());
      let p;
      if (c instanceof Float32Array) p = i.FLOAT;
      else if (typeof Float16Array < "u" && c instanceof Float16Array)
        p = i.HALF_FLOAT;
      else if (c instanceof Uint16Array)
        a.isFloat16BufferAttribute
          ? (p = i.HALF_FLOAT)
          : (p = i.UNSIGNED_SHORT);
      else if (c instanceof Int16Array) p = i.SHORT;
      else if (c instanceof Uint32Array) p = i.UNSIGNED_INT;
      else if (c instanceof Int32Array) p = i.INT;
      else if (c instanceof Int8Array) p = i.BYTE;
      else if (c instanceof Uint8Array) p = i.UNSIGNED_BYTE;
      else if (c instanceof Uint8ClampedArray) p = i.UNSIGNED_BYTE;
      else
        throw new Error(
          "THREE.WebGLAttributes: Unsupported buffer data format: " + c,
        );
      return {
        buffer: d,
        type: p,
        bytesPerElement: c.BYTES_PER_ELEMENT,
        version: a.version,
        size: u,
      };
    }
    function n(a, l, c) {
      let h = l.array,
        u = l.updateRanges;
      if ((i.bindBuffer(c, a), u.length === 0)) i.bufferSubData(c, 0, h);
      else {
        u.sort((p, g) => p.start - g.start);
        let d = 0;
        for (let p = 1; p < u.length; p++) {
          let g = u[d],
            v = u[p];
          v.start <= g.start + g.count + 1
            ? (g.count = Math.max(g.count, v.start + v.count - g.start))
            : (++d, (u[d] = v));
        }
        u.length = d + 1;
        for (let p = 0, g = u.length; p < g; p++) {
          let v = u[p];
          i.bufferSubData(
            c,
            v.start * h.BYTES_PER_ELEMENT,
            h,
            v.start,
            v.count,
          );
        }
        l.clearUpdateRanges();
      }
      l.onUploadCallback();
    }
    function s(a) {
      return (a.isInterleavedBufferAttribute && (a = a.data), t.get(a));
    }
    function r(a) {
      a.isInterleavedBufferAttribute && (a = a.data);
      let l = t.get(a);
      l && (i.deleteBuffer(l.buffer), t.delete(a));
    }
    function o(a, l) {
      if (
        (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute)
      ) {
        let h = t.get(a);
        (!h || h.version < a.version) &&
          t.set(a, {
            buffer: a.buffer,
            type: a.type,
            bytesPerElement: a.elementSize,
            version: a.version,
          });
        return;
      }
      let c = t.get(a);
      if (c === void 0) t.set(a, e(a, l));
      else if (c.version < a.version) {
        if (c.size !== a.array.byteLength)
          throw new Error(
            "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
          );
        (n(c.buffer, a, l), (c.version = a.version));
      }
    }
    return { get: s, remove: r, update: o };
  }
  var Pd = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
    Dd = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
    Ld = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
    Ud = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    Fd = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
    Nd = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
    Od = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
    Bd = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
    zd = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
    Hd = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
    kd = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
    Vd = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
    Gd = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
    Wd = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
    Xd = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
    qd = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
    Yd = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
    Zd = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
    $d = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
    Kd = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
    Jd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
    jd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
    Qd = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
    tf = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
    ef = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
    nf = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
    sf = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
    rf = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
    of = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
    af = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
    lf = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
    cf = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
    hf = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
    uf = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
    df = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
    ff = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
    pf = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
    mf = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
    gf = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
    _f = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
    vf = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
    xf = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
    yf = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
    Mf = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
    Sf = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
    bf = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
    Ef = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
    Tf = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
    wf = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
    Af = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
    Rf = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
    Cf = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
    If = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
    Pf = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
    Df = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
    Lf = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
    Uf = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
    Ff = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    Nf = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
    Of = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
    Bf = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
    zf = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
    Hf = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
    kf = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
    Vf = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
    Gf = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
    Wf = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
    Xf = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
    qf = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    Yf = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
    Zf = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
    $f = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
    Kf = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
    Jf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    jf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
    Qf = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
    tp = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
    ep = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
    np = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
    ip = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
    sp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
    rp = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
    op = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
    ap = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
    lp = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
    cp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
    hp = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
    up = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
    dp = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
    fp = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
    pp = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
    mp = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
    gp = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
    _p = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
    vp = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
    xp = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
    yp = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
    Mp = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
    Sp = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
    bp = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
    Ep = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
    Tp = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
    wp = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
    Ap = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    Rp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
    Cp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
    Ip = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
    Pp = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
    Dp = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    Lp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    Up = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    Fp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
    Np = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    Op = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
    Bp = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
    zp = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
    Hp = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
    kp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
    Vp = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
    Gp = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    Wp = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    Xp = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
    qp = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Yp = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    Zp = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    $p = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
    Kp = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    Jp = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
    jp = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
    Qp = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    tm = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    em = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
    nm = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    im = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    sm = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
    rm = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
    om = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
    am = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
    lm = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    cm = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
    hm = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
    Ot = {
      alphahash_fragment: Pd,
      alphahash_pars_fragment: Dd,
      alphamap_fragment: Ld,
      alphamap_pars_fragment: Ud,
      alphatest_fragment: Fd,
      alphatest_pars_fragment: Nd,
      aomap_fragment: Od,
      aomap_pars_fragment: Bd,
      batching_pars_vertex: zd,
      batching_vertex: Hd,
      begin_vertex: kd,
      beginnormal_vertex: Vd,
      bsdfs: Gd,
      iridescence_fragment: Wd,
      bumpmap_pars_fragment: Xd,
      clipping_planes_fragment: qd,
      clipping_planes_pars_fragment: Yd,
      clipping_planes_pars_vertex: Zd,
      clipping_planes_vertex: $d,
      color_fragment: Kd,
      color_pars_fragment: Jd,
      color_pars_vertex: jd,
      color_vertex: Qd,
      common: tf,
      cube_uv_reflection_fragment: ef,
      defaultnormal_vertex: nf,
      displacementmap_pars_vertex: sf,
      displacementmap_vertex: rf,
      emissivemap_fragment: of,
      emissivemap_pars_fragment: af,
      colorspace_fragment: lf,
      colorspace_pars_fragment: cf,
      envmap_fragment: hf,
      envmap_common_pars_fragment: uf,
      envmap_pars_fragment: df,
      envmap_pars_vertex: ff,
      envmap_physical_pars_fragment: Ef,
      envmap_vertex: pf,
      fog_vertex: mf,
      fog_pars_vertex: gf,
      fog_fragment: _f,
      fog_pars_fragment: vf,
      gradientmap_pars_fragment: xf,
      lightmap_pars_fragment: yf,
      lights_lambert_fragment: Mf,
      lights_lambert_pars_fragment: Sf,
      lights_pars_begin: bf,
      lights_toon_fragment: Tf,
      lights_toon_pars_fragment: wf,
      lights_phong_fragment: Af,
      lights_phong_pars_fragment: Rf,
      lights_physical_fragment: Cf,
      lights_physical_pars_fragment: If,
      lights_fragment_begin: Pf,
      lights_fragment_maps: Df,
      lights_fragment_end: Lf,
      logdepthbuf_fragment: Uf,
      logdepthbuf_pars_fragment: Ff,
      logdepthbuf_pars_vertex: Nf,
      logdepthbuf_vertex: Of,
      map_fragment: Bf,
      map_pars_fragment: zf,
      map_particle_fragment: Hf,
      map_particle_pars_fragment: kf,
      metalnessmap_fragment: Vf,
      metalnessmap_pars_fragment: Gf,
      morphinstance_vertex: Wf,
      morphcolor_vertex: Xf,
      morphnormal_vertex: qf,
      morphtarget_pars_vertex: Yf,
      morphtarget_vertex: Zf,
      normal_fragment_begin: $f,
      normal_fragment_maps: Kf,
      normal_pars_fragment: Jf,
      normal_pars_vertex: jf,
      normal_vertex: Qf,
      normalmap_pars_fragment: tp,
      clearcoat_normal_fragment_begin: ep,
      clearcoat_normal_fragment_maps: np,
      clearcoat_pars_fragment: ip,
      iridescence_pars_fragment: sp,
      opaque_fragment: rp,
      packing: op,
      premultiplied_alpha_fragment: ap,
      project_vertex: lp,
      dithering_fragment: cp,
      dithering_pars_fragment: hp,
      roughnessmap_fragment: up,
      roughnessmap_pars_fragment: dp,
      shadowmap_pars_fragment: fp,
      shadowmap_pars_vertex: pp,
      shadowmap_vertex: mp,
      shadowmask_pars_fragment: gp,
      skinbase_vertex: _p,
      skinning_pars_vertex: vp,
      skinning_vertex: xp,
      skinnormal_vertex: yp,
      specularmap_fragment: Mp,
      specularmap_pars_fragment: Sp,
      tonemapping_fragment: bp,
      tonemapping_pars_fragment: Ep,
      transmission_fragment: Tp,
      transmission_pars_fragment: wp,
      uv_pars_fragment: Ap,
      uv_pars_vertex: Rp,
      uv_vertex: Cp,
      worldpos_vertex: Ip,
      background_vert: Pp,
      background_frag: Dp,
      backgroundCube_vert: Lp,
      backgroundCube_frag: Up,
      cube_vert: Fp,
      cube_frag: Np,
      depth_vert: Op,
      depth_frag: Bp,
      distanceRGBA_vert: zp,
      distanceRGBA_frag: Hp,
      equirect_vert: kp,
      equirect_frag: Vp,
      linedashed_vert: Gp,
      linedashed_frag: Wp,
      meshbasic_vert: Xp,
      meshbasic_frag: qp,
      meshlambert_vert: Yp,
      meshlambert_frag: Zp,
      meshmatcap_vert: $p,
      meshmatcap_frag: Kp,
      meshnormal_vert: Jp,
      meshnormal_frag: jp,
      meshphong_vert: Qp,
      meshphong_frag: tm,
      meshphysical_vert: em,
      meshphysical_frag: nm,
      meshtoon_vert: im,
      meshtoon_frag: sm,
      points_vert: rm,
      points_frag: om,
      shadow_vert: am,
      shadow_frag: lm,
      sprite_vert: cm,
      sprite_frag: hm,
    },
    st = {
      common: {
        diffuse: { value: new wt(16777215) },
        opacity: { value: 1 },
        map: { value: null },
        mapTransform: { value: new Ut() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new Ut() },
        alphaTest: { value: 0 },
      },
      specularmap: {
        specularMap: { value: null },
        specularMapTransform: { value: new Ut() },
      },
      envmap: {
        envMap: { value: null },
        envMapRotation: { value: new Ut() },
        flipEnvMap: { value: -1 },
        reflectivity: { value: 1 },
        ior: { value: 1.5 },
        refractionRatio: { value: 0.98 },
      },
      aomap: {
        aoMap: { value: null },
        aoMapIntensity: { value: 1 },
        aoMapTransform: { value: new Ut() },
      },
      lightmap: {
        lightMap: { value: null },
        lightMapIntensity: { value: 1 },
        lightMapTransform: { value: new Ut() },
      },
      bumpmap: {
        bumpMap: { value: null },
        bumpMapTransform: { value: new Ut() },
        bumpScale: { value: 1 },
      },
      normalmap: {
        normalMap: { value: null },
        normalMapTransform: { value: new Ut() },
        normalScale: { value: new ct(1, 1) },
      },
      displacementmap: {
        displacementMap: { value: null },
        displacementMapTransform: { value: new Ut() },
        displacementScale: { value: 1 },
        displacementBias: { value: 0 },
      },
      emissivemap: {
        emissiveMap: { value: null },
        emissiveMapTransform: { value: new Ut() },
      },
      metalnessmap: {
        metalnessMap: { value: null },
        metalnessMapTransform: { value: new Ut() },
      },
      roughnessmap: {
        roughnessMap: { value: null },
        roughnessMapTransform: { value: new Ut() },
      },
      gradientmap: { gradientMap: { value: null } },
      fog: {
        fogDensity: { value: 25e-5 },
        fogNear: { value: 1 },
        fogFar: { value: 2e3 },
        fogColor: { value: new wt(16777215) },
      },
      lights: {
        ambientLightColor: { value: [] },
        lightProbe: { value: [] },
        directionalLights: {
          value: [],
          properties: { direction: {}, color: {} },
        },
        directionalLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
          },
        },
        directionalShadowMap: { value: [] },
        directionalShadowMatrix: { value: [] },
        spotLights: {
          value: [],
          properties: {
            color: {},
            position: {},
            direction: {},
            distance: {},
            coneCos: {},
            penumbraCos: {},
            decay: {},
          },
        },
        spotLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
          },
        },
        spotLightMap: { value: [] },
        spotShadowMap: { value: [] },
        spotLightMatrix: { value: [] },
        pointLights: {
          value: [],
          properties: { color: {}, position: {}, decay: {}, distance: {} },
        },
        pointLightShadows: {
          value: [],
          properties: {
            shadowIntensity: 1,
            shadowBias: {},
            shadowNormalBias: {},
            shadowRadius: {},
            shadowMapSize: {},
            shadowCameraNear: {},
            shadowCameraFar: {},
          },
        },
        pointShadowMap: { value: [] },
        pointShadowMatrix: { value: [] },
        hemisphereLights: {
          value: [],
          properties: { direction: {}, skyColor: {}, groundColor: {} },
        },
        rectAreaLights: {
          value: [],
          properties: { color: {}, position: {}, width: {}, height: {} },
        },
        ltc_1: { value: null },
        ltc_2: { value: null },
      },
      points: {
        diffuse: { value: new wt(16777215) },
        opacity: { value: 1 },
        size: { value: 1 },
        scale: { value: 1 },
        map: { value: null },
        alphaMap: { value: null },
        alphaMapTransform: { value: new Ut() },
        alphaTest: { value: 0 },
        uvTransform: { value: new Ut() },
      },
      sprite: {
        diffuse: { value: new wt(16777215) },
        opacity: { value: 1 },
        center: { value: new ct(0.5, 0.5) },
        rotation: { value: 0 },
        map: { value: null },
        mapTransform: { value: new Ut() },
        alphaMap: { value: null },
        alphaMapTransform: { value: new Ut() },
        alphaTest: { value: 0 },
      },
    },
    En = {
      basic: {
        uniforms: Fe([
          st.common,
          st.specularmap,
          st.envmap,
          st.aomap,
          st.lightmap,
          st.fog,
        ]),
        vertexShader: Ot.meshbasic_vert,
        fragmentShader: Ot.meshbasic_frag,
      },
      lambert: {
        uniforms: Fe([
          st.common,
          st.specularmap,
          st.envmap,
          st.aomap,
          st.lightmap,
          st.emissivemap,
          st.bumpmap,
          st.normalmap,
          st.displacementmap,
          st.fog,
          st.lights,
          { emissive: { value: new wt(0) } },
        ]),
        vertexShader: Ot.meshlambert_vert,
        fragmentShader: Ot.meshlambert_frag,
      },
      phong: {
        uniforms: Fe([
          st.common,
          st.specularmap,
          st.envmap,
          st.aomap,
          st.lightmap,
          st.emissivemap,
          st.bumpmap,
          st.normalmap,
          st.displacementmap,
          st.fog,
          st.lights,
          {
            emissive: { value: new wt(0) },
            specular: { value: new wt(1118481) },
            shininess: { value: 30 },
          },
        ]),
        vertexShader: Ot.meshphong_vert,
        fragmentShader: Ot.meshphong_frag,
      },
      standard: {
        uniforms: Fe([
          st.common,
          st.envmap,
          st.aomap,
          st.lightmap,
          st.emissivemap,
          st.bumpmap,
          st.normalmap,
          st.displacementmap,
          st.roughnessmap,
          st.metalnessmap,
          st.fog,
          st.lights,
          {
            emissive: { value: new wt(0) },
            roughness: { value: 1 },
            metalness: { value: 0 },
            envMapIntensity: { value: 1 },
          },
        ]),
        vertexShader: Ot.meshphysical_vert,
        fragmentShader: Ot.meshphysical_frag,
      },
      toon: {
        uniforms: Fe([
          st.common,
          st.aomap,
          st.lightmap,
          st.emissivemap,
          st.bumpmap,
          st.normalmap,
          st.displacementmap,
          st.gradientmap,
          st.fog,
          st.lights,
          { emissive: { value: new wt(0) } },
        ]),
        vertexShader: Ot.meshtoon_vert,
        fragmentShader: Ot.meshtoon_frag,
      },
      matcap: {
        uniforms: Fe([
          st.common,
          st.bumpmap,
          st.normalmap,
          st.displacementmap,
          st.fog,
          { matcap: { value: null } },
        ]),
        vertexShader: Ot.meshmatcap_vert,
        fragmentShader: Ot.meshmatcap_frag,
      },
      points: {
        uniforms: Fe([st.points, st.fog]),
        vertexShader: Ot.points_vert,
        fragmentShader: Ot.points_frag,
      },
      dashed: {
        uniforms: Fe([
          st.common,
          st.fog,
          {
            scale: { value: 1 },
            dashSize: { value: 1 },
            totalSize: { value: 2 },
          },
        ]),
        vertexShader: Ot.linedashed_vert,
        fragmentShader: Ot.linedashed_frag,
      },
      depth: {
        uniforms: Fe([st.common, st.displacementmap]),
        vertexShader: Ot.depth_vert,
        fragmentShader: Ot.depth_frag,
      },
      normal: {
        uniforms: Fe([
          st.common,
          st.bumpmap,
          st.normalmap,
          st.displacementmap,
          { opacity: { value: 1 } },
        ]),
        vertexShader: Ot.meshnormal_vert,
        fragmentShader: Ot.meshnormal_frag,
      },
      sprite: {
        uniforms: Fe([st.sprite, st.fog]),
        vertexShader: Ot.sprite_vert,
        fragmentShader: Ot.sprite_frag,
      },
      background: {
        uniforms: {
          uvTransform: { value: new Ut() },
          t2D: { value: null },
          backgroundIntensity: { value: 1 },
        },
        vertexShader: Ot.background_vert,
        fragmentShader: Ot.background_frag,
      },
      backgroundCube: {
        uniforms: {
          envMap: { value: null },
          flipEnvMap: { value: -1 },
          backgroundBlurriness: { value: 0 },
          backgroundIntensity: { value: 1 },
          backgroundRotation: { value: new Ut() },
        },
        vertexShader: Ot.backgroundCube_vert,
        fragmentShader: Ot.backgroundCube_frag,
      },
      cube: {
        uniforms: {
          tCube: { value: null },
          tFlip: { value: -1 },
          opacity: { value: 1 },
        },
        vertexShader: Ot.cube_vert,
        fragmentShader: Ot.cube_frag,
      },
      equirect: {
        uniforms: { tEquirect: { value: null } },
        vertexShader: Ot.equirect_vert,
        fragmentShader: Ot.equirect_frag,
      },
      distanceRGBA: {
        uniforms: Fe([
          st.common,
          st.displacementmap,
          {
            referencePosition: { value: new C() },
            nearDistance: { value: 1 },
            farDistance: { value: 1e3 },
          },
        ]),
        vertexShader: Ot.distanceRGBA_vert,
        fragmentShader: Ot.distanceRGBA_frag,
      },
      shadow: {
        uniforms: Fe([
          st.lights,
          st.fog,
          { color: { value: new wt(0) }, opacity: { value: 1 } },
        ]),
        vertexShader: Ot.shadow_vert,
        fragmentShader: Ot.shadow_frag,
      },
    };
  En.physical = {
    uniforms: Fe([
      En.standard.uniforms,
      {
        clearcoat: { value: 0 },
        clearcoatMap: { value: null },
        clearcoatMapTransform: { value: new Ut() },
        clearcoatNormalMap: { value: null },
        clearcoatNormalMapTransform: { value: new Ut() },
        clearcoatNormalScale: { value: new ct(1, 1) },
        clearcoatRoughness: { value: 0 },
        clearcoatRoughnessMap: { value: null },
        clearcoatRoughnessMapTransform: { value: new Ut() },
        dispersion: { value: 0 },
        iridescence: { value: 0 },
        iridescenceMap: { value: null },
        iridescenceMapTransform: { value: new Ut() },
        iridescenceIOR: { value: 1.3 },
        iridescenceThicknessMinimum: { value: 100 },
        iridescenceThicknessMaximum: { value: 400 },
        iridescenceThicknessMap: { value: null },
        iridescenceThicknessMapTransform: { value: new Ut() },
        sheen: { value: 0 },
        sheenColor: { value: new wt(0) },
        sheenColorMap: { value: null },
        sheenColorMapTransform: { value: new Ut() },
        sheenRoughness: { value: 1 },
        sheenRoughnessMap: { value: null },
        sheenRoughnessMapTransform: { value: new Ut() },
        transmission: { value: 0 },
        transmissionMap: { value: null },
        transmissionMapTransform: { value: new Ut() },
        transmissionSamplerSize: { value: new ct() },
        transmissionSamplerMap: { value: null },
        thickness: { value: 0 },
        thicknessMap: { value: null },
        thicknessMapTransform: { value: new Ut() },
        attenuationDistance: { value: 0 },
        attenuationColor: { value: new wt(0) },
        specularColor: { value: new wt(1, 1, 1) },
        specularColorMap: { value: null },
        specularColorMapTransform: { value: new Ut() },
        specularIntensity: { value: 1 },
        specularIntensityMap: { value: null },
        specularIntensityMapTransform: { value: new Ut() },
        anisotropyVector: { value: new ct() },
        anisotropyMap: { value: null },
        anisotropyMapTransform: { value: new Ut() },
      },
    ]),
    vertexShader: Ot.meshphysical_vert,
    fragmentShader: Ot.meshphysical_frag,
  };
  var $o = { r: 0, b: 0, g: 0 },
    Ti = new fn(),
    um = new qt();
  function dm(i, t, e, n, s, r, o) {
    let a = new wt(0),
      l = r === !0 ? 0 : 1,
      c,
      h,
      u = null,
      d = 0,
      p = null;
    function g(b) {
      let S = b.isScene === !0 ? b.background : null;
      return (
        S && S.isTexture && (S = (b.backgroundBlurriness > 0 ? e : t).get(S)),
        S
      );
    }
    function v(b) {
      let S = !1,
        R = g(b);
      R === null ? f(a, l) : R && R.isColor && (f(R, 1), (S = !0));
      let w = i.xr.getEnvironmentBlendMode();
      (w === "additive"
        ? n.buffers.color.setClear(0, 0, 0, 1, o)
        : w === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o),
        (i.autoClear || S) &&
          (n.buffers.depth.setTest(!0),
          n.buffers.depth.setMask(!0),
          n.buffers.color.setMask(!0),
          i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)));
    }
    function m(b, S) {
      let R = g(S);
      R && (R.isCubeTexture || R.mapping === Qs)
        ? (h === void 0 &&
            ((h = new re(
              new On(1, 1, 1),
              new oe({
                name: "BackgroundCubeMaterial",
                uniforms: Ei(En.backgroundCube.uniforms),
                vertexShader: En.backgroundCube.vertexShader,
                fragmentShader: En.backgroundCube.fragmentShader,
                side: Ce,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
                allowOverride: !1,
              }),
            )),
            h.geometry.deleteAttribute("normal"),
            h.geometry.deleteAttribute("uv"),
            (h.onBeforeRender = function (w, I, L) {
              this.matrixWorld.copyPosition(L.matrixWorld);
            }),
            Object.defineProperty(h.material, "envMap", {
              get: function () {
                return this.uniforms.envMap.value;
              },
            }),
            s.update(h)),
          Ti.copy(S.backgroundRotation),
          (Ti.x *= -1),
          (Ti.y *= -1),
          (Ti.z *= -1),
          R.isCubeTexture &&
            R.isRenderTargetTexture === !1 &&
            ((Ti.y *= -1), (Ti.z *= -1)),
          (h.material.uniforms.envMap.value = R),
          (h.material.uniforms.flipEnvMap.value =
            R.isCubeTexture && R.isRenderTargetTexture === !1 ? -1 : 1),
          (h.material.uniforms.backgroundBlurriness.value =
            S.backgroundBlurriness),
          (h.material.uniforms.backgroundIntensity.value =
            S.backgroundIntensity),
          h.material.uniforms.backgroundRotation.value.setFromMatrix4(
            um.makeRotationFromEuler(Ti),
          ),
          (h.material.toneMapped = Vt.getTransfer(R.colorSpace) !== Zt),
          (u !== R || d !== R.version || p !== i.toneMapping) &&
            ((h.material.needsUpdate = !0),
            (u = R),
            (d = R.version),
            (p = i.toneMapping)),
          h.layers.enableAll(),
          b.unshift(h, h.geometry, h.material, 0, 0, null))
        : R &&
          R.isTexture &&
          (c === void 0 &&
            ((c = new re(
              new Kn(2, 2),
              new oe({
                name: "BackgroundMaterial",
                uniforms: Ei(En.background.uniforms),
                vertexShader: En.background.vertexShader,
                fragmentShader: En.background.fragmentShader,
                side: Ln,
                depthTest: !1,
                depthWrite: !1,
                fog: !1,
                allowOverride: !1,
              }),
            )),
            c.geometry.deleteAttribute("normal"),
            Object.defineProperty(c.material, "map", {
              get: function () {
                return this.uniforms.t2D.value;
              },
            }),
            s.update(c)),
          (c.material.uniforms.t2D.value = R),
          (c.material.uniforms.backgroundIntensity.value =
            S.backgroundIntensity),
          (c.material.toneMapped = Vt.getTransfer(R.colorSpace) !== Zt),
          R.matrixAutoUpdate === !0 && R.updateMatrix(),
          c.material.uniforms.uvTransform.value.copy(R.matrix),
          (u !== R || d !== R.version || p !== i.toneMapping) &&
            ((c.material.needsUpdate = !0),
            (u = R),
            (d = R.version),
            (p = i.toneMapping)),
          c.layers.enableAll(),
          b.unshift(c, c.geometry, c.material, 0, 0, null));
    }
    function f(b, S) {
      (b.getRGB($o, fl(i)), n.buffers.color.setClear($o.r, $o.g, $o.b, S, o));
    }
    function T() {
      (h !== void 0 &&
        (h.geometry.dispose(), h.material.dispose(), (h = void 0)),
        c !== void 0 &&
          (c.geometry.dispose(), c.material.dispose(), (c = void 0)));
    }
    return {
      getClearColor: function () {
        return a;
      },
      setClearColor: function (b, S = 1) {
        (a.set(b), (l = S), f(a, l));
      },
      getClearAlpha: function () {
        return l;
      },
      setClearAlpha: function (b) {
        ((l = b), f(a, l));
      },
      render: v,
      addToRenderList: m,
      dispose: T,
    };
  }
  function fm(i, t) {
    let e = i.getParameter(i.MAX_VERTEX_ATTRIBS),
      n = {},
      s = d(null),
      r = s,
      o = !1;
    function a(y, P, O, H, G) {
      let q = !1,
        W = u(H, O, P);
      (r !== W && ((r = W), c(r.object)),
        (q = p(y, H, O, G)),
        q && g(y, H, O, G),
        G !== null && t.update(G, i.ELEMENT_ARRAY_BUFFER),
        (q || o) &&
          ((o = !1),
          S(y, P, O, H),
          G !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(G).buffer)));
    }
    function l() {
      return i.createVertexArray();
    }
    function c(y) {
      return i.bindVertexArray(y);
    }
    function h(y) {
      return i.deleteVertexArray(y);
    }
    function u(y, P, O) {
      let H = O.wireframe === !0,
        G = n[y.id];
      G === void 0 && ((G = {}), (n[y.id] = G));
      let q = G[P.id];
      q === void 0 && ((q = {}), (G[P.id] = q));
      let W = q[H];
      return (W === void 0 && ((W = d(l())), (q[H] = W)), W);
    }
    function d(y) {
      let P = [],
        O = [],
        H = [];
      for (let G = 0; G < e; G++) ((P[G] = 0), (O[G] = 0), (H[G] = 0));
      return {
        geometry: null,
        program: null,
        wireframe: !1,
        newAttributes: P,
        enabledAttributes: O,
        attributeDivisors: H,
        object: y,
        attributes: {},
        index: null,
      };
    }
    function p(y, P, O, H) {
      let G = r.attributes,
        q = P.attributes,
        W = 0,
        et = O.getAttributes();
      for (let k in et)
        if (et[k].location >= 0) {
          let ht = G[k],
            bt = q[k];
          if (
            (bt === void 0 &&
              (k === "instanceMatrix" &&
                y.instanceMatrix &&
                (bt = y.instanceMatrix),
              k === "instanceColor" &&
                y.instanceColor &&
                (bt = y.instanceColor)),
            ht === void 0 || ht.attribute !== bt || (bt && ht.data !== bt.data))
          )
            return !0;
          W++;
        }
      return r.attributesNum !== W || r.index !== H;
    }
    function g(y, P, O, H) {
      let G = {},
        q = P.attributes,
        W = 0,
        et = O.getAttributes();
      for (let k in et)
        if (et[k].location >= 0) {
          let ht = q[k];
          ht === void 0 &&
            (k === "instanceMatrix" &&
              y.instanceMatrix &&
              (ht = y.instanceMatrix),
            k === "instanceColor" && y.instanceColor && (ht = y.instanceColor));
          let bt = {};
          ((bt.attribute = ht),
            ht && ht.data && (bt.data = ht.data),
            (G[k] = bt),
            W++);
        }
      ((r.attributes = G), (r.attributesNum = W), (r.index = H));
    }
    function v() {
      let y = r.newAttributes;
      for (let P = 0, O = y.length; P < O; P++) y[P] = 0;
    }
    function m(y) {
      f(y, 0);
    }
    function f(y, P) {
      let O = r.newAttributes,
        H = r.enabledAttributes,
        G = r.attributeDivisors;
      ((O[y] = 1),
        H[y] === 0 && (i.enableVertexAttribArray(y), (H[y] = 1)),
        G[y] !== P && (i.vertexAttribDivisor(y, P), (G[y] = P)));
    }
    function T() {
      let y = r.newAttributes,
        P = r.enabledAttributes;
      for (let O = 0, H = P.length; O < H; O++)
        P[O] !== y[O] && (i.disableVertexAttribArray(O), (P[O] = 0));
    }
    function b(y, P, O, H, G, q, W) {
      W === !0
        ? i.vertexAttribIPointer(y, P, O, G, q)
        : i.vertexAttribPointer(y, P, O, H, G, q);
    }
    function S(y, P, O, H) {
      v();
      let G = H.attributes,
        q = O.getAttributes(),
        W = P.defaultAttributeValues;
      for (let et in q) {
        let k = q[et];
        if (k.location >= 0) {
          let rt = G[et];
          if (
            (rt === void 0 &&
              (et === "instanceMatrix" &&
                y.instanceMatrix &&
                (rt = y.instanceMatrix),
              et === "instanceColor" &&
                y.instanceColor &&
                (rt = y.instanceColor)),
            rt !== void 0)
          ) {
            let ht = rt.normalized,
              bt = rt.itemSize,
              zt = t.get(rt);
            if (zt === void 0) continue;
            let Qt = zt.buffer,
              ae = zt.type,
              Wt = zt.bytesPerElement,
              Y = ae === i.INT || ae === i.UNSIGNED_INT || rt.gpuType === fo;
            if (rt.isInterleavedBufferAttribute) {
              let K = rt.data,
                ft = K.stride,
                Pt = rt.offset;
              if (K.isInstancedInterleavedBuffer) {
                for (let St = 0; St < k.locationSize; St++)
                  f(k.location + St, K.meshPerAttribute);
                y.isInstancedMesh !== !0 &&
                  H._maxInstanceCount === void 0 &&
                  (H._maxInstanceCount = K.meshPerAttribute * K.count);
              } else
                for (let St = 0; St < k.locationSize; St++) m(k.location + St);
              i.bindBuffer(i.ARRAY_BUFFER, Qt);
              for (let St = 0; St < k.locationSize; St++)
                b(
                  k.location + St,
                  bt / k.locationSize,
                  ae,
                  ht,
                  ft * Wt,
                  (Pt + (bt / k.locationSize) * St) * Wt,
                  Y,
                );
            } else {
              if (rt.isInstancedBufferAttribute) {
                for (let K = 0; K < k.locationSize; K++)
                  f(k.location + K, rt.meshPerAttribute);
                y.isInstancedMesh !== !0 &&
                  H._maxInstanceCount === void 0 &&
                  (H._maxInstanceCount = rt.meshPerAttribute * rt.count);
              } else for (let K = 0; K < k.locationSize; K++) m(k.location + K);
              i.bindBuffer(i.ARRAY_BUFFER, Qt);
              for (let K = 0; K < k.locationSize; K++)
                b(
                  k.location + K,
                  bt / k.locationSize,
                  ae,
                  ht,
                  bt * Wt,
                  (bt / k.locationSize) * K * Wt,
                  Y,
                );
            }
          } else if (W !== void 0) {
            let ht = W[et];
            if (ht !== void 0)
              switch (ht.length) {
                case 2:
                  i.vertexAttrib2fv(k.location, ht);
                  break;
                case 3:
                  i.vertexAttrib3fv(k.location, ht);
                  break;
                case 4:
                  i.vertexAttrib4fv(k.location, ht);
                  break;
                default:
                  i.vertexAttrib1fv(k.location, ht);
              }
          }
        }
      }
      T();
    }
    function R() {
      L();
      for (let y in n) {
        let P = n[y];
        for (let O in P) {
          let H = P[O];
          for (let G in H) (h(H[G].object), delete H[G]);
          delete P[O];
        }
        delete n[y];
      }
    }
    function w(y) {
      if (n[y.id] === void 0) return;
      let P = n[y.id];
      for (let O in P) {
        let H = P[O];
        for (let G in H) (h(H[G].object), delete H[G]);
        delete P[O];
      }
      delete n[y.id];
    }
    function I(y) {
      for (let P in n) {
        let O = n[P];
        if (O[y.id] === void 0) continue;
        let H = O[y.id];
        for (let G in H) (h(H[G].object), delete H[G]);
        delete O[y.id];
      }
    }
    function L() {
      (M(), (o = !0), r !== s && ((r = s), c(r.object)));
    }
    function M() {
      ((s.geometry = null), (s.program = null), (s.wireframe = !1));
    }
    return {
      setup: a,
      reset: L,
      resetDefaultState: M,
      dispose: R,
      releaseStatesOfGeometry: w,
      releaseStatesOfProgram: I,
      initAttributes: v,
      enableAttribute: m,
      disableUnusedAttributes: T,
    };
  }
  function pm(i, t, e) {
    let n;
    function s(c) {
      n = c;
    }
    function r(c, h) {
      (i.drawArrays(n, c, h), e.update(h, n, 1));
    }
    function o(c, h, u) {
      u !== 0 && (i.drawArraysInstanced(n, c, h, u), e.update(h, n, u));
    }
    function a(c, h, u) {
      if (u === 0) return;
      t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
      let p = 0;
      for (let g = 0; g < u; g++) p += h[g];
      e.update(p, n, 1);
    }
    function l(c, h, u, d) {
      if (u === 0) return;
      let p = t.get("WEBGL_multi_draw");
      if (p === null) for (let g = 0; g < c.length; g++) o(c[g], h[g], d[g]);
      else {
        p.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
        let g = 0;
        for (let v = 0; v < u; v++) g += h[v] * d[v];
        e.update(g, n, 1);
      }
    }
    ((this.setMode = s),
      (this.render = r),
      (this.renderInstances = o),
      (this.renderMultiDraw = a),
      (this.renderMultiDrawInstances = l));
  }
  function mm(i, t, e, n) {
    let s;
    function r() {
      if (s !== void 0) return s;
      if (t.has("EXT_texture_filter_anisotropic") === !0) {
        let I = t.get("EXT_texture_filter_anisotropic");
        s = i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      } else s = 0;
      return s;
    }
    function o(I) {
      return !(
        I !== Ue &&
        n.convert(I) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)
      );
    }
    function a(I) {
      let L =
        I === en &&
        (t.has("EXT_color_buffer_half_float") ||
          t.has("EXT_color_buffer_float"));
      return !(
        I !== tn &&
        n.convert(I) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) &&
        I !== We &&
        !L
      );
    }
    function l(I) {
      if (I === "highp") {
        if (
          i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision >
            0 &&
          i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT)
            .precision > 0
        )
          return "highp";
        I = "mediump";
      }
      return I === "mediump" &&
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision >
          0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT)
          .precision > 0
        ? "mediump"
        : "lowp";
    }
    let c = e.precision !== void 0 ? e.precision : "highp",
      h = l(c);
    h !== c &&
      (console.warn(
        "THREE.WebGLRenderer:",
        c,
        "not supported, using",
        h,
        "instead.",
      ),
      (c = h));
    let u = e.logarithmicDepthBuffer === !0,
      d = e.reversedDepthBuffer === !0 && t.has("EXT_clip_control"),
      p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
      g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
      v = i.getParameter(i.MAX_TEXTURE_SIZE),
      m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
      f = i.getParameter(i.MAX_VERTEX_ATTRIBS),
      T = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
      b = i.getParameter(i.MAX_VARYING_VECTORS),
      S = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
      R = g > 0,
      w = i.getParameter(i.MAX_SAMPLES);
    return {
      isWebGL2: !0,
      getMaxAnisotropy: r,
      getMaxPrecision: l,
      textureFormatReadable: o,
      textureTypeReadable: a,
      precision: c,
      logarithmicDepthBuffer: u,
      reversedDepthBuffer: d,
      maxTextures: p,
      maxVertexTextures: g,
      maxTextureSize: v,
      maxCubemapSize: m,
      maxAttributes: f,
      maxVertexUniforms: T,
      maxVaryings: b,
      maxFragmentUniforms: S,
      vertexTextures: R,
      maxSamples: w,
    };
  }
  function gm(i) {
    let t = this,
      e = null,
      n = 0,
      s = !1,
      r = !1,
      o = new an(),
      a = new Ut(),
      l = { value: null, needsUpdate: !1 };
    ((this.uniform = l),
      (this.numPlanes = 0),
      (this.numIntersection = 0),
      (this.init = function (u, d) {
        let p = u.length !== 0 || d || n !== 0 || s;
        return ((s = d), (n = u.length), p);
      }),
      (this.beginShadows = function () {
        ((r = !0), h(null));
      }),
      (this.endShadows = function () {
        r = !1;
      }),
      (this.setGlobalState = function (u, d) {
        e = h(u, d, 0);
      }),
      (this.setState = function (u, d, p) {
        let g = u.clippingPlanes,
          v = u.clipIntersection,
          m = u.clipShadows,
          f = i.get(u);
        if (!s || g === null || g.length === 0 || (r && !m)) r ? h(null) : c();
        else {
          let T = r ? 0 : n,
            b = T * 4,
            S = f.clippingState || null;
          ((l.value = S), (S = h(g, d, b, p)));
          for (let R = 0; R !== b; ++R) S[R] = e[R];
          ((f.clippingState = S),
            (this.numIntersection = v ? this.numPlanes : 0),
            (this.numPlanes += T));
        }
      }));
    function c() {
      (l.value !== e && ((l.value = e), (l.needsUpdate = n > 0)),
        (t.numPlanes = n),
        (t.numIntersection = 0));
    }
    function h(u, d, p, g) {
      let v = u !== null ? u.length : 0,
        m = null;
      if (v !== 0) {
        if (((m = l.value), g !== !0 || m === null)) {
          let f = p + v * 4,
            T = d.matrixWorldInverse;
          (a.getNormalMatrix(T),
            (m === null || m.length < f) && (m = new Float32Array(f)));
          for (let b = 0, S = p; b !== v; ++b, S += 4)
            (o.copy(u[b]).applyMatrix4(T, a),
              o.normal.toArray(m, S),
              (m[S + 3] = o.constant));
        }
        ((l.value = m), (l.needsUpdate = !0));
      }
      return ((t.numPlanes = v), (t.numIntersection = 0), m);
    }
  }
  function _m(i) {
    let t = new WeakMap();
    function e(o, a) {
      return (a === co ? (o.mapping = Si) : a === ho && (o.mapping = bi), o);
    }
    function n(o) {
      if (o && o.isTexture) {
        let a = o.mapping;
        if (a === co || a === ho)
          if (t.has(o)) {
            let l = t.get(o).texture;
            return e(l, o.mapping);
          } else {
            let l = o.image;
            if (l && l.height > 0) {
              let c = new ts(l.height);
              return (
                c.fromEquirectangularTexture(i, o),
                t.set(o, c),
                o.addEventListener("dispose", s),
                e(c.texture, o.mapping)
              );
            } else return null;
          }
      }
      return o;
    }
    function s(o) {
      let a = o.target;
      a.removeEventListener("dispose", s);
      let l = t.get(a);
      l !== void 0 && (t.delete(a), l.dispose());
    }
    function r() {
      t = new WeakMap();
    }
    return { get: n, dispose: r };
  }
  var ps = 4,
    Ih = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
    Ri = 20,
    _l = new Bn(),
    Ph = new wt(),
    vl = null,
    xl = 0,
    yl = 0,
    Ml = !1,
    Ai = (1 + Math.sqrt(5)) / 2,
    fs = 1 / Ai,
    Dh = [
      new C(-Ai, fs, 0),
      new C(Ai, fs, 0),
      new C(-fs, 0, Ai),
      new C(fs, 0, Ai),
      new C(0, Ai, -fs),
      new C(0, Ai, fs),
      new C(-1, 1, -1),
      new C(1, 1, -1),
      new C(-1, 1, 1),
      new C(1, 1, 1),
    ],
    vm = new C(),
    gs = class {
      constructor(t) {
        ((this._renderer = t),
          (this._pingPongRenderTarget = null),
          (this._lodMax = 0),
          (this._cubeSize = 0),
          (this._lodPlanes = []),
          (this._sizeLods = []),
          (this._sigmas = []),
          (this._blurMaterial = null),
          (this._cubemapMaterial = null),
          (this._equirectMaterial = null),
          this._compileMaterial(this._blurMaterial));
      }
      fromScene(t, e = 0, n = 0.1, s = 100, r = {}) {
        let { size: o = 256, position: a = vm } = r;
        ((vl = this._renderer.getRenderTarget()),
          (xl = this._renderer.getActiveCubeFace()),
          (yl = this._renderer.getActiveMipmapLevel()),
          (Ml = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1),
          this._setSize(o));
        let l = this._allocateTargets();
        return (
          (l.depthBuffer = !0),
          this._sceneToCubeUV(t, n, s, l, a),
          e > 0 && this._blur(l, 0, 0, e),
          this._applyPMREM(l),
          this._cleanup(l),
          l
        );
      }
      fromEquirectangular(t, e = null) {
        return this._fromTexture(t, e);
      }
      fromCubemap(t, e = null) {
        return this._fromTexture(t, e);
      }
      compileCubemapShader() {
        this._cubemapMaterial === null &&
          ((this._cubemapMaterial = Fh()),
          this._compileMaterial(this._cubemapMaterial));
      }
      compileEquirectangularShader() {
        this._equirectMaterial === null &&
          ((this._equirectMaterial = Uh()),
          this._compileMaterial(this._equirectMaterial));
      }
      dispose() {
        (this._dispose(),
          this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
          this._equirectMaterial !== null && this._equirectMaterial.dispose());
      }
      _setSize(t) {
        ((this._lodMax = Math.floor(Math.log2(t))),
          (this._cubeSize = Math.pow(2, this._lodMax)));
      }
      _dispose() {
        (this._blurMaterial !== null && this._blurMaterial.dispose(),
          this._pingPongRenderTarget !== null &&
            this._pingPongRenderTarget.dispose());
        for (let t = 0; t < this._lodPlanes.length; t++)
          this._lodPlanes[t].dispose();
      }
      _cleanup(t) {
        (this._renderer.setRenderTarget(vl, xl, yl),
          (this._renderer.xr.enabled = Ml),
          (t.scissorTest = !1),
          Ko(t, 0, 0, t.width, t.height));
      }
      _fromTexture(t, e) {
        (t.mapping === Si || t.mapping === bi
          ? this._setSize(
              t.image.length === 0
                ? 16
                : t.image[0].width || t.image[0].image.width,
            )
          : this._setSize(t.image.width / 4),
          (vl = this._renderer.getRenderTarget()),
          (xl = this._renderer.getActiveCubeFace()),
          (yl = this._renderer.getActiveMipmapLevel()),
          (Ml = this._renderer.xr.enabled),
          (this._renderer.xr.enabled = !1));
        let n = e || this._allocateTargets();
        return (
          this._textureToCubeUV(t, n),
          this._applyPMREM(n),
          this._cleanup(n),
          n
        );
      }
      _allocateTargets() {
        let t = 3 * Math.max(this._cubeSize, 112),
          e = 4 * this._cubeSize,
          n = {
            magFilter: Ae,
            minFilter: Ae,
            generateMipmaps: !1,
            type: en,
            format: Ue,
            colorSpace: mi,
            depthBuffer: !1,
          },
          s = Lh(t, e, n);
        if (
          this._pingPongRenderTarget === null ||
          this._pingPongRenderTarget.width !== t ||
          this._pingPongRenderTarget.height !== e
        ) {
          (this._pingPongRenderTarget !== null && this._dispose(),
            (this._pingPongRenderTarget = Lh(t, e, n)));
          let { _lodMax: r } = this;
          (({
            sizeLods: this._sizeLods,
            lodPlanes: this._lodPlanes,
            sigmas: this._sigmas,
          } = xm(r)),
            (this._blurMaterial = ym(r, t, e)));
        }
        return s;
      }
      _compileMaterial(t) {
        let e = new re(this._lodPlanes[0], t);
        this._renderer.compile(e, _l);
      }
      _sceneToCubeUV(t, e, n, s, r) {
        let l = new we(90, 1, e, n),
          c = [1, -1, 1, 1, 1, 1],
          h = [1, 1, 1, -1, -1, -1],
          u = this._renderer,
          d = u.autoClear,
          p = u.toneMapping;
        (u.getClearColor(Ph),
          (u.toneMapping = pn),
          (u.autoClear = !1),
          u.state.buffers.depth.getReversed() &&
            (u.setRenderTarget(s), u.clearDepth(), u.setRenderTarget(null)));
        let v = new Nn({
            name: "PMREM.Background",
            side: Ce,
            depthWrite: !1,
            depthTest: !1,
          }),
          m = new re(new On(), v),
          f = !1,
          T = t.background;
        T
          ? T.isColor && (v.color.copy(T), (t.background = null), (f = !0))
          : (v.color.copy(Ph), (f = !0));
        for (let b = 0; b < 6; b++) {
          let S = b % 3;
          S === 0
            ? (l.up.set(0, c[b], 0),
              l.position.set(r.x, r.y, r.z),
              l.lookAt(r.x + h[b], r.y, r.z))
            : S === 1
              ? (l.up.set(0, 0, c[b]),
                l.position.set(r.x, r.y, r.z),
                l.lookAt(r.x, r.y + h[b], r.z))
              : (l.up.set(0, c[b], 0),
                l.position.set(r.x, r.y, r.z),
                l.lookAt(r.x, r.y, r.z + h[b]));
          let R = this._cubeSize;
          (Ko(s, S * R, b > 2 ? R : 0, R, R),
            u.setRenderTarget(s),
            f && u.render(m, l),
            u.render(t, l));
        }
        (m.geometry.dispose(),
          m.material.dispose(),
          (u.toneMapping = p),
          (u.autoClear = d),
          (t.background = T));
      }
      _textureToCubeUV(t, e) {
        let n = this._renderer,
          s = t.mapping === Si || t.mapping === bi;
        s
          ? (this._cubemapMaterial === null && (this._cubemapMaterial = Fh()),
            (this._cubemapMaterial.uniforms.flipEnvMap.value =
              t.isRenderTargetTexture === !1 ? -1 : 1))
          : this._equirectMaterial === null && (this._equirectMaterial = Uh());
        let r = s ? this._cubemapMaterial : this._equirectMaterial,
          o = new re(this._lodPlanes[0], r),
          a = r.uniforms;
        a.envMap.value = t;
        let l = this._cubeSize;
        (Ko(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(o, _l));
      }
      _applyPMREM(t) {
        let e = this._renderer,
          n = e.autoClear;
        e.autoClear = !1;
        let s = this._lodPlanes.length;
        for (let r = 1; r < s; r++) {
          let o = Math.sqrt(
              this._sigmas[r] * this._sigmas[r] -
                this._sigmas[r - 1] * this._sigmas[r - 1],
            ),
            a = Dh[(s - r - 1) % Dh.length];
          this._blur(t, r - 1, r, o, a);
        }
        e.autoClear = n;
      }
      _blur(t, e, n, s, r) {
        let o = this._pingPongRenderTarget;
        (this._halfBlur(t, o, e, n, s, "latitudinal", r),
          this._halfBlur(o, t, n, n, s, "longitudinal", r));
      }
      _halfBlur(t, e, n, s, r, o, a) {
        let l = this._renderer,
          c = this._blurMaterial;
        o !== "latitudinal" &&
          o !== "longitudinal" &&
          console.error(
            "blur direction must be either latitudinal or longitudinal!",
          );
        let h = 3,
          u = new re(this._lodPlanes[s], c),
          d = c.uniforms,
          p = this._sizeLods[n] - 1,
          g = isFinite(r) ? Math.PI / (2 * p) : (2 * Math.PI) / (2 * Ri - 1),
          v = r / g,
          m = isFinite(r) ? 1 + Math.floor(h * v) : Ri;
        m > Ri &&
          console.warn(
            `sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`,
          );
        let f = [],
          T = 0;
        for (let I = 0; I < Ri; ++I) {
          let L = I / v,
            M = Math.exp((-L * L) / 2);
          (f.push(M), I === 0 ? (T += M) : I < m && (T += 2 * M));
        }
        for (let I = 0; I < f.length; I++) f[I] = f[I] / T;
        ((d.envMap.value = t.texture),
          (d.samples.value = m),
          (d.weights.value = f),
          (d.latitudinal.value = o === "latitudinal"),
          a && (d.poleAxis.value = a));
        let { _lodMax: b } = this;
        ((d.dTheta.value = g), (d.mipInt.value = b - n));
        let S = this._sizeLods[s],
          R = 3 * S * (s > b - ps ? s - b + ps : 0),
          w = 4 * (this._cubeSize - S);
        (Ko(e, R, w, 3 * S, 2 * S), l.setRenderTarget(e), l.render(u, _l));
      }
    };
  function xm(i) {
    let t = [],
      e = [],
      n = [],
      s = i,
      r = i - ps + 1 + Ih.length;
    for (let o = 0; o < r; o++) {
      let a = Math.pow(2, s);
      e.push(a);
      let l = 1 / a;
      (o > i - ps ? (l = Ih[o - i + ps - 1]) : o === 0 && (l = 0), n.push(l));
      let c = 1 / (a - 2),
        h = -c,
        u = 1 + c,
        d = [h, h, u, h, u, u, h, h, u, u, h, u],
        p = 6,
        g = 6,
        v = 3,
        m = 2,
        f = 1,
        T = new Float32Array(v * g * p),
        b = new Float32Array(m * g * p),
        S = new Float32Array(f * g * p);
      for (let w = 0; w < p; w++) {
        let I = ((w % 3) * 2) / 3 - 1,
          L = w > 2 ? 0 : -1,
          M = [
            I,
            L,
            0,
            I + 2 / 3,
            L,
            0,
            I + 2 / 3,
            L + 1,
            0,
            I,
            L,
            0,
            I + 2 / 3,
            L + 1,
            0,
            I,
            L + 1,
            0,
          ];
        (T.set(M, v * g * w), b.set(d, m * g * w));
        let y = [w, w, w, w, w, w];
        S.set(y, f * g * w);
      }
      let R = new ge();
      (R.setAttribute("position", new pe(T, v)),
        R.setAttribute("uv", new pe(b, m)),
        R.setAttribute("faceIndex", new pe(S, f)),
        t.push(R),
        s > ps && s--);
    }
    return { lodPlanes: t, sizeLods: e, sigmas: n };
  }
  function Lh(i, t, e) {
    let n = new Le(i, t, e);
    return (
      (n.texture.mapping = Qs),
      (n.texture.name = "PMREM.cubeUv"),
      (n.scissorTest = !0),
      n
    );
  }
  function Ko(i, t, e, n, s) {
    (i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s));
  }
  function ym(i, t, e) {
    let n = new Float32Array(Ri),
      s = new C(0, 1, 0);
    return new oe({
      name: "SphericalGaussianBlur",
      defines: {
        n: Ri,
        CUBEUV_TEXEL_WIDTH: 1 / t,
        CUBEUV_TEXEL_HEIGHT: 1 / e,
        CUBEUV_MAX_MIP: `${i}.0`,
      },
      uniforms: {
        envMap: { value: null },
        samples: { value: 1 },
        weights: { value: n },
        latitudinal: { value: !1 },
        dTheta: { value: 0 },
        mipInt: { value: 0 },
        poleAxis: { value: s },
      },
      vertexShader: Pl(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
      blending: Qe,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function Uh() {
    return new oe({
      name: "EquirectangularToCubeUV",
      uniforms: { envMap: { value: null } },
      vertexShader: Pl(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
      blending: Qe,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function Fh() {
    return new oe({
      name: "CubemapToCubeUV",
      uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
      vertexShader: Pl(),
      fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
      blending: Qe,
      depthTest: !1,
      depthWrite: !1,
    });
  }
  function Pl() {
    return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
  }
  function Mm(i) {
    let t = new WeakMap(),
      e = null;
    function n(a) {
      if (a && a.isTexture) {
        let l = a.mapping,
          c = l === co || l === ho,
          h = l === Si || l === bi;
        if (c || h) {
          let u = t.get(a),
            d = u !== void 0 ? u.texture.pmremVersion : 0;
          if (a.isRenderTargetTexture && a.pmremVersion !== d)
            return (
              e === null && (e = new gs(i)),
              (u = c ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u)),
              (u.texture.pmremVersion = a.pmremVersion),
              t.set(a, u),
              u.texture
            );
          if (u !== void 0) return u.texture;
          {
            let p = a.image;
            return (c && p && p.height > 0) || (h && p && s(p))
              ? (e === null && (e = new gs(i)),
                (u = c ? e.fromEquirectangular(a) : e.fromCubemap(a)),
                (u.texture.pmremVersion = a.pmremVersion),
                t.set(a, u),
                a.addEventListener("dispose", r),
                u.texture)
              : null;
          }
        }
      }
      return a;
    }
    function s(a) {
      let l = 0,
        c = 6;
      for (let h = 0; h < c; h++) a[h] !== void 0 && l++;
      return l === c;
    }
    function r(a) {
      let l = a.target;
      l.removeEventListener("dispose", r);
      let c = t.get(l);
      c !== void 0 && (t.delete(l), c.dispose());
    }
    function o() {
      ((t = new WeakMap()), e !== null && (e.dispose(), (e = null)));
    }
    return { get: n, dispose: o };
  }
  function Sm(i) {
    let t = {};
    function e(n) {
      if (t[n] !== void 0) return t[n];
      let s;
      switch (n) {
        case "WEBGL_depth_texture":
          s =
            i.getExtension("WEBGL_depth_texture") ||
            i.getExtension("MOZ_WEBGL_depth_texture") ||
            i.getExtension("WEBKIT_WEBGL_depth_texture");
          break;
        case "EXT_texture_filter_anisotropic":
          s =
            i.getExtension("EXT_texture_filter_anisotropic") ||
            i.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
            i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
          break;
        case "WEBGL_compressed_texture_s3tc":
          s =
            i.getExtension("WEBGL_compressed_texture_s3tc") ||
            i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
            i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
          break;
        case "WEBGL_compressed_texture_pvrtc":
          s =
            i.getExtension("WEBGL_compressed_texture_pvrtc") ||
            i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
          break;
        default:
          s = i.getExtension(n);
      }
      return ((t[n] = s), s);
    }
    return {
      has: function (n) {
        return e(n) !== null;
      },
      init: function () {
        (e("EXT_color_buffer_float"),
          e("WEBGL_clip_cull_distance"),
          e("OES_texture_float_linear"),
          e("EXT_color_buffer_half_float"),
          e("WEBGL_multisampled_render_to_texture"),
          e("WEBGL_render_shared_exponent"));
      },
      get: function (n) {
        let s = e(n);
        return (
          s === null &&
            Ki("THREE.WebGLRenderer: " + n + " extension not supported."),
          s
        );
      },
    };
  }
  function bm(i, t, e, n) {
    let s = {},
      r = new WeakMap();
    function o(u) {
      let d = u.target;
      d.index !== null && t.remove(d.index);
      for (let g in d.attributes) t.remove(d.attributes[g]);
      (d.removeEventListener("dispose", o), delete s[d.id]);
      let p = r.get(d);
      (p && (t.remove(p), r.delete(d)),
        n.releaseStatesOfGeometry(d),
        d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount,
        e.memory.geometries--);
    }
    function a(u, d) {
      return (
        s[d.id] === !0 ||
          (d.addEventListener("dispose", o),
          (s[d.id] = !0),
          e.memory.geometries++),
        d
      );
    }
    function l(u) {
      let d = u.attributes;
      for (let p in d) t.update(d[p], i.ARRAY_BUFFER);
    }
    function c(u) {
      let d = [],
        p = u.index,
        g = u.attributes.position,
        v = 0;
      if (p !== null) {
        let T = p.array;
        v = p.version;
        for (let b = 0, S = T.length; b < S; b += 3) {
          let R = T[b + 0],
            w = T[b + 1],
            I = T[b + 2];
          d.push(R, w, w, I, I, R);
        }
      } else if (g !== void 0) {
        let T = g.array;
        v = g.version;
        for (let b = 0, S = T.length / 3 - 1; b < S; b += 3) {
          let R = b + 0,
            w = b + 1,
            I = b + 2;
          d.push(R, w, w, I, I, R);
        }
      } else return;
      let m = new (dl(d) ? zs : Bs)(d, 1);
      m.version = v;
      let f = r.get(u);
      (f && t.remove(f), r.set(u, m));
    }
    function h(u) {
      let d = r.get(u);
      if (d) {
        let p = u.index;
        p !== null && d.version < p.version && c(u);
      } else c(u);
      return r.get(u);
    }
    return { get: a, update: l, getWireframeAttribute: h };
  }
  function Em(i, t, e) {
    let n;
    function s(d) {
      n = d;
    }
    let r, o;
    function a(d) {
      ((r = d.type), (o = d.bytesPerElement));
    }
    function l(d, p) {
      (i.drawElements(n, p, r, d * o), e.update(p, n, 1));
    }
    function c(d, p, g) {
      g !== 0 &&
        (i.drawElementsInstanced(n, p, r, d * o, g), e.update(p, n, g));
    }
    function h(d, p, g) {
      if (g === 0) return;
      t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, p, 0, r, d, 0, g);
      let m = 0;
      for (let f = 0; f < g; f++) m += p[f];
      e.update(m, n, 1);
    }
    function u(d, p, g, v) {
      if (g === 0) return;
      let m = t.get("WEBGL_multi_draw");
      if (m === null)
        for (let f = 0; f < d.length; f++) c(d[f] / o, p[f], v[f]);
      else {
        m.multiDrawElementsInstancedWEBGL(n, p, 0, r, d, 0, v, 0, g);
        let f = 0;
        for (let T = 0; T < g; T++) f += p[T] * v[T];
        e.update(f, n, 1);
      }
    }
    ((this.setMode = s),
      (this.setIndex = a),
      (this.render = l),
      (this.renderInstances = c),
      (this.renderMultiDraw = h),
      (this.renderMultiDrawInstances = u));
  }
  function Tm(i) {
    let t = { geometries: 0, textures: 0 },
      e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
    function n(r, o, a) {
      switch ((e.calls++, o)) {
        case i.TRIANGLES:
          e.triangles += a * (r / 3);
          break;
        case i.LINES:
          e.lines += a * (r / 2);
          break;
        case i.LINE_STRIP:
          e.lines += a * (r - 1);
          break;
        case i.LINE_LOOP:
          e.lines += a * r;
          break;
        case i.POINTS:
          e.points += a * r;
          break;
        default:
          console.error("THREE.WebGLInfo: Unknown draw mode:", o);
          break;
      }
    }
    function s() {
      ((e.calls = 0), (e.triangles = 0), (e.points = 0), (e.lines = 0));
    }
    return {
      memory: t,
      render: e,
      programs: null,
      autoReset: !0,
      reset: s,
      update: n,
    };
  }
  function wm(i, t, e) {
    let n = new WeakMap(),
      s = new Yt();
    function r(o, a, l) {
      let c = o.morphTargetInfluences,
        h =
          a.morphAttributes.position ||
          a.morphAttributes.normal ||
          a.morphAttributes.color,
        u = h !== void 0 ? h.length : 0,
        d = n.get(a);
      if (d === void 0 || d.count !== u) {
        let M = function () {
          (I.dispose(), n.delete(a), a.removeEventListener("dispose", M));
        };
        d !== void 0 && d.texture.dispose();
        let p = a.morphAttributes.position !== void 0,
          g = a.morphAttributes.normal !== void 0,
          v = a.morphAttributes.color !== void 0,
          m = a.morphAttributes.position || [],
          f = a.morphAttributes.normal || [],
          T = a.morphAttributes.color || [],
          b = 0;
        (p === !0 && (b = 1), g === !0 && (b = 2), v === !0 && (b = 3));
        let S = a.attributes.position.count * b,
          R = 1;
        S > t.maxTextureSize &&
          ((R = Math.ceil(S / t.maxTextureSize)), (S = t.maxTextureSize));
        let w = new Float32Array(S * R * 4 * u),
          I = new Os(w, S, R, u);
        ((I.type = We), (I.needsUpdate = !0));
        let L = b * 4;
        for (let y = 0; y < u; y++) {
          let P = m[y],
            O = f[y],
            H = T[y],
            G = S * R * 4 * y;
          for (let q = 0; q < P.count; q++) {
            let W = q * L;
            (p === !0 &&
              (s.fromBufferAttribute(P, q),
              (w[G + W + 0] = s.x),
              (w[G + W + 1] = s.y),
              (w[G + W + 2] = s.z),
              (w[G + W + 3] = 0)),
              g === !0 &&
                (s.fromBufferAttribute(O, q),
                (w[G + W + 4] = s.x),
                (w[G + W + 5] = s.y),
                (w[G + W + 6] = s.z),
                (w[G + W + 7] = 0)),
              v === !0 &&
                (s.fromBufferAttribute(H, q),
                (w[G + W + 8] = s.x),
                (w[G + W + 9] = s.y),
                (w[G + W + 10] = s.z),
                (w[G + W + 11] = H.itemSize === 4 ? s.w : 1)));
          }
        }
        ((d = { count: u, texture: I, size: new ct(S, R) }),
          n.set(a, d),
          a.addEventListener("dispose", M));
      }
      if (o.isInstancedMesh === !0 && o.morphTexture !== null)
        l.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
      else {
        let p = 0;
        for (let v = 0; v < c.length; v++) p += c[v];
        let g = a.morphTargetsRelative ? 1 : 1 - p;
        (l.getUniforms().setValue(i, "morphTargetBaseInfluence", g),
          l.getUniforms().setValue(i, "morphTargetInfluences", c));
      }
      (l.getUniforms().setValue(i, "morphTargetsTexture", d.texture, e),
        l.getUniforms().setValue(i, "morphTargetsTextureSize", d.size));
    }
    return { update: r };
  }
  function Am(i, t, e, n) {
    let s = new WeakMap();
    function r(l) {
      let c = n.render.frame,
        h = l.geometry,
        u = t.get(l, h);
      if (
        (s.get(u) !== c && (t.update(u), s.set(u, c)),
        l.isInstancedMesh &&
          (l.hasEventListener("dispose", a) === !1 &&
            l.addEventListener("dispose", a),
          s.get(l) !== c &&
            (e.update(l.instanceMatrix, i.ARRAY_BUFFER),
            l.instanceColor !== null &&
              e.update(l.instanceColor, i.ARRAY_BUFFER),
            s.set(l, c))),
        l.isSkinnedMesh)
      ) {
        let d = l.skeleton;
        s.get(d) !== c && (d.update(), s.set(d, c));
      }
      return u;
    }
    function o() {
      s = new WeakMap();
    }
    function a(l) {
      let c = l.target;
      (c.removeEventListener("dispose", a),
        e.remove(c.instanceMatrix),
        c.instanceColor !== null && e.remove(c.instanceColor));
    }
    return { update: r, dispose: o };
  }
  var tu = new Ge(),
    Nh = new Vs(1, 1),
    eu = new Os(),
    nu = new kr(),
    iu = new ks(),
    Oh = [],
    Bh = [],
    zh = new Float32Array(16),
    Hh = new Float32Array(9),
    kh = new Float32Array(4);
  function _s(i, t, e) {
    let n = i[0];
    if (n <= 0 || n > 0) return i;
    let s = t * e,
      r = Oh[s];
    if ((r === void 0 && ((r = new Float32Array(s)), (Oh[s] = r)), t !== 0)) {
      n.toArray(r, 0);
      for (let o = 1, a = 0; o !== t; ++o) ((a += e), i[o].toArray(r, a));
    }
    return r;
  }
  function Me(i, t) {
    if (i.length !== t.length) return !1;
    for (let e = 0, n = i.length; e < n; e++) if (i[e] !== t[e]) return !1;
    return !0;
  }
  function Se(i, t) {
    for (let e = 0, n = t.length; e < n; e++) i[e] = t[e];
  }
  function Qo(i, t) {
    let e = Bh[t];
    e === void 0 && ((e = new Int32Array(t)), (Bh[t] = e));
    for (let n = 0; n !== t; ++n) e[n] = i.allocateTextureUnit();
    return e;
  }
  function Rm(i, t) {
    let e = this.cache;
    e[0] !== t && (i.uniform1f(this.addr, t), (e[0] = t));
  }
  function Cm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y) &&
        (i.uniform2f(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
      if (Me(e, t)) return;
      (i.uniform2fv(this.addr, t), Se(e, t));
    }
  }
  function Im(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
        (i.uniform3f(this.addr, t.x, t.y, t.z),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z));
    else if (t.r !== void 0)
      (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) &&
        (i.uniform3f(this.addr, t.r, t.g, t.b),
        (e[0] = t.r),
        (e[1] = t.g),
        (e[2] = t.b));
    else {
      if (Me(e, t)) return;
      (i.uniform3fv(this.addr, t), Se(e, t));
    }
  }
  function Pm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
        (i.uniform4f(this.addr, t.x, t.y, t.z, t.w),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z),
        (e[3] = t.w));
    else {
      if (Me(e, t)) return;
      (i.uniform4fv(this.addr, t), Se(e, t));
    }
  }
  function Dm(i, t) {
    let e = this.cache,
      n = t.elements;
    if (n === void 0) {
      if (Me(e, t)) return;
      (i.uniformMatrix2fv(this.addr, !1, t), Se(e, t));
    } else {
      if (Me(e, n)) return;
      (kh.set(n), i.uniformMatrix2fv(this.addr, !1, kh), Se(e, n));
    }
  }
  function Lm(i, t) {
    let e = this.cache,
      n = t.elements;
    if (n === void 0) {
      if (Me(e, t)) return;
      (i.uniformMatrix3fv(this.addr, !1, t), Se(e, t));
    } else {
      if (Me(e, n)) return;
      (Hh.set(n), i.uniformMatrix3fv(this.addr, !1, Hh), Se(e, n));
    }
  }
  function Um(i, t) {
    let e = this.cache,
      n = t.elements;
    if (n === void 0) {
      if (Me(e, t)) return;
      (i.uniformMatrix4fv(this.addr, !1, t), Se(e, t));
    } else {
      if (Me(e, n)) return;
      (zh.set(n), i.uniformMatrix4fv(this.addr, !1, zh), Se(e, n));
    }
  }
  function Fm(i, t) {
    let e = this.cache;
    e[0] !== t && (i.uniform1i(this.addr, t), (e[0] = t));
  }
  function Nm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y) &&
        (i.uniform2i(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
      if (Me(e, t)) return;
      (i.uniform2iv(this.addr, t), Se(e, t));
    }
  }
  function Om(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
        (i.uniform3i(this.addr, t.x, t.y, t.z),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z));
    else {
      if (Me(e, t)) return;
      (i.uniform3iv(this.addr, t), Se(e, t));
    }
  }
  function Bm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
        (i.uniform4i(this.addr, t.x, t.y, t.z, t.w),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z),
        (e[3] = t.w));
    else {
      if (Me(e, t)) return;
      (i.uniform4iv(this.addr, t), Se(e, t));
    }
  }
  function zm(i, t) {
    let e = this.cache;
    e[0] !== t && (i.uniform1ui(this.addr, t), (e[0] = t));
  }
  function Hm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y) &&
        (i.uniform2ui(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
    else {
      if (Me(e, t)) return;
      (i.uniform2uiv(this.addr, t), Se(e, t));
    }
  }
  function km(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
        (i.uniform3ui(this.addr, t.x, t.y, t.z),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z));
    else {
      if (Me(e, t)) return;
      (i.uniform3uiv(this.addr, t), Se(e, t));
    }
  }
  function Vm(i, t) {
    let e = this.cache;
    if (t.x !== void 0)
      (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
        (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w),
        (e[0] = t.x),
        (e[1] = t.y),
        (e[2] = t.z),
        (e[3] = t.w));
    else {
      if (Me(e, t)) return;
      (i.uniform4uiv(this.addr, t), Se(e, t));
    }
  }
  function Gm(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
    let r;
    (this.type === i.SAMPLER_2D_SHADOW
      ? ((Nh.compareFunction = cl), (r = Nh))
      : (r = tu),
      e.setTexture2D(t || r, s));
  }
  function Wm(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
      e.setTexture3D(t || nu, s));
  }
  function Xm(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
      e.setTextureCube(t || iu, s));
  }
  function qm(i, t, e) {
    let n = this.cache,
      s = e.allocateTextureUnit();
    (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
      e.setTexture2DArray(t || eu, s));
  }
  function Ym(i) {
    switch (i) {
      case 5126:
        return Rm;
      case 35664:
        return Cm;
      case 35665:
        return Im;
      case 35666:
        return Pm;
      case 35674:
        return Dm;
      case 35675:
        return Lm;
      case 35676:
        return Um;
      case 5124:
      case 35670:
        return Fm;
      case 35667:
      case 35671:
        return Nm;
      case 35668:
      case 35672:
        return Om;
      case 35669:
      case 35673:
        return Bm;
      case 5125:
        return zm;
      case 36294:
        return Hm;
      case 36295:
        return km;
      case 36296:
        return Vm;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return Gm;
      case 35679:
      case 36299:
      case 36307:
        return Wm;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return Xm;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return qm;
    }
  }
  function Zm(i, t) {
    i.uniform1fv(this.addr, t);
  }
  function $m(i, t) {
    let e = _s(t, this.size, 2);
    i.uniform2fv(this.addr, e);
  }
  function Km(i, t) {
    let e = _s(t, this.size, 3);
    i.uniform3fv(this.addr, e);
  }
  function Jm(i, t) {
    let e = _s(t, this.size, 4);
    i.uniform4fv(this.addr, e);
  }
  function jm(i, t) {
    let e = _s(t, this.size, 4);
    i.uniformMatrix2fv(this.addr, !1, e);
  }
  function Qm(i, t) {
    let e = _s(t, this.size, 9);
    i.uniformMatrix3fv(this.addr, !1, e);
  }
  function tg(i, t) {
    let e = _s(t, this.size, 16);
    i.uniformMatrix4fv(this.addr, !1, e);
  }
  function eg(i, t) {
    i.uniform1iv(this.addr, t);
  }
  function ng(i, t) {
    i.uniform2iv(this.addr, t);
  }
  function ig(i, t) {
    i.uniform3iv(this.addr, t);
  }
  function sg(i, t) {
    i.uniform4iv(this.addr, t);
  }
  function rg(i, t) {
    i.uniform1uiv(this.addr, t);
  }
  function og(i, t) {
    i.uniform2uiv(this.addr, t);
  }
  function ag(i, t) {
    i.uniform3uiv(this.addr, t);
  }
  function lg(i, t) {
    i.uniform4uiv(this.addr, t);
  }
  function cg(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = Qo(e, s);
    Me(n, r) || (i.uniform1iv(this.addr, r), Se(n, r));
    for (let o = 0; o !== s; ++o) e.setTexture2D(t[o] || tu, r[o]);
  }
  function hg(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = Qo(e, s);
    Me(n, r) || (i.uniform1iv(this.addr, r), Se(n, r));
    for (let o = 0; o !== s; ++o) e.setTexture3D(t[o] || nu, r[o]);
  }
  function ug(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = Qo(e, s);
    Me(n, r) || (i.uniform1iv(this.addr, r), Se(n, r));
    for (let o = 0; o !== s; ++o) e.setTextureCube(t[o] || iu, r[o]);
  }
  function dg(i, t, e) {
    let n = this.cache,
      s = t.length,
      r = Qo(e, s);
    Me(n, r) || (i.uniform1iv(this.addr, r), Se(n, r));
    for (let o = 0; o !== s; ++o) e.setTexture2DArray(t[o] || eu, r[o]);
  }
  function fg(i) {
    switch (i) {
      case 5126:
        return Zm;
      case 35664:
        return $m;
      case 35665:
        return Km;
      case 35666:
        return Jm;
      case 35674:
        return jm;
      case 35675:
        return Qm;
      case 35676:
        return tg;
      case 5124:
      case 35670:
        return eg;
      case 35667:
      case 35671:
        return ng;
      case 35668:
      case 35672:
        return ig;
      case 35669:
      case 35673:
        return sg;
      case 5125:
        return rg;
      case 36294:
        return og;
      case 36295:
        return ag;
      case 36296:
        return lg;
      case 35678:
      case 36198:
      case 36298:
      case 36306:
      case 35682:
        return cg;
      case 35679:
      case 36299:
      case 36307:
        return hg;
      case 35680:
      case 36300:
      case 36308:
      case 36293:
        return ug;
      case 36289:
      case 36303:
      case 36311:
      case 36292:
        return dg;
    }
  }
  var bl = class {
      constructor(t, e, n) {
        ((this.id = t),
          (this.addr = n),
          (this.cache = []),
          (this.type = e.type),
          (this.setValue = Ym(e.type)));
      }
    },
    El = class {
      constructor(t, e, n) {
        ((this.id = t),
          (this.addr = n),
          (this.cache = []),
          (this.type = e.type),
          (this.size = e.size),
          (this.setValue = fg(e.type)));
      }
    },
    Tl = class {
      constructor(t) {
        ((this.id = t), (this.seq = []), (this.map = {}));
      }
      setValue(t, e, n) {
        let s = this.seq;
        for (let r = 0, o = s.length; r !== o; ++r) {
          let a = s[r];
          a.setValue(t, e[a.id], n);
        }
      }
    },
    Sl = /(\w+)(\])?(\[|\.)?/g;
  function Vh(i, t) {
    (i.seq.push(t), (i.map[t.id] = t));
  }
  function pg(i, t, e) {
    let n = i.name,
      s = n.length;
    for (Sl.lastIndex = 0; ;) {
      let r = Sl.exec(n),
        o = Sl.lastIndex,
        a = r[1],
        l = r[2] === "]",
        c = r[3];
      if ((l && (a = a | 0), c === void 0 || (c === "[" && o + 2 === s))) {
        Vh(e, c === void 0 ? new bl(a, i, t) : new El(a, i, t));
        break;
      } else {
        let u = e.map[a];
        (u === void 0 && ((u = new Tl(a)), Vh(e, u)), (e = u));
      }
    }
  }
  var ms = class {
    constructor(t, e) {
      ((this.seq = []), (this.map = {}));
      let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
      for (let s = 0; s < n; ++s) {
        let r = t.getActiveUniform(e, s),
          o = t.getUniformLocation(e, r.name);
        pg(r, o, this);
      }
    }
    setValue(t, e, n, s) {
      let r = this.map[e];
      r !== void 0 && r.setValue(t, n, s);
    }
    setOptional(t, e, n) {
      let s = e[n];
      s !== void 0 && this.setValue(t, n, s);
    }
    static upload(t, e, n, s) {
      for (let r = 0, o = e.length; r !== o; ++r) {
        let a = e[r],
          l = n[a.id];
        l.needsUpdate !== !1 && a.setValue(t, l.value, s);
      }
    }
    static seqWithValue(t, e) {
      let n = [];
      for (let s = 0, r = t.length; s !== r; ++s) {
        let o = t[s];
        o.id in e && n.push(o);
      }
      return n;
    }
  };
  function Gh(i, t, e) {
    let n = i.createShader(t);
    return (i.shaderSource(n, e), i.compileShader(n), n);
  }
  var mg = 37297,
    gg = 0;
  function _g(i, t) {
    let e = i.split(`
`),
      n = [],
      s = Math.max(t - 6, 0),
      r = Math.min(t + 6, e.length);
    for (let o = s; o < r; o++) {
      let a = o + 1;
      n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
    }
    return n.join(`
`);
  }
  var Wh = new Ut();
  function vg(i) {
    Vt._getMatrix(Wh, Vt.workingColorSpace, i);
    let t = `mat3( ${Wh.elements.map((e) => e.toFixed(4))} )`;
    switch (Vt.getTransfer(i)) {
      case Us:
        return [t, "LinearTransferOETF"];
      case Zt:
        return [t, "sRGBTransferOETF"];
      default:
        return (
          console.warn("THREE.WebGLProgram: Unsupported color space: ", i),
          [t, "LinearTransferOETF"]
        );
    }
  }
  function Xh(i, t, e) {
    let n = i.getShaderParameter(t, i.COMPILE_STATUS),
      r = (i.getShaderInfoLog(t) || "").trim();
    if (n && r === "") return "";
    let o = /ERROR: 0:(\d+)/.exec(r);
    if (o) {
      let a = parseInt(o[1]);
      return (
        e.toUpperCase() +
        `

` +
        r +
        `

` +
        _g(i.getShaderSource(t), a)
      );
    } else return r;
  }
  function xg(i, t) {
    let e = vg(t);
    return [
      `vec4 ${i}( vec4 value ) {`,
      `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
      "}",
    ].join(`
`);
  }
  function yg(i, t) {
    let e;
    switch (t) {
      case lh:
        e = "Linear";
        break;
      case ch:
        e = "Reinhard";
        break;
      case hh:
        e = "Cineon";
        break;
      case uh:
        e = "ACESFilmic";
        break;
      case fh:
        e = "AgX";
        break;
      case ph:
        e = "Neutral";
        break;
      case dh:
        e = "Custom";
        break;
      default:
        (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t),
          (e = "Linear"));
    }
    return (
      "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }"
    );
  }
  var Jo = new C();
  function Mg() {
    Vt.getLuminanceCoefficients(Jo);
    let i = Jo.x.toFixed(4),
      t = Jo.y.toFixed(4),
      e = Jo.z.toFixed(4);
    return [
      "float luminance( const in vec3 rgb ) {",
      `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
      "	return dot( weights, rgb );",
      "}",
    ].join(`
`);
  }
  function Sg(i) {
    return [
      i.extensionClipCullDistance
        ? "#extension GL_ANGLE_clip_cull_distance : require"
        : "",
      i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
    ].filter(rr).join(`
`);
  }
  function bg(i) {
    let t = [];
    for (let e in i) {
      let n = i[e];
      n !== !1 && t.push("#define " + e + " " + n);
    }
    return t.join(`
`);
  }
  function Eg(i, t) {
    let e = {},
      n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
    for (let s = 0; s < n; s++) {
      let r = i.getActiveAttrib(t, s),
        o = r.name,
        a = 1;
      (r.type === i.FLOAT_MAT2 && (a = 2),
        r.type === i.FLOAT_MAT3 && (a = 3),
        r.type === i.FLOAT_MAT4 && (a = 4),
        (e[o] = {
          type: r.type,
          location: i.getAttribLocation(t, o),
          locationSize: a,
        }));
    }
    return e;
  }
  function rr(i) {
    return i !== "";
  }
  function qh(i, t) {
    let e =
      t.numSpotLightShadows +
      t.numSpotLightMaps -
      t.numSpotLightShadowsWithMaps;
    return i
      .replace(/NUM_DIR_LIGHTS/g, t.numDirLights)
      .replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights)
      .replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps)
      .replace(/NUM_SPOT_LIGHT_COORDS/g, e)
      .replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights)
      .replace(/NUM_POINT_LIGHTS/g, t.numPointLights)
      .replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights)
      .replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows)
      .replace(
        /NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,
        t.numSpotLightShadowsWithMaps,
      )
      .replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows)
      .replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
  }
  function Yh(i, t) {
    return i
      .replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes)
      .replace(
        /UNION_CLIPPING_PLANES/g,
        t.numClippingPlanes - t.numClipIntersection,
      );
  }
  var Tg = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function wl(i) {
    return i.replace(Tg, Ag);
  }
  var wg = new Map();
  function Ag(i, t) {
    let e = Ot[t];
    if (e === void 0) {
      let n = wg.get(t);
      if (n !== void 0)
        ((e = Ot[n]),
          console.warn(
            'THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',
            t,
            n,
          ));
      else throw new Error("Can not resolve #include <" + t + ">");
    }
    return wl(e);
  }
  var Rg =
    /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
  function Zh(i) {
    return i.replace(Rg, Cg);
  }
  function Cg(i, t, e, n) {
    let s = "";
    for (let r = parseInt(t); r < parseInt(e); r++)
      s += n
        .replace(/\[\s*i\s*\]/g, "[ " + r + " ]")
        .replace(/UNROLLED_LOOP_INDEX/g, r);
    return s;
  }
  function $h(i) {
    let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
    return (
      i.precision === "highp"
        ? (t += `
#define HIGH_PRECISION`)
        : i.precision === "mediump"
          ? (t += `
#define MEDIUM_PRECISION`)
          : i.precision === "lowp" &&
            (t += `
#define LOW_PRECISION`),
      t
    );
  }
  function Ig(i) {
    let t = "SHADOWMAP_TYPE_BASIC";
    return (
      i.shadowMapType === Ka
        ? (t = "SHADOWMAP_TYPE_PCF")
        : i.shadowMapType === kc
          ? (t = "SHADOWMAP_TYPE_PCF_SOFT")
          : i.shadowMapType === Sn && (t = "SHADOWMAP_TYPE_VSM"),
      t
    );
  }
  function Pg(i) {
    let t = "ENVMAP_TYPE_CUBE";
    if (i.envMap)
      switch (i.envMapMode) {
        case Si:
        case bi:
          t = "ENVMAP_TYPE_CUBE";
          break;
        case Qs:
          t = "ENVMAP_TYPE_CUBE_UV";
          break;
      }
    return t;
  }
  function Dg(i) {
    let t = "ENVMAP_MODE_REFLECTION";
    if (i.envMap)
      switch (i.envMapMode) {
        case bi:
          t = "ENVMAP_MODE_REFRACTION";
          break;
      }
    return t;
  }
  function Lg(i) {
    let t = "ENVMAP_BLENDING_NONE";
    if (i.envMap)
      switch (i.combine) {
        case Qa:
          t = "ENVMAP_BLENDING_MULTIPLY";
          break;
        case oh:
          t = "ENVMAP_BLENDING_MIX";
          break;
        case ah:
          t = "ENVMAP_BLENDING_ADD";
          break;
      }
    return t;
  }
  function Ug(i) {
    let t = i.envMapCubeUVHeight;
    if (t === null) return null;
    let e = Math.log2(t) - 2,
      n = 1 / t;
    return {
      texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)),
      texelHeight: n,
      maxMip: e,
    };
  }
  function Fg(i, t, e, n) {
    let s = i.getContext(),
      r = e.defines,
      o = e.vertexShader,
      a = e.fragmentShader,
      l = Ig(e),
      c = Pg(e),
      h = Dg(e),
      u = Lg(e),
      d = Ug(e),
      p = Sg(e),
      g = bg(r),
      v = s.createProgram(),
      m,
      f,
      T = e.glslVersion
        ? "#version " +
          e.glslVersion +
          `
`
        : "";
    (e.isRawShaderMaterial
      ? ((m = [
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          g,
        ].filter(rr).join(`
`)),
        m.length > 0 &&
          (m += `
`),
        (f = [
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          g,
        ].filter(rr).join(`
`)),
        f.length > 0 &&
          (f += `
`))
      : ((m = [
          $h(e),
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          g,
          e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
          e.batching ? "#define USE_BATCHING" : "",
          e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
          e.instancing ? "#define USE_INSTANCING" : "",
          e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
          e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
          e.useFog && e.fog ? "#define USE_FOG" : "",
          e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
          e.map ? "#define USE_MAP" : "",
          e.envMap ? "#define USE_ENVMAP" : "",
          e.envMap ? "#define " + h : "",
          e.lightMap ? "#define USE_LIGHTMAP" : "",
          e.aoMap ? "#define USE_AOMAP" : "",
          e.bumpMap ? "#define USE_BUMPMAP" : "",
          e.normalMap ? "#define USE_NORMALMAP" : "",
          e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
          e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          e.anisotropy ? "#define USE_ANISOTROPY" : "",
          e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          e.iridescenceThicknessMap
            ? "#define USE_IRIDESCENCE_THICKNESSMAP"
            : "",
          e.specularMap ? "#define USE_SPECULARMAP" : "",
          e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          e.metalnessMap ? "#define USE_METALNESSMAP" : "",
          e.alphaMap ? "#define USE_ALPHAMAP" : "",
          e.alphaHash ? "#define USE_ALPHAHASH" : "",
          e.transmission ? "#define USE_TRANSMISSION" : "",
          e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          e.mapUv ? "#define MAP_UV " + e.mapUv : "",
          e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
          e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
          e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
          e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
          e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
          e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
          e.displacementMapUv
            ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv
            : "",
          e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
          e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
          e.anisotropyMapUv
            ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv
            : "",
          e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
          e.clearcoatNormalMapUv
            ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv
            : "",
          e.clearcoatRoughnessMapUv
            ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv
            : "",
          e.iridescenceMapUv
            ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv
            : "",
          e.iridescenceThicknessMapUv
            ? "#define IRIDESCENCE_THICKNESSMAP_UV " +
              e.iridescenceThicknessMapUv
            : "",
          e.sheenColorMapUv
            ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv
            : "",
          e.sheenRoughnessMapUv
            ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv
            : "",
          e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
          e.specularColorMapUv
            ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv
            : "",
          e.specularIntensityMapUv
            ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv
            : "",
          e.transmissionMapUv
            ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv
            : "",
          e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
          e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
          e.vertexColors ? "#define USE_COLOR" : "",
          e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          e.vertexUv1s ? "#define USE_UV1" : "",
          e.vertexUv2s ? "#define USE_UV2" : "",
          e.vertexUv3s ? "#define USE_UV3" : "",
          e.pointsUvs ? "#define USE_POINTS_UV" : "",
          e.flatShading ? "#define FLAT_SHADED" : "",
          e.skinning ? "#define USE_SKINNING" : "",
          e.morphTargets ? "#define USE_MORPHTARGETS" : "",
          e.morphNormals && e.flatShading === !1
            ? "#define USE_MORPHNORMALS"
            : "",
          e.morphColors ? "#define USE_MORPHCOLORS" : "",
          e.morphTargetsCount > 0
            ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride
            : "",
          e.morphTargetsCount > 0
            ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount
            : "",
          e.doubleSided ? "#define DOUBLE_SIDED" : "",
          e.flipSided ? "#define FLIP_SIDED" : "",
          e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          e.shadowMapEnabled ? "#define " + l : "",
          e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
          e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          e.logarithmicDepthBuffer
            ? "#define USE_LOGARITHMIC_DEPTH_BUFFER"
            : "",
          e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
          "uniform mat4 modelMatrix;",
          "uniform mat4 modelViewMatrix;",
          "uniform mat4 projectionMatrix;",
          "uniform mat4 viewMatrix;",
          "uniform mat3 normalMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          "#ifdef USE_INSTANCING",
          "	attribute mat4 instanceMatrix;",
          "#endif",
          "#ifdef USE_INSTANCING_COLOR",
          "	attribute vec3 instanceColor;",
          "#endif",
          "#ifdef USE_INSTANCING_MORPH",
          "	uniform sampler2D morphTexture;",
          "#endif",
          "attribute vec3 position;",
          "attribute vec3 normal;",
          "attribute vec2 uv;",
          "#ifdef USE_UV1",
          "	attribute vec2 uv1;",
          "#endif",
          "#ifdef USE_UV2",
          "	attribute vec2 uv2;",
          "#endif",
          "#ifdef USE_UV3",
          "	attribute vec2 uv3;",
          "#endif",
          "#ifdef USE_TANGENT",
          "	attribute vec4 tangent;",
          "#endif",
          "#if defined( USE_COLOR_ALPHA )",
          "	attribute vec4 color;",
          "#elif defined( USE_COLOR )",
          "	attribute vec3 color;",
          "#endif",
          "#ifdef USE_SKINNING",
          "	attribute vec4 skinIndex;",
          "	attribute vec4 skinWeight;",
          "#endif",
          `
`,
        ].filter(rr).join(`
`)),
        (f = [
          $h(e),
          "#define SHADER_TYPE " + e.shaderType,
          "#define SHADER_NAME " + e.shaderName,
          g,
          e.useFog && e.fog ? "#define USE_FOG" : "",
          e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
          e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
          e.map ? "#define USE_MAP" : "",
          e.matcap ? "#define USE_MATCAP" : "",
          e.envMap ? "#define USE_ENVMAP" : "",
          e.envMap ? "#define " + c : "",
          e.envMap ? "#define " + h : "",
          e.envMap ? "#define " + u : "",
          d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "",
          d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "",
          d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "",
          e.lightMap ? "#define USE_LIGHTMAP" : "",
          e.aoMap ? "#define USE_AOMAP" : "",
          e.bumpMap ? "#define USE_BUMPMAP" : "",
          e.normalMap ? "#define USE_NORMALMAP" : "",
          e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
          e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
          e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
          e.anisotropy ? "#define USE_ANISOTROPY" : "",
          e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
          e.clearcoat ? "#define USE_CLEARCOAT" : "",
          e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
          e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
          e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
          e.dispersion ? "#define USE_DISPERSION" : "",
          e.iridescence ? "#define USE_IRIDESCENCE" : "",
          e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
          e.iridescenceThicknessMap
            ? "#define USE_IRIDESCENCE_THICKNESSMAP"
            : "",
          e.specularMap ? "#define USE_SPECULARMAP" : "",
          e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
          e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
          e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
          e.metalnessMap ? "#define USE_METALNESSMAP" : "",
          e.alphaMap ? "#define USE_ALPHAMAP" : "",
          e.alphaTest ? "#define USE_ALPHATEST" : "",
          e.alphaHash ? "#define USE_ALPHAHASH" : "",
          e.sheen ? "#define USE_SHEEN" : "",
          e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
          e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
          e.transmission ? "#define USE_TRANSMISSION" : "",
          e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
          e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
          e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
          e.vertexColors || e.instancingColor || e.batchingColor
            ? "#define USE_COLOR"
            : "",
          e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
          e.vertexUv1s ? "#define USE_UV1" : "",
          e.vertexUv2s ? "#define USE_UV2" : "",
          e.vertexUv3s ? "#define USE_UV3" : "",
          e.pointsUvs ? "#define USE_POINTS_UV" : "",
          e.gradientMap ? "#define USE_GRADIENTMAP" : "",
          e.flatShading ? "#define FLAT_SHADED" : "",
          e.doubleSided ? "#define DOUBLE_SIDED" : "",
          e.flipSided ? "#define FLIP_SIDED" : "",
          e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
          e.shadowMapEnabled ? "#define " + l : "",
          e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
          e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
          e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
          e.decodeVideoTextureEmissive
            ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE"
            : "",
          e.logarithmicDepthBuffer
            ? "#define USE_LOGARITHMIC_DEPTH_BUFFER"
            : "",
          e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
          "uniform mat4 viewMatrix;",
          "uniform vec3 cameraPosition;",
          "uniform bool isOrthographic;",
          e.toneMapping !== pn ? "#define TONE_MAPPING" : "",
          e.toneMapping !== pn ? Ot.tonemapping_pars_fragment : "",
          e.toneMapping !== pn ? yg("toneMapping", e.toneMapping) : "",
          e.dithering ? "#define DITHERING" : "",
          e.opaque ? "#define OPAQUE" : "",
          Ot.colorspace_pars_fragment,
          xg("linearToOutputTexel", e.outputColorSpace),
          Mg(),
          e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
          `
`,
        ].filter(rr).join(`
`))),
      (o = wl(o)),
      (o = qh(o, e)),
      (o = Yh(o, e)),
      (a = wl(a)),
      (a = qh(a, e)),
      (a = Yh(a, e)),
      (o = Zh(o)),
      (a = Zh(a)),
      e.isRawShaderMaterial !== !0 &&
        ((T = `#version 300 es
`),
        (m =
          [
            p,
            "#define attribute in",
            "#define varying out",
            "#define texture2D texture",
          ].join(`
`) +
          `
` +
          m),
        (f =
          [
            "#define varying in",
            e.glslVersion === hl
              ? ""
              : "layout(location = 0) out highp vec4 pc_fragColor;",
            e.glslVersion === hl ? "" : "#define gl_FragColor pc_fragColor",
            "#define gl_FragDepthEXT gl_FragDepth",
            "#define texture2D texture",
            "#define textureCube texture",
            "#define texture2DProj textureProj",
            "#define texture2DLodEXT textureLod",
            "#define texture2DProjLodEXT textureProjLod",
            "#define textureCubeLodEXT textureLod",
            "#define texture2DGradEXT textureGrad",
            "#define texture2DProjGradEXT textureProjGrad",
            "#define textureCubeGradEXT textureGrad",
          ].join(`
`) +
          `
` +
          f)));
    let b = T + m + o,
      S = T + f + a,
      R = Gh(s, s.VERTEX_SHADER, b),
      w = Gh(s, s.FRAGMENT_SHADER, S);
    (s.attachShader(v, R),
      s.attachShader(v, w),
      e.index0AttributeName !== void 0
        ? s.bindAttribLocation(v, 0, e.index0AttributeName)
        : e.morphTargets === !0 && s.bindAttribLocation(v, 0, "position"),
      s.linkProgram(v));
    function I(P) {
      if (i.debug.checkShaderErrors) {
        let O = s.getProgramInfoLog(v) || "",
          H = s.getShaderInfoLog(R) || "",
          G = s.getShaderInfoLog(w) || "",
          q = O.trim(),
          W = H.trim(),
          et = G.trim(),
          k = !0,
          rt = !0;
        if (s.getProgramParameter(v, s.LINK_STATUS) === !1)
          if (((k = !1), typeof i.debug.onShaderError == "function"))
            i.debug.onShaderError(s, v, R, w);
          else {
            let ht = Xh(s, R, "vertex"),
              bt = Xh(s, w, "fragment");
            console.error(
              "THREE.WebGLProgram: Shader Error " +
                s.getError() +
                " - VALIDATE_STATUS " +
                s.getProgramParameter(v, s.VALIDATE_STATUS) +
                `

Material Name: ` +
                P.name +
                `
Material Type: ` +
                P.type +
                `

Program Info Log: ` +
                q +
                `
` +
                ht +
                `
` +
                bt,
            );
          }
        else
          q !== ""
            ? console.warn("THREE.WebGLProgram: Program Info Log:", q)
            : (W === "" || et === "") && (rt = !1);
        rt &&
          (P.diagnostics = {
            runnable: k,
            programLog: q,
            vertexShader: { log: W, prefix: m },
            fragmentShader: { log: et, prefix: f },
          });
      }
      (s.deleteShader(R),
        s.deleteShader(w),
        (L = new ms(s, v)),
        (M = Eg(s, v)));
    }
    let L;
    this.getUniforms = function () {
      return (L === void 0 && I(this), L);
    };
    let M;
    this.getAttributes = function () {
      return (M === void 0 && I(this), M);
    };
    let y = e.rendererExtensionParallelShaderCompile === !1;
    return (
      (this.isReady = function () {
        return (y === !1 && (y = s.getProgramParameter(v, mg)), y);
      }),
      (this.destroy = function () {
        (n.releaseStatesOfProgram(this),
          s.deleteProgram(v),
          (this.program = void 0));
      }),
      (this.type = e.shaderType),
      (this.name = e.shaderName),
      (this.id = gg++),
      (this.cacheKey = t),
      (this.usedTimes = 1),
      (this.program = v),
      (this.vertexShader = R),
      (this.fragmentShader = w),
      this
    );
  }
  var Ng = 0,
    Al = class {
      constructor() {
        ((this.shaderCache = new Map()), (this.materialCache = new Map()));
      }
      update(t) {
        let e = t.vertexShader,
          n = t.fragmentShader,
          s = this._getShaderStage(e),
          r = this._getShaderStage(n),
          o = this._getShaderCacheForMaterial(t);
        return (
          o.has(s) === !1 && (o.add(s), s.usedTimes++),
          o.has(r) === !1 && (o.add(r), r.usedTimes++),
          this
        );
      }
      remove(t) {
        let e = this.materialCache.get(t);
        for (let n of e)
          (n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code));
        return (this.materialCache.delete(t), this);
      }
      getVertexShaderID(t) {
        return this._getShaderStage(t.vertexShader).id;
      }
      getFragmentShaderID(t) {
        return this._getShaderStage(t.fragmentShader).id;
      }
      dispose() {
        (this.shaderCache.clear(), this.materialCache.clear());
      }
      _getShaderCacheForMaterial(t) {
        let e = this.materialCache,
          n = e.get(t);
        return (n === void 0 && ((n = new Set()), e.set(t, n)), n);
      }
      _getShaderStage(t) {
        let e = this.shaderCache,
          n = e.get(t);
        return (n === void 0 && ((n = new Rl(t)), e.set(t, n)), n);
      }
    },
    Rl = class {
      constructor(t) {
        ((this.id = Ng++), (this.code = t), (this.usedTimes = 0));
      }
    };
  function Og(i, t, e, n, s, r, o) {
    let a = new ji(),
      l = new Al(),
      c = new Set(),
      h = [],
      u = s.logarithmicDepthBuffer,
      d = s.vertexTextures,
      p = s.precision,
      g = {
        MeshDepthMaterial: "depth",
        MeshDistanceMaterial: "distanceRGBA",
        MeshNormalMaterial: "normal",
        MeshBasicMaterial: "basic",
        MeshLambertMaterial: "lambert",
        MeshPhongMaterial: "phong",
        MeshToonMaterial: "toon",
        MeshStandardMaterial: "physical",
        MeshPhysicalMaterial: "physical",
        MeshMatcapMaterial: "matcap",
        LineBasicMaterial: "basic",
        LineDashedMaterial: "dashed",
        PointsMaterial: "points",
        ShadowMaterial: "shadow",
        SpriteMaterial: "sprite",
      };
    function v(M) {
      return (c.add(M), M === 0 ? "uv" : `uv${M}`);
    }
    function m(M, y, P, O, H) {
      let G = O.fog,
        q = H.geometry,
        W = M.isMeshStandardMaterial ? O.environment : null,
        et = (M.isMeshStandardMaterial ? e : t).get(M.envMap || W),
        k = et && et.mapping === Qs ? et.image.height : null,
        rt = g[M.type];
      M.precision !== null &&
        ((p = s.getMaxPrecision(M.precision)),
        p !== M.precision &&
          console.warn(
            "THREE.WebGLProgram.getParameters:",
            M.precision,
            "not supported, using",
            p,
            "instead.",
          ));
      let ht =
          q.morphAttributes.position ||
          q.morphAttributes.normal ||
          q.morphAttributes.color,
        bt = ht !== void 0 ? ht.length : 0,
        zt = 0;
      (q.morphAttributes.position !== void 0 && (zt = 1),
        q.morphAttributes.normal !== void 0 && (zt = 2),
        q.morphAttributes.color !== void 0 && (zt = 3));
      let Qt, ae, Wt, Y;
      if (rt) {
        let Xt = En[rt];
        ((Qt = Xt.vertexShader), (ae = Xt.fragmentShader));
      } else
        ((Qt = M.vertexShader),
          (ae = M.fragmentShader),
          l.update(M),
          (Wt = l.getVertexShaderID(M)),
          (Y = l.getFragmentShaderID(M)));
      let K = i.getRenderTarget(),
        ft = i.state.buffers.depth.getReversed(),
        Pt = H.isInstancedMesh === !0,
        St = H.isBatchedMesh === !0,
        kt = !!M.map,
        Ie = !!M.matcap,
        A = !!et,
        le = !!M.aoMap,
        Lt = !!M.lightMap,
        Ct = !!M.bumpMap,
        gt = !!M.normalMap,
        ce = !!M.displacementMap,
        _t = !!M.emissiveMap,
        Nt = !!M.metalnessMap,
        Ee = !!M.roughnessMap,
        me = M.anisotropy > 0,
        E = M.clearcoat > 0,
        _ = M.dispersion > 0,
        N = M.iridescence > 0,
        X = M.sheen > 0,
        $ = M.transmission > 0,
        V = me && !!M.anisotropyMap,
        Mt = E && !!M.clearcoatMap,
        nt = E && !!M.clearcoatNormalMap,
        vt = E && !!M.clearcoatRoughnessMap,
        xt = N && !!M.iridescenceMap,
        Q = N && !!M.iridescenceThicknessMap,
        lt = X && !!M.sheenColorMap,
        Rt = X && !!M.sheenRoughnessMap,
        yt = !!M.specularMap,
        ot = !!M.specularColorMap,
        Ft = !!M.specularIntensityMap,
        D = $ && !!M.transmissionMap,
        tt = $ && !!M.thicknessMap,
        it = !!M.gradientMap,
        dt = !!M.alphaMap,
        J = M.alphaTest > 0,
        Z = !!M.alphaHash,
        mt = !!M.extensions,
        Dt = pn;
      M.toneMapped &&
        (K === null || K.isXRRenderTarget === !0) &&
        (Dt = i.toneMapping);
      let te = {
        shaderID: rt,
        shaderType: M.type,
        shaderName: M.name,
        vertexShader: Qt,
        fragmentShader: ae,
        defines: M.defines,
        customVertexShaderID: Wt,
        customFragmentShaderID: Y,
        isRawShaderMaterial: M.isRawShaderMaterial === !0,
        glslVersion: M.glslVersion,
        precision: p,
        batching: St,
        batchingColor: St && H._colorsTexture !== null,
        instancing: Pt,
        instancingColor: Pt && H.instanceColor !== null,
        instancingMorph: Pt && H.morphTexture !== null,
        supportsVertexTextures: d,
        outputColorSpace:
          K === null
            ? i.outputColorSpace
            : K.isXRRenderTarget === !0
              ? K.texture.colorSpace
              : mi,
        alphaToCoverage: !!M.alphaToCoverage,
        map: kt,
        matcap: Ie,
        envMap: A,
        envMapMode: A && et.mapping,
        envMapCubeUVHeight: k,
        aoMap: le,
        lightMap: Lt,
        bumpMap: Ct,
        normalMap: gt,
        displacementMap: d && ce,
        emissiveMap: _t,
        normalMapObjectSpace: gt && M.normalMapType === vh,
        normalMapTangentSpace: gt && M.normalMapType === ll,
        metalnessMap: Nt,
        roughnessMap: Ee,
        anisotropy: me,
        anisotropyMap: V,
        clearcoat: E,
        clearcoatMap: Mt,
        clearcoatNormalMap: nt,
        clearcoatRoughnessMap: vt,
        dispersion: _,
        iridescence: N,
        iridescenceMap: xt,
        iridescenceThicknessMap: Q,
        sheen: X,
        sheenColorMap: lt,
        sheenRoughnessMap: Rt,
        specularMap: yt,
        specularColorMap: ot,
        specularIntensityMap: Ft,
        transmission: $,
        transmissionMap: D,
        thicknessMap: tt,
        gradientMap: it,
        opaque:
          M.transparent === !1 && M.blending === fi && M.alphaToCoverage === !1,
        alphaMap: dt,
        alphaTest: J,
        alphaHash: Z,
        combine: M.combine,
        mapUv: kt && v(M.map.channel),
        aoMapUv: le && v(M.aoMap.channel),
        lightMapUv: Lt && v(M.lightMap.channel),
        bumpMapUv: Ct && v(M.bumpMap.channel),
        normalMapUv: gt && v(M.normalMap.channel),
        displacementMapUv: ce && v(M.displacementMap.channel),
        emissiveMapUv: _t && v(M.emissiveMap.channel),
        metalnessMapUv: Nt && v(M.metalnessMap.channel),
        roughnessMapUv: Ee && v(M.roughnessMap.channel),
        anisotropyMapUv: V && v(M.anisotropyMap.channel),
        clearcoatMapUv: Mt && v(M.clearcoatMap.channel),
        clearcoatNormalMapUv: nt && v(M.clearcoatNormalMap.channel),
        clearcoatRoughnessMapUv: vt && v(M.clearcoatRoughnessMap.channel),
        iridescenceMapUv: xt && v(M.iridescenceMap.channel),
        iridescenceThicknessMapUv: Q && v(M.iridescenceThicknessMap.channel),
        sheenColorMapUv: lt && v(M.sheenColorMap.channel),
        sheenRoughnessMapUv: Rt && v(M.sheenRoughnessMap.channel),
        specularMapUv: yt && v(M.specularMap.channel),
        specularColorMapUv: ot && v(M.specularColorMap.channel),
        specularIntensityMapUv: Ft && v(M.specularIntensityMap.channel),
        transmissionMapUv: D && v(M.transmissionMap.channel),
        thicknessMapUv: tt && v(M.thicknessMap.channel),
        alphaMapUv: dt && v(M.alphaMap.channel),
        vertexTangents: !!q.attributes.tangent && (gt || me),
        vertexColors: M.vertexColors,
        vertexAlphas:
          M.vertexColors === !0 &&
          !!q.attributes.color &&
          q.attributes.color.itemSize === 4,
        pointsUvs: H.isPoints === !0 && !!q.attributes.uv && (kt || dt),
        fog: !!G,
        useFog: M.fog === !0,
        fogExp2: !!G && G.isFogExp2,
        flatShading: M.flatShading === !0 && M.wireframe === !1,
        sizeAttenuation: M.sizeAttenuation === !0,
        logarithmicDepthBuffer: u,
        reversedDepthBuffer: ft,
        skinning: H.isSkinnedMesh === !0,
        morphTargets: q.morphAttributes.position !== void 0,
        morphNormals: q.morphAttributes.normal !== void 0,
        morphColors: q.morphAttributes.color !== void 0,
        morphTargetsCount: bt,
        morphTextureStride: zt,
        numDirLights: y.directional.length,
        numPointLights: y.point.length,
        numSpotLights: y.spot.length,
        numSpotLightMaps: y.spotLightMap.length,
        numRectAreaLights: y.rectArea.length,
        numHemiLights: y.hemi.length,
        numDirLightShadows: y.directionalShadowMap.length,
        numPointLightShadows: y.pointShadowMap.length,
        numSpotLightShadows: y.spotShadowMap.length,
        numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps,
        numLightProbes: y.numLightProbes,
        numClippingPlanes: o.numPlanes,
        numClipIntersection: o.numIntersection,
        dithering: M.dithering,
        shadowMapEnabled: i.shadowMap.enabled && P.length > 0,
        shadowMapType: i.shadowMap.type,
        toneMapping: Dt,
        decodeVideoTexture:
          kt &&
          M.map.isVideoTexture === !0 &&
          Vt.getTransfer(M.map.colorSpace) === Zt,
        decodeVideoTextureEmissive:
          _t &&
          M.emissiveMap.isVideoTexture === !0 &&
          Vt.getTransfer(M.emissiveMap.colorSpace) === Zt,
        premultipliedAlpha: M.premultipliedAlpha,
        doubleSided: M.side === je,
        flipSided: M.side === Ce,
        useDepthPacking: M.depthPacking >= 0,
        depthPacking: M.depthPacking || 0,
        index0AttributeName: M.index0AttributeName,
        extensionClipCullDistance:
          mt &&
          M.extensions.clipCullDistance === !0 &&
          n.has("WEBGL_clip_cull_distance"),
        extensionMultiDraw:
          ((mt && M.extensions.multiDraw === !0) || St) &&
          n.has("WEBGL_multi_draw"),
        rendererExtensionParallelShaderCompile: n.has(
          "KHR_parallel_shader_compile",
        ),
        customProgramCacheKey: M.customProgramCacheKey(),
      };
      return (
        (te.vertexUv1s = c.has(1)),
        (te.vertexUv2s = c.has(2)),
        (te.vertexUv3s = c.has(3)),
        c.clear(),
        te
      );
    }
    function f(M) {
      let y = [];
      if (
        (M.shaderID
          ? y.push(M.shaderID)
          : (y.push(M.customVertexShaderID), y.push(M.customFragmentShaderID)),
        M.defines !== void 0)
      )
        for (let P in M.defines) (y.push(P), y.push(M.defines[P]));
      return (
        M.isRawShaderMaterial === !1 &&
          (T(y, M), b(y, M), y.push(i.outputColorSpace)),
        y.push(M.customProgramCacheKey),
        y.join()
      );
    }
    function T(M, y) {
      (M.push(y.precision),
        M.push(y.outputColorSpace),
        M.push(y.envMapMode),
        M.push(y.envMapCubeUVHeight),
        M.push(y.mapUv),
        M.push(y.alphaMapUv),
        M.push(y.lightMapUv),
        M.push(y.aoMapUv),
        M.push(y.bumpMapUv),
        M.push(y.normalMapUv),
        M.push(y.displacementMapUv),
        M.push(y.emissiveMapUv),
        M.push(y.metalnessMapUv),
        M.push(y.roughnessMapUv),
        M.push(y.anisotropyMapUv),
        M.push(y.clearcoatMapUv),
        M.push(y.clearcoatNormalMapUv),
        M.push(y.clearcoatRoughnessMapUv),
        M.push(y.iridescenceMapUv),
        M.push(y.iridescenceThicknessMapUv),
        M.push(y.sheenColorMapUv),
        M.push(y.sheenRoughnessMapUv),
        M.push(y.specularMapUv),
        M.push(y.specularColorMapUv),
        M.push(y.specularIntensityMapUv),
        M.push(y.transmissionMapUv),
        M.push(y.thicknessMapUv),
        M.push(y.combine),
        M.push(y.fogExp2),
        M.push(y.sizeAttenuation),
        M.push(y.morphTargetsCount),
        M.push(y.morphAttributeCount),
        M.push(y.numDirLights),
        M.push(y.numPointLights),
        M.push(y.numSpotLights),
        M.push(y.numSpotLightMaps),
        M.push(y.numHemiLights),
        M.push(y.numRectAreaLights),
        M.push(y.numDirLightShadows),
        M.push(y.numPointLightShadows),
        M.push(y.numSpotLightShadows),
        M.push(y.numSpotLightShadowsWithMaps),
        M.push(y.numLightProbes),
        M.push(y.shadowMapType),
        M.push(y.toneMapping),
        M.push(y.numClippingPlanes),
        M.push(y.numClipIntersection),
        M.push(y.depthPacking));
    }
    function b(M, y) {
      (a.disableAll(),
        y.supportsVertexTextures && a.enable(0),
        y.instancing && a.enable(1),
        y.instancingColor && a.enable(2),
        y.instancingMorph && a.enable(3),
        y.matcap && a.enable(4),
        y.envMap && a.enable(5),
        y.normalMapObjectSpace && a.enable(6),
        y.normalMapTangentSpace && a.enable(7),
        y.clearcoat && a.enable(8),
        y.iridescence && a.enable(9),
        y.alphaTest && a.enable(10),
        y.vertexColors && a.enable(11),
        y.vertexAlphas && a.enable(12),
        y.vertexUv1s && a.enable(13),
        y.vertexUv2s && a.enable(14),
        y.vertexUv3s && a.enable(15),
        y.vertexTangents && a.enable(16),
        y.anisotropy && a.enable(17),
        y.alphaHash && a.enable(18),
        y.batching && a.enable(19),
        y.dispersion && a.enable(20),
        y.batchingColor && a.enable(21),
        y.gradientMap && a.enable(22),
        M.push(a.mask),
        a.disableAll(),
        y.fog && a.enable(0),
        y.useFog && a.enable(1),
        y.flatShading && a.enable(2),
        y.logarithmicDepthBuffer && a.enable(3),
        y.reversedDepthBuffer && a.enable(4),
        y.skinning && a.enable(5),
        y.morphTargets && a.enable(6),
        y.morphNormals && a.enable(7),
        y.morphColors && a.enable(8),
        y.premultipliedAlpha && a.enable(9),
        y.shadowMapEnabled && a.enable(10),
        y.doubleSided && a.enable(11),
        y.flipSided && a.enable(12),
        y.useDepthPacking && a.enable(13),
        y.dithering && a.enable(14),
        y.transmission && a.enable(15),
        y.sheen && a.enable(16),
        y.opaque && a.enable(17),
        y.pointsUvs && a.enable(18),
        y.decodeVideoTexture && a.enable(19),
        y.decodeVideoTextureEmissive && a.enable(20),
        y.alphaToCoverage && a.enable(21),
        M.push(a.mask));
    }
    function S(M) {
      let y = g[M.type],
        P;
      if (y) {
        let O = En[y];
        P = Zo.clone(O.uniforms);
      } else P = M.uniforms;
      return P;
    }
    function R(M, y) {
      let P;
      for (let O = 0, H = h.length; O < H; O++) {
        let G = h[O];
        if (G.cacheKey === y) {
          ((P = G), ++P.usedTimes);
          break;
        }
      }
      return (P === void 0 && ((P = new Fg(i, y, M, r)), h.push(P)), P);
    }
    function w(M) {
      if (--M.usedTimes === 0) {
        let y = h.indexOf(M);
        ((h[y] = h[h.length - 1]), h.pop(), M.destroy());
      }
    }
    function I(M) {
      l.remove(M);
    }
    function L() {
      l.dispose();
    }
    return {
      getParameters: m,
      getProgramCacheKey: f,
      getUniforms: S,
      acquireProgram: R,
      releaseProgram: w,
      releaseShaderCache: I,
      programs: h,
      dispose: L,
    };
  }
  function Bg() {
    let i = new WeakMap();
    function t(o) {
      return i.has(o);
    }
    function e(o) {
      let a = i.get(o);
      return (a === void 0 && ((a = {}), i.set(o, a)), a);
    }
    function n(o) {
      i.delete(o);
    }
    function s(o, a, l) {
      i.get(o)[a] = l;
    }
    function r() {
      i = new WeakMap();
    }
    return { has: t, get: e, remove: n, update: s, dispose: r };
  }
  function zg(i, t) {
    return i.groupOrder !== t.groupOrder
      ? i.groupOrder - t.groupOrder
      : i.renderOrder !== t.renderOrder
        ? i.renderOrder - t.renderOrder
        : i.material.id !== t.material.id
          ? i.material.id - t.material.id
          : i.z !== t.z
            ? i.z - t.z
            : i.id - t.id;
  }
  function Kh(i, t) {
    return i.groupOrder !== t.groupOrder
      ? i.groupOrder - t.groupOrder
      : i.renderOrder !== t.renderOrder
        ? i.renderOrder - t.renderOrder
        : i.z !== t.z
          ? t.z - i.z
          : i.id - t.id;
  }
  function Jh() {
    let i = [],
      t = 0,
      e = [],
      n = [],
      s = [];
    function r() {
      ((t = 0), (e.length = 0), (n.length = 0), (s.length = 0));
    }
    function o(u, d, p, g, v, m) {
      let f = i[t];
      return (
        f === void 0
          ? ((f = {
              id: u.id,
              object: u,
              geometry: d,
              material: p,
              groupOrder: g,
              renderOrder: u.renderOrder,
              z: v,
              group: m,
            }),
            (i[t] = f))
          : ((f.id = u.id),
            (f.object = u),
            (f.geometry = d),
            (f.material = p),
            (f.groupOrder = g),
            (f.renderOrder = u.renderOrder),
            (f.z = v),
            (f.group = m)),
        t++,
        f
      );
    }
    function a(u, d, p, g, v, m) {
      let f = o(u, d, p, g, v, m);
      p.transmission > 0
        ? n.push(f)
        : p.transparent === !0
          ? s.push(f)
          : e.push(f);
    }
    function l(u, d, p, g, v, m) {
      let f = o(u, d, p, g, v, m);
      p.transmission > 0
        ? n.unshift(f)
        : p.transparent === !0
          ? s.unshift(f)
          : e.unshift(f);
    }
    function c(u, d) {
      (e.length > 1 && e.sort(u || zg),
        n.length > 1 && n.sort(d || Kh),
        s.length > 1 && s.sort(d || Kh));
    }
    function h() {
      for (let u = t, d = i.length; u < d; u++) {
        let p = i[u];
        if (p.id === null) break;
        ((p.id = null),
          (p.object = null),
          (p.geometry = null),
          (p.material = null),
          (p.group = null));
      }
    }
    return {
      opaque: e,
      transmissive: n,
      transparent: s,
      init: r,
      push: a,
      unshift: l,
      finish: h,
      sort: c,
    };
  }
  function Hg() {
    let i = new WeakMap();
    function t(n, s) {
      let r = i.get(n),
        o;
      return (
        r === void 0
          ? ((o = new Jh()), i.set(n, [o]))
          : s >= r.length
            ? ((o = new Jh()), r.push(o))
            : (o = r[s]),
        o
      );
    }
    function e() {
      i = new WeakMap();
    }
    return { get: t, dispose: e };
  }
  function kg() {
    let i = {};
    return {
      get: function (t) {
        if (i[t.id] !== void 0) return i[t.id];
        let e;
        switch (t.type) {
          case "DirectionalLight":
            e = { direction: new C(), color: new wt() };
            break;
          case "SpotLight":
            e = {
              position: new C(),
              direction: new C(),
              color: new wt(),
              distance: 0,
              coneCos: 0,
              penumbraCos: 0,
              decay: 0,
            };
            break;
          case "PointLight":
            e = { position: new C(), color: new wt(), distance: 0, decay: 0 };
            break;
          case "HemisphereLight":
            e = {
              direction: new C(),
              skyColor: new wt(),
              groundColor: new wt(),
            };
            break;
          case "RectAreaLight":
            e = {
              color: new wt(),
              position: new C(),
              halfWidth: new C(),
              halfHeight: new C(),
            };
            break;
        }
        return ((i[t.id] = e), e);
      },
    };
  }
  function Vg() {
    let i = {};
    return {
      get: function (t) {
        if (i[t.id] !== void 0) return i[t.id];
        let e;
        switch (t.type) {
          case "DirectionalLight":
            e = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new ct(),
            };
            break;
          case "SpotLight":
            e = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new ct(),
            };
            break;
          case "PointLight":
            e = {
              shadowIntensity: 1,
              shadowBias: 0,
              shadowNormalBias: 0,
              shadowRadius: 1,
              shadowMapSize: new ct(),
              shadowCameraNear: 1,
              shadowCameraFar: 1e3,
            };
            break;
        }
        return ((i[t.id] = e), e);
      },
    };
  }
  var Gg = 0;
  function Wg(i, t) {
    return (
      (t.castShadow ? 2 : 0) -
      (i.castShadow ? 2 : 0) +
      (t.map ? 1 : 0) -
      (i.map ? 1 : 0)
    );
  }
  function Xg(i) {
    let t = new kg(),
      e = Vg(),
      n = {
        version: 0,
        hash: {
          directionalLength: -1,
          pointLength: -1,
          spotLength: -1,
          rectAreaLength: -1,
          hemiLength: -1,
          numDirectionalShadows: -1,
          numPointShadows: -1,
          numSpotShadows: -1,
          numSpotMaps: -1,
          numLightProbes: -1,
        },
        ambient: [0, 0, 0],
        probe: [],
        directional: [],
        directionalShadow: [],
        directionalShadowMap: [],
        directionalShadowMatrix: [],
        spot: [],
        spotLightMap: [],
        spotShadow: [],
        spotShadowMap: [],
        spotLightMatrix: [],
        rectArea: [],
        rectAreaLTC1: null,
        rectAreaLTC2: null,
        point: [],
        pointShadow: [],
        pointShadowMap: [],
        pointShadowMatrix: [],
        hemi: [],
        numSpotLightShadowsWithMaps: 0,
        numLightProbes: 0,
      };
    for (let c = 0; c < 9; c++) n.probe.push(new C());
    let s = new C(),
      r = new qt(),
      o = new qt();
    function a(c) {
      let h = 0,
        u = 0,
        d = 0;
      for (let M = 0; M < 9; M++) n.probe[M].set(0, 0, 0);
      let p = 0,
        g = 0,
        v = 0,
        m = 0,
        f = 0,
        T = 0,
        b = 0,
        S = 0,
        R = 0,
        w = 0,
        I = 0;
      c.sort(Wg);
      for (let M = 0, y = c.length; M < y; M++) {
        let P = c[M],
          O = P.color,
          H = P.intensity,
          G = P.distance,
          q = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
        if (P.isAmbientLight) ((h += O.r * H), (u += O.g * H), (d += O.b * H));
        else if (P.isLightProbe) {
          for (let W = 0; W < 9; W++)
            n.probe[W].addScaledVector(P.sh.coefficients[W], H);
          I++;
        } else if (P.isDirectionalLight) {
          let W = t.get(P);
          if (
            (W.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow)
          ) {
            let et = P.shadow,
              k = e.get(P);
            ((k.shadowIntensity = et.intensity),
              (k.shadowBias = et.bias),
              (k.shadowNormalBias = et.normalBias),
              (k.shadowRadius = et.radius),
              (k.shadowMapSize = et.mapSize),
              (n.directionalShadow[p] = k),
              (n.directionalShadowMap[p] = q),
              (n.directionalShadowMatrix[p] = P.shadow.matrix),
              T++);
          }
          ((n.directional[p] = W), p++);
        } else if (P.isSpotLight) {
          let W = t.get(P);
          (W.position.setFromMatrixPosition(P.matrixWorld),
            W.color.copy(O).multiplyScalar(H),
            (W.distance = G),
            (W.coneCos = Math.cos(P.angle)),
            (W.penumbraCos = Math.cos(P.angle * (1 - P.penumbra))),
            (W.decay = P.decay),
            (n.spot[v] = W));
          let et = P.shadow;
          if (
            (P.map &&
              ((n.spotLightMap[R] = P.map),
              R++,
              et.updateMatrices(P),
              P.castShadow && w++),
            (n.spotLightMatrix[v] = et.matrix),
            P.castShadow)
          ) {
            let k = e.get(P);
            ((k.shadowIntensity = et.intensity),
              (k.shadowBias = et.bias),
              (k.shadowNormalBias = et.normalBias),
              (k.shadowRadius = et.radius),
              (k.shadowMapSize = et.mapSize),
              (n.spotShadow[v] = k),
              (n.spotShadowMap[v] = q),
              S++);
          }
          v++;
        } else if (P.isRectAreaLight) {
          let W = t.get(P);
          (W.color.copy(O).multiplyScalar(H),
            W.halfWidth.set(P.width * 0.5, 0, 0),
            W.halfHeight.set(0, P.height * 0.5, 0),
            (n.rectArea[m] = W),
            m++);
        } else if (P.isPointLight) {
          let W = t.get(P);
          if (
            (W.color.copy(P.color).multiplyScalar(P.intensity),
            (W.distance = P.distance),
            (W.decay = P.decay),
            P.castShadow)
          ) {
            let et = P.shadow,
              k = e.get(P);
            ((k.shadowIntensity = et.intensity),
              (k.shadowBias = et.bias),
              (k.shadowNormalBias = et.normalBias),
              (k.shadowRadius = et.radius),
              (k.shadowMapSize = et.mapSize),
              (k.shadowCameraNear = et.camera.near),
              (k.shadowCameraFar = et.camera.far),
              (n.pointShadow[g] = k),
              (n.pointShadowMap[g] = q),
              (n.pointShadowMatrix[g] = P.shadow.matrix),
              b++);
          }
          ((n.point[g] = W), g++);
        } else if (P.isHemisphereLight) {
          let W = t.get(P);
          (W.skyColor.copy(P.color).multiplyScalar(H),
            W.groundColor.copy(P.groundColor).multiplyScalar(H),
            (n.hemi[f] = W),
            f++);
        }
      }
      (m > 0 &&
        (i.has("OES_texture_float_linear") === !0
          ? ((n.rectAreaLTC1 = st.LTC_FLOAT_1),
            (n.rectAreaLTC2 = st.LTC_FLOAT_2))
          : ((n.rectAreaLTC1 = st.LTC_HALF_1),
            (n.rectAreaLTC2 = st.LTC_HALF_2))),
        (n.ambient[0] = h),
        (n.ambient[1] = u),
        (n.ambient[2] = d));
      let L = n.hash;
      (L.directionalLength !== p ||
        L.pointLength !== g ||
        L.spotLength !== v ||
        L.rectAreaLength !== m ||
        L.hemiLength !== f ||
        L.numDirectionalShadows !== T ||
        L.numPointShadows !== b ||
        L.numSpotShadows !== S ||
        L.numSpotMaps !== R ||
        L.numLightProbes !== I) &&
        ((n.directional.length = p),
        (n.spot.length = v),
        (n.rectArea.length = m),
        (n.point.length = g),
        (n.hemi.length = f),
        (n.directionalShadow.length = T),
        (n.directionalShadowMap.length = T),
        (n.pointShadow.length = b),
        (n.pointShadowMap.length = b),
        (n.spotShadow.length = S),
        (n.spotShadowMap.length = S),
        (n.directionalShadowMatrix.length = T),
        (n.pointShadowMatrix.length = b),
        (n.spotLightMatrix.length = S + R - w),
        (n.spotLightMap.length = R),
        (n.numSpotLightShadowsWithMaps = w),
        (n.numLightProbes = I),
        (L.directionalLength = p),
        (L.pointLength = g),
        (L.spotLength = v),
        (L.rectAreaLength = m),
        (L.hemiLength = f),
        (L.numDirectionalShadows = T),
        (L.numPointShadows = b),
        (L.numSpotShadows = S),
        (L.numSpotMaps = R),
        (L.numLightProbes = I),
        (n.version = Gg++));
    }
    function l(c, h) {
      let u = 0,
        d = 0,
        p = 0,
        g = 0,
        v = 0,
        m = h.matrixWorldInverse;
      for (let f = 0, T = c.length; f < T; f++) {
        let b = c[f];
        if (b.isDirectionalLight) {
          let S = n.directional[u];
          (S.direction.setFromMatrixPosition(b.matrixWorld),
            s.setFromMatrixPosition(b.target.matrixWorld),
            S.direction.sub(s),
            S.direction.transformDirection(m),
            u++);
        } else if (b.isSpotLight) {
          let S = n.spot[p];
          (S.position.setFromMatrixPosition(b.matrixWorld),
            S.position.applyMatrix4(m),
            S.direction.setFromMatrixPosition(b.matrixWorld),
            s.setFromMatrixPosition(b.target.matrixWorld),
            S.direction.sub(s),
            S.direction.transformDirection(m),
            p++);
        } else if (b.isRectAreaLight) {
          let S = n.rectArea[g];
          (S.position.setFromMatrixPosition(b.matrixWorld),
            S.position.applyMatrix4(m),
            o.identity(),
            r.copy(b.matrixWorld),
            r.premultiply(m),
            o.extractRotation(r),
            S.halfWidth.set(b.width * 0.5, 0, 0),
            S.halfHeight.set(0, b.height * 0.5, 0),
            S.halfWidth.applyMatrix4(o),
            S.halfHeight.applyMatrix4(o),
            g++);
        } else if (b.isPointLight) {
          let S = n.point[d];
          (S.position.setFromMatrixPosition(b.matrixWorld),
            S.position.applyMatrix4(m),
            d++);
        } else if (b.isHemisphereLight) {
          let S = n.hemi[v];
          (S.direction.setFromMatrixPosition(b.matrixWorld),
            S.direction.transformDirection(m),
            v++);
        }
      }
    }
    return { setup: a, setupView: l, state: n };
  }
  function jh(i) {
    let t = new Xg(i),
      e = [],
      n = [];
    function s(h) {
      ((c.camera = h), (e.length = 0), (n.length = 0));
    }
    function r(h) {
      e.push(h);
    }
    function o(h) {
      n.push(h);
    }
    function a() {
      t.setup(e);
    }
    function l(h) {
      t.setupView(e, h);
    }
    let c = {
      lightsArray: e,
      shadowsArray: n,
      camera: null,
      lights: t,
      transmissionRenderTarget: {},
    };
    return {
      init: s,
      state: c,
      setupLights: a,
      setupLightsView: l,
      pushLight: r,
      pushShadow: o,
    };
  }
  function qg(i) {
    let t = new WeakMap();
    function e(s, r = 0) {
      let o = t.get(s),
        a;
      return (
        o === void 0
          ? ((a = new jh(i)), t.set(s, [a]))
          : r >= o.length
            ? ((a = new jh(i)), o.push(a))
            : (a = o[r]),
        a
      );
    }
    function n() {
      t = new WeakMap();
    }
    return { get: e, dispose: n };
  }
  var Yg = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
    Zg = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
  function $g(i, t, e) {
    let n = new is(),
      s = new ct(),
      r = new ct(),
      o = new Yt(),
      a = new Gr({ depthPacking: _h }),
      l = new Wr(),
      c = {},
      h = e.maxTextureSize,
      u = { [Ln]: Ce, [Ce]: Ln, [je]: je },
      d = new oe({
        defines: { VSM_SAMPLES: 8 },
        uniforms: {
          shadow_pass: { value: null },
          resolution: { value: new ct() },
          radius: { value: 4 },
        },
        vertexShader: Yg,
        fragmentShader: Zg,
      }),
      p = d.clone();
    p.defines.HORIZONTAL_PASS = 1;
    let g = new ge();
    g.setAttribute(
      "position",
      new pe(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3),
    );
    let v = new re(g, d),
      m = this;
    ((this.enabled = !1),
      (this.autoUpdate = !0),
      (this.needsUpdate = !1),
      (this.type = Ka));
    let f = this.type;
    this.render = function (w, I, L) {
      if (
        m.enabled === !1 ||
        (m.autoUpdate === !1 && m.needsUpdate === !1) ||
        w.length === 0
      )
        return;
      let M = i.getRenderTarget(),
        y = i.getActiveCubeFace(),
        P = i.getActiveMipmapLevel(),
        O = i.state;
      (O.setBlending(Qe),
        O.buffers.depth.getReversed() === !0
          ? O.buffers.color.setClear(0, 0, 0, 0)
          : O.buffers.color.setClear(1, 1, 1, 1),
        O.buffers.depth.setTest(!0),
        O.setScissorTest(!1));
      let H = f !== Sn && this.type === Sn,
        G = f === Sn && this.type !== Sn;
      for (let q = 0, W = w.length; q < W; q++) {
        let et = w[q],
          k = et.shadow;
        if (k === void 0) {
          console.warn("THREE.WebGLShadowMap:", et, "has no shadow.");
          continue;
        }
        if (k.autoUpdate === !1 && k.needsUpdate === !1) continue;
        s.copy(k.mapSize);
        let rt = k.getFrameExtents();
        if (
          (s.multiply(rt),
          r.copy(k.mapSize),
          (s.x > h || s.y > h) &&
            (s.x > h &&
              ((r.x = Math.floor(h / rt.x)),
              (s.x = r.x * rt.x),
              (k.mapSize.x = r.x)),
            s.y > h &&
              ((r.y = Math.floor(h / rt.y)),
              (s.y = r.y * rt.y),
              (k.mapSize.y = r.y))),
          k.map === null || H === !0 || G === !0)
        ) {
          let bt = this.type !== Sn ? { minFilter: ye, magFilter: ye } : {};
          (k.map !== null && k.map.dispose(),
            (k.map = new Le(s.x, s.y, bt)),
            (k.map.texture.name = et.name + ".shadowMap"),
            k.camera.updateProjectionMatrix());
        }
        (i.setRenderTarget(k.map), i.clear());
        let ht = k.getViewportCount();
        for (let bt = 0; bt < ht; bt++) {
          let zt = k.getViewport(bt);
          (o.set(r.x * zt.x, r.y * zt.y, r.x * zt.z, r.y * zt.w),
            O.viewport(o),
            k.updateMatrices(et, bt),
            (n = k.getFrustum()),
            S(I, L, k.camera, et, this.type));
        }
        (k.isPointLightShadow !== !0 && this.type === Sn && T(k, L),
          (k.needsUpdate = !1));
      }
      ((f = this.type), (m.needsUpdate = !1), i.setRenderTarget(M, y, P));
    };
    function T(w, I) {
      let L = t.update(v);
      (d.defines.VSM_SAMPLES !== w.blurSamples &&
        ((d.defines.VSM_SAMPLES = w.blurSamples),
        (p.defines.VSM_SAMPLES = w.blurSamples),
        (d.needsUpdate = !0),
        (p.needsUpdate = !0)),
        w.mapPass === null && (w.mapPass = new Le(s.x, s.y)),
        (d.uniforms.shadow_pass.value = w.map.texture),
        (d.uniforms.resolution.value = w.mapSize),
        (d.uniforms.radius.value = w.radius),
        i.setRenderTarget(w.mapPass),
        i.clear(),
        i.renderBufferDirect(I, null, L, d, v, null),
        (p.uniforms.shadow_pass.value = w.mapPass.texture),
        (p.uniforms.resolution.value = w.mapSize),
        (p.uniforms.radius.value = w.radius),
        i.setRenderTarget(w.map),
        i.clear(),
        i.renderBufferDirect(I, null, L, p, v, null));
    }
    function b(w, I, L, M) {
      let y = null,
        P =
          L.isPointLight === !0
            ? w.customDistanceMaterial
            : w.customDepthMaterial;
      if (P !== void 0) y = P;
      else if (
        ((y = L.isPointLight === !0 ? l : a),
        (i.localClippingEnabled &&
          I.clipShadows === !0 &&
          Array.isArray(I.clippingPlanes) &&
          I.clippingPlanes.length !== 0) ||
          (I.displacementMap && I.displacementScale !== 0) ||
          (I.alphaMap && I.alphaTest > 0) ||
          (I.map && I.alphaTest > 0) ||
          I.alphaToCoverage === !0)
      ) {
        let O = y.uuid,
          H = I.uuid,
          G = c[O];
        G === void 0 && ((G = {}), (c[O] = G));
        let q = G[H];
        (q === void 0 &&
          ((q = y.clone()), (G[H] = q), I.addEventListener("dispose", R)),
          (y = q));
      }
      if (
        ((y.visible = I.visible),
        (y.wireframe = I.wireframe),
        M === Sn
          ? (y.side = I.shadowSide !== null ? I.shadowSide : I.side)
          : (y.side = I.shadowSide !== null ? I.shadowSide : u[I.side]),
        (y.alphaMap = I.alphaMap),
        (y.alphaTest = I.alphaToCoverage === !0 ? 0.5 : I.alphaTest),
        (y.map = I.map),
        (y.clipShadows = I.clipShadows),
        (y.clippingPlanes = I.clippingPlanes),
        (y.clipIntersection = I.clipIntersection),
        (y.displacementMap = I.displacementMap),
        (y.displacementScale = I.displacementScale),
        (y.displacementBias = I.displacementBias),
        (y.wireframeLinewidth = I.wireframeLinewidth),
        (y.linewidth = I.linewidth),
        L.isPointLight === !0 && y.isMeshDistanceMaterial === !0)
      ) {
        let O = i.properties.get(y);
        O.light = L;
      }
      return y;
    }
    function S(w, I, L, M, y) {
      if (w.visible === !1) return;
      if (
        w.layers.test(I.layers) &&
        (w.isMesh || w.isLine || w.isPoints) &&
        (w.castShadow || (w.receiveShadow && y === Sn)) &&
        (!w.frustumCulled || n.intersectsObject(w))
      ) {
        w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, w.matrixWorld);
        let H = t.update(w),
          G = w.material;
        if (Array.isArray(G)) {
          let q = H.groups;
          for (let W = 0, et = q.length; W < et; W++) {
            let k = q[W],
              rt = G[k.materialIndex];
            if (rt && rt.visible) {
              let ht = b(w, rt, M, y);
              (w.onBeforeShadow(i, w, I, L, H, ht, k),
                i.renderBufferDirect(L, null, H, ht, w, k),
                w.onAfterShadow(i, w, I, L, H, ht, k));
            }
          }
        } else if (G.visible) {
          let q = b(w, G, M, y);
          (w.onBeforeShadow(i, w, I, L, H, q, null),
            i.renderBufferDirect(L, null, H, q, w, null),
            w.onAfterShadow(i, w, I, L, H, q, null));
        }
      }
      let O = w.children;
      for (let H = 0, G = O.length; H < G; H++) S(O[H], I, L, M, y);
    }
    function R(w) {
      w.target.removeEventListener("dispose", R);
      for (let L in c) {
        let M = c[L],
          y = w.target.uuid;
        y in M && (M[y].dispose(), delete M[y]);
      }
    }
  }
  var Kg = {
    [no]: io,
    [so]: ao,
    [ro]: lo,
    [pi]: oo,
    [io]: no,
    [ao]: so,
    [lo]: ro,
    [oo]: pi,
  };
  function Jg(i, t) {
    function e() {
      let D = !1,
        tt = new Yt(),
        it = null,
        dt = new Yt(0, 0, 0, 0);
      return {
        setMask: function (J) {
          it !== J && !D && (i.colorMask(J, J, J, J), (it = J));
        },
        setLocked: function (J) {
          D = J;
        },
        setClear: function (J, Z, mt, Dt, te) {
          (te === !0 && ((J *= Dt), (Z *= Dt), (mt *= Dt)),
            tt.set(J, Z, mt, Dt),
            dt.equals(tt) === !1 && (i.clearColor(J, Z, mt, Dt), dt.copy(tt)));
        },
        reset: function () {
          ((D = !1), (it = null), dt.set(-1, 0, 0, 0));
        },
      };
    }
    function n() {
      let D = !1,
        tt = !1,
        it = null,
        dt = null,
        J = null;
      return {
        setReversed: function (Z) {
          if (tt !== Z) {
            let mt = t.get("EXT_clip_control");
            (Z
              ? mt.clipControlEXT(mt.LOWER_LEFT_EXT, mt.ZERO_TO_ONE_EXT)
              : mt.clipControlEXT(
                  mt.LOWER_LEFT_EXT,
                  mt.NEGATIVE_ONE_TO_ONE_EXT,
                ),
              (tt = Z));
            let Dt = J;
            ((J = null), this.setClear(Dt));
          }
        },
        getReversed: function () {
          return tt;
        },
        setTest: function (Z) {
          Z ? K(i.DEPTH_TEST) : ft(i.DEPTH_TEST);
        },
        setMask: function (Z) {
          it !== Z && !D && (i.depthMask(Z), (it = Z));
        },
        setFunc: function (Z) {
          if ((tt && (Z = Kg[Z]), dt !== Z)) {
            switch (Z) {
              case no:
                i.depthFunc(i.NEVER);
                break;
              case io:
                i.depthFunc(i.ALWAYS);
                break;
              case so:
                i.depthFunc(i.LESS);
                break;
              case pi:
                i.depthFunc(i.LEQUAL);
                break;
              case ro:
                i.depthFunc(i.EQUAL);
                break;
              case oo:
                i.depthFunc(i.GEQUAL);
                break;
              case ao:
                i.depthFunc(i.GREATER);
                break;
              case lo:
                i.depthFunc(i.NOTEQUAL);
                break;
              default:
                i.depthFunc(i.LEQUAL);
            }
            dt = Z;
          }
        },
        setLocked: function (Z) {
          D = Z;
        },
        setClear: function (Z) {
          J !== Z && (tt && (Z = 1 - Z), i.clearDepth(Z), (J = Z));
        },
        reset: function () {
          ((D = !1), (it = null), (dt = null), (J = null), (tt = !1));
        },
      };
    }
    function s() {
      let D = !1,
        tt = null,
        it = null,
        dt = null,
        J = null,
        Z = null,
        mt = null,
        Dt = null,
        te = null;
      return {
        setTest: function (Xt) {
          D || (Xt ? K(i.STENCIL_TEST) : ft(i.STENCIL_TEST));
        },
        setMask: function (Xt) {
          tt !== Xt && !D && (i.stencilMask(Xt), (tt = Xt));
        },
        setFunc: function (Xt, wn, vn) {
          (it !== Xt || dt !== wn || J !== vn) &&
            (i.stencilFunc(Xt, wn, vn), (it = Xt), (dt = wn), (J = vn));
        },
        setOp: function (Xt, wn, vn) {
          (Z !== Xt || mt !== wn || Dt !== vn) &&
            (i.stencilOp(Xt, wn, vn), (Z = Xt), (mt = wn), (Dt = vn));
        },
        setLocked: function (Xt) {
          D = Xt;
        },
        setClear: function (Xt) {
          te !== Xt && (i.clearStencil(Xt), (te = Xt));
        },
        reset: function () {
          ((D = !1),
            (tt = null),
            (it = null),
            (dt = null),
            (J = null),
            (Z = null),
            (mt = null),
            (Dt = null),
            (te = null));
        },
      };
    }
    let r = new e(),
      o = new n(),
      a = new s(),
      l = new WeakMap(),
      c = new WeakMap(),
      h = {},
      u = {},
      d = new WeakMap(),
      p = [],
      g = null,
      v = !1,
      m = null,
      f = null,
      T = null,
      b = null,
      S = null,
      R = null,
      w = null,
      I = new wt(0, 0, 0),
      L = 0,
      M = !1,
      y = null,
      P = null,
      O = null,
      H = null,
      G = null,
      q = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
      W = !1,
      et = 0,
      k = i.getParameter(i.VERSION);
    k.indexOf("WebGL") !== -1
      ? ((et = parseFloat(/^WebGL (\d)/.exec(k)[1])), (W = et >= 1))
      : k.indexOf("OpenGL ES") !== -1 &&
        ((et = parseFloat(/^OpenGL ES (\d)/.exec(k)[1])), (W = et >= 2));
    let rt = null,
      ht = {},
      bt = i.getParameter(i.SCISSOR_BOX),
      zt = i.getParameter(i.VIEWPORT),
      Qt = new Yt().fromArray(bt),
      ae = new Yt().fromArray(zt);
    function Wt(D, tt, it, dt) {
      let J = new Uint8Array(4),
        Z = i.createTexture();
      (i.bindTexture(D, Z),
        i.texParameteri(D, i.TEXTURE_MIN_FILTER, i.NEAREST),
        i.texParameteri(D, i.TEXTURE_MAG_FILTER, i.NEAREST));
      for (let mt = 0; mt < it; mt++)
        D === i.TEXTURE_3D || D === i.TEXTURE_2D_ARRAY
          ? i.texImage3D(tt, 0, i.RGBA, 1, 1, dt, 0, i.RGBA, i.UNSIGNED_BYTE, J)
          : i.texImage2D(
              tt + mt,
              0,
              i.RGBA,
              1,
              1,
              0,
              i.RGBA,
              i.UNSIGNED_BYTE,
              J,
            );
      return Z;
    }
    let Y = {};
    ((Y[i.TEXTURE_2D] = Wt(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
      (Y[i.TEXTURE_CUBE_MAP] = Wt(
        i.TEXTURE_CUBE_MAP,
        i.TEXTURE_CUBE_MAP_POSITIVE_X,
        6,
      )),
      (Y[i.TEXTURE_2D_ARRAY] = Wt(
        i.TEXTURE_2D_ARRAY,
        i.TEXTURE_2D_ARRAY,
        1,
        1,
      )),
      (Y[i.TEXTURE_3D] = Wt(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
      r.setClear(0, 0, 0, 1),
      o.setClear(1),
      a.setClear(0),
      K(i.DEPTH_TEST),
      o.setFunc(pi),
      Ct(!1),
      gt($a),
      K(i.CULL_FACE),
      le(Qe));
    function K(D) {
      h[D] !== !0 && (i.enable(D), (h[D] = !0));
    }
    function ft(D) {
      h[D] !== !1 && (i.disable(D), (h[D] = !1));
    }
    function Pt(D, tt) {
      return u[D] !== tt
        ? (i.bindFramebuffer(D, tt),
          (u[D] = tt),
          D === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = tt),
          D === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = tt),
          !0)
        : !1;
    }
    function St(D, tt) {
      let it = p,
        dt = !1;
      if (D) {
        ((it = d.get(tt)), it === void 0 && ((it = []), d.set(tt, it)));
        let J = D.textures;
        if (it.length !== J.length || it[0] !== i.COLOR_ATTACHMENT0) {
          for (let Z = 0, mt = J.length; Z < mt; Z++)
            it[Z] = i.COLOR_ATTACHMENT0 + Z;
          ((it.length = J.length), (dt = !0));
        }
      } else it[0] !== i.BACK && ((it[0] = i.BACK), (dt = !0));
      dt && i.drawBuffers(it);
    }
    function kt(D) {
      return g !== D ? (i.useProgram(D), (g = D), !0) : !1;
    }
    let Ie = {
      [Yn]: i.FUNC_ADD,
      [Gc]: i.FUNC_SUBTRACT,
      [Wc]: i.FUNC_REVERSE_SUBTRACT,
    };
    ((Ie[Xc] = i.MIN), (Ie[qc] = i.MAX));
    let A = {
      [Yc]: i.ZERO,
      [Zc]: i.ONE,
      [$c]: i.SRC_COLOR,
      [Fr]: i.SRC_ALPHA,
      [eh]: i.SRC_ALPHA_SATURATE,
      [Qc]: i.DST_COLOR,
      [Jc]: i.DST_ALPHA,
      [Kc]: i.ONE_MINUS_SRC_COLOR,
      [Nr]: i.ONE_MINUS_SRC_ALPHA,
      [th]: i.ONE_MINUS_DST_COLOR,
      [jc]: i.ONE_MINUS_DST_ALPHA,
      [nh]: i.CONSTANT_COLOR,
      [ih]: i.ONE_MINUS_CONSTANT_COLOR,
      [sh]: i.CONSTANT_ALPHA,
      [rh]: i.ONE_MINUS_CONSTANT_ALPHA,
    };
    function le(D, tt, it, dt, J, Z, mt, Dt, te, Xt) {
      if (D === Qe) {
        v === !0 && (ft(i.BLEND), (v = !1));
        return;
      }
      if ((v === !1 && (K(i.BLEND), (v = !0)), D !== Vc)) {
        if (D !== m || Xt !== M) {
          if (
            ((f !== Yn || S !== Yn) &&
              (i.blendEquation(i.FUNC_ADD), (f = Yn), (S = Yn)),
            Xt)
          )
            switch (D) {
              case fi:
                i.blendFuncSeparate(
                  i.ONE,
                  i.ONE_MINUS_SRC_ALPHA,
                  i.ONE,
                  i.ONE_MINUS_SRC_ALPHA,
                );
                break;
              case ln:
                i.blendFunc(i.ONE, i.ONE);
                break;
              case Ja:
                i.blendFuncSeparate(
                  i.ZERO,
                  i.ONE_MINUS_SRC_COLOR,
                  i.ZERO,
                  i.ONE,
                );
                break;
              case ja:
                i.blendFuncSeparate(
                  i.DST_COLOR,
                  i.ONE_MINUS_SRC_ALPHA,
                  i.ZERO,
                  i.ONE,
                );
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", D);
                break;
            }
          else
            switch (D) {
              case fi:
                i.blendFuncSeparate(
                  i.SRC_ALPHA,
                  i.ONE_MINUS_SRC_ALPHA,
                  i.ONE,
                  i.ONE_MINUS_SRC_ALPHA,
                );
                break;
              case ln:
                i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
                break;
              case Ja:
                console.error(
                  "THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true",
                );
                break;
              case ja:
                console.error(
                  "THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true",
                );
                break;
              default:
                console.error("THREE.WebGLState: Invalid blending: ", D);
                break;
            }
          ((T = null),
            (b = null),
            (R = null),
            (w = null),
            I.set(0, 0, 0),
            (L = 0),
            (m = D),
            (M = Xt));
        }
        return;
      }
      ((J = J || tt),
        (Z = Z || it),
        (mt = mt || dt),
        (tt !== f || J !== S) &&
          (i.blendEquationSeparate(Ie[tt], Ie[J]), (f = tt), (S = J)),
        (it !== T || dt !== b || Z !== R || mt !== w) &&
          (i.blendFuncSeparate(A[it], A[dt], A[Z], A[mt]),
          (T = it),
          (b = dt),
          (R = Z),
          (w = mt)),
        (Dt.equals(I) === !1 || te !== L) &&
          (i.blendColor(Dt.r, Dt.g, Dt.b, te), I.copy(Dt), (L = te)),
        (m = D),
        (M = !1));
    }
    function Lt(D, tt) {
      D.side === je ? ft(i.CULL_FACE) : K(i.CULL_FACE);
      let it = D.side === Ce;
      (tt && (it = !it),
        Ct(it),
        D.blending === fi && D.transparent === !1
          ? le(Qe)
          : le(
              D.blending,
              D.blendEquation,
              D.blendSrc,
              D.blendDst,
              D.blendEquationAlpha,
              D.blendSrcAlpha,
              D.blendDstAlpha,
              D.blendColor,
              D.blendAlpha,
              D.premultipliedAlpha,
            ),
        o.setFunc(D.depthFunc),
        o.setTest(D.depthTest),
        o.setMask(D.depthWrite),
        r.setMask(D.colorWrite));
      let dt = D.stencilWrite;
      (a.setTest(dt),
        dt &&
          (a.setMask(D.stencilWriteMask),
          a.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask),
          a.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)),
        _t(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits),
        D.alphaToCoverage === !0
          ? K(i.SAMPLE_ALPHA_TO_COVERAGE)
          : ft(i.SAMPLE_ALPHA_TO_COVERAGE));
    }
    function Ct(D) {
      y !== D && (D ? i.frontFace(i.CW) : i.frontFace(i.CCW), (y = D));
    }
    function gt(D) {
      (D !== zc
        ? (K(i.CULL_FACE),
          D !== P &&
            (D === $a
              ? i.cullFace(i.BACK)
              : D === Hc
                ? i.cullFace(i.FRONT)
                : i.cullFace(i.FRONT_AND_BACK)))
        : ft(i.CULL_FACE),
        (P = D));
    }
    function ce(D) {
      D !== O && (W && i.lineWidth(D), (O = D));
    }
    function _t(D, tt, it) {
      D
        ? (K(i.POLYGON_OFFSET_FILL),
          (H !== tt || G !== it) &&
            (i.polygonOffset(tt, it), (H = tt), (G = it)))
        : ft(i.POLYGON_OFFSET_FILL);
    }
    function Nt(D) {
      D ? K(i.SCISSOR_TEST) : ft(i.SCISSOR_TEST);
    }
    function Ee(D) {
      (D === void 0 && (D = i.TEXTURE0 + q - 1),
        rt !== D && (i.activeTexture(D), (rt = D)));
    }
    function me(D, tt, it) {
      it === void 0 && (rt === null ? (it = i.TEXTURE0 + q - 1) : (it = rt));
      let dt = ht[it];
      (dt === void 0 &&
        ((dt = { type: void 0, texture: void 0 }), (ht[it] = dt)),
        (dt.type !== D || dt.texture !== tt) &&
          (rt !== it && (i.activeTexture(it), (rt = it)),
          i.bindTexture(D, tt || Y[D]),
          (dt.type = D),
          (dt.texture = tt)));
    }
    function E() {
      let D = ht[rt];
      D !== void 0 &&
        D.type !== void 0 &&
        (i.bindTexture(D.type, null), (D.type = void 0), (D.texture = void 0));
    }
    function _() {
      try {
        i.compressedTexImage2D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function N() {
      try {
        i.compressedTexImage3D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function X() {
      try {
        i.texSubImage2D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function $() {
      try {
        i.texSubImage3D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function V() {
      try {
        i.compressedTexSubImage2D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function Mt() {
      try {
        i.compressedTexSubImage3D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function nt() {
      try {
        i.texStorage2D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function vt() {
      try {
        i.texStorage3D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function xt() {
      try {
        i.texImage2D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function Q() {
      try {
        i.texImage3D(...arguments);
      } catch (D) {
        console.error("THREE.WebGLState:", D);
      }
    }
    function lt(D) {
      Qt.equals(D) === !1 && (i.scissor(D.x, D.y, D.z, D.w), Qt.copy(D));
    }
    function Rt(D) {
      ae.equals(D) === !1 && (i.viewport(D.x, D.y, D.z, D.w), ae.copy(D));
    }
    function yt(D, tt) {
      let it = c.get(tt);
      it === void 0 && ((it = new WeakMap()), c.set(tt, it));
      let dt = it.get(D);
      dt === void 0 &&
        ((dt = i.getUniformBlockIndex(tt, D.name)), it.set(D, dt));
    }
    function ot(D, tt) {
      let dt = c.get(tt).get(D);
      l.get(tt) !== dt &&
        (i.uniformBlockBinding(tt, dt, D.__bindingPointIndex), l.set(tt, dt));
    }
    function Ft() {
      (i.disable(i.BLEND),
        i.disable(i.CULL_FACE),
        i.disable(i.DEPTH_TEST),
        i.disable(i.POLYGON_OFFSET_FILL),
        i.disable(i.SCISSOR_TEST),
        i.disable(i.STENCIL_TEST),
        i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
        i.blendEquation(i.FUNC_ADD),
        i.blendFunc(i.ONE, i.ZERO),
        i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
        i.blendColor(0, 0, 0, 0),
        i.colorMask(!0, !0, !0, !0),
        i.clearColor(0, 0, 0, 0),
        i.depthMask(!0),
        i.depthFunc(i.LESS),
        o.setReversed(!1),
        i.clearDepth(1),
        i.stencilMask(4294967295),
        i.stencilFunc(i.ALWAYS, 0, 4294967295),
        i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
        i.clearStencil(0),
        i.cullFace(i.BACK),
        i.frontFace(i.CCW),
        i.polygonOffset(0, 0),
        i.activeTexture(i.TEXTURE0),
        i.bindFramebuffer(i.FRAMEBUFFER, null),
        i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
        i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
        i.useProgram(null),
        i.lineWidth(1),
        i.scissor(0, 0, i.canvas.width, i.canvas.height),
        i.viewport(0, 0, i.canvas.width, i.canvas.height),
        (h = {}),
        (rt = null),
        (ht = {}),
        (u = {}),
        (d = new WeakMap()),
        (p = []),
        (g = null),
        (v = !1),
        (m = null),
        (f = null),
        (T = null),
        (b = null),
        (S = null),
        (R = null),
        (w = null),
        (I = new wt(0, 0, 0)),
        (L = 0),
        (M = !1),
        (y = null),
        (P = null),
        (O = null),
        (H = null),
        (G = null),
        Qt.set(0, 0, i.canvas.width, i.canvas.height),
        ae.set(0, 0, i.canvas.width, i.canvas.height),
        r.reset(),
        o.reset(),
        a.reset());
    }
    return {
      buffers: { color: r, depth: o, stencil: a },
      enable: K,
      disable: ft,
      bindFramebuffer: Pt,
      drawBuffers: St,
      useProgram: kt,
      setBlending: le,
      setMaterial: Lt,
      setFlipSided: Ct,
      setCullFace: gt,
      setLineWidth: ce,
      setPolygonOffset: _t,
      setScissorTest: Nt,
      activeTexture: Ee,
      bindTexture: me,
      unbindTexture: E,
      compressedTexImage2D: _,
      compressedTexImage3D: N,
      texImage2D: xt,
      texImage3D: Q,
      updateUBOMapping: yt,
      uniformBlockBinding: ot,
      texStorage2D: nt,
      texStorage3D: vt,
      texSubImage2D: X,
      texSubImage3D: $,
      compressedTexSubImage2D: V,
      compressedTexSubImage3D: Mt,
      scissor: lt,
      viewport: Rt,
      reset: Ft,
    };
  }
  function jg(i, t, e, n, s, r, o) {
    let a = t.has("WEBGL_multisampled_render_to_texture")
        ? t.get("WEBGL_multisampled_render_to_texture")
        : null,
      l =
        typeof navigator > "u"
          ? !1
          : /OculusBrowser/g.test(navigator.userAgent),
      c = new ct(),
      h = new WeakMap(),
      u,
      d = new WeakMap(),
      p = !1;
    try {
      p =
        typeof OffscreenCanvas < "u" &&
        new OffscreenCanvas(1, 1).getContext("2d") !== null;
    } catch {}
    function g(E, _) {
      return p ? new OffscreenCanvas(E, _) : Ns("canvas");
    }
    function v(E, _, N) {
      let X = 1,
        $ = me(E);
      if (
        (($.width > N || $.height > N) && (X = N / Math.max($.width, $.height)),
        X < 1)
      )
        if (
          (typeof HTMLImageElement < "u" && E instanceof HTMLImageElement) ||
          (typeof HTMLCanvasElement < "u" && E instanceof HTMLCanvasElement) ||
          (typeof ImageBitmap < "u" && E instanceof ImageBitmap) ||
          (typeof VideoFrame < "u" && E instanceof VideoFrame)
        ) {
          let V = Math.floor(X * $.width),
            Mt = Math.floor(X * $.height);
          u === void 0 && (u = g(V, Mt));
          let nt = _ ? g(V, Mt) : u;
          return (
            (nt.width = V),
            (nt.height = Mt),
            nt.getContext("2d").drawImage(E, 0, 0, V, Mt),
            console.warn(
              "THREE.WebGLRenderer: Texture has been resized from (" +
                $.width +
                "x" +
                $.height +
                ") to (" +
                V +
                "x" +
                Mt +
                ").",
            ),
            nt
          );
        } else
          return (
            "data" in E &&
              console.warn(
                "THREE.WebGLRenderer: Image in DataTexture is too big (" +
                  $.width +
                  "x" +
                  $.height +
                  ").",
              ),
            E
          );
      return E;
    }
    function m(E) {
      return E.generateMipmaps;
    }
    function f(E) {
      i.generateMipmap(E);
    }
    function T(E) {
      return E.isWebGLCubeRenderTarget
        ? i.TEXTURE_CUBE_MAP
        : E.isWebGL3DRenderTarget
          ? i.TEXTURE_3D
          : E.isWebGLArrayRenderTarget || E.isCompressedArrayTexture
            ? i.TEXTURE_2D_ARRAY
            : i.TEXTURE_2D;
    }
    function b(E, _, N, X, $ = !1) {
      if (E !== null) {
        if (i[E] !== void 0) return i[E];
        console.warn(
          "THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" +
            E +
            "'",
        );
      }
      let V = _;
      if (
        (_ === i.RED &&
          (N === i.FLOAT && (V = i.R32F),
          N === i.HALF_FLOAT && (V = i.R16F),
          N === i.UNSIGNED_BYTE && (V = i.R8)),
        _ === i.RED_INTEGER &&
          (N === i.UNSIGNED_BYTE && (V = i.R8UI),
          N === i.UNSIGNED_SHORT && (V = i.R16UI),
          N === i.UNSIGNED_INT && (V = i.R32UI),
          N === i.BYTE && (V = i.R8I),
          N === i.SHORT && (V = i.R16I),
          N === i.INT && (V = i.R32I)),
        _ === i.RG &&
          (N === i.FLOAT && (V = i.RG32F),
          N === i.HALF_FLOAT && (V = i.RG16F),
          N === i.UNSIGNED_BYTE && (V = i.RG8)),
        _ === i.RG_INTEGER &&
          (N === i.UNSIGNED_BYTE && (V = i.RG8UI),
          N === i.UNSIGNED_SHORT && (V = i.RG16UI),
          N === i.UNSIGNED_INT && (V = i.RG32UI),
          N === i.BYTE && (V = i.RG8I),
          N === i.SHORT && (V = i.RG16I),
          N === i.INT && (V = i.RG32I)),
        _ === i.RGB_INTEGER &&
          (N === i.UNSIGNED_BYTE && (V = i.RGB8UI),
          N === i.UNSIGNED_SHORT && (V = i.RGB16UI),
          N === i.UNSIGNED_INT && (V = i.RGB32UI),
          N === i.BYTE && (V = i.RGB8I),
          N === i.SHORT && (V = i.RGB16I),
          N === i.INT && (V = i.RGB32I)),
        _ === i.RGBA_INTEGER &&
          (N === i.UNSIGNED_BYTE && (V = i.RGBA8UI),
          N === i.UNSIGNED_SHORT && (V = i.RGBA16UI),
          N === i.UNSIGNED_INT && (V = i.RGBA32UI),
          N === i.BYTE && (V = i.RGBA8I),
          N === i.SHORT && (V = i.RGBA16I),
          N === i.INT && (V = i.RGBA32I)),
        _ === i.RGB &&
          (N === i.UNSIGNED_INT_5_9_9_9_REV && (V = i.RGB9_E5),
          N === i.UNSIGNED_INT_10F_11F_11F_REV && (V = i.R11F_G11F_B10F)),
        _ === i.RGBA)
      ) {
        let Mt = $ ? Us : Vt.getTransfer(X);
        (N === i.FLOAT && (V = i.RGBA32F),
          N === i.HALF_FLOAT && (V = i.RGBA16F),
          N === i.UNSIGNED_BYTE && (V = Mt === Zt ? i.SRGB8_ALPHA8 : i.RGBA8),
          N === i.UNSIGNED_SHORT_4_4_4_4 && (V = i.RGBA4),
          N === i.UNSIGNED_SHORT_5_5_5_1 && (V = i.RGB5_A1));
      }
      return (
        (V === i.R16F ||
          V === i.R32F ||
          V === i.RG16F ||
          V === i.RG32F ||
          V === i.RGBA16F ||
          V === i.RGBA32F) &&
          t.get("EXT_color_buffer_float"),
        V
      );
    }
    function S(E, _) {
      let N;
      return (
        E
          ? _ === null || _ === ei || _ === cs
            ? (N = i.DEPTH24_STENCIL8)
            : _ === We
              ? (N = i.DEPTH32F_STENCIL8)
              : _ === ls &&
                ((N = i.DEPTH24_STENCIL8),
                console.warn(
                  "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
                ))
          : _ === null || _ === ei || _ === cs
            ? (N = i.DEPTH_COMPONENT24)
            : _ === We
              ? (N = i.DEPTH_COMPONENT32F)
              : _ === ls && (N = i.DEPTH_COMPONENT16),
        N
      );
    }
    function R(E, _) {
      return m(E) === !0 ||
        (E.isFramebufferTexture && E.minFilter !== ye && E.minFilter !== Ae)
        ? Math.log2(Math.max(_.width, _.height)) + 1
        : E.mipmaps !== void 0 && E.mipmaps.length > 0
          ? E.mipmaps.length
          : E.isCompressedTexture && Array.isArray(E.image)
            ? _.mipmaps.length
            : 1;
    }
    function w(E) {
      let _ = E.target;
      (_.removeEventListener("dispose", w),
        L(_),
        _.isVideoTexture && h.delete(_));
    }
    function I(E) {
      let _ = E.target;
      (_.removeEventListener("dispose", I), y(_));
    }
    function L(E) {
      let _ = n.get(E);
      if (_.__webglInit === void 0) return;
      let N = E.source,
        X = d.get(N);
      if (X) {
        let $ = X[_.__cacheKey];
        ($.usedTimes--,
          $.usedTimes === 0 && M(E),
          Object.keys(X).length === 0 && d.delete(N));
      }
      n.remove(E);
    }
    function M(E) {
      let _ = n.get(E);
      i.deleteTexture(_.__webglTexture);
      let N = E.source,
        X = d.get(N);
      (delete X[_.__cacheKey], o.memory.textures--);
    }
    function y(E) {
      let _ = n.get(E);
      if (
        (E.depthTexture && (E.depthTexture.dispose(), n.remove(E.depthTexture)),
        E.isWebGLCubeRenderTarget)
      )
        for (let X = 0; X < 6; X++) {
          if (Array.isArray(_.__webglFramebuffer[X]))
            for (let $ = 0; $ < _.__webglFramebuffer[X].length; $++)
              i.deleteFramebuffer(_.__webglFramebuffer[X][$]);
          else i.deleteFramebuffer(_.__webglFramebuffer[X]);
          _.__webglDepthbuffer && i.deleteRenderbuffer(_.__webglDepthbuffer[X]);
        }
      else {
        if (Array.isArray(_.__webglFramebuffer))
          for (let X = 0; X < _.__webglFramebuffer.length; X++)
            i.deleteFramebuffer(_.__webglFramebuffer[X]);
        else i.deleteFramebuffer(_.__webglFramebuffer);
        if (
          (_.__webglDepthbuffer && i.deleteRenderbuffer(_.__webglDepthbuffer),
          _.__webglMultisampledFramebuffer &&
            i.deleteFramebuffer(_.__webglMultisampledFramebuffer),
          _.__webglColorRenderbuffer)
        )
          for (let X = 0; X < _.__webglColorRenderbuffer.length; X++)
            _.__webglColorRenderbuffer[X] &&
              i.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);
        _.__webglDepthRenderbuffer &&
          i.deleteRenderbuffer(_.__webglDepthRenderbuffer);
      }
      let N = E.textures;
      for (let X = 0, $ = N.length; X < $; X++) {
        let V = n.get(N[X]);
        (V.__webglTexture &&
          (i.deleteTexture(V.__webglTexture), o.memory.textures--),
          n.remove(N[X]));
      }
      n.remove(E);
    }
    let P = 0;
    function O() {
      P = 0;
    }
    function H() {
      let E = P;
      return (
        E >= s.maxTextures &&
          console.warn(
            "THREE.WebGLTextures: Trying to use " +
              E +
              " texture units while this GPU supports only " +
              s.maxTextures,
          ),
        (P += 1),
        E
      );
    }
    function G(E) {
      let _ = [];
      return (
        _.push(E.wrapS),
        _.push(E.wrapT),
        _.push(E.wrapR || 0),
        _.push(E.magFilter),
        _.push(E.minFilter),
        _.push(E.anisotropy),
        _.push(E.internalFormat),
        _.push(E.format),
        _.push(E.type),
        _.push(E.generateMipmaps),
        _.push(E.premultiplyAlpha),
        _.push(E.flipY),
        _.push(E.unpackAlignment),
        _.push(E.colorSpace),
        _.join()
      );
    }
    function q(E, _) {
      let N = n.get(E);
      if (
        (E.isVideoTexture && Nt(E),
        E.isRenderTargetTexture === !1 &&
          E.isExternalTexture !== !0 &&
          E.version > 0 &&
          N.__version !== E.version)
      ) {
        let X = E.image;
        if (X === null)
          console.warn(
            "THREE.WebGLRenderer: Texture marked for update but no image data found.",
          );
        else if (X.complete === !1)
          console.warn(
            "THREE.WebGLRenderer: Texture marked for update but image is incomplete",
          );
        else {
          Y(N, E, _);
          return;
        }
      } else
        E.isExternalTexture &&
          (N.__webglTexture = E.sourceTexture ? E.sourceTexture : null);
      e.bindTexture(i.TEXTURE_2D, N.__webglTexture, i.TEXTURE0 + _);
    }
    function W(E, _) {
      let N = n.get(E);
      if (
        E.isRenderTargetTexture === !1 &&
        E.version > 0 &&
        N.__version !== E.version
      ) {
        Y(N, E, _);
        return;
      }
      e.bindTexture(i.TEXTURE_2D_ARRAY, N.__webglTexture, i.TEXTURE0 + _);
    }
    function et(E, _) {
      let N = n.get(E);
      if (
        E.isRenderTargetTexture === !1 &&
        E.version > 0 &&
        N.__version !== E.version
      ) {
        Y(N, E, _);
        return;
      }
      e.bindTexture(i.TEXTURE_3D, N.__webglTexture, i.TEXTURE0 + _);
    }
    function k(E, _) {
      let N = n.get(E);
      if (E.version > 0 && N.__version !== E.version) {
        K(N, E, _);
        return;
      }
      e.bindTexture(i.TEXTURE_CUBE_MAP, N.__webglTexture, i.TEXTURE0 + _);
    }
    let rt = { [Yi]: i.REPEAT, [xn]: i.CLAMP_TO_EDGE, [Or]: i.MIRRORED_REPEAT },
      ht = {
        [ye]: i.NEAREST,
        [mh]: i.NEAREST_MIPMAP_NEAREST,
        [tr]: i.NEAREST_MIPMAP_LINEAR,
        [Ae]: i.LINEAR,
        [uo]: i.LINEAR_MIPMAP_NEAREST,
        [bn]: i.LINEAR_MIPMAP_LINEAR,
      },
      bt = {
        [xh]: i.NEVER,
        [Th]: i.ALWAYS,
        [yh]: i.LESS,
        [cl]: i.LEQUAL,
        [Mh]: i.EQUAL,
        [Eh]: i.GEQUAL,
        [Sh]: i.GREATER,
        [bh]: i.NOTEQUAL,
      };
    function zt(E, _) {
      if (
        (_.type === We &&
          t.has("OES_texture_float_linear") === !1 &&
          (_.magFilter === Ae ||
            _.magFilter === uo ||
            _.magFilter === tr ||
            _.magFilter === bn ||
            _.minFilter === Ae ||
            _.minFilter === uo ||
            _.minFilter === tr ||
            _.minFilter === bn) &&
          console.warn(
            "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
          ),
        i.texParameteri(E, i.TEXTURE_WRAP_S, rt[_.wrapS]),
        i.texParameteri(E, i.TEXTURE_WRAP_T, rt[_.wrapT]),
        (E === i.TEXTURE_3D || E === i.TEXTURE_2D_ARRAY) &&
          i.texParameteri(E, i.TEXTURE_WRAP_R, rt[_.wrapR]),
        i.texParameteri(E, i.TEXTURE_MAG_FILTER, ht[_.magFilter]),
        i.texParameteri(E, i.TEXTURE_MIN_FILTER, ht[_.minFilter]),
        _.compareFunction &&
          (i.texParameteri(E, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
          i.texParameteri(E, i.TEXTURE_COMPARE_FUNC, bt[_.compareFunction])),
        t.has("EXT_texture_filter_anisotropic") === !0)
      ) {
        if (
          _.magFilter === ye ||
          (_.minFilter !== tr && _.minFilter !== bn) ||
          (_.type === We && t.has("OES_texture_float_linear") === !1)
        )
          return;
        if (_.anisotropy > 1 || n.get(_).__currentAnisotropy) {
          let N = t.get("EXT_texture_filter_anisotropic");
          (i.texParameterf(
            E,
            N.TEXTURE_MAX_ANISOTROPY_EXT,
            Math.min(_.anisotropy, s.getMaxAnisotropy()),
          ),
            (n.get(_).__currentAnisotropy = _.anisotropy));
        }
      }
    }
    function Qt(E, _) {
      let N = !1;
      E.__webglInit === void 0 &&
        ((E.__webglInit = !0), _.addEventListener("dispose", w));
      let X = _.source,
        $ = d.get(X);
      $ === void 0 && (($ = {}), d.set(X, $));
      let V = G(_);
      if (V !== E.__cacheKey) {
        ($[V] === void 0 &&
          (($[V] = { texture: i.createTexture(), usedTimes: 0 }),
          o.memory.textures++,
          (N = !0)),
          $[V].usedTimes++);
        let Mt = $[E.__cacheKey];
        (Mt !== void 0 &&
          ($[E.__cacheKey].usedTimes--, Mt.usedTimes === 0 && M(_)),
          (E.__cacheKey = V),
          (E.__webglTexture = $[V].texture));
      }
      return N;
    }
    function ae(E, _, N) {
      return Math.floor(Math.floor(E / N) / _);
    }
    function Wt(E, _, N, X) {
      let V = E.updateRanges;
      if (V.length === 0)
        e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, _.width, _.height, N, X, _.data);
      else {
        V.sort((Q, lt) => Q.start - lt.start);
        let Mt = 0;
        for (let Q = 1; Q < V.length; Q++) {
          let lt = V[Mt],
            Rt = V[Q],
            yt = lt.start + lt.count,
            ot = ae(Rt.start, _.width, 4),
            Ft = ae(lt.start, _.width, 4);
          Rt.start <= yt + 1 &&
          ot === Ft &&
          ae(Rt.start + Rt.count - 1, _.width, 4) === ot
            ? (lt.count = Math.max(lt.count, Rt.start + Rt.count - lt.start))
            : (++Mt, (V[Mt] = Rt));
        }
        V.length = Mt + 1;
        let nt = i.getParameter(i.UNPACK_ROW_LENGTH),
          vt = i.getParameter(i.UNPACK_SKIP_PIXELS),
          xt = i.getParameter(i.UNPACK_SKIP_ROWS);
        i.pixelStorei(i.UNPACK_ROW_LENGTH, _.width);
        for (let Q = 0, lt = V.length; Q < lt; Q++) {
          let Rt = V[Q],
            yt = Math.floor(Rt.start / 4),
            ot = Math.ceil(Rt.count / 4),
            Ft = yt % _.width,
            D = Math.floor(yt / _.width),
            tt = ot,
            it = 1;
          (i.pixelStorei(i.UNPACK_SKIP_PIXELS, Ft),
            i.pixelStorei(i.UNPACK_SKIP_ROWS, D),
            e.texSubImage2D(i.TEXTURE_2D, 0, Ft, D, tt, it, N, X, _.data));
        }
        (E.clearUpdateRanges(),
          i.pixelStorei(i.UNPACK_ROW_LENGTH, nt),
          i.pixelStorei(i.UNPACK_SKIP_PIXELS, vt),
          i.pixelStorei(i.UNPACK_SKIP_ROWS, xt));
      }
    }
    function Y(E, _, N) {
      let X = i.TEXTURE_2D;
      ((_.isDataArrayTexture || _.isCompressedArrayTexture) &&
        (X = i.TEXTURE_2D_ARRAY),
        _.isData3DTexture && (X = i.TEXTURE_3D));
      let $ = Qt(E, _),
        V = _.source;
      e.bindTexture(X, E.__webglTexture, i.TEXTURE0 + N);
      let Mt = n.get(V);
      if (V.version !== Mt.__version || $ === !0) {
        e.activeTexture(i.TEXTURE0 + N);
        let nt = Vt.getPrimaries(Vt.workingColorSpace),
          vt = _.colorSpace === zn ? null : Vt.getPrimaries(_.colorSpace),
          xt =
            _.colorSpace === zn || nt === vt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, _.flipY),
          i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha),
          i.pixelStorei(i.UNPACK_ALIGNMENT, _.unpackAlignment),
          i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, xt));
        let Q = v(_.image, !1, s.maxTextureSize);
        Q = Ee(_, Q);
        let lt = r.convert(_.format, _.colorSpace),
          Rt = r.convert(_.type),
          yt = b(_.internalFormat, lt, Rt, _.colorSpace, _.isVideoTexture);
        zt(X, _);
        let ot,
          Ft = _.mipmaps,
          D = _.isVideoTexture !== !0,
          tt = Mt.__version === void 0 || $ === !0,
          it = V.dataReady,
          dt = R(_, Q);
        if (_.isDepthTexture)
          ((yt = S(_.format === hs, _.type)),
            tt &&
              (D
                ? e.texStorage2D(i.TEXTURE_2D, 1, yt, Q.width, Q.height)
                : e.texImage2D(
                    i.TEXTURE_2D,
                    0,
                    yt,
                    Q.width,
                    Q.height,
                    0,
                    lt,
                    Rt,
                    null,
                  )));
        else if (_.isDataTexture)
          if (Ft.length > 0) {
            D &&
              tt &&
              e.texStorage2D(i.TEXTURE_2D, dt, yt, Ft[0].width, Ft[0].height);
            for (let J = 0, Z = Ft.length; J < Z; J++)
              ((ot = Ft[J]),
                D
                  ? it &&
                    e.texSubImage2D(
                      i.TEXTURE_2D,
                      J,
                      0,
                      0,
                      ot.width,
                      ot.height,
                      lt,
                      Rt,
                      ot.data,
                    )
                  : e.texImage2D(
                      i.TEXTURE_2D,
                      J,
                      yt,
                      ot.width,
                      ot.height,
                      0,
                      lt,
                      Rt,
                      ot.data,
                    ));
            _.generateMipmaps = !1;
          } else
            D
              ? (tt && e.texStorage2D(i.TEXTURE_2D, dt, yt, Q.width, Q.height),
                it && Wt(_, Q, lt, Rt))
              : e.texImage2D(
                  i.TEXTURE_2D,
                  0,
                  yt,
                  Q.width,
                  Q.height,
                  0,
                  lt,
                  Rt,
                  Q.data,
                );
        else if (_.isCompressedTexture)
          if (_.isCompressedArrayTexture) {
            D &&
              tt &&
              e.texStorage3D(
                i.TEXTURE_2D_ARRAY,
                dt,
                yt,
                Ft[0].width,
                Ft[0].height,
                Q.depth,
              );
            for (let J = 0, Z = Ft.length; J < Z; J++)
              if (((ot = Ft[J]), _.format !== Ue))
                if (lt !== null)
                  if (D) {
                    if (it)
                      if (_.layerUpdates.size > 0) {
                        let mt = gl(ot.width, ot.height, _.format, _.type);
                        for (let Dt of _.layerUpdates) {
                          let te = ot.data.subarray(
                            (Dt * mt) / ot.data.BYTES_PER_ELEMENT,
                            ((Dt + 1) * mt) / ot.data.BYTES_PER_ELEMENT,
                          );
                          e.compressedTexSubImage3D(
                            i.TEXTURE_2D_ARRAY,
                            J,
                            0,
                            0,
                            Dt,
                            ot.width,
                            ot.height,
                            1,
                            lt,
                            te,
                          );
                        }
                        _.clearLayerUpdates();
                      } else
                        e.compressedTexSubImage3D(
                          i.TEXTURE_2D_ARRAY,
                          J,
                          0,
                          0,
                          0,
                          ot.width,
                          ot.height,
                          Q.depth,
                          lt,
                          ot.data,
                        );
                  } else
                    e.compressedTexImage3D(
                      i.TEXTURE_2D_ARRAY,
                      J,
                      yt,
                      ot.width,
                      ot.height,
                      Q.depth,
                      0,
                      ot.data,
                      0,
                      0,
                    );
                else
                  console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                  );
              else
                D
                  ? it &&
                    e.texSubImage3D(
                      i.TEXTURE_2D_ARRAY,
                      J,
                      0,
                      0,
                      0,
                      ot.width,
                      ot.height,
                      Q.depth,
                      lt,
                      Rt,
                      ot.data,
                    )
                  : e.texImage3D(
                      i.TEXTURE_2D_ARRAY,
                      J,
                      yt,
                      ot.width,
                      ot.height,
                      Q.depth,
                      0,
                      lt,
                      Rt,
                      ot.data,
                    );
          } else {
            D &&
              tt &&
              e.texStorage2D(i.TEXTURE_2D, dt, yt, Ft[0].width, Ft[0].height);
            for (let J = 0, Z = Ft.length; J < Z; J++)
              ((ot = Ft[J]),
                _.format !== Ue
                  ? lt !== null
                    ? D
                      ? it &&
                        e.compressedTexSubImage2D(
                          i.TEXTURE_2D,
                          J,
                          0,
                          0,
                          ot.width,
                          ot.height,
                          lt,
                          ot.data,
                        )
                      : e.compressedTexImage2D(
                          i.TEXTURE_2D,
                          J,
                          yt,
                          ot.width,
                          ot.height,
                          0,
                          ot.data,
                        )
                    : console.warn(
                        "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                      )
                  : D
                    ? it &&
                      e.texSubImage2D(
                        i.TEXTURE_2D,
                        J,
                        0,
                        0,
                        ot.width,
                        ot.height,
                        lt,
                        Rt,
                        ot.data,
                      )
                    : e.texImage2D(
                        i.TEXTURE_2D,
                        J,
                        yt,
                        ot.width,
                        ot.height,
                        0,
                        lt,
                        Rt,
                        ot.data,
                      ));
          }
        else if (_.isDataArrayTexture)
          if (D) {
            if (
              (tt &&
                e.texStorage3D(
                  i.TEXTURE_2D_ARRAY,
                  dt,
                  yt,
                  Q.width,
                  Q.height,
                  Q.depth,
                ),
              it)
            )
              if (_.layerUpdates.size > 0) {
                let J = gl(Q.width, Q.height, _.format, _.type);
                for (let Z of _.layerUpdates) {
                  let mt = Q.data.subarray(
                    (Z * J) / Q.data.BYTES_PER_ELEMENT,
                    ((Z + 1) * J) / Q.data.BYTES_PER_ELEMENT,
                  );
                  e.texSubImage3D(
                    i.TEXTURE_2D_ARRAY,
                    0,
                    0,
                    0,
                    Z,
                    Q.width,
                    Q.height,
                    1,
                    lt,
                    Rt,
                    mt,
                  );
                }
                _.clearLayerUpdates();
              } else
                e.texSubImage3D(
                  i.TEXTURE_2D_ARRAY,
                  0,
                  0,
                  0,
                  0,
                  Q.width,
                  Q.height,
                  Q.depth,
                  lt,
                  Rt,
                  Q.data,
                );
          } else
            e.texImage3D(
              i.TEXTURE_2D_ARRAY,
              0,
              yt,
              Q.width,
              Q.height,
              Q.depth,
              0,
              lt,
              Rt,
              Q.data,
            );
        else if (_.isData3DTexture)
          D
            ? (tt &&
                e.texStorage3D(
                  i.TEXTURE_3D,
                  dt,
                  yt,
                  Q.width,
                  Q.height,
                  Q.depth,
                ),
              it &&
                e.texSubImage3D(
                  i.TEXTURE_3D,
                  0,
                  0,
                  0,
                  0,
                  Q.width,
                  Q.height,
                  Q.depth,
                  lt,
                  Rt,
                  Q.data,
                ))
            : e.texImage3D(
                i.TEXTURE_3D,
                0,
                yt,
                Q.width,
                Q.height,
                Q.depth,
                0,
                lt,
                Rt,
                Q.data,
              );
        else if (_.isFramebufferTexture) {
          if (tt)
            if (D) e.texStorage2D(i.TEXTURE_2D, dt, yt, Q.width, Q.height);
            else {
              let J = Q.width,
                Z = Q.height;
              for (let mt = 0; mt < dt; mt++)
                (e.texImage2D(i.TEXTURE_2D, mt, yt, J, Z, 0, lt, Rt, null),
                  (J >>= 1),
                  (Z >>= 1));
            }
        } else if (Ft.length > 0) {
          if (D && tt) {
            let J = me(Ft[0]);
            e.texStorage2D(i.TEXTURE_2D, dt, yt, J.width, J.height);
          }
          for (let J = 0, Z = Ft.length; J < Z; J++)
            ((ot = Ft[J]),
              D
                ? it && e.texSubImage2D(i.TEXTURE_2D, J, 0, 0, lt, Rt, ot)
                : e.texImage2D(i.TEXTURE_2D, J, yt, lt, Rt, ot));
          _.generateMipmaps = !1;
        } else if (D) {
          if (tt) {
            let J = me(Q);
            e.texStorage2D(i.TEXTURE_2D, dt, yt, J.width, J.height);
          }
          it && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, lt, Rt, Q);
        } else e.texImage2D(i.TEXTURE_2D, 0, yt, lt, Rt, Q);
        (m(_) && f(X), (Mt.__version = V.version), _.onUpdate && _.onUpdate(_));
      }
      E.__version = _.version;
    }
    function K(E, _, N) {
      if (_.image.length !== 6) return;
      let X = Qt(E, _),
        $ = _.source;
      e.bindTexture(i.TEXTURE_CUBE_MAP, E.__webglTexture, i.TEXTURE0 + N);
      let V = n.get($);
      if ($.version !== V.__version || X === !0) {
        e.activeTexture(i.TEXTURE0 + N);
        let Mt = Vt.getPrimaries(Vt.workingColorSpace),
          nt = _.colorSpace === zn ? null : Vt.getPrimaries(_.colorSpace),
          vt =
            _.colorSpace === zn || Mt === nt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
        (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, _.flipY),
          i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, _.premultiplyAlpha),
          i.pixelStorei(i.UNPACK_ALIGNMENT, _.unpackAlignment),
          i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, vt));
        let xt = _.isCompressedTexture || _.image[0].isCompressedTexture,
          Q = _.image[0] && _.image[0].isDataTexture,
          lt = [];
        for (let Z = 0; Z < 6; Z++)
          (!xt && !Q
            ? (lt[Z] = v(_.image[Z], !0, s.maxCubemapSize))
            : (lt[Z] = Q ? _.image[Z].image : _.image[Z]),
            (lt[Z] = Ee(_, lt[Z])));
        let Rt = lt[0],
          yt = r.convert(_.format, _.colorSpace),
          ot = r.convert(_.type),
          Ft = b(_.internalFormat, yt, ot, _.colorSpace),
          D = _.isVideoTexture !== !0,
          tt = V.__version === void 0 || X === !0,
          it = $.dataReady,
          dt = R(_, Rt);
        zt(i.TEXTURE_CUBE_MAP, _);
        let J;
        if (xt) {
          D &&
            tt &&
            e.texStorage2D(i.TEXTURE_CUBE_MAP, dt, Ft, Rt.width, Rt.height);
          for (let Z = 0; Z < 6; Z++) {
            J = lt[Z].mipmaps;
            for (let mt = 0; mt < J.length; mt++) {
              let Dt = J[mt];
              _.format !== Ue
                ? yt !== null
                  ? D
                    ? it &&
                      e.compressedTexSubImage2D(
                        i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                        mt,
                        0,
                        0,
                        Dt.width,
                        Dt.height,
                        yt,
                        Dt.data,
                      )
                    : e.compressedTexImage2D(
                        i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                        mt,
                        Ft,
                        Dt.width,
                        Dt.height,
                        0,
                        Dt.data,
                      )
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                    )
                : D
                  ? it &&
                    e.texSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      mt,
                      0,
                      0,
                      Dt.width,
                      Dt.height,
                      yt,
                      ot,
                      Dt.data,
                    )
                  : e.texImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      mt,
                      Ft,
                      Dt.width,
                      Dt.height,
                      0,
                      yt,
                      ot,
                      Dt.data,
                    );
            }
          }
        } else {
          if (((J = _.mipmaps), D && tt)) {
            J.length > 0 && dt++;
            let Z = me(lt[0]);
            e.texStorage2D(i.TEXTURE_CUBE_MAP, dt, Ft, Z.width, Z.height);
          }
          for (let Z = 0; Z < 6; Z++)
            if (Q) {
              D
                ? it &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    0,
                    0,
                    0,
                    lt[Z].width,
                    lt[Z].height,
                    yt,
                    ot,
                    lt[Z].data,
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    0,
                    Ft,
                    lt[Z].width,
                    lt[Z].height,
                    0,
                    yt,
                    ot,
                    lt[Z].data,
                  );
              for (let mt = 0; mt < J.length; mt++) {
                let te = J[mt].image[Z].image;
                D
                  ? it &&
                    e.texSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      mt + 1,
                      0,
                      0,
                      te.width,
                      te.height,
                      yt,
                      ot,
                      te.data,
                    )
                  : e.texImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      mt + 1,
                      Ft,
                      te.width,
                      te.height,
                      0,
                      yt,
                      ot,
                      te.data,
                    );
              }
            } else {
              D
                ? it &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    0,
                    0,
                    0,
                    yt,
                    ot,
                    lt[Z],
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    0,
                    Ft,
                    yt,
                    ot,
                    lt[Z],
                  );
              for (let mt = 0; mt < J.length; mt++) {
                let Dt = J[mt];
                D
                  ? it &&
                    e.texSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      mt + 1,
                      0,
                      0,
                      yt,
                      ot,
                      Dt.image[Z],
                    )
                  : e.texImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      mt + 1,
                      Ft,
                      yt,
                      ot,
                      Dt.image[Z],
                    );
              }
            }
        }
        (m(_) && f(i.TEXTURE_CUBE_MAP),
          (V.__version = $.version),
          _.onUpdate && _.onUpdate(_));
      }
      E.__version = _.version;
    }
    function ft(E, _, N, X, $, V) {
      let Mt = r.convert(N.format, N.colorSpace),
        nt = r.convert(N.type),
        vt = b(N.internalFormat, Mt, nt, N.colorSpace),
        xt = n.get(_),
        Q = n.get(N);
      if (((Q.__renderTarget = _), !xt.__hasExternalTextures)) {
        let lt = Math.max(1, _.width >> V),
          Rt = Math.max(1, _.height >> V);
        $ === i.TEXTURE_3D || $ === i.TEXTURE_2D_ARRAY
          ? e.texImage3D($, V, vt, lt, Rt, _.depth, 0, Mt, nt, null)
          : e.texImage2D($, V, vt, lt, Rt, 0, Mt, nt, null);
      }
      (e.bindFramebuffer(i.FRAMEBUFFER, E),
        _t(_)
          ? a.framebufferTexture2DMultisampleEXT(
              i.FRAMEBUFFER,
              X,
              $,
              Q.__webglTexture,
              0,
              ce(_),
            )
          : ($ === i.TEXTURE_2D ||
              ($ >= i.TEXTURE_CUBE_MAP_POSITIVE_X &&
                $ <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
            i.framebufferTexture2D(i.FRAMEBUFFER, X, $, Q.__webglTexture, V),
        e.bindFramebuffer(i.FRAMEBUFFER, null));
    }
    function Pt(E, _, N) {
      if ((i.bindRenderbuffer(i.RENDERBUFFER, E), _.depthBuffer)) {
        let X = _.depthTexture,
          $ = X && X.isDepthTexture ? X.type : null,
          V = S(_.stencilBuffer, $),
          Mt = _.stencilBuffer
            ? i.DEPTH_STENCIL_ATTACHMENT
            : i.DEPTH_ATTACHMENT,
          nt = ce(_);
        (_t(_)
          ? a.renderbufferStorageMultisampleEXT(
              i.RENDERBUFFER,
              nt,
              V,
              _.width,
              _.height,
            )
          : N
            ? i.renderbufferStorageMultisample(
                i.RENDERBUFFER,
                nt,
                V,
                _.width,
                _.height,
              )
            : i.renderbufferStorage(i.RENDERBUFFER, V, _.width, _.height),
          i.framebufferRenderbuffer(i.FRAMEBUFFER, Mt, i.RENDERBUFFER, E));
      } else {
        let X = _.textures;
        for (let $ = 0; $ < X.length; $++) {
          let V = X[$],
            Mt = r.convert(V.format, V.colorSpace),
            nt = r.convert(V.type),
            vt = b(V.internalFormat, Mt, nt, V.colorSpace),
            xt = ce(_);
          N && _t(_) === !1
            ? i.renderbufferStorageMultisample(
                i.RENDERBUFFER,
                xt,
                vt,
                _.width,
                _.height,
              )
            : _t(_)
              ? a.renderbufferStorageMultisampleEXT(
                  i.RENDERBUFFER,
                  xt,
                  vt,
                  _.width,
                  _.height,
                )
              : i.renderbufferStorage(i.RENDERBUFFER, vt, _.width, _.height);
        }
      }
      i.bindRenderbuffer(i.RENDERBUFFER, null);
    }
    function St(E, _) {
      if (_ && _.isWebGLCubeRenderTarget)
        throw new Error(
          "Depth Texture with cube render targets is not supported",
        );
      if (
        (e.bindFramebuffer(i.FRAMEBUFFER, E),
        !(_.depthTexture && _.depthTexture.isDepthTexture))
      )
        throw new Error(
          "renderTarget.depthTexture must be an instance of THREE.DepthTexture",
        );
      let X = n.get(_.depthTexture);
      ((X.__renderTarget = _),
        (!X.__webglTexture ||
          _.depthTexture.image.width !== _.width ||
          _.depthTexture.image.height !== _.height) &&
          ((_.depthTexture.image.width = _.width),
          (_.depthTexture.image.height = _.height),
          (_.depthTexture.needsUpdate = !0)),
        q(_.depthTexture, 0));
      let $ = X.__webglTexture,
        V = ce(_);
      if (_.depthTexture.format === Zi)
        _t(_)
          ? a.framebufferTexture2DMultisampleEXT(
              i.FRAMEBUFFER,
              i.DEPTH_ATTACHMENT,
              i.TEXTURE_2D,
              $,
              0,
              V,
            )
          : i.framebufferTexture2D(
              i.FRAMEBUFFER,
              i.DEPTH_ATTACHMENT,
              i.TEXTURE_2D,
              $,
              0,
            );
      else if (_.depthTexture.format === hs)
        _t(_)
          ? a.framebufferTexture2DMultisampleEXT(
              i.FRAMEBUFFER,
              i.DEPTH_STENCIL_ATTACHMENT,
              i.TEXTURE_2D,
              $,
              0,
              V,
            )
          : i.framebufferTexture2D(
              i.FRAMEBUFFER,
              i.DEPTH_STENCIL_ATTACHMENT,
              i.TEXTURE_2D,
              $,
              0,
            );
      else throw new Error("Unknown depthTexture format");
    }
    function kt(E) {
      let _ = n.get(E),
        N = E.isWebGLCubeRenderTarget === !0;
      if (_.__boundDepthTexture !== E.depthTexture) {
        let X = E.depthTexture;
        if ((_.__depthDisposeCallback && _.__depthDisposeCallback(), X)) {
          let $ = () => {
            (delete _.__boundDepthTexture,
              delete _.__depthDisposeCallback,
              X.removeEventListener("dispose", $));
          };
          (X.addEventListener("dispose", $), (_.__depthDisposeCallback = $));
        }
        _.__boundDepthTexture = X;
      }
      if (E.depthTexture && !_.__autoAllocateDepthBuffer) {
        if (N)
          throw new Error(
            "target.depthTexture not supported in Cube render targets",
          );
        let X = E.texture.mipmaps;
        X && X.length > 0
          ? St(_.__webglFramebuffer[0], E)
          : St(_.__webglFramebuffer, E);
      } else if (N) {
        _.__webglDepthbuffer = [];
        for (let X = 0; X < 6; X++)
          if (
            (e.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer[X]),
            _.__webglDepthbuffer[X] === void 0)
          )
            ((_.__webglDepthbuffer[X] = i.createRenderbuffer()),
              Pt(_.__webglDepthbuffer[X], E, !1));
          else {
            let $ = E.stencilBuffer
                ? i.DEPTH_STENCIL_ATTACHMENT
                : i.DEPTH_ATTACHMENT,
              V = _.__webglDepthbuffer[X];
            (i.bindRenderbuffer(i.RENDERBUFFER, V),
              i.framebufferRenderbuffer(i.FRAMEBUFFER, $, i.RENDERBUFFER, V));
          }
      } else {
        let X = E.texture.mipmaps;
        if (
          (X && X.length > 0
            ? e.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer[0])
            : e.bindFramebuffer(i.FRAMEBUFFER, _.__webglFramebuffer),
          _.__webglDepthbuffer === void 0)
        )
          ((_.__webglDepthbuffer = i.createRenderbuffer()),
            Pt(_.__webglDepthbuffer, E, !1));
        else {
          let $ = E.stencilBuffer
              ? i.DEPTH_STENCIL_ATTACHMENT
              : i.DEPTH_ATTACHMENT,
            V = _.__webglDepthbuffer;
          (i.bindRenderbuffer(i.RENDERBUFFER, V),
            i.framebufferRenderbuffer(i.FRAMEBUFFER, $, i.RENDERBUFFER, V));
        }
      }
      e.bindFramebuffer(i.FRAMEBUFFER, null);
    }
    function Ie(E, _, N) {
      let X = n.get(E);
      (_ !== void 0 &&
        ft(
          X.__webglFramebuffer,
          E,
          E.texture,
          i.COLOR_ATTACHMENT0,
          i.TEXTURE_2D,
          0,
        ),
        N !== void 0 && kt(E));
    }
    function A(E) {
      let _ = E.texture,
        N = n.get(E),
        X = n.get(_);
      E.addEventListener("dispose", I);
      let $ = E.textures,
        V = E.isWebGLCubeRenderTarget === !0,
        Mt = $.length > 1;
      if (
        (Mt ||
          (X.__webglTexture === void 0 &&
            (X.__webglTexture = i.createTexture()),
          (X.__version = _.version),
          o.memory.textures++),
        V)
      ) {
        N.__webglFramebuffer = [];
        for (let nt = 0; nt < 6; nt++)
          if (_.mipmaps && _.mipmaps.length > 0) {
            N.__webglFramebuffer[nt] = [];
            for (let vt = 0; vt < _.mipmaps.length; vt++)
              N.__webglFramebuffer[nt][vt] = i.createFramebuffer();
          } else N.__webglFramebuffer[nt] = i.createFramebuffer();
      } else {
        if (_.mipmaps && _.mipmaps.length > 0) {
          N.__webglFramebuffer = [];
          for (let nt = 0; nt < _.mipmaps.length; nt++)
            N.__webglFramebuffer[nt] = i.createFramebuffer();
        } else N.__webglFramebuffer = i.createFramebuffer();
        if (Mt)
          for (let nt = 0, vt = $.length; nt < vt; nt++) {
            let xt = n.get($[nt]);
            xt.__webglTexture === void 0 &&
              ((xt.__webglTexture = i.createTexture()), o.memory.textures++);
          }
        if (E.samples > 0 && _t(E) === !1) {
          ((N.__webglMultisampledFramebuffer = i.createFramebuffer()),
            (N.__webglColorRenderbuffer = []),
            e.bindFramebuffer(i.FRAMEBUFFER, N.__webglMultisampledFramebuffer));
          for (let nt = 0; nt < $.length; nt++) {
            let vt = $[nt];
            ((N.__webglColorRenderbuffer[nt] = i.createRenderbuffer()),
              i.bindRenderbuffer(
                i.RENDERBUFFER,
                N.__webglColorRenderbuffer[nt],
              ));
            let xt = r.convert(vt.format, vt.colorSpace),
              Q = r.convert(vt.type),
              lt = b(
                vt.internalFormat,
                xt,
                Q,
                vt.colorSpace,
                E.isXRRenderTarget === !0,
              ),
              Rt = ce(E);
            (i.renderbufferStorageMultisample(
              i.RENDERBUFFER,
              Rt,
              lt,
              E.width,
              E.height,
            ),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + nt,
                i.RENDERBUFFER,
                N.__webglColorRenderbuffer[nt],
              ));
          }
          (i.bindRenderbuffer(i.RENDERBUFFER, null),
            E.depthBuffer &&
              ((N.__webglDepthRenderbuffer = i.createRenderbuffer()),
              Pt(N.__webglDepthRenderbuffer, E, !0)),
            e.bindFramebuffer(i.FRAMEBUFFER, null));
        }
      }
      if (V) {
        (e.bindTexture(i.TEXTURE_CUBE_MAP, X.__webglTexture),
          zt(i.TEXTURE_CUBE_MAP, _));
        for (let nt = 0; nt < 6; nt++)
          if (_.mipmaps && _.mipmaps.length > 0)
            for (let vt = 0; vt < _.mipmaps.length; vt++)
              ft(
                N.__webglFramebuffer[nt][vt],
                E,
                _,
                i.COLOR_ATTACHMENT0,
                i.TEXTURE_CUBE_MAP_POSITIVE_X + nt,
                vt,
              );
          else
            ft(
              N.__webglFramebuffer[nt],
              E,
              _,
              i.COLOR_ATTACHMENT0,
              i.TEXTURE_CUBE_MAP_POSITIVE_X + nt,
              0,
            );
        (m(_) && f(i.TEXTURE_CUBE_MAP), e.unbindTexture());
      } else if (Mt) {
        for (let nt = 0, vt = $.length; nt < vt; nt++) {
          let xt = $[nt],
            Q = n.get(xt),
            lt = i.TEXTURE_2D;
          ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) &&
            (lt = E.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
            e.bindTexture(lt, Q.__webglTexture),
            zt(lt, xt),
            ft(N.__webglFramebuffer, E, xt, i.COLOR_ATTACHMENT0 + nt, lt, 0),
            m(xt) && f(lt));
        }
        e.unbindTexture();
      } else {
        let nt = i.TEXTURE_2D;
        if (
          ((E.isWebGL3DRenderTarget || E.isWebGLArrayRenderTarget) &&
            (nt = E.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
          e.bindTexture(nt, X.__webglTexture),
          zt(nt, _),
          _.mipmaps && _.mipmaps.length > 0)
        )
          for (let vt = 0; vt < _.mipmaps.length; vt++)
            ft(N.__webglFramebuffer[vt], E, _, i.COLOR_ATTACHMENT0, nt, vt);
        else ft(N.__webglFramebuffer, E, _, i.COLOR_ATTACHMENT0, nt, 0);
        (m(_) && f(nt), e.unbindTexture());
      }
      E.depthBuffer && kt(E);
    }
    function le(E) {
      let _ = E.textures;
      for (let N = 0, X = _.length; N < X; N++) {
        let $ = _[N];
        if (m($)) {
          let V = T(E),
            Mt = n.get($).__webglTexture;
          (e.bindTexture(V, Mt), f(V), e.unbindTexture());
        }
      }
    }
    let Lt = [],
      Ct = [];
    function gt(E) {
      if (E.samples > 0) {
        if (_t(E) === !1) {
          let _ = E.textures,
            N = E.width,
            X = E.height,
            $ = i.COLOR_BUFFER_BIT,
            V = E.stencilBuffer
              ? i.DEPTH_STENCIL_ATTACHMENT
              : i.DEPTH_ATTACHMENT,
            Mt = n.get(E),
            nt = _.length > 1;
          if (nt)
            for (let xt = 0; xt < _.length; xt++)
              (e.bindFramebuffer(
                i.FRAMEBUFFER,
                Mt.__webglMultisampledFramebuffer,
              ),
                i.framebufferRenderbuffer(
                  i.FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + xt,
                  i.RENDERBUFFER,
                  null,
                ),
                e.bindFramebuffer(i.FRAMEBUFFER, Mt.__webglFramebuffer),
                i.framebufferTexture2D(
                  i.DRAW_FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + xt,
                  i.TEXTURE_2D,
                  null,
                  0,
                ));
          e.bindFramebuffer(
            i.READ_FRAMEBUFFER,
            Mt.__webglMultisampledFramebuffer,
          );
          let vt = E.texture.mipmaps;
          vt && vt.length > 0
            ? e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Mt.__webglFramebuffer[0])
            : e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Mt.__webglFramebuffer);
          for (let xt = 0; xt < _.length; xt++) {
            if (
              (E.resolveDepthBuffer &&
                (E.depthBuffer && ($ |= i.DEPTH_BUFFER_BIT),
                E.stencilBuffer &&
                  E.resolveStencilBuffer &&
                  ($ |= i.STENCIL_BUFFER_BIT)),
              nt)
            ) {
              i.framebufferRenderbuffer(
                i.READ_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0,
                i.RENDERBUFFER,
                Mt.__webglColorRenderbuffer[xt],
              );
              let Q = n.get(_[xt]).__webglTexture;
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0,
                i.TEXTURE_2D,
                Q,
                0,
              );
            }
            (i.blitFramebuffer(0, 0, N, X, 0, 0, N, X, $, i.NEAREST),
              l === !0 &&
                ((Lt.length = 0),
                (Ct.length = 0),
                Lt.push(i.COLOR_ATTACHMENT0 + xt),
                E.depthBuffer &&
                  E.resolveDepthBuffer === !1 &&
                  (Lt.push(V),
                  Ct.push(V),
                  i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, Ct)),
                i.invalidateFramebuffer(i.READ_FRAMEBUFFER, Lt)));
          }
          if (
            (e.bindFramebuffer(i.READ_FRAMEBUFFER, null),
            e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
            nt)
          )
            for (let xt = 0; xt < _.length; xt++) {
              (e.bindFramebuffer(
                i.FRAMEBUFFER,
                Mt.__webglMultisampledFramebuffer,
              ),
                i.framebufferRenderbuffer(
                  i.FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + xt,
                  i.RENDERBUFFER,
                  Mt.__webglColorRenderbuffer[xt],
                ));
              let Q = n.get(_[xt]).__webglTexture;
              (e.bindFramebuffer(i.FRAMEBUFFER, Mt.__webglFramebuffer),
                i.framebufferTexture2D(
                  i.DRAW_FRAMEBUFFER,
                  i.COLOR_ATTACHMENT0 + xt,
                  i.TEXTURE_2D,
                  Q,
                  0,
                ));
            }
          e.bindFramebuffer(
            i.DRAW_FRAMEBUFFER,
            Mt.__webglMultisampledFramebuffer,
          );
        } else if (E.depthBuffer && E.resolveDepthBuffer === !1 && l) {
          let _ = E.stencilBuffer
            ? i.DEPTH_STENCIL_ATTACHMENT
            : i.DEPTH_ATTACHMENT;
          i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [_]);
        }
      }
    }
    function ce(E) {
      return Math.min(s.maxSamples, E.samples);
    }
    function _t(E) {
      let _ = n.get(E);
      return (
        E.samples > 0 &&
        t.has("WEBGL_multisampled_render_to_texture") === !0 &&
        _.__useRenderToTexture !== !1
      );
    }
    function Nt(E) {
      let _ = o.render.frame;
      h.get(E) !== _ && (h.set(E, _), E.update());
    }
    function Ee(E, _) {
      let N = E.colorSpace,
        X = E.format,
        $ = E.type;
      return (
        E.isCompressedTexture === !0 ||
          E.isVideoTexture === !0 ||
          (N !== mi &&
            N !== zn &&
            (Vt.getTransfer(N) === Zt
              ? (X !== Ue || $ !== tn) &&
                console.warn(
                  "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
                )
              : console.error(
                  "THREE.WebGLTextures: Unsupported texture color space:",
                  N,
                ))),
        _
      );
    }
    function me(E) {
      return (
        typeof HTMLImageElement < "u" && E instanceof HTMLImageElement
          ? ((c.width = E.naturalWidth || E.width),
            (c.height = E.naturalHeight || E.height))
          : typeof VideoFrame < "u" && E instanceof VideoFrame
            ? ((c.width = E.displayWidth), (c.height = E.displayHeight))
            : ((c.width = E.width), (c.height = E.height)),
        c
      );
    }
    ((this.allocateTextureUnit = H),
      (this.resetTextureUnits = O),
      (this.setTexture2D = q),
      (this.setTexture2DArray = W),
      (this.setTexture3D = et),
      (this.setTextureCube = k),
      (this.rebindTextures = Ie),
      (this.setupRenderTarget = A),
      (this.updateRenderTargetMipmap = le),
      (this.updateMultisampleRenderTarget = gt),
      (this.setupDepthRenderbuffer = kt),
      (this.setupFrameBufferTexture = ft),
      (this.useMultisampledRTT = _t));
  }
  function Qg(i, t) {
    function e(n, s = zn) {
      let r,
        o = Vt.getTransfer(s);
      if (n === tn) return i.UNSIGNED_BYTE;
      if (n === po) return i.UNSIGNED_SHORT_4_4_4_4;
      if (n === mo) return i.UNSIGNED_SHORT_5_5_5_1;
      if (n === il) return i.UNSIGNED_INT_5_9_9_9_REV;
      if (n === sl) return i.UNSIGNED_INT_10F_11F_11F_REV;
      if (n === el) return i.BYTE;
      if (n === nl) return i.SHORT;
      if (n === ls) return i.UNSIGNED_SHORT;
      if (n === fo) return i.INT;
      if (n === ei) return i.UNSIGNED_INT;
      if (n === We) return i.FLOAT;
      if (n === en) return i.HALF_FLOAT;
      if (n === rl) return i.ALPHA;
      if (n === ol) return i.RGB;
      if (n === Ue) return i.RGBA;
      if (n === Zi) return i.DEPTH_COMPONENT;
      if (n === hs) return i.DEPTH_STENCIL;
      if (n === go) return i.RED;
      if (n === _o) return i.RED_INTEGER;
      if (n === al) return i.RG;
      if (n === vo) return i.RG_INTEGER;
      if (n === xo) return i.RGBA_INTEGER;
      if (n === er || n === nr || n === ir || n === sr)
        if (o === Zt)
          if (((r = t.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
            if (n === er) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
            if (n === nr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
            if (n === ir) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
            if (n === sr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
          } else return null;
        else if (((r = t.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
          if (n === er) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
          if (n === nr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
          if (n === ir) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
          if (n === sr) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
        } else return null;
      if (n === yo || n === Mo || n === So || n === bo)
        if (((r = t.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
          if (n === yo) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
          if (n === Mo) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
          if (n === So) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
          if (n === bo) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        } else return null;
      if (n === Eo || n === To || n === wo)
        if (((r = t.get("WEBGL_compressed_texture_etc")), r !== null)) {
          if (n === Eo || n === To)
            return o === Zt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
          if (n === wo)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC
              : r.COMPRESSED_RGBA8_ETC2_EAC;
        } else return null;
      if (
        n === Ao ||
        n === Ro ||
        n === Co ||
        n === Io ||
        n === Po ||
        n === Do ||
        n === Lo ||
        n === Uo ||
        n === Fo ||
        n === No ||
        n === Oo ||
        n === Bo ||
        n === zo ||
        n === Ho
      )
        if (((r = t.get("WEBGL_compressed_texture_astc")), r !== null)) {
          if (n === Ao)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR
              : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
          if (n === Ro)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR
              : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
          if (n === Co)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR
              : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
          if (n === Io)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR
              : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
          if (n === Po)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR
              : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
          if (n === Do)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR
              : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
          if (n === Lo)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR
              : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
          if (n === Uo)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR
              : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
          if (n === Fo)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
              : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
          if (n === No)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
              : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
          if (n === Oo)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
              : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
          if (n === Bo)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
              : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
          if (n === zo)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
              : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
          if (n === Ho)
            return o === Zt
              ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
              : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
        } else return null;
      if (n === ko || n === Vo || n === Go)
        if (((r = t.get("EXT_texture_compression_bptc")), r !== null)) {
          if (n === ko)
            return o === Zt
              ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
              : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
          if (n === Vo) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
          if (n === Go) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
        } else return null;
      if (n === Wo || n === Xo || n === qo || n === Yo)
        if (((r = t.get("EXT_texture_compression_rgtc")), r !== null)) {
          if (n === Wo) return r.COMPRESSED_RED_RGTC1_EXT;
          if (n === Xo) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
          if (n === qo) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
          if (n === Yo) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
        } else return null;
      return n === cs ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
    }
    return { convert: e };
  }
  var t0 = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
    e0 = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
    Cl = class {
      constructor() {
        ((this.texture = null),
          (this.mesh = null),
          (this.depthNear = 0),
          (this.depthFar = 0));
      }
      init(t, e) {
        if (this.texture === null) {
          let n = new Gs(t.texture);
          ((t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) &&
            ((this.depthNear = t.depthNear), (this.depthFar = t.depthFar)),
            (this.texture = n));
        }
      }
      getMesh(t) {
        if (this.texture !== null && this.mesh === null) {
          let e = t.cameras[0].viewport,
            n = new oe({
              vertexShader: t0,
              fragmentShader: e0,
              uniforms: {
                depthColor: { value: this.texture },
                depthWidth: { value: e.z },
                depthHeight: { value: e.w },
              },
            });
          this.mesh = new re(new Kn(20, 20), n);
        }
        return this.mesh;
      }
      reset() {
        ((this.texture = null), (this.mesh = null));
      }
      getDepthTexture() {
        return this.texture;
      }
    },
    Il = class extends yn {
      constructor(t, e) {
        super();
        let n = this,
          s = null,
          r = 1,
          o = null,
          a = "local-floor",
          l = 1,
          c = null,
          h = null,
          u = null,
          d = null,
          p = null,
          g = null,
          v = typeof XRWebGLBinding < "u",
          m = new Cl(),
          f = {},
          T = e.getContextAttributes(),
          b = null,
          S = null,
          R = [],
          w = [],
          I = new ct(),
          L = null,
          M = new we();
        M.viewport = new Yt();
        let y = new we();
        y.viewport = new Yt();
        let P = [M, y],
          O = new eo(),
          H = null,
          G = null;
        ((this.cameraAutoUpdate = !0),
          (this.enabled = !1),
          (this.isPresenting = !1),
          (this.getController = function (Y) {
            let K = R[Y];
            return (
              K === void 0 && ((K = new es()), (R[Y] = K)),
              K.getTargetRaySpace()
            );
          }),
          (this.getControllerGrip = function (Y) {
            let K = R[Y];
            return (
              K === void 0 && ((K = new es()), (R[Y] = K)),
              K.getGripSpace()
            );
          }),
          (this.getHand = function (Y) {
            let K = R[Y];
            return (
              K === void 0 && ((K = new es()), (R[Y] = K)),
              K.getHandSpace()
            );
          }));
        function q(Y) {
          let K = w.indexOf(Y.inputSource);
          if (K === -1) return;
          let ft = R[K];
          ft !== void 0 &&
            (ft.update(Y.inputSource, Y.frame, c || o),
            ft.dispatchEvent({ type: Y.type, data: Y.inputSource }));
        }
        function W() {
          (s.removeEventListener("select", q),
            s.removeEventListener("selectstart", q),
            s.removeEventListener("selectend", q),
            s.removeEventListener("squeeze", q),
            s.removeEventListener("squeezestart", q),
            s.removeEventListener("squeezeend", q),
            s.removeEventListener("end", W),
            s.removeEventListener("inputsourceschange", et));
          for (let Y = 0; Y < R.length; Y++) {
            let K = w[Y];
            K !== null && ((w[Y] = null), R[Y].disconnect(K));
          }
          ((H = null), (G = null), m.reset());
          for (let Y in f) delete f[Y];
          (t.setRenderTarget(b),
            (p = null),
            (d = null),
            (u = null),
            (s = null),
            (S = null),
            Wt.stop(),
            (n.isPresenting = !1),
            t.setPixelRatio(L),
            t.setSize(I.width, I.height, !1),
            n.dispatchEvent({ type: "sessionend" }));
        }
        ((this.setFramebufferScaleFactor = function (Y) {
          ((r = Y),
            n.isPresenting === !0 &&
              console.warn(
                "THREE.WebXRManager: Cannot change framebuffer scale while presenting.",
              ));
        }),
          (this.setReferenceSpaceType = function (Y) {
            ((a = Y),
              n.isPresenting === !0 &&
                console.warn(
                  "THREE.WebXRManager: Cannot change reference space type while presenting.",
                ));
          }),
          (this.getReferenceSpace = function () {
            return c || o;
          }),
          (this.setReferenceSpace = function (Y) {
            c = Y;
          }),
          (this.getBaseLayer = function () {
            return d !== null ? d : p;
          }),
          (this.getBinding = function () {
            return (u === null && v && (u = new XRWebGLBinding(s, e)), u);
          }),
          (this.getFrame = function () {
            return g;
          }),
          (this.getSession = function () {
            return s;
          }),
          (this.setSession = async function (Y) {
            if (((s = Y), s !== null)) {
              if (
                ((b = t.getRenderTarget()),
                s.addEventListener("select", q),
                s.addEventListener("selectstart", q),
                s.addEventListener("selectend", q),
                s.addEventListener("squeeze", q),
                s.addEventListener("squeezestart", q),
                s.addEventListener("squeezeend", q),
                s.addEventListener("end", W),
                s.addEventListener("inputsourceschange", et),
                T.xrCompatible !== !0 && (await e.makeXRCompatible()),
                (L = t.getPixelRatio()),
                t.getSize(I),
                v && "createProjectionLayer" in XRWebGLBinding.prototype)
              ) {
                let ft = null,
                  Pt = null,
                  St = null;
                T.depth &&
                  ((St = T.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24),
                  (ft = T.stencil ? hs : Zi),
                  (Pt = T.stencil ? cs : ei));
                let kt = {
                  colorFormat: e.RGBA8,
                  depthFormat: St,
                  scaleFactor: r,
                };
                ((u = this.getBinding()),
                  (d = u.createProjectionLayer(kt)),
                  s.updateRenderState({ layers: [d] }),
                  t.setPixelRatio(1),
                  t.setSize(d.textureWidth, d.textureHeight, !1),
                  (S = new Le(d.textureWidth, d.textureHeight, {
                    format: Ue,
                    type: tn,
                    depthTexture: new Vs(
                      d.textureWidth,
                      d.textureHeight,
                      Pt,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      void 0,
                      ft,
                    ),
                    stencilBuffer: T.stencil,
                    colorSpace: t.outputColorSpace,
                    samples: T.antialias ? 4 : 0,
                    resolveDepthBuffer: d.ignoreDepthValues === !1,
                    resolveStencilBuffer: d.ignoreDepthValues === !1,
                  })));
              } else {
                let ft = {
                  antialias: T.antialias,
                  alpha: !0,
                  depth: T.depth,
                  stencil: T.stencil,
                  framebufferScaleFactor: r,
                };
                ((p = new XRWebGLLayer(s, e, ft)),
                  s.updateRenderState({ baseLayer: p }),
                  t.setPixelRatio(1),
                  t.setSize(p.framebufferWidth, p.framebufferHeight, !1),
                  (S = new Le(p.framebufferWidth, p.framebufferHeight, {
                    format: Ue,
                    type: tn,
                    colorSpace: t.outputColorSpace,
                    stencilBuffer: T.stencil,
                    resolveDepthBuffer: p.ignoreDepthValues === !1,
                    resolveStencilBuffer: p.ignoreDepthValues === !1,
                  })));
              }
              ((S.isXRRenderTarget = !0),
                this.setFoveation(l),
                (c = null),
                (o = await s.requestReferenceSpace(a)),
                Wt.setContext(s),
                Wt.start(),
                (n.isPresenting = !0),
                n.dispatchEvent({ type: "sessionstart" }));
            }
          }),
          (this.getEnvironmentBlendMode = function () {
            if (s !== null) return s.environmentBlendMode;
          }),
          (this.getDepthTexture = function () {
            return m.getDepthTexture();
          }));
        function et(Y) {
          for (let K = 0; K < Y.removed.length; K++) {
            let ft = Y.removed[K],
              Pt = w.indexOf(ft);
            Pt >= 0 && ((w[Pt] = null), R[Pt].disconnect(ft));
          }
          for (let K = 0; K < Y.added.length; K++) {
            let ft = Y.added[K],
              Pt = w.indexOf(ft);
            if (Pt === -1) {
              for (let kt = 0; kt < R.length; kt++)
                if (kt >= w.length) {
                  (w.push(ft), (Pt = kt));
                  break;
                } else if (w[kt] === null) {
                  ((w[kt] = ft), (Pt = kt));
                  break;
                }
              if (Pt === -1) break;
            }
            let St = R[Pt];
            St && St.connect(ft);
          }
        }
        let k = new C(),
          rt = new C();
        function ht(Y, K, ft) {
          (k.setFromMatrixPosition(K.matrixWorld),
            rt.setFromMatrixPosition(ft.matrixWorld));
          let Pt = k.distanceTo(rt),
            St = K.projectionMatrix.elements,
            kt = ft.projectionMatrix.elements,
            Ie = St[14] / (St[10] - 1),
            A = St[14] / (St[10] + 1),
            le = (St[9] + 1) / St[5],
            Lt = (St[9] - 1) / St[5],
            Ct = (St[8] - 1) / St[0],
            gt = (kt[8] + 1) / kt[0],
            ce = Ie * Ct,
            _t = Ie * gt,
            Nt = Pt / (-Ct + gt),
            Ee = Nt * -Ct;
          if (
            (K.matrixWorld.decompose(Y.position, Y.quaternion, Y.scale),
            Y.translateX(Ee),
            Y.translateZ(Nt),
            Y.matrixWorld.compose(Y.position, Y.quaternion, Y.scale),
            Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),
            St[10] === -1)
          )
            (Y.projectionMatrix.copy(K.projectionMatrix),
              Y.projectionMatrixInverse.copy(K.projectionMatrixInverse));
          else {
            let me = Ie + Nt,
              E = A + Nt,
              _ = ce - Ee,
              N = _t + (Pt - Ee),
              X = ((le * A) / E) * me,
              $ = ((Lt * A) / E) * me;
            (Y.projectionMatrix.makePerspective(_, N, X, $, me, E),
              Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert());
          }
        }
        function bt(Y, K) {
          (K === null
            ? Y.matrixWorld.copy(Y.matrix)
            : Y.matrixWorld.multiplyMatrices(K.matrixWorld, Y.matrix),
            Y.matrixWorldInverse.copy(Y.matrixWorld).invert());
        }
        this.updateCamera = function (Y) {
          if (s === null) return;
          let K = Y.near,
            ft = Y.far;
          (m.texture !== null &&
            (m.depthNear > 0 && (K = m.depthNear),
            m.depthFar > 0 && (ft = m.depthFar)),
            (O.near = y.near = M.near = K),
            (O.far = y.far = M.far = ft),
            (H !== O.near || G !== O.far) &&
              (s.updateRenderState({ depthNear: O.near, depthFar: O.far }),
              (H = O.near),
              (G = O.far)),
            (O.layers.mask = Y.layers.mask | 6),
            (M.layers.mask = O.layers.mask & 3),
            (y.layers.mask = O.layers.mask & 5));
          let Pt = Y.parent,
            St = O.cameras;
          bt(O, Pt);
          for (let kt = 0; kt < St.length; kt++) bt(St[kt], Pt);
          (St.length === 2
            ? ht(O, M, y)
            : O.projectionMatrix.copy(M.projectionMatrix),
            zt(Y, O, Pt));
        };
        function zt(Y, K, ft) {
          (ft === null
            ? Y.matrix.copy(K.matrixWorld)
            : (Y.matrix.copy(ft.matrixWorld),
              Y.matrix.invert(),
              Y.matrix.multiply(K.matrixWorld)),
            Y.matrix.decompose(Y.position, Y.quaternion, Y.scale),
            Y.updateMatrixWorld(!0),
            Y.projectionMatrix.copy(K.projectionMatrix),
            Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),
            Y.isPerspectiveCamera &&
              ((Y.fov = $i * 2 * Math.atan(1 / Y.projectionMatrix.elements[5])),
              (Y.zoom = 1)));
        }
        ((this.getCamera = function () {
          return O;
        }),
          (this.getFoveation = function () {
            if (!(d === null && p === null)) return l;
          }),
          (this.setFoveation = function (Y) {
            ((l = Y),
              d !== null && (d.fixedFoveation = Y),
              p !== null &&
                p.fixedFoveation !== void 0 &&
                (p.fixedFoveation = Y));
          }),
          (this.hasDepthSensing = function () {
            return m.texture !== null;
          }),
          (this.getDepthSensingMesh = function () {
            return m.getMesh(O);
          }),
          (this.getCameraTexture = function (Y) {
            return f[Y];
          }));
        let Qt = null;
        function ae(Y, K) {
          if (((h = K.getViewerPose(c || o)), (g = K), h !== null)) {
            let ft = h.views;
            p !== null &&
              (t.setRenderTargetFramebuffer(S, p.framebuffer),
              t.setRenderTarget(S));
            let Pt = !1;
            ft.length !== O.cameras.length &&
              ((O.cameras.length = 0), (Pt = !0));
            for (let A = 0; A < ft.length; A++) {
              let le = ft[A],
                Lt = null;
              if (p !== null) Lt = p.getViewport(le);
              else {
                let gt = u.getViewSubImage(d, le);
                ((Lt = gt.viewport),
                  A === 0 &&
                    (t.setRenderTargetTextures(
                      S,
                      gt.colorTexture,
                      gt.depthStencilTexture,
                    ),
                    t.setRenderTarget(S)));
              }
              let Ct = P[A];
              (Ct === void 0 &&
                ((Ct = new we()),
                Ct.layers.enable(A),
                (Ct.viewport = new Yt()),
                (P[A] = Ct)),
                Ct.matrix.fromArray(le.transform.matrix),
                Ct.matrix.decompose(Ct.position, Ct.quaternion, Ct.scale),
                Ct.projectionMatrix.fromArray(le.projectionMatrix),
                Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),
                Ct.viewport.set(Lt.x, Lt.y, Lt.width, Lt.height),
                A === 0 &&
                  (O.matrix.copy(Ct.matrix),
                  O.matrix.decompose(O.position, O.quaternion, O.scale)),
                Pt === !0 && O.cameras.push(Ct));
            }
            let St = s.enabledFeatures;
            if (
              St &&
              St.includes("depth-sensing") &&
              s.depthUsage == "gpu-optimized" &&
              v
            ) {
              u = n.getBinding();
              let A = u.getDepthInformation(ft[0]);
              A && A.isValid && A.texture && m.init(A, s.renderState);
            }
            if (St && St.includes("camera-access") && v) {
              (t.state.unbindTexture(), (u = n.getBinding()));
              for (let A = 0; A < ft.length; A++) {
                let le = ft[A].camera;
                if (le) {
                  let Lt = f[le];
                  Lt || ((Lt = new Gs()), (f[le] = Lt));
                  let Ct = u.getCameraImage(le);
                  Lt.sourceTexture = Ct;
                }
              }
            }
          }
          for (let ft = 0; ft < R.length; ft++) {
            let Pt = w[ft],
              St = R[ft];
            Pt !== null && St !== void 0 && St.update(Pt, K, c || o);
          }
          (Qt && Qt(Y, K),
            K.detectedPlanes &&
              n.dispatchEvent({ type: "planesdetected", data: K }),
            (g = null));
        }
        let Wt = new Qh();
        (Wt.setAnimationLoop(ae),
          (this.setAnimationLoop = function (Y) {
            Qt = Y;
          }),
          (this.dispose = function () {}));
      }
    },
    wi = new fn(),
    n0 = new qt();
  function i0(i, t) {
    function e(m, f) {
      (m.matrixAutoUpdate === !0 && m.updateMatrix(), f.value.copy(m.matrix));
    }
    function n(m, f) {
      (f.color.getRGB(m.fogColor.value, fl(i)),
        f.isFog
          ? ((m.fogNear.value = f.near), (m.fogFar.value = f.far))
          : f.isFogExp2 && (m.fogDensity.value = f.density));
    }
    function s(m, f, T, b, S) {
      f.isMeshBasicMaterial || f.isMeshLambertMaterial
        ? r(m, f)
        : f.isMeshToonMaterial
          ? (r(m, f), u(m, f))
          : f.isMeshPhongMaterial
            ? (r(m, f), h(m, f))
            : f.isMeshStandardMaterial
              ? (r(m, f), d(m, f), f.isMeshPhysicalMaterial && p(m, f, S))
              : f.isMeshMatcapMaterial
                ? (r(m, f), g(m, f))
                : f.isMeshDepthMaterial
                  ? r(m, f)
                  : f.isMeshDistanceMaterial
                    ? (r(m, f), v(m, f))
                    : f.isMeshNormalMaterial
                      ? r(m, f)
                      : f.isLineBasicMaterial
                        ? (o(m, f), f.isLineDashedMaterial && a(m, f))
                        : f.isPointsMaterial
                          ? l(m, f, T, b)
                          : f.isSpriteMaterial
                            ? c(m, f)
                            : f.isShadowMaterial
                              ? (m.color.value.copy(f.color),
                                (m.opacity.value = f.opacity))
                              : f.isShaderMaterial &&
                                (f.uniformsNeedUpdate = !1);
    }
    function r(m, f) {
      ((m.opacity.value = f.opacity),
        f.color && m.diffuse.value.copy(f.color),
        f.emissive &&
          m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),
        f.map && ((m.map.value = f.map), e(f.map, m.mapTransform)),
        f.alphaMap &&
          ((m.alphaMap.value = f.alphaMap), e(f.alphaMap, m.alphaMapTransform)),
        f.bumpMap &&
          ((m.bumpMap.value = f.bumpMap),
          e(f.bumpMap, m.bumpMapTransform),
          (m.bumpScale.value = f.bumpScale),
          f.side === Ce && (m.bumpScale.value *= -1)),
        f.normalMap &&
          ((m.normalMap.value = f.normalMap),
          e(f.normalMap, m.normalMapTransform),
          m.normalScale.value.copy(f.normalScale),
          f.side === Ce && m.normalScale.value.negate()),
        f.displacementMap &&
          ((m.displacementMap.value = f.displacementMap),
          e(f.displacementMap, m.displacementMapTransform),
          (m.displacementScale.value = f.displacementScale),
          (m.displacementBias.value = f.displacementBias)),
        f.emissiveMap &&
          ((m.emissiveMap.value = f.emissiveMap),
          e(f.emissiveMap, m.emissiveMapTransform)),
        f.specularMap &&
          ((m.specularMap.value = f.specularMap),
          e(f.specularMap, m.specularMapTransform)),
        f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest));
      let T = t.get(f),
        b = T.envMap,
        S = T.envMapRotation;
      (b &&
        ((m.envMap.value = b),
        wi.copy(S),
        (wi.x *= -1),
        (wi.y *= -1),
        (wi.z *= -1),
        b.isCubeTexture &&
          b.isRenderTargetTexture === !1 &&
          ((wi.y *= -1), (wi.z *= -1)),
        m.envMapRotation.value.setFromMatrix4(n0.makeRotationFromEuler(wi)),
        (m.flipEnvMap.value =
          b.isCubeTexture && b.isRenderTargetTexture === !1 ? -1 : 1),
        (m.reflectivity.value = f.reflectivity),
        (m.ior.value = f.ior),
        (m.refractionRatio.value = f.refractionRatio)),
        f.lightMap &&
          ((m.lightMap.value = f.lightMap),
          (m.lightMapIntensity.value = f.lightMapIntensity),
          e(f.lightMap, m.lightMapTransform)),
        f.aoMap &&
          ((m.aoMap.value = f.aoMap),
          (m.aoMapIntensity.value = f.aoMapIntensity),
          e(f.aoMap, m.aoMapTransform)));
    }
    function o(m, f) {
      (m.diffuse.value.copy(f.color),
        (m.opacity.value = f.opacity),
        f.map && ((m.map.value = f.map), e(f.map, m.mapTransform)));
    }
    function a(m, f) {
      ((m.dashSize.value = f.dashSize),
        (m.totalSize.value = f.dashSize + f.gapSize),
        (m.scale.value = f.scale));
    }
    function l(m, f, T, b) {
      (m.diffuse.value.copy(f.color),
        (m.opacity.value = f.opacity),
        (m.size.value = f.size * T),
        (m.scale.value = b * 0.5),
        f.map && ((m.map.value = f.map), e(f.map, m.uvTransform)),
        f.alphaMap &&
          ((m.alphaMap.value = f.alphaMap), e(f.alphaMap, m.alphaMapTransform)),
        f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest));
    }
    function c(m, f) {
      (m.diffuse.value.copy(f.color),
        (m.opacity.value = f.opacity),
        (m.rotation.value = f.rotation),
        f.map && ((m.map.value = f.map), e(f.map, m.mapTransform)),
        f.alphaMap &&
          ((m.alphaMap.value = f.alphaMap), e(f.alphaMap, m.alphaMapTransform)),
        f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest));
    }
    function h(m, f) {
      (m.specular.value.copy(f.specular),
        (m.shininess.value = Math.max(f.shininess, 1e-4)));
    }
    function u(m, f) {
      f.gradientMap && (m.gradientMap.value = f.gradientMap);
    }
    function d(m, f) {
      ((m.metalness.value = f.metalness),
        f.metalnessMap &&
          ((m.metalnessMap.value = f.metalnessMap),
          e(f.metalnessMap, m.metalnessMapTransform)),
        (m.roughness.value = f.roughness),
        f.roughnessMap &&
          ((m.roughnessMap.value = f.roughnessMap),
          e(f.roughnessMap, m.roughnessMapTransform)),
        f.envMap && (m.envMapIntensity.value = f.envMapIntensity));
    }
    function p(m, f, T) {
      ((m.ior.value = f.ior),
        f.sheen > 0 &&
          (m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),
          (m.sheenRoughness.value = f.sheenRoughness),
          f.sheenColorMap &&
            ((m.sheenColorMap.value = f.sheenColorMap),
            e(f.sheenColorMap, m.sheenColorMapTransform)),
          f.sheenRoughnessMap &&
            ((m.sheenRoughnessMap.value = f.sheenRoughnessMap),
            e(f.sheenRoughnessMap, m.sheenRoughnessMapTransform))),
        f.clearcoat > 0 &&
          ((m.clearcoat.value = f.clearcoat),
          (m.clearcoatRoughness.value = f.clearcoatRoughness),
          f.clearcoatMap &&
            ((m.clearcoatMap.value = f.clearcoatMap),
            e(f.clearcoatMap, m.clearcoatMapTransform)),
          f.clearcoatRoughnessMap &&
            ((m.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap),
            e(f.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)),
          f.clearcoatNormalMap &&
            ((m.clearcoatNormalMap.value = f.clearcoatNormalMap),
            e(f.clearcoatNormalMap, m.clearcoatNormalMapTransform),
            m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),
            f.side === Ce && m.clearcoatNormalScale.value.negate())),
        f.dispersion > 0 && (m.dispersion.value = f.dispersion),
        f.iridescence > 0 &&
          ((m.iridescence.value = f.iridescence),
          (m.iridescenceIOR.value = f.iridescenceIOR),
          (m.iridescenceThicknessMinimum.value =
            f.iridescenceThicknessRange[0]),
          (m.iridescenceThicknessMaximum.value =
            f.iridescenceThicknessRange[1]),
          f.iridescenceMap &&
            ((m.iridescenceMap.value = f.iridescenceMap),
            e(f.iridescenceMap, m.iridescenceMapTransform)),
          f.iridescenceThicknessMap &&
            ((m.iridescenceThicknessMap.value = f.iridescenceThicknessMap),
            e(f.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))),
        f.transmission > 0 &&
          ((m.transmission.value = f.transmission),
          (m.transmissionSamplerMap.value = T.texture),
          m.transmissionSamplerSize.value.set(T.width, T.height),
          f.transmissionMap &&
            ((m.transmissionMap.value = f.transmissionMap),
            e(f.transmissionMap, m.transmissionMapTransform)),
          (m.thickness.value = f.thickness),
          f.thicknessMap &&
            ((m.thicknessMap.value = f.thicknessMap),
            e(f.thicknessMap, m.thicknessMapTransform)),
          (m.attenuationDistance.value = f.attenuationDistance),
          m.attenuationColor.value.copy(f.attenuationColor)),
        f.anisotropy > 0 &&
          (m.anisotropyVector.value.set(
            f.anisotropy * Math.cos(f.anisotropyRotation),
            f.anisotropy * Math.sin(f.anisotropyRotation),
          ),
          f.anisotropyMap &&
            ((m.anisotropyMap.value = f.anisotropyMap),
            e(f.anisotropyMap, m.anisotropyMapTransform))),
        (m.specularIntensity.value = f.specularIntensity),
        m.specularColor.value.copy(f.specularColor),
        f.specularColorMap &&
          ((m.specularColorMap.value = f.specularColorMap),
          e(f.specularColorMap, m.specularColorMapTransform)),
        f.specularIntensityMap &&
          ((m.specularIntensityMap.value = f.specularIntensityMap),
          e(f.specularIntensityMap, m.specularIntensityMapTransform)));
    }
    function g(m, f) {
      f.matcap && (m.matcap.value = f.matcap);
    }
    function v(m, f) {
      let T = t.get(f).light;
      (m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),
        (m.nearDistance.value = T.shadow.camera.near),
        (m.farDistance.value = T.shadow.camera.far));
    }
    return { refreshFogUniforms: n, refreshMaterialUniforms: s };
  }
  function s0(i, t, e, n) {
    let s = {},
      r = {},
      o = [],
      a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
    function l(T, b) {
      let S = b.program;
      n.uniformBlockBinding(T, S);
    }
    function c(T, b) {
      let S = s[T.id];
      S === void 0 &&
        (g(T), (S = h(T)), (s[T.id] = S), T.addEventListener("dispose", m));
      let R = b.program;
      n.updateUBOMapping(T, R);
      let w = t.render.frame;
      r[T.id] !== w && (d(T), (r[T.id] = w));
    }
    function h(T) {
      let b = u();
      T.__bindingPointIndex = b;
      let S = i.createBuffer(),
        R = T.__size,
        w = T.usage;
      return (
        i.bindBuffer(i.UNIFORM_BUFFER, S),
        i.bufferData(i.UNIFORM_BUFFER, R, w),
        i.bindBuffer(i.UNIFORM_BUFFER, null),
        i.bindBufferBase(i.UNIFORM_BUFFER, b, S),
        S
      );
    }
    function u() {
      for (let T = 0; T < a; T++)
        if (o.indexOf(T) === -1) return (o.push(T), T);
      return (
        console.error(
          "THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.",
        ),
        0
      );
    }
    function d(T) {
      let b = s[T.id],
        S = T.uniforms,
        R = T.__cache;
      i.bindBuffer(i.UNIFORM_BUFFER, b);
      for (let w = 0, I = S.length; w < I; w++) {
        let L = Array.isArray(S[w]) ? S[w] : [S[w]];
        for (let M = 0, y = L.length; M < y; M++) {
          let P = L[M];
          if (p(P, w, M, R) === !0) {
            let O = P.__offset,
              H = Array.isArray(P.value) ? P.value : [P.value],
              G = 0;
            for (let q = 0; q < H.length; q++) {
              let W = H[q],
                et = v(W);
              typeof W == "number" || typeof W == "boolean"
                ? ((P.__data[0] = W),
                  i.bufferSubData(i.UNIFORM_BUFFER, O + G, P.__data))
                : W.isMatrix3
                  ? ((P.__data[0] = W.elements[0]),
                    (P.__data[1] = W.elements[1]),
                    (P.__data[2] = W.elements[2]),
                    (P.__data[3] = 0),
                    (P.__data[4] = W.elements[3]),
                    (P.__data[5] = W.elements[4]),
                    (P.__data[6] = W.elements[5]),
                    (P.__data[7] = 0),
                    (P.__data[8] = W.elements[6]),
                    (P.__data[9] = W.elements[7]),
                    (P.__data[10] = W.elements[8]),
                    (P.__data[11] = 0))
                  : (W.toArray(P.__data, G),
                    (G += et.storage / Float32Array.BYTES_PER_ELEMENT));
            }
            i.bufferSubData(i.UNIFORM_BUFFER, O, P.__data);
          }
        }
      }
      i.bindBuffer(i.UNIFORM_BUFFER, null);
    }
    function p(T, b, S, R) {
      let w = T.value,
        I = b + "_" + S;
      if (R[I] === void 0)
        return (
          typeof w == "number" || typeof w == "boolean"
            ? (R[I] = w)
            : (R[I] = w.clone()),
          !0
        );
      {
        let L = R[I];
        if (typeof w == "number" || typeof w == "boolean") {
          if (L !== w) return ((R[I] = w), !0);
        } else if (L.equals(w) === !1) return (L.copy(w), !0);
      }
      return !1;
    }
    function g(T) {
      let b = T.uniforms,
        S = 0,
        R = 16;
      for (let I = 0, L = b.length; I < L; I++) {
        let M = Array.isArray(b[I]) ? b[I] : [b[I]];
        for (let y = 0, P = M.length; y < P; y++) {
          let O = M[y],
            H = Array.isArray(O.value) ? O.value : [O.value];
          for (let G = 0, q = H.length; G < q; G++) {
            let W = H[G],
              et = v(W),
              k = S % R,
              rt = k % et.boundary,
              ht = k + rt;
            ((S += rt),
              ht !== 0 && R - ht < et.storage && (S += R - ht),
              (O.__data = new Float32Array(
                et.storage / Float32Array.BYTES_PER_ELEMENT,
              )),
              (O.__offset = S),
              (S += et.storage));
          }
        }
      }
      let w = S % R;
      return (w > 0 && (S += R - w), (T.__size = S), (T.__cache = {}), this);
    }
    function v(T) {
      let b = { boundary: 0, storage: 0 };
      return (
        typeof T == "number" || typeof T == "boolean"
          ? ((b.boundary = 4), (b.storage = 4))
          : T.isVector2
            ? ((b.boundary = 8), (b.storage = 8))
            : T.isVector3 || T.isColor
              ? ((b.boundary = 16), (b.storage = 12))
              : T.isVector4
                ? ((b.boundary = 16), (b.storage = 16))
                : T.isMatrix3
                  ? ((b.boundary = 48), (b.storage = 48))
                  : T.isMatrix4
                    ? ((b.boundary = 64), (b.storage = 64))
                    : T.isTexture
                      ? console.warn(
                          "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.",
                        )
                      : console.warn(
                          "THREE.WebGLRenderer: Unsupported uniform value type.",
                          T,
                        ),
        b
      );
    }
    function m(T) {
      let b = T.target;
      b.removeEventListener("dispose", m);
      let S = o.indexOf(b.__bindingPointIndex);
      (o.splice(S, 1), i.deleteBuffer(s[b.id]), delete s[b.id], delete r[b.id]);
    }
    function f() {
      for (let T in s) i.deleteBuffer(s[T]);
      ((o = []), (s = {}), (r = {}));
    }
    return { bind: l, update: c, dispose: f };
  }
  var jo = class {
    constructor(t = {}) {
      let {
        canvas: e = wh(),
        context: n = null,
        depth: s = !0,
        stencil: r = !1,
        alpha: o = !1,
        antialias: a = !1,
        premultipliedAlpha: l = !0,
        preserveDrawingBuffer: c = !1,
        powerPreference: h = "default",
        failIfMajorPerformanceCaveat: u = !1,
        reversedDepthBuffer: d = !1,
      } = t;
      this.isWebGLRenderer = !0;
      let p;
      if (n !== null) {
        if (
          typeof WebGLRenderingContext < "u" &&
          n instanceof WebGLRenderingContext
        )
          throw new Error(
            "THREE.WebGLRenderer: WebGL 1 is not supported since r163.",
          );
        p = n.getContextAttributes().alpha;
      } else p = o;
      let g = new Uint32Array(4),
        v = new Int32Array(4),
        m = null,
        f = null,
        T = [],
        b = [];
      ((this.domElement = e),
        (this.debug = { checkShaderErrors: !0, onShaderError: null }),
        (this.autoClear = !0),
        (this.autoClearColor = !0),
        (this.autoClearDepth = !0),
        (this.autoClearStencil = !0),
        (this.sortObjects = !0),
        (this.clippingPlanes = []),
        (this.localClippingEnabled = !1),
        (this.toneMapping = pn),
        (this.toneMappingExposure = 1),
        (this.transmissionResolutionScale = 1));
      let S = this,
        R = !1;
      this._outputColorSpace = Be;
      let w = 0,
        I = 0,
        L = null,
        M = -1,
        y = null,
        P = new Yt(),
        O = new Yt(),
        H = null,
        G = new wt(0),
        q = 0,
        W = e.width,
        et = e.height,
        k = 1,
        rt = null,
        ht = null,
        bt = new Yt(0, 0, W, et),
        zt = new Yt(0, 0, W, et),
        Qt = !1,
        ae = new is(),
        Wt = !1,
        Y = !1,
        K = new qt(),
        ft = new C(),
        Pt = new Yt(),
        St = {
          background: null,
          fog: null,
          environment: null,
          overrideMaterial: null,
          isScene: !0,
        },
        kt = !1;
      function Ie() {
        return L === null ? k : 1;
      }
      let A = n;
      function le(x, U) {
        return e.getContext(x, U);
      }
      try {
        let x = {
          alpha: !0,
          depth: s,
          stencil: r,
          antialias: a,
          premultipliedAlpha: l,
          preserveDrawingBuffer: c,
          powerPreference: h,
          failIfMajorPerformanceCaveat: u,
        };
        if (
          ("setAttribute" in e &&
            e.setAttribute("data-engine", `three.js r${"180"}`),
          e.addEventListener("webglcontextlost", it, !1),
          e.addEventListener("webglcontextrestored", dt, !1),
          e.addEventListener("webglcontextcreationerror", J, !1),
          A === null)
        ) {
          let U = "webgl2";
          if (((A = le(U, x)), A === null))
            throw le(U)
              ? new Error(
                  "Error creating WebGL context with your selected attributes.",
                )
              : new Error("Error creating WebGL context.");
        }
      } catch (x) {
        throw (console.error("THREE.WebGLRenderer: " + x.message), x);
      }
      let Lt,
        Ct,
        gt,
        ce,
        _t,
        Nt,
        Ee,
        me,
        E,
        _,
        N,
        X,
        $,
        V,
        Mt,
        nt,
        vt,
        xt,
        Q,
        lt,
        Rt,
        yt,
        ot,
        Ft;
      function D() {
        ((Lt = new Sm(A)),
          Lt.init(),
          (yt = new Qg(A, Lt)),
          (Ct = new mm(A, Lt, t, yt)),
          (gt = new Jg(A, Lt)),
          Ct.reversedDepthBuffer && d && gt.buffers.depth.setReversed(!0),
          (ce = new Tm(A)),
          (_t = new Bg()),
          (Nt = new jg(A, Lt, gt, _t, Ct, yt, ce)),
          (Ee = new _m(S)),
          (me = new Mm(S)),
          (E = new Id(A)),
          (ot = new fm(A, E)),
          (_ = new bm(A, E, ce, ot)),
          (N = new Am(A, _, E, ce)),
          (Q = new wm(A, Ct, Nt)),
          (nt = new gm(_t)),
          (X = new Og(S, Ee, me, Lt, Ct, ot, nt)),
          ($ = new i0(S, _t)),
          (V = new Hg()),
          (Mt = new qg(Lt)),
          (xt = new dm(S, Ee, me, gt, N, p, l)),
          (vt = new $g(S, N, Ct)),
          (Ft = new s0(A, ce, Ct, gt)),
          (lt = new pm(A, Lt, ce)),
          (Rt = new Em(A, Lt, ce)),
          (ce.programs = X.programs),
          (S.capabilities = Ct),
          (S.extensions = Lt),
          (S.properties = _t),
          (S.renderLists = V),
          (S.shadowMap = vt),
          (S.state = gt),
          (S.info = ce));
      }
      D();
      let tt = new Il(S, A);
      ((this.xr = tt),
        (this.getContext = function () {
          return A;
        }),
        (this.getContextAttributes = function () {
          return A.getContextAttributes();
        }),
        (this.forceContextLoss = function () {
          let x = Lt.get("WEBGL_lose_context");
          x && x.loseContext();
        }),
        (this.forceContextRestore = function () {
          let x = Lt.get("WEBGL_lose_context");
          x && x.restoreContext();
        }),
        (this.getPixelRatio = function () {
          return k;
        }),
        (this.setPixelRatio = function (x) {
          x !== void 0 && ((k = x), this.setSize(W, et, !1));
        }),
        (this.getSize = function (x) {
          return x.set(W, et);
        }),
        (this.setSize = function (x, U, B = !0) {
          if (tt.isPresenting) {
            console.warn(
              "THREE.WebGLRenderer: Can't change size while VR device is presenting.",
            );
            return;
          }
          ((W = x),
            (et = U),
            (e.width = Math.floor(x * k)),
            (e.height = Math.floor(U * k)),
            B === !0 &&
              ((e.style.width = x + "px"), (e.style.height = U + "px")),
            this.setViewport(0, 0, x, U));
        }),
        (this.getDrawingBufferSize = function (x) {
          return x.set(W * k, et * k).floor();
        }),
        (this.setDrawingBufferSize = function (x, U, B) {
          ((W = x),
            (et = U),
            (k = B),
            (e.width = Math.floor(x * B)),
            (e.height = Math.floor(U * B)),
            this.setViewport(0, 0, x, U));
        }),
        (this.getCurrentViewport = function (x) {
          return x.copy(P);
        }),
        (this.getViewport = function (x) {
          return x.copy(bt);
        }),
        (this.setViewport = function (x, U, B, z) {
          (x.isVector4 ? bt.set(x.x, x.y, x.z, x.w) : bt.set(x, U, B, z),
            gt.viewport(P.copy(bt).multiplyScalar(k).round()));
        }),
        (this.getScissor = function (x) {
          return x.copy(zt);
        }),
        (this.setScissor = function (x, U, B, z) {
          (x.isVector4 ? zt.set(x.x, x.y, x.z, x.w) : zt.set(x, U, B, z),
            gt.scissor(O.copy(zt).multiplyScalar(k).round()));
        }),
        (this.getScissorTest = function () {
          return Qt;
        }),
        (this.setScissorTest = function (x) {
          gt.setScissorTest((Qt = x));
        }),
        (this.setOpaqueSort = function (x) {
          rt = x;
        }),
        (this.setTransparentSort = function (x) {
          ht = x;
        }),
        (this.getClearColor = function (x) {
          return x.copy(xt.getClearColor());
        }),
        (this.setClearColor = function () {
          xt.setClearColor(...arguments);
        }),
        (this.getClearAlpha = function () {
          return xt.getClearAlpha();
        }),
        (this.setClearAlpha = function () {
          xt.setClearAlpha(...arguments);
        }),
        (this.clear = function (x = !0, U = !0, B = !0) {
          let z = 0;
          if (x) {
            let F = !1;
            if (L !== null) {
              let j = L.texture.format;
              F = j === xo || j === vo || j === _o;
            }
            if (F) {
              let j = L.texture.type,
                at =
                  j === tn ||
                  j === ei ||
                  j === ls ||
                  j === cs ||
                  j === po ||
                  j === mo,
                pt = xt.getClearColor(),
                ut = xt.getClearAlpha(),
                At = pt.r,
                It = pt.g,
                Et = pt.b;
              at
                ? ((g[0] = At),
                  (g[1] = It),
                  (g[2] = Et),
                  (g[3] = ut),
                  A.clearBufferuiv(A.COLOR, 0, g))
                : ((v[0] = At),
                  (v[1] = It),
                  (v[2] = Et),
                  (v[3] = ut),
                  A.clearBufferiv(A.COLOR, 0, v));
            } else z |= A.COLOR_BUFFER_BIT;
          }
          (U && (z |= A.DEPTH_BUFFER_BIT),
            B &&
              ((z |= A.STENCIL_BUFFER_BIT),
              this.state.buffers.stencil.setMask(4294967295)),
            A.clear(z));
        }),
        (this.clearColor = function () {
          this.clear(!0, !1, !1);
        }),
        (this.clearDepth = function () {
          this.clear(!1, !0, !1);
        }),
        (this.clearStencil = function () {
          this.clear(!1, !1, !0);
        }),
        (this.dispose = function () {
          (e.removeEventListener("webglcontextlost", it, !1),
            e.removeEventListener("webglcontextrestored", dt, !1),
            e.removeEventListener("webglcontextcreationerror", J, !1),
            xt.dispose(),
            V.dispose(),
            Mt.dispose(),
            _t.dispose(),
            Ee.dispose(),
            me.dispose(),
            N.dispose(),
            ot.dispose(),
            Ft.dispose(),
            X.dispose(),
            tt.dispose(),
            tt.removeEventListener("sessionstart", vn),
            tt.removeEventListener("sessionend", oc),
            oi.stop());
        }));
      function it(x) {
        (x.preventDefault(),
          console.log("THREE.WebGLRenderer: Context Lost."),
          (R = !0));
      }
      function dt() {
        (console.log("THREE.WebGLRenderer: Context Restored."), (R = !1));
        let x = ce.autoReset,
          U = vt.enabled,
          B = vt.autoUpdate,
          z = vt.needsUpdate,
          F = vt.type;
        (D(),
          (ce.autoReset = x),
          (vt.enabled = U),
          (vt.autoUpdate = B),
          (vt.needsUpdate = z),
          (vt.type = F));
      }
      function J(x) {
        console.error(
          "THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",
          x.statusMessage,
        );
      }
      function Z(x) {
        let U = x.target;
        (U.removeEventListener("dispose", Z), mt(U));
      }
      function mt(x) {
        (Dt(x), _t.remove(x));
      }
      function Dt(x) {
        let U = _t.get(x).programs;
        U !== void 0 &&
          (U.forEach(function (B) {
            X.releaseProgram(B);
          }),
          x.isShaderMaterial && X.releaseShaderCache(x));
      }
      this.renderBufferDirect = function (x, U, B, z, F, j) {
        U === null && (U = St);
        let at = F.isMesh && F.matrixWorld.determinant() < 0,
          pt = Eu(x, U, B, z, F);
        gt.setMaterial(z, at);
        let ut = B.index,
          At = 1;
        if (z.wireframe === !0) {
          if (((ut = _.getWireframeAttribute(B)), ut === void 0)) return;
          At = 2;
        }
        let It = B.drawRange,
          Et = B.attributes.position,
          Ht = It.start * At,
          $t = (It.start + It.count) * At;
        (j !== null &&
          ((Ht = Math.max(Ht, j.start * At)),
          ($t = Math.min($t, (j.start + j.count) * At))),
          ut !== null
            ? ((Ht = Math.max(Ht, 0)), ($t = Math.min($t, ut.count)))
            : Et != null &&
              ((Ht = Math.max(Ht, 0)), ($t = Math.min($t, Et.count))));
        let fe = $t - Ht;
        if (fe < 0 || fe === 1 / 0) return;
        ot.setup(F, z, pt, B, ut);
        let ie,
          Jt = lt;
        if (
          (ut !== null && ((ie = E.get(ut)), (Jt = Rt), Jt.setIndex(ie)),
          F.isMesh)
        )
          z.wireframe === !0
            ? (gt.setLineWidth(z.wireframeLinewidth * Ie()),
              Jt.setMode(A.LINES))
            : Jt.setMode(A.TRIANGLES);
        else if (F.isLine) {
          let Tt = z.linewidth;
          (Tt === void 0 && (Tt = 1),
            gt.setLineWidth(Tt * Ie()),
            F.isLineSegments
              ? Jt.setMode(A.LINES)
              : F.isLineLoop
                ? Jt.setMode(A.LINE_LOOP)
                : Jt.setMode(A.LINE_STRIP));
        } else
          F.isPoints
            ? Jt.setMode(A.POINTS)
            : F.isSprite && Jt.setMode(A.TRIANGLES);
        if (F.isBatchedMesh)
          if (F._multiDrawInstances !== null)
            (Ki(
              "THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.",
            ),
              Jt.renderMultiDrawInstances(
                F._multiDrawStarts,
                F._multiDrawCounts,
                F._multiDrawCount,
                F._multiDrawInstances,
              ));
          else if (Lt.get("WEBGL_multi_draw"))
            Jt.renderMultiDraw(
              F._multiDrawStarts,
              F._multiDrawCounts,
              F._multiDrawCount,
            );
          else {
            let Tt = F._multiDrawStarts,
              ue = F._multiDrawCounts,
              Gt = F._multiDrawCount,
              qe = ut ? E.get(ut).bytesPerElement : 1,
              Pi = _t.get(z).currentProgram.getUniforms();
            for (let Ye = 0; Ye < Gt; Ye++)
              (Pi.setValue(A, "_gl_DrawID", Ye),
                Jt.render(Tt[Ye] / qe, ue[Ye]));
          }
        else if (F.isInstancedMesh) Jt.renderInstances(Ht, fe, F.count);
        else if (B.isInstancedBufferGeometry) {
          let Tt = B._maxInstanceCount !== void 0 ? B._maxInstanceCount : 1 / 0,
            ue = Math.min(B.instanceCount, Tt);
          Jt.renderInstances(Ht, fe, ue);
        } else Jt.render(Ht, fe);
      };
      function te(x, U, B) {
        x.transparent === !0 && x.side === je && x.forceSinglePass === !1
          ? ((x.side = Ce),
            (x.needsUpdate = !0),
            dr(x, U, B),
            (x.side = Ln),
            (x.needsUpdate = !0),
            dr(x, U, B),
            (x.side = je))
          : dr(x, U, B);
      }
      ((this.compile = function (x, U, B = null) {
        (B === null && (B = x),
          (f = Mt.get(B)),
          f.init(U),
          b.push(f),
          B.traverseVisible(function (F) {
            F.isLight &&
              F.layers.test(U.layers) &&
              (f.pushLight(F), F.castShadow && f.pushShadow(F));
          }),
          x !== B &&
            x.traverseVisible(function (F) {
              F.isLight &&
                F.layers.test(U.layers) &&
                (f.pushLight(F), F.castShadow && f.pushShadow(F));
            }),
          f.setupLights());
        let z = new Set();
        return (
          x.traverse(function (F) {
            if (!(F.isMesh || F.isPoints || F.isLine || F.isSprite)) return;
            let j = F.material;
            if (j)
              if (Array.isArray(j))
                for (let at = 0; at < j.length; at++) {
                  let pt = j[at];
                  (te(pt, B, F), z.add(pt));
                }
              else (te(j, B, F), z.add(j));
          }),
          (f = b.pop()),
          z
        );
      }),
        (this.compileAsync = function (x, U, B = null) {
          let z = this.compile(x, U, B);
          return new Promise((F) => {
            function j() {
              if (
                (z.forEach(function (at) {
                  _t.get(at).currentProgram.isReady() && z.delete(at);
                }),
                z.size === 0)
              ) {
                F(x);
                return;
              }
              setTimeout(j, 10);
            }
            Lt.get("KHR_parallel_shader_compile") !== null
              ? j()
              : setTimeout(j, 10);
          });
        }));
      let Xt = null;
      function wn(x) {
        Xt && Xt(x);
      }
      function vn() {
        oi.stop();
      }
      function oc() {
        oi.start();
      }
      let oi = new Qh();
      (oi.setAnimationLoop(wn),
        typeof self < "u" && oi.setContext(self),
        (this.setAnimationLoop = function (x) {
          ((Xt = x),
            tt.setAnimationLoop(x),
            x === null ? oi.stop() : oi.start());
        }),
        tt.addEventListener("sessionstart", vn),
        tt.addEventListener("sessionend", oc),
        (this.render = function (x, U) {
          if (U !== void 0 && U.isCamera !== !0) {
            console.error(
              "THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.",
            );
            return;
          }
          if (R === !0) return;
          if (
            (x.matrixWorldAutoUpdate === !0 && x.updateMatrixWorld(),
            U.parent === null &&
              U.matrixWorldAutoUpdate === !0 &&
              U.updateMatrixWorld(),
            tt.enabled === !0 &&
              tt.isPresenting === !0 &&
              (tt.cameraAutoUpdate === !0 && tt.updateCamera(U),
              (U = tt.getCamera())),
            x.isScene === !0 && x.onBeforeRender(S, x, U, L),
            (f = Mt.get(x, b.length)),
            f.init(U),
            b.push(f),
            K.multiplyMatrices(U.projectionMatrix, U.matrixWorldInverse),
            ae.setFromProjectionMatrix(K, dn, U.reversedDepth),
            (Y = this.localClippingEnabled),
            (Wt = nt.init(this.clippingPlanes, Y)),
            (m = V.get(x, T.length)),
            m.init(),
            T.push(m),
            tt.enabled === !0 && tt.isPresenting === !0)
          ) {
            let j = S.xr.getDepthSensingMesh();
            j !== null && pa(j, U, -1 / 0, S.sortObjects);
          }
          (pa(x, U, 0, S.sortObjects),
            m.finish(),
            S.sortObjects === !0 && m.sort(rt, ht),
            (kt =
              tt.enabled === !1 ||
              tt.isPresenting === !1 ||
              tt.hasDepthSensing() === !1),
            kt && xt.addToRenderList(m, x),
            this.info.render.frame++,
            Wt === !0 && nt.beginShadows());
          let B = f.state.shadowsArray;
          (vt.render(B, x, U),
            Wt === !0 && nt.endShadows(),
            this.info.autoReset === !0 && this.info.reset());
          let z = m.opaque,
            F = m.transmissive;
          if ((f.setupLights(), U.isArrayCamera)) {
            let j = U.cameras;
            if (F.length > 0)
              for (let at = 0, pt = j.length; at < pt; at++) {
                let ut = j[at];
                lc(z, F, x, ut);
              }
            kt && xt.render(x);
            for (let at = 0, pt = j.length; at < pt; at++) {
              let ut = j[at];
              ac(m, x, ut, ut.viewport);
            }
          } else
            (F.length > 0 && lc(z, F, x, U), kt && xt.render(x), ac(m, x, U));
          (L !== null &&
            I === 0 &&
            (Nt.updateMultisampleRenderTarget(L),
            Nt.updateRenderTargetMipmap(L)),
            x.isScene === !0 && x.onAfterRender(S, x, U),
            ot.resetDefaultState(),
            (M = -1),
            (y = null),
            b.pop(),
            b.length > 0
              ? ((f = b[b.length - 1]),
                Wt === !0 &&
                  nt.setGlobalState(S.clippingPlanes, f.state.camera))
              : (f = null),
            T.pop(),
            T.length > 0 ? (m = T[T.length - 1]) : (m = null));
        }));
      function pa(x, U, B, z) {
        if (x.visible === !1) return;
        if (x.layers.test(U.layers)) {
          if (x.isGroup) B = x.renderOrder;
          else if (x.isLOD) x.autoUpdate === !0 && x.update(U);
          else if (x.isLight) (f.pushLight(x), x.castShadow && f.pushShadow(x));
          else if (x.isSprite) {
            if (!x.frustumCulled || ae.intersectsSprite(x)) {
              z && Pt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(K);
              let at = N.update(x),
                pt = x.material;
              pt.visible && m.push(x, at, pt, B, Pt.z, null);
            }
          } else if (
            (x.isMesh || x.isLine || x.isPoints) &&
            (!x.frustumCulled || ae.intersectsObject(x))
          ) {
            let at = N.update(x),
              pt = x.material;
            if (
              (z &&
                (x.boundingSphere !== void 0
                  ? (x.boundingSphere === null && x.computeBoundingSphere(),
                    Pt.copy(x.boundingSphere.center))
                  : (at.boundingSphere === null && at.computeBoundingSphere(),
                    Pt.copy(at.boundingSphere.center)),
                Pt.applyMatrix4(x.matrixWorld).applyMatrix4(K)),
              Array.isArray(pt))
            ) {
              let ut = at.groups;
              for (let At = 0, It = ut.length; At < It; At++) {
                let Et = ut[At],
                  Ht = pt[Et.materialIndex];
                Ht && Ht.visible && m.push(x, at, Ht, B, Pt.z, Et);
              }
            } else pt.visible && m.push(x, at, pt, B, Pt.z, null);
          }
        }
        let j = x.children;
        for (let at = 0, pt = j.length; at < pt; at++) pa(j[at], U, B, z);
      }
      function ac(x, U, B, z) {
        let F = x.opaque,
          j = x.transmissive,
          at = x.transparent;
        (f.setupLightsView(B),
          Wt === !0 && nt.setGlobalState(S.clippingPlanes, B),
          z && gt.viewport(P.copy(z)),
          F.length > 0 && ur(F, U, B),
          j.length > 0 && ur(j, U, B),
          at.length > 0 && ur(at, U, B),
          gt.buffers.depth.setTest(!0),
          gt.buffers.depth.setMask(!0),
          gt.buffers.color.setMask(!0),
          gt.setPolygonOffset(!1));
      }
      function lc(x, U, B, z) {
        if ((B.isScene === !0 ? B.overrideMaterial : null) !== null) return;
        f.state.transmissionRenderTarget[z.id] === void 0 &&
          (f.state.transmissionRenderTarget[z.id] = new Le(1, 1, {
            generateMipmaps: !0,
            type:
              Lt.has("EXT_color_buffer_half_float") ||
              Lt.has("EXT_color_buffer_float")
                ? en
                : tn,
            minFilter: bn,
            samples: 4,
            stencilBuffer: r,
            resolveDepthBuffer: !1,
            resolveStencilBuffer: !1,
            colorSpace: Vt.workingColorSpace,
          }));
        let j = f.state.transmissionRenderTarget[z.id],
          at = z.viewport || P;
        j.setSize(
          at.z * S.transmissionResolutionScale,
          at.w * S.transmissionResolutionScale,
        );
        let pt = S.getRenderTarget(),
          ut = S.getActiveCubeFace(),
          At = S.getActiveMipmapLevel();
        (S.setRenderTarget(j),
          S.getClearColor(G),
          (q = S.getClearAlpha()),
          q < 1 && S.setClearColor(16777215, 0.5),
          S.clear(),
          kt && xt.render(B));
        let It = S.toneMapping;
        S.toneMapping = pn;
        let Et = z.viewport;
        if (
          (z.viewport !== void 0 && (z.viewport = void 0),
          f.setupLightsView(z),
          Wt === !0 && nt.setGlobalState(S.clippingPlanes, z),
          ur(x, B, z),
          Nt.updateMultisampleRenderTarget(j),
          Nt.updateRenderTargetMipmap(j),
          Lt.has("WEBGL_multisampled_render_to_texture") === !1)
        ) {
          let Ht = !1;
          for (let $t = 0, fe = U.length; $t < fe; $t++) {
            let ie = U[$t],
              Jt = ie.object,
              Tt = ie.geometry,
              ue = ie.material,
              Gt = ie.group;
            if (ue.side === je && Jt.layers.test(z.layers)) {
              let qe = ue.side;
              ((ue.side = Ce),
                (ue.needsUpdate = !0),
                cc(Jt, B, z, Tt, ue, Gt),
                (ue.side = qe),
                (ue.needsUpdate = !0),
                (Ht = !0));
            }
          }
          Ht === !0 &&
            (Nt.updateMultisampleRenderTarget(j),
            Nt.updateRenderTargetMipmap(j));
        }
        (S.setRenderTarget(pt, ut, At),
          S.setClearColor(G, q),
          Et !== void 0 && (z.viewport = Et),
          (S.toneMapping = It));
      }
      function ur(x, U, B) {
        let z = U.isScene === !0 ? U.overrideMaterial : null;
        for (let F = 0, j = x.length; F < j; F++) {
          let at = x[F],
            pt = at.object,
            ut = at.geometry,
            At = at.group,
            It = at.material;
          (It.allowOverride === !0 && z !== null && (It = z),
            pt.layers.test(B.layers) && cc(pt, U, B, ut, It, At));
        }
      }
      function cc(x, U, B, z, F, j) {
        (x.onBeforeRender(S, U, B, z, F, j),
          x.modelViewMatrix.multiplyMatrices(
            B.matrixWorldInverse,
            x.matrixWorld,
          ),
          x.normalMatrix.getNormalMatrix(x.modelViewMatrix),
          F.onBeforeRender(S, U, B, z, x, j),
          F.transparent === !0 && F.side === je && F.forceSinglePass === !1
            ? ((F.side = Ce),
              (F.needsUpdate = !0),
              S.renderBufferDirect(B, U, z, F, x, j),
              (F.side = Ln),
              (F.needsUpdate = !0),
              S.renderBufferDirect(B, U, z, F, x, j),
              (F.side = je))
            : S.renderBufferDirect(B, U, z, F, x, j),
          x.onAfterRender(S, U, B, z, F, j));
      }
      function dr(x, U, B) {
        U.isScene !== !0 && (U = St);
        let z = _t.get(x),
          F = f.state.lights,
          j = f.state.shadowsArray,
          at = F.state.version,
          pt = X.getParameters(x, F.state, j, U, B),
          ut = X.getProgramCacheKey(pt),
          At = z.programs;
        ((z.environment = x.isMeshStandardMaterial ? U.environment : null),
          (z.fog = U.fog),
          (z.envMap = (x.isMeshStandardMaterial ? me : Ee).get(
            x.envMap || z.environment,
          )),
          (z.envMapRotation =
            z.environment !== null && x.envMap === null
              ? U.environmentRotation
              : x.envMapRotation),
          At === void 0 &&
            (x.addEventListener("dispose", Z),
            (At = new Map()),
            (z.programs = At)));
        let It = At.get(ut);
        if (It !== void 0) {
          if (z.currentProgram === It && z.lightsStateVersion === at)
            return (uc(x, pt), It);
        } else
          ((pt.uniforms = X.getUniforms(x)),
            x.onBeforeCompile(pt, S),
            (It = X.acquireProgram(pt, ut)),
            At.set(ut, It),
            (z.uniforms = pt.uniforms));
        let Et = z.uniforms;
        return (
          ((!x.isShaderMaterial && !x.isRawShaderMaterial) ||
            x.clipping === !0) &&
            (Et.clippingPlanes = nt.uniform),
          uc(x, pt),
          (z.needsLights = wu(x)),
          (z.lightsStateVersion = at),
          z.needsLights &&
            ((Et.ambientLightColor.value = F.state.ambient),
            (Et.lightProbe.value = F.state.probe),
            (Et.directionalLights.value = F.state.directional),
            (Et.directionalLightShadows.value = F.state.directionalShadow),
            (Et.spotLights.value = F.state.spot),
            (Et.spotLightShadows.value = F.state.spotShadow),
            (Et.rectAreaLights.value = F.state.rectArea),
            (Et.ltc_1.value = F.state.rectAreaLTC1),
            (Et.ltc_2.value = F.state.rectAreaLTC2),
            (Et.pointLights.value = F.state.point),
            (Et.pointLightShadows.value = F.state.pointShadow),
            (Et.hemisphereLights.value = F.state.hemi),
            (Et.directionalShadowMap.value = F.state.directionalShadowMap),
            (Et.directionalShadowMatrix.value =
              F.state.directionalShadowMatrix),
            (Et.spotShadowMap.value = F.state.spotShadowMap),
            (Et.spotLightMatrix.value = F.state.spotLightMatrix),
            (Et.spotLightMap.value = F.state.spotLightMap),
            (Et.pointShadowMap.value = F.state.pointShadowMap),
            (Et.pointShadowMatrix.value = F.state.pointShadowMatrix)),
          (z.currentProgram = It),
          (z.uniformsList = null),
          It
        );
      }
      function hc(x) {
        if (x.uniformsList === null) {
          let U = x.currentProgram.getUniforms();
          x.uniformsList = ms.seqWithValue(U.seq, x.uniforms);
        }
        return x.uniformsList;
      }
      function uc(x, U) {
        let B = _t.get(x);
        ((B.outputColorSpace = U.outputColorSpace),
          (B.batching = U.batching),
          (B.batchingColor = U.batchingColor),
          (B.instancing = U.instancing),
          (B.instancingColor = U.instancingColor),
          (B.instancingMorph = U.instancingMorph),
          (B.skinning = U.skinning),
          (B.morphTargets = U.morphTargets),
          (B.morphNormals = U.morphNormals),
          (B.morphColors = U.morphColors),
          (B.morphTargetsCount = U.morphTargetsCount),
          (B.numClippingPlanes = U.numClippingPlanes),
          (B.numIntersection = U.numClipIntersection),
          (B.vertexAlphas = U.vertexAlphas),
          (B.vertexTangents = U.vertexTangents),
          (B.toneMapping = U.toneMapping));
      }
      function Eu(x, U, B, z, F) {
        (U.isScene !== !0 && (U = St), Nt.resetTextureUnits());
        let j = U.fog,
          at = z.isMeshStandardMaterial ? U.environment : null,
          pt =
            L === null
              ? S.outputColorSpace
              : L.isXRRenderTarget === !0
                ? L.texture.colorSpace
                : mi,
          ut = (z.isMeshStandardMaterial ? me : Ee).get(z.envMap || at),
          At =
            z.vertexColors === !0 &&
            !!B.attributes.color &&
            B.attributes.color.itemSize === 4,
          It = !!B.attributes.tangent && (!!z.normalMap || z.anisotropy > 0),
          Et = !!B.morphAttributes.position,
          Ht = !!B.morphAttributes.normal,
          $t = !!B.morphAttributes.color,
          fe = pn;
        z.toneMapped &&
          (L === null || L.isXRRenderTarget === !0) &&
          (fe = S.toneMapping);
        let ie =
            B.morphAttributes.position ||
            B.morphAttributes.normal ||
            B.morphAttributes.color,
          Jt = ie !== void 0 ? ie.length : 0,
          Tt = _t.get(z),
          ue = f.state.lights;
        if (Wt === !0 && (Y === !0 || x !== y)) {
          let Ne = x === y && z.id === M;
          nt.setState(z, x, Ne);
        }
        let Gt = !1;
        z.version === Tt.__version
          ? ((Tt.needsLights && Tt.lightsStateVersion !== ue.state.version) ||
              Tt.outputColorSpace !== pt ||
              (F.isBatchedMesh && Tt.batching === !1) ||
              (!F.isBatchedMesh && Tt.batching === !0) ||
              (F.isBatchedMesh &&
                Tt.batchingColor === !0 &&
                F.colorTexture === null) ||
              (F.isBatchedMesh &&
                Tt.batchingColor === !1 &&
                F.colorTexture !== null) ||
              (F.isInstancedMesh && Tt.instancing === !1) ||
              (!F.isInstancedMesh && Tt.instancing === !0) ||
              (F.isSkinnedMesh && Tt.skinning === !1) ||
              (!F.isSkinnedMesh && Tt.skinning === !0) ||
              (F.isInstancedMesh &&
                Tt.instancingColor === !0 &&
                F.instanceColor === null) ||
              (F.isInstancedMesh &&
                Tt.instancingColor === !1 &&
                F.instanceColor !== null) ||
              (F.isInstancedMesh &&
                Tt.instancingMorph === !0 &&
                F.morphTexture === null) ||
              (F.isInstancedMesh &&
                Tt.instancingMorph === !1 &&
                F.morphTexture !== null) ||
              Tt.envMap !== ut ||
              (z.fog === !0 && Tt.fog !== j) ||
              (Tt.numClippingPlanes !== void 0 &&
                (Tt.numClippingPlanes !== nt.numPlanes ||
                  Tt.numIntersection !== nt.numIntersection)) ||
              Tt.vertexAlphas !== At ||
              Tt.vertexTangents !== It ||
              Tt.morphTargets !== Et ||
              Tt.morphNormals !== Ht ||
              Tt.morphColors !== $t ||
              Tt.toneMapping !== fe ||
              Tt.morphTargetsCount !== Jt) &&
            (Gt = !0)
          : ((Gt = !0), (Tt.__version = z.version));
        let qe = Tt.currentProgram;
        Gt === !0 && (qe = dr(z, U, F));
        let Pi = !1,
          Ye = !1,
          bs = !1,
          de = qe.getUniforms(),
          sn = Tt.uniforms;
        if (
          (gt.useProgram(qe.program) && ((Pi = !0), (Ye = !0), (bs = !0)),
          z.id !== M && ((M = z.id), (Ye = !0)),
          Pi || y !== x)
        ) {
          (gt.buffers.depth.getReversed() &&
            x.reversedDepth !== !0 &&
            ((x._reversedDepth = !0), x.updateProjectionMatrix()),
            de.setValue(A, "projectionMatrix", x.projectionMatrix),
            de.setValue(A, "viewMatrix", x.matrixWorldInverse));
          let ke = de.map.cameraPosition;
          (ke !== void 0 &&
            ke.setValue(A, ft.setFromMatrixPosition(x.matrixWorld)),
            Ct.logarithmicDepthBuffer &&
              de.setValue(
                A,
                "logDepthBufFC",
                2 / (Math.log(x.far + 1) / Math.LN2),
              ),
            (z.isMeshPhongMaterial ||
              z.isMeshToonMaterial ||
              z.isMeshLambertMaterial ||
              z.isMeshBasicMaterial ||
              z.isMeshStandardMaterial ||
              z.isShaderMaterial) &&
              de.setValue(A, "isOrthographic", x.isOrthographicCamera === !0),
            y !== x && ((y = x), (Ye = !0), (bs = !0)));
        }
        if (F.isSkinnedMesh) {
          (de.setOptional(A, F, "bindMatrix"),
            de.setOptional(A, F, "bindMatrixInverse"));
          let Ne = F.skeleton;
          Ne &&
            (Ne.boneTexture === null && Ne.computeBoneTexture(),
            de.setValue(A, "boneTexture", Ne.boneTexture, Nt));
        }
        F.isBatchedMesh &&
          (de.setOptional(A, F, "batchingTexture"),
          de.setValue(A, "batchingTexture", F._matricesTexture, Nt),
          de.setOptional(A, F, "batchingIdTexture"),
          de.setValue(A, "batchingIdTexture", F._indirectTexture, Nt),
          de.setOptional(A, F, "batchingColorTexture"),
          F._colorsTexture !== null &&
            de.setValue(A, "batchingColorTexture", F._colorsTexture, Nt));
        let rn = B.morphAttributes;
        if (
          ((rn.position !== void 0 ||
            rn.normal !== void 0 ||
            rn.color !== void 0) &&
            Q.update(F, B, qe),
          (Ye || Tt.receiveShadow !== F.receiveShadow) &&
            ((Tt.receiveShadow = F.receiveShadow),
            de.setValue(A, "receiveShadow", F.receiveShadow)),
          z.isMeshGouraudMaterial &&
            z.envMap !== null &&
            ((sn.envMap.value = ut),
            (sn.flipEnvMap.value =
              ut.isCubeTexture && ut.isRenderTargetTexture === !1 ? -1 : 1)),
          z.isMeshStandardMaterial &&
            z.envMap === null &&
            U.environment !== null &&
            (sn.envMapIntensity.value = U.environmentIntensity),
          Ye &&
            (de.setValue(A, "toneMappingExposure", S.toneMappingExposure),
            Tt.needsLights && Tu(sn, bs),
            j && z.fog === !0 && $.refreshFogUniforms(sn, j),
            $.refreshMaterialUniforms(
              sn,
              z,
              k,
              et,
              f.state.transmissionRenderTarget[x.id],
            ),
            ms.upload(A, hc(Tt), sn, Nt)),
          z.isShaderMaterial &&
            z.uniformsNeedUpdate === !0 &&
            (ms.upload(A, hc(Tt), sn, Nt), (z.uniformsNeedUpdate = !1)),
          z.isSpriteMaterial && de.setValue(A, "center", F.center),
          de.setValue(A, "modelViewMatrix", F.modelViewMatrix),
          de.setValue(A, "normalMatrix", F.normalMatrix),
          de.setValue(A, "modelMatrix", F.matrixWorld),
          z.isShaderMaterial || z.isRawShaderMaterial)
        ) {
          let Ne = z.uniformsGroups;
          for (let ke = 0, ma = Ne.length; ke < ma; ke++) {
            let ai = Ne[ke];
            (Ft.update(ai, qe), Ft.bind(ai, qe));
          }
        }
        return qe;
      }
      function Tu(x, U) {
        ((x.ambientLightColor.needsUpdate = U),
          (x.lightProbe.needsUpdate = U),
          (x.directionalLights.needsUpdate = U),
          (x.directionalLightShadows.needsUpdate = U),
          (x.pointLights.needsUpdate = U),
          (x.pointLightShadows.needsUpdate = U),
          (x.spotLights.needsUpdate = U),
          (x.spotLightShadows.needsUpdate = U),
          (x.rectAreaLights.needsUpdate = U),
          (x.hemisphereLights.needsUpdate = U));
      }
      function wu(x) {
        return (
          x.isMeshLambertMaterial ||
          x.isMeshToonMaterial ||
          x.isMeshPhongMaterial ||
          x.isMeshStandardMaterial ||
          x.isShadowMaterial ||
          (x.isShaderMaterial && x.lights === !0)
        );
      }
      ((this.getActiveCubeFace = function () {
        return w;
      }),
        (this.getActiveMipmapLevel = function () {
          return I;
        }),
        (this.getRenderTarget = function () {
          return L;
        }),
        (this.setRenderTargetTextures = function (x, U, B) {
          let z = _t.get(x);
          ((z.__autoAllocateDepthBuffer = x.resolveDepthBuffer === !1),
            z.__autoAllocateDepthBuffer === !1 && (z.__useRenderToTexture = !1),
            (_t.get(x.texture).__webglTexture = U),
            (_t.get(x.depthTexture).__webglTexture = z.__autoAllocateDepthBuffer
              ? void 0
              : B),
            (z.__hasExternalTextures = !0));
        }),
        (this.setRenderTargetFramebuffer = function (x, U) {
          let B = _t.get(x);
          ((B.__webglFramebuffer = U),
            (B.__useDefaultFramebuffer = U === void 0));
        }));
      let Au = A.createFramebuffer();
      ((this.setRenderTarget = function (x, U = 0, B = 0) {
        ((L = x), (w = U), (I = B));
        let z = !0,
          F = null,
          j = !1,
          at = !1;
        if (x) {
          let ut = _t.get(x);
          if (ut.__useDefaultFramebuffer !== void 0)
            (gt.bindFramebuffer(A.FRAMEBUFFER, null), (z = !1));
          else if (ut.__webglFramebuffer === void 0) Nt.setupRenderTarget(x);
          else if (ut.__hasExternalTextures)
            Nt.rebindTextures(
              x,
              _t.get(x.texture).__webglTexture,
              _t.get(x.depthTexture).__webglTexture,
            );
          else if (x.depthBuffer) {
            let Et = x.depthTexture;
            if (ut.__boundDepthTexture !== Et) {
              if (
                Et !== null &&
                _t.has(Et) &&
                (x.width !== Et.image.width || x.height !== Et.image.height)
              )
                throw new Error(
                  "WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.",
                );
              Nt.setupDepthRenderbuffer(x);
            }
          }
          let At = x.texture;
          (At.isData3DTexture ||
            At.isDataArrayTexture ||
            At.isCompressedArrayTexture) &&
            (at = !0);
          let It = _t.get(x).__webglFramebuffer;
          (x.isWebGLCubeRenderTarget
            ? (Array.isArray(It[U]) ? (F = It[U][B]) : (F = It[U]), (j = !0))
            : x.samples > 0 && Nt.useMultisampledRTT(x) === !1
              ? (F = _t.get(x).__webglMultisampledFramebuffer)
              : Array.isArray(It)
                ? (F = It[B])
                : (F = It),
            P.copy(x.viewport),
            O.copy(x.scissor),
            (H = x.scissorTest));
        } else
          (P.copy(bt).multiplyScalar(k).floor(),
            O.copy(zt).multiplyScalar(k).floor(),
            (H = Qt));
        if (
          (B !== 0 && (F = Au),
          gt.bindFramebuffer(A.FRAMEBUFFER, F) && z && gt.drawBuffers(x, F),
          gt.viewport(P),
          gt.scissor(O),
          gt.setScissorTest(H),
          j)
        ) {
          let ut = _t.get(x.texture);
          A.framebufferTexture2D(
            A.FRAMEBUFFER,
            A.COLOR_ATTACHMENT0,
            A.TEXTURE_CUBE_MAP_POSITIVE_X + U,
            ut.__webglTexture,
            B,
          );
        } else if (at) {
          let ut = U;
          for (let At = 0; At < x.textures.length; At++) {
            let It = _t.get(x.textures[At]);
            A.framebufferTextureLayer(
              A.FRAMEBUFFER,
              A.COLOR_ATTACHMENT0 + At,
              It.__webglTexture,
              B,
              ut,
            );
          }
        } else if (x !== null && B !== 0) {
          let ut = _t.get(x.texture);
          A.framebufferTexture2D(
            A.FRAMEBUFFER,
            A.COLOR_ATTACHMENT0,
            A.TEXTURE_2D,
            ut.__webglTexture,
            B,
          );
        }
        M = -1;
      }),
        (this.readRenderTargetPixels = function (x, U, B, z, F, j, at, pt = 0) {
          if (!(x && x.isWebGLRenderTarget)) {
            console.error(
              "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
            );
            return;
          }
          let ut = _t.get(x).__webglFramebuffer;
          if (
            (x.isWebGLCubeRenderTarget && at !== void 0 && (ut = ut[at]), ut)
          ) {
            gt.bindFramebuffer(A.FRAMEBUFFER, ut);
            try {
              let At = x.textures[pt],
                It = At.format,
                Et = At.type;
              if (!Ct.textureFormatReadable(It)) {
                console.error(
                  "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
                );
                return;
              }
              if (!Ct.textureTypeReadable(Et)) {
                console.error(
                  "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
                return;
              }
              U >= 0 &&
                U <= x.width - z &&
                B >= 0 &&
                B <= x.height - F &&
                (x.textures.length > 1 &&
                  A.readBuffer(A.COLOR_ATTACHMENT0 + pt),
                A.readPixels(U, B, z, F, yt.convert(It), yt.convert(Et), j));
            } finally {
              let At = L !== null ? _t.get(L).__webglFramebuffer : null;
              gt.bindFramebuffer(A.FRAMEBUFFER, At);
            }
          }
        }),
        (this.readRenderTargetPixelsAsync = async function (
          x,
          U,
          B,
          z,
          F,
          j,
          at,
          pt = 0,
        ) {
          if (!(x && x.isWebGLRenderTarget))
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
            );
          let ut = _t.get(x).__webglFramebuffer;
          if ((x.isWebGLCubeRenderTarget && at !== void 0 && (ut = ut[at]), ut))
            if (U >= 0 && U <= x.width - z && B >= 0 && B <= x.height - F) {
              gt.bindFramebuffer(A.FRAMEBUFFER, ut);
              let At = x.textures[pt],
                It = At.format,
                Et = At.type;
              if (!Ct.textureFormatReadable(It))
                throw new Error(
                  "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
                );
              if (!Ct.textureTypeReadable(Et))
                throw new Error(
                  "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
                );
              let Ht = A.createBuffer();
              (A.bindBuffer(A.PIXEL_PACK_BUFFER, Ht),
                A.bufferData(A.PIXEL_PACK_BUFFER, j.byteLength, A.STREAM_READ),
                x.textures.length > 1 && A.readBuffer(A.COLOR_ATTACHMENT0 + pt),
                A.readPixels(U, B, z, F, yt.convert(It), yt.convert(Et), 0));
              let $t = L !== null ? _t.get(L).__webglFramebuffer : null;
              gt.bindFramebuffer(A.FRAMEBUFFER, $t);
              let fe = A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE, 0);
              return (
                A.flush(),
                await Ah(A, fe, 4),
                A.bindBuffer(A.PIXEL_PACK_BUFFER, Ht),
                A.getBufferSubData(A.PIXEL_PACK_BUFFER, 0, j),
                A.deleteBuffer(Ht),
                A.deleteSync(fe),
                j
              );
            } else
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
              );
        }),
        (this.copyFramebufferToTexture = function (x, U = null, B = 0) {
          let z = Math.pow(2, -B),
            F = Math.floor(x.image.width * z),
            j = Math.floor(x.image.height * z),
            at = U !== null ? U.x : 0,
            pt = U !== null ? U.y : 0;
          (Nt.setTexture2D(x, 0),
            A.copyTexSubImage2D(A.TEXTURE_2D, B, 0, 0, at, pt, F, j),
            gt.unbindTexture());
        }));
      let Ru = A.createFramebuffer(),
        Cu = A.createFramebuffer();
      ((this.copyTextureToTexture = function (
        x,
        U,
        B = null,
        z = null,
        F = 0,
        j = null,
      ) {
        j === null &&
          (F !== 0
            ? (Ki(
                "WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.",
              ),
              (j = F),
              (F = 0))
            : (j = 0));
        let at,
          pt,
          ut,
          At,
          It,
          Et,
          Ht,
          $t,
          fe,
          ie = x.isCompressedTexture ? x.mipmaps[j] : x.image;
        if (B !== null)
          ((at = B.max.x - B.min.x),
            (pt = B.max.y - B.min.y),
            (ut = B.isBox3 ? B.max.z - B.min.z : 1),
            (At = B.min.x),
            (It = B.min.y),
            (Et = B.isBox3 ? B.min.z : 0));
        else {
          let rn = Math.pow(2, -F);
          ((at = Math.floor(ie.width * rn)),
            (pt = Math.floor(ie.height * rn)),
            x.isDataArrayTexture
              ? (ut = ie.depth)
              : x.isData3DTexture
                ? (ut = Math.floor(ie.depth * rn))
                : (ut = 1),
            (At = 0),
            (It = 0),
            (Et = 0));
        }
        z !== null
          ? ((Ht = z.x), ($t = z.y), (fe = z.z))
          : ((Ht = 0), ($t = 0), (fe = 0));
        let Jt = yt.convert(U.format),
          Tt = yt.convert(U.type),
          ue;
        (U.isData3DTexture
          ? (Nt.setTexture3D(U, 0), (ue = A.TEXTURE_3D))
          : U.isDataArrayTexture || U.isCompressedArrayTexture
            ? (Nt.setTexture2DArray(U, 0), (ue = A.TEXTURE_2D_ARRAY))
            : (Nt.setTexture2D(U, 0), (ue = A.TEXTURE_2D)),
          A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL, U.flipY),
          A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL, U.premultiplyAlpha),
          A.pixelStorei(A.UNPACK_ALIGNMENT, U.unpackAlignment));
        let Gt = A.getParameter(A.UNPACK_ROW_LENGTH),
          qe = A.getParameter(A.UNPACK_IMAGE_HEIGHT),
          Pi = A.getParameter(A.UNPACK_SKIP_PIXELS),
          Ye = A.getParameter(A.UNPACK_SKIP_ROWS),
          bs = A.getParameter(A.UNPACK_SKIP_IMAGES);
        (A.pixelStorei(A.UNPACK_ROW_LENGTH, ie.width),
          A.pixelStorei(A.UNPACK_IMAGE_HEIGHT, ie.height),
          A.pixelStorei(A.UNPACK_SKIP_PIXELS, At),
          A.pixelStorei(A.UNPACK_SKIP_ROWS, It),
          A.pixelStorei(A.UNPACK_SKIP_IMAGES, Et));
        let de = x.isDataArrayTexture || x.isData3DTexture,
          sn = U.isDataArrayTexture || U.isData3DTexture;
        if (x.isDepthTexture) {
          let rn = _t.get(x),
            Ne = _t.get(U),
            ke = _t.get(rn.__renderTarget),
            ma = _t.get(Ne.__renderTarget);
          (gt.bindFramebuffer(A.READ_FRAMEBUFFER, ke.__webglFramebuffer),
            gt.bindFramebuffer(A.DRAW_FRAMEBUFFER, ma.__webglFramebuffer));
          for (let ai = 0; ai < ut; ai++)
            (de &&
              (A.framebufferTextureLayer(
                A.READ_FRAMEBUFFER,
                A.COLOR_ATTACHMENT0,
                _t.get(x).__webglTexture,
                F,
                Et + ai,
              ),
              A.framebufferTextureLayer(
                A.DRAW_FRAMEBUFFER,
                A.COLOR_ATTACHMENT0,
                _t.get(U).__webglTexture,
                j,
                fe + ai,
              )),
              A.blitFramebuffer(
                At,
                It,
                at,
                pt,
                Ht,
                $t,
                at,
                pt,
                A.DEPTH_BUFFER_BIT,
                A.NEAREST,
              ));
          (gt.bindFramebuffer(A.READ_FRAMEBUFFER, null),
            gt.bindFramebuffer(A.DRAW_FRAMEBUFFER, null));
        } else if (F !== 0 || x.isRenderTargetTexture || _t.has(x)) {
          let rn = _t.get(x),
            Ne = _t.get(U);
          (gt.bindFramebuffer(A.READ_FRAMEBUFFER, Ru),
            gt.bindFramebuffer(A.DRAW_FRAMEBUFFER, Cu));
          for (let ke = 0; ke < ut; ke++)
            (de
              ? A.framebufferTextureLayer(
                  A.READ_FRAMEBUFFER,
                  A.COLOR_ATTACHMENT0,
                  rn.__webglTexture,
                  F,
                  Et + ke,
                )
              : A.framebufferTexture2D(
                  A.READ_FRAMEBUFFER,
                  A.COLOR_ATTACHMENT0,
                  A.TEXTURE_2D,
                  rn.__webglTexture,
                  F,
                ),
              sn
                ? A.framebufferTextureLayer(
                    A.DRAW_FRAMEBUFFER,
                    A.COLOR_ATTACHMENT0,
                    Ne.__webglTexture,
                    j,
                    fe + ke,
                  )
                : A.framebufferTexture2D(
                    A.DRAW_FRAMEBUFFER,
                    A.COLOR_ATTACHMENT0,
                    A.TEXTURE_2D,
                    Ne.__webglTexture,
                    j,
                  ),
              F !== 0
                ? A.blitFramebuffer(
                    At,
                    It,
                    at,
                    pt,
                    Ht,
                    $t,
                    at,
                    pt,
                    A.COLOR_BUFFER_BIT,
                    A.NEAREST,
                  )
                : sn
                  ? A.copyTexSubImage3D(ue, j, Ht, $t, fe + ke, At, It, at, pt)
                  : A.copyTexSubImage2D(ue, j, Ht, $t, At, It, at, pt));
          (gt.bindFramebuffer(A.READ_FRAMEBUFFER, null),
            gt.bindFramebuffer(A.DRAW_FRAMEBUFFER, null));
        } else
          sn
            ? x.isDataTexture || x.isData3DTexture
              ? A.texSubImage3D(ue, j, Ht, $t, fe, at, pt, ut, Jt, Tt, ie.data)
              : U.isCompressedArrayTexture
                ? A.compressedTexSubImage3D(
                    ue,
                    j,
                    Ht,
                    $t,
                    fe,
                    at,
                    pt,
                    ut,
                    Jt,
                    ie.data,
                  )
                : A.texSubImage3D(ue, j, Ht, $t, fe, at, pt, ut, Jt, Tt, ie)
            : x.isDataTexture
              ? A.texSubImage2D(
                  A.TEXTURE_2D,
                  j,
                  Ht,
                  $t,
                  at,
                  pt,
                  Jt,
                  Tt,
                  ie.data,
                )
              : x.isCompressedTexture
                ? A.compressedTexSubImage2D(
                    A.TEXTURE_2D,
                    j,
                    Ht,
                    $t,
                    ie.width,
                    ie.height,
                    Jt,
                    ie.data,
                  )
                : A.texSubImage2D(A.TEXTURE_2D, j, Ht, $t, at, pt, Jt, Tt, ie);
        (A.pixelStorei(A.UNPACK_ROW_LENGTH, Gt),
          A.pixelStorei(A.UNPACK_IMAGE_HEIGHT, qe),
          A.pixelStorei(A.UNPACK_SKIP_PIXELS, Pi),
          A.pixelStorei(A.UNPACK_SKIP_ROWS, Ye),
          A.pixelStorei(A.UNPACK_SKIP_IMAGES, bs),
          j === 0 && U.generateMipmaps && A.generateMipmap(ue),
          gt.unbindTexture());
      }),
        (this.initRenderTarget = function (x) {
          _t.get(x).__webglFramebuffer === void 0 && Nt.setupRenderTarget(x);
        }),
        (this.initTexture = function (x) {
          (x.isCubeTexture
            ? Nt.setTextureCube(x, 0)
            : x.isData3DTexture
              ? Nt.setTexture3D(x, 0)
              : x.isDataArrayTexture || x.isCompressedArrayTexture
                ? Nt.setTexture2DArray(x, 0)
                : Nt.setTexture2D(x, 0),
            gt.unbindTexture());
        }),
        (this.resetState = function () {
          ((w = 0), (I = 0), (L = null), gt.reset(), ot.reset());
        }),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(
            new CustomEvent("observe", { detail: this }),
          ));
    }
    get coordinateSystem() {
      return dn;
    }
    get outputColorSpace() {
      return this._outputColorSpace;
    }
    set outputColorSpace(t) {
      this._outputColorSpace = t;
      let e = this.getContext();
      ((e.drawingBufferColorSpace = Vt._getDrawingBufferColorSpace(t)),
        (e.unpackColorSpace = Vt._getUnpackColorSpace()));
    }
  };
  function ru(i, t = !1) {
    let e = i[0].index !== null,
      n = new Set(Object.keys(i[0].attributes)),
      s = new Set(Object.keys(i[0].morphAttributes)),
      r = {},
      o = {},
      a = i[0].morphTargetsRelative,
      l = new ge(),
      c = 0;
    for (let h = 0; h < i.length; ++h) {
      let u = i[h],
        d = 0;
      if (e !== (u.index !== null))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
          ),
          null
        );
      for (let p in u.attributes) {
        if (!n.has(p))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                h +
                '. All geometries must have compatible attributes; make sure "' +
                p +
                '" attribute exists among all geometries, or in none of them.',
            ),
            null
          );
        (r[p] === void 0 && (r[p] = []), r[p].push(u.attributes[p]), d++);
      }
      if (d !== n.size)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ". Make sure all geometries have the same number of attributes.",
          ),
          null
        );
      if (a !== u.morphTargetsRelative)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ". .morphTargetsRelative must be consistent throughout all geometries.",
          ),
          null
        );
      for (let p in u.morphAttributes) {
        if (!s.has(p))
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                h +
                ".  .morphAttributes must be consistent throughout all geometries.",
            ),
            null
          );
        (o[p] === void 0 && (o[p] = []), o[p].push(u.morphAttributes[p]));
      }
      if (t) {
        let p;
        if (e) p = u.index.count;
        else if (u.attributes.position !== void 0)
          p = u.attributes.position.count;
        else
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
                h +
                ". The geometry must have either an index or a position attribute",
            ),
            null
          );
        (l.addGroup(c, p, h), (c += p));
      }
    }
    if (e) {
      let h = 0,
        u = [];
      for (let d = 0; d < i.length; ++d) {
        let p = i[d].index;
        for (let g = 0; g < p.count; ++g) u.push(p.getX(g) + h);
        h += i[d].attributes.position.count;
      }
      l.setIndex(u);
    }
    for (let h in r) {
      let u = su(r[h]);
      if (!u)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
              h +
              " attribute.",
          ),
          null
        );
      l.setAttribute(h, u);
    }
    for (let h in o) {
      let u = o[h][0].length;
      if (u === 0) break;
      ((l.morphAttributes = l.morphAttributes || {}),
        (l.morphAttributes[h] = []));
      for (let d = 0; d < u; ++d) {
        let p = [];
        for (let v = 0; v < o[h].length; ++v) p.push(o[h][v][d]);
        let g = su(p);
        if (!g)
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
                h +
                " morphAttribute.",
            ),
            null
          );
        l.morphAttributes[h].push(g);
      }
    }
    return l;
  }
  function su(i) {
    let t,
      e,
      n,
      s = -1,
      r = 0;
    for (let c = 0; c < i.length; ++c) {
      let h = i[c];
      if (
        (t === void 0 && (t = h.array.constructor), t !== h.array.constructor)
      )
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
          ),
          null
        );
      if ((e === void 0 && (e = h.itemSize), e !== h.itemSize))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
          ),
          null
        );
      if ((n === void 0 && (n = h.normalized), n !== h.normalized))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
          ),
          null
        );
      if ((s === -1 && (s = h.gpuType), s !== h.gpuType))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
          ),
          null
        );
      r += h.count * e;
    }
    let o = new t(r),
      a = new pe(o, e, n),
      l = 0;
    for (let c = 0; c < i.length; ++c) {
      let h = i[c];
      if (h.isInterleavedBufferAttribute) {
        let u = l / e;
        for (let d = 0, p = h.count; d < p; d++)
          for (let g = 0; g < e; g++) {
            let v = h.getComponent(d, g);
            a.setComponent(d + u, g, v);
          }
      } else o.set(h.array, l);
      l += h.count * e;
    }
    return (s !== void 0 && (a.gpuType = s), a);
  }
  var mn = class {
      constructor() {
        ((this.isPass = !0),
          (this.enabled = !0),
          (this.needsSwap = !0),
          (this.clear = !1),
          (this.renderToScreen = !1));
      }
      setSize() {}
      render() {
        console.error(
          "THREE.Pass: .render() must be implemented in derived pass.",
        );
      }
      dispose() {}
    },
    o0 = new Bn(-1, 1, 1, -1, 0, 1),
    Dl = class extends ge {
      constructor() {
        (super(),
          this.setAttribute(
            "position",
            new ee([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3),
          ),
          this.setAttribute("uv", new ee([0, 2, 0, 0, 2, 0], 2)));
      }
    },
    a0 = new Dl(),
    vs = class {
      constructor(t) {
        this._mesh = new re(a0, t);
      }
      dispose() {
        this._mesh.geometry.dispose();
      }
      render(t) {
        t.render(this._mesh, o0);
      }
      get material() {
        return this._mesh.material;
      }
      set material(t) {
        this._mesh.material = t;
      }
    };
  var ou = { type: "change" },
    Ul = { type: "start" },
    lu = { type: "end" },
    ta = new Zn(),
    au = new an(),
    l0 = Math.cos(70 * ds.DEG2RAD),
    be = new C(),
    Xe = 2 * Math.PI,
    Kt = {
      NONE: -1,
      ROTATE: 0,
      DOLLY: 1,
      PAN: 2,
      TOUCH_ROTATE: 3,
      TOUCH_PAN: 4,
      TOUCH_DOLLY_PAN: 5,
      TOUCH_DOLLY_ROTATE: 6,
    },
    Ll = 1e-6,
    ea = class extends js {
      constructor(t, e = null) {
        (super(t, e),
          (this.state = Kt.NONE),
          (this.target = new C()),
          (this.cursor = new C()),
          (this.minDistance = 0),
          (this.maxDistance = 1 / 0),
          (this.minZoom = 0),
          (this.maxZoom = 1 / 0),
          (this.minTargetRadius = 0),
          (this.maxTargetRadius = 1 / 0),
          (this.minPolarAngle = 0),
          (this.maxPolarAngle = Math.PI),
          (this.minAzimuthAngle = -1 / 0),
          (this.maxAzimuthAngle = 1 / 0),
          (this.enableDamping = !1),
          (this.dampingFactor = 0.05),
          (this.enableZoom = !0),
          (this.zoomSpeed = 1),
          (this.enableRotate = !0),
          (this.rotateSpeed = 1),
          (this.keyRotateSpeed = 1),
          (this.enablePan = !0),
          (this.panSpeed = 1),
          (this.screenSpacePanning = !0),
          (this.keyPanSpeed = 7),
          (this.zoomToCursor = !1),
          (this.autoRotate = !1),
          (this.autoRotateSpeed = 2),
          (this.keys = {
            LEFT: "ArrowLeft",
            UP: "ArrowUp",
            RIGHT: "ArrowRight",
            BOTTOM: "ArrowDown",
          }),
          (this.mouseButtons = {
            LEFT: Qn.ROTATE,
            MIDDLE: Qn.DOLLY,
            RIGHT: Qn.PAN,
          }),
          (this.touches = { ONE: ti.ROTATE, TWO: ti.DOLLY_PAN }),
          (this.target0 = this.target.clone()),
          (this.position0 = this.object.position.clone()),
          (this.zoom0 = this.object.zoom),
          (this._domElementKeyEvents = null),
          (this._lastPosition = new C()),
          (this._lastQuaternion = new Ve()),
          (this._lastTargetPosition = new C()),
          (this._quat = new Ve().setFromUnitVectors(t.up, new C(0, 1, 0))),
          (this._quatInverse = this._quat.clone().invert()),
          (this._spherical = new as()),
          (this._sphericalDelta = new as()),
          (this._scale = 1),
          (this._panOffset = new C()),
          (this._rotateStart = new ct()),
          (this._rotateEnd = new ct()),
          (this._rotateDelta = new ct()),
          (this._panStart = new ct()),
          (this._panEnd = new ct()),
          (this._panDelta = new ct()),
          (this._dollyStart = new ct()),
          (this._dollyEnd = new ct()),
          (this._dollyDelta = new ct()),
          (this._dollyDirection = new C()),
          (this._mouse = new ct()),
          (this._performCursorZoom = !1),
          (this._pointers = []),
          (this._pointerPositions = {}),
          (this._controlActive = !1),
          (this._onPointerMove = h0.bind(this)),
          (this._onPointerDown = c0.bind(this)),
          (this._onPointerUp = u0.bind(this)),
          (this._onContextMenu = v0.bind(this)),
          (this._onMouseWheel = p0.bind(this)),
          (this._onKeyDown = m0.bind(this)),
          (this._onTouchStart = g0.bind(this)),
          (this._onTouchMove = _0.bind(this)),
          (this._onMouseDown = d0.bind(this)),
          (this._onMouseMove = f0.bind(this)),
          (this._interceptControlDown = x0.bind(this)),
          (this._interceptControlUp = y0.bind(this)),
          this.domElement !== null && this.connect(this.domElement),
          this.update());
      }
      connect(t) {
        (super.connect(t),
          this.domElement.addEventListener("pointerdown", this._onPointerDown),
          this.domElement.addEventListener("pointercancel", this._onPointerUp),
          this.domElement.addEventListener("contextmenu", this._onContextMenu),
          this.domElement.addEventListener("wheel", this._onMouseWheel, {
            passive: !1,
          }),
          this.domElement
            .getRootNode()
            .addEventListener("keydown", this._interceptControlDown, {
              passive: !0,
              capture: !0,
            }),
          (this.domElement.style.touchAction = "none"));
      }
      disconnect() {
        (this.domElement.removeEventListener(
          "pointerdown",
          this._onPointerDown,
        ),
          this.domElement.removeEventListener(
            "pointermove",
            this._onPointerMove,
          ),
          this.domElement.removeEventListener("pointerup", this._onPointerUp),
          this.domElement.removeEventListener(
            "pointercancel",
            this._onPointerUp,
          ),
          this.domElement.removeEventListener("wheel", this._onMouseWheel),
          this.domElement.removeEventListener(
            "contextmenu",
            this._onContextMenu,
          ),
          this.stopListenToKeyEvents(),
          this.domElement
            .getRootNode()
            .removeEventListener("keydown", this._interceptControlDown, {
              capture: !0,
            }),
          (this.domElement.style.touchAction = "auto"));
      }
      dispose() {
        this.disconnect();
      }
      getPolarAngle() {
        return this._spherical.phi;
      }
      getAzimuthalAngle() {
        return this._spherical.theta;
      }
      getDistance() {
        return this.object.position.distanceTo(this.target);
      }
      listenToKeyEvents(t) {
        (t.addEventListener("keydown", this._onKeyDown),
          (this._domElementKeyEvents = t));
      }
      stopListenToKeyEvents() {
        this._domElementKeyEvents !== null &&
          (this._domElementKeyEvents.removeEventListener(
            "keydown",
            this._onKeyDown,
          ),
          (this._domElementKeyEvents = null));
      }
      saveState() {
        (this.target0.copy(this.target),
          this.position0.copy(this.object.position),
          (this.zoom0 = this.object.zoom));
      }
      reset() {
        (this.target.copy(this.target0),
          this.object.position.copy(this.position0),
          (this.object.zoom = this.zoom0),
          this.object.updateProjectionMatrix(),
          this.dispatchEvent(ou),
          this.update(),
          (this.state = Kt.NONE));
      }
      update(t = null) {
        let e = this.object.position;
        (be.copy(e).sub(this.target),
          be.applyQuaternion(this._quat),
          this._spherical.setFromVector3(be),
          this.autoRotate &&
            this.state === Kt.NONE &&
            this._rotateLeft(this._getAutoRotationAngle(t)),
          this.enableDamping
            ? ((this._spherical.theta +=
                this._sphericalDelta.theta * this.dampingFactor),
              (this._spherical.phi +=
                this._sphericalDelta.phi * this.dampingFactor))
            : ((this._spherical.theta += this._sphericalDelta.theta),
              (this._spherical.phi += this._sphericalDelta.phi)));
        let n = this.minAzimuthAngle,
          s = this.maxAzimuthAngle;
        (isFinite(n) &&
          isFinite(s) &&
          (n < -Math.PI ? (n += Xe) : n > Math.PI && (n -= Xe),
          s < -Math.PI ? (s += Xe) : s > Math.PI && (s -= Xe),
          n <= s
            ? (this._spherical.theta = Math.max(
                n,
                Math.min(s, this._spherical.theta),
              ))
            : (this._spherical.theta =
                this._spherical.theta > (n + s) / 2
                  ? Math.max(n, this._spherical.theta)
                  : Math.min(s, this._spherical.theta))),
          (this._spherical.phi = Math.max(
            this.minPolarAngle,
            Math.min(this.maxPolarAngle, this._spherical.phi),
          )),
          this._spherical.makeSafe(),
          this.enableDamping === !0
            ? this.target.addScaledVector(this._panOffset, this.dampingFactor)
            : this.target.add(this._panOffset),
          this.target.sub(this.cursor),
          this.target.clampLength(this.minTargetRadius, this.maxTargetRadius),
          this.target.add(this.cursor));
        let r = !1;
        if (
          (this.zoomToCursor && this._performCursorZoom) ||
          this.object.isOrthographicCamera
        )
          this._spherical.radius = this._clampDistance(this._spherical.radius);
        else {
          let o = this._spherical.radius;
          ((this._spherical.radius = this._clampDistance(
            this._spherical.radius * this._scale,
          )),
            (r = o != this._spherical.radius));
        }
        if (
          (be.setFromSpherical(this._spherical),
          be.applyQuaternion(this._quatInverse),
          e.copy(this.target).add(be),
          this.object.lookAt(this.target),
          this.enableDamping === !0
            ? ((this._sphericalDelta.theta *= 1 - this.dampingFactor),
              (this._sphericalDelta.phi *= 1 - this.dampingFactor),
              this._panOffset.multiplyScalar(1 - this.dampingFactor))
            : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)),
          this.zoomToCursor && this._performCursorZoom)
        ) {
          let o = null;
          if (this.object.isPerspectiveCamera) {
            let a = be.length();
            o = this._clampDistance(a * this._scale);
            let l = a - o;
            (this.object.position.addScaledVector(this._dollyDirection, l),
              this.object.updateMatrixWorld(),
              (r = !!l));
          } else if (this.object.isOrthographicCamera) {
            let a = new C(this._mouse.x, this._mouse.y, 0);
            a.unproject(this.object);
            let l = this.object.zoom;
            ((this.object.zoom = Math.max(
              this.minZoom,
              Math.min(this.maxZoom, this.object.zoom / this._scale),
            )),
              this.object.updateProjectionMatrix(),
              (r = l !== this.object.zoom));
            let c = new C(this._mouse.x, this._mouse.y, 0);
            (c.unproject(this.object),
              this.object.position.sub(c).add(a),
              this.object.updateMatrixWorld(),
              (o = be.length()));
          } else
            (console.warn(
              "WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.",
            ),
              (this.zoomToCursor = !1));
          o !== null &&
            (this.screenSpacePanning
              ? this.target
                  .set(0, 0, -1)
                  .transformDirection(this.object.matrix)
                  .multiplyScalar(o)
                  .add(this.object.position)
              : (ta.origin.copy(this.object.position),
                ta.direction
                  .set(0, 0, -1)
                  .transformDirection(this.object.matrix),
                Math.abs(this.object.up.dot(ta.direction)) < l0
                  ? this.object.lookAt(this.target)
                  : (au.setFromNormalAndCoplanarPoint(
                      this.object.up,
                      this.target,
                    ),
                    ta.intersectPlane(au, this.target))));
        } else if (this.object.isOrthographicCamera) {
          let o = this.object.zoom;
          ((this.object.zoom = Math.max(
            this.minZoom,
            Math.min(this.maxZoom, this.object.zoom / this._scale),
          )),
            o !== this.object.zoom &&
              (this.object.updateProjectionMatrix(), (r = !0)));
        }
        return (
          (this._scale = 1),
          (this._performCursorZoom = !1),
          r ||
          this._lastPosition.distanceToSquared(this.object.position) > Ll ||
          8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Ll ||
          this._lastTargetPosition.distanceToSquared(this.target) > Ll
            ? (this.dispatchEvent(ou),
              this._lastPosition.copy(this.object.position),
              this._lastQuaternion.copy(this.object.quaternion),
              this._lastTargetPosition.copy(this.target),
              !0)
            : !1
        );
      }
      _getAutoRotationAngle(t) {
        return t !== null
          ? (Xe / 60) * this.autoRotateSpeed * t
          : (Xe / 60 / 60) * this.autoRotateSpeed;
      }
      _getZoomScale(t) {
        let e = Math.abs(t * 0.01);
        return Math.pow(0.95, this.zoomSpeed * e);
      }
      _rotateLeft(t) {
        this._sphericalDelta.theta -= t;
      }
      _rotateUp(t) {
        this._sphericalDelta.phi -= t;
      }
      _panLeft(t, e) {
        (be.setFromMatrixColumn(e, 0),
          be.multiplyScalar(-t),
          this._panOffset.add(be));
      }
      _panUp(t, e) {
        (this.screenSpacePanning === !0
          ? be.setFromMatrixColumn(e, 1)
          : (be.setFromMatrixColumn(e, 0), be.crossVectors(this.object.up, be)),
          be.multiplyScalar(t),
          this._panOffset.add(be));
      }
      _pan(t, e) {
        let n = this.domElement;
        if (this.object.isPerspectiveCamera) {
          let s = this.object.position;
          be.copy(s).sub(this.target);
          let r = be.length();
          ((r *= Math.tan(((this.object.fov / 2) * Math.PI) / 180)),
            this._panLeft((2 * t * r) / n.clientHeight, this.object.matrix),
            this._panUp((2 * e * r) / n.clientHeight, this.object.matrix));
        } else
          this.object.isOrthographicCamera
            ? (this._panLeft(
                (t * (this.object.right - this.object.left)) /
                  this.object.zoom /
                  n.clientWidth,
                this.object.matrix,
              ),
              this._panUp(
                (e * (this.object.top - this.object.bottom)) /
                  this.object.zoom /
                  n.clientHeight,
                this.object.matrix,
              ))
            : (console.warn(
                "WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.",
              ),
              (this.enablePan = !1));
      }
      _dollyOut(t) {
        this.object.isPerspectiveCamera || this.object.isOrthographicCamera
          ? (this._scale /= t)
          : (console.warn(
              "WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.",
            ),
            (this.enableZoom = !1));
      }
      _dollyIn(t) {
        this.object.isPerspectiveCamera || this.object.isOrthographicCamera
          ? (this._scale *= t)
          : (console.warn(
              "WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.",
            ),
            (this.enableZoom = !1));
      }
      _updateZoomParameters(t, e) {
        if (!this.zoomToCursor) return;
        this._performCursorZoom = !0;
        let n = this.domElement.getBoundingClientRect(),
          s = t - n.left,
          r = e - n.top,
          o = n.width,
          a = n.height;
        ((this._mouse.x = (s / o) * 2 - 1),
          (this._mouse.y = -(r / a) * 2 + 1),
          this._dollyDirection
            .set(this._mouse.x, this._mouse.y, 1)
            .unproject(this.object)
            .sub(this.object.position)
            .normalize());
      }
      _clampDistance(t) {
        return Math.max(this.minDistance, Math.min(this.maxDistance, t));
      }
      _handleMouseDownRotate(t) {
        this._rotateStart.set(t.clientX, t.clientY);
      }
      _handleMouseDownDolly(t) {
        (this._updateZoomParameters(t.clientX, t.clientX),
          this._dollyStart.set(t.clientX, t.clientY));
      }
      _handleMouseDownPan(t) {
        this._panStart.set(t.clientX, t.clientY);
      }
      _handleMouseMoveRotate(t) {
        (this._rotateEnd.set(t.clientX, t.clientY),
          this._rotateDelta
            .subVectors(this._rotateEnd, this._rotateStart)
            .multiplyScalar(this.rotateSpeed));
        let e = this.domElement;
        (this._rotateLeft((Xe * this._rotateDelta.x) / e.clientHeight),
          this._rotateUp((Xe * this._rotateDelta.y) / e.clientHeight),
          this._rotateStart.copy(this._rotateEnd),
          this.update());
      }
      _handleMouseMoveDolly(t) {
        (this._dollyEnd.set(t.clientX, t.clientY),
          this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart),
          this._dollyDelta.y > 0
            ? this._dollyOut(this._getZoomScale(this._dollyDelta.y))
            : this._dollyDelta.y < 0 &&
              this._dollyIn(this._getZoomScale(this._dollyDelta.y)),
          this._dollyStart.copy(this._dollyEnd),
          this.update());
      }
      _handleMouseMovePan(t) {
        (this._panEnd.set(t.clientX, t.clientY),
          this._panDelta
            .subVectors(this._panEnd, this._panStart)
            .multiplyScalar(this.panSpeed),
          this._pan(this._panDelta.x, this._panDelta.y),
          this._panStart.copy(this._panEnd),
          this.update());
      }
      _handleMouseWheel(t) {
        (this._updateZoomParameters(t.clientX, t.clientY),
          t.deltaY < 0
            ? this._dollyIn(this._getZoomScale(t.deltaY))
            : t.deltaY > 0 && this._dollyOut(this._getZoomScale(t.deltaY)),
          this.update());
      }
      _handleKeyDown(t) {
        let e = !1;
        switch (t.code) {
          case this.keys.UP:
            (t.ctrlKey || t.metaKey || t.shiftKey
              ? this.enableRotate &&
                this._rotateUp(
                  (Xe * this.keyRotateSpeed) / this.domElement.clientHeight,
                )
              : this.enablePan && this._pan(0, this.keyPanSpeed),
              (e = !0));
            break;
          case this.keys.BOTTOM:
            (t.ctrlKey || t.metaKey || t.shiftKey
              ? this.enableRotate &&
                this._rotateUp(
                  (-Xe * this.keyRotateSpeed) / this.domElement.clientHeight,
                )
              : this.enablePan && this._pan(0, -this.keyPanSpeed),
              (e = !0));
            break;
          case this.keys.LEFT:
            (t.ctrlKey || t.metaKey || t.shiftKey
              ? this.enableRotate &&
                this._rotateLeft(
                  (Xe * this.keyRotateSpeed) / this.domElement.clientHeight,
                )
              : this.enablePan && this._pan(this.keyPanSpeed, 0),
              (e = !0));
            break;
          case this.keys.RIGHT:
            (t.ctrlKey || t.metaKey || t.shiftKey
              ? this.enableRotate &&
                this._rotateLeft(
                  (-Xe * this.keyRotateSpeed) / this.domElement.clientHeight,
                )
              : this.enablePan && this._pan(-this.keyPanSpeed, 0),
              (e = !0));
            break;
        }
        e && (t.preventDefault(), this.update());
      }
      _handleTouchStartRotate(t) {
        if (this._pointers.length === 1)
          this._rotateStart.set(t.pageX, t.pageY);
        else {
          let e = this._getSecondPointerPosition(t),
            n = 0.5 * (t.pageX + e.x),
            s = 0.5 * (t.pageY + e.y);
          this._rotateStart.set(n, s);
        }
      }
      _handleTouchStartPan(t) {
        if (this._pointers.length === 1) this._panStart.set(t.pageX, t.pageY);
        else {
          let e = this._getSecondPointerPosition(t),
            n = 0.5 * (t.pageX + e.x),
            s = 0.5 * (t.pageY + e.y);
          this._panStart.set(n, s);
        }
      }
      _handleTouchStartDolly(t) {
        let e = this._getSecondPointerPosition(t),
          n = t.pageX - e.x,
          s = t.pageY - e.y,
          r = Math.sqrt(n * n + s * s);
        this._dollyStart.set(0, r);
      }
      _handleTouchStartDollyPan(t) {
        (this.enableZoom && this._handleTouchStartDolly(t),
          this.enablePan && this._handleTouchStartPan(t));
      }
      _handleTouchStartDollyRotate(t) {
        (this.enableZoom && this._handleTouchStartDolly(t),
          this.enableRotate && this._handleTouchStartRotate(t));
      }
      _handleTouchMoveRotate(t) {
        if (this._pointers.length == 1) this._rotateEnd.set(t.pageX, t.pageY);
        else {
          let n = this._getSecondPointerPosition(t),
            s = 0.5 * (t.pageX + n.x),
            r = 0.5 * (t.pageY + n.y);
          this._rotateEnd.set(s, r);
        }
        this._rotateDelta
          .subVectors(this._rotateEnd, this._rotateStart)
          .multiplyScalar(this.rotateSpeed);
        let e = this.domElement;
        (this._rotateLeft((Xe * this._rotateDelta.x) / e.clientHeight),
          this._rotateUp((Xe * this._rotateDelta.y) / e.clientHeight),
          this._rotateStart.copy(this._rotateEnd));
      }
      _handleTouchMovePan(t) {
        if (this._pointers.length === 1) this._panEnd.set(t.pageX, t.pageY);
        else {
          let e = this._getSecondPointerPosition(t),
            n = 0.5 * (t.pageX + e.x),
            s = 0.5 * (t.pageY + e.y);
          this._panEnd.set(n, s);
        }
        (this._panDelta
          .subVectors(this._panEnd, this._panStart)
          .multiplyScalar(this.panSpeed),
          this._pan(this._panDelta.x, this._panDelta.y),
          this._panStart.copy(this._panEnd));
      }
      _handleTouchMoveDolly(t) {
        let e = this._getSecondPointerPosition(t),
          n = t.pageX - e.x,
          s = t.pageY - e.y,
          r = Math.sqrt(n * n + s * s);
        (this._dollyEnd.set(0, r),
          this._dollyDelta.set(
            0,
            Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed),
          ),
          this._dollyOut(this._dollyDelta.y),
          this._dollyStart.copy(this._dollyEnd));
        let o = (t.pageX + e.x) * 0.5,
          a = (t.pageY + e.y) * 0.5;
        this._updateZoomParameters(o, a);
      }
      _handleTouchMoveDollyPan(t) {
        (this.enableZoom && this._handleTouchMoveDolly(t),
          this.enablePan && this._handleTouchMovePan(t));
      }
      _handleTouchMoveDollyRotate(t) {
        (this.enableZoom && this._handleTouchMoveDolly(t),
          this.enableRotate && this._handleTouchMoveRotate(t));
      }
      _addPointer(t) {
        this._pointers.push(t.pointerId);
      }
      _removePointer(t) {
        delete this._pointerPositions[t.pointerId];
        for (let e = 0; e < this._pointers.length; e++)
          if (this._pointers[e] == t.pointerId) {
            this._pointers.splice(e, 1);
            return;
          }
      }
      _isTrackingPointer(t) {
        for (let e = 0; e < this._pointers.length; e++)
          if (this._pointers[e] == t.pointerId) return !0;
        return !1;
      }
      _trackPointer(t) {
        let e = this._pointerPositions[t.pointerId];
        (e === void 0 &&
          ((e = new ct()), (this._pointerPositions[t.pointerId] = e)),
          e.set(t.pageX, t.pageY));
      }
      _getSecondPointerPosition(t) {
        let e =
          t.pointerId === this._pointers[0]
            ? this._pointers[1]
            : this._pointers[0];
        return this._pointerPositions[e];
      }
      _customWheelEvent(t) {
        let e = t.deltaMode,
          n = { clientX: t.clientX, clientY: t.clientY, deltaY: t.deltaY };
        switch (e) {
          case 1:
            n.deltaY *= 16;
            break;
          case 2:
            n.deltaY *= 100;
            break;
        }
        return (t.ctrlKey && !this._controlActive && (n.deltaY *= 10), n);
      }
    };
  function c0(i) {
    this.enabled !== !1 &&
      (this._pointers.length === 0 &&
        (this.domElement.setPointerCapture(i.pointerId),
        this.domElement.addEventListener("pointermove", this._onPointerMove),
        this.domElement.addEventListener("pointerup", this._onPointerUp)),
      !this._isTrackingPointer(i) &&
        (this._addPointer(i),
        i.pointerType === "touch"
          ? this._onTouchStart(i)
          : this._onMouseDown(i)));
  }
  function h0(i) {
    this.enabled !== !1 &&
      (i.pointerType === "touch" ? this._onTouchMove(i) : this._onMouseMove(i));
  }
  function u0(i) {
    switch ((this._removePointer(i), this._pointers.length)) {
      case 0:
        (this.domElement.releasePointerCapture(i.pointerId),
          this.domElement.removeEventListener(
            "pointermove",
            this._onPointerMove,
          ),
          this.domElement.removeEventListener("pointerup", this._onPointerUp),
          this.dispatchEvent(lu),
          (this.state = Kt.NONE));
        break;
      case 1:
        let t = this._pointers[0],
          e = this._pointerPositions[t];
        this._onTouchStart({ pointerId: t, pageX: e.x, pageY: e.y });
        break;
    }
  }
  function d0(i) {
    let t;
    switch (i.button) {
      case 0:
        t = this.mouseButtons.LEFT;
        break;
      case 1:
        t = this.mouseButtons.MIDDLE;
        break;
      case 2:
        t = this.mouseButtons.RIGHT;
        break;
      default:
        t = -1;
    }
    switch (t) {
      case Qn.DOLLY:
        if (this.enableZoom === !1) return;
        (this._handleMouseDownDolly(i), (this.state = Kt.DOLLY));
        break;
      case Qn.ROTATE:
        if (i.ctrlKey || i.metaKey || i.shiftKey) {
          if (this.enablePan === !1) return;
          (this._handleMouseDownPan(i), (this.state = Kt.PAN));
        } else {
          if (this.enableRotate === !1) return;
          (this._handleMouseDownRotate(i), (this.state = Kt.ROTATE));
        }
        break;
      case Qn.PAN:
        if (i.ctrlKey || i.metaKey || i.shiftKey) {
          if (this.enableRotate === !1) return;
          (this._handleMouseDownRotate(i), (this.state = Kt.ROTATE));
        } else {
          if (this.enablePan === !1) return;
          (this._handleMouseDownPan(i), (this.state = Kt.PAN));
        }
        break;
      default:
        this.state = Kt.NONE;
    }
    this.state !== Kt.NONE && this.dispatchEvent(Ul);
  }
  function f0(i) {
    switch (this.state) {
      case Kt.ROTATE:
        if (this.enableRotate === !1) return;
        this._handleMouseMoveRotate(i);
        break;
      case Kt.DOLLY:
        if (this.enableZoom === !1) return;
        this._handleMouseMoveDolly(i);
        break;
      case Kt.PAN:
        if (this.enablePan === !1) return;
        this._handleMouseMovePan(i);
        break;
    }
  }
  function p0(i) {
    this.enabled === !1 ||
      this.enableZoom === !1 ||
      this.state !== Kt.NONE ||
      (i.preventDefault(),
      this.dispatchEvent(Ul),
      this._handleMouseWheel(this._customWheelEvent(i)),
      this.dispatchEvent(lu));
  }
  function m0(i) {
    this.enabled !== !1 && this._handleKeyDown(i);
  }
  function g0(i) {
    switch ((this._trackPointer(i), this._pointers.length)) {
      case 1:
        switch (this.touches.ONE) {
          case ti.ROTATE:
            if (this.enableRotate === !1) return;
            (this._handleTouchStartRotate(i), (this.state = Kt.TOUCH_ROTATE));
            break;
          case ti.PAN:
            if (this.enablePan === !1) return;
            (this._handleTouchStartPan(i), (this.state = Kt.TOUCH_PAN));
            break;
          default:
            this.state = Kt.NONE;
        }
        break;
      case 2:
        switch (this.touches.TWO) {
          case ti.DOLLY_PAN:
            if (this.enableZoom === !1 && this.enablePan === !1) return;
            (this._handleTouchStartDollyPan(i),
              (this.state = Kt.TOUCH_DOLLY_PAN));
            break;
          case ti.DOLLY_ROTATE:
            if (this.enableZoom === !1 && this.enableRotate === !1) return;
            (this._handleTouchStartDollyRotate(i),
              (this.state = Kt.TOUCH_DOLLY_ROTATE));
            break;
          default:
            this.state = Kt.NONE;
        }
        break;
      default:
        this.state = Kt.NONE;
    }
    this.state !== Kt.NONE && this.dispatchEvent(Ul);
  }
  function _0(i) {
    switch ((this._trackPointer(i), this.state)) {
      case Kt.TOUCH_ROTATE:
        if (this.enableRotate === !1) return;
        (this._handleTouchMoveRotate(i), this.update());
        break;
      case Kt.TOUCH_PAN:
        if (this.enablePan === !1) return;
        (this._handleTouchMovePan(i), this.update());
        break;
      case Kt.TOUCH_DOLLY_PAN:
        if (this.enableZoom === !1 && this.enablePan === !1) return;
        (this._handleTouchMoveDollyPan(i), this.update());
        break;
      case Kt.TOUCH_DOLLY_ROTATE:
        if (this.enableZoom === !1 && this.enableRotate === !1) return;
        (this._handleTouchMoveDollyRotate(i), this.update());
        break;
      default:
        this.state = Kt.NONE;
    }
  }
  function v0(i) {
    this.enabled !== !1 && i.preventDefault();
  }
  function x0(i) {
    i.key === "Control" &&
      ((this._controlActive = !0),
      this.domElement
        .getRootNode()
        .addEventListener("keyup", this._interceptControlUp, {
          passive: !0,
          capture: !0,
        }));
  }
  function y0(i) {
    i.key === "Control" &&
      ((this._controlActive = !1),
      this.domElement
        .getRootNode()
        .removeEventListener("keyup", this._interceptControlUp, {
          passive: !0,
          capture: !0,
        }));
  }
  var cu = {
    name: "CopyShader",
    uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } },
    vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
    fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`,
  };
  var na = class extends mn {
    constructor(t, e = "tDiffuse") {
      (super(),
        (this.textureID = e),
        (this.uniforms = null),
        (this.material = null),
        t instanceof oe
          ? ((this.uniforms = t.uniforms), (this.material = t))
          : t &&
            ((this.uniforms = Zo.clone(t.uniforms)),
            (this.material = new oe({
              name: t.name !== void 0 ? t.name : "unspecified",
              defines: Object.assign({}, t.defines),
              uniforms: this.uniforms,
              vertexShader: t.vertexShader,
              fragmentShader: t.fragmentShader,
            }))),
        (this._fsQuad = new vs(this.material)));
    }
    render(t, e, n) {
      (this.uniforms[this.textureID] &&
        (this.uniforms[this.textureID].value = n.texture),
        (this._fsQuad.material = this.material),
        this.renderToScreen
          ? (t.setRenderTarget(null), this._fsQuad.render(t))
          : (t.setRenderTarget(e),
            this.clear &&
              t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil),
            this._fsQuad.render(t)));
    }
    dispose() {
      (this.material.dispose(), this._fsQuad.dispose());
    }
  };
  var or = class extends mn {
      constructor(t, e) {
        (super(),
          (this.scene = t),
          (this.camera = e),
          (this.clear = !0),
          (this.needsSwap = !1),
          (this.inverse = !1));
      }
      render(t, e, n) {
        let s = t.getContext(),
          r = t.state;
        (r.buffers.color.setMask(!1),
          r.buffers.depth.setMask(!1),
          r.buffers.color.setLocked(!0),
          r.buffers.depth.setLocked(!0));
        let o, a;
        (this.inverse ? ((o = 0), (a = 1)) : ((o = 1), (a = 0)),
          r.buffers.stencil.setTest(!0),
          r.buffers.stencil.setOp(s.REPLACE, s.REPLACE, s.REPLACE),
          r.buffers.stencil.setFunc(s.ALWAYS, o, 4294967295),
          r.buffers.stencil.setClear(a),
          r.buffers.stencil.setLocked(!0),
          t.setRenderTarget(n),
          this.clear && t.clear(),
          t.render(this.scene, this.camera),
          t.setRenderTarget(e),
          this.clear && t.clear(),
          t.render(this.scene, this.camera),
          r.buffers.color.setLocked(!1),
          r.buffers.depth.setLocked(!1),
          r.buffers.color.setMask(!0),
          r.buffers.depth.setMask(!0),
          r.buffers.stencil.setLocked(!1),
          r.buffers.stencil.setFunc(s.EQUAL, 1, 4294967295),
          r.buffers.stencil.setOp(s.KEEP, s.KEEP, s.KEEP),
          r.buffers.stencil.setLocked(!0));
      }
    },
    ia = class extends mn {
      constructor() {
        (super(), (this.needsSwap = !1));
      }
      render(t) {
        (t.state.buffers.stencil.setLocked(!1),
          t.state.buffers.stencil.setTest(!1));
      }
    };
  var sa = class {
    constructor(t, e) {
      if (
        ((this.renderer = t),
        (this._pixelRatio = t.getPixelRatio()),
        e === void 0)
      ) {
        let n = t.getSize(new ct());
        ((this._width = n.width),
          (this._height = n.height),
          (e = new Le(
            this._width * this._pixelRatio,
            this._height * this._pixelRatio,
            { type: en },
          )),
          (e.texture.name = "EffectComposer.rt1"));
      } else ((this._width = e.width), (this._height = e.height));
      ((this.renderTarget1 = e),
        (this.renderTarget2 = e.clone()),
        (this.renderTarget2.texture.name = "EffectComposer.rt2"),
        (this.writeBuffer = this.renderTarget1),
        (this.readBuffer = this.renderTarget2),
        (this.renderToScreen = !0),
        (this.passes = []),
        (this.copyPass = new na(cu)),
        (this.copyPass.material.blending = Qe),
        (this.clock = new Ks()));
    }
    swapBuffers() {
      let t = this.readBuffer;
      ((this.readBuffer = this.writeBuffer), (this.writeBuffer = t));
    }
    addPass(t) {
      (this.passes.push(t),
        t.setSize(
          this._width * this._pixelRatio,
          this._height * this._pixelRatio,
        ));
    }
    insertPass(t, e) {
      (this.passes.splice(e, 0, t),
        t.setSize(
          this._width * this._pixelRatio,
          this._height * this._pixelRatio,
        ));
    }
    removePass(t) {
      let e = this.passes.indexOf(t);
      e !== -1 && this.passes.splice(e, 1);
    }
    isLastEnabledPass(t) {
      for (let e = t + 1; e < this.passes.length; e++)
        if (this.passes[e].enabled) return !1;
      return !0;
    }
    render(t) {
      t === void 0 && (t = this.clock.getDelta());
      let e = this.renderer.getRenderTarget(),
        n = !1;
      for (let s = 0, r = this.passes.length; s < r; s++) {
        let o = this.passes[s];
        if (o.enabled !== !1) {
          if (
            ((o.renderToScreen =
              this.renderToScreen && this.isLastEnabledPass(s)),
            o.render(this.renderer, this.writeBuffer, this.readBuffer, t, n),
            o.needsSwap)
          ) {
            if (n) {
              let a = this.renderer.getContext(),
                l = this.renderer.state.buffers.stencil;
              (l.setFunc(a.NOTEQUAL, 1, 4294967295),
                this.copyPass.render(
                  this.renderer,
                  this.writeBuffer,
                  this.readBuffer,
                  t,
                ),
                l.setFunc(a.EQUAL, 1, 4294967295));
            }
            this.swapBuffers();
          }
          or !== void 0 &&
            (o instanceof or ? (n = !0) : o instanceof ia && (n = !1));
        }
      }
      this.renderer.setRenderTarget(e);
    }
    reset(t) {
      if (t === void 0) {
        let e = this.renderer.getSize(new ct());
        ((this._pixelRatio = this.renderer.getPixelRatio()),
          (this._width = e.width),
          (this._height = e.height),
          (t = this.renderTarget1.clone()),
          t.setSize(
            this._width * this._pixelRatio,
            this._height * this._pixelRatio,
          ));
      }
      (this.renderTarget1.dispose(),
        this.renderTarget2.dispose(),
        (this.renderTarget1 = t),
        (this.renderTarget2 = t.clone()),
        (this.writeBuffer = this.renderTarget1),
        (this.readBuffer = this.renderTarget2));
    }
    setSize(t, e) {
      ((this._width = t), (this._height = e));
      let n = this._width * this._pixelRatio,
        s = this._height * this._pixelRatio;
      (this.renderTarget1.setSize(n, s), this.renderTarget2.setSize(n, s));
      for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, s);
    }
    setPixelRatio(t) {
      ((this._pixelRatio = t), this.setSize(this._width, this._height));
    }
    dispose() {
      (this.renderTarget1.dispose(),
        this.renderTarget2.dispose(),
        this.copyPass.dispose());
    }
  };
  var ra = class extends mn {
    constructor(t, e, n = null, s = null, r = null) {
      (super(),
        (this.scene = t),
        (this.camera = e),
        (this.overrideMaterial = n),
        (this.clearColor = s),
        (this.clearAlpha = r),
        (this.clear = !0),
        (this.clearDepth = !1),
        (this.needsSwap = !1),
        (this._oldClearColor = new wt()));
    }
    render(t, e, n) {
      let s = t.autoClear;
      t.autoClear = !1;
      let r, o;
      (this.overrideMaterial !== null &&
        ((o = this.scene.overrideMaterial),
        (this.scene.overrideMaterial = this.overrideMaterial)),
        this.clearColor !== null &&
          (t.getClearColor(this._oldClearColor),
          t.setClearColor(this.clearColor, t.getClearAlpha())),
        this.clearAlpha !== null &&
          ((r = t.getClearAlpha()), t.setClearAlpha(this.clearAlpha)),
        this.clearDepth == !0 && t.clearDepth(),
        t.setRenderTarget(this.renderToScreen ? null : n),
        this.clear === !0 &&
          t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil),
        t.render(this.scene, this.camera),
        this.clearColor !== null && t.setClearColor(this._oldClearColor),
        this.clearAlpha !== null && t.setClearAlpha(r),
        this.overrideMaterial !== null && (this.scene.overrideMaterial = o),
        (t.autoClear = s));
    }
  };
  var ua = -15.5,
    he = -2.6,
    _n = -0.55,
    si = 0.75,
    ni = 2.05,
    Ii = 3.15,
    _u = 19,
    M0 = 0.56,
    S0 = 0.78,
    He = 1.62,
    nn = 0.66,
    b0 = 0.1,
    Vl = 1.16,
    vu = 0.29,
    E0 = 7.6,
    cr = _n - 0.3,
    T0 = (i) => Math.min(1, Math.max(0, i));
  function Tn(i) {
    if (i <= _n) {
      let t = T0((i - he) / (_n - he));
      return nn + (He - nn) * Math.pow(1 - t, 1.7);
    }
    if (i <= ni) {
      let [t, e] = i <= si ? [_n, si] : [si, ni],
        n = (i - t) / (e - t);
      return nn - b0 * Math.sin(Math.PI * n);
    }
    return nn;
  }
  var w0 = {
      low: {
        threads: 1500,
        heroes: 220,
        samples: 160,
        sparks: 900,
        dust: 1800,
        embers: 380,
        stars: 1200,
        maxDpr: 1.25,
        msaa: 2,
      },
      medium: {
        threads: 2600,
        heroes: 330,
        samples: 192,
        sparks: 1600,
        dust: 3200,
        embers: 650,
        stars: 1800,
        maxDpr: 1.6,
        msaa: 4,
      },
      high: {
        threads: 3800,
        heroes: 440,
        samples: 256,
        sparks: 2400,
        dust: 4800,
        embers: 900,
        stars: 2400,
        maxDpr: 2,
        msaa: 4,
      },
    },
    ze = (i) => `(${Number.isInteger(i) ? i.toFixed(1) : String(i)})`,
    ys = `
#define X_START ${ze(ua)}
#define X_MOUTH ${ze(he)}
#define X_NECK ${ze(_n)}
#define X_B1 ${ze(si)}
#define X_B2 ${ze(ni)}
#define X_FLANGE ${ze(Ii)}
#define X_END ${ze(_u)}
#define S_MOUTH ${ze(M0)}
#define S_FLANGE ${ze(S0)}
#define R_MOUTH ${ze(He)}
#define R_NECK ${ze(nn)}
#define T_R_MOUTH ${ze(Vl)}
#define T_R_CORE ${ze(vu)}
#define T_R_SPREAD ${ze(E0)}
#define CORE_X ${ze(cr)}
#ifndef PI
#define PI 3.141592653589793
#endif
#ifndef TAU
#define TAU 6.283185307179586
#endif
#ifndef sq
#define sq(x) ((x) * (x))
#endif
`,
    ve = Math.PI * 2;
  function Ms(i) {
    let t = i >>> 0;
    return () => {
      t = (t + 1831565813) >>> 0;
      let e = t;
      return (
        (e = Math.imul(e ^ (e >>> 15), e | 1)),
        (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
        ((e ^ (e >>> 14)) >>> 0) / 4294967296
      );
    };
  }
  function oa(i) {
    let t = 0;
    for (; t === 0;) t = i();
    let e = i();
    return Math.sqrt(-2 * Math.log(t)) * Math.cos(ve * e);
  }
  var hr = (i, t, e) => Math.min(e, Math.max(t, i)),
    ha = (i, t, e) => i + (t - i) * e;
  function Ci(i, t, e) {
    let n = hr((e - i) / (t - i), 0, 1);
    return n * n * (3 - 2 * n);
  }
  var A0 = (i) => {
      let t = hr(i, 0, 1);
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    },
    hu = (i) => -(Math.cos(Math.PI * hr(i, 0, 1)) - 1) / 2,
    aa = (i, t) => 1 - Math.exp(-i * t);
  function R0() {
    return {
      uTime: { value: 0 },
      uFlow: { value: 1 },
      uPixelRatio: { value: 1 },
      uResolution: { value: new ct(1, 1) },
      uFocus: { value: 16 },
      uAperture: { value: 0.0035 },
      uReveal: { value: 100 },
      uSurge: { value: 100 },
      uIgnite: { value: 1 },
      uHueShift: { value: 0 },
    };
  }
  var C0 = [
    [0, "#4b2bff"],
    [0.08, "#6f35ff"],
    [0.16, "#a43dff"],
    [0.24, "#e03cff"],
    [0.31, "#ff3fae"],
    [0.38, "#ff3f62"],
    [0.45, "#ff5a2a"],
    [0.52, "#ff8a2c"],
    [0.59, "#ffbe45"],
    [0.65, "#ffe27a"],
    [0.69, "#c9ff6e"],
    [0.75, "#3dffc0"],
    [0.82, "#2fe0ff"],
    [0.89, "#3aa2ff"],
    [0.95, "#4363ff"],
    [1, "#4b2bff"],
  ];
  function I0(i) {
    let t = parseInt(i.slice(1), 16);
    return [(t >> 16) & 255, (t >> 8) & 255, t & 255];
  }
  function P0(i = 256) {
    let t = new Uint8Array(i * 4),
      e = C0.map(([s, r]) => [s, ...I0(r)]);
    for (let s = 0; s < i; s++) {
      let r = (s + 0.5) / i,
        o = 0;
      for (; o < e.length - 2 && r > e[o + 1][0];) o++;
      let a = e[o],
        l = e[o + 1],
        c = (r - a[0]) / Math.max(1e-6, l[0] - a[0]),
        h = c * c * (3 - 2 * c);
      ((t[s * 4 + 0] = Math.round(a[1] + (l[1] - a[1]) * h)),
        (t[s * 4 + 1] = Math.round(a[2] + (l[2] - a[2]) * h)),
        (t[s * 4 + 2] = Math.round(a[3] + (l[3] - a[3]) * h)),
        (t[s * 4 + 3] = 255));
    }
    let n = new _i(t, i, 1, Ue, tn);
    return (
      (n.colorSpace = Be),
      (n.wrapS = Yi),
      (n.wrapT = xn),
      (n.magFilter = Ae),
      (n.minFilter = Ae),
      (n.generateMipmaps = !1),
      (n.needsUpdate = !0),
      n
    );
  }
  var Ss = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

vec3 snoise3(vec3 p) {
  return vec3(
    snoise(p),
    snoise(p + vec3(31.416, -47.853, 12.793)),
    snoise(p + vec3(-23.721, 19.137, 61.423))
  );
}

float hash11(float p) {
  p = fract(p * 0.1031);
  p *= p + 33.33;
  p *= p + p;
  return fract(p);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
`,
    da = `
float sToX(float s) {
  if (s < S_MOUTH) return mix(X_START, X_MOUTH, s / S_MOUTH);
  if (s < S_FLANGE) return mix(X_MOUTH, X_FLANGE, (s - S_MOUTH) / (S_FLANGE - S_MOUTH));
  return mix(X_FLANGE, X_END, (s - S_FLANGE) / (1.0 - S_FLANGE));
}

// 0 at the mouth, 1 at the far-left origin of the plume
float intakeU(float x) {
  return clamp((X_MOUTH - x) / (X_MOUTH - X_START), 0.0, 1.0);
}

// radius of the bundle of timelines at x (a trumpet bell, then a tight cable)
float envelope(float x) {
  if (x < X_MOUTH) return mix(T_R_MOUTH, T_R_SPREAD, pow(intakeU(x), 1.35));
  float r = mix(T_R_MOUTH, T_R_CORE, smoothstep(X_MOUTH, X_NECK, x));
  float o = max(x - X_FLANGE, 0.0);
  return r + o * 0.010 + o * o * 0.0009;
}

// how "white-hot" a timeline is at x (peaks inside the loom)
float heatAt(float x) {
  return smoothstep(X_MOUTH - 3.2, X_MOUTH + 0.4, x) * (1.0 - smoothstep(X_FLANGE - 0.4, X_FLANGE + 3.5, x));
}

float latticeR(float x) {
  if (x <= X_NECK) {
    float t = clamp((x - X_MOUTH) / (X_NECK - X_MOUTH), 0.0, 1.0);
    return R_NECK + (R_MOUTH - R_NECK) * pow(1.0 - t, 1.7);
  }
  return R_NECK;
}
`,
    D0 = `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
    L0 = `
varying vec3 vDir;
${Ss}

float fbm(vec3 p) {
  float a = 0.5;
  float s = 0.0;
  for (int i = 0; i < 6; i++) {
    s += a * snoise(p);
    p = p * 2.03 + vec3(1.7, -2.3, 0.9);
    a *= 0.5;
  }
  return s;
}

vec3 starField(vec3 d) {
  vec3 col = vec3(0.0);
  for (int layer = 0; layer < 2; layer++) {
    float scale = layer == 0 ? 170.0 : 380.0;
    vec3 p = d * scale;
    vec3 cell = floor(p);
    vec3 f = fract(p) - 0.5;
    float h = hash13(cell + float(layer) * 17.0);
    if (h > 0.984) {
      vec3 jitter = vec3(hash13(cell + 1.3), hash13(cell + 2.7), hash13(cell + 5.1)) - 0.5;
      float dist = length(f - jitter * 0.6);
      float b = pow(hash13(cell + 9.1), 5.0) * 1.6 + 0.06;
      vec3 tint = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.84, 0.66), hash13(cell + 3.3));
      col += exp(-dist * dist * 70.0) * b * tint;
    }
  }
  return col;
}

void main() {
  vec3 d = normalize(vDir);
  vec3 q = d * 1.9;
  vec3 w = vec3(fbm(q + vec3(1.7, 9.2, 3.1)), fbm(q + vec3(8.3, 2.8, 5.5)), fbm(q + vec3(4.1, 6.3, 1.2)));
  float n = fbm(q + w * 1.5);
  float n2 = fbm(q * 2.1 + w * 2.2 + vec3(7.0));
  float clouds = smoothstep(-0.1, 0.85, n);
  float wisps = smoothstep(0.1, 0.85, n2);

  // regions are defined relative to the default view (camera looks down -Z at the loom)
  float c = max(dot(d, normalize(vec3(-0.06, -0.04, -1.0))), 0.0);
  float warm = pow(c, 70.0);
  float warmWide = pow(c, 14.0);
  float side = d.x / max(-d.z, 0.25);
  float left = smoothstep(0.05, -0.75, side);
  float right = smoothstep(-0.05, 0.75, side);

  vec3 col = vec3(0.0018, 0.0024, 0.0065);
  col += vec3(0.010, 0.010, 0.030) * clouds;
  col += vec3(0.055, 0.016, 0.08) * wisps * clouds * (0.25 + left);
  col += vec3(0.06, 0.008, 0.02) * wisps * left * smoothstep(0.25, -0.35, d.y);
  col += vec3(0.006, 0.022, 0.055) * clouds * (0.2 + right);
  col += vec3(0.30, 0.12, 0.035) * clouds * warmWide * 0.55;
  col += vec3(0.55, 0.26, 0.09) * warm * (0.35 + clouds);

  float lanes = smoothstep(0.2, 0.7, fbm(q * 3.1 + w * 2.6 + vec3(3.3)));
  col *= 1.0 - lanes * 0.6;
  col += starField(d) * (1.0 - clouds * 0.5) * 0.7;
  gl_FragColor = vec4(col, 1.0);
}
`;
  function U0(i, t = 1024) {
    let e = new gi(),
      n = new oe({
        vertexShader: D0,
        fragmentShader: L0,
        side: Ce,
        depthWrite: !1,
      }),
      s = new re(new vi(10, 96, 48), n);
    e.add(s);
    let r = new ts(t, {
      type: en,
      generateMipmaps: !0,
      minFilter: bn,
      magFilter: Ae,
    });
    new Qi(0.1, 100, r).update(i, e);
    let a = new gs(i),
      l = a.fromCubemap(r.texture);
    return (
      a.dispose(),
      s.geometry.dispose(),
      n.dispose(),
      {
        background: r.texture,
        environment: l.texture,
        dispose: () => {
          (r.dispose(), l.dispose());
        },
      }
    );
  }
  var xu = `
float cocPx(float viewZ) {
  return min(uAperture * abs(viewZ - uFocus) / viewZ * uResolution.y, 28.0 * uPixelRatio);
}
`,
    nc = `
varying vec3 vColor;
varying float vBokeh;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r = length(c);
  if (r > 1.0) discard;
  float soft = exp(-r * r * 4.0);
  float disc = smoothstep(1.0, 0.8, r) * (0.7 + 0.3 * smoothstep(0.45, 0.95, r));
  float a = mix(soft, disc * 0.55, vBokeh);
  gl_FragColor = vec4(vColor * a, 1.0);
}
`;
  function ic(i, t, e) {
    let n = new ge();
    n.setAttribute("position", new pe(new Float32Array(i * 3), 3));
    for (let [r, { array: o, size: a }] of Object.entries(t))
      n.setAttribute(r, new pe(o, a));
    let s = new ss(n, e);
    return ((s.frustumCulled = !1), s);
  }
  var F0 = `
attribute vec4 aStar; // dir.xyz (unnormalised), seed
uniform float uTime;
uniform float uPixelRatio;
uniform float uIntensity;
varying vec3 vColor;
varying float vBokeh;
void main() {
  vec3 p = normalize(aStar.xyz) * 150.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float s = aStar.w;
  float size = mix(1.0, 2.6, pow(fract(s * 13.7), 6.0));
  float tw = 0.6 + 0.4 * sin(uTime * (0.6 + fract(s * 7.1) * 2.4) + s * 40.0);
  gl_PointSize = size * uPixelRatio * 2.2;
  vec3 tint = mix(vec3(0.72, 0.8, 1.0), vec3(1.0, 0.82, 0.64), fract(s * 3.3));
  vColor = tint * tw * uIntensity * (0.25 + pow(fract(s * 29.1), 3.0) * 1.6);
  vBokeh = 0.0;
}
`,
    Gl = class {
      points;
      uniforms = { uIntensity: { value: 1 } };
      constructor(t, e) {
        let n = Ms(3),
          s = new Float32Array(t * 4);
        for (let o = 0; o < t; o++) {
          let a = n() * 2 - 1,
            l = n() * ve,
            c = Math.sqrt(1 - a * a);
          s.set([Math.cos(l) * c, a, Math.sin(l) * c, n()], o * 4);
        }
        let r = new oe({
          uniforms: {
            ...this.uniforms,
            uTime: e.uTime,
            uPixelRatio: e.uPixelRatio,
          },
          vertexShader: F0,
          fragmentShader: nc,
          transparent: !0,
          depthWrite: !1,
          blending: ln,
        });
        ((this.points = ic(t, { aStar: { array: s, size: 4 } }, r)),
          (this.points.renderOrder = 0));
      }
    },
    N0 = `
${ys}
attribute vec4 aSeed;
uniform float uTime;
uniform float uFlow;
uniform float uPixelRatio;
uniform vec2 uResolution;
uniform float uFocus;
uniform float uAperture;
uniform float uIgnite;
uniform float uIntensity;
uniform vec3 uBoxMin;
uniform vec3 uBoxSize;
varying vec3 vColor;
varying float vBokeh;
${Ss}
${xu}
void main() {
  vec3 p = uBoxMin + aSeed.xyz * uBoxSize;
  float drift = uTime * uFlow * (0.08 + aSeed.w * 0.12);
  p.x = uBoxMin.x + mod(p.x - uBoxMin.x + drift, uBoxSize.x);
  p += snoise3(p * 0.13 + vec3(0.0, uTime * 0.02, uTime * 0.015)) * 0.7;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float viewZ = max(-mv.z, 0.1);
  float coc = cocPx(viewZ);
  float size = mix(0.8, 2.0, aSeed.w) * uPixelRatio * clamp(uFocus / viewZ, 0.6, 2.5);
  float total = size + coc;
  gl_PointSize = max(total, 1.0) * 2.0;

  float dCore = length(p - vec3(CORE_X, 0.0, 0.0));
  float lit = 0.035 + 3.2 * uIgnite / (1.0 + dCore * dCore * 0.32);
  float edge = smoothstep(0.0, 1.5, p.x - uBoxMin.x) * smoothstep(0.0, 1.5, uBoxMin.x + uBoxSize.x - p.x);
  vec3 warm = vec3(1.0, 0.66, 0.38);
  vec3 cool = vec3(0.55, 0.6, 1.0);
  vec3 col = mix(cool, warm, clamp(2.2 / (1.0 + dCore * 0.35), 0.0, 1.0));
  float energy = (size * size) / max(total * total, 1e-3);
  vColor = col * lit * uIntensity * edge * max(energy, 0.03) * (0.5 + 0.5 * sin(uTime * (0.5 + aSeed.w) + aSeed.x * 50.0) * 0.6 + 0.3);
  vBokeh = smoothstep(4.0, 16.0, coc);
}
`,
    Wl = class {
      points;
      uniforms = { uIntensity: { value: 1 } };
      constructor(t, e) {
        let n = Ms(11),
          s = new Float32Array(t * 4);
        for (let o = 0; o < t; o++) s.set([n(), n(), n(), n()], o * 4);
        let r = new oe({
          uniforms: {
            ...this.uniforms,
            uTime: e.uTime,
            uFlow: e.uFlow,
            uPixelRatio: e.uPixelRatio,
            uResolution: e.uResolution,
            uFocus: e.uFocus,
            uAperture: e.uAperture,
            uIgnite: e.uIgnite,
            uBoxMin: { value: new C(-15, -7.5, -11) },
            uBoxSize: { value: new C(32, 15, 20.5) },
          },
          vertexShader: N0,
          fragmentShader: nc,
          transparent: !0,
          depthWrite: !1,
          blending: ln,
        });
        ((this.points = ic(t, { aSeed: { array: s, size: 4 } }, r)),
          (this.points.renderOrder = 4));
      }
    },
    O0 = `
${ys}
attribute vec4 aSeed;
uniform float uTime;
uniform float uPixelRatio;
uniform vec2 uResolution;
uniform float uFocus;
uniform float uAperture;
uniform float uIgnite;
uniform float uIntensity;
uniform float uBurst;
varying vec3 vColor;
varying float vBokeh;
${Ss}
${da}
${xu}
void main() {
  float life = mix(2.6, 6.5, aSeed.x);
  float t = uTime / life + aSeed.y;
  float age = fract(t);
  float cycle = floor(t);
  float h1 = hash11(aSeed.z * 91.7 + cycle * 1.37);
  float h2 = hash11(aSeed.w * 53.1 + cycle * 2.11);
  float h3 = hash11(aSeed.x * 17.9 + cycle * 0.73);

  float sx = mix(X_MOUTH - 0.9, X_NECK + 1.4, h1 * h1);
  float ang = h2 * TAU;
  float rad = latticeR(sx) * mix(0.55, 1.05, h3);
  vec3 p0 = vec3(sx, sin(ang) * rad, cos(ang) * rad);
  vec3 radialDir = normalize(vec3(0.0, p0.y, p0.z) + 1e-4);
  vec3 vel = radialDir * mix(0.2, 1.05, h3) * (1.0 + uBurst * 2.0) + vec3(mix(-0.45, 0.15, h1), 0.3, 0.0);
  vec3 p = p0 + vel * age * life * 0.5;
  p += snoise3(p * 0.6 + vec3(0.0, uTime * 0.25, 0.0)) * 0.45 * age;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float viewZ = max(-mv.z, 0.1);
  float coc = cocPx(viewZ);
  float size = mix(0.9, 2.6, h3) * (1.0 - age * 0.6) * uPixelRatio * clamp(uFocus / viewZ, 0.6, 2.0);
  float total = size + coc;
  gl_PointSize = max(total, 1.0) * 2.0;

  float flicker = 0.65 + 0.35 * sin(uTime * (8.0 + h1 * 18.0) + h2 * 50.0);
  vec3 col = mix(vec3(1.0, 0.88, 0.6), vec3(1.0, 0.32, 0.06), smoothstep(0.0, 0.7, age));
  float fade = smoothstep(0.0, 0.06, age) * pow(1.0 - age, 1.6);
  float energy = (size * size) / max(total * total, 1e-3);
  vColor = col * fade * flicker * uIntensity * uIgnite * energy * 2.4;
  vBokeh = smoothstep(4.0, 16.0, coc);
}
`,
    Xl = class {
      points;
      uniforms = { uIntensity: { value: 1 }, uBurst: { value: 0 } };
      constructor(t, e) {
        let n = Ms(17),
          s = new Float32Array(t * 4);
        for (let o = 0; o < t; o++) s.set([n(), n(), n(), n()], o * 4);
        let r = new oe({
          uniforms: {
            ...this.uniforms,
            uTime: e.uTime,
            uPixelRatio: e.uPixelRatio,
            uResolution: e.uResolution,
            uFocus: e.uFocus,
            uAperture: e.uAperture,
            uIgnite: e.uIgnite,
          },
          vertexShader: O0,
          fragmentShader: nc,
          transparent: !0,
          depthWrite: !1,
          blending: ln,
        });
        ((this.points = ic(t, { aSeed: { array: s, size: 4 } }, r)),
          (this.points.renderOrder = 4));
      }
    },
    yu = [
      [0.23, 0, 0.15],
      [0.11, 0.18, 0.34],
      [0.23, 0.39, 0.56],
      [0.12, 0.57, 0.64],
      [0.04, 0.67, 0.71],
      [0.2, 0.74, 0.86],
      [0.08, 0.87, 0.97],
    ],
    B0 = yu.reduce((i, t) => i + t[0], 0);
  function z0(i) {
    let t = i() * B0;
    for (let [e, n, s] of yu) {
      if (t < e) return n + i() * (s - n);
      t -= e;
    }
    return i();
  }
  function H0(i, t, e) {
    let n = Ms(e),
      s = new Float32Array(i * 16),
      r = Math.max(24, Math.round(i / 15)),
      o = Array.from({ length: r }, () => ({
        theta: n() * ve,
        rho: Math.sqrt(n()) * 0.97,
        hue: z0(n),
        spread: 0.025 + n() * 0.075,
      }));
    for (let a = 0; a < i; a++) {
      let l = a < t,
        c = o[Math.floor(n() * r)],
        h = Math.cos(c.theta) * c.rho + oa(n) * c.spread,
        u = Math.sin(c.theta) * c.rho + oa(n) * c.spread,
        d = Math.hypot(h, u);
      d > 1 && ((h /= d), (u /= d));
      let p = Math.atan2(u, h),
        g = Math.min(1, Math.hypot(h, u)),
        v = (c.hue + oa(n) * 0.022 + 1) % 1,
        m = l ? 0.1 + Math.pow(n(), 2) * 0.32 : 0.016 + Math.pow(n(), 3) * 0.09,
        f = l ? 1.4 + n() * 2 : 0.6 + n() * 0.5,
        T = l ? (n() < 0.86 ? 0 : n() * 0.28) : n() < 0.6 ? 0 : n() * 0.42,
        b = T < 0.12 && n() < (l ? 0.07 : 0.025),
        S = -10.5 + n() * 6,
        R = 0.85 + n() * 0.7,
        w = b ? 0.22 + n() * 0.36 : 0,
        I = (n() < 0.5 ? 0 : Math.PI) + oa(n) * 0.45,
        L = n() < 0.14 ? 0.45 + n() * 0.85 : 0.03 + n() * 0.1,
        M = 1.5 + n() * 2.4,
        y = n(),
        P = (l && n() < 0.55) || n() < 0.04 ? 1 : 0;
      s.set([p, g, n(), n(), v, m, f, T, S, R, w, I, L, M, y, P], a * 16);
    }
    return s;
  }
  var k0 = `
void main() {
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,
    V0 = `
${ys}
uniform sampler2D uParams;
uniform float uTime;
uniform float uFlow;
uniform float uChaos;
uniform float uSpin;
uniform float uSamples;
uniform float uSurge;
uniform vec3 uRayOrigin;
uniform vec3 uRayDir;
uniform float uPointer;

${Ss}
${da}

void main() {
  ivec2 id = ivec2(gl_FragCoord.xy);
  int ti = id.y;
  float s = float(id.x) / (uSamples - 1.0);

  vec4 pa = texelFetch(uParams, ivec2(0, ti), 0); // theta, rho, seedA, seedB
  vec4 pl = texelFetch(uParams, ivec2(2, ti), 0); // loop
  vec4 pf = texelFetch(uParams, ivec2(3, ti), 0); // fray, pulse..., cableVis

  float x = sToX(s);
  float u = intakeU(x);
  float tf = uTime * uFlow;

  // ---- lane on the loom axis, wound into a helix as it passes the loom
  float wind = smoothstep(X_MOUTH - 1.6, X_NECK + 0.8, x);
  float outX = max(x - X_FLANGE, 0.0);
  float ang = pa.x + wind * (2.6 + uSpin) + outX * 0.32;
  float r = envelope(x) * pa.y;

  // a surge pushes a pressure wave through the plume
  float front = X_START + uSurge * 9.5;
  float shock = exp(-sq((x - front) / 1.3)) * (1.0 - smoothstep(2.0, 3.2, uSurge)) * u;
  r *= 1.0 + shock * 0.24;

  vec3 pos = vec3(x, sin(ang) * r, cos(ang) * r);

  // ---- coherent turbulence in the intake: bundles drift together, then fray
  if (u > 0.0) {
    vec2 lane = vec2(cos(pa.x), sin(pa.x)) * pa.y;
    float A = uChaos * 2.45 * pow(u, 1.05);
    vec3 q = vec3(x * 0.21 - tf * 0.055, lane * 1.3);
    vec3 w = snoise3(q * 0.55 + vec3(3.1, 7.7, 1.9 + tf * 0.015));
    vec3 n = snoise3(q + w * 0.65);
    pos += vec3(n.x * 0.32, n.y + 0.22 * sin(x * 0.27 + 1.3), n.z) * A;

    float fa = uChaos * 0.7 * pow(u, 1.55);
    vec3 n2 = snoise3(vec3(x * 0.6 - tf * 0.16, pa.z * 17.0, pa.w * 11.0));
    pos += vec3(n2.x * 0.25, n2.y, n2.z) * fa;

    // a few timelines curl back on themselves before being drawn in
    if (pl.z > 0.0) {
      float lt = clamp((x - (pl.x - pl.y)) / (2.0 * pl.y), 0.0, 1.0);
      float e = lt * lt * (3.0 - 2.0 * lt);
      float la = e * TAU;
      float R = pl.z * (0.82 + 0.18 * sin(tf * 0.45 + pa.z * TAU));
      vec2 lo = vec2(-sin(la) * R, (1.0 - cos(la)) * R);
      pos.x += lo.x;
      pos.y += lo.y * cos(pl.w);
      pos.z += lo.y * sin(pl.w);
    }
  }

  // ---- far downstream the braided cable lets a few wisps go
  float o = smoothstep(X_FLANGE + 1.5, X_END - 2.5, x);
  if (o > 0.0) {
    vec3 n3 = snoise3(vec3(x * 0.32 - tf * 0.4, pa.z * 9.1, pa.w * 3.3));
    pos.yz += n3.yz * o * pf.x * 1.6;
  }
  pos.y += sin(x * 0.9 + tf * 0.8 + pa.z * TAU) * 0.01;

  // ---- the pointer combs through the plume
  float infl = 0.0;
  if (uPointer > 0.001) {
    vec3 rel = pos - uRayOrigin;
    vec3 perp = rel - uRayDir * dot(rel, uRayDir);
    float d = length(perp);
    // per-thread reach + a little turbulence so the parting looks combed, not cut
    float R = 1.35 * (0.7 + 0.6 * pa.w) * (0.85 + 0.15 * sin(x * 3.1 + pa.z * TAU + uTime * 1.3));
    float k = uPointer * (1.0 - smoothstep(X_MOUTH - 2.2, X_MOUTH + 0.2, x));
    float f = k * sq(max(1.0 - d / R, 0.0));
    vec3 dir = d > 1e-4 ? perp / d : vec3(0.0, 1.0, 0.0);
    pos += dir * f * R * 0.75;
    infl = f;
  }

  gl_FragColor = vec4(pos, infl);
}
`,
    ql = class {
      count;
      heroes;
      samples;
      paramsTexture;
      target;
      uniforms;
      scene = new gi();
      camera = new Bn(-1, 1, 1, -1, 0, 1);
      material;
      quad;
      constructor(t, e, n) {
        ((this.count = e.count),
          (this.heroes = Math.min(e.heroes, e.count)),
          (this.samples = e.samples));
        let s = H0(this.count, this.heroes, e.seed ?? 20261126);
        ((this.paramsTexture = new _i(s, 4, this.count, Ue, We)),
          (this.paramsTexture.minFilter = ye),
          (this.paramsTexture.magFilter = ye),
          (this.paramsTexture.generateMipmaps = !1),
          (this.paramsTexture.needsUpdate = !0));
        let r = t.extensions.has("EXT_color_buffer_float");
        ((this.target = new Le(this.samples, this.count, {
          type: r ? We : en,
          format: Ue,
          minFilter: ye,
          magFilter: ye,
          depthBuffer: !1,
          stencilBuffer: !1,
          generateMipmaps: !1,
        })),
          (this.uniforms = {
            uParams: { value: this.paramsTexture },
            uSamples: { value: this.samples },
            uChaos: { value: 1 },
            uSpin: { value: 0 },
            uRayOrigin: { value: new C() },
            uRayDir: { value: new C(0, 0, -1) },
            uPointer: { value: 0 },
          }),
          (this.material = new oe({
            uniforms: {
              ...this.uniforms,
              uTime: n.uTime,
              uFlow: n.uFlow,
              uSurge: n.uSurge,
            },
            vertexShader: k0,
            fragmentShader: V0,
            depthTest: !1,
            depthWrite: !1,
          })),
          (this.quad = new re(new Kn(2, 2), this.material)),
          (this.quad.frustumCulled = !1),
          this.scene.add(this.quad));
      }
      get texture() {
        return this.target.texture;
      }
      compute(t) {
        let e = t.getRenderTarget();
        (t.setRenderTarget(this.target),
          t.render(this.scene, this.camera),
          t.setRenderTarget(e));
      }
      dispose() {
        (this.target.dispose(),
          this.paramsTexture.dispose(),
          this.material.dispose(),
          this.quad.geometry.dispose());
      }
    },
    G0 = `
${ys}
uniform sampler2D uPath;
uniform sampler2D uParams;
uniform sampler2D uPalette;
uniform float uSamples;
uniform vec2 uResolution;
uniform float uPixelRatio;
uniform float uTime;
uniform float uFlow;
uniform float uFocus;
uniform float uAperture;
uniform float uReveal;
uniform float uSurge;
uniform float uIgnite;
uniform float uHueShift;
uniform float uIntensity;
uniform float uWidth;

varying vec3 vColor;
varying float vOffset;
varying float vSigma;

${da}

void main() {
  int ti = gl_InstanceID;
  int last = int(uSamples) - 1;
  int si = int(position.x + 0.5);
  float side = position.y;

  vec4 P = texelFetch(uPath, ivec2(si, ti), 0);
  vec3 pA = texelFetch(uPath, ivec2(max(si - 1, 0), ti), 0).xyz;
  vec3 pB = texelFetch(uPath, ivec2(min(si + 1, last), ti), 0).xyz;

  vec4 mv = modelViewMatrix * vec4(P.xyz, 1.0);
  vec4 clip = projectionMatrix * mv;
  vec4 cA = projectionMatrix * (modelViewMatrix * vec4(pA, 1.0));
  vec4 cB = projectionMatrix * (modelViewMatrix * vec4(pB, 1.0));
  vec2 hres = uResolution * 0.5;
  vec2 dir = (cB.xy / cB.w - cA.xy / cA.w) * hres;
  float dl = length(dir);
  dir = dl > 1e-4 ? dir / dl : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);

  vec4 p0 = texelFetch(uParams, ivec2(0, ti), 0);
  vec4 p1 = texelFetch(uParams, ivec2(1, ti), 0); // hue, intensity, width, sStart
  vec4 p3 = texelFetch(uParams, ivec2(3, ti), 0); // fray, pulseSpeed, pulsePhase, cableVis

  float s = float(si) / float(last);
  float xs = sToX(s);

  // ---- width: perspective + a cheap depth-of-field (circle of confusion)
  float viewZ = max(-mv.z, 0.1);
  float persp = clamp(uFocus / viewZ, 0.55, 1.8);
  float w = p1.z * uWidth * uPixelRatio * persp;
  float coc = min(uAperture * abs(viewZ - uFocus) / viewZ * uResolution.y, 16.0 * uPixelRatio);
  float wDraw = max(w + coc, 1.5);
  float sigma = wDraw * 0.5;
  float halfW = sigma * 1.9 + 0.75;
  clip.xy += nrm * side * halfW / hres * clip.w;
  gl_Position = clip;
  vOffset = side * halfW;
  vSigma = sigma;

  // ---- colour: iridescent strand that turns white-hot inside the loom
  float hue = p1.x + uHueShift + 0.06 * sin(xs * 0.42 + p0.z * TAU + uTime * 0.2);
  vec3 base = textureLod(uPalette, vec2(hue, 0.5), 0.0).rgb;
  float heat = heatAt(xs) * clamp(uIgnite, 0.0, 1.0);
  vec3 col = mix(base, vec3(1.0, 0.78, 0.55), heat * 0.62);

  float env = envelope(xs);
  float density = clamp(env / T_R_MOUTH, 0.12, 1.0);
  float I = p1.y * uIntensity * density * (1.0 + heat * 1.8 * uIgnite);

  // only marked strands stay vivid in the braided cable, the rest become its glow
  float cable = smoothstep(X_FLANGE - 0.2, X_FLANGE + 2.2, xs);
  I *= mix(1.0, mix(0.07, 1.25, p3.w), cable);
  col = mix(col, base * 1.1, cable * p3.w * 0.65);

  // data pulses flowing into and out of the loom
  float ph = xs * 0.85 - uTime * uFlow * p3.y + p3.z * TAU;
  float pulse = pow(max(0.5 + 0.5 * sin(ph), 0.0), 28.0);
  I *= 1.0 + pulse * 3.2;

  // pointer glow
  I *= 1.0 + P.w * 2.2;

  // fade the ends + distance haze far upstream
  I *= smoothstep(p1.w, p1.w + 0.05, s) * (1.0 - smoothstep(0.93, 1.0, s));
  I *= mix(0.45, 1.0, smoothstep(X_START, X_START + 6.5, xs));

  // intro: a burning fuse travels from the far past into the loom and out
  float vis = 1.0 - smoothstep(uReveal - 1.4, uReveal, xs);
  float fuse = exp(-sq((xs - uReveal) / 0.55));
  I = I * vis + fuse * p1.y * 2.2 * smoothstep(p1.w, p1.w + 0.05, s);

  // surge
  float front = X_START + uSurge * 9.5;
  float sg = exp(-sq((xs - front) / 0.9)) * (1.0 - smoothstep(3.0, 4.2, uSurge));
  I *= 1.0 + sg * 6.0;
  col = mix(col, vec3(1.0, 0.9, 0.75), sg * 0.5);

  vColor = col * I * (w / wDraw);
}
`,
    W0 = `
varying vec3 vColor;
varying float vOffset;
varying float vSigma;

void main() {
  float d = vOffset / vSigma;
  float a = exp(-d * d * 1.1);
  gl_FragColor = vec4(vColor * a, 1.0);
}
`,
    Yl = class {
      mesh;
      uniforms;
      constructor(t, e, n) {
        let s = t.samples,
          r = new Float32Array(s * 2 * 3);
        for (let c = 0; c < s; c++) r.set([c, -1, 0, c, 1, 0], c * 6);
        let o = [];
        for (let c = 0; c < s - 1; c++) {
          let h = c * 2;
          o.push(h, h + 2, h + 1, h + 1, h + 2, h + 3);
        }
        let a = new $s();
        (a.setAttribute("position", new pe(r, 3)),
          a.setIndex(o),
          (a.instanceCount = t.count),
          (this.uniforms = { uIntensity: { value: 1 }, uWidth: { value: 1 } }));
        let l = new oe({
          uniforms: {
            ...this.uniforms,
            uPath: { value: t.texture },
            uParams: { value: t.paramsTexture },
            uPalette: { value: n },
            uSamples: { value: s },
            uResolution: e.uResolution,
            uPixelRatio: e.uPixelRatio,
            uTime: e.uTime,
            uFlow: e.uFlow,
            uFocus: e.uFocus,
            uAperture: e.uAperture,
            uReveal: e.uReveal,
            uSurge: e.uSurge,
            uIgnite: e.uIgnite,
            uHueShift: e.uHueShift,
          },
          vertexShader: G0,
          fragmentShader: W0,
          transparent: !0,
          depthWrite: !1,
          depthTest: !0,
          side: je,
          blending: ln,
        });
        ((this.mesh = new re(a, l)),
          (this.mesh.frustumCulled = !1),
          (this.mesh.renderOrder = 2));
      }
      dispose() {
        (this.mesh.geometry.dispose(), this.mesh.material.dispose());
      }
    },
    X0 = `
${ys}
attribute vec4 aSpark; // thread, speed, offset, size
uniform sampler2D uPath;
uniform sampler2D uParams;
uniform sampler2D uPalette;
uniform float uSamples;
uniform vec2 uResolution;
uniform float uPixelRatio;
uniform float uTime;
uniform float uFlow;
uniform float uFocus;
uniform float uAperture;
uniform float uReveal;
uniform float uIgnite;
uniform float uHueShift;
uniform float uIntensity;

varying vec3 vColor;

${da}

void main() {
  int ti = int(aSpark.x + 0.5);
  float s = fract(aSpark.z + uTime * uFlow * aSpark.y);
  float fs = s * (uSamples - 1.0);
  int i0 = int(floor(fs));
  int i1 = min(i0 + 1, int(uSamples) - 1);
  vec3 p = mix(texelFetch(uPath, ivec2(i0, ti), 0).xyz, texelFetch(uPath, ivec2(i1, ti), 0).xyz, fract(fs));

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  float viewZ = max(-mv.z, 0.1);
  float coc = min(uAperture * abs(viewZ - uFocus) / viewZ * uResolution.y, 20.0 * uPixelRatio);
  float size = aSpark.w * uPixelRatio * clamp(uFocus / viewZ, 0.5, 2.0);
  float total = max(size + coc, 1.5);
  gl_PointSize = total * 2.5;

  vec4 p1 = texelFetch(uParams, ivec2(1, ti), 0);
  float xs = sToX(s);
  float heat = heatAt(xs) * clamp(uIgnite, 0.0, 1.0);
  vec3 base = textureLod(uPalette, vec2(p1.x + uHueShift, 0.5), 0.0).rgb;
  vec3 col = mix(base, vec3(1.0, 0.86, 0.7), 0.3 + heat * 0.55);

  float fade = smoothstep(p1.w, p1.w + 0.05, s) * (1.0 - smoothstep(0.9, 1.0, s));
  float vis = 1.0 - smoothstep(uReveal - 1.4, uReveal, xs);
  float density = clamp(envelope(xs) / T_R_MOUTH, 0.25, 1.0);
  float energy = (size * size) / (total * total);
  vColor = col * uIntensity * fade * vis * density * energy * (1.0 + heat * 1.5);
}
`,
    q0 = `
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 5.0;
  float a = exp(-d * d * 2.0) + exp(-d * 1.7) * 0.12;
  if (a < 0.004) discard;
  gl_FragColor = vec4(vColor * a, 1.0);
}
`,
    Zl = class {
      points;
      uniforms;
      constructor(t, e, n, s) {
        let r = Ms(7),
          o = new Float32Array(e * 4);
        for (let c = 0; c < e; c++) {
          let h = r() < 0.6,
            u = h
              ? Math.floor(r() * t.heroes)
              : t.heroes + Math.floor(r() * Math.max(1, t.count - t.heroes));
          ((o[c * 4 + 0] = Math.min(t.count - 1, u)),
            (o[c * 4 + 1] = 0.035 + r() * 0.055),
            (o[c * 4 + 2] = r()),
            (o[c * 4 + 3] = h ? 1.4 + r() * 1.8 : 0.9 + r() * 1));
        }
        let a = new ge();
        (a.setAttribute("position", new pe(new Float32Array(e * 3), 3)),
          a.setAttribute("aSpark", new pe(o, 4)),
          (this.uniforms = { uIntensity: { value: 1.6 } }));
        let l = new oe({
          uniforms: {
            ...this.uniforms,
            uPath: { value: t.texture },
            uParams: { value: t.paramsTexture },
            uPalette: { value: s },
            uSamples: { value: t.samples },
            uResolution: n.uResolution,
            uPixelRatio: n.uPixelRatio,
            uTime: n.uTime,
            uFlow: n.uFlow,
            uFocus: n.uFocus,
            uAperture: n.uAperture,
            uReveal: n.uReveal,
            uIgnite: n.uIgnite,
            uHueShift: n.uHueShift,
          },
          vertexShader: X0,
          fragmentShader: q0,
          transparent: !0,
          depthWrite: !1,
          blending: ln,
        });
        ((this.points = new ss(a, l)),
          (this.points.frustumCulled = !1),
          (this.points.renderOrder = 3));
      }
      dispose() {
        (this.points.geometry.dispose(), this.points.material.dispose());
      }
    },
    lr = new C(1, 0, 0),
    ii = (i) => new C(0, Math.sin(i), Math.cos(i)),
    Y0 = (i) => new C(0, Math.cos(i), -Math.sin(i)),
    jt = (i, t, e) => new C(i, Math.sin(e) * t, Math.cos(e) * t),
    Fl = new C(),
    uu = new C(),
    du = new C(),
    fu = new C(),
    Nl = new C();
  function pu(i, t, e) {
    for (let n = 0; n < i.length; n += 3)
      if (
        (Fl.fromArray(t, i[n] * 3),
        uu.fromArray(t, i[n + 1] * 3),
        du.fromArray(t, i[n + 2] * 3),
        Nl.subVectors(uu, Fl).cross(du.sub(Fl)),
        !(Nl.lengthSq() < 1e-16))
      ) {
        if ((fu.fromArray(e, i[n] * 3), Nl.dot(fu) < 0))
          for (let s = 0; s < i.length; s += 3) {
            let r = i[s + 1];
            ((i[s + 1] = i[s + 2]), (i[s + 2] = r));
          }
        return;
      }
  }
  function sc(i, t, e, n, s = !1) {
    let r = i.length,
      o = new C(),
      a = [];
    for (let b = 0; b < r; b++) {
      let S = s ? i[(b - 1 + r) % r] : i[Math.max(0, b - 1)],
        R = s ? i[(b + 1) % r] : i[Math.min(r - 1, b + 1)];
      o.subVectors(R, S).normalize();
      let w = t[Math.min(b, t.length - 1)],
        I = w.clone().addScaledVector(o, -w.dot(o)).normalize(),
        L = new C().crossVectors(o, I).normalize();
      a.push({ p: i[b], N: I, B: L, T: o.clone() });
    }
    s && a.push(a[0]);
    let l = e / 2,
      c = n / 2,
      h = [
        [c, l],
        [c, -l],
        [-c, -l],
        [-c, l],
      ],
      u = [
        [1, 0],
        [0, -1],
        [-1, 0],
        [0, 1],
      ],
      d = [],
      p = [],
      g = [],
      v = new C(),
      m = new C(),
      f = (b, S) => (
        d.push(b.x, b.y, b.z),
        p.push(S.x, S.y, S.z),
        d.length / 3 - 1
      );
    for (let b = 0; b < 4; b++) {
      let S = h[b],
        R = h[(b + 1) % 4],
        w = u[b],
        I = d.length / 3;
      for (let M of a) {
        m.copy(M.N).multiplyScalar(w[0]).addScaledVector(M.B, w[1]);
        for (let y of [S, R])
          (v.copy(M.p).addScaledVector(M.N, y[0]).addScaledVector(M.B, y[1]),
            f(v, m));
      }
      let L = [];
      for (let M = 0; M < a.length - 1; M++) {
        let y = I + M * 2;
        L.push(y, y + 1, y + 2, y + 1, y + 3, y + 2);
      }
      pu(L, d, p);
      for (let M of L) g.push(M);
    }
    if (!s)
      for (let b of [0, a.length - 1]) {
        let S = a[b],
          R = S.T.clone().multiplyScalar(b === 0 ? -1 : 1),
          w = h.map(
            (L) => (
              v.copy(S.p).addScaledVector(S.N, L[0]).addScaledVector(S.B, L[1]),
              f(v, R)
            ),
          ),
          I = [w[0], w[1], w[2], w[0], w[2], w[3]];
        pu(I, d, p);
        for (let L of I) g.push(L);
      }
    let T = new ge();
    return (
      T.setAttribute("position", new ee(d, 3)),
      T.setAttribute("normal", new ee(p, 3)),
      T.setIndex(g),
      T
    );
  }
  function ne(i, t, e, n, s = 128) {
    let r = [],
      o = [];
    for (let a = 0; a < s; a++) {
      let l = (a / s) * Math.PI * 2;
      (r.push(jt(i, t, l)), o.push(ii(l)));
    }
    return sc(r, o, e, n, !0);
  }
  function gn(i, t, e, n, s) {
    return sc([i, t], [e, e], n, s, !1);
  }
  function la(i, t, e, n, s, r, o) {
    let a = [],
      l = [];
    for (let c = 0; c <= s; c++) {
      let h = i + ((t - i) * c) / s;
      (a.push(jt(h, n(h), e)), l.push(ii(e)));
    }
    return sc(a, l, r, o, !1);
  }
  function Z0(i, t, e) {
    let n = new C().subVectors(e, t),
      s = n.length(),
      r = new Ve().setFromUnitVectors(new C(0, 1, 0), n.normalize()),
      o = new qt().compose(
        t.clone().add(e).multiplyScalar(0.5),
        r,
        new C(1, s, 1),
      );
    return i.applyMatrix4(o);
  }
  function Ol(i) {
    return (i.deleteAttribute("uv"), i);
  }
  function ca(i, t, e, n) {
    let s = new qt().makeBasis(lr, Y0(e), ii(e));
    return (s.setPosition(jt(i, t, e)), s.scale(n));
  }
  var Bl = () => ({ dark: [], mid: [], bright: [], glow: [], glowCool: [] }),
    mu = new wt(4.2, 1.9, 0.62),
    gu = new wt(0.55, 1.7, 2.6),
    $l = class {
      group = new Ke();
      mouthGroup = new Ke();
      barrelGroup = new Ke();
      flangeGroup = new Ke();
      materials;
      glowMats;
      chase = [];
      windows;
      lights = [];
      tmpColor = new wt();
      constructor() {
        let t = new Nn({ color: mu.clone() }),
          e = new Nn({ color: gu.clone() });
        ((this.glowMats = [t, e]),
          (this.materials = {
            dark: new xi({ color: 3817032, metalness: 0.86, roughness: 0.38 }),
            mid: new xi({ color: 7041406, metalness: 0.9, roughness: 0.32 }),
            bright: new xi({ color: 13817308, metalness: 1, roughness: 0.17 }),
            glow: t,
            glowCool: e,
            light: new Nn({ color: 16777215 }),
          }));
        let n = Bl(),
          s = Bl(),
          r = Bl();
        (this.buildMouth(n),
          this.buildBarrels(s),
          this.buildFlange(r),
          this.addParts(this.mouthGroup, n),
          this.addParts(this.barrelGroup, s),
          this.addParts(this.flangeGroup, r),
          this.addChase(
            this.mouthGroup,
            he,
            He + 0.092,
            56,
            new wt(3.2, 1.5, 0.5),
            0.55,
            4,
            0,
          ));
        for (let [o, a] of [_n, si, ni].entries())
          (this.addChase(
            this.barrelGroup,
            a - 0.075,
            nn + 0.122,
            28,
            new wt(3.4, 1.7, 0.6),
            -0.8,
            2,
            o * 0.33,
          ),
            this.addChase(
              this.barrelGroup,
              a + 0.075,
              nn + 0.122,
              28,
              new wt(0.5, 1.6, 2.6),
              0.6,
              3,
              o * 0.21,
            ));
        (this.addFlangeDetail(),
          this.group.add(this.mouthGroup, this.barrelGroup, this.flangeGroup),
          this.addLights());
      }
      buildMouth(t) {
        (t.dark.push(ne(he, He, 0.16, 0.17, 192)),
          t.mid.push(ne(he - 0.13, He + 0.07, 0.06, 0.09, 192)),
          t.mid.push(ne(he + 0.15, He - 0.06, 0.06, 0.07, 192)),
          t.bright.push(ne(he - 0.05, He + 0.095, 0.022, 0.02, 192)),
          t.bright.push(ne(he + 0.05, He + 0.095, 0.022, 0.02, 192)),
          t.glow.push(ne(he + 0.09, He - 0.1, 0.014, 0.012, 192)));
        for (let o = 0; o < 84; o++) {
          let a = (o / 84) * ve;
          t.mid.push(
            gn(
              jt(he + 0.02, He - 0.08, a),
              jt(he + 0.08, He - 0.28, a),
              lr,
              0.011,
              0.03,
            ),
          );
        }
        for (let o = 0; o < 20; o++) {
          let a = ((o + 0.5) / 20) * ve,
            l = o % 2 === 0 ? 0.85 : 0.6,
            c = jt(he - 0.06, He + 0.05, a),
            h = jt(he - l, He + l * 0.55, a);
          (t.mid.push(Z0(Ol(new Ws(0.034, 1, 6)), c, h)),
            t.glow.push(Ol(new vi(0.024, 10, 8)).translate(h.x, h.y, h.z)),
            t.dark.push(
              gn(
                jt(he - 0.12, He + 0.03, a),
                jt(he + 0.1, He + 0.03, a),
                ii(a),
                0.07,
                0.05,
              ),
            ));
        }
        let e = he + 0.08,
          n = _n - 0.05,
          s = [0, 0.3, 0.58, 0.82, 1].map((o) => e + (n - e) * o),
          r = 18;
        for (let o = 0; o < r; o++) {
          let a = (o / r) * ve;
          (t.dark.push(la(e, n, a, Tn, 30, 0.05, 0.066)),
            t.bright.push(la(e, n, a, (l) => Tn(l) + 0.037, 30, 0.012, 0.008)));
        }
        for (let o of s.slice(1, -1)) t.mid.push(ne(o, Tn(o), 0.04, 0.05, 144));
        for (let o = 0; o < s.length - 1; o++) {
          let a = s[o],
            l = s[o + 1];
          for (let c = 0; c < r; c++) {
            let h = (c / r) * ve,
              u = ((c + 1) / r) * ve,
              d = ii((h + u) / 2),
              p = Tn(a) - 0.006,
              g = Tn(l) - 0.006;
            (t.mid.push(gn(jt(a, p, h), jt(l, g, u), d, 0.017, 0.02)),
              t.mid.push(gn(jt(a, p, u), jt(l, g, h), d, 0.017, 0.02)));
          }
        }
      }
      buildBarrels(t) {
        for (let n of [_n, si, ni])
          (t.dark.push(ne(n, nn + 0.05, 0.2, 0.13, 144)),
            t.mid.push(ne(n - 0.13, nn + 0.08, 0.04, 0.07, 144)),
            t.mid.push(ne(n + 0.13, nn + 0.08, 0.04, 0.07, 144)),
            t.bright.push(ne(n, nn + 0.118, 0.05, 0.012, 144)),
            t.glow.push(ne(n, nn - 0.03, 0.03, 0.01, 144)));
        let e = 12;
        for (let [n, s] of [
          [_n, si],
          [si, ni],
        ]) {
          let r = n + 0.1,
            o = s - 0.1,
            a = (n + s) / 2;
          for (let l = 0; l < e; l++) {
            let c = ((l + 0.5) / e) * ve,
              h = l % 3 === 0;
            (t.dark.push(
              la(r, o, c, Tn, 18, h ? 0.075 : 0.045, h ? 0.085 : 0.055),
            ),
              h &&
                t.bright.push(
                  la(r, o, c, (u) => Tn(u) + 0.045, 18, 0.014, 0.008),
                ));
          }
          t.mid.push(ne(a, Tn(a), 0.035, 0.045, 128));
          for (let [l, c] of [
            [r, a],
            [a, o],
          ])
            for (let h = 0; h < e; h++) {
              let u = ((h + 0.5) / e) * ve,
                d = ((h + 1.5) / e) * ve,
                p = ii((u + d) / 2),
                g = Tn(l) - 0.006,
                v = Tn(c) - 0.006;
              (t.mid.push(gn(jt(l, g, u), jt(c, v, d), p, 0.016, 0.02)),
                t.mid.push(gn(jt(l, g, d), jt(c, v, u), p, 0.016, 0.02)));
            }
        }
      }
      buildFlange(t) {
        let e = Ii;
        (t.dark.push(ne(e, 0.56, 0.34, 0.24, 144)),
          t.dark.push(ne(e, 1.12, 0.075, 1, 224)),
          t.dark.push(ne(e, 1.73, 0.26, 0.24, 224)),
          t.mid.push(ne(e - 0.15, 1.87, 0.035, 0.05, 224)),
          t.mid.push(ne(e + 0.15, 1.87, 0.035, 0.05, 224)),
          t.bright.push(ne(e - 0.135, 1.6, 0.012, 0.018, 224)),
          t.bright.push(ne(e - 0.175, 0.62, 0.012, 0.03, 144)),
          t.glow.push(ne(e - 0.05, 0.45, 0.02, 0.012, 128)),
          t.glowCool.push(ne(e - 0.135, 1.68, 0.006, 0.006, 224)));
        for (let n = 0; n < 28; n++) {
          let s = (n / 28) * ve;
          (t.mid.push(
            gn(jt(e - 0.072, 0.66, s), jt(e - 0.072, 1.6, s), lr, 0.03, 0.07),
          ),
            t.mid.push(
              gn(jt(e + 0.072, 0.66, s), jt(e + 0.072, 1.6, s), lr, 0.03, 0.07),
            ));
        }
        for (let n = 0; n < 8; n++) {
          let s = (n / 8) * ve;
          for (let r of [-1, 1])
            t.mid.push(
              gn(
                jt(ni + 0.12, nn + 0.07, s),
                jt(e - 0.2, 1.3, s + r * 0.28),
                ii(s),
                0.03,
                0.03,
              ),
            );
        }
        (t.mid.push(ne(e - 0.2, 1.3, 0.05, 0.06, 192)),
          t.dark.push(ne(e + 0.42, 0.47, 0.5, 0.07, 128)),
          t.mid.push(ne(e + 0.3, 0.53, 0.05, 0.06, 128)),
          t.bright.push(ne(e + 0.62, 0.52, 0.04, 0.04, 128)));
        for (let n = 0; n < 6; n++) {
          let s = (n / 6) * ve + 0.3,
            r = 0.7 + (n % 3) * 0.38,
            o = jt(e, 1.84 + r, s);
          (t.mid.push(gn(jt(e, 1.84, s), o, lr, 0.022, 0.022)),
            t.mid.push(
              gn(
                jt(e - 0.12, 1.84 + r * 0.6, s),
                jt(e + 0.12, 1.84 + r * 0.6, s),
                ii(s),
                0.015,
                0.015,
              ),
            ),
            (n % 2 === 0 ? t.glow : t.glowCool).push(
              Ol(new vi(0.028, 10, 8)).translate(o.x, o.y, o.z),
            ));
        }
      }
      addFlangeDetail() {
        let t = Ms(99),
          e = Ii,
          n = e - 0.0375,
          s = new On(1, 1, 1),
          r = 190,
          o = new $n(s, this.materials.mid, r),
          a = new C();
        for (let m = 0; m < r; m++) {
          let T =
              ((Math.floor(t() * 28) + 0.5) / 28) * ve +
              (t() - 0.5) * (ve / 28) * 0.45,
            b = 0.72 + t() * 0.84,
            S = 0.012 + t() * 0.035;
          (a.set(S, 0.03 + t() * 0.07, 0.03 + t() * 0.12),
            o.setMatrixAt(m, ca(n - S / 2, b, T, a)));
        }
        ((o.instanceMatrix.needsUpdate = !0), this.flangeGroup.add(o));
        let l = new rs(0.5, 0.5, 1, 8).rotateZ(Math.PI / 2),
          c = new $n(l, this.materials.bright, 64);
        for (let m = 0; m < 64; m++) {
          let f = (m / 64) * ve;
          c.setMatrixAt(m, ca(e - 0.14, 1.73, f, a.set(0.03, 0.03, 0.03)));
        }
        ((c.instanceMatrix.needsUpdate = !0), this.flangeGroup.add(c));
        let h = 132,
          u = new $n(s, this.materials.light, h),
          d = new Float32Array(h),
          p = new Float32Array(h),
          g = [],
          v = [0.8, 0.98, 1.2, 1.44];
        for (let m = 0; m < h; m++) {
          let T = ((Math.floor(t() * 28) + 0.5) / 28) * ve + (t() - 0.5) * 0.06,
            b = v[m % v.length] + (t() - 0.5) * 0.04;
          (u.setMatrixAt(
            m,
            ca(n - 0.004, b, T, a.set(0.01, 0.035 + t() * 0.05, 0.016)),
          ),
            (d[m] = t() < 0.18 ? 0 : 0.5 + t() * 1.5),
            (p[m] = 0.3 + t() * 2.5),
            g.push(t() < 0.22 ? new wt(0.5, 1.5, 2.4) : new wt(3, 1.55, 0.55)),
            u.setColorAt(m, g[m]));
        }
        ((u.instanceMatrix.needsUpdate = !0),
          this.flangeGroup.add(u),
          (this.windows = { mesh: u, base: d, rate: p, colors: g }));
      }
      addChase(t, e, n, s, r, o, a, l) {
        let c = new $n(new On(1, 1, 1), this.materials.light, s),
          h = new C(0.03, 0.045, 0.012);
        for (let u = 0; u < s; u++)
          (c.setMatrixAt(u, ca(e, n, (u / s) * ve, h)), c.setColorAt(u, r));
        ((c.instanceMatrix.needsUpdate = !0),
          t.add(c),
          this.chase.push({
            mesh: c,
            count: s,
            color: r,
            speed: o,
            waves: a,
            offset: l,
          }));
      }
      addParts(t, e) {
        Object.keys(e).forEach((n) => {
          let s = e[n];
          if (!s.length) return;
          let r = ru(s, !1);
          if ((s.forEach((a) => a.dispose()), !r)) return;
          let o = new re(r, this.materials[n]);
          t.add(o);
        });
      }
      addLights() {
        let t = [
          [he + 0.35, 16754784, 30],
          [cr, 16765608, 36],
          [(_n + ni) / 2, 16763032, 20],
          [Ii - 0.35, 16769732, 16],
        ];
        for (let [e, n, s] of t) {
          let r = new Zs(n, s, 0, 2);
          (r.position.set(e, 0, 0),
            this.group.add(r),
            this.lights.push({ light: r, base: s }));
        }
      }
      update(t, e, n, s) {
        ((this.mouthGroup.rotation.x += e * 0.07 * s),
          (this.barrelGroup.rotation.x -= e * 0.11 * s),
          (this.flangeGroup.rotation.x += e * 0.04 * s));
        let r = 1 + Math.sin(t * 9.1) * 0.025 + Math.sin(t * 23.7) * 0.015;
        for (let { light: a, base: l } of this.lights) a.intensity = l * n * r;
        (this.glowMats[0].color.copy(mu).multiplyScalar(Math.max(0.04, n)),
          this.glowMats[1].color.copy(gu).multiplyScalar(Math.max(0.04, n)));
        for (let a of this.chase) {
          for (let l = 0; l < a.count; l++) {
            let c = (l / a.count) * a.waves - t * a.speed + a.offset,
              h = Math.pow(0.5 + 0.5 * Math.cos(c * ve), 14);
            (this.tmpColor.copy(a.color).multiplyScalar((0.1 + h * 1.6) * n),
              a.mesh.setColorAt(l, this.tmpColor));
          }
          a.mesh.instanceColor && (a.mesh.instanceColor.needsUpdate = !0);
        }
        let o = this.windows;
        for (let a = 0; a < o.base.length; a++) {
          let l = 0.72 + 0.28 * Math.sin(t * o.rate[a] + a * 1.7);
          (this.tmpColor.copy(o.colors[a]).multiplyScalar(o.base[a] * l * n),
            o.mesh.setColorAt(a, this.tmpColor));
        }
        o.mesh.instanceColor && (o.mesh.instanceColor.needsUpdate = !0);
      }
      dispose() {
        (this.group.traverse((t) => {
          t instanceof re && t.geometry.dispose();
        }),
          Object.values(this.materials).forEach((t) => t.dispose()));
      }
    },
    $0 = `
varying vec3 vWorld;
varying vec3 vNormalW;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,
    K0 = `
${ys}
uniform float uTime;
uniform float uFlow;
uniform float uIntensity;
varying vec3 vWorld;
varying vec3 vNormalW;
${Ss}
void main() {
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = abs(dot(normalize(vNormalW), V));
  float fres = pow(1.0 - ndv, 2.5);
  float x = vWorld.x;
  vec2 around = normalize(vWorld.yz + 1e-5);
  float t = uTime * uFlow;
  float n = snoise(vec3(x * 2.2 - t * 2.8, around * 1.4 + vec2(0.0, t * 0.15)));
  float n2 = snoise(vec3(x * 5.5 - t * 5.2, around * 3.1 - vec2(t * 0.2, 0.0)));
  float streak = smoothstep(0.1, 0.95, n * 0.65 + n2 * 0.35);
  float axial = smoothstep(X_MOUTH - 0.3, X_MOUTH + 0.9, x) * (1.0 - smoothstep(X_FLANGE + 0.1, X_FLANGE + 1.3, x));
  float throat = exp(-sq((x - CORE_X) / 1.3));
  vec3 col = mix(vec3(1.0, 0.42, 0.11), vec3(1.0, 0.86, 0.66), clamp(streak * 0.6 + throat * 0.45, 0.0, 1.0));
  float I = (0.09 + fres * 0.38 + streak * 0.32) * axial * (0.55 + throat * 1.4) * uIntensity;
  gl_FragColor = vec4(col * I, 1.0);
}
`,
    J0 = `
uniform float uSize;
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  mv.xy += position.xy * uSize;
  gl_Position = projectionMatrix * mv;
}
`,
    zl = `
uniform vec3 uColor;
uniform float uIntensity;
uniform float uFalloff;
uniform float uStretch;
varying vec2 vUv;
void main() {
  vec2 p = vUv * vec2(1.0, uStretch);
  float r2 = dot(p, p);
  float g = max(exp(-r2 * uFalloff) - exp(-uFalloff), 0.0);
  gl_FragColor = vec4(uColor * g * uIntensity, 1.0);
}
`,
    j0 = `
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
${Ss}
void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  vec2 d = vUv / max(r, 1e-4);
  float n = snoise(vec3(d * 2.3, r * 3.2 + uTime * 0.85));
  float n2 = snoise(vec3(d * 5.2 + 3.7, r * 6.5 + uTime * 1.55));
  float flame = smoothstep(-0.05, 0.95, n * 0.68 + n2 * 0.32);
  float fall = exp(-r * 3.4) * smoothstep(1.0, 0.5, r);
  vec3 col = mix(vec3(1.0, 0.3, 0.06), vec3(1.0, 0.74, 0.38), flame);
  gl_FragColor = vec4(col * flame * fall * uIntensity, 1.0);
}
`,
    Kl = class {
      group = new Ke();
      corePosition = new C(cr, 0, 0);
      plasma;
      sprites = [];
      constructor(t) {
        let e = [],
          n = he - 0.2,
          s = Ii + 1.4;
        for (let c = 0; c <= 140; c++) {
          let h = n + ((s - n) * c) / 140,
            u = Ci(he, _n, h),
            d = (Vl + (vu - Vl) * u) * 1.22 + 0.02;
          e.push(new ct(d, h));
        }
        let r = new Xs(e, 96).rotateZ(-Math.PI / 2);
        this.plasma = new oe({
          uniforms: {
            uTime: t.uTime,
            uFlow: t.uFlow,
            uIntensity: { value: 1 },
          },
          vertexShader: $0,
          fragmentShader: K0,
          transparent: !0,
          depthWrite: !1,
          side: je,
          blending: ln,
        });
        let o = new re(r, this.plasma);
        ((o.renderOrder = 1), this.group.add(o));
        let a = new Kn(1, 1),
          l = (c, h, u, d, p, g = !0) => {
            let v = { uSize: { value: u }, uIntensity: { value: d }, ...p },
              m = new oe({
                uniforms: v,
                vertexShader: J0,
                fragmentShader: c,
                transparent: !0,
                depthWrite: !1,
                depthTest: g,
                blending: ln,
              }),
              f = new re(a, m);
            (f.position.copy(h),
              (f.frustumCulled = !1),
              (f.renderOrder = 5),
              this.group.add(f),
              this.sprites.push({ uniforms: v, base: d }));
          };
        (l(zl, this.corePosition, 2.4, 4.5, {
          uColor: { value: new wt(1, 0.8, 0.6) },
          uFalloff: { value: 9 },
          uStretch: { value: 1 },
        }),
          l(
            zl,
            this.corePosition,
            11,
            0.35,
            {
              uColor: { value: new wt(1, 0.55, 0.25) },
              uFalloff: { value: 4 },
              uStretch: { value: 1.25 },
            },
            !1,
          ),
          l(
            zl,
            this.corePosition,
            9,
            1.4,
            {
              uColor: { value: new wt(1, 0.82, 0.68) },
              uFalloff: { value: 6 },
              uStretch: { value: 26 },
            },
            !1,
          ),
          l(j0, new C(he + 0.55, 0, 0), 5.2, 1.6, { uTime: t.uTime }));
      }
      update(t, e, n, s, r = 1) {
        let o = 1 + Math.sin(s * 1.3) * 0.05 + Math.sin(s * 3.7) * 0.025,
          a = t * e * o;
        ((this.plasma.uniforms.uIntensity.value = a * (1 + n * 1.5)),
          this.sprites.forEach((l, c) => {
            let h = c === 0 ? 1 + n * 2.5 : 1 + n;
            l.uniforms.uIntensity.value = l.base * a * h * (c === 2 ? r : 1);
          }));
      }
      dispose() {
        this.group.traverse((t) => {
          t instanceof re && (t.geometry.dispose(), t.material.dispose());
        });
      }
    },
    Q0 = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,
    t_ = `
uniform sampler2D tInput;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
vec3 tap(vec2 o, inout float wsum) {
  vec3 c = min(texture2D(tInput, vUv + o * uTexel).rgb, vec3(80.0));
  float w = 1.0 / (1.0 + max(max(c.r, c.g), c.b));
  wsum += w;
  return c * w;
}
void main() {
  float wsum = 0.0;
  vec3 c = tap(vec2(-1.0, -1.0), wsum) + tap(vec2(1.0, -1.0), wsum) + tap(vec2(-1.0, 1.0), wsum) + tap(vec2(1.0, 1.0), wsum);
  c /= wsum;
  float l = max(max(c.r, c.g), c.b);
  float soft = clamp(l - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float w = max(soft, l - uThreshold) / max(l, 1e-4);
  gl_FragColor = vec4(c * w, 1.0);
}
`,
    e_ = `
uniform sampler2D tInput;
uniform vec2 uTexel;
varying vec2 vUv;
vec3 s(float x, float y) { return texture2D(tInput, vUv + vec2(x, y) * uTexel).rgb; }
void main() {
  vec3 a = s(-2.0, 2.0), b = s(0.0, 2.0), c = s(2.0, 2.0);
  vec3 d = s(-2.0, 0.0), e = s(0.0, 0.0), f = s(2.0, 0.0);
  vec3 g = s(-2.0, -2.0), h = s(0.0, -2.0), i = s(2.0, -2.0);
  vec3 j = s(-1.0, 1.0), k = s(1.0, 1.0), l = s(-1.0, -1.0), m = s(1.0, -1.0);
  vec3 col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  gl_FragColor = vec4(col, 1.0);
}
`,
    n_ = `
uniform sampler2D tInput;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
vec3 s(float x, float y) { return texture2D(tInput, vUv + vec2(x, y) * uTexel).rgb; }
void main() {
  vec3 col = s(-1.0, 1.0) + s(0.0, 1.0) * 2.0 + s(1.0, 1.0)
           + s(-1.0, 0.0) * 2.0 + s(0.0, 0.0) * 4.0 + s(1.0, 0.0) * 2.0
           + s(-1.0, -1.0) + s(0.0, -1.0) * 2.0 + s(1.0, -1.0);
  gl_FragColor = vec4(col / 16.0 * uWeight, 1.0);
}
`,
    i_ = `
uniform sampler2D tInput;
uniform vec2 uLight;
uniform float uAspect;
uniform float uDensity;
uniform float uDecay;
uniform float uWeight;
uniform float uMaskRadius;
varying vec2 vUv;
#define SAMPLES 48
void main() {
  vec2 uv = vUv;
  vec2 delta = (uv - uLight) * uDensity / float(SAMPLES);
  float illum = 1.0;
  vec3 acc = vec3(0.0);
  for (int i = 0; i < SAMPLES; i++) {
    uv -= delta;
    vec2 d = (uv - uLight) * vec2(uAspect, 1.0);
    float mask = exp(-dot(d, d) / (uMaskRadius * uMaskRadius));
    acc += texture2D(tInput, uv).rgb * mask * illum;
    illum *= uDecay;
  }
  gl_FragColor = vec4(acc * uWeight, 1.0);
}
`,
    s_ = `
uniform sampler2D tInput;
uniform vec2 uStep;
varying vec2 vUv;
void main() {
  vec3 acc = vec3(0.0);
  float wsum = 0.0;
  for (int i = -7; i <= 7; i++) {
    float w = exp(-float(i * i) / 20.0);
    acc += texture2D(tInput, vUv + uStep * float(i)).rgb * w;
    wsum += w;
  }
  gl_FragColor = vec4(acc / wsum, 1.0);
}
`,
    r_ = `
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tRays;
uniform sampler2D tStreak;
uniform vec2 uLight;
uniform float uLightVis;
uniform float uAspect;
uniform float uTime;
uniform float uExposure;
uniform float uBloom;
uniform float uRays;
uniform float uStreak;
uniform float uGhosts;
uniform float uGrain;
uniform float uAberration;
uniform float uVignette;
uniform float uFade;
varying vec2 vUv;
#define sq(x) ((x) * (x))

const mat3 ACESInputMat = mat3(
  vec3(0.59719, 0.07600, 0.02840),
  vec3(0.35458, 0.90834, 0.13383),
  vec3(0.04823, 0.01566, 0.83777)
);
const mat3 ACESOutputMat = mat3(
  vec3(1.60475, -0.10208, -0.00327),
  vec3(-0.53108, 1.10813, -0.07276),
  vec3(-0.07367, -0.00605, 1.07602)
);
vec3 RRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}
vec3 acesFitted(vec3 c) {
  c = ACESInputMat * c;
  c = RRTAndODTFit(c);
  c = ACESOutputMat * c;
  return clamp(c, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 ghost(vec2 uv, vec2 center, float radius, vec3 tint) {
  vec2 d = (uv - center) * vec2(uAspect, 1.0);
  float r = length(d) / radius;
  float disc = smoothstep(1.0, 0.7, r);
  float rim = smoothstep(1.0, 0.9, r) - smoothstep(0.9, 0.75, r);
  return tint * (disc * 0.3 + rim * 0.7);
}

void main() {
  vec2 uv = vUv;
  vec2 dc = uv - 0.5;
  float r2 = dot(dc, dc);
  vec2 off = dc * r2 * uAberration;
  vec3 col = vec3(
    texture2D(tScene, uv - off).r,
    texture2D(tScene, uv).g,
    texture2D(tScene, uv + off).b
  );

  vec3 bloom = vec3(
    texture2D(tBloom, uv - off * 2.0).r,
    texture2D(tBloom, uv).g,
    texture2D(tBloom, uv + off * 2.0).b
  );
  col += bloom * uBloom;
  col += texture2D(tRays, uv).rgb * uRays * vec3(1.0, 0.76, 0.52);
  col += texture2D(tStreak, uv).rgb * uStreak * vec3(0.92, 0.94, 1.1);

  // lens ghosts mirrored through the frame centre + a chromatic halo
  vec2 axis = vec2(0.5) - uLight;
  vec3 g = vec3(0.0);
  g += ghost(uv, uLight + axis * 0.42, 0.022, vec3(0.3, 0.55, 1.0));
  g += ghost(uv, uLight + axis * 0.86, 0.05, vec3(1.0, 0.58, 0.28)) * 0.6;
  g += ghost(uv, uLight + axis * 1.34, 0.016, vec3(0.55, 1.0, 0.6));
  g += ghost(uv, uLight + axis * 1.72, 0.095, vec3(0.6, 0.35, 1.0)) * 0.45;
  vec2 hd = (uv - uLight) * vec2(uAspect, 1.0);
  float hr = length(hd);
  vec3 halo = vec3(
    exp(-sq((hr - 0.220) / 0.014)),
    exp(-sq((hr - 0.229) / 0.014)),
    exp(-sq((hr - 0.238) / 0.014))
  );
  g += halo * 0.12 * smoothstep(-0.05, 0.25, hd.x);
  col += g * 0.3 * uGhosts * uLightVis;

  col *= uExposure * uFade;
  col = acesFitted(col);
  col = toSRGB(col);

  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(col * vec3(0.93, 0.98, 1.07), col * vec3(1.04, 1.0, 0.95), smoothstep(0.12, 0.7, l));

  float vig = smoothstep(1.25, 0.3, length(dc * vec2(1.0, 0.85)) * 1.55);
  col *= mix(1.0 - uVignette, 1.0, vig);

  float n = hash12(gl_FragCoord.xy + fract(uTime * 13.7) * 431.0) + hash12(gl_FragCoord.xy * 1.31 + fract(uTime * 7.3) * 197.0) - 1.0;
  col += n * uGrain * (1.0 - l * 0.6);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,
    Hl = 6,
    ar = () =>
      new Le(1, 1, {
        type: en,
        depthBuffer: !1,
        stencilBuffer: !1,
        minFilter: Ae,
        magFilter: Ae,
      }),
    xs = (i, t, e = Qe) =>
      new oe({
        uniforms: t,
        vertexShader: Q0,
        fragmentShader: i,
        depthTest: !1,
        depthWrite: !1,
        blending: e,
      }),
    Jl = class extends mn {
      lightUv = new ct(0.5, 0.5);
      lightVisibility = 1;
      fade = 1;
      time = 0;
      streakScale = 1;
      settings;
      mips = Array.from({ length: Hl }, ar);
      rtRaysA = ar();
      rtRaysB = ar();
      rtStreakA = ar();
      rtStreakB = ar();
      prefilterMat;
      downMat;
      upMat;
      raysMat;
      streakMat;
      compositeMat;
      quad = new vs();
      aspect = 1;
      size = new ct(1, 1);
      constructor(t) {
        (super(),
          (this.settings = t),
          (this.prefilterMat = xs(t_, {
            tInput: { value: null },
            uTexel: { value: new ct() },
            uThreshold: { value: 1 },
            uKnee: { value: 0.5 },
          })),
          (this.downMat = xs(e_, {
            tInput: { value: null },
            uTexel: { value: new ct() },
          })),
          (this.upMat = xs(
            n_,
            {
              tInput: { value: null },
              uTexel: { value: new ct() },
              uWeight: { value: 1 },
            },
            ln,
          )),
          (this.raysMat = xs(i_, {
            tInput: { value: null },
            uLight: { value: this.lightUv },
            uAspect: { value: 1 },
            uDensity: { value: 0.95 },
            uDecay: { value: 0.958 },
            uWeight: { value: 0.05 },
            uMaskRadius: { value: 0.32 },
          })),
          (this.streakMat = xs(s_, {
            tInput: { value: null },
            uStep: { value: new ct() },
          })),
          (this.compositeMat = xs(r_, {
            tScene: { value: null },
            tBloom: { value: this.mips[0].texture },
            tRays: { value: this.rtRaysB.texture },
            tStreak: { value: this.rtStreakA.texture },
            uLight: { value: this.lightUv },
            uLightVis: { value: 1 },
            uAspect: { value: 1 },
            uTime: { value: 0 },
            uExposure: { value: 1 },
            uBloom: { value: 0.2 },
            uRays: { value: 1 },
            uStreak: { value: 1 },
            uGhosts: { value: 1 },
            uGrain: { value: 0.04 },
            uAberration: { value: 0.02 },
            uVignette: { value: 0.4 },
            uFade: { value: 1 },
          })));
      }
      setSize(t, e) {
        this.size.set(t, e);
        let n = t,
          s = e;
        for (let a of this.mips)
          ((n = Math.max(1, Math.round(n / 2))),
            (s = Math.max(1, Math.round(s / 2))),
            a.setSize(n, s));
        let r = Math.max(1, Math.round(t / 4)),
          o = Math.max(1, Math.round(e / 4));
        (this.rtRaysA.setSize(r, o),
          this.rtRaysB.setSize(r, o),
          this.rtStreakA.setSize(r, Math.max(1, Math.round(e / 6))),
          this.rtStreakB.setSize(r, Math.max(1, Math.round(e / 6))),
          (this.aspect = t / Math.max(1, e)));
      }
      draw(t, e, n) {
        ((this.quad.material = e), t.setRenderTarget(n), this.quad.render(t));
      }
      render(t, e, n) {
        let s = this.settings,
          r = t.autoClear;
        t.autoClear = !1;
        let o = this.prefilterMat.uniforms;
        ((o.tInput.value = n.texture),
          o.uTexel.value.set(1 / this.size.x, 1 / this.size.y),
          (o.uThreshold.value = s.bloomThreshold),
          (o.uKnee.value = Math.max(0.05, s.bloomThreshold * 0.5)),
          this.draw(t, this.prefilterMat, this.mips[0]));
        let a = this.downMat.uniforms;
        for (let p = 1; p < Hl; p++) {
          let g = this.mips[p - 1];
          ((a.tInput.value = g.texture),
            a.uTexel.value.set(1 / g.width, 1 / g.height),
            this.draw(t, this.downMat, this.mips[p]));
        }
        let l = this.raysMat.uniforms;
        ((l.uAspect.value = this.aspect),
          (l.tInput.value = this.mips[1].texture),
          (l.uDensity.value = 0.95),
          (l.uDecay.value = 0.958),
          (l.uWeight.value = 0.055),
          (l.uMaskRadius.value = 0.26),
          this.draw(t, this.raysMat, this.rtRaysA),
          (l.tInput.value = this.rtRaysA.texture),
          (l.uDensity.value = 0.22),
          (l.uDecay.value = 0.99),
          (l.uWeight.value = 1 / 36),
          (l.uMaskRadius.value = 10),
          this.draw(t, this.raysMat, this.rtRaysB));
        let c = this.streakMat.uniforms,
          h = 1 / this.rtStreakA.width;
        ((c.tInput.value = this.mips[1].texture),
          c.uStep.value.set(h * 1.5, 0),
          this.draw(t, this.streakMat, this.rtStreakA),
          (c.tInput.value = this.rtStreakA.texture),
          c.uStep.value.set(h * 6, 0),
          this.draw(t, this.streakMat, this.rtStreakB),
          (c.tInput.value = this.rtStreakB.texture),
          c.uStep.value.set(h * 20, 0),
          this.draw(t, this.streakMat, this.rtStreakA));
        let u = this.upMat.uniforms;
        u.uWeight.value = s.bloomRadius;
        for (let p = Hl - 1; p > 0; p--) {
          let g = this.mips[p];
          ((u.tInput.value = g.texture),
            u.uTexel.value.set(1 / g.width, 1 / g.height),
            this.draw(t, this.upMat, this.mips[p - 1]));
        }
        let d = this.compositeMat.uniforms;
        ((d.tScene.value = n.texture),
          (d.uLightVis.value = this.lightVisibility),
          (d.uAspect.value = this.aspect),
          (d.uTime.value = this.time),
          (d.uExposure.value = s.exposure),
          (d.uBloom.value = s.bloomStrength),
          (d.uRays.value = s.rays),
          (d.uStreak.value = s.streak * this.streakScale),
          (d.uGhosts.value = s.ghosts),
          (d.uGrain.value = s.grain),
          (d.uAberration.value = s.aberration),
          (d.uVignette.value = s.vignette),
          (d.uFade.value = this.fade),
          this.draw(t, this.compositeMat, this.renderToScreen ? null : e),
          (t.autoClear = r));
      }
      dispose() {
        ([
          ...this.mips,
          this.rtRaysA,
          this.rtRaysB,
          this.rtStreakA,
          this.rtStreakB,
        ].forEach((t) => t.dispose()),
          [
            this.prefilterMat,
            this.downMat,
            this.upMat,
            this.raysMat,
            this.streakMat,
            this.compositeMat,
          ].forEach((t) => t.dispose()),
          this.quad.dispose());
      }
    },
    o_ = {
      exposure: 1,
      bloomStrength: 0.2,
      bloomRadius: 0.85,
      bloomThreshold: 1.5,
      rays: 0.42,
      streak: 0.4,
      ghosts: 0.6,
      grain: 0.04,
      aberration: 0.012,
      vignette: 0.42,
      aperture: 0.0032,
      threadIntensity: 1,
      threadWidth: 1,
      sparkIntensity: 1.6,
      chaos: 1,
      flow: 1,
      spin: 1,
      coreIntensity: 1,
      hueShift: 0,
      dust: 1,
      embers: 1,
      autoCamera: !0,
    },
    xe = {
      fadeIn: 1.4,
      revealStart: 0.25,
      mouthAt: 2.9,
      flangeAt: 3.45,
      endAt: 4.6,
      settle: 6,
    },
    a_ = new ct();
  function l_(i) {
    return i < xe.revealStart
      ? ua - 2
      : i < xe.mouthAt
        ? ha(
            ua - 2,
            he,
            hu((i - xe.revealStart) / (xe.mouthAt - xe.revealStart)),
          )
        : i < xe.flangeAt
          ? ha(he, Ii, (i - xe.mouthAt) / (xe.flangeAt - xe.mouthAt))
          : i < xe.endAt
            ? ha(Ii, _u + 2, hu((i - xe.flangeAt) / (xe.endAt - xe.flangeAt)))
            : 1e3;
  }
  function c_(i) {
    let t = Ci(xe.mouthAt - 0.2, xe.flangeAt, i),
      e = Math.exp(-Math.pow((i - xe.flangeAt - 0.15) / 0.35, 2)) * 0.9;
    return t + e;
  }
  var jl = class {
    settings;
    stats;
    renderer;
    scene = new gi();
    camera;
    container;
    profile;
    shared = R0();
    composer;
    cinematic;
    field;
    ribbons;
    sparks;
    structure;
    core;
    stars;
    dust;
    embers;
    nebula;
    palette;
    orbit;
    raycaster = new Js();
    resizeObserver;
    raf = 0;
    running = !1;
    time = 0;
    introTime = 0;
    last = 0;
    dpr = 1;
    width = 1;
    height = 1;
    spinAngle = 0;
    surgeAt = -100;
    freeCamera = !1;
    zoom = 1;
    zoomTarget = 1;
    capture = null;
    cameraPose = null;
    pointer = {
      ndc: new ct(0, 0),
      smooth: new ct(0, 0),
      parallax: new ct(0, 0),
      inside: !1,
      lastMove: -10,
      force: 0,
      downAt: new ct(),
      downTime: 0,
    };
    perf = {
      ema: 1 / 60,
      frames: 0,
      fpsAcc: 0,
      fpsFrames: 0,
      lastAdapt: 0,
      ceiling: 1 / 0,
    };
    constructor(t, e = {}) {
      this.container = t;
      let n = e.quality ?? "high";
      ((this.profile = w0[n]),
        (this.settings = { ...o_, ...e.settings }),
        (this.renderer = new jo({
          antialias: !1,
          alpha: !1,
          stencil: !1,
          powerPreference: "high-performance",
        })),
        (this.renderer.toneMapping = pn),
        this.renderer.setClearColor(0, 1),
        t.appendChild(this.renderer.domElement),
        this.renderer.domElement.classList.add("loom-canvas"),
        (this.width = Math.max(1, t.clientWidth)),
        (this.height = Math.max(1, t.clientHeight)),
        (this.dpr = Math.min(
          window.devicePixelRatio || 1,
          this.profile.maxDpr,
        )),
        this.renderer.setPixelRatio(this.dpr),
        this.renderer.setSize(this.width, this.height, !1),
        (this.camera = new we(33, this.width / this.height, 0.1, 400)),
        (this.palette = P0()),
        (this.nebula = U0(this.renderer, n === "low" ? 512 : 1024)),
        (this.scene.background = this.nebula.background),
        (this.scene.backgroundIntensity = 1),
        (this.scene.environment = this.nebula.environment),
        (this.scene.environmentIntensity = 1.1),
        (this.field = new ql(
          this.renderer,
          {
            count: this.profile.threads,
            heroes: this.profile.heroes,
            samples: this.profile.samples,
          },
          this.shared,
        )),
        (this.ribbons = new Yl(this.field, this.shared, this.palette)),
        (this.sparks = new Zl(
          this.field,
          this.profile.sparks,
          this.shared,
          this.palette,
        )),
        (this.structure = new $l()),
        (this.core = new Kl(this.shared)),
        (this.stars = new Gl(this.profile.stars, this.shared)),
        (this.dust = new Wl(this.profile.dust, this.shared)),
        (this.embers = new Xl(this.profile.embers, this.shared)));
      let s = new Ys(5982878, 2363914, 0.55),
        r = new Mi(9403391, 0.9);
      r.position.set(-6, 5, -8);
      let o = new Mi(16747098, 0.55);
      o.position.set(-8, 1, 5);
      let a = new Mi(7321343, 0.35);
      (a.position.set(8, -3, 4),
        this.scene.add(
          s,
          r,
          o,
          a,
          this.stars.points,
          this.structure.group,
          this.core.group,
          this.ribbons.mesh,
          this.sparks.points,
          this.dust.points,
          this.embers.points,
        ));
      let l = new Le(this.width * this.dpr, this.height * this.dpr, {
        type: en,
        samples:
          this.dpr >= 1.75 ? Math.min(2, this.profile.msaa) : this.profile.msaa,
      });
      ((this.composer = new sa(this.renderer, l)),
        this.composer.addPass(new ra(this.scene, this.camera)),
        (this.cinematic = new Jl(this.settings)),
        this.composer.addPass(this.cinematic),
        this.composer.setPixelRatio(this.dpr),
        this.composer.setSize(this.width, this.height),
        (this.orbit = new ea(this.camera, this.renderer.domElement)),
        (this.orbit.enabled = !1),
        (this.orbit.enableDamping = !0),
        (this.orbit.dampingFactor = 0.06),
        (this.orbit.minDistance = 4),
        (this.orbit.maxDistance = 40),
        this.orbit.target.set(cr, 0, 0),
        (this.stats = {
          fps: 60,
          dpr: this.dpr,
          quality: n,
          threads: this.field.count,
        }),
        this.bindEvents(),
        (this.resizeObserver = new ResizeObserver(() => {
          this.capture || this.resize();
        })),
        this.resizeObserver.observe(t),
        this.resize(),
        this.updateCamera(0, 0));
    }
    start() {
      if (this.running) return;
      ((this.running = !0), (this.last = performance.now()));
      let t = (e) => {
        if (!this.running) return;
        this.raf = requestAnimationFrame(t);
        let n = Math.max(0, (e - this.last) / 1e3);
        ((this.last = e), this.frame(Math.min(0.05, n)), this.measure(n));
      };
      this.raf = requestAnimationFrame(t);
    }
    stop() {
      ((this.running = !1), cancelAnimationFrame(this.raf));
    }
    surge() {
      this.surgeAt = this.time;
    }
    replayIntro() {
      this.introTime = 0;
    }
    toggleFreeCamera(t) {
      return (
        (this.freeCamera = t ?? !this.freeCamera),
        (this.orbit.enabled = this.freeCamera),
        this.freeCamera &&
          (this.camera.up.set(0, 1, 0),
          this.orbit.target.set(cr, 0, 0),
          this.orbit.update()),
        this.freeCamera
      );
    }
    get isFreeCamera() {
      return this.freeCamera;
    }
    renderAt(t, e = t) {
      ((this.time = t - 1 / 60),
        (this.introTime = e - 1 / 60),
        this.frame(1 / 60));
    }
    beginCapture(t, e, n, s = 4) {
      (this.stop(),
        (this.capture = { liveDpr: this.dpr }),
        (this.width = t),
        (this.height = e),
        (this.dpr = n),
        (this.camera.aspect = t / e),
        this.camera.updateProjectionMatrix(),
        this.setMsaa(s),
        this.applyPixelRatio());
    }
    endCapture() {
      this.capture &&
        ((this.dpr = this.capture.liveDpr),
        (this.capture = null),
        (this.cameraPose = null),
        this.setMsaa(
          this.dpr >= 1.75 ? Math.min(2, this.profile.msaa) : this.profile.msaa,
        ),
        this.resize(),
        this.start());
    }
    seek(t, e = t) {
      ((this.time = t), (this.introTime = e));
    }
    step(t) {
      this.frame(t);
    }
    setCameraPose(t, e) {
      this.cameraPose = t
        ? { position: t.clone(), target: (e ?? this.core.corePosition).clone() }
        : null;
    }
    setMsaa(t) {
      for (let e of [this.composer.renderTarget1, this.composer.renderTarget2])
        e.samples !== t && ((e.samples = t), e.dispose());
    }
    dispose() {
      (this.stop(),
        this.unbindEvents(),
        this.resizeObserver.disconnect(),
        this.orbit.dispose(),
        this.field.dispose(),
        this.ribbons.dispose(),
        this.sparks.dispose(),
        this.structure.dispose(),
        this.core.dispose(),
        this.cinematic.dispose(),
        this.composer.dispose(),
        this.nebula.dispose(),
        this.palette.dispose());
      for (let t of [this.stars.points, this.dust.points, this.embers.points])
        (t.geometry.dispose(), t.material.dispose());
      (this.renderer.dispose(), this.renderer.domElement.remove());
    }
    frame(t) {
      let e = this.settings;
      ((this.time += t), (this.introTime += t));
      let n = this.time,
        s = this.introTime,
        r = n - this.surgeAt,
        o = ua + r * 9.5,
        a =
          Math.exp(-Math.pow((o - he - 1.5) / 2.4, 2)) * (r < 5 ? 1 : 0) +
          Math.exp(-Math.pow((s - xe.flangeAt - 0.1) / 0.45, 2)) * 0.6,
        l = c_(s),
        c = this.shared;
      ((c.uTime.value = n),
        (c.uFlow.value = e.flow),
        (c.uReveal.value = l_(s)),
        (c.uSurge.value = Math.min(r, 100)),
        (c.uIgnite.value = l),
        (c.uHueShift.value = e.hueShift),
        (c.uAperture.value = e.aperture));
      let h = this.pointer,
        u = n - h.lastMove,
        d = h.inside && !this.freeCamera ? (u < 1.4 ? 1 : 0.45) : 0;
      ((h.force += (d - h.force) * aa(d > h.force ? 6 : 2.2, t)),
        h.smooth.lerp(h.ndc, aa(10, t)),
        h.parallax.lerp(h.inside ? h.ndc : a_, aa(1.6, t)),
        this.updateCamera(n, t),
        this.raycaster.setFromCamera(h.smooth, this.camera));
      let p = this.field.uniforms;
      (p.uRayOrigin.value.copy(this.raycaster.ray.origin),
        p.uRayDir.value.copy(this.raycaster.ray.direction),
        (p.uPointer.value = h.force),
        (p.uChaos.value = e.chaos),
        (this.spinAngle += t * 0.16 * e.spin * e.flow),
        (p.uSpin.value = this.spinAngle),
        this.field.compute(this.renderer),
        (this.ribbons.uniforms.uIntensity.value = e.threadIntensity),
        (this.ribbons.uniforms.uWidth.value = e.threadWidth),
        (this.sparks.uniforms.uIntensity.value = e.sparkIntensity),
        (this.dust.uniforms.uIntensity.value = e.dust),
        (this.embers.uniforms.uIntensity.value = e.embers * (1 + a * 1.5)),
        (this.embers.uniforms.uBurst.value = a),
        this.structure.update(n, t, Math.max(0.03, l) * (1 + a * 0.6), e.spin));
      let g = this.width / this.height < 0.8;
      (this.core.update(l, e.coreIntensity, a, n, g ? 0.25 : 1),
        this.updateLightScreenPosition(),
        (this.cinematic.time = n),
        (this.cinematic.streakScale = g ? 0.2 : 1),
        (this.cinematic.fade =
          Ci(0, xe.fadeIn, s) * 0.85 + 0.15 * Math.min(1, s * 4)),
        this.composer.render(t));
    }
    updateCamera(t, e) {
      (this.cameraPose
        ? (this.camera.up.set(0, 1, 0),
          this.camera.position.copy(this.cameraPose.position),
          this.camera.lookAt(this.cameraPose.target))
        : this.freeCamera
          ? this.orbit.update()
          : this.rigCamera(t, e),
        (this.shared.uFocus.value = this.camera.position.distanceTo(
          this.core.corePosition,
        )));
    }
    rigCamera(t, e) {
      let n = this.introTime,
        s = this.width / this.height,
        r = s < 0.8;
      this.camera.up.set(r ? 1 : 0, r ? 0 : 1, 0);
      let o = r ? 1.3 : hr(1.65 / s, 1, 1.7);
      this.zoom += (this.zoomTarget - this.zoom) * aa(4, e || 0.016);
      let a = A0(n / xe.settle),
        l =
          17 *
          o *
          ha(1.3, 1, a) *
          this.zoom *
          (1 + Math.sin(t * 0.031) * 0.015),
        c = this.settings.autoCamera ? 1 : 0,
        h = this.pointer.parallax,
        u = ds.degToRad(11 + Math.sin(t * 0.05) * 3 * c + h.x * 6),
        d = ds.degToRad(
          5 + Math.sin(t * 0.037 + 1.2) * 1.4 * c + h.y * 3.5 + (1 - a) * 3,
        ),
        p = r ? 0.1 : 0.15 - (o - 1) * 0.6,
        g = r ? 0 : -0.12;
      (this.camera.position.set(
        p + Math.sin(u) * Math.cos(d) * l,
        g + Math.sin(d) * l,
        Math.cos(u) * Math.cos(d) * l,
      ),
        this.camera.lookAt(p + h.x * 0.25, g + h.y * 0.15, 0));
    }
    updateLightScreenPosition() {
      let t = this.core.corePosition.clone().project(this.camera);
      this.cinematic.lightUv.set(t.x * 0.5 + 0.5, t.y * 0.5 + 0.5);
      let e = t.z < 1 ? 1 : 0,
        n =
          Ci(-0.1, 0.12, this.cinematic.lightUv.x) *
          Ci(1.1, 0.88, this.cinematic.lightUv.x) *
          Ci(-0.1, 0.12, this.cinematic.lightUv.y) *
          Ci(1.1, 0.88, this.cinematic.lightUv.y);
      this.cinematic.lightVisibility =
        e * n * Math.min(1.5, this.shared.uIgnite.value);
    }
    measure(t) {
      let e = this.perf;
      if (
        ((e.fpsAcc += t),
        e.fpsFrames++,
        e.fpsAcc > 0.5 &&
          ((this.stats.fps = Math.round(e.fpsFrames / e.fpsAcc)),
          (e.fpsAcc = 0),
          (e.fpsFrames = 0)),
        document.visibilityState !== "visible" || t > 0.1 || t <= 0)
      ) {
        e.frames = 0;
        return;
      }
      if (
        ((e.ema += (t - e.ema) * 0.05),
        e.frames++,
        this.introTime < 3 || e.frames < 90 || this.time - e.lastAdapt < 3)
      )
        return;
      let n = Math.min(
        window.devicePixelRatio || 1,
        this.profile.maxDpr,
        e.ceiling,
      );
      if (e.ema > 1 / 45 && this.dpr > 0.75)
        ((e.ceiling = this.dpr - 0.25),
          (this.dpr = Math.max(0.75, this.dpr - 0.25)));
      else if (e.ema < 1 / 58 && this.dpr < n && this.time - e.lastAdapt > 8)
        this.dpr = Math.min(n, this.dpr + 0.25);
      else return;
      ((e.lastAdapt = this.time), (e.frames = 0), this.applyPixelRatio());
    }
    resize() {
      ((this.width = Math.max(1, this.container.clientWidth)),
        (this.height = Math.max(1, this.container.clientHeight)),
        (this.camera.aspect = this.width / this.height),
        this.camera.updateProjectionMatrix(),
        this.applyPixelRatio());
    }
    applyPixelRatio() {
      (this.renderer.setPixelRatio(this.dpr),
        this.renderer.setSize(this.width, this.height, !1),
        this.composer.setPixelRatio(this.dpr),
        this.composer.setSize(this.width, this.height),
        (this.shared.uPixelRatio.value = this.dpr),
        this.shared.uResolution.value.set(
          this.width * this.dpr,
          this.height * this.dpr,
        ),
        (this.stats.dpr = this.dpr));
    }
    onPointerMove = (t) => {
      let e = this.renderer.domElement.getBoundingClientRect();
      (this.pointer.ndc.set(
        ((t.clientX - e.left) / e.width) * 2 - 1,
        -((t.clientY - e.top) / e.height) * 2 + 1,
      ),
        (this.pointer.inside = !0),
        (this.pointer.lastMove = this.time));
    };
    onPointerLeave = () => {
      this.pointer.inside = !1;
    };
    onPointerDown = (t) => {
      (this.pointer.downAt.set(t.clientX, t.clientY),
        (this.pointer.downTime = performance.now()));
    };
    onPointerUp = (t) => {
      Math.hypot(
        t.clientX - this.pointer.downAt.x,
        t.clientY - this.pointer.downAt.y,
      ) < 6 &&
        performance.now() - this.pointer.downTime < 400 &&
        this.surge();
    };
    onWheel = (t) => {
      this.freeCamera ||
        (t.preventDefault(),
        (this.zoomTarget = hr(
          this.zoomTarget * Math.exp(t.deltaY * 0.0012),
          0.55,
          1.6,
        )));
    };
    bindEvents() {
      let t = this.renderer.domElement;
      (t.addEventListener("pointermove", this.onPointerMove),
        t.addEventListener("pointerleave", this.onPointerLeave),
        t.addEventListener("pointerdown", this.onPointerDown),
        t.addEventListener("pointerup", this.onPointerUp),
        t.addEventListener("wheel", this.onWheel, { passive: !1 }));
    }
    unbindEvents() {
      let t = this.renderer.domElement;
      (t.removeEventListener("pointermove", this.onPointerMove),
        t.removeEventListener("pointerleave", this.onPointerLeave),
        t.removeEventListener("pointerdown", this.onPointerDown),
        t.removeEventListener("pointerup", this.onPointerUp),
        t.removeEventListener("wheel", this.onWheel));
    }
  };
  function h_() {
    let i = document.createElement("canvas").getContext("webgl2"),
      t = i?.getExtension("WEBGL_debug_renderer_info"),
      e = i && t ? String(i.getParameter(t.UNMASKED_RENDERER_WEBGL)) : "";
    return (
      i?.getExtension("WEBGL_lose_context")?.loseContext(),
      /swiftshader|llvmpipe|software/i.test(e)
    );
  }
  var rc = document.querySelector("#loom"),
    Mu = document.querySelector("#film"),
    ri,
    Su = !0,
    u_ = matchMedia("(prefers-reduced-motion:reduce)").matches,
    Ql = 0,
    tc = 0,
    kl = 0;
  try {
    !h_() &&
      document.createElement("canvas").getContext("webgl2") &&
      ((ri = new jl(rc, { quality: innerWidth < 800 ? "low" : "medium" })),
      ri.seek(1, xe.settle),
      ri.step(0.01));
  } catch {
    ri = null;
  }
  var ec = () => {};
  if (!ri) {
    let i = document.createElement("canvas");
    (rc.replaceChildren(i), (i.width = 1600), (i.height = 700));
    let t = i.getContext("2d");
    ((ec = () => {
      ((t.fillStyle = "#000"), t.fillRect(0, 0, 1600, 700));
      for (let e = 0; e < 72; e++) {
        let n = e * 2.4,
          s = tc * 0.65;
        t.beginPath();
        for (let r = 0; r <= 1600; r += 8) {
          let o = r / 1600,
            a = Math.max(0, 1 - o * 1.67),
            l =
              360 +
              68 * Math.sin(o * 6 + s * 0.5) +
              a *
                (230 * Math.sin(n + o * 8 + s) +
                  125 * Math.sin(n * 0.3 + o * 14 - s)) +
              25 * Math.sin(n + o * 24 - s * 2);
          t.lineTo(r, l);
        }
        ((t.strokeStyle = e % 3 ? "#67cde798" : "#b1cfffa0"),
          (t.lineWidth = 1.4),
          t.stroke(),
          t.setLineDash([26, 800]),
          (t.lineDashOffset = -tc * 155 - e * 85),
          (t.strokeStyle = "#ffffff"),
          (t.lineWidth = 2.5),
          t.stroke(),
          t.setLineDash([]));
      }
    }),
      ec());
  }
  function bu(i) {
    (i - kl > 32 && ((tc += Math.min(0.06, (i - kl) / 1e3)), (kl = i), ec()),
      (Ql = requestAnimationFrame(bu)));
  }
  function fa() {
    (cancelAnimationFrame(Ql),
      ri?.stop(),
      Su &&
        !u_ &&
        !document.hidden &&
        !Mu.open &&
        (ri ? ri.start() : (Ql = requestAnimationFrame(bu))));
  }
  new IntersectionObserver(([i]) => {
    ((Su = i.isIntersecting), fa());
  }).observe(rc);
  new MutationObserver(fa).observe(Mu, {
    attributes: !0,
    attributeFilter: ["open"],
  });
  document.addEventListener("visibilitychange", fa);
  fa();
})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
