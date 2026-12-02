import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('lilith-in-cancer');

export default function Page() {
  return <PlacementPage slug="lilith-in-cancer" />;
}
