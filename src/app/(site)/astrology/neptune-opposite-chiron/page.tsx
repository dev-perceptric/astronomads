import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('neptune-opposite-chiron');

export default function Page() {
  return <AspectPage slug="neptune-opposite-chiron" />;
}
