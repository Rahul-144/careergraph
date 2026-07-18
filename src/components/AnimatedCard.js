// src/components/AnimatedCard.js

import { motion } from "framer-motion";
import { theme } from "../styles/theme";

export default function AnimatedCard({
  children,
  style = {},
  delay = 0,
  hover = true,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.45,
        delay,
      }}
      whileHover={
        hover
          ? {
              y: -4,
              transition: {
                duration: 0.2,
              },
            }
          : undefined
      }
      style={{
        background: theme.colors.surface,
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 24,
        padding: 24,
        boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}