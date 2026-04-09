import { useEffect, useRef } from 'react'

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAG = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  float t = u_time;

  vec2 c = vec2(0.22 * sin(t * 0.38), 0.12 * cos(t * 0.31));
  float wobble =
    0.045 * sin(2.8 * p.x + t * 0.9) +
    0.045 * sin(2.4 * p.y - t * 0.75);
  float d = length(p - c) - 0.62 + wobble;
  float glow = smoothstep(0.42, -0.08, d);

  vec3 colA = vec3(0.863, 0.792, 0.949);
  vec3 colB = vec3(0.420, 0.298, 0.604);
  vec3 rgb = mix(colB * 0.25, colA, glow * 0.92 + 0.08);
  float alpha = glow * 0.52 + 0.04;

  gl_FragColor = vec4(rgb, alpha);
}
`

function compileShader(gl, type, source) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader)
        return null
    }
    return shader
}

function createProgram(gl) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return null
    const program = gl.createProgram()
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program)
        return null
    }
    return program
}

/**
 * Lightweight WebGL backdrop (no Three.js): animated soft orb matching brand colors.
 * Keeps the services lazy chunk small while still feeling dimensional.
 */
export default function ServicesAmbient3D() {
    const canvasRef = useRef(null)
    const rafRef = useRef(0)
    const startRef = useRef(0)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return undefined

        const gl = canvas.getContext('webgl', {
            alpha: true,
            premultipliedAlpha: false,
            antialias: true,
            powerPreference: 'high-performance',
        })
        if (!gl) return undefined

        const program = createProgram(gl)
        if (!program) return undefined

        gl.useProgram(program)
        const buffer = gl.createBuffer()
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW,
        )
        const aPos = gl.getAttribLocation(program, 'a_pos')
        gl.enableVertexAttribArray(aPos)
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

        const uTime = gl.getUniformLocation(program, 'u_time')
        const uRes = gl.getUniformLocation(program, 'u_resolution')

        startRef.current = performance.now()

        const draw = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
            const w = canvas.clientWidth
            const h = canvas.clientHeight
            if (w < 1 || h < 1) {
                rafRef.current = requestAnimationFrame(draw)
                return
            }
            const bw = Math.floor(w * dpr)
            const bh = Math.floor(h * dpr)
            if (canvas.width !== bw || canvas.height !== bh) {
                canvas.width = bw
                canvas.height = bh
            }
            gl.viewport(0, 0, bw, bh)
            gl.clearColor(0, 0, 0, 0)
            gl.clear(gl.COLOR_BUFFER_BIT)
            gl.uniform1f(uTime, (performance.now() - startRef.current) / 1000)
            gl.uniform2f(uRes, bw, bh)
            gl.enable(gl.BLEND)
            gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
            gl.drawArrays(gl.TRIANGLES, 0, 6)
            rafRef.current = requestAnimationFrame(draw)
        }

        draw()

        return () => {
            cancelAnimationFrame(rafRef.current)
            gl.deleteProgram(program)
            gl.deleteBuffer(buffer)
        }
    }, [])

    return <canvas ref={canvasRef} className="services-premium__canvas" aria-hidden="true" />
}
