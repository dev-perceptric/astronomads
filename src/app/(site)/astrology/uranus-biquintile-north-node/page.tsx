import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('uranus-biquintile-north-node');

export default function Page() {
  return <AspectPage slug="uranus-biquintile-north-node" />;
}
