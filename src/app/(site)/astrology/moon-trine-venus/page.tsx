import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('moon-trine-venus');

export default function Page() {
  return <AspectPage slug="moon-trine-venus" />;
}
