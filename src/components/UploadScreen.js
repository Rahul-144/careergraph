// src/pages/UploadScreen.js

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Upload,
  FileText,
  Sparkles,
  Brain,
  Target,
  TrendingUp,
} from "lucide-react";
import "./design.css";
import { theme } from "../styles/theme";

export default function UploadScreen({
  onUpload,
  loading,
  error,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file) => {
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF resume");
      return;
    }

    onUpload(file);
  };
 
  const features = [
    {
      icon: Brain,
      title: "AI Resume Analysis",
      description:
        "Extract experience, skills, education and projects automatically",
    },
    {
      icon: Target,
      title: "Job Matching",
      description:
        "Match your profile against real job opportunities",
    },
    {
      icon: TrendingUp,
      title: "Skill Gap Analysis",
      description:
        "Identify missing skills and improve career readiness",
    },
  ];
  

  return (
  

    <div
      style={{
        minHeight: "100vh",
        background: theme.colors.background,
      }}
    >
      {/* Hero */}

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "60px 24px",
        }}
      >
        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          style={{
            textAlign: "center",
            marginBottom: 60,
          }}
        >
          <div className="ai-badge"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 20px",
              borderRadius: 999,
              background: theme.colors.accentLight,
              color: theme.colors.accent,
              fontWeight: 700,
              marginBottom: 24,
            }}
          >
            <Sparkles size={18} />
            AI Career Copilot
          </div>


          <h2
            style={{
              fontSize: "clamp(22px, 3vw, 32px)",
              fontWeight: 700,
              marginTop: 16,
              color: theme.colors.primary,
            }}
          >
            Get Instant Career Insights
          </h2>

          <p
            style={{
              maxWidth: 700,
              margin: "24px auto 0",
              fontSize: 18,
              lineHeight: 1.7,
              color: theme.colors.secondary,
            }}
          >
            Not sure where your career stands? Upload your resume to discover the best job matches, understand your skill gaps, explore career opportunities, and receive personalized recommendations to grow faster.
          </p>
        </motion.div>

        {/* Upload Card */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
          }}
          style={{
            maxWidth: 600,
            margin: "0 auto",
          }}
        >
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() =>
              setDragging(false)
            }
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);

              const file =
                e.dataTransfer.files?.[0];

              handleFile(file);
            }}
            
            style={{
              borderRadius: 28,
              padding: "15px 7px",
              textAlign: "center",
              background: "#fff",
              border: dragging
                ? `2px solid ${theme.colors.accent}`
                : `2px dashed ${theme.colors.border}`,
              boxShadow:
                "0 20px 60px rgba(15,23,42,0.08)",
              transition: "all 0.2s ease",
            }}
          >
            <motion.div
              animate={
                loading
                  ? {
                      rotate: 360,
                    }
                  : {}
              }
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
              
            >
              {loading ? (
                <Sparkles
                  size={64}
                  color={theme.colors.accent}
                />
              ) : (
                <Upload className="upload-icon"
                  
                  size={64}
                  color={theme.colors.accent}
                />
              )}
            </motion.div>

            <h3
              style={{
                marginTop: 24,
                marginBottom: 12,
                fontSize: 28,
                color: theme.colors.primary,
              }}
            >
              {loading
                ? "Analyzing Resume..."
                : "Drop Resume Here"}
            </h3>

            <p
              style={{
                color: theme.colors.secondary,
                fontSize: 16,
                marginBottom: 24,
              }}
            >
              {loading
                ? "AI agents are processing your profile"
                : "Drag & drop your PDF resume or click to browse"}
            </p>
            <div
            onClick={() =>
              inputRef.current?.click()
            }>
            {!loading && (
              <button className="upload-btn">
              
                Choose Resume
              </button>
            )}

            <input
              ref={inputRef}
              type="file"
              accept=".pdf"
              style={{
                display: "none",
              }}
              onChange={(e) =>
                handleFile(
                  e.target.files?.[0]
                )
              }
            />
          </div>
          </div>
          {error && (
            <div
              style={{
                marginTop: 20,
                padding: 16,
                borderRadius: 12,
                background:
                  "#FEF2F2",
                color: "#DC2626",
                border:
                  "1px solid #FECACA",
              }}
            >
              {error}
            </div>
          )}
        </motion.div>


        {/* Features */}
       
        
        <div
          style={{
            marginTop: 70,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(280px,1fr))",
            gap: 24,
          }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div className="feature_card"
              style={{
              "--accent": theme.colors.accent,
              "--primary": theme.colors.primary,
              
            }}
            
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              y: -12,
              scale: 1.03,
              rotateX: -4,
              rotateY: 3,
              transition: {
                duration: 0.35,
                ease: "easeOut",
              },
            }}
            transition={{
              duration: 0.4,
              delay: index * 0.1,
            }}>
                <motion.div className="icon">
                <Icon size={26} color={theme.colors.accent} />
                </motion.div>

                {/* Typography */}
                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    marginTop: 0,
                    marginBottom: 12,
                    color: theme.colors.primary,
                  }}
                >
                  {feature.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                    fontWeight: 400,
                    color: theme.colors.secondary,
                  }}
                >
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
           
        </div>
  

        {/* Footer */}

        <div
          style={{
            marginTop: 50,
            textAlign: "center",
            color: theme.colors.muted,
            fontSize: 14,
          }}
        >
          <FileText
            size={16}
            style={{
              verticalAlign: "middle",
              marginRight: 6,
            }}
          />
          PDF resumes only
        </div>
      </div>
    </div>
  );
}