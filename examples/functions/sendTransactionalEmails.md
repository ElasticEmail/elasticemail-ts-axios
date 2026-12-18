# Send Transactional Email

This is a guide how to send transactional emails in an easy way using JavaScript or TypeScript.

*Required Access Level: SendHttp*

## What's a transactional email?
This is automated email trigerred by actions done by the subscriber eg. registration, purchase receipts, other confirmations.

## Preparation
Create a new TypeScript file `snippet.ts` and open it in editor of your preference eg. Visual Studio Code (https://code.visualstudio.com/)

## Let's dig into the code

Put the below code to your file.

Import `randomUUID`, used to create an idempotency key, and the classes and interfaces you want to use:

```javascript
import { randomUUID } from 'node:crypto';
import { Configuration, EmailsApi, type TransactionalEmail } from '@elasticemail/elasticemail-client-ts-axios';
```

Read your API key from the `ELASTICEMAIL_API_KEY` environment variable, stop with a clear message if it isn't set, and create config with it (remember to check a required access level):

```javascript
const apiKey = process.env.ELASTICEMAIL_API_KEY;
if (!apiKey) {
    console.error('Set the ELASTICEMAIL_API_KEY environment variable to your Elastic Email API key.');
    process.exit(1);
}

const config = new Configuration({
    apiKey: apiKey
});
```

Create an instance of EmailsApi that will be used to send transactional emails.

```javascript
const emailsApi = new EmailsApi(config);
```

Specify email details:
- recipients
- content:
    - body parts
    - from email – it needs to be your validated email address
    - email subject

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/emails/send-transactional-email


```javascript
const transactionalEmail: TransactionalEmail = {
    Recipients: { 
      To: ["example@address.com"] // maximum 50 recipients
    },
    Content: {
      Body: [
        {
          ContentType: "Html",
          Charset: "utf-8",
          Content: "<strong>Example content<strong>"
        },
        {
          ContentType: "PlainText",
          Charset: "utf-8",
          Content: "Example content"
        }
      ],
      From: "myemail@address.com",
      Subject: "Example transactional email"
    }
}; // interface TransactionalEmail from '@elasticemail/elasticemail-client-ts-axios'
```

Create an idempotency key for this send. If the request times out, retry it with the same message and the same key, and the email won't be delivered twice.

```javascript
const idempotencyKey = randomUUID();
```

Create a function calling `emailsTransactionalPost` method from the API to send transactional emails. You may include console logs called when response comes back.
In case of error it will display the HTTP status and the error `code`, otherwise it will display the `TransactionID` and the idempotency key.

```javascript
const sendTransactionalEmails = (transactionalEmail: TransactionalEmail, idempotencyKey: string): void => {
  emailsApi.emailsTransactionalPost(transactionalEmail, idempotencyKey).then((response) => {
      console.log(`Email sent. TransactionID: ${response.data.data.TransactionId}`);
      console.log(`Idempotency-Key: ${idempotencyKey}`);
  }).catch((error) => {
      console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
  });
};
```

And finally, call `sendTransactionalEmails` function with proper arguments: 

```javascript
sendTransactionalEmails(transactionalEmail, idempotencyKey);
```


## The whole code to copy and paste:

```javascript
/* Initialization */
import { randomUUID } from 'node:crypto';
import { Configuration, EmailsApi, type TransactionalEmail } from '@elasticemail/elasticemail-client-ts-axios';

/* Read your API key from the ELASTICEMAIL_API_KEY environment variable */

const apiKey = process.env.ELASTICEMAIL_API_KEY;
if (!apiKey) {
    console.error('Set the ELASTICEMAIL_API_KEY environment variable to your Elastic Email API key.');
    process.exit(1);
}

const config = new Configuration({
    apiKey: apiKey
});

const emailsApi = new EmailsApi(config);

const transactionalEmail: TransactionalEmail = {
    Recipients: { 
      To: ["example@address.com"] // maximum 50 recipients
    },
    Content: {
      Body: [
        {
          ContentType: "Html",
          Charset: "utf-8",
          Content: "<strong>Example content<strong>"
        },
        {
          ContentType: "PlainText",
          Charset: "utf-8",
          Content: "Example content"
        }
      ],
      From: "myemail@address.com",
      Subject: "Example transactional email"
    }
  }; // interface TransactionalEmail from '@elasticemail/elasticemail-client-ts-axios'

const sendTransactionalEmails = (transactionalEmail: TransactionalEmail, idempotencyKey: string): void => {
  emailsApi.emailsTransactionalPost(transactionalEmail, idempotencyKey).then((response) => {
      console.log(`Email sent. TransactionID: ${response.data.data.TransactionId}`);
      console.log(`Idempotency-Key: ${idempotencyKey}`);
  }).catch((error) => {
      console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
  });
};

const idempotencyKey = randomUUID();

sendTransactionalEmails(transactionalEmail, idempotencyKey);
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
npx tsx snippet.ts
```
