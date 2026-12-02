import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('synastry-sun-square-mercury');

export default function Page() {
  return <AspectPage slug="synastry-sun-square-mercury" />;
}
