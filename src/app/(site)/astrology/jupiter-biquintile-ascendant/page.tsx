import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('jupiter-biquintile-ascendant');

export default function Page() {
  return <AspectPage slug="jupiter-biquintile-ascendant" />;
}
