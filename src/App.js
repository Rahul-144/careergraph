import { useState } from "react";

const API_BASE = "http://localhost:8000";

// ── Design tokens ─────────────────────────────────────────────────────────
const tokens = {
  navy:    "#0B1F3A",
  navyMid: "#1A3558",
  navyLight:"#2A4F7C",
  accent:  "#2E86DE",
  accentSoft:"#5BA4E5",
  success: "#27AE60",
  warn:    "#E67E22",
  danger:  "#E74C3C",
  bg:      "#F0F4FA",
  surface: "#FFFFFF",
  border:  "#D1DDF0",
  textPrimary: "#0B1F3A",
  textSec: "#4A6080",
  textMuted:"#8BA3C0",
};

// ── Utility components ────────────────────────────────────────────────────

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: tokens.surface,
      border: `1px solid ${tokens.border}`,
      borderRadius: 12,
      padding: "24px 28px",
      marginBottom: 20,
      boxShadow: "0 2px 12px rgba(11,31,58,0.06)",
      ...style
    }}>
      {children}
    </div>
  );
}

function SectionHeader({ icon, title, subtitle }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: tokens.navy, letterSpacing: "-0.3px" }}>
          {title}
        </h2>
      </div>
      {subtitle && (
        <p style={{ margin: 0, fontSize: 13, color: tokens.textMuted, paddingLeft: 30 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Tag({ label, color = tokens.accent }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 500,
      background: color + "18",
      color: color,
      border: `1px solid ${color}30`,
      margin: "2px 3px 2px 0",
    }}>
      {label}
    </span>
  );
}

function ScoreBadge({ score }) {
  const color = score >= 65 ? tokens.success : score >= 40 ? tokens.warn : tokens.danger;
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      width: 52, height: 52, borderRadius: "50%",
      border: `3px solid ${color}`,
      fontSize: 15, fontWeight: 700, color, flexShrink: 0,
    }}>
      {score}
    </div>
  );
}

function Pill({ label, variant = "default" }) {
  const styles = {
    default: { bg: tokens.bg, color: tokens.textSec },
    apply:   { bg: "#E8F8EF", color: tokens.success },
    warn:    { bg: "#FEF3E2", color: tokens.warn },
  };
  const s = styles[variant] || styles.default;
  return (
    <span style={{
      padding: "2px 10px", borderRadius: 20, fontSize: 12,
      fontWeight: 600, background: s.bg, color: s.color,
    }}>
      {label}
    </span>
  );
}

// ── Upload screen ─────────────────────────────────────────────────────────

function UploadScreen({ onResult, loading, setLoading, error, setError }) {
  const [dragOver, setDragOver] = useState(false);

  async function handleFile(file) {
    if (!file || file.type !== "application/pdf") {
      setError("Please upload a PDF file.");
      return;
    }
    setError(null);
    setLoading(true);
    const form = new FormData();
    form.append("file", file);
    try {
      const res  = await fetch(`${API_BASE}/upload_resume`, { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || "Upload failed");
      onResult(json);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh", background: tokens.navy,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 24,
    }}>
      {/* Logo / brand */}
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 16,
          background: `linear-gradient(135deg, ${tokens.accent}, ${tokens.accentSoft})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28, margin: "0 auto 16px",
          boxShadow: "0 8px 24px rgba(46,134,222,0.4)",
        }}>
          🎯
        </div>
        <h1 style={{
          margin: "0 0 8px", color: "#FFFFFF",
          fontSize: 32, fontWeight: 800, letterSpacing: "-0.8px",
        }}>
          CareerGraph
        </h1>
        <p style={{ margin: 0, color: tokens.accentSoft, fontSize: 15 }}>
          AI-powered job matching, gap analysis & referral engine
        </p>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
        style={{
          width: "100%", maxWidth: 480,
          border: `2px dashed ${dragOver ? tokens.accent : tokens.navyLight}`,
          borderRadius: 16, padding: "48px 32px", textAlign: "center",
          background: dragOver ? `${tokens.accent}12` : `${tokens.navyMid}80`,
          transition: "all 0.2s", cursor: "pointer",
          backdropFilter: "blur(8px)",
        }}
        onClick={() => document.getElementById("fileInput").click()}
      >
        <div style={{ fontSize: 40, marginBottom: 16 }}>
          {loading ? "⏳" : "📄"}
        </div>
        <p style={{ color: "#FFFFFF", fontWeight: 600, fontSize: 16, margin: "0 0 6px" }}>
          {loading ? "Analysing your resume…" : "Drop your resume here"}
        </p>
        <p style={{ color: tokens.textMuted, fontSize: 13, margin: "0 0 20px" }}>
          {loading ? "This takes 20–30 seconds" : "PDF only · Click to browse"}
        </p>
        {!loading && (
          <button style={{
            padding: "10px 28px", borderRadius: 8, border: "none",
            background: `linear-gradient(135deg, ${tokens.accent}, ${tokens.accentSoft})`,
            color: "#FFF", fontWeight: 600, fontSize: 14, cursor: "pointer",
          }}>
            Choose PDF
          </button>
        )}
        <input
          id="fileInput" type="file" accept=".pdf"
          style={{ display: "none" }}
          onChange={e => handleFile(e.target.files[0])}
        />
      </div>

      {error && (
        <div style={{
          marginTop: 16, padding: "12px 20px", borderRadius: 8,
          background: `${tokens.danger}20`, color: tokens.danger,
          border: `1px solid ${tokens.danger}40`, maxWidth: 480, width: "100%",
          fontSize: 14,
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* Features strip */}
      <div style={{
        display: "flex", gap: 24, marginTop: 48, flexWrap: "wrap", justifyContent: "center",
      }}>
        {[
          ["🧠", "Smart matching"],
          ["🎯", "Gap analysis"],
          ["🤝", "Referral finder"],
          ["📚", "Study planner"],
        ].map(([icon, label]) => (
          <div key={label} style={{ textAlign: "center", color: tokens.textMuted, fontSize: 13 }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Section: User Profile ─────────────────────────────────────────────────

function UserProfile({ data }) {
  const p = data.parsed_data;
  return (
    <Card>
      <SectionHeader icon="👤" title="Your Profile" subtitle="Extracted from your resume" />

      {/* Name + summary */}
      <div style={{
        display: "flex", alignItems: "center", gap: 16, marginBottom: 20,
        padding: "16px 20px", background: tokens.bg, borderRadius: 10,
      }}>
        <div style={{
          width: 52, height: 52, borderRadius: "50%",
          background: `linear-gradient(135deg, ${tokens.accent}, ${tokens.navyLight})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#FFF", fontWeight: 700, fontSize: 20, flexShrink: 0,
        }}>
          {p.name?.charAt(0) || "?"}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 18, color: tokens.navy }}>{p.name}</div>
          <div style={{ fontSize: 13, color: tokens.textSec, marginTop: 2 }}>
            {p.professional_summary || "ML Engineer · Researcher · Builder"}
          </div>
        </div>
      </div>

      {/* Education */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: tokens.textMuted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>
          Education
        </div>
        {p.education?.map((e, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "flex-start", gap: 12,
            padding: "12px 0", borderBottom: i < p.education.length - 1 ? `1px solid ${tokens.border}` : "none",
          }}>
            <span style={{ fontSize: 20 }}>🎓</span>
            <div>
              <div style={{ fontWeight: 600, color: tokens.navy, fontSize: 14 }}>{e.college_university}</div>
              <div style={{ fontSize: 13, color: tokens.textSec }}>{e.stream}</div>
              <div style={{ fontSize: 12, color: tokens.textMuted, marginTop: 2 }}>{e.date}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: tokens.textMuted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>
          Skills
        </div>
        <div>
          {p.skills?.map(s => <Tag key={s} label={s} />)}
        </div>
      </div>

      {/* Publications */}
      {p.publication?.length > 0 && (
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: tokens.textMuted, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>
            Publications
          </div>
          {p.publication.map((pub, i) => (
            <div key={i} style={{
              padding: "10px 14px", borderRadius: 8,
              background: `${tokens.accent}08`, border: `1px solid ${tokens.accent}20`,
              marginBottom: 8,
            }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: tokens.navy }}>{pub.title}</div>
              <div style={{ fontSize: 12, color: tokens.textSec, marginTop: 2 }}>
                {pub.conference_journal} · {pub.date}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

// ── Section: Experience ───────────────────────────────────────────────────

function ExperienceSection({ experience }) {
  return (
    <Card>
      <SectionHeader icon="💼" title="Work Experience" />
      {experience?.map((e, i) => (
        <div key={i} style={{
          paddingBottom: 20, marginBottom: 20,
          borderBottom: i < experience.length - 1 ? `1px solid ${tokens.border}` : "none",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: tokens.navy }}>{e.role}</div>
              <div style={{ fontSize: 13, color: tokens.accent, fontWeight: 500 }}>{e.employer}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: tokens.textMuted }}>{e.date}</div>
              <div style={{ fontSize: 12, color: tokens.textSec, marginTop: 2 }}>
                {e.years_of_experience}y experience
              </div>
            </div>
          </div>
          <p style={{ fontSize: 13, color: tokens.textSec, margin: "10px 0 10px", lineHeight: 1.6 }}>
            {e.description}
          </p>
          <div>{e.skill_used?.map(s => <Tag key={s} label={s} color={tokens.navyLight} />)}</div>
        </div>
      ))}
    </Card>
  );
}

// ── Section: Job Titles ───────────────────────────────────────────────────

function JobTitles({ titles }) {
  return (
    <Card>
      <SectionHeader icon="🎯" title="Recommended Job Titles" subtitle="Best-fit roles based on your profile" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {titles?.map((t, i) => (
          <div key={i} style={{
            padding: "10px 20px", borderRadius: 30,
            background: i === 0
              ? `linear-gradient(135deg, ${tokens.accent}, ${tokens.navyLight})`
              : tokens.bg,
            color: i === 0 ? "#FFF" : tokens.navy,
            fontWeight: 600, fontSize: 14,
            border: i !== 0 ? `1px solid ${tokens.border}` : "none",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            {i === 0 && <span>⭐</span>}
            {t}
          </div>
        ))}
      </div>
    </Card>
  );
}

// ── Section: Job Matches ──────────────────────────────────────────────────

function JobMatches({ jobSuggestion, jobDescriptions }) {
  const jobs = jobSuggestion?.Jobs || [];
  return (
    <Card>
      <SectionHeader icon="📋" title="Job Matches" subtitle="Ranked by how well they fit your profile" />
      {jobs.map((job, i) => {
        const jd = jobDescriptions?.find(j => j.job_title === job.job_title) || {};
        const canApply = job.matching_score >= 65;
        return (
          <div key={i} style={{
            padding: "18px 20px", borderRadius: 10,
            border: `1px solid ${canApply ? tokens.success + "40" : tokens.border}`,
            background: canApply ? `${tokens.success}06` : tokens.bg,
            marginBottom: 14,
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <ScoreBadge score={job.matching_score} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 6 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: tokens.navy }}>{job.job_title}</div>
                    <div style={{ fontSize: 13, color: tokens.textSec }}>{job.employer}</div>
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    {canApply
                      ? <Pill label="✅ Apply Now" variant="apply" />
                      : <Pill label="⏳ Needs work" variant="warn" />
                    }
                    {jd.apply_link && (
                      <a href={jd.apply_link} target="_blank" rel="noreferrer" style={{
                        padding: "4px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600,
                        background: tokens.accent, color: "#FFF", textDecoration: "none",
                      }}>
                        Apply →
                      </a>
                    )}
                  </div>
                </div>

                {/* Job details */}
                <div style={{ display: "flex", gap: 16, marginTop: 10, flexWrap: "wrap" }}>
                  {jd.experience_needed && (
                    <span style={{ fontSize: 12, color: tokens.textSec }}>
                      🕐 {jd.experience_needed}
                    </span>
                  )}
                  {jd.expertise_level && (
                    <span style={{ fontSize: 12, color: tokens.textSec }}>
                      📊 {jd.expertise_level}
                    </span>
                  )}
                  {jd.preferred_degree && (
                    <span style={{ fontSize: 12, color: tokens.textSec }}>
                      🎓 {jd.preferred_degree}
                    </span>
                  )}
                </div>

                {/* Missing skills */}
                {job.missing_skills?.length > 0 && (
                  <div style={{ marginTop: 12 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: tokens.danger, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 }}>
                      Skill Gaps
                    </div>
                    <div>
                      {job.missing_skills.slice(0, 8).map(s => <Tag key={s} label={s} color={tokens.danger} />)}
                      {job.missing_skills.length > 8 && (
                        <Tag label={`+${job.missing_skills.length - 8} more`} color={tokens.textMuted} />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </Card>
  );
}

// ── Section: Gap Analysis ─────────────────────────────────────────────────

function GapAnalysis({ jobDescriptions, parsedData }) {
  const candidateSkills = new Set((parsedData?.skills || []).map(s => s.toLowerCase()));

  // Aggregate all required skills across JDs with frequency
  const skillFreq = {};
  jobDescriptions?.forEach(jd => {
    [...(jd.skill_set_needed || []), ...(jd.tools_needed || [])].forEach(s => {
      skillFreq[s] = (skillFreq[s] || 0) + 1;
    });
  });

  const gaps = Object.entries(skillFreq)
    .filter(([skill]) => !candidateSkills.has(skill.toLowerCase()))
    .sort((a, b) => b[1] - a[1]);

  const have = Object.entries(skillFreq)
    .filter(([skill]) => candidateSkills.has(skill.toLowerCase()))
    .sort((a, b) => b[1] - a[1]);

  return (
    <Card>
      <SectionHeader icon="📊" title="Gap Analysis" subtitle="Skills required by target jobs vs what you have" />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* You have */}
        <div style={{ padding: "16px", background: `${tokens.success}08`, borderRadius: 10, border: `1px solid ${tokens.success}20` }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: tokens.success, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10 }}>
            ✅ You Have ({have.length})
          </div>
          {have.slice(0, 10).map(([skill, freq]) => (
            <div key={skill} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: tokens.navy }}>{skill}</span>
              <span style={{ fontSize: 11, color: tokens.textMuted }}>{freq}/{jobDescriptions?.length} jobs</span>
            </div>
          ))}
        </div>

        {/* You lack */}
        <div style={{ padding: "16px", background: `${tokens.danger}08`, borderRadius: 10, border: `1px solid ${tokens.danger}20` }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: tokens.danger, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10 }}>
            ❌ You Need ({gaps.length})
          </div>
          {gaps.slice(0, 10).map(([skill, freq]) => (
            <div key={skill} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: tokens.navy }}>{skill}</span>
              <span style={{
                fontSize: 11, padding: "1px 6px", borderRadius: 10,
                background: freq === jobDescriptions?.length ? `${tokens.danger}20` : `${tokens.warn}20`,
                color: freq === jobDescriptions?.length ? tokens.danger : tokens.warn,
              }}>
                {freq}/{jobDescriptions?.length} jobs
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ── Section: Projects ─────────────────────────────────────────────────────

function ProjectsSection({ projects }) {
  return (
    <Card>
      <SectionHeader icon="🚀" title="Projects" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
        {projects?.map((p, i) => (
          <div key={i} style={{
            padding: "16px", borderRadius: 10,
            border: `1px solid ${tokens.border}`,
            background: tokens.bg,
          }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: tokens.navy, marginBottom: 6 }}>
              {p.project_title}
            </div>
            <p style={{ fontSize: 12, color: tokens.textSec, margin: "0 0 10px", lineHeight: 1.5 }}>
              {p.description}
            </p>
            <div>{p.skill_used?.map(s => <Tag key={s} label={s} color={tokens.navyLight} />)}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ── Section: Referrals ────────────────────────────────────────────────────

function ReferralSection({ referrals }) {
  if (!referrals || referrals.length === 0) {
    return (
      <Card>
        <SectionHeader icon="🤝" title="Referral Contacts" />
        <div style={{
          textAlign: "center", padding: "32px 20px",
          color: tokens.textMuted, fontSize: 14,
        }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🔍</div>
          No referral contacts found yet. The referral agent searches LinkedIn for alumni and ex-colleagues at your target companies.
        </div>
      </Card>
    );
  }
  return (
    <Card>
      <SectionHeader icon="🤝" title="Referral Contacts" subtitle="People to reach out to at your target companies" />
      {referrals.map((r, i) => (
        <div key={i} style={{
          padding: "16px", borderRadius: 10, border: `1px solid ${tokens.border}`,
          marginBottom: 12, background: tokens.bg,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: tokens.navy }}>{r.name}</div>
              <div style={{ fontSize: 13, color: tokens.textSec }}>{r.company} · {r.role}</div>
            </div>
            {r.linkedin_url && (
              <a href={r.linkedin_url} target="_blank" rel="noreferrer" style={{
                padding: "6px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600,
                background: "#0077B5", color: "#FFF", textDecoration: "none",
              }}>
                View on LinkedIn
              </a>
            )}
          </div>
          {r.referral_message && (
            <div style={{
              marginTop: 12, padding: "12px 14px", borderRadius: 8,
              background: tokens.surface, border: `1px solid ${tokens.border}`,
              fontSize: 13, color: tokens.textSec, lineHeight: 1.6,
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: tokens.textMuted, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 }}>
                Suggested message
              </div>
              {r.referral_message}
            </div>
          )}
        </div>
      ))}
    </Card>
  );
}

// ── Results dashboard ─────────────────────────────────────────────────────

function ResultsDashboard({ data, onReset }) {
  const [activeTab, setActiveTab] = useState("profile");
  const parsed   = data.parsed_data;
  const pipeline = data.data;

  const tabs = [
    { id: "profile",    label: "Profile",     icon: "👤" },
    { id: "experience", label: "Experience",  icon: "💼" },
    { id: "projects",   label: "Projects",    icon: "🚀" },
    { id: "titles",     label: "Job Titles",  icon: "🎯" },
    { id: "matches",    label: "Job Matches", icon: "📋" },
    { id: "gaps",       label: "Gap Analysis",icon: "📊" },
    { id: "referrals",  label: "Referrals",   icon: "🤝" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: tokens.bg }}>
      {/* Top nav */}
      <div style={{
        background: tokens.navy, padding: "0 24px",
        boxShadow: "0 2px 12px rgba(11,31,58,0.2)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{
          maxWidth: 960, margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          height: 56,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🎯</span>
            <span style={{ color: "#FFF", fontWeight: 700, fontSize: 16 }}>CareerGraph</span>
            <span style={{
              marginLeft: 8, padding: "2px 10px", borderRadius: 20,
              background: `${tokens.accent}30`, color: tokens.accentSoft,
              fontSize: 12, fontWeight: 500,
            }}>
              {parsed?.name}
            </span>
          </div>
          <button onClick={onReset} style={{
            padding: "6px 16px", borderRadius: 8, border: `1px solid ${tokens.navyLight}`,
            background: "transparent", color: tokens.accentSoft, fontSize: 13,
            cursor: "pointer", fontWeight: 500,
          }}>
            ↑ New Resume
          </button>
        </div>

        {/* Tabs */}
        <div style={{
          maxWidth: 960, margin: "0 auto",
          display: "flex", gap: 2, overflowX: "auto",
          paddingBottom: 1,
        }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: "10px 16px", border: "none", cursor: "pointer",
              background: "transparent", fontSize: 13, fontWeight: 500,
              whiteSpace: "nowrap",
              color: activeTab === tab.id ? "#FFF" : tokens.textMuted,
              borderBottom: activeTab === tab.id ? `2px solid ${tokens.accent}` : "2px solid transparent",
              transition: "all 0.15s",
            }}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "28px 20px" }}>
        {activeTab === "profile"    && <UserProfile data={data} />}
        {activeTab === "experience" && <ExperienceSection experience={parsed?.experience} />}
        {activeTab === "projects"   && <ProjectsSection projects={parsed?.projects} />}
        {activeTab === "titles"     && <JobTitles titles={pipeline?.suggested_title} />}
        {activeTab === "matches"    && (
          <JobMatches
            jobSuggestion={pipeline?.job_suggestion}
            jobDescriptions={pipeline?.job_descriptions}
          />
        )}
        {activeTab === "gaps"       && (
          <GapAnalysis
            jobDescriptions={pipeline?.job_descriptions}
            parsedData={parsed}
          />
        )}
        {activeTab === "referrals"  && <ReferralSection referrals={pipeline?.referral_connections} />}
      </div>
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────

export default function App() {
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  if (result) {
    return <ResultsDashboard data={result} onReset={() => setResult(null)} />;
  }

  return (
    <UploadScreen
      onResult={setResult}
      loading={loading}
      setLoading={setLoading}
      error={error}
      setError={setError}
    />
  );
}
