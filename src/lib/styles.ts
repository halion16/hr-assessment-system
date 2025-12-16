// lib/styles.ts - Design System Enterprise
export const colors = {
  primary: "#0066CC",
  primaryHover: "#0052A3",
  secondary: "#64748B",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",

  background: "#F8FAFC",
  surface: "#FFFFFF",
  border: "#E2E8F0",
  borderLight: "#F1F5F9",

  text: {
    primary: "#0F172A",
    secondary: "#475569",
    tertiary: "#94A3B8",
  },

  status: {
    ASSUMI: "#10B981",
    RISERVA: "#F59E0B",
    NO: "#EF4444",
  },

  traffic: {
    green: "#10B981",
    yellow: "#F59E0B",
    red: "#EF4444",
  }
};

export const shadows = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
};

export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
};

export const borderRadius = {
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  full: "9999px",
};

export const typography = {
  h1: {
    fontSize: "32px",
    fontWeight: "700",
    lineHeight: "1.2",
    letterSpacing: "-0.02em",
  },
  h2: {
    fontSize: "24px",
    fontWeight: "600",
    lineHeight: "1.3",
    letterSpacing: "-0.01em",
  },
  h3: {
    fontSize: "20px",
    fontWeight: "600",
    lineHeight: "1.4",
  },
  body: {
    fontSize: "16px",
    fontWeight: "400",
    lineHeight: "1.6",
  },
  small: {
    fontSize: "14px",
    fontWeight: "400",
    lineHeight: "1.5",
  },
  label: {
    fontSize: "14px",
    fontWeight: "500",
    lineHeight: "1.4",
  },
};

// Componenti riutilizzabili
export const buttonStyles = {
  base: {
    padding: "12px 24px",
    borderRadius: borderRadius.md,
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
    border: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  primary: {
    backgroundColor: colors.primary,
    color: "#FFFFFF",
  },
  secondary: {
    backgroundColor: colors.surface,
    color: colors.text.primary,
    border: `1px solid ${colors.border}`,
  },
  disabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
};

export const cardStyles = {
  base: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    border: `1px solid ${colors.border}`,
    boxShadow: shadows.sm,
  },
};

export const inputStyles = {
  base: {
    padding: "10px 14px",
    fontSize: "16px",
    borderRadius: borderRadius.md,
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.surface,
    color: colors.text.primary,
    width: "100%",
    transition: "all 0.2s ease",
  },
  focus: {
    outline: "none",
    borderColor: colors.primary,
    boxShadow: `0 0 0 3px ${colors.primary}15`,
  },
};
