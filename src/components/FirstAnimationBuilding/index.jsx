import React from 'react'
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useMemo, useEffect, useState } from 'react';
import { depth } from 'three/src/nodes/display/ViewportDepthNode.js';

const FirstBuilding = ({ leftWallOutSetting, leftWallOutSetting2, verticalWallPillarSetting, windowBottomSide, roomBottomSide }) => {

  const LeftWallOutsideModel = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-1.43, -0.75)
    shape.lineTo(-1.43, 1.3)
    shape.lineTo(-1.4, 1.3)
    shape.lineTo(-1.4, -0.75)

    return shape
  }

  const LeftWallOutside2Model = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-1.4, -0.5)
    shape.lineTo(-1.4, 0.5)
    shape.lineTo(-1.35, 0.5)
    shape.lineTo(-1.35, -0.5)

    return shape
  }

  const RightWallOutsideModel = () => {

    const shape = new THREE.Shape()

    shape.moveTo(1.3, -0.5)
    shape.lineTo(1.3, 0.5)
    shape.lineTo(1.25, 0.5)
    shape.lineTo(1.25, -0.5)

    return shape
  }

  const VerticlePillar = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.02, -0.02)
    shape.lineTo(0.02, 0.02)
    shape.lineTo(-0.02, 0.02)
    shape.lineTo(-0.02, -0.02)

    return shape
  }

  const RoomBottomSide = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-1.35, 0.48)
    shape.lineTo(1.25, 0.48)
    shape.lineTo(1.25, -0.5)
    shape.lineTo(-1.35, -0.5)

    return shape
  }

  const WindowBottomSide = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-1.42, 0.48)
    shape.lineTo(-0.38, 0.48)
    shape.lineTo(-0.38, -0.06)
    shape.lineTo(-1.42, -0.06)

    return shape
  }

  const BackWindowBottomSide = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-1.42, 0.48)
    shape.lineTo(-0.38, 0.48)
    shape.lineTo(-0.38, -0.06)
    shape.lineTo(-1.42, -0.06)

    return shape
  }

  return (
    <group>

      <group name='yard' rotation={[-Math.PI / 2, 0, 0]}>
        <mesh >
          <planeGeometry args={[3.4, 3.4]} />
          <meshStandardMaterial color={'green'} />
        </mesh>
      </group>

      <group name='left-wall-outside' rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <extrudeGeometry args={[LeftWallOutsideModel(), leftWallOutSetting]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <extrudeGeometry args={[LeftWallOutside2Model(), leftWallOutSetting2]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <group name='right-wall-outside' rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <extrudeGeometry args={[RightWallOutsideModel(), leftWallOutSetting2]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <group name='main-verticle-pillars' rotation={[-Math.PI / 2, 0, 0]}>
        <mesh position={[-0.4, -0.46, 0]}>
          <extrudeGeometry args={[VerticlePillar(), verticalWallPillarSetting]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
        <mesh position={[0.6, -0.46, 0]}>
          <extrudeGeometry args={[VerticlePillar(), verticalWallPillarSetting]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>

        <mesh position={[-0.4, -1, 0]}>
          <extrudeGeometry args={[VerticlePillar(), verticalWallPillarSetting]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
        <mesh position={[0.6, -1, 0]}>
          <extrudeGeometry args={[VerticlePillar(), verticalWallPillarSetting]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>

        <mesh position={[-0.4, 0.46, 0]}>
          <extrudeGeometry args={[VerticlePillar(), verticalWallPillarSetting]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
        <mesh position={[-0.97, 0.46, 0]}>
          <extrudeGeometry args={[VerticlePillar(), verticalWallPillarSetting]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
        <mesh position={[0.6, 0.46, 0]}>
          <extrudeGeometry args={[VerticlePillar(), verticalWallPillarSetting]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
      </group>

      <group rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <extrudeGeometry args={[RoomBottomSide(), roomBottomSide]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
        <mesh position={[1, -0.96, 0]}>
          <extrudeGeometry args={[WindowBottomSide(), windowBottomSide]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
        <mesh position={[1, 0.54, 0]}>
          <extrudeGeometry args={[BackWindowBottomSide(), windowBottomSide]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
        <mesh position={[-0.4, 1, 0]}>
          <extrudeGeometry args={[VerticlePillar(), verticalWallPillarSetting]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
        <mesh position={[0.6, 1, 0]}>
          <extrudeGeometry args={[VerticlePillar(), verticalWallPillarSetting]} />
          <meshStandardMaterial color={'#1f85b4'} />
        </mesh>
      </group>

    </group>
  )
}

export default FirstBuilding