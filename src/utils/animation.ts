export const fadeInUp = {
  // initial: { opacity: 0, y: 20 },
  // animate: { opacity: 1, y: 0 },
  // transition: { duration: 0.5 }
   initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: false } // <- this makes it re-animate on every scroll
}

export const fadeInDown = {
  // initial: { opacity: 0, y: -20 },
  // animate: { opacity: 1, y: 0 },
  // transition: { duration: 0.5 }
   initial: { opacity: 0, y: -20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: false }
}

export const fadeIn = {
  // initial: { opacity: 0 },
  // animate: { opacity: 1 },
  // transition: { duration: 0.5 }
    initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { duration: 0.5 },
  viewport: { once: false }
}

// export const staggerContainer = {
//   animate: {
//     transition: {
//       staggerChildren: 0.1
//     }
//   }
// }
export const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
    },
  },
  viewport: { once: false, amount: 0.3 }, // optional
};

export const cardHover = {
  whileHover: { scale: 1.05 },
  transition: { type: "spring" as const, stiffness: 300 }
}

export const cardHoverSmall = {
  whileHover: { scale: 1.02 },
  transition: { type: "spring" as const, stiffness: 300 }
}

export const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.5 }
}

export const slideInLeft = {
  initial: { x: -60, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.5 }
}

export const slideInRight = {
  initial: { x: 60, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  transition: { duration: 0.5 }
}

export const scaleIn = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.5 }
} 