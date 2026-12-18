<!-- BEGIN GENERATED:logo -->
<div align="center">

<img src=".github/ee-logo.png" alt="Elastic Email" width="96" />
<!-- END GENERATED:logo -->

# Elastic Email TypeScript SDK

<!-- BEGIN GENERATED:header -->
The official TypeScript / JavaScript client library for the [Elastic Email](https://elasticemail.com) REST API v5, built on [axios](https://axios-http.com).

[![npm](https://img.shields.io/npm/v/@elasticemail/elasticemail-client-ts-axios?logo=npm&label=npm&color=CB3837)](https://www.npmjs.com/package/@elasticemail/elasticemail-client-ts-axios)
[![npm downloads](https://img.shields.io/npm/dm/@elasticemail/elasticemail-client-ts-axios?logo=npm&label=downloads&color=CB3837)](https://www.npmjs.com/package/@elasticemail/elasticemail-client-ts-axios)
[![TypeScript](https://img.shields.io/badge/TypeScript-types%20included-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![API](https://img.shields.io/badge/API-v5-0A7BBB)](https://docs.elasticemail.com/docs/api-reference/v5)
[![OpenAPI Generator](https://img.shields.io/badge/generated%20by-OpenAPI%20Generator-6BA539?logo=openapiinitiative&logoColor=white)](https://openapi-generator.tech)
[![MCP](https://img.shields.io/badge/MCP-compatible-5A45FF)](#use-with-ai-agents)
[![License: MIT](https://img.shields.io/github/license/ElasticEmail/elasticemail-ts-axios?color=yellow)](LICENSE)

[![Latest release](https://img.shields.io/github/v/release/ElasticEmail/elasticemail-ts-axios?logo=github&label=release)](https://github.com/ElasticEmail/elasticemail-ts-axios/releases)
[![Last commit](https://img.shields.io/github/last-commit/ElasticEmail/elasticemail-ts-axios?logo=github)](https://github.com/ElasticEmail/elasticemail-ts-axios/commits/master)
[![Open issues](https://img.shields.io/github/issues/ElasticEmail/elasticemail-ts-axios?logo=github)](https://github.com/ElasticEmail/elasticemail-ts-axios/issues)
[![GitHub stars](https://img.shields.io/github/stars/ElasticEmail/elasticemail-ts-axios?style=flat&logo=github)](https://github.com/ElasticEmail/elasticemail-ts-axios/stargazers)

[What it does](#what-it-does) •
[Installation](#installation) •
[Quick start](#quick-start) •
[Examples](#more-examples) •
[API reference](#api-reference) •
[Models](#models) •
[Contributing](#contributing)

</div>

---
<!-- END GENERATED:header -->

<p align="center">
  <img src=".github/quickstart.gif" alt="Sending a transactional email and loading delivery statistics with the Elastic Email TypeScript SDK" width="820" />
</p>

## What it does

Elastic Email sends email for businesses: the receipts, password resets and other messages an app sends one at a time, and the newsletters and campaigns that go out to a whole contact list.

This library lets your own software use Elastic Email without anyone opening the Elastic Email app. It could send an order confirmation the moment someone buys, add every new sign-up to a mailing list, pause a campaign when a product sells out, or put last week's open and click numbers on your company dashboard.

You'll need an Elastic Email account with an API key, and someone comfortable writing TypeScript. If you'd rather have an AI assistant such as Claude do this work, see [Use with AI agents](#use-with-ai-agents). That route needs no programming.

## What you can do

You can send one email or thousands, with your own content or a saved template, and attach files. Every send gets a transaction ID that you can use later to see what happened to it.

Contacts can be added, updated, imported from a CSV file and exported. You can group them into lists, or into segments that follow a rule, such as everyone who opened an email in the last 30 days. Campaigns go out to those lists and segments, and you can schedule them, pause them or split-test versions against each other.

Statistics show how many emails were delivered, opened, clicked or bounced, for the whole account or for one campaign, and the event log has the same detail for each message. Addresses that bounced or unsubscribed go on a suppression list, so you don't email them again by mistake. You can also check that addresses are valid before you send to them.

Elastic Email can tell your software when something happens to a message, such as a delivery, an open or a bounce, by posting it to a web address you choose (a webhook). Email that arrives at your domain can be forwarded or passed to your server too.

Setup is covered as well: verifying your sending domains, managing API keys, and running sub-accounts for clients or teams.

### For TypeScript developers

- **Transactional and bulk email.** Send single messages, bulk campaigns or CSV merge-file sends.
- **Safe retries.** Add an optional `Idempotency-Key` to a send so a retried request never delivers the same email twice.
- **Contacts, lists and segments.** Add, update, import, export and bulk-delete contacts.
- **Campaigns and automations.** Create, update, pause and trigger automations for a contact.
- **Templates, files and attachments.** Manage templates and uploaded files.
- **Domains.** Verify sending domains and check SPF, DKIM, tracking and certificate status.
- **Webhooks and inbound routes.** Receive delivery events, optionally signed with HMAC-SHA256 and sent as JSON, and route incoming mail.
- **Statistics, events and suppressions.** Track delivery, bounces, complaints and unsubscribes.
- **Subaccounts and security.** Manage subaccounts and API keys.
- **Typed and promise-based.** Every request and response has a TypeScript type, and every method returns an axios promise, so it works with `async`/`await` in TypeScript and plain JavaScript.

## How it works

<p align="center">
  <img src=".github/how-it-works.svg" alt="Your app calls the Elastic Email REST API through this SDK, AI agents use the hosted MCP server, and Elastic Email posts message events to your webhook endpoint" width="900" />
</p>

Your program talks to Elastic Email through this library, using an API key. AI assistants such as Claude can do many of the same things through the Elastic Email MCP server. When something happens to a message you sent, Elastic Email can post the news straight to your server as a webhook, or your program can read it from the event log later. Webhooks can be signed, so your server can check they really came from Elastic Email.

## Requirements

| Platform | Version |
| --- | --- |
| Node.js | Current LTS recommended (the SDK uses [axios](https://www.npmjs.com/package/axios) 1.x) |
| TypeScript | Optional. Type definitions ship with the package, no `@types` install needed |
| Browsers | Via a bundler (webpack, Vite, esbuild) |

You'll also need an Elastic Email **API key**. You can create one in your [API settings](https://app.elasticemail.com/marketing/settings/new/manage-api). Each endpoint's documentation lists the access level it needs.

## Installation

Install the [`@elasticemail/elasticemail-client-ts-axios`](https://www.npmjs.com/package/@elasticemail/elasticemail-client-ts-axios) package from npm:

<!-- BEGIN GENERATED:install -->
```bash
npm install @elasticemail/elasticemail-client-ts-axios
```
<!-- END GENERATED:install -->

Or with yarn or pnpm:

```bash
yarn add @elasticemail/elasticemail-client-ts-axios
pnpm add @elasticemail/elasticemail-client-ts-axios
```

npm installs the runtime dependency ([axios](https://www.npmjs.com/package/axios)) for you. The package ships compiled CommonJS and `.d.ts` files in `dist/`, so there's nothing to compile.

## Quick start

> [!IMPORTANT]
> Elastic Email only sends from verified domains. Before your first send, [verify your sending domain](https://docs.elasticemail.com/docs/verify-domain) and use an address on that domain as the sender.

### Configure the client

```typescript
import { Configuration, EmailsApi } from '@elasticemail/elasticemail-client-ts-axios';

const config = new Configuration({
  apiKey: process.env.ELASTICEMAIL_API_KEY,
});

const emails = new EmailsApi(config);
```

The key is sent as the `X-Auth-Token` header, and the client calls `https://api.elasticemail.com/v5` by default.

> [!TIP]
> Keep your API key out of source code. Load it from an environment variable, a `.env` file that isn't committed, or a secrets manager.

### Send a transactional email

```typescript
import { isAxiosError } from 'axios';
import { EmailBodyType, TransactionalEmail } from '@elasticemail/elasticemail-client-ts-axios';

const message: TransactionalEmail = {
  Recipients: {
    To: ['john.doe@example.com'],
  },
  Content: {
    From: 'My App <no-reply@yourdomain.com>',
    Subject: 'Welcome aboard!',
    Body: [
      { ContentType: EmailBodyType.Html, Content: '<h1>Hello!</h1><p>Thanks for signing up.</p>' },
      { ContentType: EmailBodyType.PlainText, Content: 'Hello! Thanks for signing up.' },
    ],
  },
};

try {
  const { data } = await emails.emailsTransactionalPost(message);
  console.log(`Sent. TransactionId: ${data.data.TransactionId}, MessageId: ${data.data.MessageId}`);
} catch (error) {
  if (isAxiosError(error)) {
    // The body is application/problem+json with a stable code, e.g. validation_failed.
    console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
  } else {
    throw error;
  }
}
```

The `From` address must use a domain you've [verified in your Elastic Email account](https://docs.elasticemail.com/docs/verify-domain).

> [!NOTE]
> Each method resolves to an axios response whose `data` is the API's envelope (`state`, `data`, `blockers`, `next_steps`, …), so the result is in `response.data.data`, an array plus `page` for lists. Field names match the API's PascalCase names (`Recipients`, `Content`, `TransactionId`…).

### Retry a send safely (Idempotency-Key)

Pass an idempotency key with a send so that retrying after a timeout or a dropped connection can't deliver the email twice. If the same key comes back with the same body within 24 hours, the API returns the stored response (same `TransactionId`) instead of sending again. Generate a new key for every send and reuse it only to retry that send with an identical body: a different body gets `422` (`idempotency_key_reused`), a retry while the first request is still running gets `409` (`idempotency_key_in_progress`), and `503` (`idempotency_key_unconfirmed`) means the key couldn't be checked, so retry later with the same key. Sends without a key work as before.

```typescript
import { randomUUID } from 'node:crypto';

const idempotencyKey = randomUUID(); // one key per send, reused only for its retries

// On a timeout, network error or 503, call this again with the same message and the same key.
const { data } = await emails.emailsTransactionalPost(message, idempotencyKey);
console.log(`TransactionId: ${data.data.TransactionId}`);
```

The key is the optional argument after the message of `emailsTransactionalPost` and `emailsPost` (after the files for `emailsMergeFilePost` and the `...WithAttachmentsPost` sends); request options go last. Calls that pass request options in the key's place still work.

### Send from a template with merge fields

```typescript
await emails.emailsTransactionalPost({
  Recipients: { To: ['john.doe@example.com'] },
  Content: {
    From: 'My App <no-reply@yourdomain.com>',
    TemplateName: 'welcome-template',
    Merge: [{ Name: 'firstname', Value: 'John' }],
  },
});
```

### Timeouts, headers and proxies

`baseOptions` are axios request options applied to every call:

```typescript
const config = new Configuration({
  apiKey: process.env.ELASTICEMAIL_API_KEY,
  baseOptions: {
    timeout: 30000,                        // ms
    headers: { 'X-My-Header': 'x' },       // sent with every request
  },
});
```

For a proxy or custom agent, pass your own axios instance as the third constructor argument:

```typescript
import axios from 'axios';
import { HttpsProxyAgent } from 'https-proxy-agent'; // npm install https-proxy-agent

const http = axios.create({
  httpsAgent: new HttpsProxyAgent('http://myProxyUrl:80/'),
  proxy: false,
});

const emails = new EmailsApi(config, undefined, http);
```

> [!IMPORTANT]
> Never ship your API key to a browser. Call the Elastic Email API from your server and expose only what your front end needs.

### Create a signed webhook

Webhooks can sign every request with HMAC-SHA256 and send events as a `POST` with a JSON body. Both options are set when you create the webhook and can't be changed later. Webhooks created without them keep working as unsigned `GET` requests.

```typescript
import { WebhooksApi, WebhookDelivery } from '@elasticemail/elasticemail-client-ts-axios';

const webhooks = new WebhooksApi(config);

const { data } = await webhooks.webhooksPost({
  Name: 'my-webhook',
  Url: 'https://your-app.example.com/webhook',
  Events: { Sent: true, Opened: true, Clicked: true },
  SigningEnabled: true,
  DeliveryMethod: WebhookDelivery.PostJson,
});

// Returned only now: store it, e.g. as ELASTICEMAIL_WEBHOOK_SECRET.
console.log('Signing secret:', data.data.SigningSecret);
```

`SigningSecret` is returned only when the webhook is created and when you rotate it with `webhooksByWebhookidSecretRotatePost`, so store it right away. Each signed request carries `X-ElasticEmail-Timestamp` and `X-ElasticEmail-Signature: v1=<hex>`, where the signature is `hex(HMAC-SHA256(secret, "{timestamp}\n{METHOD}\n{path and query}\n{raw body}"))`. Verify it against the raw body before you parse the JSON, reject timestamps more than 5 minutes old, and compare in constant time. The [webhooks guide](https://github.com/ElasticEmail/elasticemail-examples/blob/main/docs/webhooks.md) and the [examples repository](https://github.com/ElasticEmail/elasticemail-examples) have ready-made handlers.

## More examples

More complete, runnable samples are in the **[Elastic Email examples repository](https://github.com/ElasticEmail/elasticemail-examples)**. It covers transactional email, SMTP, webhooks, inbound email, contacts and serverless platforms across 20+ languages and frameworks.

- 🟢 [Node.js examples](https://github.com/ElasticEmail/elasticemail-examples/tree/main/nodejs-elasticemail-examples) (TypeScript samples use this package)
- 📂 [All examples](https://github.com/ElasticEmail/elasticemail-examples)

<details>
<summary><strong>Snippets in this repository</strong></summary>

The [`examples/`](examples) folder has one small script per common task. See [examples/README.md](examples/README.md) for how to run them.

Function ||
------------ | ------------- 
[addCampaign](examples/functions/addCampaign.ts) | [readme](examples/functions/addCampaign.md)
[addContacts](examples/functions/addContacts.ts) | [readme](examples/functions/addContacts.md)
[addList](examples/functions/addList.ts) | [readme](examples/functions/addList.md)
[addTemplate](examples/functions/addTemplate.ts) | [readme](examples/functions/addTemplate.md)
[deleteCampaign](examples/functions/deleteCampaign.ts) | [readme](examples/functions/deleteCampaign.md)
[deleteContact](examples/functions/deleteContact.ts) | [readme](examples/functions/deleteContact.md)
[deleteContacts](examples/functions/deleteContacts.ts) | [readme](examples/functions/deleteContacts.md)
[deleteList](examples/functions/deleteList.ts) | [readme](examples/functions/deleteList.md)
[deleteTemplate](examples/functions/deleteTemplate.ts) | [readme](examples/functions/deleteTemplate.md)
[exportContacts](examples/functions/exportContacts.ts) | [readme](examples/functions/exportContacts.md)
[loadCampaign](examples/functions/loadCampaign.ts) | [readme](examples/functions/loadCampaign.md)
[loadCampaignsStats](examples/functions/loadCampaignsStats.ts) | [readme](examples/functions/loadCampaignsStats.md)
[loadChannelsStats](examples/functions/loadChannelsStats.ts) | [readme](examples/functions/loadChannelsStats.md)
[loadList](examples/functions/loadList.ts) | [readme](examples/functions/loadList.md)
[loadStatistics](examples/functions/loadStatistics.ts) | [readme](examples/functions/loadStatistics.md)
[loadTemplate](examples/functions/loadTemplate.ts) | [readme](examples/functions/loadTemplate.md)
[sendBulkEmails](examples/functions/sendBulkEmails.ts) | [readme](examples/functions/sendBulkEmails.md)
[sendTransactionalEmails](examples/functions/sendTransactionalEmails.ts) | [readme](examples/functions/sendTransactionalEmails.md)
[sendTransactionalEmailsWithAttachment](examples/functions/sendTransactionalEmailsWithAttachment.ts) | [readme](examples/functions/sendTransactionalEmailsWithAttachment.md)
[updateCampaign](examples/functions/updateCampaign.ts) | [readme](examples/functions/updateCampaign.md)
[uploadContacts](examples/functions/uploadContacts.ts) | [readme](examples/functions/uploadContacts.md)

</details>

## Authentication

| Scheme | Header | Used for |
| --- | --- | --- |
| `apikey` | `X-Auth-Token` | All API calls. Set it with `new Configuration({ apiKey })` |

## Use with AI agents

Elastic Email hosts an MCP server at `https://mcp.elasticemail.com`. Connect Claude, Cursor, VS Code or another MCP client to it and sign in with your Elastic Email account, or send an API key in the `X-Auth-Token` header. The assistant can then send email, manage contacts, lists, segments and campaigns, and read campaign statistics for you. Setup for each client is in [elasticemail-mcp-server](https://github.com/ElasticEmail/elasticemail-mcp-server).

Things to ask an agent once it's connected:

- "How did my campaigns do this month? Rank them by click rate."
- "Add jane@example.com and tom@example.com to the Newsletter list."
- "Send a test of the Spring Sale template to me at me@example.com."
- "Pause the Black Friday campaign and tell me how many people it has reached so far."

## API limits

<!-- BEGIN GENERATED:api-limits -->
- Up to **20 concurrent connections** per account. Past the rate limit the API returns `429` with the code `rate_limited`: wait the `poll.after_seconds` it gives and retry
- A request with no response for about **50 seconds** fails with a gateway error (`5xx`)
- Up to **50 recipients** per `POST /emails/transactional` and **1000 contacts or suppressions** per upload (`413` above that). For more recipients, send one bulk `POST /emails`
<!-- END GENERATED:api-limits -->

## API reference

<!-- BEGIN GENERATED:api-reference -->
All URIs are relative to `https://api.elasticemail.com/v5`. The SDK covers **130 endpoints** across 16 API classes: `CampaignsApi`, `ContactsApi`, `DomainsApi`, `EmailsApi`, `EventsApi`, `FilesApi`, `InboundRoutesApi`, `ListsApi`, `SecurityApi`, `SegmentsApi`, `StatisticsApi`, `SubAccountsApi`, `SuppressionsApi`, `TemplatesApi`, `VerificationsApi` and `WebhooksApi`.

<details>
<summary><strong>Show all endpoints</strong></summary>


All URIs are relative to *https://api.elasticemail.com/v5*

Class | Method | HTTP request | Description
------------ | ------------- | ------------- | -------------
*CampaignsApi* | [**campaignsAutomationByAutomationnameTriggerPost**](ee-api/campaigns-api.ts) | **POST** /campaigns/automation/{automationName}/trigger | Trigger Automation for Contact
*CampaignsApi* | [**campaignsByCampaignnameDelete**](ee-api/campaigns-api.ts) | **DELETE** /campaigns/{campaignName} | Delete Campaign
*CampaignsApi* | [**campaignsByCampaignnameGet**](ee-api/campaigns-api.ts) | **GET** /campaigns/{campaignName} | Load Campaign
*CampaignsApi* | [**campaignsByCampaignnamePausePut**](ee-api/campaigns-api.ts) | **PUT** /campaigns/{campaignName}/pause | Pause Campaign
*CampaignsApi* | [**campaignsByCampaignnamePut**](ee-api/campaigns-api.ts) | **PUT** /campaigns/{campaignName} | Update Campaign
*CampaignsApi* | [**campaignsGet**](ee-api/campaigns-api.ts) | **GET** /campaigns | List Campaigns
*CampaignsApi* | [**campaignsPost**](ee-api/campaigns-api.ts) | **POST** /campaigns | Add Campaign
*ContactsApi* | [**contactsByEmailDelete**](ee-api/contacts-api.ts) | **DELETE** /contacts/{email} | Delete Contact
*ContactsApi* | [**contactsByEmailGet**](ee-api/contacts-api.ts) | **GET** /contacts/{email} | Get Contact
*ContactsApi* | [**contactsByEmailHistoryGet**](ee-api/contacts-api.ts) | **GET** /contacts/{email}/history | Load Contact History
*ContactsApi* | [**contactsByEmailPatch**](ee-api/contacts-api.ts) | **PATCH** /contacts/{email} | Update Contact
*ContactsApi* | [**contactsDeleteBy-rulePost**](ee-api/contacts-api.ts) | **POST** /contacts/delete/by-rule | Delete Contacts by Rule
*ContactsApi* | [**contactsDeletePost**](ee-api/contacts-api.ts) | **POST** /contacts/delete | Delete Contacts
*ContactsApi* | [**contactsExportAllPost**](ee-api/contacts-api.ts) | **POST** /contacts/export/all | Export All Contacts
*ContactsApi* | [**contactsExportBy-rulePost**](ee-api/contacts-api.ts) | **POST** /contacts/export/by-rule | Export Contacts by Rule
*ContactsApi* | [**contactsExportByIdStatusGet**](ee-api/contacts-api.ts) | **GET** /contacts/export/{id}/status | Get Contact Export Status
*ContactsApi* | [**contactsExportPost**](ee-api/contacts-api.ts) | **POST** /contacts/export | Export Contacts
*ContactsApi* | [**contactsGet**](ee-api/contacts-api.ts) | **GET** /contacts | List Contacts
*ContactsApi* | [**contactsImportFrom-urlPost**](ee-api/contacts-api.ts) | **POST** /contacts/import/from-url | Import Contacts from URL
*ContactsApi* | [**contactsImportPost**](ee-api/contacts-api.ts) | **POST** /contacts/import | Import Contacts
*ContactsApi* | [**contactsPost**](ee-api/contacts-api.ts) | **POST** /contacts | Add Contacts
*DomainsApi* | [**domainsByDomainDelete**](ee-api/domains-api.ts) | **DELETE** /domains/{domain} | Delete Domain
*DomainsApi* | [**domainsByDomainDkimPost**](ee-api/domains-api.ts) | **POST** /domains/{domain}/dkim | Generate DKIM Keys
*DomainsApi* | [**domainsByDomainGet**](ee-api/domains-api.ts) | **GET** /domains/{domain} | Load Domain
*DomainsApi* | [**domainsByDomainPut**](ee-api/domains-api.ts) | **PUT** /domains/{domain} | Update Domain
*DomainsApi* | [**domainsByDomainRestrictedGet**](ee-api/domains-api.ts) | **GET** /domains/{domain}/restricted | Check Domain Restriction
*DomainsApi* | [**domainsByDomainVerificationPut**](ee-api/domains-api.ts) | **PUT** /domains/{domain}/verification | Verify Domain
*DomainsApi* | [**domainsByEmailDefaultPatch**](ee-api/domains-api.ts) | **PATCH** /domains/{email}/default | Set Default Sender
*DomainsApi* | [**domainsGet**](ee-api/domains-api.ts) | **GET** /domains | List Domains
*DomainsApi* | [**domainsPost**](ee-api/domains-api.ts) | **POST** /domains | Add Domain
*EmailsApi* | [**emailsByMessageidViewGet**](ee-api/emails-api.ts) | **GET** /emails/{messageId}/view | View Email
*EmailsApi* | [**emailsByTransactionidStatusGet**](ee-api/emails-api.ts) | **GET** /emails/{transactionId}/status | Get Send Status
*EmailsApi* | [**emailsMerge-filePost**](ee-api/emails-api.ts) | **POST** /emails/merge-file | Send Email To A CSV File
*EmailsApi* | [**emailsPost**](ee-api/emails-api.ts) | **POST** /emails | Send Bulk Email
*EmailsApi* | [**emailsTransactionalPost**](ee-api/emails-api.ts) | **POST** /emails/transactional | Send Transactional Email
*EmailsApi* | [**emailsTransactionalWith-attachmentsPost**](ee-api/emails-api.ts) | **POST** /emails/transactional/with-attachments | Send Transactional Email With Attachments
*EmailsApi* | [**emailsWith-attachmentsPost**](ee-api/emails-api.ts) | **POST** /emails/with-attachments | Send Bulk Email With Attachments
*EventsApi* | [**eventsByTransactionidGet**](ee-api/events-api.ts) | **GET** /events/{transactionId} | List Transaction Events
*EventsApi* | [**eventsChannelsByNameExportPost**](ee-api/events-api.ts) | **POST** /events/channels/{name}/export | Export Channel Events
*EventsApi* | [**eventsChannelsByNameGet**](ee-api/events-api.ts) | **GET** /events/channels/{name} | List Channel Events
*EventsApi* | [**eventsChannelsExportByIdStatusGet**](ee-api/events-api.ts) | **GET** /events/channels/export/{id}/status | Get Channel Event Export Status
*EventsApi* | [**eventsExportByIdStatusGet**](ee-api/events-api.ts) | **GET** /events/export/{id}/status | Get Event Export Status
*EventsApi* | [**eventsExportPost**](ee-api/events-api.ts) | **POST** /events/export | Export Events
*EventsApi* | [**eventsGet**](ee-api/events-api.ts) | **GET** /events | List Events
*EventsApi* | [**eventsMessagesByMsgidGet**](ee-api/events-api.ts) | **GET** /events/messages/{msgid} | Load Message Event History
*FilesApi* | [**filesByNameDelete**](ee-api/files-api.ts) | **DELETE** /files/{name} | Delete File
*FilesApi* | [**filesByNameGet**](ee-api/files-api.ts) | **GET** /files/{name} | Download File
*FilesApi* | [**filesByNameInfoGet**](ee-api/files-api.ts) | **GET** /files/{name}/info | Load File Details
*FilesApi* | [**filesGet**](ee-api/files-api.ts) | **GET** /files | List Files
*FilesApi* | [**filesPost**](ee-api/files-api.ts) | **POST** /files | Upload File
*InboundRoutesApi* | [**inboundroutesByRouteidDelete**](ee-api/inbound-routes-api.ts) | **DELETE** /inbound-routes/{routeId} | Delete Inbound Route
*InboundRoutesApi* | [**inboundroutesByRouteidGet**](ee-api/inbound-routes-api.ts) | **GET** /inbound-routes/{routeId} | Load Inbound Route
*InboundRoutesApi* | [**inboundroutesByRouteidPatch**](ee-api/inbound-routes-api.ts) | **PATCH** /inbound-routes/{routeId} | Update Inbound Route
*InboundRoutesApi* | [**inboundroutesGet**](ee-api/inbound-routes-api.ts) | **GET** /inbound-routes | List Inbound Routes
*InboundRoutesApi* | [**inboundroutesOrderPut**](ee-api/inbound-routes-api.ts) | **PUT** /inbound-routes/order | Change Inbound Route Order
*InboundRoutesApi* | [**inboundroutesPost**](ee-api/inbound-routes-api.ts) | **POST** /inbound-routes | Add Inbound Route
*ListsApi* | [**listsByListnameContactsAllPost**](ee-api/lists-api.ts) | **POST** /lists/{listName}/contacts/all | Add All Contacts to List
*ListsApi* | [**listsByListnameContactsBy-rulePost**](ee-api/lists-api.ts) | **POST** /lists/{listName}/contacts/by-rule | Add Contacts to List by Rule
*ListsApi* | [**listsByListnameContactsGet**](ee-api/lists-api.ts) | **GET** /lists/{listName}/contacts | List Contacts in List
*ListsApi* | [**listsByListnameContactsPost**](ee-api/lists-api.ts) | **POST** /lists/{listName}/contacts | Add Contacts to List
*ListsApi* | [**listsByListnameContactsRemoveAllPost**](ee-api/lists-api.ts) | **POST** /lists/{listName}/contacts/remove/all | Remove All Contacts from List
*ListsApi* | [**listsByListnameContactsRemoveBy-rulePost**](ee-api/lists-api.ts) | **POST** /lists/{listName}/contacts/remove/by-rule | Remove Contacts from List by Rule
*ListsApi* | [**listsByListnameContactsRemovePost**](ee-api/lists-api.ts) | **POST** /lists/{listName}/contacts/remove | Remove Contacts from List
*ListsApi* | [**listsByListnameDelete**](ee-api/lists-api.ts) | **DELETE** /lists/{listName} | Delete List
*ListsApi* | [**listsByListnameGet**](ee-api/lists-api.ts) | **GET** /lists/{listName} | Get List
*ListsApi* | [**listsByListnamePatch**](ee-api/lists-api.ts) | **PATCH** /lists/{listName} | Update List
*ListsApi* | [**listsGet**](ee-api/lists-api.ts) | **GET** /lists | List Lists
*ListsApi* | [**listsPost**](ee-api/lists-api.ts) | **POST** /lists | Add List
*SecurityApi* | [**securityApikeysByNameDelete**](ee-api/security-api.ts) | **DELETE** /security/apikeys/{name} | Delete API Key
*SecurityApi* | [**securityApikeysByNameGet**](ee-api/security-api.ts) | **GET** /security/apikeys/{name} | Load API Key
*SecurityApi* | [**securityApikeysByNamePatch**](ee-api/security-api.ts) | **PATCH** /security/apikeys/{name} | Update API Key
*SecurityApi* | [**securityApikeysGet**](ee-api/security-api.ts) | **GET** /security/apikeys | List API Keys
*SecurityApi* | [**securityApikeysPost**](ee-api/security-api.ts) | **POST** /security/apikeys | Add API Key
*SecurityApi* | [**securitySmtpByNameDelete**](ee-api/security-api.ts) | **DELETE** /security/smtp/{name} | Delete SMTP Credential
*SecurityApi* | [**securitySmtpByNameGet**](ee-api/security-api.ts) | **GET** /security/smtp/{name} | Load SMTP Credential
*SecurityApi* | [**securitySmtpByNamePatch**](ee-api/security-api.ts) | **PATCH** /security/smtp/{name} | Update SMTP Credential
*SecurityApi* | [**securitySmtpGet**](ee-api/security-api.ts) | **GET** /security/smtp | List SMTP Credentials
*SecurityApi* | [**securitySmtpPost**](ee-api/security-api.ts) | **POST** /security/smtp | Add SMTP Credential
*SegmentsApi* | [**segmentsBySegmentnameDelete**](ee-api/segments-api.ts) | **DELETE** /segments/{segmentName} | Delete Segment
*SegmentsApi* | [**segmentsBySegmentnameGet**](ee-api/segments-api.ts) | **GET** /segments/{segmentName} | Get Segment
*SegmentsApi* | [**segmentsBySegmentnamePatch**](ee-api/segments-api.ts) | **PATCH** /segments/{segmentName} | Update Segment
*SegmentsApi* | [**segmentsGet**](ee-api/segments-api.ts) | **GET** /segments | List Segments
*SegmentsApi* | [**segmentsPost**](ee-api/segments-api.ts) | **POST** /segments | Add Segment
*StatisticsApi* | [**statisticsCampaignsByNameGet**](ee-api/statistics-api.ts) | **GET** /statistics/campaigns/{name} | Load Campaign Statistics
*StatisticsApi* | [**statisticsCampaignsGet**](ee-api/statistics-api.ts) | **GET** /statistics/campaigns | List Campaign Statistics
*StatisticsApi* | [**statisticsChannelsByNameGet**](ee-api/statistics-api.ts) | **GET** /statistics/channels/{name} | Load Channel Statistics
*StatisticsApi* | [**statisticsChannelsGet**](ee-api/statistics-api.ts) | **GET** /statistics/channels | List Channel Statistics
*StatisticsApi* | [**statisticsGet**](ee-api/statistics-api.ts) | **GET** /statistics | Load Account Statistics
*SubAccountsApi* | [**subaccountsByEmailCreditsPatch**](ee-api/sub-accounts-api.ts) | **PATCH** /subaccounts/{email}/credits | Change Subaccount Credits
*SubAccountsApi* | [**subaccountsByEmailDelete**](ee-api/sub-accounts-api.ts) | **DELETE** /subaccounts/{email} | Request Subaccount Deletion
*SubAccountsApi* | [**subaccountsByEmailGet**](ee-api/sub-accounts-api.ts) | **GET** /subaccounts/{email} | Load Subaccount
*SubAccountsApi* | [**subaccountsByEmailSettingsEmailPatch**](ee-api/sub-accounts-api.ts) | **PATCH** /subaccounts/{email}/settings/email | Update Subaccount Email Settings
*SubAccountsApi* | [**subaccountsGet**](ee-api/sub-accounts-api.ts) | **GET** /subaccounts | List Subaccounts
*SubAccountsApi* | [**subaccountsPost**](ee-api/sub-accounts-api.ts) | **POST** /subaccounts | Add Subaccount
*SuppressionsApi* | [**suppressionsBouncesGet**](ee-api/suppressions-api.ts) | **GET** /suppressions/bounces | List Bounced Suppressions
*SuppressionsApi* | [**suppressionsBouncesImportPost**](ee-api/suppressions-api.ts) | **POST** /suppressions/bounces/import | Import Bounced Suppressions
*SuppressionsApi* | [**suppressionsBouncesPost**](ee-api/suppressions-api.ts) | **POST** /suppressions/bounces | Add Bounced Suppressions
*SuppressionsApi* | [**suppressionsByEmailDelete**](ee-api/suppressions-api.ts) | **DELETE** /suppressions/{email} | Delete Suppression
*SuppressionsApi* | [**suppressionsByEmailGet**](ee-api/suppressions-api.ts) | **GET** /suppressions/{email} | Get Suppression
*SuppressionsApi* | [**suppressionsComplaintsGet**](ee-api/suppressions-api.ts) | **GET** /suppressions/complaints | List Complaint Suppressions
*SuppressionsApi* | [**suppressionsComplaintsImportPost**](ee-api/suppressions-api.ts) | **POST** /suppressions/complaints/import | Import Complaint Suppressions
*SuppressionsApi* | [**suppressionsComplaintsPost**](ee-api/suppressions-api.ts) | **POST** /suppressions/complaints | Add Complaint Suppressions
*SuppressionsApi* | [**suppressionsGet**](ee-api/suppressions-api.ts) | **GET** /suppressions | List Suppressions
*SuppressionsApi* | [**suppressionsPost**](ee-api/suppressions-api.ts) | **POST** /suppressions | Add Suppressions
*SuppressionsApi* | [**suppressionsUnsubscribesGet**](ee-api/suppressions-api.ts) | **GET** /suppressions/unsubscribes | List Unsubscribed Suppressions
*SuppressionsApi* | [**suppressionsUnsubscribesImportPost**](ee-api/suppressions-api.ts) | **POST** /suppressions/unsubscribes/import | Import Unsubscribed Suppressions
*SuppressionsApi* | [**suppressionsUnsubscribesPost**](ee-api/suppressions-api.ts) | **POST** /suppressions/unsubscribes | Add Unsubscribed Suppressions
*TemplatesApi* | [**templatesByTemplatenameDelete**](ee-api/templates-api.ts) | **DELETE** /templates/{templateName} | Delete Template
*TemplatesApi* | [**templatesByTemplatenameGet**](ee-api/templates-api.ts) | **GET** /templates/{templateName} | Get Template
*TemplatesApi* | [**templatesByTemplatenamePut**](ee-api/templates-api.ts) | **PUT** /templates/{templateName} | Update Template
*TemplatesApi* | [**templatesCategoriesListGet**](ee-api/templates-api.ts) | **GET** /templates/categories/list | List Templates by Category
*TemplatesApi* | [**templatesGet**](ee-api/templates-api.ts) | **GET** /templates | List Templates
*TemplatesApi* | [**templatesPost**](ee-api/templates-api.ts) | **POST** /templates | Add Template
*VerificationsApi* | [**verificationsByEmailDelete**](ee-api/verifications-api.ts) | **DELETE** /verifications/{email} | Delete Email Verification
*VerificationsApi* | [**verificationsByEmailGet**](ee-api/verifications-api.ts) | **GET** /verifications/{email} | Get Email Verification
*VerificationsApi* | [**verificationsByEmailPost**](ee-api/verifications-api.ts) | **POST** /verifications/{email} | Verify Email
*VerificationsApi* | [**verificationsFilesByIdDelete**](ee-api/verifications-api.ts) | **DELETE** /verifications/files/{id} | Delete Verification File
*VerificationsApi* | [**verificationsFilesByIdDownloadGet**](ee-api/verifications-api.ts) | **GET** /verifications/files/{id}/download | Get Verification File Download
*VerificationsApi* | [**verificationsFilesByIdGet**](ee-api/verifications-api.ts) | **GET** /verifications/files/{id} | Get Verification File
*VerificationsApi* | [**verificationsFilesByIdResultsGet**](ee-api/verifications-api.ts) | **GET** /verifications/files/{id}/results | List Verification File Results
*VerificationsApi* | [**verificationsFilesByIdStartPost**](ee-api/verifications-api.ts) | **POST** /verifications/files/{id}/start | Start Verification File
*VerificationsApi* | [**verificationsFilesGet**](ee-api/verifications-api.ts) | **GET** /verifications/files | List Verification Files
*VerificationsApi* | [**verificationsFilesPost**](ee-api/verifications-api.ts) | **POST** /verifications/files | Upload Verification File
*VerificationsApi* | [**verificationsGet**](ee-api/verifications-api.ts) | **GET** /verifications | List Email Verifications
*WebhooksApi* | [**webhooksByWebhookidDelete**](ee-api/webhooks-api.ts) | **DELETE** /webhooks/{webhookId} | Delete Webhook
*WebhooksApi* | [**webhooksByWebhookidGet**](ee-api/webhooks-api.ts) | **GET** /webhooks/{webhookId} | Load Webhook
*WebhooksApi* | [**webhooksByWebhookidPatch**](ee-api/webhooks-api.ts) | **PATCH** /webhooks/{webhookId} | Update Webhook
*WebhooksApi* | [**webhooksByWebhookidSecretRotatePost**](ee-api/webhooks-api.ts) | **POST** /webhooks/{webhookId}/secret/rotate | Rotate Webhook Signing Secret
*WebhooksApi* | [**webhooksGet**](ee-api/webhooks-api.ts) | **GET** /webhooks | List Webhooks
*WebhooksApi* | [**webhooksPost**](ee-api/webhooks-api.ts) | **POST** /webhooks | Add Webhook

</details>
<!-- END GENERATED:api-reference -->

## Models

<!-- BEGIN GENERATED:models -->
All models are TypeScript interfaces (or `as const` enums) exported from the package root.

<details>
<summary><strong>Show all 221 models</strong></summary>

 - [AccessLevel](ee-api-models/access-level.ts)
 - [Api5Actor](ee-api-models/api5-actor.ts)
 - [Api5AgentNote](ee-api-models/api5-agent-note.ts)
 - [Api5Blocker](ee-api-models/api5-blocker.ts)
 - [Api5DnsRecord](ee-api-models/api5-dns-record.ts)
 - [Api5Envelope](ee-api-models/api5-envelope.ts)
 - [Api5Meta](ee-api-models/api5-meta.ts)
 - [Api5NextStep](ee-api-models/api5-next-step.ts)
 - [Api5Operation](ee-api-models/api5-operation.ts)
 - [Api5Page](ee-api-models/api5-page.ts)
 - [Api5Poll](ee-api-models/api5-poll.ts)
 - [Api5Problem](ee-api-models/api5-problem.ts)
 - [Api5RequestBody](ee-api-models/api5-request-body.ts)
 - [Api5RequestPart](ee-api-models/api5-request-part.ts)
 - [Api5State](ee-api-models/api5-state.ts)
 - [ApiKeyChanges](ee-api-models/api-key-changes.ts)
 - [ApiKeyDetails](ee-api-models/api-key-details.ts)
 - [ApiKeyDetailsApi5Envelope](ee-api-models/api-key-details-api5-envelope.ts)
 - [ApiKeyDetailsListApi5Envelope](ee-api-models/api-key-details-list-api5-envelope.ts)
 - [ApiKeyPreset](ee-api-models/api-key-preset.ts)
 - [ApiKeyToAdd](ee-api-models/api-key-to-add.ts)
 - [BulkEmail](ee-api-models/bulk-email.ts)
 - [BulkEmailRecipient](ee-api-models/bulk-email-recipient.ts)
 - [CampaignContent](ee-api-models/campaign-content.ts)
 - [CampaignDeliveryOptimization](ee-api-models/campaign-delivery-optimization.ts)
 - [CampaignDetails](ee-api-models/campaign-details.ts)
 - [CampaignDetailsApi5Envelope](ee-api-models/campaign-details-api5-envelope.ts)
 - [CampaignDetailsListApi5Envelope](ee-api-models/campaign-details-list-api5-envelope.ts)
 - [CampaignOptions](ee-api-models/campaign-options.ts)
 - [CampaignRecipients](ee-api-models/campaign-recipients.ts)
 - [CampaignSplitOptimization](ee-api-models/campaign-split-optimization.ts)
 - [CampaignSplitOptions](ee-api-models/campaign-split-options.ts)
 - [CampaignStatus](ee-api-models/campaign-status.ts)
 - [CampaignToSave](ee-api-models/campaign-to-save.ts)
 - [CampaignUtm](ee-api-models/campaign-utm.ts)
 - [ChannelStatisticsSummary](ee-api-models/channel-statistics-summary.ts)
 - [ChannelStatisticsSummaryApi5Envelope](ee-api-models/channel-statistics-summary-api5-envelope.ts)
 - [ChannelStatisticsSummaryListApi5Envelope](ee-api-models/channel-statistics-summary-list-api5-envelope.ts)
 - [ConsentTracking](ee-api-models/consent-tracking.ts)
 - [ContactActivity](ee-api-models/contact-activity.ts)
 - [ContactAddition](ee-api-models/contact-addition.ts)
 - [ContactAdditions](ee-api-models/contact-additions.ts)
 - [ContactAdditionsApi5Envelope](ee-api-models/contact-additions-api5-envelope.ts)
 - [ContactAddOutcome](ee-api-models/contact-add-outcome.ts)
 - [ContactChanges](ee-api-models/contact-changes.ts)
 - [ContactConsent](ee-api-models/contact-consent.ts)
 - [ContactCustomField](ee-api-models/contact-custom-field.ts)
 - [ContactDeleteOutcome](ee-api-models/contact-delete-outcome.ts)
 - [ContactDeletion](ee-api-models/contact-deletion.ts)
 - [ContactDeletions](ee-api-models/contact-deletions.ts)
 - [ContactDeletionsApi5Envelope](ee-api-models/contact-deletions-api5-envelope.ts)
 - [ContactDetails](ee-api-models/contact-details.ts)
 - [ContactDetailsApi5Envelope](ee-api-models/contact-details-api5-envelope.ts)
 - [ContactDetailsListApi5Envelope](ee-api-models/contact-details-list-api5-envelope.ts)
 - [ContactExport](ee-api-models/contact-export.ts)
 - [ContactExportApi5Envelope](ee-api-models/contact-export-api5-envelope.ts)
 - [ContactExportCompressionFormat](ee-api-models/contact-export-compression-format.ts)
 - [ContactExportFileFormat](ee-api-models/contact-export-file-format.ts)
 - [ContactExportStatus](ee-api-models/contact-export-status.ts)
 - [ContactExportStatusApi5Envelope](ee-api-models/contact-export-status-api5-envelope.ts)
 - [ContactHistoryEvent](ee-api-models/contact-history-event.ts)
 - [ContactHistoryEventListApi5Envelope](ee-api-models/contact-history-event-list-api5-envelope.ts)
 - [ContactHistoryEventType](ee-api-models/contact-history-event-type.ts)
 - [ContactImport](ee-api-models/contact-import.ts)
 - [ContactImportApi5Envelope](ee-api-models/contact-import-api5-envelope.ts)
 - [ContactImportFromUrl](ee-api-models/contact-import-from-url.ts)
 - [ContactsDeleted](ee-api-models/contacts-deleted.ts)
 - [ContactsDeletedApi5Envelope](ee-api-models/contacts-deleted-api5-envelope.ts)
 - [ContactSelectionByEmails](ee-api-models/contact-selection-by-emails.ts)
 - [ContactSelectionByRule](ee-api-models/contact-selection-by-rule.ts)
 - [ContactSource](ee-api-models/contact-source.ts)
 - [ContactStatus](ee-api-models/contact-status.ts)
 - [ContactsToAdd](ee-api-models/contacts-to-add.ts)
 - [ContactToAdd](ee-api-models/contact-to-add.ts)
 - [CreditChange](ee-api-models/credit-change.ts)
 - [DomainBounces](ee-api-models/domain-bounces.ts)
 - [DomainCertificate](ee-api-models/domain-certificate.ts)
 - [DomainCertificateStatus](ee-api-models/domain-certificate-status.ts)
 - [DomainDetails](ee-api-models/domain-details.ts)
 - [DomainDetailsApi5Envelope](ee-api-models/domain-details-api5-envelope.ts)
 - [DomainDetailsListApi5Envelope](ee-api-models/domain-details-list-api5-envelope.ts)
 - [DomainDkimRecord](ee-api-models/domain-dkim-record.ts)
 - [DomainDkimRecordApi5Envelope](ee-api-models/domain-dkim-record-api5-envelope.ts)
 - [DomainDnsChecks](ee-api-models/domain-dns-checks.ts)
 - [DomainRestriction](ee-api-models/domain-restriction.ts)
 - [DomainRestrictionApi5Envelope](ee-api-models/domain-restriction-api5-envelope.ts)
 - [DomainToAdd](ee-api-models/domain-to-add.ts)
 - [DomainToUpdate](ee-api-models/domain-to-update.ts)
 - [DomainTracking](ee-api-models/domain-tracking.ts)
 - [DomainTrackingStatus](ee-api-models/domain-tracking-status.ts)
 - [DomainTrackingType](ee-api-models/domain-tracking-type.ts)
 - [EmailBodyPart](ee-api-models/email-body-part.ts)
 - [EmailBodyType](ee-api-models/email-body-type.ts)
 - [EmailContent](ee-api-models/email-content.ts)
 - [EmailEncoding](ee-api-models/email-encoding.ts)
 - [EmailFailureReason](ee-api-models/email-failure-reason.ts)
 - [EmailHeader](ee-api-models/email-header.ts)
 - [EmailMergeField](ee-api-models/email-merge-field.ts)
 - [EmailMessage](ee-api-models/email-message.ts)
 - [EmailMessageApi5Envelope](ee-api-models/email-message-api5-envelope.ts)
 - [EmailMessageAttachment](ee-api-models/email-message-attachment.ts)
 - [EmailMessageStatus](ee-api-models/email-message-status.ts)
 - [EmailOptions](ee-api-models/email-options.ts)
 - [EmailPredictedVerificationStatus](ee-api-models/email-predicted-verification-status.ts)
 - [EmailRecipientFailure](ee-api-models/email-recipient-failure.ts)
 - [EmailSendResult](ee-api-models/email-send-result.ts)
 - [EmailSendResultApi5Envelope](ee-api-models/email-send-result-api5-envelope.ts)
 - [EmailSettings](ee-api-models/email-settings.ts)
 - [EmailSettingsChanges](ee-api-models/email-settings-changes.ts)
 - [EmailsToSuppress](ee-api-models/emails-to-suppress.ts)
 - [EmailTransactionProgress](ee-api-models/email-transaction-progress.ts)
 - [EmailTransactionRecipients](ee-api-models/email-transaction-recipients.ts)
 - [EmailTransactionStatus](ee-api-models/email-transaction-status.ts)
 - [EmailTransactionStatusApi5Envelope](ee-api-models/email-transaction-status-api5-envelope.ts)
 - [EmailUtm](ee-api-models/email-utm.ts)
 - [EmailVerification](ee-api-models/email-verification.ts)
 - [EmailVerificationApi5Envelope](ee-api-models/email-verification-api5-envelope.ts)
 - [EmailVerificationListApi5Envelope](ee-api-models/email-verification-list-api5-envelope.ts)
 - [EmailVerificationStatus](ee-api-models/email-verification-status.ts)
 - [EventDetails](ee-api-models/event-details.ts)
 - [EventDetailsListApi5Envelope](ee-api-models/event-details-list-api5-envelope.ts)
 - [EventExport](ee-api-models/event-export.ts)
 - [EventExportApi5Envelope](ee-api-models/event-export-api5-envelope.ts)
 - [EventExportCompressionFormat](ee-api-models/event-export-compression-format.ts)
 - [EventExportFileFormat](ee-api-models/event-export-file-format.ts)
 - [EventExportStatus](ee-api-models/event-export-status.ts)
 - [EventExportStatusApi5Envelope](ee-api-models/event-export-status-api5-envelope.ts)
 - [EventHorizon](ee-api-models/event-horizon.ts)
 - [EventMessageCategory](ee-api-models/event-message-category.ts)
 - [EventOrderBy](ee-api-models/event-order-by.ts)
 - [EventType](ee-api-models/event-type.ts)
 - [InboundAction](ee-api-models/inbound-action.ts)
 - [InboundFilterType](ee-api-models/inbound-filter-type.ts)
 - [InboundRouteChanges](ee-api-models/inbound-route-changes.ts)
 - [InboundRouteDetails](ee-api-models/inbound-route-details.ts)
 - [InboundRouteDetailsApi5Envelope](ee-api-models/inbound-route-details-api5-envelope.ts)
 - [InboundRouteDetailsListApi5Envelope](ee-api-models/inbound-route-details-list-api5-envelope.ts)
 - [InboundRouteOrder](ee-api-models/inbound-route-order.ts)
 - [InboundRouteToAdd](ee-api-models/inbound-route-to-add.ts)
 - [ListChanges](ee-api-models/list-changes.ts)
 - [ListContactChange](ee-api-models/list-contact-change.ts)
 - [ListContactChanges](ee-api-models/list-contact-changes.ts)
 - [ListContactChangesApi5Envelope](ee-api-models/list-contact-changes-api5-envelope.ts)
 - [ListContactEmails](ee-api-models/list-contact-emails.ts)
 - [ListContactOutcome](ee-api-models/list-contact-outcome.ts)
 - [ListContactRule](ee-api-models/list-contact-rule.ts)
 - [ListDetails](ee-api-models/list-details.ts)
 - [ListDetailsApi5Envelope](ee-api-models/list-details-api5-envelope.ts)
 - [ListDetailsListApi5Envelope](ee-api-models/list-details-list-api5-envelope.ts)
 - [ListedTemplateScope](ee-api-models/listed-template-scope.ts)
 - [ListToAdd](ee-api-models/list-to-add.ts)
 - [MergeFileEmail](ee-api-models/merge-file-email.ts)
 - [MessageEvent](ee-api-models/message-event.ts)
 - [MessageEventHistory](ee-api-models/message-event-history.ts)
 - [MessageEventHistoryApi5Envelope](ee-api-models/message-event-history-api5-envelope.ts)
 - [NewApiKey](ee-api-models/new-api-key.ts)
 - [NewApiKeyApi5Envelope](ee-api-models/new-api-key-api5-envelope.ts)
 - [NewSmtpCredential](ee-api-models/new-smtp-credential.ts)
 - [NewSmtpCredentialApi5Envelope](ee-api-models/new-smtp-credential-api5-envelope.ts)
 - [SegmentChanges](ee-api-models/segment-changes.ts)
 - [SegmentDetails](ee-api-models/segment-details.ts)
 - [SegmentDetailsApi5Envelope](ee-api-models/segment-details-api5-envelope.ts)
 - [SegmentDetailsListApi5Envelope](ee-api-models/segment-details-list-api5-envelope.ts)
 - [SegmentToAdd](ee-api-models/segment-to-add.ts)
 - [SmtpCredentialChanges](ee-api-models/smtp-credential-changes.ts)
 - [SmtpCredentialDetails](ee-api-models/smtp-credential-details.ts)
 - [SmtpCredentialDetailsApi5Envelope](ee-api-models/smtp-credential-details-api5-envelope.ts)
 - [SmtpCredentialDetailsListApi5Envelope](ee-api-models/smtp-credential-details-list-api5-envelope.ts)
 - [SmtpCredentialToAdd](ee-api-models/smtp-credential-to-add.ts)
 - [StatisticsSummary](ee-api-models/statistics-summary.ts)
 - [StatisticsSummaryApi5Envelope](ee-api-models/statistics-summary-api5-envelope.ts)
 - [StoredFile](ee-api-models/stored-file.ts)
 - [StoredFileApi5Envelope](ee-api-models/stored-file-api5-envelope.ts)
 - [StoredFileListApi5Envelope](ee-api-models/stored-file-list-api5-envelope.ts)
 - [SubaccountCreated](ee-api-models/subaccount-created.ts)
 - [SubaccountCreatedApi5Envelope](ee-api-models/subaccount-created-api5-envelope.ts)
 - [SubaccountDetails](ee-api-models/subaccount-details.ts)
 - [SubaccountDetailsApi5Envelope](ee-api-models/subaccount-details-api5-envelope.ts)
 - [SubaccountDetailsListApi5Envelope](ee-api-models/subaccount-details-list-api5-envelope.ts)
 - [SubaccountStatus](ee-api-models/subaccount-status.ts)
 - [SubaccountToAdd](ee-api-models/subaccount-to-add.ts)
 - [Suppression](ee-api-models/suppression.ts)
 - [SuppressionApi5Envelope](ee-api-models/suppression-api5-envelope.ts)
 - [SuppressionImport](ee-api-models/suppression-import.ts)
 - [SuppressionImportApi5Envelope](ee-api-models/suppression-import-api5-envelope.ts)
 - [SuppressionListApi5Envelope](ee-api-models/suppression-list-api5-envelope.ts)
 - [SuppressionsAdded](ee-api-models/suppressions-added.ts)
 - [SuppressionsAddedApi5Envelope](ee-api-models/suppressions-added-api5-envelope.ts)
 - [SuppressionsToAdd](ee-api-models/suppressions-to-add.ts)
 - [SuppressionType](ee-api-models/suppression-type.ts)
 - [TemplateBodyPart](ee-api-models/template-body-part.ts)
 - [TemplateBodyType](ee-api-models/template-body-type.ts)
 - [TemplateCategoryItem](ee-api-models/template-category-item.ts)
 - [TemplateCategoryItemListApi5Envelope](ee-api-models/template-category-item-list-api5-envelope.ts)
 - [TemplateDetails](ee-api-models/template-details.ts)
 - [TemplateDetailsApi5Envelope](ee-api-models/template-details-api5-envelope.ts)
 - [TemplateDetailsListApi5Envelope](ee-api-models/template-details-list-api5-envelope.ts)
 - [TemplateListCategory](ee-api-models/template-list-category.ts)
 - [TemplateScope](ee-api-models/template-scope.ts)
 - [TemplateToSave](ee-api-models/template-to-save.ts)
 - [TemplateType](ee-api-models/template-type.ts)
 - [TransactionalEmail](ee-api-models/transactional-email.ts)
 - [TransactionalEmailRecipients](ee-api-models/transactional-email-recipients.ts)
 - [VerificationFile](ee-api-models/verification-file.ts)
 - [VerificationFileApi5Envelope](ee-api-models/verification-file-api5-envelope.ts)
 - [VerificationFileDownload](ee-api-models/verification-file-download.ts)
 - [VerificationFileDownloadApi5Envelope](ee-api-models/verification-file-download-api5-envelope.ts)
 - [VerificationFileListApi5Envelope](ee-api-models/verification-file-list-api5-envelope.ts)
 - [VerificationFileStart](ee-api-models/verification-file-start.ts)
 - [VerificationFileStartApi5Envelope](ee-api-models/verification-file-start-api5-envelope.ts)
 - [VerificationFileState](ee-api-models/verification-file-state.ts)
 - [VerificationFileUpload](ee-api-models/verification-file-upload.ts)
 - [WebhookChanges](ee-api-models/webhook-changes.ts)
 - [WebhookDelivery](ee-api-models/webhook-delivery.ts)
 - [WebhookDetails](ee-api-models/webhook-details.ts)
 - [WebhookDetailsApi5Envelope](ee-api-models/webhook-details-api5-envelope.ts)
 - [WebhookDetailsListApi5Envelope](ee-api-models/webhook-details-list-api5-envelope.ts)
 - [WebhookEventChanges](ee-api-models/webhook-event-changes.ts)
 - [WebhookEvents](ee-api-models/webhook-events.ts)
 - [WebhookEventsToAdd](ee-api-models/webhook-events-to-add.ts)
 - [WebhookToAdd](ee-api-models/webhook-to-add.ts)


</details>
<!-- END GENERATED:models -->

## Building from source

```bash
npm install
npm run build
```

`npm run build` compiles the TypeScript sources into `dist/` with `tsc`.

## Versioning

<!-- BEGIN GENERATED:versioning -->
The SDK follows the Elastic Email API v5. Package versions are listed on [npm](https://www.npmjs.com/package/@elasticemail/elasticemail-client-ts-axios?activeTab=versions) and release notes in [GitHub Releases](https://github.com/ElasticEmail/elasticemail-ts-axios/releases).

<details>
<summary>Build details</summary>

- API version: 5.0.0
- SDK version: 5.0.0
- Generator version: 7.27.0
- Build package: `org.openapitools.codegen.languages.TypeScriptAxiosClientCodegen`

</details>
<!-- END GENERATED:versioning -->

## Contributing

<!-- BEGIN GENERATED:contributing -->
Contributions are welcome! Most of this SDK is generated from the Elastic Email OpenAPI specification, so please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

- 🐛 [Report a bug](https://github.com/ElasticEmail/elasticemail-ts-axios/issues/new?template=bug_report.md)
- 💡 [Request a feature](https://github.com/ElasticEmail/elasticemail-ts-axios/issues/new?template=feature_request.md)
- 🔒 [Report a security issue](SECURITY.md)

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md).
<!-- END GENERATED:contributing -->

## Support

<!-- BEGIN GENERATED:support -->
> [!IMPORTANT]
> The fastest way to get help is the **chat widget on [elasticemail.com](https://elasticemail.com)**. Our support team can help with your account, sending, deliverability and API questions.

- 💬 [Chat with support on elasticemail.com](https://elasticemail.com) (preferred)
- 📚 [API documentation](https://docs.elasticemail.com/docs/api-reference/v5)
- 🧪 [Examples repository](https://github.com/ElasticEmail/elasticemail-examples)
- 🐛 [GitHub issues](https://github.com/ElasticEmail/elasticemail-ts-axios/issues), for bugs in this SDK only
<!-- END GENERATED:support -->

## License

<!-- BEGIN GENERATED:license -->
Released under the [MIT License](LICENSE). Copyright © 2021–2026 Elastic Email.
<!-- END GENERATED:license -->
