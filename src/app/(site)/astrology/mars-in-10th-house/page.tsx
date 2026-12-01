import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('mars-in-10th-house');

export default function Page() {
  return <PlacementPage slug="mars-in-10th-house" />;
}
