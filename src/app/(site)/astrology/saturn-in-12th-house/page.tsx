import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('saturn-in-12th-house');

export default function Page() {
  return <PlacementPage slug="saturn-in-12th-house" />;
}
