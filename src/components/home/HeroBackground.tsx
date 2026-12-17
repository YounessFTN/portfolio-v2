"use client";

import { useEffect, useRef } from "react";

const VERTEX = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Diagonal bands of light that flow across the panel, in blues.
const FRAGMENT = `
precision mediump float;
uniform vec2 uResolution;
uniform float uTime;

vec3 navy = vec3(0.012, 0.035, 0.11);
vec3 deep = vec3(0.03, 0.16, 0.42);
vec3 blue = vec3(0.09, 0.4, 0.9);
vec3 sky = vec3(0.45, 0.74, 1.0);

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 p = vec2(uv.x * uResolution.x / uResolution.y, uv.y);
  float t = uTime;

  // Soft warping so the bands bend and breathe.
  vec2 q = p;
  q.x += 0.18 * sin(p.y * 2.3 + t * 0.55);
  q.y += 0.14 * sin(p.x * 1.7 - t * 0.45);
  q += 0.06 * vec2(sin(q.y * 5.0 + t * 0.9), cos(q.x * 4.0 - t * 0.7));

  // Distance along the diagonal (top-left to bottom-right).
  float d = dot(q, normalize(vec2(1.0, 0.75)));

  float bandA = 0.5 + 0.5 * sin(d * 3.2 - t * 0.9);
  float bandB = 0.5 + 0.5 * sin(d * 7.0 + t * 0.6 + sin(q.x * 2.0 + t * 0.3));
  float glow = smoothstep(0.55, 1.0, bandA) * 0.85 + smoothstep(0.75, 1.0, bandB) * 0.35;

  vec3 color = mix(navy, deep, smoothstep(0.0, 0.7, bandA));
  color = mix(color, blue, glow);
  color = mix(color, sky, pow(glow, 3.0) * 0.55);

  // Brighter top-left corner, darker bottom, like the reference.
  color *= 0.75 + 0.45 * smoothstep(1.2, 0.0, distance(uv, vec2(0.05, 0.95)));
  color *= 0.82 + 0.18 * uv.y;

  // A touch of grain to avoid banding.
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  color += (grain - 0.5) * 0.025;

  gl_FragColor = vec4(color, 1.0);
}
`;

/** Animated WebGL gradient behind the hero. Falls back to the CSS gradient. */
export const HeroBackground = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };

    const vertex = compile(gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "uResolution");
    const uTime = gl.getUniformLocation(program, "uTime");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = true;
    const start = performance.now();

    const draw = () => {
      gl.uniform1f(uTime, reduceMotion ? 4 : (performance.now() - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "true";
    };

    const loop = () => {
      draw();
      if (visible && !reduceMotion) frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) loop();
    });

    const onResize = () => {
      resize();
      draw();
    };

    resize();
    loop();
    observer.observe(canvas);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};
