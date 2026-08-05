import { motion, useScroll, useSpring } from 'framer-motion'
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const sx = useSpring(scrollYProgress, { damping: 30, stiffness: 200 })
  return <motion.div style={{ position:'fixed', top:0, left:0, right:0, height:'2px', zIndex:100, scaleX:sx, originX:0, background:'linear-gradient(90deg,#0EF0A4,#F5A623,#9B59FF)', boxShadow:'0 0 10px rgba(14,240,164,0.5)' }} />
}
