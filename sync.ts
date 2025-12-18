import type { SyncedOptionsGlobal } from './src/sync/syncTypes';

const __legendStateSyncLogKey = '__legend_state_sync_loaded__';
const __legendStateGlobal = globalThis as unknown as Record<string, unknown>;
if (!__legendStateGlobal[__legendStateSyncLogKey]) {
    __legendStateGlobal[__legendStateSyncLogKey] = true;
    // Shows up in Metro logs / device logs when the app loads `@legendapp/state/sync`
    console.log('[legend-state] @legendapp/state/sync loaded');
}

export { configureObservableSync } from './src/sync/configureObservableSync';
export * from './src/sync/persistTypes';
export * from './src/sync/syncHelpers';
export { mapSyncPlugins, onChangeRemote, syncObservable, getAllSyncStates } from './src/sync/syncObservable';
export * from './src/sync/syncTypes';
export { synced } from './src/sync/synced';
export * from './src/sync/configureSynced';
export { createRevertChanges } from './src/sync/revertChanges';

import { waitForSet } from './src/sync/waitForSet';
import { observableSyncConfiguration } from './src/sync/configureObservableSync';
import { runWithRetry } from './src/sync/retry';
export const internal: {
    observableSyncConfiguration: SyncedOptionsGlobal;
    waitForSet: typeof waitForSet;
    runWithRetry: typeof runWithRetry;
} = {
    observableSyncConfiguration,
    waitForSet,
    runWithRetry,
};
