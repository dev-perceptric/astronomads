import type { BirthProfile } from '@/lib/profile';

/** What every report document takes. `b` is the second person on two person reports. `from` is the day the report starts. */
export type DocProps = { a: BirthProfile; b?: BirthProfile; from: Date; full: boolean };
