import React, { useEffect, useRef } from 'react'
import {
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  PlaneGeometry,
  MeshStandardMaterial,
  Mesh,
  CanvasTexture,
  PointLight,
  AmbientLight,
  DirectionalLight,
  Vector2,
  SRGBColorSpace
} from 'three'
import { generateLeatherTextures } from '../utils/LeatherTextureGen'

const LeatherCardBackground = ({ isFront = false }) => {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const parent = canvas.parentElement
    if (!parent) return

    // 1. Get container dimensions
    let rect = parent.getBoundingClientRect()
    let width = rect.width || 320
    let height = rect.height || 290

    // Set canvas sizes
    canvas.width = width
    canvas.height = height

    // 2. Generate offscreen leather maps
    // We use a fixed texture resolution for sharpness (e.g. 512x512 for back, 512x256 for front)
    const texWidth = 512
    const texHeight = isFront ? 256 : 512
    const { colorCanvas, normalCanvas } = generateLeatherTextures(texWidth, texHeight, isFront)

    // 3. Initialize Three.js Scene
    const scene = new Scene()

    // Orthographic camera for flat 2D projection
    const camera = new OrthographicCamera(
      -width / 2,
      width / 2,
      height / 2,
      -height / 2,
      0.1,
      1000
    )
    camera.position.z = 100

    // WebGL Renderer
    const renderer = new WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true
    })
    renderer.setSize(width, height, false)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    // 4. Create standard lighting
    // Ambient light (base visibility for creases)
    const ambientLight = new AmbientLight(0xffffff, 0.45)
    scene.add(ambientLight)

    // Directional light from top-left to define general form
    const dirLight = new DirectionalLight(0xffffff, 0.75)
    dirLight.position.set(-width * 0.5, height * 0.8, 150)
    scene.add(dirLight)

    // Interactive point light that will follow the mouse cursor
    // Represents a specular torch reflection
    const pointLight = new PointLight(0xffffff, 2.5, width * 1.5, 0.6)
    pointLight.position.set(0, 0, 55) // positioned 55px above the card
    scene.add(pointLight)

    // 5. Create leather plane mesh
    const geometry = new PlaneGeometry(width, height)

    // Convert offscreen canvases to Three.js textures
    const colorTex = new CanvasTexture(colorCanvas)
    const normalTex = new CanvasTexture(normalCanvas)

    colorTex.colorSpace = SRGBColorSpace

    // Enable high-quality texture filtering
    colorTex.generateMipmaps = true
    normalTex.generateMipmaps = true

    const material = new MeshStandardMaterial({
      map: colorTex,
      normalMap: normalTex,
      // Soft normalScale for subtle cardstock paper grain
      normalScale: new Vector2(isFront ? 1.2 : 1.0, isFront ? 1.2 : 1.0), 
      // High roughness for a realistic matte paper finish
      roughness: isFront ? 0.82 : 0.88, 
      metalness: 0.01
    })

    const mesh = new Mesh(geometry, material)
    scene.add(mesh)

    // 6. Draw loop / rendering trigger
    let animationFrameId = null
    let targetLightX = 0
    let targetLightY = 0
    let currentLightX = 0
    let currentLightY = 0
    let isMouseOver = false

    const render = () => {
      // Lerp point light position towards target coordinates
      if (isMouseOver) {
        currentLightX += (targetLightX - currentLightX) * 0.12
        currentLightY += (targetLightY - currentLightY) * 0.12
        pointLight.intensity = 2.8
      } else {
        // Return light to center when mouse leaves
        currentLightX += (0 - currentLightX) * 0.08
        currentLightY += (0 - currentLightY) * 0.08
        pointLight.intensity = 1.2 // dimmer ambient glare when idle
      }

      pointLight.position.x = currentLightX
      pointLight.position.y = currentLightY

      renderer.render(scene, camera)
    }

    const animate = () => {
      render()
      animationFrameId = requestAnimationFrame(animate)
    }

    // Start loop
    animate()

    // 7. Mouse event handlers on parent container
    const handleMouseMove = (e) => {
      isMouseOver = true
      const rect = parent.getBoundingClientRect()
      const x = e.clientX - rect.left // coordinate relative to container
      const y = e.clientY - rect.top

      // Map to Three.js centered coordinates
      targetLightX = x - width / 2
      targetLightY = -(y - height / 2)
    }

    const handleMouseEnter = () => {
      isMouseOver = true
    }

    const handleMouseLeave = () => {
      isMouseOver = false
    }

    parent.addEventListener('mousemove', handleMouseMove)
    parent.addEventListener('mouseenter', handleMouseEnter)
    parent.addEventListener('mouseleave', handleMouseLeave)

    // 8. Resize handling
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width: newW, height: newH } = entry.contentRect
        if (newW > 0 && newH > 0 && (newW !== width || newH !== height)) {
          width = newW
          height = newH
          
          canvas.width = width
          canvas.height = height
          renderer.setSize(width, height, false)

          camera.left = -width / 2
          camera.right = width / 2
          camera.top = height / 2
          camera.bottom = -height / 2
          camera.updateProjectionMatrix()

          // Update geometry size
          mesh.geometry.dispose()
          mesh.geometry = new PlaneGeometry(width, height)
        }
      }
    })
    resizeObserver.observe(parent)

    // 9. Clean up on unmount
    return () => {
      cancelAnimationFrame(animationFrameId)
      resizeObserver.disconnect()

      parent.removeEventListener('mousemove', handleMouseMove)
      parent.removeEventListener('mouseenter', handleMouseEnter)
      parent.removeEventListener('mouseleave', handleMouseLeave)

      geometry.dispose()
      material.dispose()
      colorTex.dispose()
      normalTex.dispose()
      renderer.dispose()
    }
  }, [isFront])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none rounded-[inherit] z-0"
    />
  )
}

export default LeatherCardBackground
