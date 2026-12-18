# Add List

This is a guide how to add new list of contacts to your account in an easy way using JavaScript or TypeScript.

*Required Access Level: ModifyContacts*

## What's a list?
Lists are static sets of contacts that can be managed manually. Segments are sets of contacts that dynamically change based on the segment's query.

## Preparation
Create a new TypeScript file `snippet.ts` and open it in editor of your preference eg. Visual Studio Code (https://code.visualstudio.com/)

## Let's dig into the code

Put the below code to your file.

Import classes and interfaces you want to use:

```javascript
import { Coonfiguration, ListsApi, type ListToAdd } from '@elasticemail/elasticemail-client-ts-axios';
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

Create an instance of ListsApi that will be used to add list.

```javascript
const listsApi = new ListsApi(config);
```

Create an object with new list details. `Name` field is required.

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/lists/add-list

```javascript
const listToAdd = {
    Name: "New list",
    AllowUnsubscribe: true,
    Emails: ["example@address.com"] // existing emails, or empty for an empty list
}; // interface ListToAdd from '@elasticemail/elasticemail-client-ts-axios'
```

Create a function calling `listsPost` method from the API to add new list. You may include console logs called when response comes back.
In case of error it will display the HTTP status and the error `code`, otherwise it will display a success message and chosen details about newly created campaign.

```javascript
const addList = (listToAdd: ListToAdd): void => {
    listsApi.listsPost(listToAdd).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
}
```

And finally, call `addList` function with proper arguments: 

```javascript
addList(listToAdd);
```


## The whole code to copy and paste:

```javascript
/* Initialization */
import { Configuration, ListsApi, type ListToAdd } from '@elasticemail/elasticemail-client-ts-axios';

/* Read your API key from the ELASTICEMAIL_API_KEY environment variable */

const apiKey = process.env.ELASTICEMAIL_API_KEY;
if (!apiKey) {
    console.error('Set the ELASTICEMAIL_API_KEY environment variable to your Elastic Email API key.');
    process.exit(1);
}

const config = new Configuration({
    apiKey: apiKey
});

const listsApi = new ListsApi(config);

const listToAdd = {
    Name: "New list",
    AllowUnsubscribe: true,
    Emails: ["example@address.com"] // existing emails, or empty for an empty list
  }; // interface ListToAdd from '@elasticemail/elasticemail-client-ts-axios'

const addList = (listToAdd: ListToAdd): void => {
    listsApi.listsPost(listToAdd).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};

addList(listToAdd)
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
npx tsx snippet.ts
```
