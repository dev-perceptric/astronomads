import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('sun-in-leo');

export default function Page() {
  return <PlacementPage slug="sun-in-leo" />;
}
