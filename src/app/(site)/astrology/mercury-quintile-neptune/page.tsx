import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('mercury-quintile-neptune');

export default function Page() {
  return <AspectPage slug="mercury-quintile-neptune" />;
}
