/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Safe browser defaults for logging, storage status, and device checks used by cloud sync.
 * PART 2 — FOR AI / DEVELOPERS: Self-contained defaults replacing host-app imports inside `@askkim/pwa-cloud-sync`.
 */

import type { DeviceCapabilityTierNumber, StorageProtectionStatus } from '../domain/syncContracts';

let clockSkewMs = 0;

export function isLoopbackOAuthRedirectUri(uri: string): boolean {
  try {
    const parsed = new URL(uri);
    return (
      parsed.hostname === '127.0.0.1' ||
      parsed.hostname === 'localhost' ||
      parsed.hostname === '[::1]'
    );
  } catch {
    return false;
  }
}

export function webOAuthRedirectPath(pathname: string): string {
  const base = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return base;
}

export function scopeStorageKey(key: string): string {
  return key;
}

export function logDiagnosticEvent(
  _category: string,
  _message: string,
  _meta?: Record<string, unknown>
): void {
  // No-op default; host apps can wire their own logger.
}

export function emitAsyncErrorToast(_message: string, _err?: unknown): void {
  // No-op default; host apps can wire their own toast emitter.
}

export function detectCurrentDeviceCapability(): { tier: DeviceCapabilityTierNumber } {
  return { tier: 3 };
}

export async function checkStorageStatus(): Promise<StorageProtectionStatus> {
  if (typeof navigator !== 'undefined' && navigator.storage?.estimate) {
    try {
      const est = await navigator.storage.estimate();
      const usageBytes = est.usage ?? 0;
      const quotaBytes = est.quota ?? 0;
      const percentUsed = quotaBytes > 0 ? (usageBytes / quotaBytes) * 100 : 0;
      return {
        supported: true,
        usageBytes,
        quotaBytes,
        percentUsed,
        isTight: percentUsed >= 80,
      };
    } catch {
      // Fall through to unsupported shape.
    }
  }
  return { supported: false, usageBytes: 0, quotaBytes: 0, percentUsed: 0 };
}

export function getEffectiveOnlineStatus(): { isEffectivelyOnline: boolean } {
  return {
    isEffectivelyOnline: typeof navigator === 'undefined' ? true : navigator.onLine !== false,
  };
}

export function getAdjustedNowIsoUtc(): string {
  return new Date(Date.now() + clockSkewMs).toISOString();
}

export function recordAcceptedResponseDateSkew(dateHeader: string | null | undefined): void {
  if (!dateHeader) return;
  const serverMs = Date.parse(dateHeader);
  if (!Number.isFinite(serverMs)) return;
  clockSkewMs = serverMs - Date.now();
}

export function isQuotaExceededError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const e = err as { name?: string; code?: number };
  return e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED' || e.code === 22 || e.code === 1014;
}

export function clearStorageFullKnown(): void {
  // No-op default.
}

export function reportStorageWriteFailure(_err?: unknown): void {
  // No-op default.
}
