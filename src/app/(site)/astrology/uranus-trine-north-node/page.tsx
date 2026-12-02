import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('uranus-trine-north-node');

export default function Page() {
  return <AspectPage slug="uranus-trine-north-node" />;
}
