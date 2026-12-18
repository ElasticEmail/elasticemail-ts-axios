/* Initialization */
import { Configuration, CampaignsApi, type CampaignToSave } from '@elasticemail/elasticemail-client-ts-axios';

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
 * Add Campaign
 * Example of creating new campaign
 */

const campaignsApi = new CampaignsApi(config);

const newCampaign: CampaignToSave = {
    Name: 'New campaign',
    Recipients: {
      ListNames: ["my list name"],
    },
    Content: [{
      From: 'myemail@address.com',
      ReplyTo: 'myemail@address.com',
      TemplateName: "your_template",
      Subject: 'Hello'
    }],
    Status: "Draft"
}; // interface CampaignToSave from '@elasticemail/elasticemail-client-ts-axios'

const addCampaign = (newCampaign: CampaignToSave): void => {
  campaignsApi.campaignsPost(newCampaign).then((response) => {
      console.log('API called successfully.');
      console.log(response.data.data);
  }).catch((error) => {
      console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
  });
};

addCampaign(newCampaign);