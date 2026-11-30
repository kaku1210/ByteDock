import "~/index.css";

import { EnvironmentId } from "@t3tools/contracts";
import { AsyncResult } from "effect/reactivity";
import { describe, expect, it, vi } from "vite-plus/test";
import { page, userEvent } from "vite-plus/test/browser";

import { render } from "../../../test/render";
import { LegacyMigrationPanel, type LegacyScanPayload } from "./LegacyMigrationPanel";

const mockRunInvoke = vi.fn();

vi.mock("../../state/use-atom-command", () => ({
  useAtomCommand: () => mockRunInvoke,
}));

const SAMPLE_SCAN: LegacyScanPayload = {
  targetStateDir: "C:\\Users\\test\\.bytedock\\userdata",
  hasImportReceipt: false,
  sources: [
    {
      brand: "t3-plus",
      baseDir: "C:\\Users\\test\\.t3-plus",
      userdataDir: "C:\\Users\\test\\.t3-plus\\userdata",
      exists: true,
      schemaCompatible: true,
      projectCount: 12,
      threadCount: 48,
      categories: [
        {
          category: "settings",
          available: true,
          fileCount: 3,
          totalBytes: 4096,
          detail: "settings.json",
        },
        {
          category: "keybindings",
          available: true,
          fileCount: 1,
          totalBytes: 1024,
          detail: "keybindings.json",
        },
        {
          category: "themes",
          available: false,
          fileCount: 0,
          totalBytes: 0,
          detail: "themes/",
        },
        {
          category: "stateDb",
          available: true,
          fileCount: 1,
          totalBytes: 10_000_000,
          detail: "statev2.sqlite (12 projects, 48 threads)",
        },
        {
          category: "attachments",
          available: true,
          fileCount: 5,
          totalBytes: 2_000_000,
          detail: "attachments/",
        },
        {
          category: "usageDb",
          available: true,
          fileCount: 1,
          totalBytes: 5_000_000,
          detail: "usage-estimates.sqlite",
        },
        {
          category: "secrets",
          available: true,
          fileCount: 2,
          totalBytes: 512,
          detail: "secrets/",
        },
        {
          category: "providerAuth",
          available: true,
          fileCount: 3,
          totalBytes: 2048,
          detail: "2 Antigravity accounts · 1 Codex account",
        },
        {
          category: "acpRuntime",
          available: true,
          fileCount: 3,
          totalBytes: 243_374_205,
          detail: "Antigravity ACP v1.5.17 (win32-x64)",
        },
      ],
      excludedTelemetryItems: ["clerk", "anonymous-id"],
    },
  ],
};

describe("LegacyMigrationPanel one-click flow", () => {
  it("auto-scans, selects all available categories including providerAuth and acpRuntime, syncs Defender exclusions with legacy removal, and relaunches in one click", async () => {
    mockRunInvoke.mockReset();
    const relaunchApp = vi.fn().mockResolvedValue(true);
    const applyDefender = vi.fn().mockResolvedValue({
      supported: true,
      realTimeProtectionEnabled: false,
      verificationSource: "live",
      allExcluded: true,
      entries: [],
      manualCommand: null,
      promptDismissed: false,
      lastVerifiedAt: "2026-11-30T00:00:00.000Z",
    });
    const originalBridge = window.desktopBridge;
    Object.defineProperty(window, "desktopBridge", {
      configurable: true,
      writable: true,
      value: {
        relaunchApp,
        windowsDefenderExclusions: {
          apply: applyDefender,
        },
      },
    });

    try {
      mockRunInvoke.mockImplementation(
        async (req: { readonly input: { readonly method: string } }) => {
          if (req.input.method === "scan") {
            return AsyncResult.success({ result: SAMPLE_SCAN });
          }
          return AsyncResult.success({
            result: {
              sourceBrand: "t3-plus",
              targetStateDir: SAMPLE_SCAN.targetStateDir,
              restartRequired: true,
              outcomes: [
                {
                  category: "stateDb",
                  status: "staged-for-restart",
                  filesCopied: 1,
                  bytesCopied: 10_000_000,
                },
                {
                  category: "usageDb",
                  status: "staged-for-restart",
                  filesCopied: 1,
                  bytesCopied: 5_000_000,
                },
                {
                  category: "acpRuntime",
                  status: "imported",
                  filesCopied: 3,
                  bytesCopied: 243_374_205,
                },
              ],
            },
          });
        },
      );

      await using _screen = await render(
        <LegacyMigrationPanel environmentId={EnvironmentId.make("env-local")} mode="panel" />,
      );

      await expect.element(page.getByText(/Antigravity ACP v1\.5\.17/)).toBeVisible();
      const migrateBtn = page.getByRole("button", { name: /One-Click Migrate & Restart/i });
      await expect.element(migrateBtn).toBeEnabled();

      await userEvent.click(migrateBtn);

      expect(mockRunInvoke).toHaveBeenCalledWith(
        expect.objectContaining({
          input: expect.objectContaining({
            pluginId: "builtin.legacy-importer",
            method: "import",
            payload: expect.objectContaining({
              sourceBaseDir: "C:\\Users\\test\\.t3-plus",
              overwrite: true,
              deferLockedStateDb: true,
              categories: expect.arrayContaining([
                "settings",
                "keybindings",
                "stateDb",
                "attachments",
                "usageDb",
                "secrets",
                "providerAuth",
                "acpRuntime",
              ]),
            }),
          }),
        }),
      );
      expect(applyDefender).toHaveBeenCalledWith({ removeLegacyExclusions: true });
      expect(relaunchApp).toHaveBeenCalledWith("legacy-t3-migration");
    } finally {
      Object.defineProperty(window, "desktopBridge", {
        configurable: true,
        writable: true,
        value: originalBridge,
      });
    }
  });
});
