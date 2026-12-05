// Distortion shader from Jan Kohlbach's real-world-shader example
// (via Codrops, "How to create distortion and grain effects on scroll"),
// adapted to raw WebGL2.

export const vertexShader = `#version 300 es
in vec2 a_pos;
in vec2 a_uv;

uniform vec2 uTextureSize;
uniform vec2 uQuadSize;

out vec2 vUv;
out vec2 vUvCover;

void main() {
  vUv = a_uv;

  // "cover" mapping to preserve aspect ratio
  float texR = uTextureSize.x / uTextureSize.y;
  float quadR = uQuadSize.x / uQuadSize.y;
  vec2 s = vec2(1.0);
  if (quadR > texR) { s.y = texR / quadR; } else { s.x = quadR / texR; }
  vUvCover = vUv * s + (1.0 - s) * 0.5;

  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

export const fragmentShader = `#version 300 es
precision highp float;

uniform sampler2D uTexture;
uniform float uTime;
uniform float uScrollVelocity;   // signed
uniform float uVelocityStrength; // 0..1, decays to 0

in vec2 vUv;
in vec2 vUvCover;

out vec4 fragColor;

void main() {
  vec2 texCoords = vUvCover;

  // drive distortion amount from velocity strength
  float amt = 0.03 * uVelocityStrength;

  // small wave that doesn't depend on the mouse
  float t = uTime * 0.8;
  texCoords.y += sin((texCoords.x * 8.0) + t) * amt;
  texCoords.x += cos((texCoords.y * 6.0) - t * 0.8) * amt * 0.6;

  // directional tint: push R/G/B differently by scroll direction
  float dir = sign(uScrollVelocity);
  vec2 tc = texCoords;

  float r = texture(uTexture, tc + vec2( amt * 0.50 * dir, 0.0)).r;
  float g = texture(uTexture, tc + vec2( amt * 0.25 * dir, 0.0)).g;
  float b = texture(uTexture, tc + vec2(-amt * 0.35 * dir, 0.0)).b;

  fragColor = vec4(r, g, b, 1.0);
}`;
