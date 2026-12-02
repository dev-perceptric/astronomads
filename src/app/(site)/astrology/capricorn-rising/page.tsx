import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('capricorn-rising');

export default function Page() {
  return <PlacementPage slug="capricorn-rising" />;
}
