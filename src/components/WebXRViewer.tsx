'use client'

import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
// @ts-expect-error - OrbitControls may not have types
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
// @ts-expect-error - GLTFLoader may not have types
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { motion } from 'framer-motion'
import {
    Box,
    X,
    Move,
    RotateCcw,
    ZoomIn,
    ZoomOut,
    Maximize,
    Headphones,
    Eye
} from 'lucide-react'

interface WebXRViewerProps {
    sceneUrl: string
    title: string
    onClose: () => void
}

export const WebXRViewer: React.FC<WebXRViewerProps> = ({
    sceneUrl,
    title,
    onClose,
}) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const sceneRef = useRef<THREE.Scene | null>(null)
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
    const controlsRef = useRef<OrbitControls | null>(null)

    const [isLoading, setIsLoading] = useState(true)
    const [loadError, setLoadError] = useState<string | null>(null)
    const [isFullscreen, setIsFullscreen] = useState(false)
    const [viewMode, setViewMode] = useState<'orbit' | 'fly'>('orbit')

    // Initialize Three.js scene
    useEffect(() => {
        if (!containerRef.current) return

        const container = containerRef.current
        const width = container.clientWidth
        const height = container.clientHeight

        // Scene
        const scene = new THREE.Scene()
        scene.background = new THREE.Color(0x0f0a1f) // Dream dark color
        scene.fog = new THREE.FogExp2(0x0f0a1f, 0.02)
        sceneRef.current = scene

        // Camera
        const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
        camera.position.set(5, 3, 5)
        cameraRef.current = camera

        // Renderer
        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
        })
        renderer.setSize(width, height)
        renderer.setPixelRatio(window.devicePixelRatio)
        renderer.shadowMap.enabled = true
        renderer.shadowMap.type = THREE.PCFSoftShadowMap
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.2
        container.appendChild(renderer.domElement)
        rendererRef.current = renderer

        // Controls
        const controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.dampingFactor = 0.05
        controls.screenSpacePanning = false
        controls.minDistance = 1
        controls.maxDistance = 50
        controls.maxPolarAngle = Math.PI / 2
        controlsRef.current = controls

        // Lighting
        const ambientLight = new THREE.AmbientLight(0x7c3aed, 0.5)
        scene.add(ambientLight)

        const directionalLight = new THREE.DirectionalLight(0xf472b6, 1)
        directionalLight.position.set(5, 10, 7)
        directionalLight.castShadow = true
        directionalLight.shadow.mapSize.width = 2048
        directionalLight.shadow.mapSize.height = 2048
        scene.add(directionalLight)

        const pointLight1 = new THREE.PointLight(0x06b6d4, 1, 100)
        pointLight1.position.set(-10, 5, -10)
        scene.add(pointLight1)

        const pointLight2 = new THREE.PointLight(0xa855f7, 1, 100)
        pointLight2.position.set(10, 5, 10)
        scene.add(pointLight2)

        // Ground plane with gradient
        const groundGeometry = new THREE.PlaneGeometry(100, 100)
        const groundMaterial = new THREE.MeshStandardMaterial({
            color: 0x1e1b4b,
            roughness: 0.8,
            metalness: 0.2,
        })
        const ground = new THREE.Mesh(groundGeometry, groundMaterial)
        ground.rotation.x = -Math.PI / 2
        ground.receiveShadow = true
        scene.add(ground)

        // Grid helper
        const gridHelper = new THREE.GridHelper(100, 100, 0x7c3aed, 0x312e81)
        gridHelper.position.y = 0.01
        scene.add(gridHelper)

        // Load 3D model
        if (sceneUrl) {
            const loader = new GLTFLoader()
            loader.load(
                sceneUrl,
                (gltf: { scene: THREE.Group }) => {
                    const model = gltf.scene

                    // Center and scale model
                    const box = new THREE.Box3().setFromObject(model)
                    const center = box.getCenter(new THREE.Vector3())
                    const size = box.getSize(new THREE.Vector3())

                    const maxDim = Math.max(size.x, size.y, size.z)
                    const scale = 5 / maxDim
                    model.scale.setScalar(scale)
                    model.position.sub(center.multiplyScalar(scale))
                    model.position.y = size.y * scale / 2

                    model.traverse((child: THREE.Object3D) => {
                        if ((child as THREE.Mesh).isMesh) {
                            (child as THREE.Mesh).castShadow = true;
                            (child as THREE.Mesh).receiveShadow = true
                        }
                    })

                    scene.add(model)
                    setIsLoading(false)
                },
                undefined,
                (error: Error) => {
                    console.error('Error loading model:', error)
                    setLoadError('Failed to load 3D scene')
                    setIsLoading(false)
                }
            )
        } else {
            // Create placeholder geometry if no scene URL
            createPlaceholderScene(scene)
            setIsLoading(false)
        }

        // Animation loop
        const animate = () => {
            requestAnimationFrame(animate)
            controls.update()
            renderer.render(scene, camera)
        }
        animate()

        // Handle resize
        const handleResize = () => {
            const newWidth = container.clientWidth
            const newHeight = container.clientHeight

            camera.aspect = newWidth / newHeight
            camera.updateProjectionMatrix()
            renderer.setSize(newWidth, newHeight)
        }
        window.addEventListener('resize', handleResize)

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize)
            container.removeChild(renderer.domElement)
            renderer.dispose()
        }
    }, [sceneUrl])

    const createPlaceholderScene = (scene: THREE.Scene) => {
        // Create floating crystals as placeholder
        const crystalGeo = new THREE.OctahedronGeometry(1, 0)
        const crystalMat = new THREE.MeshPhysicalMaterial({
            color: 0xa855f7,
            metalness: 0.1,
            roughness: 0.1,
            transmission: 0.9,
            thickness: 0.5,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
        })

        for (let i = 0; i < 20; i++) {
            const crystal = new THREE.Mesh(crystalGeo, crystalMat.clone())
            const scale = 0.3 + Math.random() * 0.5
            crystal.scale.setScalar(scale)
            crystal.position.set(
                (Math.random() - 0.5) * 20,
                1 + Math.random() * 5,
                (Math.random() - 0.5) * 20
            )
            crystal.rotation.set(
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                Math.random() * Math.PI
            );
            (crystal.material as THREE.MeshPhysicalMaterial).color.setHSL(0.75 + Math.random() * 0.1, 0.8, 0.6)
            scene.add(crystal)

            // Animate floating
            const originalY = crystal.position.y
            const speed = 0.5 + Math.random() * 0.5
            const amplitude = 0.3 + Math.random() * 0.3

            const animateCrystal = () => {
                crystal.position.y = originalY + Math.sin(Date.now() * 0.001 * speed) * amplitude
                crystal.rotation.y += 0.005
                requestAnimationFrame(animateCrystal)
            }
            animateCrystal()
        }

        // Add particles
        const particleGeo = new THREE.BufferGeometry()
        const particleCount = 1000
        const positions = new Float32Array(particleCount * 3)

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 50
            positions[i + 1] = Math.random() * 20
            positions[i + 2] = (Math.random() - 0.5) * 50
        }

        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

        const particleMat = new THREE.PointsMaterial({
            color: 0xc084fc,
            size: 0.1,
            transparent: true,
            opacity: 0.6,
        })

        const particles = new THREE.Points(particleGeo, particleMat)
        scene.add(particles)
    }

    const handleZoomIn = () => {
        if (cameraRef.current && controlsRef.current) {
            const direction = new THREE.Vector3()
            cameraRef.current.getWorldDirection(direction)
            cameraRef.current.position.addScaledVector(direction, 2)
            controlsRef.current.update()
        }
    }

    const handleZoomOut = () => {
        if (cameraRef.current && controlsRef.current) {
            const direction = new THREE.Vector3()
            cameraRef.current.getWorldDirection(direction)
            cameraRef.current.position.addScaledVector(direction, -2)
            controlsRef.current.update()
        }
    }

    const handleReset = () => {
        if (cameraRef.current && controlsRef.current) {
            cameraRef.current.position.set(5, 3, 5)
            controlsRef.current.target.set(0, 0, 0)
            controlsRef.current.update()
        }
    }

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            containerRef.current?.requestFullscreen()
            setIsFullscreen(true)
        } else {
            document.exitFullscreen()
            setIsFullscreen(false)
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dream-darker"
        >
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-dream-darker to-transparent">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-dark">
                            <Box className="w-5 h-5 text-dream-aurora" />
                            <span className="font-semibold text-white">{title}</span>
                        </div>
                        <span className="text-sm text-gray-400">
                            Use mouse to orbit, scroll to zoom
                        </span>
                    </div>

                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl glass-dark hover:bg-white/10 transition-colors"
                    >
                        <X className="w-6 h-6 text-white" />
                    </button>
                </div>
            </div>

            {/* 3D Viewer */}
            <div ref={containerRef} className="w-full h-full" />

            {/* Loading Overlay */}
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-dream-darker/80">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-dream-primary/30 border-t-dream-primary rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-white font-medium">Loading 3D Scene...</p>
                    </div>
                </div>
            )}

            {/* Error Message */}
            {loadError && (
                <div className="absolute inset-0 flex items-center justify-center bg-dream-darker/80">
                    <div className="text-center">
                        <Box className="w-16 h-16 text-red-400 mx-auto mb-4" />
                        <p className="text-white font-medium">{loadError}</p>
                        <button
                            onClick={onClose}
                            className="mt-4 btn-ghost"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* Controls */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
                <div className="flex items-center gap-2 p-3 rounded-2xl glass-dark">
                    <button
                        onClick={handleZoomIn}
                        className="p-3 rounded-xl hover:bg-white/10 transition-colors"
                        title="Zoom In"
                    >
                        <ZoomIn className="w-5 h-5 text-white" />
                    </button>
                    <button
                        onClick={handleZoomOut}
                        className="p-3 rounded-xl hover:bg-white/10 transition-colors"
                        title="Zoom Out"
                    >
                        <ZoomOut className="w-5 h-5 text-white" />
                    </button>
                    <div className="w-px h-8 bg-white/20" />
                    <button
                        onClick={handleReset}
                        className="p-3 rounded-xl hover:bg-white/10 transition-colors"
                        title="Reset View"
                    >
                        <RotateCcw className="w-5 h-5 text-white" />
                    </button>
                    <button
                        onClick={() => setViewMode(viewMode === 'orbit' ? 'fly' : 'orbit')}
                        className={`p-3 rounded-xl transition-colors ${viewMode === 'fly' ? 'bg-dream-primary' : 'hover:bg-white/10'
                            }`}
                        title="Toggle Fly Mode"
                    >
                        <Move className="w-5 h-5 text-white" />
                    </button>
                    <div className="w-px h-8 bg-white/20" />
                    <button
                        onClick={toggleFullscreen}
                        className="p-3 rounded-xl hover:bg-white/10 transition-colors"
                        title="Fullscreen"
                    >
                        <Maximize className="w-5 h-5 text-white" />
                    </button>
                </div>
            </div>

            {/* Info Panel */}
            <div className="absolute bottom-6 left-6 z-10">
                <div className="p-4 rounded-2xl glass-dark">
                    <div className="flex items-center gap-3 text-sm text-gray-400">
                        <Eye className="w-4 h-4" />
                        <span>Mode: {viewMode === 'orbit' ? 'Orbit' : 'Fly'}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default WebXRViewer
