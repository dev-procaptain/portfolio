import React from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Building from '../Buildiing'
import Plant from '../Plant'
import { PresentationControls } from '@react-three/drei'

const CanvasPage = () => {

  return (
    <Canvas style={{ position: 'fixed', top: '0px', width: '100%', height: '100vh', backgroundColor: 'black' }}>
      {/* <PresentationControls
        speed={1.5}
        global
        polar={[-0.1, Math.PI / 4]}
        rotation={[Math.PI / 8, Math.PI / 8, 0]}
      >
      </PresentationControls> */}
      <Building />
      <Plant />
      <ambientLight intensity={Math.PI / 2} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />
      <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
      {/* <axesHelper args={[5, 5, 5]} /> */}
      <OrbitControls />
    </Canvas>
  )
}

export default CanvasPage