import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('mercury-opposite-uranus');

export default function Page() {
  return <AspectPage slug="mercury-opposite-uranus" />;
}
