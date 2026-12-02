import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('jupiter-biquintile-pluto');

export default function Page() {
  return <AspectPage slug="jupiter-biquintile-pluto" />;
}
