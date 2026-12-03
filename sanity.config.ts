'use client';

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { apiVersion, dataset, projectId } from './sanity/env';
import { schemaTypes } from './sanity/schemas';

/** Embedded Studio at /studio (noindex). */
export default defineConfig({
  name: 'coconutos',
  title: 'CoconutOS blog',
  basePath: '/studio',
  // A placeholder keeps the Studio bundle building before a project exists.
  projectId: projectId || 'missing',
  dataset,
  apiVersion,
  schema: { types: schemaTypes },
  plugins: [structureTool()],
});
