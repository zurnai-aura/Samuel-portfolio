export function getOrganicStarRadius(angle) {
  const fivePointSilhouette = Math.cos(angle * 5) * 0.2;
  const softenedShoulders = Math.cos(angle * 10) * -0.025;
  return 1 + fivePointSilhouette + softenedShoulders;
}

