import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('mars-conjunct-north-node');

export default function Page() {
  return <AspectPage slug="mars-conjunct-north-node" />;
}
