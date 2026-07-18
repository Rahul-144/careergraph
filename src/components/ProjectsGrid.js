// src/components/ProjectsGrid.js

import { motion } from "framer-motion";
import {
  FolderKanban,
  Code2,
  ArrowUpRight,
} from "lucide-react";

import AnimatedCard from "./AnimatedCard";
import { theme } from "../styles/theme";

function ProjectCard({
  project,
  index,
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
      }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -6,
      }}
      style={{
        height: "100%",
      }}
    >
      <div
        style={{
          background: "#fff",
          border: `1px solid ${theme.colors.border}`,
          borderRadius: 20,
          padding: 22,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          transition: "all 0.2s ease",
        }}
      >
        {/* Top */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background:
                theme.colors.accentLight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Code2
              size={22}
              color={theme.colors.accent}
            />
          </div>

          <ArrowUpRight
            size={18}
            color={theme.colors.muted}
          />
        </div>

        {/* Title */}

        <h3
          style={{
            margin: 0,
            fontSize: 18,
            fontWeight: 800,
            color: theme.colors.primary,
            lineHeight: 1.4,
          }}
        >
          {project.project_title}
        </h3>

        {/* Description */}

        {project.description && (
          <p
            style={{
              marginTop: 14,
              marginBottom: 18,
              color: theme.colors.secondary,
              fontSize: 14,
              lineHeight: 1.7,
              flex: 1,
            }}
          >
            {project.description}
          </p>
        )}

        {/* Skills */}

        {project.skill_used?.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            {project.skill_used.map(
              (skill) => (
                <motion.span
                  key={skill}
                  whileHover={{
                    scale: 1.05,
                  }}
                  style={{
                    padding:
                      "6px 10px",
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

export default function ProjectsGrid({
  projects = [],
}) {
  if (!projects.length) {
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
        <FolderKanban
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
            Projects
          </h2>

          <p
            style={{
              marginTop: 6,
              marginBottom: 0,
              color: theme.colors.secondary,
              fontSize: 14,
            }}
          >
            Projects extracted from the
            uploaded resume.
          </p>
        </div>
      </div>

      {/* Grid */}

      <div
        className="projects-grid"
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 20,
        }}
      >
        {projects.map(
          (project, index) => (
            <ProjectCard
              key={`${project.project_title}-${index}`}
              project={project}
              index={index}
            />
          )
        )}
      </div>

      <style>
        {`
          @media (max-width: 768px) {
            .projects-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </AnimatedCard>
  );
}