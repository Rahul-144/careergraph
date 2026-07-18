// src/components/PublicationsSection.js

import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Calendar,
  FileText,
} from "lucide-react";

import AnimatedCard from "./AnimatedCard";
import { theme } from "../styles/theme";

function PublicationCard({
  publication,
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
        y: -4,
      }}
    >
      <div
        style={{
          background: "#fff",
          border: `1px solid ${theme.colors.border}`,
          borderRadius: 18,
          padding: 20,
          height: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: theme.colors.accentLight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <FileText
              size={22}
              color={theme.colors.accent}
            />
          </div>

          <div style={{ flex: 1 }}>
            <h3
              style={{
                margin: 0,
                fontSize: 17,
                fontWeight: 700,
                color: theme.colors.primary,
                lineHeight: 1.5,
              }}
            >
              {publication.title}
            </h3>

            {publication.conference_journal && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 10,
                  color: theme.colors.secondary,
                  fontSize: 14,
                }}
              >
                <GraduationCap size={15} />
                {publication.conference_journal}
              </div>
            )}

            {publication.date && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 8,
                  color: theme.colors.muted,
                  fontSize: 13,
                }}
              >
                <Calendar size={14} />
                {publication.date}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PublicationsSection({
  publications = [],
}) {
  if (!publications?.length) {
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
        <BookOpen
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
            Publications
          </h2>

          <p
            style={{
              marginTop: 6,
              marginBottom: 0,
              color: theme.colors.secondary,
              fontSize: 14,
            }}
          >
            Research publications extracted
            from your resume.
          </p>
        </div>
      </div>

      {/* Publications List */}

      <div
        className="publications-grid"
        style={{
          display: "grid",
          gap: 16,
        }}
      >
        {publications.map(
          (publication, index) => (
            <PublicationCard
              key={`${publication.title}-${index}`}
              publication={publication}
              index={index}
            />
          )
        )}
      </div>
    </AnimatedCard>
  );
}