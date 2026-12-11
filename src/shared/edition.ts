import React, { createContext, useContext } from 'react';
import { Theme } from '../core/theme';
import type { SeasonLook } from './season';

export type EditionId = 'catholic' | 'muslim';

export type Edition = {
  id: EditionId;
  name: string;              // store name
  tagline: string;
  theme: Theme;
  welcome: string;           // onboarding line
  greeting: (d: Date) => string;
  practiceTab: string;
  HeroArt: React.ComponentType<{ size?: number }>;
  CornerArt: React.ComponentType<{ size?: number }>;
  seasons: Record<string, SeasonLook>;
  seasonKey: (d: Date) => string;
  standardSeason: string;
  /** Seasons a user can switch on or off in Me (off by default). */
  optionalSeasons?: { key: string; label: string; sub: string }[];
  Today: React.ComponentType;
  Practice: React.ComponentType;
  /** item ids that count toward "kept the day" */
  coreItems: string[];
  keptRule: (doneIds: string[]) => boolean;
  circle: { members: { name: string; checkedIn: boolean; note?: string }[]; intentions: { who: string; text: string; prayed: number }[]; checkInLabel: string; intentionWord: string };
  seasonalProgram: string;   // paid seasonal program name
};

export const EditionCtx = createContext<Edition>(null as any);
export const useEdition = () => useContext(EditionCtx);
