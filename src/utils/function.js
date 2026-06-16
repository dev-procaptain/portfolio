export function getCurrentLadderPosition(currentPosition) {
  if (currentPosition < 0.4) {
    return ({
      i: 0,
      percent: 0
    })
  } else if (currentPosition > 0.6) {
    return {
      i: 25,
      percent: 1
    }
  }

  const ladderLength = 0.6 - 0.4;
  const ladderCount = 25;
  const currentAbsPosition = currentPosition - 0.4;
  const stepLength = ladderLength / ladderCount;
  const i = currentAbsPosition / stepLength;
  const percent = (currentAbsPosition - stepLength * i) / stepLength;

  return ({
    i,
    percent
  })
}

export function getCurrentStairPosition(currentPosition) {
  if (currentPosition < 0.8) {
    return ({
      i: 0,
      percent: 0
    })
  } else if (currentPosition > 1) {
    return ({
      i: 11,
      percent: 1
    })
  }

  const stairLength = 1 - 0.8
  const stairCount = 11
  const currentAbsPosition = currentPosition - 0.8
  const stepLength = stairLength / stairCount
  const i = currentAbsPosition / stepLength
  const percent = (currentAbsPosition - stepLength * i) / stepLength

  return ({
    i,
    percent
  })
}