import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('mercury-conjunct-chiron');

export default function Page() {
  return <AspectPage slug="mercury-conjunct-chiron" />;
}
