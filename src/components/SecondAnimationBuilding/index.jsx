import React from 'react'
import * as THREE from 'three'

const SecondAnimationBuilding = ({ roofMainRowPillar, roofMainColumnPillar }) => {

  const RoofMainRowPillar = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.02, -0.02)
    shape.lineTo(0.02, 0.02)
    shape.lineTo(-0.02, 0.02)
    shape.lineTo(-0.02, -0.02)

    return shape
  }

  const RoofMainColumnPillar = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.43, -0.02)
    shape.lineTo(0.43, 0.02)
    shape.lineTo(-0.43, 0.02)
    shape.lineTo(-0.43, -0.02)

    return shape
  }

  return (
    <group>
      <group name='roof-main-row-pillar' rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[-0.45, 1.35, -1.35]}>
          <extrudeGeometry args={[RoofMainRowPillar(), roofMainRowPillar]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.45, 1.35, -1.35]}>
          <extrudeGeometry args={[RoofMainRowPillar(), roofMainRowPillar]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <group name='roof-main-column-pillar' rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 1.35, -1.35]}>
          <extrudeGeometry args={[RoofMainColumnPillar(), roofMainColumnPillar]} />
          <meshStandardMaterial color={'#548df7'} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 1.35, 1.22]}>
          <extrudeGeometry args={[RoofMainColumnPillar(), roofMainColumnPillar]} />
          <meshStandardMaterial color={'#548df7'} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <group name='2-floor-row-pillar' position={[0, -0.67, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[-0.45, 1.35, -1.35]}>
          <extrudeGeometry args={[RoofMainRowPillar(), roofMainRowPillar]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.45, 1.35, -1.35]}>
          <extrudeGeometry args={[RoofMainRowPillar(), roofMainRowPillar]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  )
}

export default SecondAnimationBuilding