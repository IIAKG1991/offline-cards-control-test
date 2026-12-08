import {defineConfig} from '@playwright/test';
import {root} from './scripts/revision.mjs';
const url='http://127.0.0.1:4173';
export default defineConfig({testDir:'tests',testMatch:'*.spec.mjs',use:{baseURL:url},webServer:{command:'node scripts/serve-artifact.mjs',env:{ARTIFACT_DIR:root+'/site'},url,reuseExistingServer:false}});
