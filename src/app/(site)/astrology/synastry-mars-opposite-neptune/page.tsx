import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('synastry-mars-opposite-neptune');

export default function Page() {
  return <AspectPage slug="synastry-mars-opposite-neptune" />;
}
