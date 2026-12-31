/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: The shared imports for the optional cloud app-folder sync parts: cloud backup helpers, sign-in state, storage status and connectivity checks.
 * PART 2 — FOR AI / DEVELOPERS:
 *
 * Re-export barrel for the cloud app-folder sync concern modules: domain `cloudAppFolderSync` helpers, `cloudAppFolderSyncClientState`, storage protection, local sync channels and related app services. The Android wrapper redirect URI `'org.askkim.wrapper.oauth:/oauth2redirect'` lives in `../cloudAppFolderSyncClientState.ts`.
 */

export {
  buildCloudRollingBackupEnvelope,
  buildRollingCloudBackupFileName,
  classifyCloudHttpResponse,
  type CloudDeltaChunkBundle,
  type CloudHttpClassification,
  type CloudQuotaCircuitBreakerState,
  type CloudRemoteFileEntry,
  type CloudSyncPersistedState,
  type CloudSyncProvider,
  isCloudDeltaChunkFileName,
  isRollingCloudBackupFileName,
  MAX_PERSISTED_UPLOADED_OP_IDS,
  planIncrementalCloudDeltaChunks,
  selectRollingCloudBackupsToPrune,
  shouldRunAutomatedCloudSync,
  tripCloudQuotaCircuitBreaker,
} from '../../domain/cloudAppFolderSync';
export type { NativeOAuthRedirectResult } from '@askkim/offline-pwa-engine/engine/bridge/nativeOAuth';
export { MAX_DELTA_JSON_BYTES } from '@askkim/offline-pwa-engine/engine/primitives/sanitization';
export { nowEpochMs } from '@askkim/offline-pwa-engine/engine/primitives/localDate';
export { isDocumentHidden } from '@askkim/offline-pwa-engine/engine/storage/lifecycleCoordinator';
export { withCrossTabLock } from '@askkim/offline-pwa-engine/engine/storage/crossTabSync';
export { getSafeSessionStorage } from '@askkim/offline-pwa-engine/engine/storage/browserProbes';

/** Android wrapper redirect URI `'org.askkim.wrapper.oauth:/oauth2redirect'` lives in ../cloudAppFolderSyncClientState.ts. */
export {
  isValidSyncOperation,
  utf8ByteLength,
  type DeviceCapabilityTierNumber,
  type StorageProtectionStatus,
  type SyncOperation,
  type WorkspaceSnapshot,
} from '../../domain/syncContracts';
export {
  checkStorageStatus,
  detectCurrentDeviceCapability,
  emitAsyncErrorToast,
  getAdjustedNowIsoUtc,
  getEffectiveOnlineStatus,
  logDiagnosticEvent,
  recordAcceptedResponseDateSkew,
  scopeStorageKey,
} from '../cloudSyncHostDefaults';
export {
  CLOUD_OAUTH_STATE_PREFIX,
  CLOUD_PKCE_PENDING_SS_KEY,
  clearCloudSyncMemoryToken,
  getCloudSyncClientState,
  getCloudSyncMemoryToken,
  hasCloudSyncMemoryToken,
  readPersistedCloudSyncState,
  rememberSeenRemoteChunkName,
  resolveCloudOAuthRedirectUri,
  seenRemoteChunkNamesByProvider,
  setCloudSyncMemoryToken,
  updatePersistedCloudSyncSettings,
  writePersistedCloudSyncState,
  type CloudSyncClientState,
} from '../cloudAppFolderSyncClientState';
