import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('synastry-mars-biquintile-ascendant');

export default function Page() {
  return <AspectPage slug="synastry-mars-biquintile-ascendant" />;
}
