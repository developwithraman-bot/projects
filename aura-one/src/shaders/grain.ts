export const grainVertexShader = /* glsl */ \`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
\`;

export const grainFragmentShader = /* glsl */ \`
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  float randomNoise(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233)) + uTime * 0.13) * 43758.5453);
  }

  void main() {
    float grain = randomNoise(vUv * vec2(1500.0, 900.0));
    gl_FragColor = vec4(vec3(grain), uOpacity);
  }
\`;