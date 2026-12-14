'use client';

import { useLayoutEffect, useRef } from 'react';

import { usePrefersReducedMotion } from '@/lib/motion';

/**
 * Eclipse background from designs.here (free, personal and client work).
 * The rim colour is the canvas `color`. The dark field is theirs; the fade
 * into the page black lives in CSS, only along the bottom edge.
 */
const FRAGMENT = `precision highp float;
uniform vec2 u_size;
uniform float u_time;
uniform vec3 u_colour;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float grain() {
  return hash(gl_FragCoord.xy * 0.731 + floor(u_time * 12.0) * 1.37) - 0.5;
}

vec3 scene(vec2 uv, float aspect, float t, vec3 colour) {
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 centre = vec2(aspect * 0.5, -1.2);
  vec2 from = p - centre;
  float edge = length(from) - 1.56;
  float around = atan(from.x, from.y);
  float bright = 0.16 + 0.84 * exp(-pow((around - 0.16 * sin(t * 0.3)) * 2.6, 2.0));

  vec3 hot = mix(colour, vec3(1.0), 0.75);
  vec3 c = vec3(0.018, 0.02, 0.035);
  float outside = step(0.0, edge);
  c += colour * exp(-max(edge, 0.0) * 4.2) * outside * 0.6 * bright;
  c += colour * exp(-max(edge, 0.0) * 14.0) * outside * 0.7 * bright;
  c += colour * exp(edge * 16.0) * (1.0 - outside) * 0.3 * bright;
  c += hot * exp(-abs(edge) * 130.0) * 1.25 * bright;
  return c + grain() * (0.012 + 0.02 * bright * exp(-abs(edge) * 3.0));
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_size;
  gl_FragColor = vec4(scene(uv, u_size.x / u_size.y, u_time, u_colour), 1.0);
}`;

const VERTEX = 'attribute vec2 corner; void main() { gl_Position = vec4(corner, 0.0, 1.0); }';

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function readColour(canvas: HTMLCanvasElement) {
  const css = getComputedStyle(canvas).color;
  const parts = css.match(/[\d.]+/g);
  if (!parts || parts.length < 3) return null;
  const channels = parts.slice(0, 3).map(Number);
  return css.startsWith('color(') ? channels : channels.map((part) => part / 255);
}

function mountEclipse(canvas: HTMLCanvasElement, reduceMotion: boolean) {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    // A dropped frame while the intro unmounts would otherwise present a blank canvas.
    preserveDrawingBuffer: true,
  });
  if (!gl) return;
  canvas.style.visibility = 'hidden';

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vertex || !fragment) return;

  const program = gl.createProgram();
  if (!program) return;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const size = gl.getUniformLocation(program, 'u_size');
  const time = gl.getUniformLocation(program, 'u_time');
  const tone = gl.getUniformLocation(program, 'u_colour');

  let frame = 0;
  let seen = true;
  let colour = readColour(canvas);

  const paint = (now: number) => {
    if (!colour) colour = readColour(canvas);
    if (!colour) return;
    gl.uniform3fv(tone, colour);
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform1f(time, reduceMotion ? 8 : now / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.style.visibility = 'visible';
  };

  const loop = (now: number) => {
    frame = 0;
    paint(now);
    if (seen && !reduceMotion) frame = requestAnimationFrame(loop);
  };

  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * dpr);
    const height = Math.round(canvas.clientHeight * dpr);
    if (width === 0 || height === 0) return;
    // Assigning the bitmap clears it. Paint in this frame, and skip when the size holds.
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      paint(performance.now());
    }
    if (!frame) frame = requestAnimationFrame(loop);
  };

  const sized = new ResizeObserver(fit);
  const watched = new IntersectionObserver(([entry]) => {
    seen = entry?.isIntersecting ?? false;
    if (seen) fit();
  });
  sized.observe(canvas);
  watched.observe(canvas);
  fit();

  return () => {
    cancelAnimationFrame(frame);
    sized.disconnect();
    watched.disconnect();
  };
}

export function EclipseBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    return mountEclipse(canvas, reduceMotion);
  }, [reduceMotion]);

  return (
    <div className="hero-eclipse" aria-hidden>
      <canvas ref={ref} className="hero-eclipse-art" />
      <div className="hero-eclipse-fade" />
    </div>
  );
}
