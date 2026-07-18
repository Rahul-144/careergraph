// src/components/SkillGapSection.js

import { motion } from "framer-motion";
import {
  Brain,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";

import AnimatedCard from "./AnimatedCard";
import { theme } from "../styles/theme";

function normalizeSkill(skill) {
  return String(skill || "")
    .trim()
    .toLowerCase();
}

function SkillChip({
  label,
  type = "missing",
  count,
}) {
  const config = {
    have: {
      bg: "#DCFCE7",
      color: theme.colors.success,
      border: "#BBF7D0",
      icon: <CheckCircle2 size={12} />,
    },
    missing: {
      bg: "#FEE2E2",
      color: theme.colors.danger,
      border: "#FECACA",
      icon: <AlertTriangle size={12} />,
    },
  };

  const style = config[type];

  return (
    <motion.div
      whileHover={{
        scale: 1.03,
      }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        padding: "10px 12px",
        borderRadius: 12,
        background: style.bg,
        border: `1px solid ${style.border}`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          minWidth: 0,
        }}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            color: style.color,
          }}
        >
          {style.icon}
        </span>

        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: theme.colors.primary,
            wordBreak: "break-word",
          }}
        >
          {label}
        </span>
      </div>

      <span
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: style.color,
          flexShrink: 0,
        }}
      >
        {count}
      </span>
    </motion.div>
  );
}

export default function SkillGapSection({
  jobDescriptions = [],
  candidateSkills = [],
}) {
  const candidateSkillSet = new Set(
    candidateSkills.map(normalizeSkill)
  );

  const skillFrequency = {};

  jobDescriptions.forEach((job) => {
    const skills = [
      ...(job.skill_set_needed || []),
      ...(job.tools_needed || []),
    ];

    skills.forEach((skill) => {
      if (!skill) return;

      skillFrequency[skill] =
        (skillFrequency[skill] || 0) + 1;
    });
  });

  const allSkills = Object.entries(
    skillFrequency
  ).sort((a, b) => b[1] - a[1]);

  const existingSkills = allSkills.filter(
    ([skill]) =>
      candidateSkillSet.has(
        normalizeSkill(skill)
      )
  );

  const missingSkills = allSkills.filter(
    ([skill]) =>
      !candidateSkillSet.has(
        normalizeSkill(skill)
      )
  );

  return (
    <AnimatedCard
      hover={false}
      style={{
        height: "100%",
      }}
    >
      {/* Header */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 20,
        }}
      >
        <Brain
          size={24}
          color={theme.colors.accent}
        />

        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 22,
              fontWeight: 800,
              color: theme.colors.primary,
            }}
          >
            Skill Gap Analysis
          </h2>

          <p
            style={{
              marginTop: 4,
              marginBottom: 0,
              fontSize: 13,
              color: theme.colors.secondary,
            }}
          >
            Based on the requirements of the
            recommended jobs.
          </p>
        </div>
      </div>

      {/* Summary */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(2, minmax(0,1fr))",
          gap: 12,
          marginBottom: 24,
        }}
      >
        <div
          style={{
            padding: 16,
            borderRadius: 14,
            background: "#DCFCE7",
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: theme.colors.success,
            }}
          >
            {existingSkills.length}
          </div>

          <div
            style={{
              fontSize: 13,
              marginTop: 4,
              color: theme.colors.primary,
            }}
          >
            Required Skills You Have
          </div>
        </div>

        <div
          style={{
            padding: 16,
            borderRadius: 14,
            background: "#FEE2E2",
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: theme.colors.danger,
            }}
          >
            {missingSkills.length}
          </div>

          <div
            style={{
              fontSize: 13,
              marginTop: 4,
              color: theme.colors.primary,
            }}
          >
            Skills Missing
          </div>
        </div>
      </div>

      {/* Missing Skills */}

      {missingSkills.length > 0 && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <TrendingUp
              size={16}
              color={theme.colors.danger}
            />

            <h3
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 700,
                color: theme.colors.primary,
              }}
            >
              Most Requested Skills Missing
            </h3>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              marginBottom: 24,
            }}
          >
            {missingSkills
              .slice(0, 10)
              .map(([skill, count]) => (
                <SkillChip
                  key={skill}
                  label={skill}
                  count={`${count} job${
                    count > 1 ? "s" : ""
                  }`}
                />
              ))}
          </div>
        </>
      )}

      {/* Existing Skills */}

      {existingSkills.length > 0 && (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <CheckCircle2
              size={16}
              color={theme.colors.success}
            />

            <h3
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 700,
                color: theme.colors.primary,
              }}
            >
              Skills Already Matching
            </h3>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {existingSkills
              .slice(0, 10)
              .map(([skill, count]) => (
                <SkillChip
                  key={skill}
                  label={skill}
                  count={`${count} job${
                    count > 1 ? "s" : ""
                  }`}
                  type="have"
                />
              ))}
          </div>
        </>
      )}
    </AnimatedCard>
  );
}