import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('sun-in-6th-house');

export default function Page() {
  return <PlacementPage slug="sun-in-6th-house" />;
}
