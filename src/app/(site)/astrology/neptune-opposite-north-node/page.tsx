import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('neptune-opposite-north-node');

export default function Page() {
  return <AspectPage slug="neptune-opposite-north-node" />;
}
