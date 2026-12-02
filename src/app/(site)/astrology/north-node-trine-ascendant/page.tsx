import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('north-node-trine-ascendant');

export default function Page() {
  return <AspectPage slug="north-node-trine-ascendant" />;
}
