import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('leo-rising');

export default function Page() {
  return <PlacementPage slug="leo-rising" />;
}
