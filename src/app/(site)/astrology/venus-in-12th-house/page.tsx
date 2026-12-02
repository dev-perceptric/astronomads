import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('venus-in-12th-house');

export default function Page() {
  return <PlacementPage slug="venus-in-12th-house" />;
}
