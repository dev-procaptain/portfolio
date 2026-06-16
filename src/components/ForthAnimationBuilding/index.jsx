import React from 'react'
import * as THREE from 'three'

const ForthAnimationBuilding = ({ windowRoomRoofSideFrontWindow, windowRoomRoofSideLeftWindow, windowRoomRoofSideRightWindow, windowRoomRoofSideWindow, windowVerticalPillar, ladderColumnEndPollar, ladderWire }) => {

  const WindowRoomRoofSideFrontWindow = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.52, 0.54)
    shape.lineTo(0.52, 0.54)
    shape.lineTo(0.52, -0.08)
    shape.lineTo(-0.52, -0.08)

    const hole = new THREE.Shape()

    hole.moveTo(-0.47, 0.5)
    hole.lineTo(0.47, 0.5)
    hole.lineTo(0.47, 0.05)
    hole.lineTo(-0.47, 0.05)

    shape.holes.push(hole)

    return shape
  }

  const WindowRoomRoofSideRightWindow = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.01, 0.54)
    shape.lineTo(0.51, 0.54)
    shape.lineTo(0.51, -0.08)
    shape.lineTo(0.01, -0.08)

    const hole = new THREE.Shape()

    hole.moveTo(0.04, 0.5)
    hole.lineTo(0.47, 0.5)
    hole.lineTo(0.47, 0.05)
    hole.lineTo(0.04, 0.05)

    shape.holes.push(hole)

    return shape
  }

  // const WindowRoomRoofsideRightWindowTopPillar1 = () => {

  //   const shape = new THREE.Shape()

  //   shape.moveTo(0.01, 0.54)
  //   shape.lineTo(0.03, 0.54)
  //   shape.lineTo(0.03, 0.52)
  //   shape.lineTo(0.01, 0.52)

  //   return shape
  // }
  // const RoomFrontRightWindowTopPillar1 = () => {

  //   const shape = new THREE.Shape()

  //   shape.moveTo(0.01, 0.54)
  //   shape.lineTo(0.03, 0.54)
  //   shape.lineTo(0.03, 0.52)
  //   shape.lineTo(0.01, 0.52)

  //   return shape
  // }
  // const RoomFrontRightWindowBottomPillar1 = () => {

  //   const shape = new THREE.Shape()

  //   shape.moveTo(0.01, 0.54)
  //   shape.lineTo(0.03, 0.54)
  //   shape.lineTo(0.03, 0.52)
  //   shape.lineTo(0.01, 0.52)

  //   return shape
  // }
  // const WindowRoomRoofsideRightWindowBottomPillar1 = () => {

  //   const shape = new THREE.Shape()

  //   shape.moveTo(0.01, 0.54)
  //   shape.lineTo(0.03, 0.54)
  //   shape.lineTo(0.03, 0.52)
  //   shape.lineTo(0.01, 0.52)

  //   return shape
  // }

  const WindowRoomRoofSideWindow = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.5, 0.54)
    shape.lineTo(0.5, 0.54)
    shape.lineTo(0.5, 0)
    shape.lineTo(-0.5, 0)

    const hole = new THREE.Shape()

    hole.moveTo(-0.47, 0.5)
    hole.lineTo(0.47, 0.5)
    hole.lineTo(0.47, 0.05)
    hole.lineTo(-0.47, 0.05)

    shape.holes.push(hole)

    return shape
  }

  const WindowVerticalPillar = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.03, 0)
    shape.lineTo(0.03, 0.03)
    shape.lineTo(0, 0.03)
    shape.lineTo(0, 0)

    return shape
  }

  const LadderColumnEndPollar = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.02, -0.02)
    shape.lineTo(0.02, 0.02)
    shape.lineTo(-0.02, 0.02)
    shape.lineTo(-0.02, -0.02)

    return shape
  }

  const LadderWire = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.01, 0)
    shape.lineTo(0.01, 0.01)
    shape.lineTo(0, 0.01)
    shape.lineTo(0, 0)

    return shape
  }


  return (
    <group>

      <mesh position={[0.1, 0.76, 1]}>
        <extrudeGeometry args={[WindowRoomRoofSideFrontWindow(), windowRoomRoofSideFrontWindow]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[-0.42, 0.76, 1]} rotation={[0, Math.PI / 2, 0]}>
        <extrudeGeometry args={[WindowRoomRoofSideRightWindow(), windowRoomRoofSideLeftWindow]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.57, 0.76, 1]} rotation={[0, Math.PI / 2, 0]}>
        <extrudeGeometry args={[WindowRoomRoofSideRightWindow(), windowRoomRoofSideRightWindow]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.1, 0.76, -1]} rotation={[0, Math.PI / 1, 0]}>
        <extrudeGeometry args={[WindowRoomRoofSideFrontWindow(), windowRoomRoofSideFrontWindow]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[-0.42, 0.76, -0.47]} rotation={[0, Math.PI / 2, 0]}>
        <extrudeGeometry args={[WindowRoomRoofSideRightWindow(), windowRoomRoofSideLeftWindow]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.57, 0.76, -0.47]} rotation={[0, Math.PI / 2, 0]}>
        <extrudeGeometry args={[WindowRoomRoofSideRightWindow(), windowRoomRoofSideRightWindow]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      {/* <mesh position={[0.62, 0.67, 1.03]} rotation={[0, Math.PI / 2, 0]}>
        <extrudeGeometry args={[WindowRoomRoofsideRightWindowTopPillar1(), {
          depth: 0.64,
          bevelEnabled: false
        }]} />
        <meshStandardMaterial color={'#000000'} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.62, 0.2, 1.03]} rotation={[0, Math.PI / 2, 0]}>
        <extrudeGeometry args={[WindowRoomRoofsideRightWindowBottomPillar1(), {
          depth: 0.64,
          bevelEnabled: false
        }]} />
        <meshStandardMaterial color={'#000000'} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[1.25, 0.67, 0.5]} rotation={[0, 0, 0]}>
        <extrudeGeometry args={[RoomFrontRightWindowTopPillar1(), {
          depth: 0.52,
          bevelEnabled: false
        }]} />
        <meshStandardMaterial color={'#000000'} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[1.25, 0.2, 0.5]} rotation={[0, 0, 0]}>
        <extrudeGeometry args={[RoomFrontRightWindowBottomPillar1(), {
          depth: 0.52,
          bevelEnabled: false
        }]} />
        <meshStandardMaterial color={'#000000'} side={THREE.DoubleSide} />
      </mesh> */}

      <mesh position={[1.26, 1.15, 0.99]} rotation={[Math.PI / 2, 0, 0]}>
        <extrudeGeometry args={[WindowVerticalPillar(), windowVerticalPillar]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>



      <mesh name='window-room-roof-glass' position={[0.1, 1.33, 0.48]} rotation={[Math.PI / 2, 0, 0]} >
        <extrudeGeometry args={[WindowRoomRoofSideWindow(), windowRoomRoofSideWindow]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[-1.12, 0.68, -1.28]} rotation={[0, Math.PI / 2, 0]}>
        <extrudeGeometry args={[LadderColumnEndPollar(), ladderColumnEndPollar]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[-1.35, 1.39, -0.49]} rotation={[-Math.PI / 4.394, 0, 0]}>
        <extrudeGeometry args={[LadderWire(), ladderWire]} />
        <meshStandardMaterial color={'#1f85b4'} side={THREE.DoubleSide} />
      </mesh>
    </group >
  )
}

export default ForthAnimationBuilding