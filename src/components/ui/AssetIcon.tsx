import React from 'react';

export type AssetName =
  | 'bell'
  | 'book'
  | 'braids'
  | 'bulb'
  | 'calendar'
  | 'cap'
  | 'clock'
  | 'curly'
  | 'dna'
  | 'doc'
  | 'flame'
  | 'flask'
  | 'glasses'
  | 'globe'
  | 'magnet'
  | 'medal'
  | 'microscope'
  | 'notebook'
  | 'pony'
  | 'rider'
  | 'robot'
  | 'ruler'
  | 'star'
  | 'target'
  | 'tf'
  | 'tm'
  | 'trophy'
  | 'winner';

export const AssetIcon: React.FC<{
  name: AssetName;
  alt?: string;
  className?: string;
  eager?: boolean;
}> = ({ name, alt = '', className = 'w-8 h-8 object-contain', eager = false }) => (
  <img
    src={`/assets/${name}.png`}
    alt={alt}
    loading={eager ? 'eager' : 'lazy'}
    decoding="async"
    draggable={false}
    className={className}
  />
);
