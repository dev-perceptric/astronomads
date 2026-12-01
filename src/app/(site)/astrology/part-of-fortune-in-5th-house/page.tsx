import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('part-of-fortune-in-5th-house');

export default function Page() {
  return <PlacementPage slug="part-of-fortune-in-5th-house" />;
}
