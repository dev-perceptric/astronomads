import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('saturn-square-uranus');

export default function Page() {
  return <AspectPage slug="saturn-square-uranus" />;
}
