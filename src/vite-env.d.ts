/// <reference types="vite/client" />

declare module 'virtual:portfolio-assets' {
  export interface PortfolioDetectedAssets {
    hasHeadshot: boolean;
    headshotPath: string | null;
    hasResumePdf: boolean;
    resumePdfPath: string;
  }
  const assets: PortfolioDetectedAssets;
  export default assets;
}
