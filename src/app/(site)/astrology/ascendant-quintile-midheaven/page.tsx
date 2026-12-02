import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('ascendant-quintile-midheaven');

export default function Page() {
  return <AspectPage slug="ascendant-quintile-midheaven" />;
}
