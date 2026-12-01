import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('uranus-in-1st-house');

export default function Page() {
  return <PlacementPage slug="uranus-in-1st-house" />;
}
