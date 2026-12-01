import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('moon-in-3rd-house');

export default function Page() {
  return <PlacementPage slug="moon-in-3rd-house" />;
}
