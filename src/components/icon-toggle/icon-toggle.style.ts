export const iconToggleMotion = {
  scale: {
    initial: { scale: 0.85 },
    animate: { scale: 1 },
    exit: { scale: 0.75 },
    transition: {
      ease: 'easeOut',
      duration: 0.15,
      bounce: 0.2,
    },
  },
  backward: {
    initial: { scale: 0.5 },
    animate: { scale: 1 },
    exit: { translateX: -8, scale: 1.2, opacity: 0 },
    transition: {
      ease: 'easeInOut',
      duration: 0.2,
    },
  },
  forward: {
    initial: { scale: 0.5 },
    animate: { scale: 1 },
    exit: { translateX: 8, scale: 1.2, opacity: 0 },
    transition: {
      ease: 'easeInOut',
      duration: 0.2,
    },
  },
}

export type IconToggleMotion = keyof typeof iconToggleMotion
