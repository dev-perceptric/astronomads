import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('neptune-square-north-node');

export default function Page() {
  return <AspectPage slug="neptune-square-north-node" />;
}
