// src/components/ReferralSection.js

import { motion } from "framer-motion";
import {
  Users,
  MessageSquare,
  Building2,
  User,
} from "lucide-react";

import AnimatedCard from "./AnimatedCard";
import { theme } from "../styles/theme";

function ReferralCard({
  referral,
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
        }}
      >
        {/* Header */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                background:
                  theme.colors.accentLight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <User
                size={24}
                color={theme.colors.accent}
              />
            </div>

            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: 18,
                  fontWeight: 700,
                  color: theme.colors.primary,
                }}
              >
                {referral.name}
              </h3>

              {referral.role && (
                <div
                  style={{
                    marginTop: 6,
                    color:
                      theme.colors.secondary,
                    fontSize: 14,
                  }}
                >
                  {referral.role}
                </div>
              )}

              {referral.company && (
                <div
                  style={{
                    marginTop: 6,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    color:
                      theme.colors.muted,
                    fontSize: 13,
                  }}
                >
                  <Building2 size={14} />
                  {referral.company}
                </div>
              )}
            </div>
          </div>

          {referral.linkedin_url && (
            <a
              href={referral.linkedin_url}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                textDecoration: "none",
                padding: "10px 14px",
                borderRadius: 12,
                background: "#0077B5",
                color: "#fff",
                fontWeight: 600,
                fontSize: 13,
                height: "fit-content",
              }}
            >
              <span style={{ fontSize: 16 }}>🔗</span>
              LinkedIn
            </a>
          )}
        </div>

        {/* Message */}

        {referral.referral_message && (
          <div
            style={{
              marginTop: 18,
              padding: 16,
              borderRadius: 14,
              background:
                theme.colors.background,
              border: `1px solid ${theme.colors.border}`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 10,
                color: theme.colors.primary,
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              <MessageSquare size={16} />
              Suggested Outreach Message
            </div>

            <p
              style={{
                margin: 0,
                lineHeight: 1.7,
                color: theme.colors.secondary,
                fontSize: 14,
              }}
            >
              {referral.referral_message}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ReferralSection({
  referrals = [],
}) {
  if (!referrals?.length) {
    return (
      <AnimatedCard hover={false}>
        <div
          style={{
            textAlign: "center",
            padding: "40px 20px",
          }}
        >
          <Users
            size={48}
            color={theme.colors.muted}
          />

          <h2
            style={{
              marginTop: 16,
              marginBottom: 8,
              color: theme.colors.primary,
            }}
          >
            Referral Opportunities
          </h2>

          <p
            style={{
              margin: 0,
              color: theme.colors.secondary,
              maxWidth: 500,
              marginInline: "auto",
              lineHeight: 1.7,
            }}
          >
            No referral connections were found
            in the current response.
          </p>
        </div>
      </AnimatedCard>
    );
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
        <Users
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
            Referral Opportunities
          </h2>

          <p
            style={{
              marginTop: 6,
              marginBottom: 0,
              color: theme.colors.secondary,
              fontSize: 14,
            }}
          >
            Potential connections identified
            for referral outreach.
          </p>
        </div>
      </div>

      {/* Referral Cards */}

      <div
        style={{
          display: "grid",
          gap: 16,
        }}
      >
        {referrals.map(
          (referral, index) => (
            <ReferralCard
              key={index}
              referral={referral}
              index={index}
            />
          )
        )}
      </div>
    </AnimatedCard>
  );
}