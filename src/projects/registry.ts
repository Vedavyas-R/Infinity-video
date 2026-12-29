import type { StudioProjectConfig } from "../studio/types";
import { secretWarsProject } from "./secretWarsProject";

/**
 * Active project mounted in the Infinity Video remote Studio viewer.
 * Set to `null` (and delete the project folder + public media) when a project
 * is completed and archived to Google Drive so GitHub Pages stays clean.
 */
export const ACTIVE_PROJECT: StudioProjectConfig | null = secretWarsProject;
