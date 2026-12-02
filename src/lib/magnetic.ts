import type { PointerEvent } from 'react';

export function moveMagneticTarget(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
  const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
  event.currentTarget.style.setProperty('--mag-x', `${offsetX}px`);
  event.currentTarget.style.setProperty('--mag-y', `${offsetY}px`);
}

export function resetMagneticTarget(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--mag-x', '0px');
  event.currentTarget.style.setProperty('--mag-y', '0px');
}
