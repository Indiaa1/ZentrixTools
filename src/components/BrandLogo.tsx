import React from 'react';
import { Activity, Calendar, GraduationCap, Landmark, Percent } from 'lucide-react';
import { CategoryInfo } from '../data/categories';

export function ZentrixLogoMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#1D4ED8" />
      <rect
        x="6"
        y="6"
        width="52"
        height="52"
        rx="10"
        stroke="#93C5FD"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M18 19H46L24 45H46"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="17" y="42" width="6" height="6" rx="1.5" fill="#93C5FD" />
      <rect x="41" y="16" width="6" height="6" rx="1.5" fill="#93C5FD" />
    </svg>
  );
}

export function CategoryIcon({
  iconKey,
  className = 'w-4 h-4',
}: {
  iconKey: CategoryInfo['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'percent':
      return <Percent className={className} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={className} aria-hidden="true" />;
  }
}
