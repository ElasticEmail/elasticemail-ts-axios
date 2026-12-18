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

/**
 * Add contacts
 * Example of adding up to 1000 contacts
 * You can pass an array with contact details
 * Give list names, or none to add the contacts to no list
 */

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