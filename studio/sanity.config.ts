import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemaTypes';
import { structure } from './structure';

export default defineConfig({
  name: 'default',
  title: 'Boat · Studio',
  // Set these in studio/.env (see .env.example). They are public identifiers, not secrets.
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'missing-project-id',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  // The Studio is served by the website at /studio
  basePath: '/studio',
  plugins: [structureTool({ structure }), visionTool()],
  schema: { types: schemaTypes },
});
