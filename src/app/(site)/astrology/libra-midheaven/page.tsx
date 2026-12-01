import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('libra-midheaven');

export default function Page() {
  return <PlacementPage slug="libra-midheaven" />;
}
