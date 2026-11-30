import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Assets must be requested from /studio/static/..., not /static/... (the site is served at the root)
  project: { basePath: '/studio' },
});
