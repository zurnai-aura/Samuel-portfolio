export function getMotionPreference(matchMedia) {
  if (typeof matchMedia !== 'function') {
    return { reduce: true, finePointer: false };
  }

  try {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches;

    return { reduce, finePointer };
  } catch {
    return { reduce: true, finePointer: false };
  }
}
