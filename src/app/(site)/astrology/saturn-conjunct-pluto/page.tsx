import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('saturn-conjunct-pluto');

export default function Page() {
  return <AspectPage slug="saturn-conjunct-pluto" />;
}
