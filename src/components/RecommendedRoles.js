// src/components/RecommendedRoles.js

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

import AnimatedCard from "./AnimatedCard";
import { theme } from "../styles/theme";

function RoleCard({
  title,
  index,
}) {
  const isPrimary = index === 0;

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
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 20,
        padding: 24,
        cursor: "pointer",
        minHeight: 150,

        background: isPrimary
          ? `linear-gradient(135deg,
              ${theme.colors.primary} 0%,
              ${theme.colors.accent} 100%)`
          : "#ffffff",

        border: isPrimary
          ? "none"
          : `1px solid ${theme.colors.border}`,

        boxShadow: isPrimary
          ? "0 20px 40px rgba(37,99,235,0.18)"
          : "0 8px 24px rgba(15,23,42,0.06)",

        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {isPrimary && (
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 140,
            height: 140,
            borderRadius: "50%",
            background:
              "rgba(255,255,255,0.08)",
          }}
        />
      )}

      <div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 12px",
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 600,

            background: isPrimary
              ? "rgba(255,255,255,0.15)"
              : theme.colors.accentLight,

            color: isPrimary
              ? "#ffffff"
              : theme.colors.accent,
          }}
        >
          <Sparkles size={14} />

          {isPrimary
            ? "Top Match"
            : "Recommended"}
        </div>

        <h3
          style={{
            marginTop: 18,
            marginBottom: 0,
            fontSize: 24,
            fontWeight: 800,
            lineHeight: 1.25,

            color: isPrimary
              ? "#ffffff"
              : theme.colors.primary,
          }}
        >
          {title}
        </h3>
      </div>

      <div
        style={{
          marginTop: 24,
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 14,
          fontWeight: 600,

          color: isPrimary
            ? "#ffffff"
            : theme.colors.accent,
        }}
      >
        Career Match
        <ArrowRight size={16} />
      </div>
    </motion.div>
  );
}

export default function RecommendedRoles({
  titles = [],
}) {
  if (!titles.length) {
    return null;
  }

  return (
    <AnimatedCard>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 22,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 24,
              fontWeight: 800,
              color: theme.colors.primary,
            }}
          >
            Recommended Roles
          </h2>

          <p
            style={{
              marginTop: 6,
              marginBottom: 0,
              color: theme.colors.secondary,
              fontSize: 14,
            }}
          >
            Roles inferred from your resume,
            projects, skills and experience.
          </p>
        </div>
      </div>

      <div
        className="recommended-roles-grid"
        style={{
          display: "grid",
          gridTemplateColumns:
            titles.length === 1
              ? "1fr"
              : "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 18,
        }}
      >
        {titles.map((title, index) => (
          <RoleCard
            key={`${title}-${index}`}
            title={title}
            index={index}
          />
        ))}
      </div>

      <style>
        {`
          @media (max-width: 768px) {
            .recommended-roles-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </AnimatedCard>
  );
}