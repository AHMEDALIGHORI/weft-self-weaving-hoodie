import React from 'react';

export default function HoodieStillPreview({ yarn, className = '' }) {
  return (
    <img
      src={`/media/images/${yarn.stillPath}`}
      alt={`${yarn.name} woven tartan hoodie`}
      className={className}
      loading="lazy"
    />
  );
}
