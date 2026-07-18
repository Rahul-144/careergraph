// src/components/ExperienceTimeline.js

import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Building2,
  Sparkles,
} from "lucide-react";

import AnimatedCard from "./AnimatedCard";
import { theme } from "../styles/theme";

function ExperienceCard({
  experience,
  index,
  isLast,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -20,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
      }}
      style={{
        position: "relative",
        paddingLeft: 70,
        paddingBottom: isLast ? 0 : 40,
      }}
    >
      {/* Timeline Line */}

      {!isLast && (
        <div
          style={{
            position: "absolute",
            left: 24,
            top: 40,
            width: 2,
            bottom: 0,
            background: theme.colors.border,
          }}
        />
      )}

      {/* Timeline Dot */}

      <motion.div
        whileHover={{
          scale: 1.1,
        }}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 50,
          height: 50,
          borderRadius: "50%",
          background: theme.colors.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          boxShadow:
            "0 8px 20px rgba(37,99,235,0.25)",
        }}
      >
        <Briefcase size={22} />
      </motion.div>

      {/* Content */}

      <div
        style={{
          background: "#fff",
          borderRadius: 18,
          padding: 20,
          border: `1px solid ${theme.colors.border}`,
        }}
      >
        {/* Header */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: 20,
                fontWeight: 800,
                color: theme.colors.primary,
              }}
            >
              {experience.role}
            </h3>

            <div
              style={{
                marginTop: 8,
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: theme.colors.secondary,
                fontSize: 14,
              }}
            >
              <Building2 size={15} />
              {experience.employer}
            </div>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 12px",
              borderRadius: 999,
              background:
                theme.colors.accentLight,
              color: theme.colors.accent,
              fontSize: 12,
              fontWeight: 700,
              height: "fit-content",
            }}
          >
            <Calendar size={14} />
            {experience.date}
          </div>
        </div>

        {/* Experience Years */}

        <div
          style={{
            marginTop: 14,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 10px",
            borderRadius: 999,
            background: "#F8FAFC",
            border: `1px solid ${theme.colors.border}`,
            fontSize: 12,
            fontWeight: 600,
            color: theme.colors.secondary,
          }}
        >
          {experience.years_of_experience} years
        </div>

        {/* Description */}

        {experience.description && (
          <p
            style={{
              marginTop: 16,
              marginBottom: 0,
              lineHeight: 1.7,
              fontSize: 14,
              color: theme.colors.secondary,
            }}
          >
            {experience.description}
          </p>
        )}

        {/* Skills */}

        {experience.skill_used?.length > 0 && (
          <div
            style={{
              marginTop: 18,
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            {experience.skill_used.map(
              (skill) => (
                <motion.span
                  key={skill}
                  whileHover={{
                    scale: 1.05,
                  }}
                  style={{
                    padding:
                      "7px 12px",
                    borderRadius: 999,
                    background:
                      theme.colors.accentLight,
                    color:
                      theme.colors.accent,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {skill}
                </motion.span>
              )
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ExperienceTimeline({
  experience = [],
}) {
  if (!experience.length) {
    return null;
  }

  return (
    <AnimatedCard hover={false}>
      {/* Header */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 28,
        }}
      >
        <Sparkles
          size={24}
          color={theme.colors.accent}
        />

        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 24,
              fontWeight: 800,
              color: theme.colors.primary,
            }}
          >
            Experience Journey
          </h2>

          <p
            style={{
              marginTop: 6,
              marginBottom: 0,
              color: theme.colors.secondary,
              fontSize: 14,
            }}
          >
            Professional experience extracted
            from the uploaded resume.
          </p>
        </div>
      </div>

      {/* Timeline */}

      <div>
        {experience.map((item, index) => (
          <ExperienceCard
            key={`${item.role}-${index}`}
            experience={item}
            index={index}
            isLast={
              index ===
              experience.length - 1
            }
          />
        ))}
      </div>
    </AnimatedCard>
  );
}