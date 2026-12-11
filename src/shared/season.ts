import { createContext, useContext } from 'react';

/** A season's look. Each edition has a standard look plus seasonal ones. */
export type SeasonLook = { key: string; name: string; note: string; primary: string; primarySoft: string; tint: string; ink: string };
export const SeasonCtx = createContext<SeasonLook>(null as any);
export const useSeason = () => useContext(SeasonCtx);
