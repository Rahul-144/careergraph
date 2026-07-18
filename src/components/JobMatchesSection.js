// src/components/JobMatchesSection.js

import { motion } from "framer-motion";
import {
  Briefcase,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  GraduationCap,
  Clock3,
  Target,
} from "lucide-react";

import AnimatedCard from "./AnimatedCard";
import { theme } from "../styles/theme";

function getScoreColor(score) {
  if (score >= 70) return theme.colors.success;
  if (score >= 40) return theme.colors.warning;
  return theme.colors.danger;
}

function ScoreRing({ score }) {
  const color = getScoreColor(score);

  return (
    <div
      style={{
        width: 72,
        height: 72,
        borderRadius: "50%",
        border: `5px solid ${color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        background: "#fff",
      }}
    >
      <div
        style={{
          fontSize: 18,
          fontWeight: 800,
          color,
        }}
      >
        {score}
      </div>
    </div>
  );
}

function SkillTag({ label }) {
  return (
    <span
      style={{
        padding: "6px 10px",
        borderRadius: 999,
        background: "#FEF2F2",
        color: theme.colors.danger,
        border: `1px solid #FECACA`,
        fontSize: 12,
        fontWeight: 600,
      }}
    >
      {label}
    </span>
  );
}

function JobCard({
  job,
  description,
  index,
}) {
  const score = job?.matching_score || 0;

  const canApply = score >= 65;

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
        duration: 0.35,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -4,
      }}
      style={{
        background: "#fff",
        borderRadius: 20,
        padding: 24,
        border: `1px solid ${theme.colors.border}`,
        marginBottom: 18,
      }}
    >
      {/* Top */}

      <div
        style={{
          display: "flex",
          gap: 20,
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        <ScoreRing score={score} />

        <div
          style={{
            flex: 1,
            minWidth: 280,
          }}
        >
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
                  fontSize: 22,
                  fontWeight: 800,
                  color: theme.colors.primary,
                }}
              >
                {job.job_title}
              </h3>

              <div
                style={{
                  marginTop: 6,
                  color: theme.colors.secondary,
                  fontSize: 14,
                }}
              >
                {job.employer}
              </div>
            </div>

            <div>
              {canApply ? (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "#DCFCE7",
                    color: theme.colors.success,
                    padding: "8px 12px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  <CheckCircle2 size={14} />
                  Strong Match
                </div>
              ) : (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "#FEF3C7",
                    color: theme.colors.warning,
                    padding: "8px 12px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  <AlertCircle size={14} />
                  Skill Gap Exists
                </div>
              )}
            </div>
          </div>

          {/* Meta */}

          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              marginTop: 16,
            }}
          >
            {description?.experience_needed && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  color: theme.colors.secondary,
                  fontSize: 13,
                }}
              >
                <Clock3 size={14} />
                {description.experience_needed}
              </div>
            )}

            {description?.expertise_level && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  color: theme.colors.secondary,
                  fontSize: 13,
                }}
              >
                <Target size={14} />
                {description.expertise_level}
              </div>
            )}

            {description?.preferred_degree && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  color: theme.colors.secondary,
                  fontSize: 13,
                }}
              >
                <GraduationCap size={14} />
                {description.preferred_degree}
              </div>
            )}
          </div>

          {/* Apply Button */}

          {description?.apply_link && (
            <a
              href={description.apply_link}
              target="_blank"
              rel="noreferrer"
              style={{
                marginTop: 18,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
                background: theme.colors.accent,
                color: "#fff",
                padding: "10px 14px",
                borderRadius: 10,
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              Apply Now
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Missing Skills */}

      {job?.missing_skills?.length > 0 && (
        <div
          style={{
            marginTop: 24,
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 14,
              color: theme.colors.primary,
              marginBottom: 10,
            }}
          >
            Missing Skills
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            {job.missing_skills.map((skill) => (
              <SkillTag
                key={skill}
                label={skill}
              />
            ))}
          </div>
        </div>
      )}

      {/* Missing Tools */}

      {job?.missing_tools?.length > 0 && (
        <div
          style={{
            marginTop: 18,
          }}
        >
          <div
            style={{
              fontWeight: 700,
              fontSize: 14,
              color: theme.colors.primary,
              marginBottom: 10,
            }}
          >
            Missing Tools
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            {job.missing_tools.map((tool) => (
              <SkillTag
                key={tool}
                label={tool}
              />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function JobMatchesSection({
  jobs = [],
  jobDescriptions = [],
}) {
  if (!jobs.length) {
    return null;
  }

  return (
    <AnimatedCard>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 24,
        }}
      >
        <Briefcase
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
            Job Opportunities
          </h2>

          <p
            style={{
              marginTop: 6,
              marginBottom: 0,
              color: theme.colors.secondary,
              fontSize: 14,
            }}
          >
            Ranked opportunities based on your
            current profile.
          </p>
        </div>
      </div>

      {jobs.map((job, index) => {
        const description =
          jobDescriptions.find(
            (d) =>
              d.job_title === job.job_title
          ) || {};

        return (
          <JobCard
            key={`${job.job_title}-${index}`}
            job={job}
            description={description}
            index={index}
          />
        );
      })}
    </AnimatedCard>
  );
}