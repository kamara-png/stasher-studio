// Raw-WebGL port of melon.studio's ember/char rim that travels with the burn.
// Palette is translated from melon's red ramp to our violet ramp.

import type { BurnField } from "./ptx";

const VERTEX = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAGMENT = `
precision highp float;
uniform vec2 u_res;
uniform float u_dpr,u_cell,u_frame,u_spray,u_core,u_band,u_r;
uniform vec2 u_gn,u_origin,u_lohi;
uniform sampler2D u_t0;
uniform vec3 u_black,u_deep,u_red,u_hot,u_pale;

float h21(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vnoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  float a=h21(i),b=h21(i+vec2(1.,0.)),c=h21(i+vec2(0.,1.)),d=h21(i+1.);
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
float dec(vec4 t){return (t.r*65280.+t.g*255.)/65535.;}
float fieldAt(vec2 g){
  vec2 f=floor(g),w=g-f;
  vec2 uv=(f+.5)/u_gn,dx=vec2(1./u_gn.x,0.),dy=vec2(0.,1./u_gn.y);
  float a=dec(texture2D(u_t0,uv)),b=dec(texture2D(u_t0,uv+dx));
  float c=dec(texture2D(u_t0,uv+dy)),d=dec(texture2D(u_t0,uv+dx+dy));
  return mix(u_lohi.x,u_lohi.y,mix(mix(a,b,w.x),mix(c,d,w.x),w.y));
}
vec3 ramp(float h){
  vec3 c=mix(u_black,u_deep,smoothstep(0.,.4,h));
  c=mix(c,u_red,smoothstep(.3,.72,h));
  c=mix(c,u_hot,smoothstep(.72,.92,h));
  return mix(c,u_pale,smoothstep(.93,1.02,h));
}
void main(){
  vec2 px=gl_FragCoord.xy;
  vec2 g=vec2(px.x,u_res.y-px.y)/u_dpr/u_cell+1.;
  float base=fieldAt(g);
  float c=u_r-base;
  vec2 q=px/min(u_res.x,u_res.y);
  float ember=smoothstep(.35,.75,vnoise(q*4.2+u_origin*7.+u_r*1.3));
  float gr=h21(px+u_frame*61.7),g2=h21(px+917.3+u_frame*37.3);
  float a=smoothstep(-u_spray,0.,c);a*=a;
  float cov=c>=0.?exp(-c/u_band):step(gr,a)*step(-u_spray,c);
  float core=(1.-smoothstep(0.,u_core*(.6+.55*ember),abs(c)))*step(g2,.35+.65*ember);
  float edge=.84+.2*core*(.45+.55*ember)+(g2-.5)*.32;
  gl_FragColor=vec4(ramp(clamp(edge,0.,1.05))*cov,cov);
}`;

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

export function createBurnOverlay(field: BurnField) {
  const layer = document.createElement("div");
  layer.className = "ptx-bt-layer";
  layer.setAttribute("aria-hidden", "true");

  const canvas = document.createElement("canvas");
  layer.append(canvas);
  document.body.append(layer);

  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  });

  if (!gl) {
    return {
      draw: () => {},
      destroy: () => layer.remove(),
    };
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const scale =
    field.width * field.height * dpr * dpr > 2903040
      ? Math.sqrt(2903040 / (field.width * field.height))
      : dpr;
  canvas.width = Math.round(field.width * scale);
  canvas.height = Math.round(field.height * scale);

  const program = gl.createProgram();
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!program || !vertex || !fragment) {
    return {
      draw: () => {},
      destroy: () => layer.remove(),
    };
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );
  const attribute = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(attribute);
  gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const pixels = new Uint8Array(field.gx * field.gy * 4);
  for (let i = 0; i < field.f.length; i++) {
    const value = Math.round(65535 * Math.min(1, Math.max(0, field.f[i] / 4)));
    pixels[4 * i] = value >> 8;
    pixels[4 * i + 1] = value & 255;
    pixels[4 * i + 3] = 255;
  }
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    field.gx,
    field.gy,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    pixels
  );

  const u = (name: string) => gl.getUniformLocation(program, name);
  const loc = {
    res: u("u_res"),
    dpr: u("u_dpr"),
    cell: u("u_cell"),
    frame: u("u_frame"),
    spray: u("u_spray"),
    core: u("u_core"),
    band: u("u_band"),
    r: u("u_r"),
    gn: u("u_gn"),
    origin: u("u_origin"),
    lohi: u("u_lohi"),
    t0: u("u_t0"),
    black: u("u_black"),
    deep: u("u_deep"),
    red: u("u_red"),
    hot: u("u_hot"),
    pale: u("u_pale"),
  };

  gl.uniform2f(loc.res, canvas.width, canvas.height);
  gl.uniform1f(loc.dpr, scale);
  gl.uniform1f(loc.cell, 8);
  gl.uniform2f(loc.gn, field.gx, field.gy);
  gl.uniform2f(loc.lohi, 0, 4);
  gl.uniform1f(loc.spray, 0.06);
  gl.uniform1f(loc.core, 0.014);
  gl.uniform1f(loc.band, 0.035);
  gl.uniform1i(loc.t0, 0);
  gl.uniform3f(loc.black, 0.051, 0, 0.094);
  gl.uniform3f(loc.deep, 0.298, 0.114, 0.584);
  gl.uniform3f(loc.red, 0.545, 0.361, 0.965);
  gl.uniform3f(loc.hot, 0.753, 0.518, 0.988);
  gl.uniform3f(loc.pale, 0.914, 0.835, 1);
  gl.uniform2f(
    loc.origin,
    field.origin.x * (field.width / field.height),
    1 - field.origin.y
  );

  return {
    draw(radius: number, frame: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(loc.r, radius);
      gl.uniform1f(loc.frame, frame % 97);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      layer.remove();
    },
  };
}
