export const FESTIVE_ENABLED = true;
export const SEASON_YEAR = 2027;
export const FESTIVE_END_DATE = new Date('2027-01-16T00:00:00+01:00');
export const FESTIVE_CELEBRATE_EVENT = 'dx:celebrate';

export function isFestiveSeasonActive(): boolean {
  return FESTIVE_ENABLED && Date.now() < FESTIVE_END_DATE.getTime();
}
