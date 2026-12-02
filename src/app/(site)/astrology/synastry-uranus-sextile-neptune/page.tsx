import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('synastry-uranus-sextile-neptune');

export default function Page() {
  return <AspectPage slug="synastry-uranus-sextile-neptune" />;
}
