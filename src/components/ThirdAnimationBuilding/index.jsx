import React, { useState } from 'react'
import * as THREE from 'three'

const ThirdAnimationBuilding = ({ secondFloorMainSide, secondFloorStairSide, roofMainRowSideWall, windowRoomRoof, windowRoomFloor, fenceModel, windowRoomRoofsideRightWindowTopPillar2, windowRoomRoofsideRightWindowBottomPillar2, roomFrontRightWindowTopPillar2, roomFrontRightWindowBottomPillar2, ladderRowPillarSetting, ladderColumnPillarSetting }) => {

  const FloorMainSide = (value) => {

    const shape = new THREE.Shape()

    shape.moveTo(0, -0)
    shape.lineTo(0, 0.02)
    shape.lineTo(-value, 0.02)
    shape.lineTo(-value, 0)

    return shape
  }

  const RoofMainRowSideWall = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.02, -0.05)
    shape.lineTo(0.02, 0.05)
    shape.lineTo(-0.02, 0.05)
    shape.lineTo(-0.02, -0.05)

    return shape
  }

  const WindowRoomRoof = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.52, 0.55)
    shape.lineTo(-0.5, 0.55)
    shape.lineTo(-0.5, 0.02)
    shape.lineTo(0.5, 0.02)
    shape.lineTo(0.5, 0.55)
    shape.lineTo(0.52, 0.55)
    shape.lineTo(0.52, 0)
    shape.lineTo(-0.52, 0)

    return shape
  }

  const WindowRoomFloor = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.02, 0.5)
    shape.lineTo(-0.02, 0.5)
    shape.lineTo(-0.02, -0.5)
    shape.lineTo(0.02, -0.5)

    return shape
  }

  const WindowRoomRoofsideRightWindowTopPillar2 = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0, 0.54)
    shape.lineTo(0.03, 0.54)
    shape.lineTo(0.03, 0.5)
    shape.lineTo(0, 0.5)

    return shape
  }

  const WindowRoomRoofsideRightWindowBottomPillar2 = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0, 0.54)
    shape.lineTo(0.03, 0.54)
    shape.lineTo(0.03, 0.5)
    shape.lineTo(0, 0.5)

    return shape
  }

  const RoomFrontRightWindowTopPillar2 = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0, 0.54)
    shape.lineTo(0.03, 0.54)
    shape.lineTo(0.03, 0.5)
    shape.lineTo(0, 0.5)

    return shape
  }

  const RoomFrontRightWindowBottomPillar2 = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0, 0.54)
    shape.lineTo(0.03, 0.54)
    shape.lineTo(0.03, 0.5)
    shape.lineTo(0, 0.5)

    return shape
  }

  const FenceModel = () => {

    const shape = new THREE.Shape()
    shape.moveTo(-0.25, -1.7)
    shape.lineTo(-1.7, -1.7)
    shape.lineTo(-1.7, 1.7)
    shape.lineTo(1.7, 1.7)
    shape.lineTo(1.7, -1.7)
    shape.lineTo(0.25, -1.7)
    shape.lineTo(0.25, -1.675)
    shape.lineTo(1.675, -1.675)
    shape.lineTo(1.675, 1.675)
    shape.lineTo(-1.675, 1.675)
    shape.lineTo(-1.675, -1.675)
    shape.lineTo(-0.25, -1.675)

    return shape
  }


  const LadderRowPillar = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.02, -0.02)
    shape.lineTo(0.02, 0.02)
    shape.lineTo(-0.02, 0.02)
    shape.lineTo(-0.02, -0.02)

    return shape
  }

  const LadderColumnPillar = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0, -0.01)
    shape.lineTo(0, 0)
    shape.lineTo(-0.02, 0)
    shape.lineTo(-0.02, -0.01)

    return shape
  }


  return (
    <group>

      <group name='2-floor-row-pillar' position={[0, -0.67, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh name='2-floor-main-side' position={[-0.45, 1.32, -1]} rotation={[0, Math.PI / 2, 0]} >
          <extrudeGeometry args={[FloorMainSide(2.25), secondFloorMainSide]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
        <mesh name='2-floor-stair-side' position={[-0.45, 1.32, -1.4]} rotation={[0, Math.PI / 2, 0]} >
          <extrudeGeometry args={[FloorMainSide(0.4), secondFloorStairSide]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <group rotation={[0, Math.PI / 2, 0]} position={[-1.35, 1.353, -0.48]}>
        <mesh name='roof-side-wall'  >
          <extrudeGeometry args={[RoofMainRowSideWall(), roofMainRowSideWall]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <group rotation={[0, Math.PI / 2, 0]} position={[-1.35, 1.353, 0.48]}>
        <mesh name='roof-side-wall'  >
          <extrudeGeometry args={[RoofMainRowSideWall(), roofMainRowSideWall]} />
          <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.1, 1.3, 1.04]}>
        <extrudeGeometry args={[WindowRoomRoof(), windowRoomRoof]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, -Math.PI / 1]} position={[0.1, 1.3, -1.04]}>
        <extrudeGeometry args={[WindowRoomRoof(), windowRoomRoof]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.1, 0.69, 0.48]} rotation={[0, 0, Math.PI / 2]} >
        <extrudeGeometry args={[WindowRoomFloor(), windowRoomFloor]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.1, 0.69, -0.48]} rotation={[0, Math.PI / 1, Math.PI / 2]} >
        <extrudeGeometry args={[WindowRoomFloor(), windowRoomFloor]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <group name='fence' rotation={[-Math.PI / 2, 0, 0]} >
        <mesh>
          <extrudeGeometry args={[FenceModel(), fenceModel]} />
          <meshStandardMaterial color={'#bd8357'} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <mesh position={[0.62, 0.65, 1.02]} rotation={[0, Math.PI / 2, 0]}>
        <extrudeGeometry args={[WindowRoomRoofsideRightWindowTopPillar2(), windowRoomRoofsideRightWindowTopPillar2]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.62, 0.24, 1.02]} rotation={[0, Math.PI / 2, 0]}>
        <extrudeGeometry args={[WindowRoomRoofsideRightWindowBottomPillar2(), windowRoomRoofsideRightWindowBottomPillar2]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[1.26, 0.65, 0.5]} rotation={[0, 0, 0]}>
        <extrudeGeometry args={[RoomFrontRightWindowTopPillar2(), roomFrontRightWindowTopPillar2]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[1.26, 0.24, 0.5]} rotation={[0, 0, 0]}>
        <extrudeGeometry args={[RoomFrontRightWindowBottomPillar2(), roomFrontRightWindowBottomPillar2]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>


      <mesh position={[-1.1, 0.68, -0.47]}>
        <extrudeGeometry args={[LadderRowPillar(), ladderRowPillarSetting]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[-1.33, 0.68, -0.47]}>
        <extrudeGeometry args={[LadderRowPillar(), ladderRowPillarSetting]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>



      <group>
        {
          new Array(26).fill(1).map((element, index) => {
            const laddergap = -0.49 - index * 0.03
            let length = 0;
            if (index > ladderColumnPillarSetting.i) length = 0
            else if (index < ladderColumnPillarSetting.i) length = -0.19
            else length = -0.19 * ladderColumnPillarSetting.percent
            return !!length && (
              <mesh
                key={index}
                position={[-1.12, 0.68, laddergap]}
                rotation={[0, Math.PI / 2, 0]}
              >
                <extrudeGeometry
                  args={[LadderColumnPillar(), { depth: length, bevelEnabled: false }]}
                />
                <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
              </mesh>
            )
          })
        }
      </group>

    </group>
  )
}

export default ThirdAnimationBuilding