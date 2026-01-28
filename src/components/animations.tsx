"use client";
import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";
interface AnimationProps { children: ReactNode; className?: string; delay?: number; }
const fadeInUp: Variants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const fadeIn: Variants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
const scaleIn: Variants = { hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } };
const slideInLeft: Variants = { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } };
const slideInRight: Variants = { hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0 } };

export function FadeInUp({ children, className, delay = 0 }: AnimationProps) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}
export function FadeIn({ children, className, delay = 0 }: AnimationProps) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}
export function ScaleIn({ children, className, delay = 0 }: AnimationProps) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={scaleIn} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}
export function SlideInLeft({ children, className, delay = 0 }: AnimationProps) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={slideInLeft} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}
export function SlideInRight({ children, className, delay = 0 }: AnimationProps) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={slideInRight} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}
export function StaggerContainer({ children, className, staggerDelay = 0.1 }: AnimationProps & { staggerDelay?: number }) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={{ visible: { transition: { staggerChildren: staggerDelay } } }} className={className}>
      {children}
    </motion.div>
  );
}
export function StaggerItem({ children, className }: Omit<AnimationProps, "delay">) {
  return (
    <motion.div variants={fadeInUp} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}
export function FloatingElement({ children, className, delay = 0 }: AnimationProps) {
  return (
    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay }} className={className}>
      {children}
    </motion.div>
  );
}
export function GradientText({ children, className }: Omit<AnimationProps, "delay">) {
  return (
    <motion.span className={`gradient-text ${className}`} initial={{ backgroundPosition: "0% 50%" }} animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} style={{ backgroundSize: "200% 200%" }}>
      {children}
    </motion.span>
  );
}
