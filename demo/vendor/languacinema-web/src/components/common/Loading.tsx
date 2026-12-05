'use client';

import React from 'react';
import { Spinner } from '@/components/ui/Spinner';

export const Loading: React.FC<{ label?: string }> = ({ label }) => (
  <div className="flex min-h-[200px] items-center justify-center">
    <Spinner label={label} />
  </div>
);
