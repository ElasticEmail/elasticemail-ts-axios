/* Initialization */
import { Configuration, TemplatesApi, type TemplateToSave } from '@elasticemail/elasticemail-client-ts-axios';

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
 * Add template
 * Example of adding new template
 */

const templatesApi = new TemplatesApi(config);

const templateToSave: TemplateToSave = {
    Name: 'New template',
    Subject: 'Default subject',
    Body: [{
      ContentType: 'HTML',
      Charset: 'utf-8',
      Content: '<div>My template</div>'
    }],
    TemplateScope: 'Personal',
}; // interface TemplateToSave from '@elasticemail/elasticemail-client-ts-axios'

const addTemplate = (templateToSave: TemplateToSave): void => {
    templatesApi.templatesPost(templateToSave).then((response) => {
        console.log('API called successfully.');
        console.log(response.data.data);
    }).catch((error) => {
        console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
    });
};

addTemplate(templateToSave)