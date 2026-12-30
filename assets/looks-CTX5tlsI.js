import{cn as e,ln as t,sn as n}from"./show-Byw9o5Wb.js";import{t as r}from"./load-C1-lR8jR.js";var i={t_paint:[[.0175,.0184,.02],[.32,.31,.3],.15,.47,1,1,.35,.5,1],t_polymer:[[.0115,.0119,.0128],[.09,.099,.096],0,.6,.8,1,.8,.35,.8],t_rubber:[[.0105,.0105,.011],[.055,.055,.053],0,.84,.4,1.3,1,.1,.3],t_orange:[[.345,.069,.0075],[.25,.245,.24],0,.46,1,1,.35,.45,.9],t_steel:[[.185,.182,.18],[.42,.41,.4],1,.34,.5,.16,.3,.4,1],t_dark:[[.044,.0435,.044],[.24,.235,.23],.9,.4,.8,.3,.35,.4,.9],t_copper:[[.42,.165,.074],[.72,.38,.22],1,.32,.5,.22,.25,.45,.9],t_print:[[.34,.33,.31],[.1,.1,.1],0,.75,0,.6,.2,.55,.2],t_cable:[[.024,.024,.026],[.05,.05,.05],0,.55,.3,1,.4,.2,.5],t_solar:[[.006,.009,.019],[.03,.037,.052],0,.1,0,.35,.06,.35,.55],t_blade:[[.105,.085,.07],[.62,.61,.6],.95,.46,1.4,1.2,.6,1,.3],TornRag:[[.058,.052,.045],[.36,.35,.34],0,.9,0,0,0,0,0],TornStitch:[[.3,.066,.008],[.36,.35,.34],0,.85,0,0,.6,0,0]},a=`const vec3 AMBER = vec3(1., .24, .006);
`,o=`/** Thin lines per apart, wide thick, that fade into their own mean where a pixel is wider than they are. */
float wire(float x, float per, float wide) { float aa = max(fwidth(x), 1e-4), d = abs(fract(x / per + .5) - .5) * per; return mix(sat((wide * .5 - d) / aa + .5) * min(1., wide / aa), wide / per, smoothstep(per * .22, per * .5, aa)); }
uniform sampler2D uNoise, uGrain; uniform vec4 uPaint[13], uUnder[13], uFeel[13]; uniform vec2 uMarks[13];
void look(inout In i, inout Skin s) {
  int k = clamp(int(i.col.a * 255. / 16.), 0, 12); vec2 UV = i.uv, VC = i.col.rg; vec3 Paint = uPaint[k].rgb, Under = uUnder[k].rgb; float BaseMetal = uPaint[k].a, Shows = uUnder[k].a, BaseRough = uFeel[k].x, Wear = uFeel[k].y, Dirt = uFeel[k].z, Grit = uFeel[k].w, Scratch = uMarks[k].x, Marks = uMarks[k].y;
  vec4 a = texture(uNoise, UV * 7.), b = texture(uNoise, UV * 26. + .31), t = texture(uNoise, UV * 12.7 + .17);
  vec3 r3 = i.rest, side = pow(abs(i.restN), vec3(4.)); side /= side.x + side.y + side.z; vec4 zone = texture(uNoise, r3.zy * 4.3 + .13) * side.x + texture(uNoise, r3.xz * 4.3 + .57) * side.y + texture(uNoise, r3.xy * 4.3 + .29) * side.z;
  float knocked = smoothstep(.40, .66, zone.g + (a.b - .5) * .25), unwiped = smoothstep(.44, .70, zone.r + (a.g - .5) * .40);
  float w0 = sat(VC.r * 1.6 + (a.r - .62) * 1.2 + (b.g - .5) * .6) * step(.02, VC.r) * Wear * mix(.62, 1.18, knocked), lines = smoothstep(.58, .74, texture(uNoise, UV * vec2(160., 11.) + .4).g) * smoothstep(.06, .30, w0), rubbed = smoothstep(.10, .42, w0), w = max(smoothstep(.50, .80, w0), lines * .8);
  float dirt = sat(sat(VC.g * 1.2 + a.r * .5 - .45) * Dirt * .62), scar = smoothstep(.45, .85, t.a) * smoothstep(.35, .62, a.g) * Scratch * (1. - dirt);
  float m = sat(BaseMetal), even = mix(1., .30, m), fine = mix(b.g, texture(uNoise, UV * vec2(9., 118.)).g, m * .75);      // bare metal: no clouds (they looked like marble), fine brushing instead
  vec3 c = Paint * (1. + (.40 * a.r - .20) * even) * (1. + (fine - .5) * .22 * m); c = mix(c, mix(Paint, Under, .45), scar * .55); c *= 1. + rubbed * .55 * (1. - m); c = mix(c, Under * (.85 + .3 * b.g), w); c = mix(c, vec3(.055, .046, .037) * (.7 + .6 * b.r), dirt * .75);
  float runs = smoothstep(.56, .80, texture(uNoise, vec2(r3.x * 31. + r3.z * 17., r3.y * 2.6)).g) * smoothstep(.35, .7, zone.b + unwiped * .3), scuff = smoothstep(.60, .78, texture(uNoise, vec2(r3.x + r3.y * .35, r3.y - r3.x * .35) * vec2(8., 74.)).g) * (.35 + .65 * knocked) * (1. - w);
  if (k == 3) {      // orange: a flat side of it in the sun was one yellow patch. Film of soot and grease in zones, thin runs down from the edges, fine scuffs that show the ground coat
    c *= 1. - (1. - w) * (.42 * unwiped + .30 * runs); c = mix(c, c * vec3(.62, .52, .60), smoothstep(.45, .62, b.a) * .5 * (1. - w)); c = mix(c, vec3(.42, .19, .065), scuff * .42); dirt = max(dirt, (.45 * unwiped + .35 * runs) * (1. - w));
  } else c *= 1. - .22 * unwiped * (1. - w) * (1. - m);
  s.metal = sat(mix(BaseMetal, Shows, w) * (1. - dirt * .8)); float mark = (t.b - .45) * Marks;
  s.rough = sat(mix(BaseRough + (a.r - .5) * .22 * even + (fine - .5) * mix(.12, .20, m) - mark * .30 - scar * .06 - rubbed * .13, .30 + .16 * b.g, w) + dirt * .28);
  vec3 n1 = normalOf(uGrain, UV * 130.); vec2 cut = vec2(texture(uNoise, UV * 12.7 + .17 + vec2(.0012, 0.)).a, texture(uNoise, UV * 12.7 + .17 + vec2(0., .0012)).a) - t.a;
  s.n = normalize(vec3(n1.xy * Grit * .45 * (1. - .6 * w) + cut * Scratch * .16 * smoothstep(.35, .62, a.g), 1.)); s.ao = 1. - .55 * sat(VC.g * 1.1); s.c = c; s.spec = .28;
  if (k == 9) {      // glass over silicon: blue-black slabs, silver wires as fine as hair. In Unreal it was plain dark glass and nobody saw what it was for
    vec2 q = i.rest.xy * 1000.; float slab = hash(floor(vec2((q.x + 7.4) / 17., 3.))), wires = wire(q.x, 1.7, .20), cross_ = wire(q.y + 14.4, 7.6, .55), silver = max(wires * .55, cross_) * (1. - dirt * .6), edge = pow(1. - sat(abs(dot(i.N, i.V))), 2.);
    s.c = mix(vec3(.0035, .0070, .0200) * (.75 + .6 * slab + .35 * a.g) + vec3(.004, .014, .040) * edge, vec3(.40, .41, .42), silver) + vec3(.05, .042, .034) * dirt * .35; s.rough = mix(.07 + .16 * dirt + .05 * a.r, .32, silver); s.metal = silver * .7; s.spec = .42; s.n = normalize(vec3(cut * .05, 1.));
  }
}`,s=e=>`s.glow = max(${e}, 0.) / uSeen; s.kind = GLOW; s.spec = .15;`,c=`${a}uniform float uCharge, uFilling, uDry, uSeen, uNight;
void look(inout In i, inout Skin s) {
  const float n = 10.; float T = uTime, u = i.uv.x, k = floor(sat(u) * n), x = fract(u * n), y = i.uv.y;
  float shape = smoothstep(.07, .13, x) * smoothstep(.93, .87, x) * smoothstep(.10, .18, y) * smoothstep(.90, .82, y);
  float level = sat(uCharge) * n, lit = sat(level - k); lit = lit > .02 ? .35 + .65 * lit : 0.; float low = step(uCharge, .2) * (1. - uFilling); lit *= 1. - low * .55 * (.5 + .5 * sin(T * 7.));
  float wave = uFilling * exp(-pow((fract(T * .55) * 1.5 - .25 - u) * 7., 2.)) * step(k, level), dry = uDry * step(k, 1.5) * step(.5, fract(T * 9.));
  float hot = .80 + .35 * smoothstep(.5, 0., abs(y - .5)); s.c = vec3(.006, .006, .007); s.rough = .22; ${s(`AMBER * shape * (.004 + .72 * (lit * hot + .55 * wave * hot + .8 * dry) * (1. + 3. * uNight))`)}
}`,l=`${a}uniform float uCharge, uFire, uSeen;
void look(inout In i, inout Skin s) { float at = fract(i.uv.x), on = step(at, max(uCharge, .02)) * step(.005, uCharge), run = sat(uFire * 1.6 - abs(1. - uFire - at) * .5); s.c = vec3(.006, .006, .007); s.rough = .22; ${s(`AMBER * (.40 * (.25 + .75 * on) + 2.6 * uFire * (.55 + run))`)} }`,u=`uniform float uLens, uSeen;
void look(inout In i, inout Skin s) { float d = length(i.uv - .5) * 2.; s.c = vec3(.55, .53, .50); s.rough = .16; s.metal = 1.; ${s(`vec3(1., .80, .56) * uLens * (1.4 + 16. * exp(-d * d * 5.))`)} }`,d=`${a}uniform float uHealth, uPulse, uSeen; float bell(float x) { return exp(-x * x); }
void look(inout In i, inout Skin s) {
  vec2 p = i.uv; float head = fract(uPulse * .5), age = fract(head - p.x + 1.), q = fract(p.x * 2.), amp = mix(.35, 1., uHealth);
  float y = .40 - amp * .26 * bell((q - .50) / .022) + amp * .10 * bell((q - .55) / .020) + amp * .05 * bell((q - .455) / .02) - amp * .045 * bell((q - .74) / .05) - .02 * bell((q - .30) / .03);
  float d = abs(p.y - y), w = .012 + fwidth(y) * .7, line = smoothstep(w * 1.6, w * .6, d) * pow(1. - age, 1.4) * step(.04, p.x) * step(p.x, .96), halo = exp(-d * 22.) * pow(1. - age, 2.) * .22;
  vec2 gd = abs(fract(p * vec2(12., 8.)) - .5); float grid = smoothstep(.47, .5, max(gd.x, gd.y)) * .035;
  float k = floor((p.x - .05) / .18), x = fract((p.x - .05) / .18), block = step(0., k) * step(k, 4.) * smoothstep(.05, .09, x) * smoothstep(.95, .91, x) * smoothstep(.74, .755, p.y) * smoothstep(.90, .885, p.y), full = sat(uHealth * 5. - k);
  float scan = .88 + .12 * sin(p.y * 190.); s.c = vec3(.006, .006, .007); s.rough = .3; ${s(`AMBER * (.010 + grid + .55 * scan * (line + halo + block * (.07 + .75 * full)))`)}
}`,f=`void look(inout In i, inout Clear s) { float f = pow(1. - sat(dot(i.N, i.V)), 4.); s.hide = .05 + .35 * f; float F = .05 + .95 * pow(1. - sat(dot(i.N, i.V)), 5.); s.c = mirrorAt(i.P, reflect(-i.V, i.N), .06) * F + .02 * s.hide * lightAt(i.P, i.N); }`,p=`uniform float uGel;
void bend(inout vec3 p, inout vec3 n, float t) { if (p.y > -.045) p.y += mix(-.0585, -.0730, uGel) + .040; }`,m=`uniform sampler2D uNoise; uniform float uGel; uniform vec3 uGelUp, uGelSide;
void look(inout In i, inout Skin s) {
  const float R = 1.14, LOW = -7.36; float level = mix(-5.85, -7.30, uGel); bool top = i.col.r > .5; vec3 side = uGelSide, third = cross(side, uGelUp), w = -vec3(dot(i.V, side), dot(i.V, uGelUp), dot(i.V, third)); vec3 p = vec3(i.rest.x * 100., top ? level : mix(-7.62, level + .07, i.uv.y), i.rest.z * 100.);
  w = refract(w, normalize(top ? vec3(0., 1., 0.) : vec3(p.x, 0., p.z)), 1. / 1.38); if (dot(w, w) < .5) w = vec3(0., -1., 0.); float flat2 = max(dot(w.xz, w.xz), 1e-4), pw = dot(p.xz, w.xz), t = (-pw + sqrt(max(pw * pw - flat2 * (dot(p.xz, p.xz) - R * R), 0.))) / flat2; bool under = false, over = false;
  if (w.y < 0. && (LOW - p.y) / w.y < t) { t = max((LOW - p.y) / w.y, 0.); under = true; } if (w.y > 0. && !top && (level - p.y) / w.y < t) { t = max((level - p.y) / w.y, 0.); over = true; }
  vec3 e = p + w * t; float cloud = texture(uNoise, vec2(e.x + p.x, e.z + p.z) * .09 + p.y * .13).r, bar = under || over ? 0. : smoothstep(.34, .13, abs(abs(abs(atan(e.z, e.x) * 1.2732396) - 2.) - 1.));
  vec3 through = exp(-t * vec3(.16, .46, 1.25) * (.8 + .4 * cloud)), behind = over ? vec3(.37, .32, .24) : under ? vec3(.030, .028, .026) : vec3(.27, .245, .20) * (1. - .85 * bar) * mix(.45, 1., smoothstep(LOW, LOW + .5, e.y));
  vec3 milk = vec3(.31, .180, .060) * (1. - exp(-t * .42)); s.c = behind * through + milk * mix(.7, 1., smoothstep(LOW, LOW + .9, p.y));
  // a few bubbles caught in it, and the line where it climbs the glass
  vec2 cell = vec2(atan(p.z, p.x) * 4.4, p.y * 5.2), at = fract(cell) - .5, spot = vec2(hash(floor(cell)), hash(floor(cell) + 7.3)); float d = length(at - (spot - .5) * .6), big = .05 + .13 * spot.x; if (!top) s.c += step(.76, spot.y) * smoothstep(big, big * .75, d) * smoothstep(big * .35, big * .85, d) * .12;
  float rim = top ? smoothstep(R - .14, R, length(p.xz)) : smoothstep(.10, .03, level + .07 - p.y); s.c = mix(s.c, vec3(.50, .40, .24), rim * .7); if (!top) s.c *= 1. - .5 * smoothstep(.07, .11, level + .07 - p.y) * smoothstep(.20, .11, level + .07 - p.y);
  s.glow = vec3(.17, .095, .03); s.c += s.glow * .42; s.kind = CLOTH; s.rough = .12; s.spec = .5;      // not SKIN: at the level its light gave a red rim
}`,h=`uniform sampler2D uNoise;
void look(inout In i, inout Skin s) {
  float r = mix(11., 83.4, i.uv.y), n = texture(uNoise, vec2(i.uv.x * .5, i.uv.y * 3.1)).g, k = texture(uNoise, vec2(i.uv.x + .3, i.uv.y * 13.)).g;
  float full = 1. - .46 * exp(-pow((r - 33.) / 7.5, 2.)) - .10 * smoothstep(43., 47., r) * smoothstep(69., 65., r) - .93 * pow(smoothstep(69.5, 84.5, r), .85); if (full < dither()) discard;
  float rim = smoothstep(68., 74., r); s.rough = .34 + .18 * k; s.metal = .9; s.spec = .28; s.c = mix(vec3(.105, .092, .080) * (.70 + .6 * n), vec3(.30, .29, .28), rim * .75) * (.8 + .4 * k);
}`,g=`uniform sampler2D uNoise; uniform float uSeed, uLife, uAlong, uSeen;
void look(inout In i, inout Clear s) {
  vec2 p = i.uv * 2. - 1.; float r = length(p), sum = 0., edge = smoothstep(1., .55, r);
  for (int j = 0; j < 7; j++) {
    float k = fract(sin(float(j + 1) * 12.9898 + uSeed * 78.233) * 43758.5), q = fract(k * 57.31), d, on;
    if (uAlong < .5) { float a = 6.2832 * (float(j) + k) / 7., reach = .35 + .65 * q; vec2 way = vec2(cos(a), sin(a)); float u = dot(p, way), v = dot(p, vec2(-way.y, way.x)); v += (textureLod(uNoise, vec2(u * .55 + k * 7., q), 0.).r - .5) * .55 * sat(u * 2.5) + (textureLod(uNoise, vec2(u * 1.9 + q * 5., k), 0.).g - .5) * .16 * sat(u * 4.); d = abs(v); on = step(0., u) * smoothstep(reach, reach * .5, u); }
    else { float v = p.y + (k - .5) * .5 + (textureLod(uNoise, vec2(p.x * .45 + k * 7., q), 0.).r - .5) * 1.3 + (textureLod(uNoise, vec2(p.x * 1.7 + q * 5., k), 0.).g - .5) * .35; d = abs(v); on = smoothstep(1., .6, abs(p.x)) * step(q, .62); }
    sum += on * (.0042 / (d * d * 9. + .0020) * .32 + .012 / (d + .05)) * (.4 + .6 * q);
  }
  float core = uAlong < .5 ? exp(-r * r * 26.) * 5. + exp(-r * 5.5) * .7 : exp(-p.y * p.y * 9.) * smoothstep(1., .2, abs(p.x)) * .10; s.c = vec3(1., .27, .02) * (sum * .9 + core) * edge * uLife * 1.6 / uSeen; s.hide = 0.;
}`,_=`${a}uniform sampler2D uC, uN, uGrain, uNoise; uniform vec4 uCut, uGaugeA; uniform vec3 uGaugeB, uGaugeWay; uniform float uSeen, uTooth, uFine, uBright, uFuzz, uShine;
#ifdef TORN
uniform sampler2D uHole;
#endif
#ifdef PLATE
uniform sampler2D uPlate;
#endif
#ifdef FOLDS
uniform float uBend[20];
/** What a bend does to the glove: leather and cloth pile up in folds on the inside, further round the finger the more it bends, and are drawn smooth over the back. The points carry where they lie on their finger (tools/hands/fingers.py). */
void bent(In i, inout vec3 n, inout float shade) {
  int f = int(i.col.g * 255. / 24. + .5); if (f > 9) return; float b = sat(uBend[f + FOLDS] / 1.25), x = (i.col.r - .5) * 2.6; if (b < .04) return;
  vec4 q = texture(uNoise, i.uv * 7. + float(f) * .37); float inside = smoothstep(.62 - .34 * b, .80 - .20 * b, i.col.b + (q.r - .5) * .16), y = x + (q.g - .5) * .16 + (q.r - .5) * .22, reach = .35 + .55 * b, on = inside * smoothstep(reach + .35, reach * .5, abs(y)) * smoothstep(.04, .5, b);
  float p = y / (.30 + .07 * q.b) * 6.2832 + 3.1416 * hash(vec2(f, 3.)), valley = pow(.5 + .5 * cos(p), 2.2), slope = -2.2 * pow(.5 + .5 * cos(p), 1.2) * .5 * sin(p);
  vec2 ux = dFdx(i.uv), uy = dFdy(i.uv), g = vec2(dFdx(i.col.r), dFdy(i.col.r)), way = vec2(.5 * (g.x * uy.y - g.y * ux.y), g.y * ux.x - g.x * uy.x) * sign(ux.x * uy.y - ux.y * uy.x); way /= max(length(way), 1e-9);
  n.xy *= 1. - .45 * b * (1. - inside) * smoothstep(1., .4, abs(x)); /* the picture is twice as wide as high */ n.xy += way * slope * on * .85; shade = 1. - on * (.25 + .55 * valley);
}
#endif
void look(inout In i, inout Skin s) {
  vec2 UV = i.uv, at = (UV - uCut.xy) / (uCut.zw - uCut.xy); vec3 q = texture(uC, at).rgb; vec4 o = texture(uN, at); vec3 n = vec3(o.xy * 2. - 1., 0.); n.z = sqrt(max(1. - dot(n.xy, n.xy), .02)); vec3 d = normalOf(uGrain, UV * uFine); float shade = 1.;
#ifdef FOLDS
  bent(i, n, shade);
#endif
#ifdef TORN
  if (texture(uHole, UV).r < .3333) discard;
#endif
#ifdef PLATE
  vec2 plate = (UV * vec2(4096., 2048.) - vec2(2900., 1490.)) / vec2(256., 128.); vec3 print = texture(uPlate, plate).rgb; if (min(plate.x, plate.y) > 0. && max(plate.x, plate.y) < 1.) q = print;
#endif
  float rim = pow(1. - sat(dot(i.N, i.V)), 3.); s.n = normalize(vec3(n.xy + d.xy * uTooth, n.z)); s.ao = o.a * shade; s.rough = sat(o.b + (texture(uNoise, UV * uFine * .21).g - .5) * .12); vec3 base = q * uBright * (1. + rim * uFuzz) * mix(1., shade, .5); base = mix(base, base * vec3(.95, 1.24, 1.4), sat((q.r - 2.6 * q.g) / max(q.r, .01) * 3.));
  vec3 At = (i.P - cameraPosition) * 100., ab = uGaugeB - uGaugeA.xyz, to = uGaugeA.xyz + ab * sat(dot(At - uGaugeA.xyz, ab) / max(dot(ab, ab), .01)) - At; float r2 = dot(to, to); vec3 l = to / sqrt(max(r2, .01)); float reach = sat(dot(-l, uGaugeWay)) * sat(dot(i.N, l) * .85 + .15) * 7. / (r2 + 2.5);
  s.c = base; s.spec = uShine; vec3 spill = AMBER * (base + .012) * uGaugeA.w * reach * 1.9; if (spill.r > .0005) { s.glow = spill / uSeen; s.kind = GLOW; }
}`,v=`uniform sampler2D uNoise;
void look(inout In i, inout Skin s) {
  vec2 UV = i.uv; float ph = UV.x * 262., see = sat((165. / max(length(i.P - cameraPosition) * 100., 10.) - 1.7) * .6); vec4 a = texture(uNoise, UV * vec2(3., 8.)), b = texture(uNoise, UV * 31.);
  vec2 f = vec2(texture(uNoise, UV * vec2(3., 8.) + vec2(.012, 0.)).r, texture(uNoise, UV * vec2(3., 8.) + vec2(0., .012)).r) - a.r; float rib = .5 + .5 * cos(ph * 6.2832);
  s.n = normalize(vec3(sin(ph * 6.2832) * .5 * see + f.x * 1.6, f.y * 3.2 + (b.g - .5) * .3, 1.)); s.ao = mix(.8, .55 + .45 * rib, see); s.rough = .88 + (b.g - .5) * .1; s.c = vec3(.0145, .015, .0165) * mix(.8, .45 + .7 * rib, see) * (.75 + .5 * a.r) * (.85 + .3 * b.g); s.spec = .10;
}`,y=`uniform sampler2D uC, uN, uNoise; uniform vec4 uCut;
void look(inout In i, inout Skin s) {
  vec2 UV = i.uv, at = (UV - uCut.xy) / (uCut.zw - uCut.xy); vec3 c = texture(uC, at).rgb; vec4 o = texture(uN, at); vec3 n = vec3(o.xy * 2. - 1., 0.); n.z = sqrt(max(1. - dot(n.xy, n.xy), .02)); float core = i.col.r, pale = i.col.g, raw = i.col.b, lit = i.col.a, g0 = dot(c, vec3(.3, .59, .11));
  vec4 q = texture(uNoise, UV * 6.); float blot = smoothstep(.34, .70, q.r + (texture(uNoise, UV * 23.).r - .5) * .35), pores = clamp(g0 / .30, .5, 1.5);
  vec3 dead = mix(vec3(.115, .098, .088), vec3(.262, .243, .204), pale) * (1. - .34 * blot * vec3(.75, .92, .85)) * pores; dead = mix(dead, vec3(.27, .27, .275), core * .55); dead = mix(dead, vec3(.075, .034, .028), raw * .72);
  vec4 w = texture(uNoise, UV * 2.3 + .31), y = texture(uNoise, UV * 11. + .17); float pool = smoothstep(.46, .70, w.r + (y.g - .5) * .5 + (.5 - pale) * .25), fat = smoothstep(.52, .74, w.g + (y.r - .5) * .4) * pale, film = smoothstep(.40, .62, y.b * .55 + w.b * .45 + raw * .12 + (1. - pale) * .08);
  dead *= mix(vec3(1.), vec3(.62, .36, .33), pool * .75); dead = mix(dead, dead * vec3(1.22, 1.10, .80), fat * .7);
  float damp = sat(.35 + raw * .5 + (1. - pale) * .35 + smoothstep(.45, .7, q.b) * .4); s.c = dead * mix(.14, 1., lit); s.rough = mix(mix(.56, .30, damp), .13, film) + .08 * (q.g - .5); s.ao = o.a * mix(.25, 1., lit); s.n = normalize(vec3(n.xy * mix(1.7, .7, film) + (vec2(y.r, y.g) - .5) * .55, n.z));
  s.kind = SKIN; s.glow = mix(vec3(.075, .062, .048), vec3(.07, .018, .014), raw * .7) * lit;
}`,b=`uniform sampler2D uNoise; uniform float uThread, uNight;
void look(inout In i, inout Skin s) {
  vec2 UV = i.uv, fu = vec2(UV.x * .9, UV.y * 2. + i.col.r * 7.) * vec2(.35, 1.); float T = uThread, VA = i.col.a; vec4 a = texture(uNoise, fu), b = texture(uNoise, vec2(UV.x * 1.7, UV.y * 3. + i.col.r * 3.)); float f = pow(1. - sat(abs(dot(i.N, i.V))), 2.4);
  float dx = a.r - texture(uNoise, fu + vec2(.012, 0.)).r, dy = a.r - texture(uNoise, fu + vec2(0., .035)).r; s.n = normalize(vec3(dx * 1.8, dy * 2.8, 1.));
  vec3 pearl = mix(vec3(.225, .208, .176), vec3(.138, .121, .099), a.g * .9) * (.88 + .24 * fract(i.col.r * 9.7)); pearl = mix(pearl, vec3(.100, .066, .047), sat(i.col.b * (.55 + .6 * b.r)) * .85) * mix(.18, 1., VA);
  float thick = smoothstep(.22, .85, i.col.g), nv = sat(abs(dot(i.N, i.V))), inner = sat(nv * 1.15 - .12) * (.75 + .5 * (b.g - .5) - .35 * smoothstep(.5, .75, a.r));
  pearl *= mix(.74, .92, thick); pearl = mix(pearl, vec3(.110, .060, .044) * (.8 + .5 * a.g), thick * inner * .78 * mix(.5, 1., VA));
  float run = pow(sat(.5 + .5 * sin(UV.x * 1.35 + i.col.r * 6. - T * .9 + sin(UV.x * .37 + T * .31) * 2.)), 5.); s.rough = clamp(.10 + .14 * a.b + i.col.b * .06, .08, .5); s.ao = mix(1., .6, i.col.b) * mix(.3, 1., VA);
  s.c = mix(pearl, vec3(.27, .385, .60), sat(f * (.30 + .35 * run) + run * .06) * VA); s.spec = .8; s.kind = THREAD; if (uNight < .5) { s.kind = CLOTH; s.glow = mix(vec3(.118, .098, .074), vec3(.120, .062, .044), thick * (.55 + .45 * a.g)) * mix(.25, 1., VA) * mix(1., .55, i.col.b); s.c += s.glow * .42; }
  if (UV.y < -.5 && uNight < .5) {
    float grain = smoothstep(.30, .72, a.r * .6 + b.g * .4), lump = texture(uNoise, vec2(UV.x * .21, i.col.r * 5.)).r; vec3 bare = mix(vec3(.45, .445, .42), vec3(.19, .168, .138), grain * .9) * (.80 + .42 * lump) * (.92 + .16 * fract(i.col.r * 9.7));
    s.c = mix(bare, vec3(.155, .098, .066), sat(i.col.b * (.5 + .8 * b.r)) * .85) * mix(.10, 1., VA); s.glow = vec3(.085, .080, .070) * mix(.2, 1., VA) * (1. - .6 * i.col.b); s.rough = .34 + .22 * a.b; s.spec = .5; s.ao = mix(1., .7, i.col.b) * mix(.25, 1., VA); s.n = normalize(vec3(dx * 2.6, dy * 3.8, 1.));
  }
}`,x=`uniform vec4 uRoundA[2]; uniform vec3 uRoundB[2];
bool hidden(vec3 at) {
  float far = length(at); vec3 w = at / far;
  for (int j = 0; j < 2; j++) if (uRoundA[j].w > 0.) {
    vec3 pa = uRoundA[j].xyz, pb = uRoundB[j], ba = pb - pa; float r2 = uRoundA[j].w * uRoundA[j].w, bb = dot(ba, ba), bd = dot(ba, w), bo = -dot(ba, pa), od = -dot(pa, w), oo = dot(pa, pa), a = bb - bd * bd, b = bb * od - bo * bd, c = bb * oo - bo * bo - r2 * bb, h = b * b - a * c, t = -1.;
    if (h >= 0.) { t = (-b - sqrt(h)) / a; float y = bo + t * bd; if (y <= 0. || y >= bb) { vec3 oc = y <= 0. ? -pa : -pb; b = dot(w, oc); h = b * b - dot(oc, oc) + r2; t = h > 0. ? -b - sqrt(h) : -1.; } }
    if (t > 0. && t < far - .5) return true;
  }
  return false;
}
`,S={uCharge:{value:1},uFilling:{value:0},uDry:{value:0},uFire:{value:0},uLens:{value:0},uHealth:{value:1},uPulse:{value:0},uThread:{value:0},uSeen:{value:1},uGaugeA:{value:new t},uGaugeB:{value:new e},uGaugeWay:{value:new e},uRoundA:{value:[new t,new t]},uRoundB:{value:[new e,new e]},uBend:{value:new Float32Array(20)},uNight:{value:0},uGel:{value:0},uGelUp:{value:new e(0,1,0)},uGelSide:{value:new e(1,0,0)}};function C(e){let r=Object.values(i),a=e=>({value:r.map(n=>new t(...e(n)))});return{glsl:o,uniforms:{uNoise:{value:e.noise},uGrain:{value:e.grain},uPaint:a(e=>[...e[0],e[2]]),uUnder:a(e=>[...e[1],e[1][0]>.25&&e[4]>0?1:e[2]]),uFeel:a(e=>[e[3],e[4],e[5],e[6]]),uMarks:{value:r.map(e=>new n(e[7],e[8]))}}}}function w(e,n){let i=e=>({value:n[e]}),a=S,s=C(n),w={uNoise:i(`noise`)},T={uRoundA:a.uRoundA,uRoundB:a.uRoundB},E=e=>x+e.replace(/(void look\([^{]*\{)/,e=>e+` if (uRoundA[0].w > 0. && hidden((i.P - cameraPosition) * 100.)) discard;`),D=(e,n,o={},s={})=>({glsl:E(_),...s,uniforms:{...T,uC:i(e),uN:i(n+`_n`),uGrain:i(`grain`),...w,uCut:{value:new t(...r[n])},uGaugeA:a.uGaugeA,uGaugeB:a.uGaugeB,uGaugeWay:a.uGaugeWay,uSeen:a.uSeen,uTooth:{value:o.tooth??.25},uFine:{value:o.fine??14},uBright:{value:o.bright??.52},uFuzz:{value:o.fuzz??.22},uShine:{value:o.shine??.09},...s.uniforms}}),O={tooth:.2,fine:30,fuzz:.4,shine:.09,bright:.5},k={tool:{...s,glsl:E(o),uniforms:{...T,...s.uniforms}},t_bar:{glsl:c,uniforms:{uCharge:a.uCharge,uFilling:a.uFilling,uDry:a.uDry,uSeen:a.uSeen,uNight:a.uNight}},t_led:{glsl:l,uniforms:{uCharge:a.uCharge,uFire:a.uFire,uSeen:a.uSeen}},t_lens:{glsl:u,uniforms:{uLens:a.uLens,uSeen:a.uSeen}},t_screen:{glsl:d,uniforms:{uHealth:a.uHealth,uPulse:a.uPulse,uSeen:a.uSeen}},t_glass:{glsl:f,clear:!0},t_gel:{glsl:m,vertex:p,uniforms:{...w,uGel:a.uGel,uGelUp:a.uGelUp,uGelSide:a.uGelSide}},t_blur:{glsl:h,uniforms:w,twoSided:!0,holes:!0},Glove:D(`glove_c`,`glove`,{},{defines:{FOLDS:0},uniforms:{uBend:a.uBend}}),GloveR:D(`glove_c`,`glove`,{},{defines:{PLATE:1,FOLDS:10},uniforms:{uPlate:i(`glover_plate`),uBend:a.uBend}}),TornGlove:D(`glovetorn_c`,`glove`,{},{defines:{TORN:1,FOLDS:0},uniforms:{uHole:i(`glovetorn_a`),uBend:a.uBend},twoSided:!0,holes:!0}),Worn:D(`worn_c`,`worn`,{tooth:.15,fine:10,bright:.62,shine:.12}),SleeveL:D(`sleevel_c`,`sleevel`,O),SleeveR:D(`sleever_c`,`sleever`,O),Skin:{glsl:E(v),uniforms:{...T,...w}},TornSkin:{glsl:y,uniforms:{...w,uC:i(`skin_c`),uN:i(`skin_n`),uCut:{value:new t(...r.skin)}}},TornThread:{glsl:b,uniforms:{...w,uThread:a.uThread,uNight:a.uNight}},arc:{glsl:g,clear:!0,twoSided:!0,uniforms:{...w,uSeen:a.uSeen}}};return new Map(Object.entries(k).map(([t,n])=>[t,e.look({name:`hands `+t,...n})]))}export{C as n,w as r,S as t};