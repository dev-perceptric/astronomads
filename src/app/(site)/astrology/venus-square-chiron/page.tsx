import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('venus-square-chiron');

export default function Page() {
  return <AspectPage slug="venus-square-chiron" />;
}
