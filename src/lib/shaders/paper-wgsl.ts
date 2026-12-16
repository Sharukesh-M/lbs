/**
 * Powered by Paper Shaders: https://shaders.paper.design
 *
 * Portions of the WGSL noise, warp, and paper-sheet relief functions below
 * (`paperWarp` and `paperSheet`) are adapted from `codrops-paper/app/shaders/paper.ts`,
 * originally ported from `@paper-design/shaders` 0.0.80 under the
 * Apache License, Version 2.0. See `THIRD-PARTY-NOTICES.md`.
 *
 * Modifications for Logic Break Solutions:
 * - Combined into a standalone native WebGPU fullscreen-quad shader (`buildPaperSurfaceWgsl`).
 * - Mapped output colors to Logic Break Solutions' brand palette
 *   (Buttercream #F5EBDD, Lavender #EDE7FF, Misty Blue #C9DCE8, Violet #7C3AED).
 * - Kept contrast subtle so foreground Gunmetal typography remains crisp.
 */

const f = (n: number) => (Number.isInteger(n) ? n.toFixed(1) : String(n));

const DISTORTION = 0.22;
const SWIRL = 0.65;
const SWIRL_ITERATIONS = 8;
const SHAPE_SCALE = 0.45;
const PROPORTION = 0.3;
const BIAS =
  0.48 *
  Math.sign(PROPORTION - 0.5) *
  Math.sqrt(Math.abs(PROPORTION - 0.5));
const TWIST = 1.65;
const REACH = 2.2;
const DRAW_IN = 0.24;

/*
 * Ported from `warpFragmentShader` in @paper-design/shaders 0.0.80 (Apache-2.0)
 * and modified: rewritten in WGSL for interactive pointer warp fields.
 */
export const paperWarpWgsl = /* wgsl */ `
  fn hash21(p: vec2f) -> f32 {
    var p3 = fract(vec3f(p.xyx) * 0.1031);
    p3 = p3 + vec3f(dot(p3, p3.yzx + 33.33));
    return fract((p3.x + p3.y) * p3.z);
  }

  fn valueNoise(st: vec2f) -> f32 {
    let i = floor(st);
    let fr = fract(st);

    let a = hash21(i);
    let b = hash21(i + vec2f(1.0, 0.0));
    let c = hash21(i + vec2f(0.0, 1.0));
    let d = hash21(i + vec2f(1.0, 1.0));

    let u = fr * fr * (3.0 - 2.0 * fr);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  fn spin2(v: vec2f, a: f32) -> vec2f {
    let c = cos(a);
    let s = sin(a);
    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);
  }

  fn paperHandNear(d: vec2f, size: f32, pull: f32) -> f32 {
    let r = max(size * ${f(REACH)}, 0.15);
    return clamp(pull, 0.0, 1.0) * exp(-dot(d, d) / (r * r));
  }

  fn paperWarpField(uv0: vec2f, t: f32, hand: vec2f, near: f32) -> f32 {
    var uv = uv0;
    let n1 = valueNoise(uv * 1.0 + t);
    let n2 = valueNoise(uv * 2.0 - t);
    let angle = n1 * 6.28318530718;

    uv.x = uv.x + 4.0 * ${f(DISTORTION)} * n2 * cos(angle);
    uv.y = uv.y + 4.0 * ${f(DISTORTION)} * n2 * sin(angle);

    uv = hand + spin2(uv - hand, near * ${f(TWIST)}) * (1.0 - near * ${f(DRAW_IN)});

    for (var i = 1.0; i <= ${f(SWIRL_ITERATIONS)}; i = i + 1.0) {
      uv.x = uv.x + ${f(SWIRL)} / i * cos(t + i * 1.5 * uv.y);
      uv.y = uv.y + ${f(SWIRL)} / i * cos(t + i * 1.0 * uv.x);
    }

    let fy = fract(uv.y * (2.0 * ${f(SHAPE_SCALE)}));
    let shape = smoothstep(0.0, 0.55, fy) * (1.0 - smoothstep(0.45, 1.0, fy)) + (${f(BIAS)});
    return clamp(shape, 0.0, 1.0);
  }
`;

/*
 * Ported from `paperTextureFragmentShader` in @paper-design/shaders 0.0.80 (Apache-2.0)
 * and modified: reduced to subtle crumples and sheet folds in WGSL.
 */
export const paperSheetWgsl = /* wgsl */ `
  fn sheetHash(p: vec2f) -> vec3f {
    let q = vec3f(
      dot(p, vec2f(127.1, 311.7)),
      dot(p, vec2f(269.5, 183.3)),
      dot(p, vec2f(419.2, 371.9)),
    );
    return fract(sin(q) * 43758.5453);
  }

  fn sheetJitter(p: vec2f) -> vec2f { return sheetHash(p).yz; }

  fn crumpled(t: vec2f, pw: f32) -> f32 {
    let p = floor(t);
    var wsum = 0.0;
    var cl = 0.0;

    for (var y = -1; y < 2; y = y + 1) {
      for (var x = -1; x < 2; x = x + 1) {
        let q = vec2f(f32(x), f32(y)) + p;
        let q2 = q - floor(q / 8.0) * 8.0;
        let c = q + sheetJitter(q2);
        let r = c - t;
        let w = pow(smoothstep(0.0, 1.0, 1.0 - abs(r.x)), pw)
          * pow(smoothstep(0.0, 1.0, 1.0 - abs(r.y)), pw);
        cl = cl + (0.5 + 0.5 * sin((q2.x + q2.y * 5.0) * 8.0)) * w;
        wsum = wsum + w;
      }
    }
    return pow(select(0.0, cl / max(wsum, 1e-6), wsum > 0.0), 0.5) * 2.0;
  }

  fn crumplesShape(uv: vec2f) -> f32 {
    return crumpled(uv * 0.25, 16.0) * crumpled(uv * 0.5, 2.0);
  }
`;

export function buildPaperSurfaceWgsl(): string {
  return /* wgsl */ `
    struct Uniforms {
      resolution: vec2f,
      pointer: vec2f,
      time: f32,
      hover: f32,
      intensity: f32,
      _pad: f32,
    }

    @group(0) @binding(0) var<uniform> u: Uniforms;

    ${paperWarpWgsl}
    ${paperSheetWgsl}

    struct VertexOut {
      @builtin(position) pos: vec4f,
      @location(0) uv: vec2f,
    }

    @vertex
    fn vs(@builtin(vertex_index) idx: u32) -> VertexOut {
      let uv = vec2f(f32((idx << 1u) & 2u), f32(idx & 2u));
      var out: VertexOut;
      out.pos = vec4f(uv * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0), 0.0, 1.0);
      out.uv = uv;
      return out;
    }

    @fragment
    fn fs(in: VertexOut) -> @location(0) vec4f {
      let aspect = u.resolution.x / max(u.resolution.y, 1.0);
      let centered = (in.uv - 0.5) * vec2f(aspect, 1.0) * 1.4;
      let hand = (u.pointer - 0.5) * vec2f(aspect, 1.0) * 1.4;

      let near = paperHandNear(centered - hand, 0.38, u.hover);
      let field = paperWarpField(centered, u.time * 0.14, hand, near);

      // Subtle paper grain relief
      let grainUv = in.uv * vec2f(aspect, 1.0) * 14.0;
      let grain = (crumplesShape(grainUv) - 0.5) * 0.025 * u.intensity;

      // Brand palette blend: Buttercream (#F5EBDD), Lavender (#EDE7FF), Misty (#C9DCE8), soft Violet (#7C3AED)
      let buttercream = vec3f(0.961, 0.922, 0.867);
      let lavender = vec3f(0.929, 0.906, 1.0);
      let misty = vec3f(0.788, 0.863, 0.910);
      let violetAccent = vec3f(0.486, 0.227, 0.929);

      var col = mix(buttercream, lavender, smoothstep(0.15, 0.85, field));
      col = mix(col, misty, smoothstep(0.55, 1.0, field) * 0.28);
      col = mix(col, violetAccent, near * 0.12 * u.intensity);
      col = clamp(col + grain, vec3f(0.0), vec3f(1.0));

      return vec4f(col, 0.85);
    }
  `;
}
