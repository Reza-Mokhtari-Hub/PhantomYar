import React from 'react';
import { getNormalizedMatchSegments } from '@/src/utils/persian';

interface HighlightTextProps {
  text: string;
  query: string;
}

export const HighlightText: React.FC<HighlightTextProps> = ({ text, query }) => {
  const segments = getNormalizedMatchSegments(text, query);
  if (segments.length === 0) return <>{text}</>;

  return (
    <>
      {segments.map((seg, idx) =>
        seg.highlighted ? (
          <mark
            key={idx}
            className="rounded px-0.5 bg-teal-100 dark:bg-teal-900/70 text-teal-950 dark:text-teal-100"
          >
            {seg.text}
          </mark>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
};
