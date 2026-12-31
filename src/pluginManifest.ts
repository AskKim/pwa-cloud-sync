/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the PWA Cloud App-Folder Sync Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pwa-cloud-sync`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pwa-cloud-sync',
  version: '0.1.0-alpha.2',
  moduleId: 'cloud-sync',
  kind: 'panel',
  title: 'PWA Cloud App-Folder Sync Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@askkim/offline-pwa-engine/engine/binaryEncoding',
    '@askkim/offline-pwa-engine/engine/bridge/nativeOAuth',
    '@askkim/offline-pwa-engine/engine/primitives/genericSync',
    '@askkim/offline-pwa-engine/engine/primitives/localDate',
    '@askkim/offline-pwa-engine/engine/primitives/sanitization',
    '@askkim/offline-pwa-engine/engine/storage/browserProbes',
    '@askkim/offline-pwa-engine/engine/storage/crossTabSync',
    '@askkim/offline-pwa-engine/engine/storage/lifecycleCoordinator',
  ]),
  sourceFileCount: 12,
  sourceFiles: Object.freeze([
    'src/app/ports/cloudAppFolderSync.ts',
    'src/components/CloudAppFolderSyncPanel.tsx',
    'src/domain/cloudAppFolderSync.ts',
    'src/domain/syncContracts.ts',
    'src/hooks/workspaceStore/useCloudSyncActions.ts',
    'src/storage/cloudAppFolderSync.ts',
    'src/storage/cloudAppFolderSync/httpHelpers.ts',
    'src/storage/cloudAppFolderSync/runner.ts',
    'src/storage/cloudAppFolderSync/shared.ts',
    'src/storage/cloudAppFolderSync/transports.ts',
    'src/storage/cloudAppFolderSyncClientState.ts',
    'src/storage/cloudSyncHostDefaults.ts',
  ]),
});
