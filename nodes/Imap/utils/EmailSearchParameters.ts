import { SearchObject } from "imapflow";
import { IExecuteFunctions, INodeProperties } from "n8n-workflow";

/**
 * Flat, AI-friendly search parameters for "Email > Get Many".
 *
 * Design rules (see issue #4):
 * - No nested collections — every filter is a top-level field, so an AI Agent
 *   ($fromAI) can fill it reliably.
 * - "Not specified = filter off". For yes/no states we use a 3-way option with
 *   an "Any" default (a plain boolean could never express "don't care").
 * - All active conditions are combined with AND.
 */
export const emailSearchParameters: INodeProperties[] = [
  {
    displayName: "Read Status",
    name: "readStatus",
    type: "options",
    default: "any",
    description: "Filter by read/unread state. 'Any' applies no filter.",
    options: [
      { name: "Any", value: "any", description: "Do not filter by read state" },
      { name: "Unread Only", value: "unread", description: "Only unseen emails" },
      { name: "Read Only", value: "read", description: "Only seen (read) emails" },
    ],
  },
  {
    displayName: "Flagged Status",
    name: "flaggedStatus",
    type: "options",
    default: "any",
    description: "Filter by the flagged/starred state. 'Any' applies no filter.",
    options: [
      { name: "Any", value: "any", description: "Do not filter by flagged state" },
      { name: "Flagged Only", value: "flagged", description: "Only flagged (starred) emails" },
      { name: "Unflagged Only", value: "unflagged", description: "Only emails without the flag" },
    ],
  },
  {
    displayName: "From Contains",
    name: "fromContains",
    type: "string",
    default: "",
    placeholder: "boss@example.com",
    description: "Only emails whose sender (From) contains this text. Empty = no filter.",
  },
  {
    displayName: "Recipient (To) Contains",
    name: "toContains",
    type: "string",
    default: "",
    placeholder: "me@example.com",
    description: "Only emails whose recipient (To) contains this text. Empty = no filter.",
  },
  {
    displayName: "Subject Contains",
    name: "subjectContains",
    type: "string",
    default: "",
    placeholder: "invoice",
    description: "Only emails whose subject contains this text. Empty = no filter.",
  },
  {
    displayName: "Body Text Contains",
    name: "textContains",
    type: "string",
    default: "",
    placeholder: "order confirmation",
    description: "Only emails whose body contains this text. Empty = no filter. Note: some IMAP servers do not support server-side body search.",
  },
  {
    displayName: "Since (On or After)",
    name: "since",
    type: "dateTime",
    default: "",
    description: "Only emails received on or after this date/time. Empty = no filter.",
  },
  {
    displayName: "Before",
    name: "before",
    type: "dateTime",
    default: "",
    description: "Only emails received strictly before this date/time. Empty = no filter.",
  },
];

/** Read the flat search fields and build an imapflow SearchObject (AND of all set conditions). */
export function getEmailSearchParametersFromNode(context: IExecuteFunctions, itemIndex: number): SearchObject {
  const searchObject: SearchObject = {};

  const readStatus = context.getNodeParameter('readStatus', itemIndex, 'any') as string;
  if (readStatus === 'unread') {
    searchObject.seen = false;
  } else if (readStatus === 'read') {
    searchObject.seen = true;
  }

  const flaggedStatus = context.getNodeParameter('flaggedStatus', itemIndex, 'any') as string;
  if (flaggedStatus === 'flagged') {
    searchObject.flagged = true;
  } else if (flaggedStatus === 'unflagged') {
    searchObject.flagged = false;
  }

  const fromContains = String(context.getNodeParameter('fromContains', itemIndex, '') ?? '').trim();
  if (fromContains) {
    searchObject.from = fromContains;
  }

  const toContains = String(context.getNodeParameter('toContains', itemIndex, '') ?? '').trim();
  if (toContains) {
    searchObject.to = toContains;
  }

  const subjectContains = String(context.getNodeParameter('subjectContains', itemIndex, '') ?? '').trim();
  if (subjectContains) {
    searchObject.subject = subjectContains;
  }

  const textContains = String(context.getNodeParameter('textContains', itemIndex, '') ?? '').trim();
  if (textContains) {
    searchObject.body = textContains;
  }

  const since = String(context.getNodeParameter('since', itemIndex, '') ?? '').trim();
  if (since) {
    searchObject.since = new Date(since);
  }

  const before = String(context.getNodeParameter('before', itemIndex, '') ?? '').trim();
  if (before) {
    searchObject.before = new Date(before);
  }

  return searchObject;
}
