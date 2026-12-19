import type { ComponentType, SVGProps } from 'react';
import {
  CaseSensitiveIcon,
  CropIcon,
  DownloadIcon,
  FilmIcon,
  PaletteIcon,
  ScissorsIcon,
  SparklesIcon,
  SunIcon,
  TypeIcon,
} from './ui/Icons';

/**
 * The editor's tools. Both layouts show the same tools: the desktop as a
 * vertical strip beside the inspector, the phone as a bottom toolbar that opens
 * each tool in a drawer.
 */
export type ToolId =
  | 'media'
  | 'trim'
  | 'characters'
  | 'type'
  | 'tone'
  | 'colour'
  | 'frame'
  | 'effects'
  | 'export';

export interface ToolMeta {
  id: ToolId;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const TOOL_META: Record<ToolId, ToolMeta> = {
  media: { id: 'media', label: 'Media', icon: FilmIcon },
  trim: { id: 'trim', label: 'Trim', icon: ScissorsIcon },
  characters: { id: 'characters', label: 'Chars', icon: CaseSensitiveIcon },
  type: { id: 'type', label: 'Type', icon: TypeIcon },
  tone: { id: 'tone', label: 'Tone', icon: SunIcon },
  colour: { id: 'colour', label: 'Colour', icon: PaletteIcon },
  frame: { id: 'frame', label: 'Frame', icon: CropIcon },
  effects: { id: 'effects', label: 'Effects', icon: SparklesIcon },
  export: { id: 'export', label: 'Export', icon: DownloadIcon },
};

/** Full names for panel headings, where there is room. */
export const TOOL_TITLES: Record<ToolId, string> = {
  media: 'Media',
  trim: 'Trim',
  characters: 'Characters',
  type: 'Type',
  tone: 'Tone',
  colour: 'Colour',
  frame: 'Frame',
  effects: 'Effects',
  export: 'Export',
};

/** Media sits in the desktop top bar and trim on its timeline, so neither needs a tab there. */
export const DESKTOP_TOOLS: ToolId[] = [
  'characters',
  'type',
  'tone',
  'colour',
  'frame',
  'effects',
  'export',
];

/** Export is the phone's top-bar button, as in mobile video editors. */
export const MOBILE_TOOLS: ToolId[] = [
  'media',
  'trim',
  'characters',
  'type',
  'tone',
  'colour',
  'frame',
  'effects',
];
