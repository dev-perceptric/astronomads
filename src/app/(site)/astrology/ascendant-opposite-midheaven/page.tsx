import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('ascendant-opposite-midheaven');

export default function Page() {
  return <AspectPage slug="ascendant-opposite-midheaven" />;
}
