import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Bounds, Center, OrbitControls, useGLTF } from '@react-three/drei'
import { MODELO } from '../../data/anatomia.js'

// useGLTF usa o GLTFLoader do Three.js. `false` = sem descodificador Draco externo.
function Cabra({ progresso }) {
  const { scene } = useGLTF(MODELO, false)
  const grupo = useRef(null)
  useFrame(() => {
    // Rotação suave ligada ao scroll da secção.
    const alvo = (progresso.current - 0.5) * Math.PI
    grupo.current.rotation.y += (alvo - grupo.current.rotation.y) * 0.08
  })
  return (
    <group ref={grupo}>
      <Center><primitive object={scene} /></Center>
    </group>
  )
}

export default function CabraModelo({ progresso }) {
  useEffect(() => () => useGLTF.clear(MODELO), [])
  return (
    <Canvas camera={{ position: [0, 0.5, 4], fov: 35 }} dpr={[1, 1.75]} style={{ touchAction: 'pan-y' }} aria-label="Modelo 3D de uma Cabra Bravia" role="img">
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} color="#fff1d6" />
      <directionalLight position={[-4, 2, -3]} intensity={0.9} color="#ef8d06" />
      <Bounds fit clip observe margin={1.15}>
        <Cabra progresso={progresso} />
      </Bounds>
      <OrbitControls makeDefault enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.9} />
    </Canvas>
  )
}
