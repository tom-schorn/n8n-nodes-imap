<!-- trunk-ignore-all(markdownlint/MD041) -->

# n8n-nodes-imap-enhanced

<!-- trunk-ignore-begin(markdownlint/MD033) -->
<div align="center">
	<img
		src="https://raw.githubusercontent.com/tom-schorn/n8n-nodes-imap/master/nodes/Imap/node-imap-enhanced-icon.svg"
		alt="IMAP Icon"
		height="50px"
	>
</div>
<!-- trunk-ignore-end(markdownlint/MD033) -->

This is a n8n community node. It lets you use [IMAP](https://en.wikipedia.org/wiki/Internet_Message_Access_Protocol) email servers in your n8n workflows — fetch, search, move, flag and manage emails from any IMAP mailbox.

> [!NOTE]
> This is an actively maintained fork of [callzhang/n8n-nodes-imap](https://github.com/callzhang/n8n-nodes-imap)
> (upstream is no longer maintained). It is **continuously improved** with bug fixes and new
> features, with a focus on making every operation usable as an **AI Agent tool**. Detailed usage
> docs and capabilities live in the
> **[GitHub Wiki](https://github.com/tom-schorn/n8n-nodes-imap/wiki)**. Licensed under MIT.

[Installation](#installation)  
[AI Tools](#ai-tools)  
[Operations](#operations)  
[Features](#features)  
[Credentials](#credentials)  
[Compatibility](#compatibility)  
[Documentation](#documentation)  
[Contributing & Contact](#contributing--contact)  
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

Use `@tom-schorn/n8n-nodes-imap-enhanced` in the n8n community nodes settings to install the stable version. To install the latest in-development build, use `@tom-schorn/n8n-nodes-imap-enhanced@dev`.

NPM: [@tom-schorn/n8n-nodes-imap-enhanced](https://www.npmjs.com/package/@tom-schorn/n8n-nodes-imap-enhanced)

## AI Tools

This node is built to be used as a tool by the [AI Agent](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/tools-agent/). Every operation — reading, searching, moving, flagging and labelling emails — can be called directly by an AI Agent, so you can build assistants that triage your inbox, file messages into the right mailbox, or pull data out of emails in natural language.

> [!NOTE]
> Using community nodes as AI tools is currently **not officially supported** by n8n and may need
> environment changes (e.g. `N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE=true`) to appear in the agent's
> tool list. For background, see [this issue](https://github.com/n8n-io/n8n/issues/12593).

## Operations

The node supports the following resources and operations:

### Mailbox

- Get list of mailboxes (including status information like number of messages) — with limit parameter
- Get status of a mailbox (number of messages, etc.)
- Create a mailbox
- Rename a mailbox
- ~Delete a mailbox~ (disabled due to the danger of accidental data loss and no apparent use case)

### Email

- Get many emails from one or multiple mailboxes — with limit parameter and three content formats (text, markdown, html)
- Get a single email from one or multiple mailboxes, with comprehensive content processing
- Download attachments from an email
- Move an email to another mailbox
- Copy an email into another mailbox
- Set / remove flags on an email (`seen`, `answered`, `flagged`, `deleted`, `draft`) — with custom labels support
- Manage custom labels (add, remove, set custom labels / keywords)
- Create an email draft in a mailbox (use the [`n8n-nodes-eml`](https://www.npmjs.com/package/n8n-nodes-eml) node to build complex emails with attachments)

## Features

### Professional content processing

- **Three content formats** — returns `text`, `markdown` and `html` fields for the email body
- **Professional Markdown** — uses `node-html-markdown` for accurate HTML → Markdown conversion
- **Clean text** — converts HTML to readable plain text with proper formatting
- **Standard fields** — always includes flags / labels and structured envelope data

### Multiple mailbox support

- **Multi-selection** — select several mailboxes at once for a single search
- **All mailboxes** — leave the mailbox selection empty to search every available mailbox
- **Mailbox tracking** — each result includes the source `mailboxPath`

### Custom labels

- **Search by custom labels / keywords**
- **Add, remove or set** custom labels on emails
- **Flexible format** — `labelName:labelValue` (e.g. `Priority:High`)

### Limit parameters

- Control the maximum number of emails and mailboxes returned to prevent excessive data fetching

### Text search limitations & workaround

Some IMAP servers (e.g. Alimail, `imap.qiye.aliyun.com`) don't support text-based searches (`SUBJECT`, `BODY`, `FROM`, `TO`). In that case:

1. Use **Get Many** with an empty mailbox selection (searches all mailboxes)
2. Add a **Filter** node after the IMAP node
3. Filter on fields such as `envelope.subject`, `text`, `html`

```text
{{ $json.envelope.subject.includes("Mary") || $json.text.includes("Mary") }}
```

### Output structure

```json
{
  "seq": 415,
  "uid": 18718,
  "mailboxPath": "INBOX",
  "envelope": {
    "subject": "Email Subject",
    "from": [{ "name": "Sender", "address": "sender@example.com" }],
    "to": [{ "name": "Recipient", "address": "recipient@example.com" }],
    "date": "2025-01-01",
    "messageId": "<message-id>"
  },
  "labels": ["\\Seen"],
  "size": 12345,
  "text": "Plain text content",
  "markdown": "# Header\n\n**Bold** text",
  "html": "<p>HTML content</p>"
}
```

## Credentials

This node currently supports basic authentication (username and password). OAuth2 is not yet supported.

> [!NOTE]
> You can reuse the credentials from the core [n8n IMAP Trigger node](https://docs.n8n.io/integrations/builtin/credentials/imap/) for this node.

## Compatibility

Requires n8n version 1.0.0 or later. Earlier versions may work but are not officially supported or tested.

## Documentation

Full usage docs, recipes and AI-tool examples live in the
**[GitHub Wiki](https://github.com/tom-schorn/n8n-nodes-imap/wiki)**. It grows
alongside the node, so check back as new features land.

See also the [version history](CHANGELOG.md).

## Contributing & Contact

This is a fork that is **actively and continuously improved**. Contributions and ideas are welcome:

- 🐛 **Bugs & feature requests** → open an [issue](https://github.com/tom-schorn/n8n-nodes-imap/issues).
- 💬 **Direct contact** → [tom-schorn.de](https://tom-schorn.de).

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [IMAP protocol overview](https://en.wikipedia.org/wiki/Internet_Message_Access_Protocol)

## License

[MIT](./LICENSE.md)
