export type ThemeConfig = {
  projectName: string;
  displayName: string;
  domain: string;
  designTemplateId?: string;
  designTemplateName?: string;
  style: string;
  styleDescription?: string;
  colors: Record<string, string>;
  radius: string;
  density: string;
  vector: string;
  vectorFamily?: string;
  illustration?: {
    title: string;
    motifs: string[];
  };
  sidebarVariant: string;
  cardStyle: string;
  layout?: Record<string, string>;
};

export const themeConfig: ThemeConfig = {
  "projectName": "alumni-management-system",
  "displayName": "Alumni Management",
  "domain": "education-alumni",
  "designTemplateId": "education-split-console",
  "designTemplateName": "Alumni Management Split Console",
  "style": "education-major-project",
  "styleDescription": "Alumni Management layout with education-workflow visuals and domain-specific controls.",
  "colors": {
    "primary": "#2563eb",
    "accent": "#f59e0b",
    "background": "#f8fafc",
    "surface": "#ffffff",
    "muted": "#dbeafe",
    "text": "#111827"
  },
  "radius": "10px",
  "density": "comfortable",
  "vector": "education-workflow",
  "vectorFamily": "education-alumni",
  "illustration": {
    "title": "Alumni Management visual",
    "motifs": [
      "Alumni Learners",
      "Alumni Instructors",
      "Alumni Course Batches",
      "Alumni Assessments"
    ]
  },
  "sidebarVariant": "split-console",
  "cardStyle": "insight-panel",
  "layout": {
    "variant": "split-console"
  }
};
