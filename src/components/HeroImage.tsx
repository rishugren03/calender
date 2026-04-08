'use client';

import React from 'react';
import { Season } from '@/types';
import { HERO_IMAGES, MONTH_HERO_IMAGES } from '@/utils/themes';

interface HeroImageProps {
  season: Season;
  monthIndex: number;
  monthName: string;
  year: number;
}

export default function HeroImage({ season, monthIndex, monthName, year }: HeroImageProps) {
  const imageSrc = MONTH_HERO_IMAGES[monthIndex] || HERO_IMAGES[season];
  
  return (
    <div className="hero-image-container">
      <div className="hero-image-wrapper">
        <img
          src={imageSrc}
          alt={`${monthName} ${year} landscape`}
          className="hero-image"
        />
        <div className="hero-overlay">
          <svg className="hero-wave" viewBox="0 0 1200 200" preserveAspectRatio="none">
            <path d="M0,200 L0,120 Q300,20 600,100 Q900,180 1200,80 L1200,200 Z" fill="var(--color-accent)" opacity="0.85" />
            <path d="M0,200 L0,150 Q350,60 700,130 Q1000,190 1200,110 L1200,200 Z" fill="var(--color-accent-dark)" opacity="0.6" />
          </svg>
        </div>
        <div className="hero-text">
          <span className="hero-year">{year}</span>
          <span className="hero-month">{monthName.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}
