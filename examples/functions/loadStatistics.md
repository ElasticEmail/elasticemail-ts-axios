# Load Statistics

This is a guide how to load basic delivery statistics from your account in an easy way using JavaScript or TypeScript.

*Required Access Level: ViewReports*

## What statistics can you get?
When you send emails to your audience we create some statistics reports for you eg. number of emails sent, delivered/bounced/unsubscribed messages etc.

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

Create an instance of StatisticsApi that will be used to load basic statistics.

```javascript
const statisticsApi = new StatisticsApi(config);
```

Specify date range from which you want to get a report:
- from date
- to date – optional

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/statistics/load-account-statistics

```javascript
const fromDate = '2026-11-01T00:00:00Z'; // string
const toDate = '2026-11-30T00:00:00Z'; // string or null, optional
```

Create a function calling `statisticsGet` method from the API to load statistics. You may include console logs called when response comes back.
In case of error it will display the HTTP status and the error `code`, otherwise it will display the date range and the main counters.

```javascript
const loadStatistics = (fromDate: string, toDate?: string): void => {
    statisticsApi.statisticsGet(fromDate, toDate).then((response) => {
        const stats = response.data.data;
        console.log('Statistics from 2026-11-01 to 2026-11-30');
        console.log(`Recipients: ${stats.Recipients}`);
        console.log(`Delivered: ${stats.Delivered}`);
        console.log(`Opened: ${stats.Opened}`);
        console.log(`Clicked: ${stats.Clicked}`);
        console.log(`Bounced: ${stats.Bounced}`);
        console.log(`Unsubscribed: ${stats.Unsubscribed}`);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};
```

And finally, call `loadStatistics` function with proper arguments: 

```javascript
loadStatistics(fromDate, toDate);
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

/* dates in YYYY-MM-DDThh:mm:ssZ format */
const fromDate = '2026-11-01T00:00:00Z'; // string
const toDate = '2026-11-30T00:00:00Z'; // string or null, optional

const loadStatistics = (fromDate: string, toDate?: string): void => {
    statisticsApi.statisticsGet(fromDate, toDate).then((response) => {
        const stats = response.data.data;
        console.log('Statistics from 2026-11-01 to 2026-11-30');
        console.log(`Recipients: ${stats.Recipients}`);
        console.log(`Delivered: ${stats.Delivered}`);
        console.log(`Opened: ${stats.Opened}`);
        console.log(`Clicked: ${stats.Clicked}`);
        console.log(`Bounced: ${stats.Bounced}`);
        console.log(`Unsubscribed: ${stats.Unsubscribed}`);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};

loadStatistics(fromDate, toDate)
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
npx tsx snippet.ts
```
