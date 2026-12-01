import PlacementPage, { placementMetadata } from '../_placement/PlacementPage';

// Built once at deploy time; the checker and dates update in the browser.
export const dynamic = 'force-static';
export const metadata = placementMetadata('moon-in-sagittarius');

export default function Page() {
  return <PlacementPage slug="moon-in-sagittarius" />;
}
