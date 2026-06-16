import React from 'react'
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useMemo, useEffect, useState } from 'react';
import { depth } from 'three/src/nodes/display/ViewportDepthNode.js';
import FirstBuilding from '../FirstAnimationBuilding';
import SecondAnimationBuilding from '../SecondAnimationBuilding';
import ThirdAnimationBuilding from '../ThirdAnimationBuilding';
import ForthAnimationBuilding from '../ForthAnimationBuilding';
import FifthAnimationBuilding from '../FifthAnimationBuilding';
import { getCurrentLadderPosition, getCurrentStairPosition } from '../../utils/function';

const Building = () => {

  // const [ladderColumnPillar, setLadderColumnPillar] = useState({
  //   depth: 0,
  //   bevelEnabled: false
  // })

  const [fenceModel, setFenceModel] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [leftWallOutSetting, setLeftWallOutSetting] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [leftWallOutSetting2, setLeftWallOutSetting2] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roofMainRowPillar, setRoofMainRowPillar] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roofMainColumnPillar, setRoofMainColumnPillar] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [secondFloorRowPillar, setSecondFloorRowPillar] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [secondFloorMainSide, setSecondFloorMainSide] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [secondFloorStairSide, setSecondFloorStairSide] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roofGlassPanel, setRoofGlassPanel] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofSideWindow, setWindowRoomRoofSideWindow] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roofMainRowSideWall, setRoofMainRowSideWall] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofSideLeftWindow, setWindowRoomRoofSideLeftWindow] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofSideRightWindow, setWindowRoomRoofSideRightWindow] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofSide, setWindowRoomRoofSide] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofSideFrontWindow, setWindowRoomRoofSideFrontWindow] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [verticalWallPillarSetting, setVerticalWallPillarSetting] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoof, setWindowRoomRoof] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomFloor, setWindowRoomFloor] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomGlassFloor, setWindowRoomGlassFloor] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofSideFrontWindowGlass, setWindowRoomRoofSideFrontWindowGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofSideRightWindowGlass, setWindowRoomRoofSideRightWindowGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofSideLeftWindowGlass, setWindowRoomRoofSideLeftWindowGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roomBottomSide, setRoomBottomSide] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowBottomSide, setWindowBottomSide] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roomFrontLeftWindowGlass, setRoomFrontLeftWindowGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roomFrontRightWindowGlass, setRoomFrontRightWindowGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roomBackLeftWindowGlass, setRoomBackLeftWindowGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roomBackMiddleWindowGlass, setRoomBackMiddleWindowGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roomBackRightWindowGlass, setRoomBackRightWindowGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [rightWindowFrontGlass, setRightWindowFrontGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [rightWindowRightGlass, setRightWindowRightGlass] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowVerticalPillar, setWindowVerticalPillar] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofsideRightWindowTopPillar2, setWindowRoomRoofsideRightWindowTopPillar2] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [windowRoomRoofsideRightWindowBottomPillar2, setWindowRoomRoofsideRightWindowBottomPillar2] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roomFrontRightWindowTopPillar2, setRoomFrontRightWindowTopPillar2] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [roomFrontRightWindowBottomPillar2, setRoomFrontRightWindowBottomPillar2] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [ladderColumnEndPollar, setLadderColumnEndPollar] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [ladderRowPillarSetting, setLadderRowPillarSetting] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [ladderWire, setLadderWire] = useState({
    depth: 0,
    bevelEnabled: false
  })

  const [ladderColumnPillarSetting, setLadderColumnPillarSetting] = useState({ i: 0, percent: 0 })
  const [stairSetting, setStairSetting] = useState({ i: 0, percent: 0 })

  // const [currentScrollPosition, setCurrentScrollPosition] = useState(1)
  const [currentScrollPosition, setCurrentScrollPosition] = useState(0)

  useFrame(() => {
    const height = document.documentElement.scrollHeight - window.innerHeight
    const scrollY = window.scrollY
    // const currentPosition = 1
    const currentPosition = scrollY / height
    setLadderColumnPillarSetting(getCurrentLadderPosition(currentPosition))
    // console.log(res);
    setStairSetting(getCurrentStairPosition(currentPosition))
    console.log(stairSetting.percent);


    setCurrentScrollPosition(currentPosition)

    setWindowRoomRoofsideRightWindowTopPillar2({
      //0.4-0.6 complete
      depth: 0.64 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    setWindowRoomRoofsideRightWindowBottomPillar2({
      //0.4-0.6 complete
      depth: 0.64 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRoomFrontRightWindowTopPillar2({
      //0.4-0.6 complete
      depth: 0.52 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRoomFrontRightWindowBottomPillar2({
      //0.4-0.6 complete
      depth: 0.52 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    setLeftWallOutSetting({
      //0.2 complete
      depth: 0.7 * (currentPosition >= 0.2 ? 1 : (currentPosition) / 0.2),
      bevelEnabled: false
    })

    setLeftWallOutSetting2({
      //0.2 complete
      depth: 1.4 * (currentPosition >= 0.2 ? 1 : (currentPosition) / 0.2),
      bevelEnabled: false
    })

    setRoomBottomSide({
      //0.2 complete
      depth: 0.1 * (currentPosition >= 0.2 ? 1 : (currentPosition) / 0.2),
      bevelEnabled: false
    })

    setWindowBottomSide({
      //0.2 complete
      depth: 0.1 * (currentPosition >= 0.2 ? 1 : (currentPosition) / 0.2),
      bevelEnabled: false
    })

    setRoofMainRowPillar({
      //0.2-0.4 complete
      depth: 2.6 * (currentPosition <= 0.2 ? 0 : (currentPosition <= 0.4 ? (currentPosition - 0.2) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRoofMainColumnPillar({
      //0.2-0.4 complete
      depth: 0.02 * (currentPosition <= 0.2 ? 0 : (currentPosition <= 0.4 ? (currentPosition - 0.2) / 0.2 : 1)),
      bevelEnabled: false
    })

    setSecondFloorRowPillar({
      //0.2-0.4 complete
      depth: 2.6 * (currentPosition <= 0.2 ? 0 : (currentPosition <= 0.4 ? (currentPosition - 0.2) / 0.2 : 1)),
      bevelEnabled: false
    })

    setLadderRowPillarSetting({
      //0.4-0.6 complete
      depth: -0.83 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    // setLadderColumnPillar({
    //   //0.4-0.6 complete
    //   depth: -0.19 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
    //   bevelEnabled: false
    // })

    setSecondFloorMainSide({
      //0.4-0.6 complete
      depth: 0.9 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    setSecondFloorStairSide({
      //0.4-0.6 complete
      depth: 0.5 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRoofMainRowSideWall({
      //0.4-0.6
      depth: 2.6 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    setWindowRoomRoof({
      //0.4-0.6
      depth: 0.1 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    setWindowRoomFloor({
      //0.4-0.6
      depth: 0.52 * (currentPosition <= 0.4 ? 0 : (currentPosition <= 0.6 ? (currentPosition - 0.4) / 0.2 : 1)),
      bevelEnabled: false
    })

    setLadderWire({
      //0.4-0.6
      depth: -1.064 * (currentPosition <= 0.6 ? 0 : (currentPosition <= 0.8 ? (currentPosition - 0.6) / 0.2 : 1)),
      bevelEnabled: false
    })

    setWindowRoomRoofSideFrontWindow({
      //0.6-0.8
      depth: 0.1 * (currentPosition <= 0.6 ? 0 : (currentPosition <= 0.8 ? (currentPosition - 0.6) / 0.2 : 1)),
      bevelEnabled: false
    })

    setLadderColumnEndPollar({
      //0.6-0.8
      depth: -0.19 * (currentPosition <= 0.6 ? 0 : (currentPosition <= 0.8 ? (currentPosition - 0.6) / 0.2 : 1)),
      bevelEnabled: false
    })

    setFenceModel({
      //0.6-0.8
      depth: 0.3 * (currentPosition <= 0.6 ? 0 : (currentPosition <= 0.8 ? (currentPosition - 0.6) / 0.2 : 1)),
      bevelEnabled: false
    })

    setWindowRoomRoofSideLeftWindow({
      //0.6-0.8
      depth: -0.05 * (currentPosition <= 0.6 ? 0 : (currentPosition <= 0.8 ? (currentPosition - 0.6) / 0.2 : 1)),
      bevelEnabled: false
    })

    setWindowRoomRoofSideRightWindow({
      //0.6-0.8
      depth: 0.05 * (currentPosition <= 0.6 ? 0 : (currentPosition <= 0.8 ? (currentPosition - 0.6) / 0.2 : 1)),
      bevelEnabled: false
    })

    setWindowRoomRoofSideWindow({
      //0.6-0.8
      depth: -0.05 * (currentPosition <= 0.6 ? 0 : (currentPosition <= 0.8 ? (currentPosition - 0.6) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRoofGlassPanel({
      //0.8-1
      depth: 2.6 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    })

    setWindowRoomGlassFloor({
      //0.8-1
      depth: 0.52 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    })

    setWindowRoomRoofSideFrontWindowGlass({
      //0.8-1
      depth: 0.45 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    }) //correction

    setWindowRoomRoofSideRightWindowGlass({
      //0.8-1
      depth: 0.45 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    }) //correction

    setWindowRoomRoofSideLeftWindowGlass({
      //0.8-1
      depth: 0.45 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    }) //correction

    setRoomFrontLeftWindowGlass({
      //0.8-1
      depth: 1.3 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRoomFrontRightWindowGlass({
      //0.8-1
      depth: 1.3 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRoomBackLeftWindowGlass({
      //0.8-1
      depth: 1.21 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRoomBackMiddleWindowGlass({
      //0.8-1
      depth: 0.56 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRoomBackRightWindowGlass({
      //0.8-1
      depth: 1.21 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRightWindowFrontGlass({
      //0.8-1
      depth: 0.37 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    })

    setRightWindowRightGlass({
      //0.8-1
      depth: 0.37 * (currentPosition <= 0.8 ? 0 : (currentPosition <= 1 ? (currentPosition - 0.8) / 0.2 : 1)),
      bevelEnabled: false
    })

    setVerticalWallPillarSetting({
      //0.2 complete
      depth: 1.3 * (currentPosition >= 0.2 ? 1 : (currentPosition) / 0.2),
      bevelEnabled: false
    })

    setWindowVerticalPillar({
      //0.8-1
      depth: 0.37 * (currentPosition <= 0.6 ? 0 : (currentPosition <= 0.8 ? (currentPosition - 0.6) / 0.2 : 1)),
      bevelEnabled: false
    })

  });

  return (
    <group >
      {/* <mesh position={[0, 0.7, 0]}>
        <boxGeometry args={[3, 1.4, 3]} />
        <meshStandardMaterial color={'white'} wireframe />
      </mesh> */}
      <FirstBuilding leftWallOutSetting={leftWallOutSetting} leftWallOutSetting2={leftWallOutSetting2} verticalWallPillarSetting={verticalWallPillarSetting} roomBottomSide={roomBottomSide} windowBottomSide={windowBottomSide} />
      {
        currentScrollPosition > 0.2 && <SecondAnimationBuilding roofMainRowPillar={roofMainRowPillar} roofMainColumnPillar={roofMainColumnPillar} secondFloorRowPillar={secondFloorRowPillar} />
      }
      {
        currentScrollPosition > 0.4 && <ThirdAnimationBuilding secondFloorMainSide={secondFloorMainSide} secondFloorStairSide={secondFloorStairSide} roofMainRowSideWall={roofMainRowSideWall} windowRoomRoof={windowRoomRoof} windowRoomFloor={windowRoomFloor} fenceModel={fenceModel} windowRoomRoofsideRightWindowTopPillar2={windowRoomRoofsideRightWindowTopPillar2} windowRoomRoofsideRightWindowBottomPillar2={windowRoomRoofsideRightWindowBottomPillar2} roomFrontRightWindowTopPillar2={roomFrontRightWindowTopPillar2} roomFrontRightWindowBottomPillar2={roomFrontRightWindowBottomPillar2} ladderRowPillarSetting={ladderRowPillarSetting} ladderColumnPillarSetting={ladderColumnPillarSetting} />
      }
      {
        currentScrollPosition > 0.6 && <ForthAnimationBuilding windowRoomRoofSide={windowRoomRoofSide} windowRoomRoofSideFrontWindow={windowRoomRoofSideFrontWindow} windowRoomRoofSideLeftWindow={windowRoomRoofSideLeftWindow} windowRoomRoofSideRightWindow={windowRoomRoofSideRightWindow} windowRoomRoofSideWindow={windowRoomRoofSideWindow} windowVerticalPillar={windowVerticalPillar} ladderColumnEndPollar={ladderColumnEndPollar} ladderWire={ladderWire} />
      }
      {
        currentScrollPosition > 0.8 && <FifthAnimationBuilding roofGlassPanel={roofGlassPanel} windowRoomGlassFloor={windowRoomGlassFloor} windowRoomRoofSideFrontWindowGlass={windowRoomRoofSideFrontWindowGlass} windowRoomRoofSideRightWindowGlass={windowRoomRoofSideRightWindowGlass} windowRoomRoofSideLeftWindowGlass={windowRoomRoofSideLeftWindowGlass} roomFrontLeftWindowGlass={roomFrontLeftWindowGlass} roomFrontRightWindowGlass={roomFrontRightWindowGlass} roomBackLeftWindowGlass={roomBackLeftWindowGlass} roomBackMiddleWindowGlass={roomBackMiddleWindowGlass} roomBackRightWindowGlass={roomBackRightWindowGlass} rightWindowFrontGlass={rightWindowFrontGlass} rightWindowRightGlass={rightWindowRightGlass} stairSetting={stairSetting} />
      }
    </group >
  )
}

export default Building