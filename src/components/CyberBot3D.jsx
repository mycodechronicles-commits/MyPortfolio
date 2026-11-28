import { useEffect, useRef } from 'preact/hooks'
import * as THREE from 'three'

export function CyberBot3D({ mousePos }) {
  const containerRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    mouseRef.current = mousePos
  }, [mousePos])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Scene setup
    const scene = new THREE.Scene()

    const width = container.clientWidth || 500
    const height = container.clientHeight || 500
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0.3, 6.2)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x1e293b, 2.2)
    scene.add(ambientLight)

    const cyanLight = new THREE.PointLight(0x00f2fe, 14, 15)
    cyanLight.position.set(2.8, 2.5, 3.5)
    scene.add(cyanLight)

    const violetLight = new THREE.PointLight(0x8b5cf6, 12, 15)
    violetLight.position.set(-2.8, -1.8, 3.0)
    scene.add(violetLight)

    const goldLight = new THREE.PointLight(0xf59e0b, 6, 12)
    goldLight.position.set(0, -2.5, 2.5)
    scene.add(goldLight)

    // Cursor spotlight that follows user mouse in 3D space
    const cursorLight = new THREE.PointLight(0x38bdf8, 10, 10)
    cursorLight.position.set(0, 0, 4)
    scene.add(cursorLight)

    // Materials
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.2,
    })

    const armorMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.75,
      roughness: 0.25,
    })

    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x020617,
      metalness: 0.95,
      roughness: 0.08,
    })

    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x00f2fe,
      emissive: 0x00f2fe,
      emissiveIntensity: 2.8,
      roughness: 0.1,
    })

    const violetGlowMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0x9333ea,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    })

    const amberGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 2.5,
      roughness: 0.1,
    })

    // Root Character Group
    const robotGroup = new THREE.Group()
    scene.add(robotGroup)

    // ================= HEAD GROUP (Follows Mouse Strongly) =================
    const headGroup = new THREE.Group()
    headGroup.position.set(0, 0.75, 0)
    robotGroup.add(headGroup)

    // Main Helmet / Head Shell
    const headGeo = new THREE.BoxGeometry(1.55, 1.2, 1.25)
    const headMesh = new THREE.Mesh(headGeo, armorMat)
    headGroup.add(headMesh)

    // Top Crown Plate
    const crownGeo = new THREE.BoxGeometry(1.25, 0.16, 1.0)
    const crownMesh = new THREE.Mesh(crownGeo, darkMetalMat)
    crownMesh.position.set(0, 0.65, 0)
    headGroup.add(crownMesh)

    // Glowing Forehead Crest
    const crestGeo = new THREE.BoxGeometry(0.45, 0.08, 0.08)
    const crestMesh = new THREE.Mesh(crestGeo, cyanGlowMat)
    crestMesh.position.set(0, 0.45, 0.64)
    headGroup.add(crestMesh)

    // Face Visor Screen
    const visorGeo = new THREE.BoxGeometry(1.32, 0.72, 0.12)
    const visorMesh = new THREE.Mesh(visorGeo, visorMat)
    visorMesh.position.set(0, 0.0, 0.6)
    headGroup.add(visorMesh)

    // Eyes Group (Shifts inside visor toward cursor for lifelike gaze)
    const eyesGroup = new THREE.Group()
    eyesGroup.position.set(0, 0.02, 0.67)
    headGroup.add(eyesGroup)

    const eyeGeo = new THREE.CapsuleGeometry(0.11, 0.12, 8, 16)
    const leftEye = new THREE.Mesh(eyeGeo, cyanGlowMat)
    leftEye.position.set(-0.28, 0, 0)
    eyesGroup.add(leftEye)

    const rightEye = new THREE.Mesh(eyeGeo, cyanGlowMat)
    rightEye.position.set(0.28, 0, 0)
    eyesGroup.add(rightEye)

    // Side Ear Pods / Headphones
    const earGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 24)
    earGeo.rotateZ(Math.PI / 2)
    const leftEar = new THREE.Mesh(earGeo, darkMetalMat)
    leftEar.position.set(-0.85, 0.0, 0)
    headGroup.add(leftEar)

    const rightEar = new THREE.Mesh(earGeo, darkMetalMat)
    rightEar.position.set(0.85, 0.0, 0)
    headGroup.add(rightEar)

    // Glowing Ear Rings
    const earRingGeo = new THREE.TorusGeometry(0.22, 0.03, 12, 32)
    earRingGeo.rotateY(Math.PI / 2)
    const leftEarRing = new THREE.Mesh(earRingGeo, violetGlowMat)
    leftEarRing.position.set(-0.96, 0.0, 0)
    headGroup.add(leftEarRing)

    const rightEarRing = new THREE.Mesh(earRingGeo, violetGlowMat)
    rightEarRing.position.set(0.96, 0.0, 0)
    headGroup.add(rightEarRing)

    // Antenna on Head
    const antennaStemGeo = new THREE.CylinderGeometry(0.03, 0.05, 0.45, 12)
    const antennaStem = new THREE.Mesh(antennaStemGeo, darkMetalMat)
    antennaStem.position.set(0.45, 0.9, 0)
    headGroup.add(antennaStem)

    const antennaTipGeo = new THREE.SphereGeometry(0.11, 16, 16)
    const antennaTip = new THREE.Mesh(antennaTipGeo, amberGlowMat)
    antennaTip.position.set(0.45, 1.15, 0)
    headGroup.add(antennaTip)

    // ================= TORSO / BODY GROUP =================
    const bodyGroup = new THREE.Group()
    bodyGroup.position.set(0, -0.55, 0)
    robotGroup.add(bodyGroup)

    const torsoGeo = new THREE.CylinderGeometry(0.65, 0.42, 1.15, 6)
    const torsoMesh = new THREE.Mesh(torsoGeo, armorMat)
    bodyGroup.add(torsoMesh)

    // Glowing Arc Reactor / Core in Chest
    const coreRingGeo = new THREE.TorusGeometry(0.24, 0.04, 16, 32)
    const coreRing = new THREE.Mesh(coreRingGeo, cyanGlowMat)
    coreRing.position.set(0, 0.1, 0.56)
    bodyGroup.add(coreRing)

    const coreCenterGeo = new THREE.SphereGeometry(0.14, 20, 20)
    const coreCenter = new THREE.Mesh(coreCenterGeo, amberGlowMat)
    coreCenter.position.set(0, 0.1, 0.54)
    bodyGroup.add(coreCenter)

    // Floating Hands (Hover & react to mouse)
    const handGeo = new THREE.SphereGeometry(0.22, 20, 20)
    const leftHand = new THREE.Mesh(handGeo, armorMat)
    leftHand.position.set(-1.15, 0.05, 0.3)
    bodyGroup.add(leftHand)

    const rightHand = new THREE.Mesh(handGeo, armorMat)
    rightHand.position.set(1.15, 0.05, 0.3)
    bodyGroup.add(rightHand)

    const wristRingGeo = new THREE.TorusGeometry(0.16, 0.025, 12, 24)
    wristRingGeo.rotateX(Math.PI / 2)
    const leftWrist = new THREE.Mesh(wristRingGeo, cyanGlowMat)
    leftHand.add(leftWrist)
    const rightWrist = new THREE.Mesh(wristRingGeo, cyanGlowMat)
    rightHand.add(rightWrist)

    // ================= ORBITING 3D TECH RINGS & NODES =================
    const orbitGroup = new THREE.Group()
    scene.add(orbitGroup)

    const outerRingGeo = new THREE.TorusGeometry(2.35, 0.015, 12, 100)
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
    })
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat)
    outerRing.rotation.x = Math.PI / 2.6
    outerRing.rotation.y = 0.3
    orbitGroup.add(outerRing)

    const innerRingGeo = new THREE.TorusGeometry(1.9, 0.015, 12, 100)
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.3,
    })
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat)
    innerRing.rotation.x = -Math.PI / 3
    innerRing.rotation.y = -0.4
    orbitGroup.add(innerRing)

    // Orbiting 3D Polyhedra (Representing 3D / Code / UI Nodes)
    const nodeGeos = [
      new THREE.OctahedronGeometry(0.18, 0),
      new THREE.IcosahedronGeometry(0.17, 0),
      new THREE.TetrahedronGeometry(0.19, 0),
      new THREE.BoxGeometry(0.22, 0.22, 0.22),
    ]
    const nodeMats = [cyanGlowMat, violetGlowMat, amberGlowMat, cyanGlowMat]
    const orbitingNodes = []

    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(nodeGeos[i], nodeMats[i])
      orbitGroup.add(mesh)
      orbitingNodes.push({
        mesh,
        angle: (i * Math.PI) / 2,
        radius: 2.15 + (i % 2) * 0.25,
        speed: 0.6 + i * 0.15,
        yOffset: (i % 2 === 0 ? 1 : -1) * 0.65,
      })
    }

    // Floating Starfield / Cyber Particles
    const particleCount = 120
    const particlePositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 10
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 8
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
    }
    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.045,
      transparent: true,
      opacity: 0.7,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Animation Loop
    const clock = new THREE.Clock()
    let animationFrameId
    let blinkTimer = 0

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      const targetX = mouseRef.current.x // -1 to 1
      const targetY = mouseRef.current.y // -1 to 1

      // Smooth floating idle motion
      robotGroup.position.y = Math.sin(elapsed * 2.0) * 0.12

      // Head tracks mouse cursor smoothly (Lerp)
      const desiredHeadRotY = targetX * 0.75
      const desiredHeadRotX = -targetY * 0.45
      const desiredHeadRotZ = -targetX * 0.12

      headGroup.rotation.y += (desiredHeadRotY - headGroup.rotation.y) * 0.1
      headGroup.rotation.x += (desiredHeadRotX - headGroup.rotation.x) * 0.1
      headGroup.rotation.z += (desiredHeadRotZ - headGroup.rotation.z) * 0.08

      // Eyes shift inside visor for extra responsive look
      eyesGroup.position.x += (targetX * 0.18 - eyesGroup.position.x) * 0.18
      eyesGroup.position.y += (0.02 + targetY * 0.1 - eyesGroup.position.y) * 0.18

      // Periodic Natural Eye Blink
      blinkTimer += 0.016
      if (blinkTimer > 3.8) {
        leftEye.scale.y = 0.1
        rightEye.scale.y = 0.1
        if (blinkTimer > 3.95) {
          leftEye.scale.y = 1
          rightEye.scale.y = 1
          blinkTimer = 0
        }
      }

      // Body follows mouse slightly with delay
      bodyGroup.rotation.y += (targetX * 0.35 - bodyGroup.rotation.y) * 0.06
      bodyGroup.rotation.x += (-targetY * 0.15 - bodyGroup.rotation.x) * 0.06

      // Floating hands wave and react to cursor
      leftHand.position.y = 0.05 + Math.sin(elapsed * 2.6) * 0.1 + targetY * 0.15
      rightHand.position.y = 0.05 + Math.cos(elapsed * 2.6) * 0.1 - targetY * 0.15
      leftHand.position.z = 0.3 + targetX * 0.2
      rightHand.position.z = 0.3 - targetX * 0.2

      // Pulse Core & Antenna
      const pulse = 1 + Math.sin(elapsed * 4) * 0.12
      coreCenter.scale.set(pulse, pulse, pulse)
      antennaTip.scale.set(pulse, pulse, pulse)

      // Move 3D cursor light with mouse
      cursorLight.position.x = targetX * 3.5
      cursorLight.position.y = targetY * 2.5

      // Orbiting rings & nodes
      outerRing.rotation.z = elapsed * 0.25
      innerRing.rotation.z = -elapsed * 0.35
      orbitGroup.rotation.y = targetX * 0.2
      orbitGroup.rotation.x = -targetY * 0.15

      orbitingNodes.forEach((node, idx) => {
        const a = node.angle + elapsed * node.speed
        node.mesh.position.set(
          Math.cos(a) * node.radius,
          Math.sin(a * 1.3) * node.yOffset,
          Math.sin(a) * node.radius * 0.65
        )
        node.mesh.rotation.x = elapsed * 1.5
        node.mesh.rotation.y = elapsed * 1.2
      })

      // Subtle particle drift
      particles.rotation.y = elapsed * 0.04 + targetX * 0.1
      particles.rotation.x = -targetY * 0.08

      renderer.render(scene, camera)
    }

    animate()

    // Responsive Resize
    const handleResize = () => {
      if (!container) return
      const newW = container.clientWidth || 500
      const newH = container.clientHeight || 500
      camera.aspect = newW / newH
      camera.updateProjectionMatrix()
      renderer.setSize(newW, newH)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="w-full h-[420px] sm:h-[500px] lg:h-[560px] cursor-grab active:cursor-grabbing select-none"
      title="Move your mouse — the 3D Cyber-Bot follows your cursor!"
    />
  )
}
