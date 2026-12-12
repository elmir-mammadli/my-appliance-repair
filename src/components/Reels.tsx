import ReelsViewer from '@/components/ReelsViewer';
import { BUSINESS, PROFILES } from '@/lib/business';
import { reelCoverPath, reelVideoPath, reels } from '@/lib/reels';

function jsonLd(data: object): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

/** Home page case-study video row. Renders nothing until src/lib/reels.ts lists at least one reel. */
export default function Reels() {
  if (reels.length === 0) return null;

  // Google requires a thumbnail and an upload date for video results, so only
  // reels that have both are described.
  const videoSchema = reels
    .filter((reel) => reel.hasCover && reel.published)
    .map((reel) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: reel.title,
      description: reel.caption,
      thumbnailUrl: `${BUSINESS.url}${reelCoverPath(reel)}`,
      contentUrl: `${BUSINESS.url}${reelVideoPath(reel)}`,
      uploadDate: reel.published,
      ...(reel.seconds ? { duration: `PT${reel.seconds}S` } : {}),
    }));

  return (
    <section className="py-20 lg:py-28 bg-blue-50" aria-labelledby="reels-heading">
      {videoSchema.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(videoSchema) }}
        />
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2
              id="reels-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-950"
            >
              Real repairs, start to finish
            </h2>
          </div>
          <p className="text-slate-500 max-w-md text-base">
            Real service calls from Connecticut homes: the symptom, what we found, and the fix,
            each in under a minute. Tap one to watch.{' '}
            <a
              href={PROFILES.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline"
            >
              Follow us on Instagram
            </a>{' '}
            for the next one.
          </p>
        </div>

        <ReelsViewer reels={reels} />
      </div>
    </section>
  );
}
