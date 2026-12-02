import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('moon-quintile-uranus');

export default function Page() {
  return <AspectPage slug="moon-quintile-uranus" />;
}
