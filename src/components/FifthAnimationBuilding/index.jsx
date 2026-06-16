import React from 'react'
import * as THREE from 'three'
import { element } from 'three/tsl'
const FifthAnimationBuilding = ({ roofGlassPanel, windowRoomGlassFloor, windowRoomRoofSideFrontWindowGlass, windowRoomRoofSideLeftWindowGlass, windowRoomRoofSideRightWindowGlass, roomFrontLeftWindowGlass, roomFrontRightWindowGlass, roomBackLeftWindowGlass, roomBackMiddleWindowGlass, roomBackRightWindowGlass, rightWindowFrontGlass, rightWindowRightGlass, stairSetting }) => {

  const RoofGlassPanel = () => {

    const shape = new THREE.Shape()

    shape.moveTo(0.43, -0.02)
    shape.lineTo(0.43, 0.02)
    shape.lineTo(-0.43, 0.02)
    shape.lineTo(-0.43, -0.02)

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

  const WindowRoomRoofSideFrontWindowGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.97, 0)
    shape.lineTo(-0.97, 0.05)
    shape.lineTo(-0.03, 0.05)
    shape.lineTo(-0.03, 0)

    return shape
  }

  const WindowRoomRoofSideRightWindowGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.46, 0)
    shape.lineTo(-0.46, 0.03)
    shape.lineTo(-0.03, 0.03)
    shape.lineTo(-0.03, 0)

    return shape
  }

  const WindowRoomRoofSideLeftWindowGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.46, 0)
    shape.lineTo(-0.46, 0.03)
    shape.lineTo(-0.03, 0.03)
    shape.lineTo(-0.03, 0)

    return shape
  }

  const RoomFrontLeftWindowGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.96, 0)
    shape.lineTo(-0.96, 0.02)
    shape.lineTo(-0.03, 0.02)
    shape.lineTo(-0.03, 0)

    return shape
  }

  const RoomFrontRightWindowGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.68, 0)
    shape.lineTo(-0.68, 0.02)
    shape.lineTo(-0.03, 0.02)
    shape.lineTo(-0.03, 0)

    return shape
  }

  const RoomBackLeftWindowGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.56, 0)
    shape.lineTo(-0.56, 0.01)
    shape.lineTo(-0.03, 0.01)
    shape.lineTo(-0.03, 0)

    return shape
  }

  const RoomBackMiddleWindowGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.96, 0)
    shape.lineTo(-0.96, 0.01)
    shape.lineTo(0, 0.01)
    shape.lineTo(0, 0)

    return shape
  }

  const RoomBackRightWindowGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.96, 0)
    shape.lineTo(-0.96, 0.01)
    shape.lineTo(-0.33, 0.01)
    shape.lineTo(-0.33, 0)

    return shape
  }

  const RightWindowFrontGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.68, 0)
    shape.lineTo(-0.68, 0.02)
    shape.lineTo(-0.04, 0.02)
    shape.lineTo(-0.04, 0)

    return shape
  }

  const RightWindowRightGlass = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.68, 0)
    shape.lineTo(-0.68, 0.02)
    shape.lineTo(-0.19, 0.02)
    shape.lineTo(-0.19, 0)

    return shape
  }

  const Stair = () => {

    const shape = new THREE.Shape()

    shape.moveTo(-0.25, 0)
    shape.lineTo(-0.25, 0.02)
    shape.lineTo(-0.19, 0.02)
    shape.lineTo(-0.19, 0)

    return shape

  }


  return (
    <group>

      <group name='roof-main-glass-panel' rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 1.33, -1.35]}>
          <extrudeGeometry args={[RoofGlassPanel(), roofGlassPanel]} />
          <meshStandardMaterial opacity={0.7} color={'#6494ee'} transparent side={THREE.DoubleSide} />
        </mesh>
      </group>

      <mesh name='window-room-roof-glass' position={[0.1, 1.35, 0.48]} rotation={[0, 0, Math.PI / 2]} >
        <extrudeGeometry args={[WindowRoomFloor(), windowRoomGlassFloor]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh name='window-room-roof-glass' position={[0.1, 1.35, -0.48]} rotation={[0, Math.PI / 1, Math.PI / 2]} >
        <extrudeGeometry args={[WindowRoomFloor(), windowRoomGlassFloor]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.6, 1.26, 1]} rotation={[Math.PI / 2, 0, 0]} >
        <extrudeGeometry args={[WindowRoomRoofSideFrontWindowGlass(), windowRoomRoofSideFrontWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.6, 1.26, -1.05]} rotation={[Math.PI / 2, 0, 0]} >
        <extrudeGeometry args={[WindowRoomRoofSideFrontWindowGlass(), windowRoomRoofSideFrontWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.6, 1.26, 0.99]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
        <extrudeGeometry args={[WindowRoomRoofSideRightWindowGlass(), windowRoomRoofSideRightWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.6, 1.26, -0.48]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
        <extrudeGeometry args={[WindowRoomRoofSideRightWindowGlass(), windowRoomRoofSideRightWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[-0.42, 1.26, 0.99]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
        <extrudeGeometry args={[WindowRoomRoofSideLeftWindowGlass(), windowRoomRoofSideLeftWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[-0.42, 1.26, -0.48]} rotation={[Math.PI / 2, 0, Math.PI / 2]}>
        <extrudeGeometry args={[WindowRoomRoofSideLeftWindowGlass(), windowRoomRoofSideLeftWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[-0.39, 1.31, 0.47]} rotation={[Math.PI / 2, 0, 0]} >
        <extrudeGeometry args={[RoomFrontLeftWindowGlass(), roomFrontLeftWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[1.3, 1.31, 0.47]} rotation={[Math.PI / 2, 0, 0]} >
        <extrudeGeometry args={[RoomFrontRightWindowGlass(), roomFrontRightWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[-0.39, 1.31, -0.48]} rotation={[Math.PI / 2, 0, 0]}>
        <extrudeGeometry args={[RoomBackLeftWindowGlass(), roomBackLeftWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[0.58, 0.66, -0.48]} rotation={[Math.PI / 2, 0, 0]}>
        <extrudeGeometry args={[RoomBackMiddleWindowGlass(), roomBackMiddleWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[1.58, 1.31, -0.48]} rotation={[Math.PI / 2, 0, 0]}>
        <extrudeGeometry args={[RoomBackRightWindowGlass(), roomBackRightWindowGlass]} />
        <meshStandardMaterial color={'#6494ee'} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      <mesh position={[1.3, 1.15, 1.01]} rotation={[Math.PI / 2, 0, 0]} >
        <extrudeGeometry args={[RightWindowFrontGlass(), rightWindowFrontGlass]} />
        <meshStandardMaterial color={'#505050'} />
      </mesh>

      <mesh position={[1.3, 1.15, 1.18]} rotation={[Math.PI / 2, 0, Math.PI / 2]} >
        <extrudeGeometry args={[RightWindowRightGlass(), rightWindowRightGlass]} />
        <meshStandardMaterial color={'#505050'} />
      </mesh>

      {/* <mesh position={[-1.35, 0.1, 0.25]} rotation={[0, Math.PI / 2, 0]}>

        <extrudeGeometry args={[Stair(), {
          depth: 0.3,
          bevelEnabled: false
        }]} />
        <meshStandardMaterial color={'#505050'} />
      </mesh> */}

      <group>
        {
          new Array(11).fill(1).map((element, index) => {

            const stairWidthgap = 0.2 - index * 0.079
            const stariHeightgap = 0.1 + index * 0.05
            let length = 0
            if (index > stairSetting.i) length = 0
            else if (index < stairSetting.i) {
              length = 0.35
            }
            else length = 0.35 * stairSetting.percent
            // console.log(stairSetting.percent)
            return !!length && (
              <mesh position={[-1.35, stariHeightgap, stairWidthgap]} rotation={[0, Math.PI / 2, 0]} key={index}>
                <extrudeGeometry args={[Stair(), {
                  depth: length,
                  bevelEnabled: false
                }]} />
                <meshStandardMaterial color={'#505050'} />
              </mesh>
            )
          })
        }
      </group>

    </group >
  )
}

export default FifthAnimationBuilding