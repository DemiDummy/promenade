import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";var t=e({OWN:()=>n,ware:()=>a}),n={crystal:11,silver:12,wine:13,skin:14,shade:15,soak:16},r=`
uniform vec4 uGlint;      // how far the shutters T1, T2 and T3 are open, and how strongly the player's lamp burns; below 0: how far Night Eyes are open (never both, player.ts)
#define LAMP max(uGlint.w, 0.)
#define SEES max(-uGlint.w, 0.)      /* Night Eyes know glass and still wine by a gloss sharper than .06, and wet cloth by a shine over a half. Only for them: by lamp and by day all stays as it is */
/** What something polished at p has to show along r. x: how pale, 1 is cloth; y: how much of it is cloth, which takes the lamp's light and not the room's. soft: how far edges run, metres and shares alike. */
vec2 around(vec3 p, vec3 r, float soft) {
  r += vec3(1e-4, 1.3e-4, 1.7e-4); vec3 t3 = (mix(vec3(80.1, 10.1, 0.), vec3(111.9, 35.9, 3.8), step(0., r)) - p) / r; float t = min(min(t3.x, t3.y), t3.z), v, u; vec3 h = p + r * t;
  if (t == t3.z) { vec2 g = abs(fract(h.xy / vec2(4., 3.2)) - .5); v = r.z > 0. ? mix(.52, .24, smoothstep(.36 - 1.4 * soft, .46 + 1.4 * soft, max(g.x, g.y))) : .05; }      // the coffers between their beams; the carpet
  else {
    u = t == t3.x ? h.y : h.x; v = mix(.07, .34, smoothstep(1. - soft, 1.06 + soft, h.z)) * mix(1., .30, smoothstep(.38 - soft, .43 + soft, abs(fract(u / 2.) - .5))); v = mix(v, .55, smoothstep(3.3 - soft, 3.4 + soft, h.z));      // panelling, silk between pilasters, the cornice
    if (t == t3.y && r.y > 0.) { vec3 on = smoothstep(vec3(1.95 + soft), vec3(1.95 - soft), abs(h.x - vec3(102., 106., 86.))) * smoothstep(vec3(soft), vec3(-soft), h.z - 3.25 * uGlint.xyz) * step(vec3(.02), uGlint.xyz); float w = dot(on, vec3(1.)) * smoothstep(3.2 + soft, 3.2 - soft, h.z), bar = smoothstep(.45 - soft, .48 + soft * .5, abs(fract(h.x / .66) - .5)); v = mix(v, 2.6 * (1. - .85 * bar), w); }
  }
  float low = smoothstep(.22, .04, abs(r.z)) * step(p.z, 1.25) * step(.6, p.z), a = atan(r.y, r.x), s = textureLod(uNoise, vec2(a * .9, p.x * .11), 1.).g; v = mix(v, mix(.05, .60, smoothstep(.46 - soft, .60 + soft, s)), low * .60);      // along the table stand other silver, other glasses, flowers, chairs
  if (r.z < 0.) { float q = (.781 - p.z) / r.z; vec2 c = p.xy + r.xy * q; float on = step(0., q) * smoothstep(12. + soft, 12. - soft, abs(c.x - 96.)) * smoothstep(1. + soft, 1. - soft, abs(c.y - 22.6)); return mix(vec2(v, 0.), vec2(mix(.34, 1., smoothstep(0., .055, q)), 1.), on); }      // the cloth, darker close to a foot
  return vec2(v, 0.);
}
Skin plainOwn(vec3 c, float rough) { Skin o; o.c = c; o.n = vec3(0., 0., 1.); o.rough = rough; o.metal = 0.; o.ao = 1.; o.spec = .5; o.glow = vec3(0.); return o; }
vec3 towards(vec3 n, vec3 cv) { return dot(n, cv) < .02 ? normalize(n + cv * (.04 - dot(n, cv))) : n; }
/** Silver that was polished every day until eight weeks ago: as bright as the cloth where it mirrors the cloth, dark where it mirrors the panelling, dull in its hollows. The mirrored cloth lies flat in the lamp's light, the jug stands upright in it: without flat_ its lower half was brighter than the cloth beside it and looked like china. */
Skin silverOf(vec3 m, vec3 n3, vec3 cv, vec4 VC) {
  vec4 a = atU(uNoise, vec2(5.), vec2(VC.r)), b = atU(uNoise, vec2(31.), vec2(VC.r * 3.1)); vec3 n = towards(normalize(n3 + (a.rgb - .5) * mix(.022, .006, smoothstep(.75, .97, abs(n3.z)))), cv), r = reflect(-cv, n); vec2 v = around(m, r, .10);      /* a flat dish mirrors the beams six metres over it: the least dent tore them into streaks. calm: the lamp is beside the eye, so of its light on a flat dish one sees only the foot of the highlight, and that goes with the fourth power of the roughness: a noise of .035 made it half as bright here and half as bright again there, like brushed stone */ float flat_ = mix(1., clamp(cv.z / max(dot(n, cv), .2), .10, 1.1), LAMP * v.y), mine = smoothstep(.93, .992, dot(n, cv)) * LAMP, calm = mix(.45, .15, smoothstep(.75, .97, abs(n3.z))), dull = sat(VC.b * 1.15 + .14 * calm * smoothstep(.55, .90, a.b)), out_ = smoothstep(1., 2., v.x) * (1. - v.y);
  Skin o = plainOwn(vec3(.97, .94, .88) * mix(1., .86, v.y) * mix(min(.20 + 1.05 * v.x * flat_, 1.), 1., mine), .20 + .07 * calm * (b.g - .5) + .30 * dull); o.c *= mix(vec3(1.), vec3(.20, .165, .125), dull * .85) * mix(vec3(1.), vec3(1., .74, .44), out_); o.metal = 1. - mix(.20, .55, v.y) * (1. - mine) * (1. - dull); return o;      // what is mirrored cloth takes the lamp as cloth does
}
/** Drinking glass. Every dot shows one of three things, a die says which: something mirrored sharply (an open window, the player's lamp), what stands behind seen upside down through its thick parts, its dark outline; or nothing. */
Skin glassOf(vec3 m, vec3 n3, vec3 cv, vec4 VC, float die, out bool there, out bool see) {
  float thick = atU(uFilm, vec2(6.25), vec2(0.)).b, f = pow(1. - sat(dot(n3, cv)), 3.); vec4 a = atU(uNoise, vec2(3.), vec2(VC.r)); vec3 n = towards(normalize(n3 + (a.rgb - .5) * .03), cv); see = false;
  float win = smoothstep(.9, 1.7, around(m, reflect(-cv, n), .02).x) * (.55 + .45 * f), lamp = smoothstep(.978, .996, dot(n, cv)) * LAMP, g = max(win, lamp * .9), body = .72 * smoothstep(.40, .95, thick), edge = .05 + .80 * f; there = die < g + body + edge;
  if (die < g) { Skin o = plainOwn(vec3(.95), .11); o.metal = 1.; return o; }
  if (die < g + body) { float v = around(m, refract(-cv, n, .66), .03).x; Skin o = plainOwn(vec3(.80, .87, .84) * (.03 + .52 * min(v, 1.3)), mix(.12, .04, SEES)); o.glow = vec3(.12, .13, .125); see = true; return o; }
  Skin o = plainOwn(mix(vec3(.15, .165, .158), vec3(.045, .050, .047), sat(3. * f)), mix(.12, .04, SEES)); o.glow = vec3(.12, .13, .125); see = true; return o;
}
/** Wine that has stood: black in its depth, red where there is little of it to look through, a line of light where it climbs the glass. G in the mesh: that line. */
Skin wineOf(vec3 m, vec3 n3, vec3 cv, vec4 VC) {
  float f = 1. - sat(dot(n3, cv)), thin = max(pow(f, 1.6), .85 * VC.g), top = smoothstep(.8, .95, n3.z) * (1. - .8 * VC.g), v = around(m, reflect(-cv, n3), .03).x; Skin o = plainOwn(mix(vec3(.016, .0018, .0030), vec3(.235, .0125, .0175), thin * (1. - .85 * top)), mix(.12, .04, SEES)); o.c += vec3(.9, .85, .8) * .045 * v * (.15 + f * f); o.glow = vec3(.46, .020, .028) * (.12 + .88 * thin) * (1. - .75 * top); return o;
}
/** Red wine that ran into the cloth weeks ago. It is no sheet on it: every thread drank a little further or less far than its neighbour, so the edge is frayed along the weave, the cloth stays cloth in it, and it dried darkest where it stopped. B in the mesh: 0 in the middle, .7 where it stopped, 1 where there is none. */
Skin soakOf(vec4 VC, float die, out bool there) {
  float warp = atU(uNoise, vec2(26., 2.2), vec2(0.)).r, weft = atU(uNoise, vec2(2.2, 26.), vec2(.37)).r, big = atU(uNoise, vec2(5.), vec2(.1)).g, b = VC.b + (max(warp, weft) - .62) * .30 + (big - .5) * .16; there = die < smoothstep(.98, .82, b);
  float rim = smoothstep(.42, .74, b), much = mix(.62 + .36 * big, 1.25, rim * rim) * (.82 + .36 * min(warp, weft)); Skin o = plainOwn(vec3(.60, .585, .565) * exp(-much * vec3(1.75, 2.85, 2.75)), .92); o.spec = mix(.3, .66, SEES * smoothstep(.62, .34, b)); return o;
}
/** A face in the growth, lit as the ship's people are, so that the light goes into it and comes out red. R: how far it has turned into what grows there, G: where blood stands, B: how deep it lies, A: how thin it is there. */
Skin skinOf(int id, vec4 VC) {
  vec4 t0 = row(id, 0), t2 = row(id, 2), t3 = row(id, 3), t6 = row(id, 6); float layer = row(id, 1).w - 100.; const float P = 1. / .055; vec4 g = dU * P, k = textureGrad(uSmallC, vec3(U * P, layer), g.xy, g.zw), w = textureGrad(uSmallN, vec3(U * P, layer), g.xy, g.zw), a = atU(uNoise, vec2(6.), vec2(float(id) * .173)), b = atU(uNoise, vec2(23.), vec2(float(id) * .391));
  vec3 c = t0.rgb * mix(vec3(1.07, .97, .93), vec3(.95, .985, .99), smoothstep(.3, .7, a.r)) * (.86 + .28 * b.g); float turned = sat(VC.r * 1.15 - .30 * b.g); c = mix(c, vec3(.46, .45, .42) * (.8 + .4 * a.g), turned * .72); float blood = sat(VC.g * (.65 + .7 * b.r) * t2.w), deep = sat(VC.b * (.75 + .5 * a.g) * t3.w); c = mix(c, t2.rgb, blood); c *= mix(vec3(1.), t3.rgb * 3.2, deep);
  float pore = dot(k.rgb, LUMA) / .12; c *= mix(1., clamp(pore, .6, 1.3), .22); Skin o = plainOwn(c, clamp(t6.z + .12 * (b.b - .5) - .10 * blood + .16 * deep + .06 * turned, .24, .66)); vec2 p = (w.xy * 2. - 1.) * .30 + (b.rg - .5) * .10; o.n = normalize(vec3(p, 1.)); o.spec = .44; o.ao = 1. - .55 * deep;
  // the body they grow from is wet where it folds and in patches: darker there, smooth, and over a half of shine, by which Night Eyes know wet things
  if (row(id, 5).x > .5) { float wet = smoothstep(.30, .62, sat(VC.b * .75) + .55 * a.b * (1. - .6 * turned) + .16 * b.r - .10); o.c *= mix(1., .62, wet); o.rough = mix(o.rough, .15 + .06 * b.b, wet); o.spec = mix(.58, .66, wet); o.n = normalize(vec3(p * mix(1., .45, wet), 1.)); }
  o.glow = vec3(.55, .13, .05) * VC.a * VC.a * .55 * (1. - deep); return o;
}
`,i=`
  float die = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy) + 5.588238 * (mod(uFrame, 8.) + 1.), vec2(.06711056, .00583715)))); kind = 0;
  if (form == ${n.crystal}) { bool there, see; s = glassOf(m, n3, cv, vC, die, there, see); if (!there) discard; if (see) kind = 2; }      // 2: cloth, which lets light through from behind. As a film it was growth to Night Eyes and shone there like the threads
  else if (form == ${n.silver}) {      // its scratches and tarnish by the metre of the room, not by the piece's own picture: that is pulled long round a dish, and there they ran like the grain of marble
    vec2 u0 = U; vec4 d0 = dU; vec3 w = abs(n3), gx = toShip(px), gy = toShip(py); if (w.z > max(w.x, w.y)) { U = m.xy; dU = vec4(gx.xy, gy.xy); } else if (w.x > w.y) { U = m.yz; dU = vec4(gx.yz, gy.yz); } else { U = m.xz; dU = vec4(gx.xz, gy.xz); }
    s = silverOf(m, n3, cv, vC); U = u0; dU = d0;
  }
  else if (form == ${n.wine}) { s = wineOf(m, n3, cv, vC); kind = 2; }
  else if (form == ${n.soak}) { bool there; s = soakOf(vC, die, there); if (!there) discard; }
  else if (form == ${n.skin}) { s = skinOf(id, vC); kind = 4; }
  else { if (die > .38 * atU(uFilm, vec2(6.25), vec2(0.)).b) discard; s = plainOwn(vec3(.085, .080, .074), 1.); s.spec = .1; }      // the shade under a foot, on the cloth
`;function a(e){let t=e.lastIndexOf(`void main()`),n=e.indexOf(`float whole; s = filmOf(`),a=e.indexOf(`kind = 8;`,n);if(t<0||n<t||a<0)throw Error(`the Gym's program for films has changed: no place for the Long Table's glass and silver`);return e.slice(0,t)+r+e.slice(t,n)+i+e.slice(a+9)}export{a as n,t as r,n as t};