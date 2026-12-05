import { notFound } from 'next/navigation';

// Unknown paths (and pages of features switched off in this environment) render not-found.tsx.
export default function CatchAll() {
  notFound();
}
