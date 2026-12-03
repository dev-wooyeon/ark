'use client';

import { RouteError } from '@/ui';

interface BlogErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: BlogErrorProps) {
  return (
    <RouteError
      title="블로그 목록을 불러오지 못했습니다"
      description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
      onRetry={reset}
    />
  );
}
