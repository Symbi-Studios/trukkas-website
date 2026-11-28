'use client'

import { useEffect, useRef } from 'react'

type SkyBackgroundProps = {
  className?: string
  /** Page colour the sky fades into at the bottom. Omit for no fade. */
  fadeTo?: string
  /** 0 = clear sky, 1 = heavy cloud. */
  cloudiness?: number
  /** Drift speed multiplier. */
  speed?: number
}

const vertexShader = `
attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
`

// Sky gradient + sun glow + domain-warped fbm clouds with simple self-shadowing.
const fragmentShader = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_scroll;
uniform float u_cloudiness;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 6; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  vec3 top = vec3(0.13, 0.50, 0.82);
  vec3 mid = vec3(0.40, 0.72, 0.90);
  vec3 low = vec3(0.80, 0.91, 0.95);
  vec3 sky = mix(low, mid, smoothstep(0.0, 0.5, uv.y));
  sky = mix(sky, top, smoothstep(0.45, 1.05, uv.y));

  vec2 sun = vec2(0.78 * aspect, 0.96);
  float sd = length(p - sun);
  sky += vec3(1.0, 0.96, 0.86) * (0.28 * exp(-sd * 2.6) + 0.10 * exp(-sd * 9.0));

  float t = u_time * 0.014;
  vec2 q = p * vec2(1.7, 2.6) + vec2(t * 2.2, u_scroll * 0.35);
  vec2 w = vec2(fbm(q + vec2(0.0, t * 0.6)), fbm(q + vec2(5.2, 1.3 - t * 0.4)));
  float n = fbm(q + 1.7 * w);
  float n2 = fbm(q + 1.7 * w + vec2(-0.07, -0.09));

  float band = smoothstep(0.02, 0.38, uv.y) * (1.0 - 0.55 * smoothstep(0.78, 1.05, uv.y));
  float threshold = 0.68 - 0.12 * u_cloudiness;
  float detail = fbm(q * 3.1 + w * 2.0 - vec2(t * 1.5, 0.0));
  float shape = n + (detail - 0.5) * 0.16;
  float c = smoothstep(threshold, threshold + 0.2, shape) * band;

  float light = clamp((n - n2) * 6.0 + 0.62, 0.0, 1.0);
  float core = smoothstep(threshold + 0.12, threshold + 0.4, shape);
  vec3 cloud = mix(vec3(0.78, 0.85, 0.93), vec3(1.0, 0.995, 0.985), clamp(light * 0.75 + core * 0.35, 0.0, 1.0));
  vec3 col = mix(sky, cloud, c * 0.8);

  float wisp = smoothstep(0.56, 0.92, fbm(p * vec2(0.7, 5.0) + vec2(t * 3.2, 0.0)));
  col = mix(col, vec3(1.0), wisp * smoothstep(0.55, 1.0, uv.y) * 0.16);

  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/**
 * Animated WebGL sky with drifting clouds. Falls back to a CSS gradient when WebGL
 * is unavailable, renders a single still frame for prefers-reduced-motion, and
 * pauses while off-screen or when the tab is hidden.
 */
function SkyBackground({ className = '', fadeTo, cloudiness = 0.55, speed = 1 }: SkyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' })
    if (!gl) return

    const vs = compile(gl, gl.VERTEX_SHADER, vertexShader)
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragmentShader)
    if (!vs || !fs) return
    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(program, 'u_res')
    const uTime = gl.getUniformLocation(program, 'u_time')
    const uScroll = gl.getUniformLocation(program, 'u_scroll')
    const uCloud = gl.getUniformLocation(program, 'u_cloudiness')
    gl.uniform1f(uCloud, cloudiness)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Clouds are soft, so render below device resolution to keep it cheap.
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.6

    const resize = () => {
      const { clientWidth, clientHeight } = canvas
      canvas.width = Math.max(1, Math.round(clientWidth * scale))
      canvas.height = Math.max(1, Math.round(clientHeight * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }
    resize()
    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (reduceMotion || !running) draw(lastTime)
    })
    resizeObserver.observe(canvas)

    // Start mid-way so the first frame already has formed clouds.
    const startOffset = 40 + Math.random() * 60
    let lastTime = startOffset
    const draw = (time: number) => {
      lastTime = time
      const rect = canvas.getBoundingClientRect()
      const scroll = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)))
      gl.uniform1f(uTime, time)
      gl.uniform1f(uScroll, scroll)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    let frame = 0
    let running = false
    let visible = true
    const start = performance.now()
    const loop = (now: number) => {
      draw(startOffset + ((now - start) / 1000) * speed)
      frame = requestAnimationFrame(loop)
    }
    const play = () => {
      if (running || reduceMotion || !visible || document.hidden) return
      running = true
      frame = requestAnimationFrame(loop)
    }
    const pause = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    draw(startOffset)
    canvas.dataset.ready = 'true'

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) play()
      else pause()
    })
    intersection.observe(canvas)
    const onVisibility = () => (document.hidden ? pause() : play())
    document.addEventListener('visibilitychange', onVisibility)
    play()

    return () => {
      pause()
      intersection.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [cloudiness, speed])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[linear-gradient(180deg,#3394d6_0%,#78c2e6_45%,#cce8f2_100%)] ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-0 transition-opacity duration-700 data-[ready=true]:opacity-100"
      />
      {fadeTo && (
        <div
          className="absolute inset-x-0 -bottom-px h-[42%]"
          // Fade through the page colour itself (not transparent black) and finish solid
          // before the edge, so there's no seam against the next section.
          style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${fadeTo} 0%, transparent), ${fadeTo} 80%)` }}
        />
      )}
    </div>
  )
}

export default SkyBackground
