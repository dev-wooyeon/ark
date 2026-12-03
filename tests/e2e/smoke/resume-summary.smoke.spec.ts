import { expect, test } from '@playwright/test';

test('@smoke 이력서는 회사와 프로젝트, 성과, 회고 순서로 읽을 수 있어요', async ({
  page,
}) => {
  await page.goto('/resume');
  await expect(page.getByRole('heading', { name: '박은우' })).toBeVisible();
  const navigation = page.getByLabel('Ark 주요 탐색');
  for (const link of await navigation.getByRole('link').all()) {
    await expect(link).toHaveCSS('font-size', '16px');
  }
  for (const project of await page
    .locator('.ark-resume-projects article')
    .all()) {
    await expect(project.getByRole('listitem')).toHaveCount(3);
    await expect(project).toHaveCSS('font-size', '14px');
  }
  await expect(
    page.getByRole('link', { name: '회고' }).first()
  ).toHaveAttribute('href', '/blog/payment-system-design');
});

test('스크롤해도 이력서의 모든 항목은 선명하게 유지돼요', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/resume');
  const first = page.locator('article.ark-resume-project').first();
  await expect(first).toHaveCSS('opacity', '1');
  await page
    .getByRole('heading', { name: '기술', exact: true })
    .scrollIntoViewIfNeeded();
  for (const item of await page.locator('.ark-resume-project').all()) {
    await expect(item).toHaveCSS('opacity', '1');
  }
});
