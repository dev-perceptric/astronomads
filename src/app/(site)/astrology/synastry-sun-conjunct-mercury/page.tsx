import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('synastry-sun-conjunct-mercury');

export default function Page() {
  return <AspectPage slug="synastry-sun-conjunct-mercury" />;
}
