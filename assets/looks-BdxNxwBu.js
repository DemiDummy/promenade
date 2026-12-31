import{n as e,t}from"./looks-9Zy9k1_7.js";var n=`uniform sampler2D uNoise, uGrain;
float edge(float d) { return sat(.5 - d / max(fwidth(d), 1e-5)); }      // 1 inside, one pixel soft
float bar(vec2 p, vec2 a, vec2 b, float r) { vec2 q = p - a, w = b - a; return length(q - w * sat(dot(q, w) / dot(w, w))) - r; }
`,r=`${n}
void look(inout In i, inout Skin s) {
  vec2 u = vec2(i.uv.x, 1. - i.uv.y); vec4 a = texture(uNoise, u * vec2(.11, 2.3) + .2), b = texture(uNoise, vec2(u.x * .4, u.y * 9.) + .6); float far = smoothstep(.15, .5, fwidth(u.y) * 520.), side = abs(u.x - .5) * 2.;
  // a twill: ribs along, threads slanting across them
  float rib = sin(u.x * 2. * PI * 11.), thread = sin((u.y * 520. + abs(fract(u.x * 5.5) - .5) * 5.) * 2.); vec3 c = vec3(.440, .088, .0090) * (1. + .16 * thread * (1. - far)) * (.80 + .40 * a.r);
  c = mix(c, vec3(.021, .022, .024), smoothstep(.70, .74, side) * smoothstep(.97, .93, side)); c = mix(c, vec3(.30, .16, .085), smoothstep(.55, .80, b.g) * .35);      // graphite lines along both edges, and where it was rubbed pale
  c = mix(c, vec3(.05, .042, .034), smoothstep(.45, .8, a.g) * .35); s.c = c; s.rough = .80; s.spec = .22; s.ao = 1. - .25 * smoothstep(.9, 1., side); s.n = normalize(vec3(rib * .30 * (1. - far), thread * .26 * (1. - far), 1.));
}`,i=`${n}
void look(inout In i, inout Skin s) {
  bool ball = i.uv.x < 5.; vec2 u = vec2(i.uv.x, 1. - i.uv.y), m = ball ? vec2(i.uv.x * 1.9, u.y * 1.18) : u; vec4 a = texture(uNoise, m * .9 + .1), b = texture(uNoise, m * 4.1 + .37), f = texture(uNoise, m * vec2(17., 13.));
  vec3 c = vec3(.470, .092, .0088) * (.86 + .28 * a.r), through = vec3(.56, .105, .0065); float shut = 0.; c = mix(c, c * vec3(.62, .54, .60), smoothstep(.30, .95, a.g) * .4); c = mix(c, vec3(.34, .15, .07), smoothstep(.55, .95, b.g) * .12);
  if (ball) {      // eight gores with a taped seam, two bands that throw light back, and the letter of the case three times round
    float seam = edge(abs(fract(u.x * 8. + .5) - .5) / 8. * 1.9 - .011), stitch = edge(abs(abs(fract(u.x * 8. + .5) - .5) / 8. * 1.9 - .008) - .0011) * step(.4, fract(u.y * 90.)); c = mix(c, c * .62, seam * .8); c = mix(c, vec3(.03), stitch * .6); shut = max(shut, seam * .5);
    float band = max(edge(abs(u.y - .245) - .022), edge(abs(u.y - .872) - .016)); c = mix(c, vec3(.44, .43, .40) * (.8 + .3 * a.r), band); shut = max(shut, band); s.metal = band * .25;
    vec2 p = vec2((fract(u.x * 3.) - .5) / 3. * 1.9, (u.y - .57) * 1.18); float d = min(min(bar(p, vec2(-.150, -.205), vec2(0., .205), .030), bar(p, vec2(.150, -.205), vec2(0., .205), .030)), bar(p, vec2(-.095, -.080), vec2(.095, -.080), .026)); d = max(d, abs(p.y) - .205); float ink = edge(d) * (1. - .5 * smoothstep(.66, .84, b.g)); c = mix(c, vec3(.014, .0145, .016), ink); shut = max(shut, ink); }
  s.c = c; s.rough = .42 + .25 * a.g; s.spec = .38; s.kind = CLOTH; s.glow = through * (1. - shut) * (1. - .3 * smoothstep(.30, .95, a.g)); s.n = normalize(vec3((f.rg - .5) * .16, 1.));
}`,a=`${n}uniform float uFrom;
void look(inout In i, inout Skin s) {
  vec2 u = vec2(i.uv.x, 1. - i.uv.y); float x = u.x + uFrom, d = abs(fract((x + .11) / .44 + .5) - .5) * .44 - .11, pale = edge(d); vec4 a = texture(uNoise, u * 1.3), b = texture(uNoise, u * 38.);
  s.c = mix(vec3(.0125, .023, .064), vec3(.62, .55, .41), pale) * (.82 + .3 * a.r) * (.9 + .2 * b.g); s.rough = .92; s.spec = .15; s.kind = CLOTH; s.glow = mix(vec3(.004, .010, .032), vec3(.62, .52, .34), pale) * .55; s.n = normalize(vec3((b.rg - .5) * .5, 1.));
}`,o=`${n}uniform sampler2D uPrint;
void look(inout In i, inout Skin s) {
  int k = int(i.col.a * 255. / 16.); vec3 p = i.rest, side = pow(abs(i.restN), vec3(4.)); side /= side.x + side.y + side.z; float worn = i.col.r, low = i.col.g;
  vec4 a = texture(uNoise, p.zy * 3.1 + .2) * side.x + texture(uNoise, p.xz * 3.1 + .5) * side.y + texture(uNoise, p.xy * 3.1 + .8) * side.z, b = texture(uNoise, p.zy * 14. + .2) * side.x + texture(uNoise, p.xz * 14. + .5) * side.y + texture(uNoise, p.xy * 14. + .8) * side.z; float dust = smoothstep(.5, 1., i.N.y) * (.25 + .5 * a.g) * (1. - worn), dirt = sat(low * 1.3 + (a.r - .55) * .5);
  if (k < 2) {
    vec3 q = k == 1 ? p.yxz : p; float ring = texture(uNoise, vec2(q.x * .30 + .05 * a.r, q.y * 9. + q.z * 11.)).r, fine = texture(uNoise, vec2(q.x * 3.2, q.y * 61. + q.z * 73.)).g, pore = smoothstep(.60, .74, texture(uNoise, vec2(q.x * 9., q.y * 190. + q.z * 170.)).g);
    s.c = mix(vec3(.066, .028, .0122), vec3(.118, .052, .0225), smoothstep(.25, .75, ring)) * (.75 + .5 * fine) * (1. - .45 * pore); s.c = mix(s.c, vec3(.165, .080, .038), smoothstep(.60, 1.05, worn + (fine - .5) * .3) * .6); s.rough = .40 + .06 * a.g + .25 * dust + .10 * smoothstep(.5, 1., worn); s.spec = .36;
  } else if (k == 2) { float rub = smoothstep(.15, .7, worn + (b.r - .5) * .5); s.c = mix(vec3(.235, .125, .034), vec3(.56, .375, .135), sat(rub + .45 * a.g)); s.metal = 1. - .55 * dirt; s.rough = mix(.44, .21, rub) + .10 * b.g; s.c *= 1. - .5 * dirt; }
  else if (k == 3) { float bare = smoothstep(.50, .75, worn + (b.g - .5) * .6); s.c = mix(vec3(.0125, .0175, .0150) * (.8 + .4 * a.r), vec3(.115, .072, .046), bare); s.rough = .42 + .2 * a.g + .2 * bare; s.metal = .3 * bare; s.n = normalize(vec3((b.rg - .5) * .28, 1.)); }
  else if (k == 4) { float chip = smoothstep(.62, .80, worn + (b.g - .5) * .7); s.c = mix(vec3(.50, .465, .375) * (.88 + .2 * a.r), vec3(.028, .022, .019), chip); s.rough = .20 + .3 * chip + .15 * a.g; }
  else if (k == 6) { s.c = vec3(.0042, .0110, .0062); s.rough = .07 + .2 * a.g * low; s.spec = .55; }
  else if (k == 7) { s.c = vec3(.012, .0115, .011); s.rough = .5; }
  else if (k == 8) { s.c = texture(uPrint, i.uv).rgb * .62; s.rough = .34 + .10 * a.g; s.spec = .22; }      // the deck plans' print under its varnish (src/deck/plan.ts)
  else if (k == 9) { s.c = vec3(.335, .306, .235) * (.90 + .16 * a.r) * (1. - .10 * smoothstep(.55, .85, b.g)); s.c = mix(s.c, vec3(.225, .165, .095), smoothstep(.35, .95, low + (a.g - .5) * .5) * .45); s.rough = .88; s.spec = .18; }      // paper, browner where thumbs were
  else if (k == 10) { float rub = smoothstep(.35, .85, worn + (b.g - .5) * .6), weave = texture(uNoise, vec2(p.x + p.y, p.z - p.y) * 46.).g - .5; s.c = mix(vec3(.082, .088, .086) * (.86 + .28 * a.r), vec3(.19, .185, .165), rub * .8); s.rough = .80; s.spec = .22; s.n = normalize(vec3(weave * .22, (b.g - .5) * .16, 1.)); }      // a box file's grey cloth, pale at its edges
  else if (k == 11) { float rub = smoothstep(.40, .90, worn + (b.g - .5) * .5); s.c = mix(vec3(.088, .046, .021) * (.75 + .5 * a.r), vec3(.185, .115, .062), rub * .7); s.rough = .46 + .22 * a.g; s.spec = .3; }      // hardboard under old varnish
  else if (k == 12) { s.c = mix(vec3(.150, .0190, .0120) * (.80 + .4 * a.r), vec3(.23, .085, .055), smoothstep(.45, .95, worn + (b.g - .5) * .6) * .5); s.rough = .82; s.spec = .2; }      // the red of the tags' feet: cloth tape
  else if (k == 13) { float weave = texture(uNoise, vec2(p.x + p.y, p.z - p.y) * 46.).g - .5; s.c = mix(vec3(.318, .268, .184) * (.92 + .14 * a.r), vec3(.205, .150, .086), smoothstep(.45, 1.05, low + (a.g - .5) * .6) * .5); s.rough = .86; s.spec = .18; s.n = normalize(vec3(weave * .12, (b.g - .5) * .10, 1.)); }      // pale card
  else if (k == 14) { s.c = mix(vec3(.62, .61, .565), vec3(.34, .32, .28), sat(low * .8 + (a.g - .5) * .5)); s.metal = .78; s.rough = .60 + .12 * a.g; }      // tinned steel, dull
  else { s.c = vec3(.58, .55, .47); s.rough = .22; s.kind = FROST; }
  s.c = mix(s.c, vec3(.13, .115, .095), dust * .35); s.c *= 1. - .45 * dirt; s.ao = 1. - .5 * low;
}`,s=`uniform float uPart, uSeen;
void look(inout In i, inout Skin s) { float k = floor(i.uv.x * 5.), lit = sat(uPart * 5. - k); lit = lit > .02 ? .3 + .7 * lit : 0.; s.c = vec3(.022, .008, .002); s.rough = .18; s.glow = vec3(1., .24, .006) * (.003 + .62 * lit) / uSeen; s.kind = GLOW; s.spec = .3; }`,c=`uniform float uFree; void bend(inout vec3 p, inout vec3 n, float t) { float h = max(p.y - 1.863, 0.), k = uFree * h * smoothstep(0., .9, h); p.x += k * (.036 * sin(t * .83) + .018 * sin(t * 1.93 + 1.)); p.z += k * (.045 * sin(t * .61 + 2.) + .014 * sin(t * 2.3)); p.y -= k * .010 * (1. + sin(t * .83)); }`;function l(n,l){let u={uNoise:{value:l.noise},uGrain:{value:l.grain}},d={tool:e(l),ship:{glsl:o,uniforms:{...u,uPrint:{value:l.noise}}},f_gauge:{glsl:s,uniforms:{uPart:{value:1},uSeen:t.uSeen}},f_web:{glsl:r,uniforms:u},f_film:{glsl:i,uniforms:u,twoSided:!0},f_canvas:{glsl:a,uniforms:{...u,uFrom:{value:12}},twoSided:!0}};for(let e of[`tool`,`f_film`])d[e]={...d[e],vertex:c,uniforms:{...d[e].uniforms,uFree:{value:0}}};return new Map(Object.entries(d).map(([e,t])=>[e,n.look({name:`finds `+e,...t})]))}export{l as t};