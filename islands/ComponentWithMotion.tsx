import { IS_BROWSER } from "fresh/runtime";
import { motion } from "motion/react";

export default function ComponentWithMotion() {
  if (!IS_BROWSER) {
    return <div>Not in browser</div>;
  }

  return <motion.div drag>Drag me</motion.div>;
}
