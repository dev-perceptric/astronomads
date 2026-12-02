import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('synastry-venus-quintile-jupiter');

export default function Page() {
  return <AspectPage slug="synastry-venus-quintile-jupiter" />;
}
