import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('synastry-mercury-biquintile-jupiter');

export default function Page() {
  return <AspectPage slug="synastry-mercury-biquintile-jupiter" />;
}
