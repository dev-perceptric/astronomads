import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('jupiter-sextile-uranus');

export default function Page() {
  return <AspectPage slug="jupiter-sextile-uranus" />;
}
