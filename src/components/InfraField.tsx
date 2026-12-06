import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { ScrollTrigger, isDesktop } from '../lib/motion'

/**
 * The environment behind every scene: a perspective field of infrastructure
 * nodes and links. The camera travels forward through it as the page scrolls,
 * and its tint shifts from cyan (infra) to violet (AI lab) to green (production).
 */
export default function InfraField() {
  const mount = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = mount.current
    if (!host) return
    const desktop = isDesktop()
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'low-power' })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, desktop ? 1.75 : 1.25))
    renderer.setSize(window.innerWidth, window.innerHeight)
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x06080c, 0.012)
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 400)
    camera.position.set(0, 6, 40)

    const DEPTH = 420
    // Node cloud distributed in a long tunnel
    const count = desktop ? 1400 : 600
    const pos = new Float32Array(count * 3)
    const nodes: THREE.Vector3[] = []
    for (let i = 0; i < count; i++) {
      const z = 40 - Math.random() * DEPTH
      const side = Math.random() < 0.5 ? -1 : 1
      const x = side * (8 + Math.random() * 46)
      const y = -10 + Math.random() * 34
      pos.set([x, y, z], i * 3)
      nodes.push(new THREE.Vector3(x, y, z))
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const pMat = new THREE.PointsMaterial({ color: 0x22d3ee, size: 0.28, transparent: true, opacity: 0.85, sizeAttenuation: true })
    scene.add(new THREE.Points(pGeo, pMat))

    // Short links between nearby nodes (sampled, not n²)
    const linkPos: number[] = []
    for (let i = 0; i < count; i += 2) {
      const a = nodes[i]
      for (let j = i + 1; j < Math.min(count, i + 40); j++) {
        if (a.distanceTo(nodes[j]) < 9) { linkPos.push(a.x, a.y, a.z, nodes[j].x, nodes[j].y, nodes[j].z); break }
      }
    }
    const lGeo = new THREE.BufferGeometry()
    lGeo.setAttribute('position', new THREE.Float32BufferAttribute(linkPos, 3))
    const lMat = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.22 })
    scene.add(new THREE.LineSegments(lGeo, lMat))

    // Floor grid
    const grid = new THREE.GridHelper(DEPTH * 1.2, 120, 0x1e3a5f, 0x0f1d30)
    grid.position.set(0, -12, 40 - DEPTH / 2)
    ;(grid.material as THREE.Material).transparent = true
    ;(grid.material as THREE.Material).opacity = 0.45
    scene.add(grid)

    // Travelling data packets along the central corridor
    const packets: THREE.Mesh[] = []
    const pkGeo = new THREE.BoxGeometry(0.2, 0.2, 1.6)
    for (let i = 0; i < (desktop ? 10 : 5); i++) {
      const m = new THREE.Mesh(pkGeo, new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? 0xfbbf24 : 0x22d3ee, transparent: true, opacity: 0.35 }))
      m.position.set((Math.random() - 0.5) * 30, -11.8 + Math.random() * 0.4, 40 - Math.random() * DEPTH)
      m.userData.speed = 0.3 + Math.random() * 0.6
      packets.push(m)
      scene.add(m)
    }

    const palette = [new THREE.Color(0x22d3ee), new THREE.Color(0x22d3ee), new THREE.Color(0xfbbf24), new THREE.Color(0x60a5fa), new THREE.Color(0x38bdf8), new THREE.Color(0x34d399), new THREE.Color(0xa78bfa), new THREE.Color(0x22d3ee), new THREE.Color(0x34d399)]
    let progress = 0
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => (progress = s.progress) })

    const mouse = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => { mouse.x = e.clientX / window.innerWidth - 0.5; mouse.y = e.clientY / window.innerHeight - 0.5 }
    window.addEventListener('pointermove', onMove)

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    let raf = 0
    let visible = true
    const onVis = () => { visible = !document.hidden; if (visible) raf = requestAnimationFrame(tick) }
    document.addEventListener('visibilitychange', onVis)
    const tmp = new THREE.Color()
    let camZ = camera.position.z

    function tick() {
      if (!visible) return
      const targetZ = 40 - progress * (DEPTH - 60)
      camZ += (targetZ - camZ) * 0.06
      camera.position.z = camZ
      camera.position.x += (mouse.x * 4 - camera.position.x) * 0.04
      camera.position.y += (6 - mouse.y * 3 - camera.position.y) * 0.04
      camera.lookAt(camera.position.x * 0.3, 2, camZ - 60)

      const f = progress * (palette.length - 1)
      const i = Math.min(Math.floor(f), palette.length - 2)
      tmp.copy(palette[i]).lerp(palette[i + 1], f - i)
      pMat.color.lerp(tmp, 0.05)

      for (const p of packets) {
        p.position.z += p.userData.speed
        if (p.position.z > camZ + 5) p.position.z = camZ - 150 - Math.random() * 80
      }
      renderer.render(scene, camera)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      st.kill()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
      pGeo.dispose(); lGeo.dispose(); pkGeo.dispose(); pMat.dispose(); lMat.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={mount} className="absolute inset-0" />
}
