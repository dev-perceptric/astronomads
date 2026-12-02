import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('neptune-conjunct-north-node');

export default function Page() {
  return <AspectPage slug="neptune-conjunct-north-node" />;
}
