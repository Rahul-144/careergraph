// src/components/ProfileHeader.js

import { motion } from "framer-motion";
import {
  User,
  Briefcase,
  FolderKanban,
 
  BookOpen,
} from "lucide-react";

import AnimatedCard from "./AnimatedCard";
import { theme } from "../styles/theme";

function StatCard({
  icon,
  value,
  label,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay,
      }}
      whileHover={{
        y: -4,
      }}
      style={{
        background: "#fff",
        border: `1px solid ${theme.colors.border}`,
        borderRadius: 16,
        padding: 18,
        display: "flex",
        alignItems: "center",
        gap: 14,
        minWidth: 180,
        flex: 1,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 14,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: theme.colors.accentLight,
          color: theme.colors.accent,
        }}
      >
        {icon}
      </div>

      <div>
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: theme.colors.primary,
            lineHeight: 1,
          }}
        >
          {value}
        </div>

        <div
          style={{
            marginTop: 4,
            fontSize: 13,
            color: theme.colors.secondary,
          }}
        >
          {label}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProfileHeader({
  name,
  summary,
  skillsCount,
  projectCount,
  publicationCount,
  experienceYears,
}) {
  const initials = name
    ? name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "NA";

  return (
    <AnimatedCard
      style={{
        overflow: "hidden",
        padding: 0,
      }}
    >
      {/* Hero Banner */}

      <div
        style={{
          background: `linear-gradient(135deg,
            ${theme.colors.primary} 0%,
            #1E293B 100%)`,
          padding: "36px 32px",
          color: "#fff",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 24,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Avatar */}

          <motion.div
            initial={{
              scale: 0.8,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: 0.5,
            }}
            style={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              background:
                "rgba(255,255,255,0.15)",
              backdropFilter:
                "blur(10px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {initials}
          </motion.div>

          {/* User Info */}

          <div
            style={{
              flex: 1,
              minWidth: 260,
            }}
          >
            <motion.h1
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.4,
              }}
              style={{
                margin: 0,
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: "-1px",
              }}
            >
              {name || "Candidate"}
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: 0.05,
              }}
              style={{
                marginTop: 12,
                marginBottom: 0,
                color:
                  "rgba(255,255,255,0.85)",
                fontSize: 15,
                lineHeight: 1.7,
                maxWidth: 800,
              }}
            >
              {summary ||
                "Resume uploaded successfully. Explore job opportunities, experience, projects and skill gaps below."}
            </motion.p>
          </div>
        </div>
      </div>

      {/* Metrics */}

      <div
        style={{
          padding: 24,
        }}
      >
        <div
          className="profile-stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(4,minmax(0,1fr))",
            gap: 16,
          }}
        >
          <StatCard
            icon={<Briefcase size={22} />}
            value={
              Number(
                experienceYears || 0
              ).toFixed(1)
            }
            label="Years Experience"
            delay={0.05}
          />

          <StatCard
            icon={<User size={22} />}
            value={skillsCount}
            label="Skills"
            delay={0.1}
          />

          <StatCard
            icon={
              <FolderKanban size={22} />
            }
            value={projectCount}
            label="Projects"
            delay={0.15}
          />

          <StatCard
            icon={<BookOpen size={22} />}
            value={publicationCount}
            label="Publications"
            delay={0.2}
          />
        </div>
      </div>

      <style>
        {`
          @media (max-width: 900px) {
            .profile-stats-grid {
              grid-template-columns: repeat(2,minmax(0,1fr)) !important;
            }
          }

          @media (max-width: 600px) {
            .profile-stats-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>
    </AnimatedCard>
  );
}