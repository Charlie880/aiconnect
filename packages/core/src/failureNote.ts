// How `McpToolSource` tells the conversation loop that the result it returns is an error, such as an MCP result marked
// `isError`: the loop hands each call a note, and the source marks it. The note travels in the call's options, so a
// source that passes them on, as they are or copied, passes it too. Its key is no part of the package's interface: a
// site's own tool throws. The key is registered, so two copies of the package on one page share it.

import type { ToolCallOptions } from './types.ts';

const FAILURE_NOTE = Symbol.for('@tensorpass/aiconnect.failureNote');

export interface FailureNote {
  failed: boolean;
}

type NotedOptions = ToolCallOptions & { [FAILURE_NOTE]?: FailureNote };

export function withFailureNote(options: ToolCallOptions, note: FailureNote): NotedOptions {
  return { ...options, [FAILURE_NOTE]: note };
}

export function noteFailure(options: NotedOptions): void {
  const note = options[FAILURE_NOTE];
  if (note) {
    note.failed = true;
  }
}
