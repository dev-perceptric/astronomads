import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('neptune-in-8th-house');

export default function Page() {
  return <PlacementPage slug="neptune-in-8th-house" />;
}
