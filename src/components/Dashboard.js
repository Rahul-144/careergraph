// src/components/Dashboard.js

import { motion } from "framer-motion";
import { useState } from "react";
import ProfileHeader from "./ProfileHeader";
import RecommendedRoles from "./RecommendedRoles.js";
import JobMatchesSection from "./JobMatchesSection";
import SkillGapSection from "./SkillGapSection";
import ExperienceTimeline from "./ExperienceTimeline";
import ProjectsGrid from "./ProjectsGrid";
import PublicationsSection from "./PublicationsSection";
import ReferralSection from "./ReferralSection";


import { theme } from "../styles/theme";

function SectionWrapper({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.45,
        delay,
      }}
      style={{
        marginBottom: 28,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Dashboard({
  data,
  onReset,
}) {
  const parsed = data?.parsed_data || {};

  const pipeline = data?.data || {};
  const [activePage, setActivePage] = useState("profile");

  const experienceYears =
    parsed?.experience?.reduce(
      (total, exp) =>
        total + (exp.years_of_experience || 0),
      0
    ) || 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.colors.background,
      }}
    >
      {/* ============================= */}
      {/* Top Navigation */}
      {/* ============================= */}

      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          backdropFilter: "blur(14px)",
          background: "rgba(255,255,255,0.92)",
          borderBottom: `1px solid ${theme.colors.border}`,
        }}
      >
        <div
          style={{
            maxWidth: 1300,
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: theme.colors.primary,
              }}
            >
              CareerGraph
            </div>

            <div
              style={{
                fontSize: 12,
                color: theme.colors.muted,
              }}
            >
              AI Career Copilot
            </div>
          </div>

          <button
            onClick={onReset}
            style={{
              border: "none",
              cursor: "pointer",
              borderRadius: 10,
              padding: "10px 16px",
              background: theme.colors.accent,
              color: "#fff",
              fontWeight: 600,
            }}
          >
            Upload New Resume
          </button>
        </div>
      </div>

      {/* ============================= */}
      {/* Main Content */}
      {/* ============================= */}

      <div
        style={{
          maxWidth: 1300,
          margin: "0 auto",
          padding: "30px 20px 80px",
        }}
      >
        {/* ============================= */}
        {/* Hero Section */}
        {/* ============================= */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 32,
          }}
        >
          <div
            style={{
              display: "flex",
              background: "#fff",
              borderRadius: 999,
              padding: 6,
              border: `1px solid ${theme.colors.border}`,
              boxShadow: "0 8px 24px rgba(0,0,0,0.05)",
            }}
          >
            <button
              onClick={() => setActivePage("profile")}
              style={{
                border: "none",
                cursor: "pointer",
                padding: "12px 28px",
                borderRadius: 999,
                fontWeight: 700,
                background:
                  activePage === "profile"
                    ? theme.colors.accent
                    : "transparent",
                color:
                  activePage === "profile"
                    ? "#fff"
                    : theme.colors.primary,
              }}
            >
              👤 Profile
            </button>

            <button
              onClick={() => setActivePage("career")}
              style={{
                border: "none",
                cursor: "pointer",
                padding: "12px 28px",
                borderRadius: 999,
                fontWeight: 700,
                background:
                  activePage === "career"
                    ? theme.colors.accent
                    : "transparent",
                color:
                  activePage === "career"
                    ? "#fff"
                    : theme.colors.primary,
              }}
            >
              🚀 Career Insights
            </button>
          </div>
        </div>
        {activePage === "profile" && (
          <>
 
        <SectionWrapper>
          <ProfileHeader
            name={parsed?.name}
            summary={parsed?.professional_summary}
            skillsCount={parsed?.skills?.length || 0}
            projectCount={parsed?.projects?.length || 0}
            publicationCount={
              parsed?.publication?.length || 0
            }
            experienceYears={experienceYears}
          />
        </SectionWrapper>

        

        <SectionWrapper>
          <ExperienceTimeline
            experience={
              parsed?.experience || []
            }
          />
        </SectionWrapper>

        {/* ============================= */}
        {/* Projects */}
        {/* ============================= */}

        <SectionWrapper>
          <ProjectsGrid
            projects={
              parsed?.projects || []
            }
          />
        </SectionWrapper>

        {/* ============================= */}
        {/* Publications */}
        {/* ============================= */}

        {parsed?.publication?.length >
          0 && (
          <SectionWrapper>
            <PublicationsSection
              publications={
                parsed?.publication || []
              }
            />
          </SectionWrapper>
        )}
         </>
        )}
        {activePage === "career" && (
  <>
   
        <SectionWrapper delay={0.05}>
          <RecommendedRoles
            titles={
              pipeline?.suggested_title || []
            }
          />
        </SectionWrapper>

        {/* ============================= */}
        {/* Jobs + Skill Gap */}
        {/* ============================= */}

        <div
            className="dashboard-grid"
            style={{
                display: "grid",
                gridTemplateColumns:
                "minmax(0, 2fr) minmax(320px, 1fr)",
                gap: 24,
                marginBottom: 28,
            }}
            >
          <SectionWrapper>
            <JobMatchesSection
              jobs={
                pipeline?.job_suggestion?.Jobs ||
                []
              }
              jobDescriptions={
                pipeline?.job_descriptions || []
              }
            />
          </SectionWrapper>

          <SectionWrapper delay={0.1}>
            <SkillGapSection
              jobDescriptions={
                pipeline?.job_descriptions || []
              }
              candidateSkills={
                parsed?.skills || []
              }
            />
          </SectionWrapper>
        </div>


                <SectionWrapper>
          <ReferralSection
            referrals={
              pipeline?.referral_connections || []
            }
          />
        </SectionWrapper>
      </>
      )}

        </div> 

        {/* ============================= */}
        {/* Responsive Layout */}
        {/* ============================= */}

        <style>
          {`
            @media (max-width: 1024px) {
              .dashboard-grid {
                grid-template-columns: 1fr;
              }
            }
          `}
        </style>
      </div> 
  );
}