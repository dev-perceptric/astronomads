import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('uranus-square-ascendant');

export default function Page() {
  return <AspectPage slug="uranus-square-ascendant" />;
}
