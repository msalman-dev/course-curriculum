// PREVIEW shim for the app's course-player/ui.tsx: everything is the app's own, except RichText,
// which also accepts an already-rendered node. Proposed localized fields (see
// ../proposed-screens/localize.tsx) arrive as nodes: English text plus a separate support-language
// block. Plain strings render exactly as in the app. vite.config.ts routes the app's imports of
// course-player/ui here; 'course-player-ui-original' is the real file.
//
// LessonImage: the picture when the preview has a file for that image id (LX-04,
// ../proposed-screens/PreviewImage.tsx); otherwise nothing.
import React from 'react';
import type { LcImage } from '@/types/course';
import { RichText as AppRichText } from 'course-player-ui-original';
import { AssetImage, imageAsset } from '../proposed-screens/PreviewImage';

export * from 'course-player-ui-original';

export const RichText: React.FC<{ text: string | React.ReactNode; className?: string }> = ({ text, className }) =>
  typeof text === 'string' || text == null ? <AppRichText text={(text as string) ?? ''} className={className} /> : <span className={className}>{text}</span>;

// PREVIEW (owner decision 29 Nov 2026): a picture without a file collapses (no empty placeholder
// frame). This also changes how the frozen reference lessons look (their JSON is unchanged).
export const LessonImage: React.FC<{ image: LcImage | null | undefined; className?: string }> = ({ image, className }) => {
  const asset = imageAsset(image?.id);
  return image && asset ? <AssetImage image={image} src={asset.src} emoji={asset.emoji} status={asset.status} className={className} /> : null;
};
