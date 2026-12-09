export type StyleGuide = {
  colors: {
    primary: string;
    secondary: string;
  };
};

export const styleGuide: StyleGuide = {
  colors: {
    primary: "#2563eb",
    secondary: "#7c3aed",
  },
};

type StyleTarget = {
  setProperty(name: string, value: string): void;
};

export function applyStyleGuide(target: StyleTarget, guide: StyleGuide = styleGuide) {
  target.setProperty("--color-primary", guide.colors.primary);
  target.setProperty("--color-secondary", guide.colors.secondary);
}
