import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('sagittarius-midheaven');

export default function Page() {
  return <PlacementPage slug="sagittarius-midheaven" />;
}
