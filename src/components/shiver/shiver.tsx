'use client'

import styles from './shiver.module.css'

const LINES = 27

const VERTEX =
    'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'

// lines sit at y = (i / LINES)^2, so they bunch at the top and open up towards
// the bottom like the Figma graphic. everything that moves is one vertical
// offset applied before looking the line up: a faint drift, and the lines
// parting around the pointer
const FRAGMENT = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 u_res;
uniform vec2 u_pointer;
uniform float u_hover;
uniform float u_time;
uniform float u_dpr;
// --color-bright; the canvas is transparent so the section supplies the background
const vec3 BRIGHT = vec3(1.0, 0.353, 0.118);

void main() {
    vec2 p = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
    float h = u_res.y;

    // u_time is 0 for reduced motion, which leaves the lines straight
    float drift = sin(p.x / h * 20.0 + u_time * 1.5) * 0.6
        + sin(p.x / h * 47.0 - u_time * 2.3) * 0.4;
    float off = drift * 0.0015 * h * (0.25 + p.y / h) * step(0.0001, u_time);

    vec2 d = p - u_pointer;
    float r = 0.16 * h;
    off -= d.y * 0.75 * exp(-dot(d, d) / (r * r)) * u_hover;

    float y = (p.y + off) / h;
    float inside = step(0.0, y) * step(y, 1.0);
    float t = sqrt(clamp(y, 0.0, 1.0)) * ${LINES}.0;
    // distance to the nearest line in pixels. dividing by fwidth keeps the
    // stroke the same weight however hard the lines are being bent
    float px = abs(fract(t + 0.5) - 0.5) / max(fwidth(t), 0.00001);
    float line = (1.0 - smoothstep(u_dpr, u_dpr + 1.0, px)) * inside;

    gl_FragColor = vec4(BRIGHT * line, line);
}
`

// ponytail: raw WebGL, one fullscreen triangle, no three.js. no fallback if
// WebGL is missing, the hero just shows its background
const start = (canvas: HTMLCanvasElement | null) => {
    const gl = canvas?.getContext('webgl', { antialias: false })
    if (!canvas || !gl?.getExtension('OES_standard_derivatives')) return

    const program = gl.createProgram()
    for (const [type, source] of [
        [gl.VERTEX_SHADER, VERTEX],
        [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
        const shader = gl.createShader(type)
        if (!shader) return
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL's useProgram, not a React hook
    gl.useProgram(program)

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW
    )
    const position = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const uniform = (name: string) => gl.getUniformLocation(program, name)
    const uRes = uniform('u_res')
    const uPointer = uniform('u_pointer')
    const uHover = uniform('u_hover')
    const uTime = uniform('u_time')
    const uDpr = uniform('u_dpr')

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let visible = false
    // the pointer the shader sees trails the real one, so the lines ease
    // apart and close again instead of snapping
    let target: [number, number] | null = null
    const pointer = [0, 0]
    let hover = 0

    const draw = (ms: number) => {
        if (target) {
            pointer[0] += (target[0] - pointer[0]) * 0.18
            pointer[1] += (target[1] - pointer[1]) * 0.18
        }
        hover += ((target ? 1 : 0) - hover) * 0.08

        gl.uniform1f(uTime, still ? 0 : ms / 1000)
        gl.uniform1f(uHover, hover)
        gl.uniform2f(uPointer, pointer[0], pointer[1])
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        if (visible && !still) frame = requestAnimationFrame(draw)
    }

    const resize = new ResizeObserver(() => {
        // cap at 2x: a 3x phone would shade over twice the pixels for no visible gain
        const dpr = Math.min(devicePixelRatio, 2)
        canvas.width = canvas.clientWidth * dpr
        canvas.height = canvas.clientHeight * dpr
        gl.viewport(0, 0, canvas.width, canvas.height)
        gl.uniform2f(uRes, canvas.width, canvas.height)
        gl.uniform1f(uDpr, dpr)
        if (still) draw(0)
    })
    resize.observe(canvas)

    // only run the loop while the canvas is on screen
    const inView = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        cancelAnimationFrame(frame)
        if (visible && !still) frame = requestAnimationFrame(draw)
    })
    inView.observe(canvas)

    const locate = (event: PointerEvent): [number, number] => {
        const rect = canvas.getBoundingClientRect()
        const scale = canvas.width / rect.width
        return [
            (event.clientX - rect.left) * scale,
            (event.clientY - rect.top) * scale,
        ]
    }
    const onMove = (event: PointerEvent) => {
        const to = locate(event)
        // start where the pointer came in, not from wherever it left last time
        if (!target) {
            pointer[0] = to[0]
            pointer[1] = to[1]
        }
        target = to
    }
    const onLeave = () => {
        target = null
    }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('pointercancel', onLeave)

    return () => {
        cancelAnimationFrame(frame)
        resize.disconnect()
        inView.disconnect()
        canvas.removeEventListener('pointermove', onMove)
        canvas.removeEventListener('pointerleave', onLeave)
        canvas.removeEventListener('pointercancel', onLeave)
    }
}

// the ref callback sets WebGL up and returns its own teardown (React 19), so
// there's no effect or state here
const Shiver = () => (
    <canvas aria-hidden className={styles.canvas} ref={start} />
)

export default Shiver
