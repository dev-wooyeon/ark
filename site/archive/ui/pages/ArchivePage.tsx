import { getSortedFeedData } from '@/blog/services/post-repository';
import { PostList } from '@/blog/ui/components';

export default function ArchivePage() {
  return (
    <main>
      <section aria-labelledby="archive-title" className="pt-3">
        <h1 id="archive-title" className="sr-only">
          글 아카이브
        </h1>
        <PostList posts={getSortedFeedData()} layout="archive" />
      </section>
    </main>
  );
}
