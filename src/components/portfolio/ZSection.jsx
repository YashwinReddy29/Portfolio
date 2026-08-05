import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion'

/**
 * ZSection - wraps any section content with a Z-axis scroll animation.
 * As the section enters the viewport it flies toward the viewer from depth.
 * As it exits it passes "past" the camera and fades.
 *
 * Each section occupies 180vh of scroll space:
 *   - 80vh for the "approach" animation
 *   - 100vh for the "in view" sticky phase
 *   - (next section handles its own exit)
 */
export default function ZSection({ children, id }) {
  const ref = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: ref,
    // 'start end' = when top of section hits bottom of viewport
    // 'end start' = when bottom of section hits top of viewport
    offset: ['start end', 'end start'],
  })

  // Z: approach from -700px, sit at 0px, then recede to 150px
  const z = useTransform(scrollYProgress, [0, 0.38, 0.62, 1], [-700, 0, 0, 150])
  
  // Scale: small when far, full when close, slightly past 1 when receding
  const scale = useTransform(scrollYProgress, [0, 0.38, 0.62, 1], [0.6, 1, 1, 1.08])
  
  // Opacity: fade in on approach, fade out on recession
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.78, 1], [0, 1, 1, 0])
  
  // Tilt: comes in slightly angled, flattens when in focus
  const rotateX = useTransform(scrollYProgress, [0, 0.38, 0.62, 1], [10, 0, 0, -5])
  
  // Brightness only — blur + perspective + translateZ can conflict in some browsers
  const brightnessVal = useTransform(scrollYProgress, [0, 0.38, 0.62, 1], [0.3, 1, 1, 0.65])
  
  const filterStr = useMotionTemplate`brightness(${brightnessVal})`

  return (
    <div
      ref={ref}
      id={id}
      style={{ height: '190vh', position: 'relative' }}
    >
      {/* Sticky viewport that pins the section while it animates */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          perspective: '1200px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        <motion.div
          style={{
            width: '100%',
            height: '100%',
            z,
            scale,
            opacity,
            rotateX,
            filter: filterStr,
            transformStyle: 'preserve-3d',
          }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}
