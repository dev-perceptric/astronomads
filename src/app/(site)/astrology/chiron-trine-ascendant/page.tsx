import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('chiron-trine-ascendant');

export default function Page() {
  return <AspectPage slug="chiron-trine-ascendant" />;
}
