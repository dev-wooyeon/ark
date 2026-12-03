'use client';

import { RouteError } from '@/ui';

interface BlogPostErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: BlogPostErrorProps) {
  return (
    <RouteError
      title="게시글을 표시할 수 없습니다"
      description="문제가 계속되면 블로그 목록에서 다른 글을 열어보세요."
      onRetry={reset}
    />
  );
}
