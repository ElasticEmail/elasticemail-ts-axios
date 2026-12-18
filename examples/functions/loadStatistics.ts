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

/**
 * Load statistics
 * Example of loading basic statistics
 */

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