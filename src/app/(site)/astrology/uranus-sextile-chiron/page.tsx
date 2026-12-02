import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('uranus-sextile-chiron');

export default function Page() {
  return <AspectPage slug="uranus-sextile-chiron" />;
}
