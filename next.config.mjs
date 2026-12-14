import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    // `next dev` and `next build` get separate output folders, so running a
    // production build while the dev server is up can't delete files the dev
    // server is using (that caused the ENOENT build-manifest errors).
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  };
}
