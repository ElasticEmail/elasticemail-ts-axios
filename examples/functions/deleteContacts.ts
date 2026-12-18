/* Initialization */
import { Configuration, ContactsApi, type ContactSelectionByEmails } from '@elasticemail/elasticemail-client-ts-axios';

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
 * Delete contacts
 * Example of deleting contacts in bulk, by a list of email addresses
 * Required Access Level: ModifyContacts
 */

const contactsApi = new ContactsApi(config);

const contactSelection: ContactSelectionByEmails = {
    Emails: ['example@address.com', 'example2@address.com']
}; // to delete contacts matching a rule use contactsDeleteByRulePost

const deleteContacts = (contactSelection: ContactSelectionByEmails): void => {
    contactsApi.contactsDeletePost(contactSelection).then((response) => {
        console.log('API called successfully.');
        console.log('Contacts deleted.');
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};

deleteContacts(contactSelection);
