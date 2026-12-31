/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Shared, app-agnostic types and helpers for optional cloud app-folder sync.
 * PART 2 — FOR AI / DEVELOPERS: Domain-agnostic contracts aligned with `@askkim/offline-pwa-engine`.
 */

import type { GenericSyncOperation } from '@askkim/offline-pwa-engine/engine/primitives/genericSync';

export type DeviceCapabilityTierNumber = 1 | 2 | 3 | 4;

export type SyncOperation = GenericSyncOperation<string>;

/** Generic workspace snapshot payload supplied by the host application. */
export interface WorkspaceSnapshot {
  settings?: {
    workspaceName?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

/** Minimal storage quota / protection status shape used by cloud sync panels and runners. */
export interface StorageProtectionStatus {
  supported: boolean;
  usageBytes: number;
  quotaBytes: number;
  percentUsed: number;
  isTight?: boolean;
  isPersisted?: boolean;
}

/** Clamps a value to a non-negative integer. */
export function nonNegInt(value: unknown, fallback = 0): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n) || n < 0) return fallback;
  return Math.floor(n);
}

/** Returns current UTC timestamp in ISO-8601 format. */
export function nowIsoUtc(): string {
  return new Date().toISOString();
}

/** Returns UTF-8 byte length of a string without requiring Node `Buffer`. */
export function utf8ByteLength(text: string): number {
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(text).byteLength;
  }
  return unescape(encodeURIComponent(text)).length;
}

/** Minimal domain-agnostic structural check for an incoming sync operation. */
export function isValidSyncOperation(op: unknown): op is SyncOperation {
  if (!op || typeof op !== 'object') return false;
  const r = op as Record<string, unknown>;
  return (
    typeof r.op_id === 'string' &&
    r.op_id.length > 0 &&
    typeof r.entity_type === 'string' &&
    r.entity_type.length > 0 &&
    typeof r.entity_uuid === 'string' &&
    r.entity_uuid.length > 0 &&
    typeof r.device_id === 'string' &&
    r.device_id.length > 0 &&
    typeof r.timestamp === 'string' &&
    r.timestamp.length > 0 &&
    typeof r.logical_counter === 'number' &&
    Number.isFinite(r.logical_counter) &&
    typeof r.field_name === 'string' &&
    r.field_name.length > 0
  );
}
