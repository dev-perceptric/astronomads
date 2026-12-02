import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('jupiter-conjunct-midheaven');

export default function Page() {
  return <AspectPage slug="jupiter-conjunct-midheaven" />;
}
