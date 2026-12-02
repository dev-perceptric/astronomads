import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('jupiter-in-7th-house');

export default function Page() {
  return <PlacementPage slug="jupiter-in-7th-house" />;
}
