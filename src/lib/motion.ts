export const NOIR_EASE = [0.22, 1, 0.36, 1] as const;

// `amount: "some"` prevents tall sections (like About portrait) from EVER staying stuck invisible
export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some',
} as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: NOIR_EASE },
  },
};

export const maskLine = {
  hidden: { y: '108%' },
  visible: (custom = 0) => ({
    y: '0%',
    transition: {
      duration: 0.8,
      delay: custom * 0.08,
      ease: NOIR_EASE,
    },
  }),
};

export const shutterReveal = {
  hidden: { clipPath: 'inset(0 0 100% 0)', opacity: 0.4 },
  visible: {
    clipPath: 'inset(0 0 0% 0)',
    opacity: 1,
    transition: { duration: 0.9, ease: NOIR_EASE },
  },
};
