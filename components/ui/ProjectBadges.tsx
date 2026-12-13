interface ProjectBadgesProps {
  badges?: string[];
  compact?: boolean;
  marginBottom?: string;
}

/** Renders brutalist status pills (e.g., Free to Use, Open Source) on project views. */
export function ProjectBadges({
  badges,
  compact = false,
  marginBottom = "0.75rem",
}: ProjectBadgesProps) {
  if (!badges || badges.length === 0) return null;

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: compact ? "6px" : "8px",
        marginBottom,
      }}
    >
      {badges.map((badge) => (
        <span
          key={badge}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: compact ? "0.56rem" : "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            padding: compact ? "2px 7px" : "4px 10px",
            border: "1px solid #d4500a",
            color: "#d4500a",
            background: "rgba(212, 80, 10, 0.08)",
          }}
        >
          {badge}
        </span>
      ))}
    </div>
  );
}
