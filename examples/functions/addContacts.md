# Add Contacts

This is a guide how to add up to 1000 new contacts to your account in an easy way using JavaScript or TypeScript.

*Required Access Level: ModifyContacts*

## What's a contact?
It is a recipient of your emails. Contacts can be grouped by created segments or lists.

## Preparation
Create a new TypeScript file `snippet.ts` and open it in editor of your preference eg. Visual Studio Code (https://code.visualstudio.com/)

## Let's dig into the code

Put the below code to your file.

Import classes and interfaces you want to use:

```javascript
import { Configuration, ContactsApi, type ContactToAdd } from '@elasticemail/elasticemail-client-ts-axios';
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

Create an instance of ContactsApi that will be used to add contacts.

```javascript
const contactsApi = new ContactsApi(config);
```

Create an array with maximum 1000 contacts. Field 'Email' is required.

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/contacts/add-contacts

```javascript
const contacts = [{
    Email: "example@address.com",
    FirstName: "John",
    LastName: "Smith"
  },
  {
    Email: "test@address.com",
    FirstName: "Test",
    LastName: "Test"
  }
]; // interface ContactToAdd[] from '@elasticemail/elasticemail-client-ts-axios'
```

You can pass an existing list names, otherwise contacts won't be added to any list (if you pass an empty array).

```javascript
const listNames = ["My list"]; // string[]
```

Create a function calling `contactsPost` method from the API to add contacts. You may include console logs called when response comes back.
In case of error it will display the HTTP status and the error `code`, otherwise it will display a success message and chosen details about newly created campaign.

```javascript
const addContacts = (contacts: ContactToAdd[], listNames: string[]): void => {
    contactsApi.contactsPost({ Contacts: contacts, ListNames: listNames }).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
}
```

And finally, call `addContacts` function with proper arguments: 

```javascript
addContacts(contacts, listNames);
```


## The whole code to copy and paste:

```javascript
/* Initialization */
import { Configuration, ContactsApi, type ContactToAdd } from '@elasticemail/elasticemail-client-ts-axios';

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

const contacts = [{
    Email: "example@address.com",
    FirstName: "John",
    LastName: "Smith"
  },
  {
    Email: "test@address.com",
    FirstName: "Test",
    LastName: "Test"
  }
]; // interface ContactToAdd[] from '@elasticemail/elasticemail-client-ts-axios'

const listNames = ["My list"]; // string[]

const addContacts = (contacts: ContactToAdd[], listNames: string[]): void => {
  contactsApi.contactsPost({ Contacts: contacts, ListNames: listNames }).then((response) => {
      console.log('API called successfully.');
      console.log(response.data.data);
  }).catch((error) => {
      console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
  });
};

addContacts(contacts, listNames)
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
npx tsx snippet.ts
```
