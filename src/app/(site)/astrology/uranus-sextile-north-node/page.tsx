import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('uranus-sextile-north-node');

export default function Page() {
  return <AspectPage slug="uranus-sextile-north-node" />;
}
