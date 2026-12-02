import { expect, open, test } from "nsh/test";

// The model picker on a desktop: `Menu` is an anchored popup whose providers
// open a submenu beside them (not the phone's bottom sheet). The items sit
// directly in the menu's own scroll — a second `Scroll` around them shadows
// their hit areas on macOS, so the rows paint but hear no presses. These steps
// drive the cascade as a pointer does: open, hover a provider, choose a model.

test("desktop: the model menu cascades and a model row chooses", async () => {
  const app = await open("../fixtures/chat-models.tsx", { width: 1200, height: 800, platform: "macos" });
  await app.waitFor("id:model-picker");
  await app.press("id:model-picker");
  await app.waitFor("id:model-provider-bailian");
  // Hover opens the provider's submenu beside its row.
  await app.hover("id:model-provider-bailian");
  await app.waitFor("id:model-bailian-qwen3.8-plus");
  await app.hover("id:model-bailian-qwen3.8-plus");
  expect(app.shows("id:model-bailian-qwen3.8-plus")).toBe(true);
  await app.press("id:model-bailian-qwen3.8-plus");
  await app.waitUntil(() => app.texts().includes("qwen3.8-plus"), { timeout: 5000 });
  expect(app.shows("id:model-provider-bailian")).toBe(false);
});