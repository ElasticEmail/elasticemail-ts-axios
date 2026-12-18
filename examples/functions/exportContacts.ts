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

/**
 * Export contacts
 * Example of exporting selected contacts to downloadable file
 */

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