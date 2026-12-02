import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('moon-opposite-pluto');

export default function Page() {
  return <AspectPage slug="moon-opposite-pluto" />;
}
