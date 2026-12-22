export const EASE = [0.25, 0.1, 0.25, 1];
export const EASE_IN_OUT = [0.42, 0, 0.58, 1];

export const BLUR_EASE = [EASE_IN_OUT, EASE_IN_OUT];

export const blurPulse = (amount, unit = "px") => [`blur(0${unit})`, `blur(${amount}${unit})`, `blur(0${unit})`];

export const TRANSITION = { type: "tween", duration: 0.31, ease: EASE_IN_OUT };

export const LAYOUT_TRANSITION = { type: "tween", duration: 0.37, ease: EASE_IN_OUT };

export const INDICATOR_TRANSITION = { type: "tween", duration: 0.28, ease: EASE_IN_OUT };
