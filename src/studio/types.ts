import type React from "react";

export interface StudioBeatMarker {
  label: string;
  time: string;
  frame: number;
}

export interface StudioClip {
  id: string;
  label: string;
  startFrame: number;
  durationInFrames: number;
  color: string;
  detail?: string;
}

export interface StudioTrack {
  id: string;
  label: string;
  kind: "video" | "audio" | "markers";
  clips: StudioClip[];
}

export interface StudioComposition {
  id: string;
  folder: string;
  badge: string;
  title: string;
  subtitle: string;
  durationInFrames: number;
  fps: number;
  width: number;
  height: number;
  component: React.FC;
  beats: StudioBeatMarker[];
  tracks: StudioTrack[];
}

export interface StudioProjectConfig {
  projectName: string;
  projectSlug: string;
  subtitle: string;
  preloadAssets: string[];
  audioSummary: {
    label: string;
    detail: string;
    levelLabel: string;
    color: string;
  }[];
  compositions: StudioComposition[];
}
