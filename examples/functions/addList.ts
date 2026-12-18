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

/**
 * Add list
 * Example of creating new list from existing contact emails
 */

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