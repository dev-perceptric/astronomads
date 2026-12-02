import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('synastry-saturn-biquintile-ascendant');

export default function Page() {
  return <AspectPage slug="synastry-saturn-biquintile-ascendant" />;
}
