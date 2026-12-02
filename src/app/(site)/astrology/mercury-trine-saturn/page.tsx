import AspectPage, { aspectMetadata } from '../_aspect/AspectPage';

// Built once at deploy time.
export const dynamic = 'force-static';
export const metadata = aspectMetadata('mercury-trine-saturn');

export default function Page() {
  return <AspectPage slug="mercury-trine-saturn" />;
}
