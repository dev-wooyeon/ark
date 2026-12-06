import { expect, test } from '@playwright/test';

const reviewPath = '/blog/2026-year-in-review';

test.describe('서버 HTML로 글 읽기', () => {
  test.use({ javaScriptEnabled: false });

  test('목록에서 키보드로 회고 본문에 들어간다', async ({ page, isMobile }) => {
    await page.goto('/archive');
    const post = page.getByRole('link', { name: /2026년 회고/ });
    await expect(post).toBeVisible();
    // Playwright considers fully transparent elements visible.
    const painted = await post.evaluate((link) => {
      for (let el: Element | null = link; el; el = el.parentElement) {
        if (getComputedStyle(el).opacity === '0') return false;
      }
      return true;
    });
    expect(painted).toBe(true);
    await post.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(reviewPath + '$'));
    await expect(
      page.getByRole('main').locator('.prose p').first()
    ).toContainText('미나미는 백화요란을 썼고');
    const toc = page.getByRole('navigation', { name: '이 글의 목차' });
    if (isMobile) {
      await expect(page.locator('.prose p').first()).toBeInViewport();
      await toc.locator('summary').press('Enter');
    }
    await expect(
      toc.getByRole('link', { name: 'SDK가 왜 필요해요?' })
    ).toHaveCount(1);
  });
});

test('회고의 도입과 목차를 키보드로 읽는다', async ({ page, isMobile }) => {
  await page.goto(reviewPath);
  const toc = page.getByRole('navigation', { name: '이 글의 목차' });
  const link = toc.getByRole('link', { name: 'SDK가 왜 필요해요?' });
  if (isMobile) {
    await expect(page.locator('.prose p').first()).toBeInViewport();
    await expect(link).toBeHidden();
    await toc.locator('summary').focus();
    await page.keyboard.press('Enter');
  }
  await expect(link).toBeVisible();
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(
    page.getByRole('heading', { name: 'SDK가 왜 필요해요?' })
  ).toBeInViewport();
});

test('좁은 화면에서 글자를 두 배로 키워도 긴 링크가 줄바꿈된다', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, '모바일 독서 회귀');
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/blog/review-2025');
  await page.addStyleTag({ content: 'html { font-size: 200% !important }' });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('명시한 공유 사진과 기존 글의 제목 카드가 세 채널에서 일치한다', async ({
  page,
  request,
}) => {
  for (const [slug, path] of [
    ['2026-year-in-review', '/assets/posts/2026-year-in-review/thumbnail.jpg'],
    ['review-2025', '/api/og'],
  ]) {
    await page.goto('/blog/' + slug);
    const og = await page
      .locator('meta[property="og:image"]')
      .getAttribute('content');
    expect(og).toBeTruthy();
    const url = new URL(og!);
    expect(url.pathname).toBe(path);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
      'content',
      url.href
    );
    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const article = jsonLd
      .map((json) => JSON.parse(json))
      .find((entry) => entry['@type'] === 'BlogPosting');
    expect(article.image).toEqual([url.href]);
    const response = await request.get(url.pathname + url.search);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^image\//);
  }
});
