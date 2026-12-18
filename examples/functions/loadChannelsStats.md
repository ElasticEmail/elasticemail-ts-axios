# Load Channels Statistics

This is a guide how to load statistics for each channel from your account in an easy way using JavaScript or TypeScript.

*Required Access Level: ViewChannels*

## What statistics can you get?
When you send emails with SMTP or API, we organize your email flow by channels and create statistics reports for each channel. Reports iclude eg. number of emails sent, delivered, opened, unsubscribed, number of clicked messages etc.

## Preparation
Create a new TypeScript file `snippet.ts` and open it in editor of your preference eg. Visual Studio Code (https://code.visualstudio.com/)

## Let's dig into the code

Put the below code to your file.

Import classes and interfaces you want to use:

```javascript
import { Configuration, StatisticsApi } from '@elasticemail/elasticemail-client-ts-axios';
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

Create an instance of StatisticsApi that will be used to load channels statistics.

```javascript
const statisticsApi = new StatisticsApi(config);
```

Specify report pagination options:
- limit – maximum returned items, from 1 to 1000 (50 when left out)
- offset – how many items should be skipped from begging

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/statistics/list-channel-statistics

This example will show how to fetch information about your all campaigns.

```javascript
const limit = 50; // number, 1 to 1000
const offset = 0; // number
```

Create a function calling `statisticsChannelsGet` method from the API to load channels statistics. You may include console logs called when response comes back.
In case of error it will display the HTTP status and the error `code`, otherwise it will display a success message and chosen details about newly created campaign.

```javascript
const loadChannelsStats = (limit: number, offset: number): void => {
    statisticsApi.statisticsChannelsGet(limit, offset).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};
```

And finally, call `loadChannelsStats` function with proper arguments: 

```javascript
loadChannelsStats(limit, offset);
```


## The whole code to copy and paste:

```javascript
/* Initialization */
import { Configuration, StatisticsApi } from '@elasticemail/elasticemail-client-ts-axios';

/* Read your API key from the ELASTICEMAIL_API_KEY environment variable */

const apiKey = process.env.ELASTICEMAIL_API_KEY;
if (!apiKey) {
    console.error('Set the ELASTICEMAIL_API_KEY environment variable to your Elastic Email API key.');
    process.exit(1);
}

const config = new Configuration({
    apiKey: apiKey
});

const statisticsApi = new StatisticsApi(config);

const limit = 50; // number, 1 to 1000
const offset = 0; // number

const loadChannelsStats = (limit: number, offset: number): void => {
    statisticsApi.statisticsChannelsGet(limit, offset).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};

loadChannelsStats(limit, offset)
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
npx tsx snippet.ts
```
