# Export Contacts

This is a guide how to export selected contacts to downloadable file in an easy way using JavaScript or TypeScript.

*Required Access Level: Export*

## What's a contact?
It is a recipient of your emails. Contacts can be grouped by created segments or lists.

## Preparation
Create a new TypeScript file `snippet.ts` and open it in editor of your preference eg. Visual Studio Code (https://code.visualstudio.com/)

## Let's dig into the code

Put the below code to your file.

Import classes and interfaces you want to use:

```javascript
import { Configuration, ContactsApi, ContactExportFileFormat, ContactExportCompressionFormat } from '@elasticemail/elasticemail-client-ts-axios';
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

Create an instance of ContactsApi that will be used to export selected contacts.

```javascript
const contactsApi = new ContactsApi(config);
```

To export contacts specify a list of their emails, at most 1000. To export contacts matching a rule (eg. contacts list/segment or statuses) use `contactsExportByRulePost` instead, and `contactsExportAllPost` to export all contacts.

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/contacts/export-contacts

```javascript
const emails = ['example@example.com']; // string[], at most 1000
```

You also need to add some more options: file and compression format and file name.

```javascript
const fileFormat = 'Csv'; // interface ContactExportFileFormat: 'Csv' || 'Xml' || 'Json'
const compressionFormat = 'None'; // interface ContactExportCompressionFormat: 'None || 'Zip
const fileName = 'fileName.csv'; // name of your file including extension in string
```

Create a function calling `contactsExportPost` method from the API to export contacts. You may include console logs called when response comes back.
In case of error it will display the HTTP status and the error `code`, otherwise it will display a success message and chosen details about newly created campaign.

```javascript
const exportContacts = (emails: string[], fileFormat: ContactExportFileFormat, compressionFormat: ContactExportCompressionFormat, fileName: string): void => {
    contactsApi.contactsExportPost({ Emails: emails }, fileFormat, compressionFormat, fileName).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};
```

And finally, call `exportContacts` function with proper arguments: 

```javascript
exportContacts(emails, fileFormat, compressionFormat, fileName)
```


## The whole code to copy and paste:

```javascript
/* Initialization */
import { Configuration, ContactsApi, ContactExportFileFormat, ContactExportCompressionFormat } from '@elasticemail/elasticemail-client-ts-axios';

/* Read your API key from the ELASTICEMAIL_API_KEY environment variable */

const apiKey = process.env.ELASTICEMAIL_API_KEY;
if (!apiKey) {
    console.error('Set the ELASTICEMAIL_API_KEY environment variable to your Elastic Email API key.');
    process.exit(1);
}

const config = new Configuration({
    apiKey: apiKey
});

const contactsApi = new ContactsApi(config);

/* To export contacts matching a rule use contactsExportByRulePost, to export all contacts contactsExportAllPost. */
const emails = ['example@example.com']; // string[], at most 1000

const fileFormat = 'Csv'; // interface ContactExportFileFormat: 'Csv' || 'Xml' || 'Json'
const compressionFormat = 'None'; // interface ContactExportCompressionFormat: 'None || 'Zip
const fileName = 'fileName.csv'; // name of your file including extension in string

const exportContacts = (emails: string[], fileFormat: ContactExportFileFormat, compressionFormat: ContactExportCompressionFormat, fileName: string): void => {
    contactsApi.contactsExportPost({ Emails: emails }, fileFormat, compressionFormat, fileName).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};

exportContacts(emails, fileFormat, compressionFormat, fileName)
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
npx tsx snippet.ts
```
