// PREVIEW shim for the app's course-player/ui.tsx: everything is the app's own, except RichText,
// which also accepts an already-rendered node. Proposed localized fields (see
// ../proposed-screens/localize.tsx) arrive as nodes: English text plus a separate support-language
// block. Plain strings render exactly as in the app. vite.config.ts routes the app's imports of
// course-player/ui here; 'course-player-ui-original' is the real file.
import React from 'react';
import { RichText as AppRichText } from 'course-player-ui-original';

export * from 'course-player-ui-original';

export const RichText: React.FC<{ text: string | React.ReactNode; className?: string }> = ({ text, className }) =>
  typeof text === 'string' || text == null ? <AppRichText text={(text as string) ?? ''} className={className} /> : <span className={className}>{text}</span>;
