import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('neptune-biquintile-chiron');

export default function Page() {
  return <AspectPage slug="neptune-biquintile-chiron" />;
}
