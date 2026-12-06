import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getFeedData, getAllFeedSlugs } from '@/blog/services/post-repository';
import {
  getMdxSource,
  parseHeadingsFromMdx,
} from '@/blog/services/markdown-parser';
import { Container } from '@/ui/layout';
import {
  ReadingProgress,
  TableOfContents,
  GiscusComments,
} from '@/blog/ui/components';
import JsonLd from '@/infra/seo/JsonLd';
import { getMDXComponents } from '@/blog/ui/mdx/components';
import type { FeedFrontmatter } from '@/blog/model/types';
import { SITE_AUTHOR, SITE_URL, createSiteUrl } from '@/site/config/site';

const shouldIncludePrivatePreview = process.env.NODE_ENV === 'development';

function createPostUrl(slug: string): string {
  return createSiteUrl(`/blog/${slug}`);
}

function getPostShareImage({
  title,
  date,
  tags,
  shareImage,
}: Pick<FeedFrontmatter, 'title' | 'date' | 'tags' | 'shareImage'>) {
  if (shareImage) {
    return { url: new URL(shareImage.src, SITE_URL).href, alt: shareImage.alt };
  }

  const params = new URLSearchParams({
    title,
    date,
  });

  if (tags && tags.length > 0) {
    params.set('tags', tags.join(','));
  }

  return {
    url: `${createSiteUrl('/api/og')}?${params}`,
    alt: title,
    width: 1200,
    height: 630,
  };
}

export async function generateStaticParams() {
  return getAllFeedSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getFeedData(slug, {
    includePrivate: shouldIncludePrivatePreview,
  });

  if (!post) {
    return { title: '글을 찾을 수 없습니다' };
  }

  const postUrl = createPostUrl(post.slug);
  const shareImage = getPostShareImage(post);
  const modifiedTime = post.updated ?? post.date;

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: postUrl,
      type: 'article',
      publishedTime: post.date,
      modifiedTime,
      authors: [SITE_AUTHOR.name],
      tags: post.tags,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [shareImage],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getFeedData(slug, {
    includePrivate: shouldIncludePrivatePreview,
  });

  if (!post) {
    notFound();
  }

  const mdxSource = getMdxSource(slug);
  const tocItems = mdxSource ? parseHeadingsFromMdx(mdxSource) : [];

  const { Content } = post;
  const formattedDate = new Date(post.date).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const readingTimeLabel = post.readingTime ? `약 ${post.readingTime}분` : null;
  const mdxComponents = getMDXComponents({});
  const postUrl = createPostUrl(post.slug);
  const shareImage = getPostShareImage(post);
  const modifiedTime = post.updated ?? post.date;

  return (
    <main>
      <ReadingProgress />

      <article className="ark-article">
        <Container size="md" className="ark-article-container">
          {/* Header */}
          <header className="ark-article-header">
            <span className="mb-4 inline-block rounded-[var(--radius-selection)] bg-[var(--color-bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)]">
              {post.category}
            </span>
            <h1 className="ark-article-title">{post.title}</h1>
            <div className="ark-article-meta">
              <time dateTime={post.date}>{formattedDate}</time>
              {readingTimeLabel && (
                <>
                  <span className="h-1 w-1 rounded-full bg-[var(--color-divider)]" />
                  <span>{readingTimeLabel}</span>
                </>
              )}
            </div>
          </header>

          <TableOfContents items={tocItems} />

          {/* Content */}
          <div className="prose">
            <Content components={mdxComponents} />
          </div>
        </Container>
      </article>

      {/* Comments */}
      <section className="py-12">
        <Container size="md" className="ark-article-container">
          <GiscusComments slug={slug} />
        </Container>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': postUrl,
          },
          url: postUrl,
          headline: post.title,
          description: post.description,
          author: {
            '@type': 'Person',
            name: SITE_AUTHOR.name,
            url: SITE_AUTHOR.profileUrl,
            sameAs: SITE_AUTHOR.sameAs,
          },
          datePublished: post.date,
          dateModified: modifiedTime,
          image: [shareImage.url],
          keywords: post.tags ?? [],
          inLanguage: 'ko-KR',
          isAccessibleForFree: true,
        }}
      />
    </main>
  );
}
