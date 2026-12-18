# Load Template

This is a guide how to load template details in an easy way using JavaScript or TypeScript.
Template details you can get: type, created date, subject, body and template scope.

*Required Access Level: ViewTemplates*

## What's a template?
It is prepared and saved body of an email. It can be reused to send any number of emails.

## Preparation
Create a new TypeScript file `snippet.ts` and open it in editor of your preference eg. Visual Studio Code (https://code.visualstudio.com/)

## Let's dig into the code

Put the below code to your file.

Import classes and interfaces you want to use:

```javascript
import { Configuration, TemplatesApi } from '@elasticemail/elasticemail-client-ts-axios';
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

Create an instance of TemplatesApi that will be used to load template details.

```javascript
const templatesApi = new TemplatesApi(config);
```

Specify existing template name.

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/templates/get-template

```javascript
const templateName = 'My template' // string
```

Create a function calling `templatesByTemplatenameGet` method from the API to load template details. You may include console logs called when response comes back.
In case of error it will display the HTTP status and the error `code`, otherwise it will display a success message and chosen details about newly created campaign.

```javascript
const loadTemplate = (templateName: string): void => {
    templatesApi.templatesByTemplatenameGet(templateName).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};
```

And finally, call `loadTemplate` function with proper arguments: 

```javascript
loadTemplate(templateName);
```


## The whole code to copy and paste:

```javascript
/* Initialization */
import { Configuration, TemplatesApi } from '@elasticemail/elasticemail-client-ts-axios';

/* Read your API key from the ELASTICEMAIL_API_KEY environment variable */

const apiKey = process.env.ELASTICEMAIL_API_KEY;
if (!apiKey) {
    console.error('Set the ELASTICEMAIL_API_KEY environment variable to your Elastic Email API key.');
    process.exit(1);
}

const config = new Configuration({
    apiKey: apiKey
});

const templatesApi = new TemplatesApi(config);

const templateName = 'Example template'; // string

const loadTemplate = (templateName: string): void => {
    templatesApi.templatesByTemplatenameGet(templateName).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};

loadTemplate(templateName)
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
npx tsx snippet.ts
```
