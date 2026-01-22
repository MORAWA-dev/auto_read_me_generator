
export interface FileContent {
  name: string;
  path: string;
  content: string;
}

export enum ReadmeStyle {
  PROFESSIONAL = 'Professional',
  MINIMAL = 'Minimal',
  ACADEMIC = 'Academic',
  FUN = 'Playful',
}

export interface GenerationConfig {
  style: ReadmeStyle;
  includeBadges: boolean;
  includeLicense: boolean;
  projectName?: string;
}
