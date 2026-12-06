import { PostCard } from '../PostCard';
import { EmptyState } from '@/ui';
import type { FeedData } from '@/blog/model/types';

interface PostListProps {
  posts: FeedData[];
  layout?: 'archive' | 'grid' | 'list';
}

const layoutClassNames = {
  archive: 'flex flex-col gap-2',
  grid: 'grid gap-6 md:grid-cols-2',
  list: 'flex flex-col gap-4',
} satisfies Record<NonNullable<PostListProps['layout']>, string>;

export default function PostList({ posts, layout = 'grid' }: PostListProps) {
  if (posts.length === 0) {
    return (
      <EmptyState
        icon={<span className="tossface">📝</span>}
        title="아직 작성된 글이 없어요"
        description="곧 새로운 글로 찾아뵐게요"
      />
    );
  }

  const variant = layout === 'grid' ? 'default' : layout;

  return (
    <ul role="list" className={`m-0 list-none p-0 ${layoutClassNames[layout]}`}>
      {posts.map((post) => (
        <li
          key={post.slug}
          className={layout === 'grid' ? 'm-0 h-full' : 'm-0'}
        >
          <PostCard post={post} variant={variant} />
        </li>
      ))}
    </ul>
  );
}

export type { PostListProps };
