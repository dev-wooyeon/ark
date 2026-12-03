import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ResumePage from './ResumePage';

describe('ResumePage', () => {
  it('renders the company and project summary with core role and contact information', () => {
    render(<ResumePage />);
    for (const project of screen.getAllByRole('article')) {
      expect(within(project).getAllByRole('listitem')).toHaveLength(3);
    }

    expect(
      screen.getByRole('heading', { level: 1, name: '박은우' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('백엔드 엔지니어 · 데이터 플랫폼', { exact: true })
    ).toBeVisible();
    expect(screen.getAllByText('데이터 플랫폼')).toHaveLength(1);
    expect(screen.getByRole('link', { name: 'une@kakao.com' })).toHaveAttribute(
      'href',
      'mailto:une@kakao.com'
    );
    expect(
      screen.getByText('Connectivity Platform', { exact: true })
    ).toBeVisible();
    expect(screen.getByText('PG Platform Team', { exact: true })).toBeVisible();
    expect(screen.queryByRole('link', { name: '@9.81park' })).toBeNull();
    expect(screen.getByRole('heading', { name: '디에스엠' })).toBeVisible();
    expect(screen.getByText('모노리스 사업부', { exact: true })).toBeVisible();
    expect(screen.getByRole('heading', { name: '엑심베이' })).toBeVisible();
    expect(
      screen.getByRole('heading', { name: '개인 프로젝트' })
    ).toBeVisible();
    expect(
      screen.queryByRole('heading', { name: '데이터 분석 자동화' })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'IoT 플랫폼 재설계' })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: '실시간 CTR 집계 파이프라인' })
    ).toBeVisible();
    expect(
      screen.getByText('MySQL · Kafka · Flink · ClickHouse')
    ).toBeVisible();
    expect(screen.queryByText('MySQL · Kafka · Athena')).toBeNull();
    expect(screen.getAllByRole('link', { name: '회고' })).toHaveLength(3);
    expect(screen.getByRole('link', { name: '서비스' })).toHaveAttribute(
      'href',
      'https://ddibu-chakchak.vercel.app'
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/dev-wooyeon/skills'
    );
    expect(
      screen.getByText('레거시 서버 12대를 종료해 월 $3,600 유지비 제거')
    ).toBeVisible();
    expect(screen.getByRole('link', { name: '구축기' })).toHaveAttribute(
      'href',
      '/blog/ctr-pipeline'
    );
    expect(screen.getByRole('link', { name: '성능개선기' })).toHaveAttribute(
      'href',
      '/blog/macbook-air-m1-life'
    );
  });

  it('omits long-form history while retaining readable project context', () => {
    render(<ResumePage />);

    expect(screen.queryByRole('heading', { name: 'Selected Work' })).toBeNull();
    expect(screen.queryByRole('heading', { name: 'Education' })).toBeNull();
    expect(
      screen.queryByText('해동검도 4단과 세계대회 본선을 준비하며')
    ).toBeNull();
  });
});
