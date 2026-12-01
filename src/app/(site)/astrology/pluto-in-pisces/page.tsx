import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = placementMetadata('pluto-in-pisces');

export default function Page() {
  return <PlacementPage slug="pluto-in-pisces" />;
}
