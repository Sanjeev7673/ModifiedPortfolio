import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const profileImageAvailable = existsSync(resolve(projectRoot, 'public/images/sanjeev-profile.png'));
const projectPreviewImages = {
  '01': existsSync(resolve(projectRoot, 'public/images/projects/sportiq-preview.webp')),
  '02': existsSync(resolve(projectRoot, 'public/images/projects/localz-preview.webp')),
  '03': existsSync(resolve(projectRoot, 'public/images/projects/medisync-preview.webp')),
  '04': existsSync(resolve(projectRoot, 'public/images/projects/cubemind-preview.webp')),
  '05': existsSync(resolve(projectRoot, 'public/images/projects/traffic-preview.webp')),
  '06': existsSync(resolve(projectRoot, 'public/images/projects/cloudmart-preview.webp')),
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __PROFILE_IMAGE_AVAILABLE__: JSON.stringify(profileImageAvailable),
    __PROJECT_PREVIEW_IMAGES__: JSON.stringify(projectPreviewImages),
  },
});