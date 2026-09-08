import { test, expect } from "@playwright/test";

const COHORT_SLUG = process.env.TEST_COHORT_SLUG || "system-design";
const API_BASE = process.env.API_BASE_URL || "http://localhost:8000";

// Helper: get auth token from browser localStorage
async function getToken(page: import("@playwright/test").Page) {
  await page.goto("/dashboard");
  return page.evaluate(() => localStorage.getItem("auth_token"));
}

async function getCurriculum(
  request: import("@playwright/test").APIRequestContext,
  token: string
) {
  const res = await request.get(`${API_BASE}/api/curriculum/${COHORT_SLUG}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

test.describe("Roadmap — enrolled user", () => {
  test("curriculum page renders the roadmap view via ?view=roadmap", async ({ page }) => {
    await page.goto(`/cohort/${COHORT_SLUG}/curriculum?view=roadmap`);
    await expect(page).not.toHaveURL(/signin/);
    await expect(page.getByText("Learning Journey")).toBeVisible({ timeout: 12000 });
    await expect(page.getByText("Overall Progress")).toBeVisible({ timeout: 8000 });
  });

  test("Roadmap tab switches between the lesson view and the roadmap view", async ({ page }) => {
    await page.goto(`/cohort/${COHORT_SLUG}/curriculum`);
    await expect(page).not.toHaveURL(/signin/);

    await page.getByRole("button", { name: "Roadmap" }).click();
    await expect(page.getByText("Learning Journey")).toBeVisible({ timeout: 12000 });

    await page.getByRole("button", { name: "Course" }).click();
    await expect(page.getByText("Learning Journey")).not.toBeVisible({ timeout: 8000 });
  });

  test("selecting a module then a lesson from the roadmap jumps into that lesson", async ({
    page,
    request,
  }) => {
    const token = await getToken(page);
    const data = await getCurriculum(request, token!);
    const modules = data?.modules ?? [];
    expect(
      modules.length,
      "No modules — run: python manage.py create_test_user"
    ).toBeGreaterThan(0);

    const targetModule =
      modules.find((m: { lessons: unknown[] }) => m.lessons?.length > 0) ?? modules[0];
    const targetLesson = targetModule?.lessons?.[0];
    expect(targetLesson, "Selected module has no lessons").toBeTruthy();

    await page.goto(`/cohort/${COHORT_SLUG}/curriculum?view=roadmap`);
    await expect(page.getByText("Learning Journey")).toBeVisible({ timeout: 12000 });

    // Scope to <main> — the desktop Sidebar also renders module titles as
    // section-toggle buttons, so an unscoped lookup would be ambiguous. The
    // module title also renders twice inside <main> itself (the roadmap node
    // card and the details panel it opens), so don't assert on that heading
    // directly — the subsequent lesson click proves the panel opened.
    const main = page.locator("main");
    await main.getByRole("button", { name: targetModule.title }).first().click();

    await main
      .getByRole("button", { name: targetLesson.title, exact: true })
      .click({ timeout: 8000 });

    // Selecting a lesson switches the page back to the lesson view.
    await expect(page).not.toHaveURL(/signin/);
    await expect(page.getByText("Learning Journey")).not.toBeVisible({ timeout: 10000 });
    await expect(page.locator("body")).not.toBeEmpty();
  });
});

test.describe("Roadmap — unenrolled user", () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test("unauthenticated user is blocked from the roadmap view", async ({ page }) => {
    await page.goto(`/cohort/${COHORT_SLUG}/curriculum?view=roadmap`);
    await expect(page).toHaveURL(/signin|cohort\/[^/]+$/, { timeout: 10000 });
  });
});
