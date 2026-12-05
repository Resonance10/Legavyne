import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 inset-x-0 z-[60] h-[2px] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#9E5657] via-[#D79D96] to-[#1A1718]"
        style={{ scaleX }}
      />
    </div>
  );
}
