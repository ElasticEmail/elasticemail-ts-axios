# Update Campaign

This is a guide how to update existing campaign in an easy way using JavaScript or TypeScript.

*Required Access Level: ModifyCampaigns*

## What's a campaign?
It is sending an email to the group of contacts. To send a campaign you must first create a template (which becomes the email) and you need contacts (the people who receive the email).

## Preparation
Create a new TypeScript file `snippet.ts` and open it in editor of your preference eg. Visual Studio Code (https://code.visualstudio.com/)

## Let's dig into the code

Put the below code to your file.

Import classes and interfaces you want to use:

```javascript
import { Configuration, CampaignsApi, type CampaignToSave } from '@elasticemail/elasticemail-client-ts-axios';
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

Create an instance of CampaignsApi that will be used to update campaign details.

```javascript
const campaignsApi = new CampaignsApi(config);
```

Specify name of the campaign you want to update.

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/campaigns/update-campaign


```javascript
const campaignName = "example"; // string
```

Create a campaign object to put in place of a current version:
- Name: defines campaign name by which you can identify it later
- Recipients: define your audience
- Conent: define your message details
- Status: define status in which campaign should be created

Send will be triggered immediately or postponed, depending on given options. 
Because we define `Status` as `Draft`, so in this case it will be postponed and campaign will be added to drafts.

```javascript
const updatedCampaign: CampaignToSave = {
    Name: 'Example', // the same as campaignName: API v5 doesn't rename a campaign
    Recipients: {
      ListNames: ["my list name"],
    },
    Content: [{
      From: 'myemail@address.com',
      ReplyTo: 'myemail@address.com',
      TemplateName: "your_template",
      Subject: 'Updated campaign'
    }],
    Status: "Draft"
}; // interface CampaignToSave from '@elasticemail/elasticemail-client-ts-axios'
```

Create a function calling `campaignsByCampaignnamePut` method from the API to update campaign details. You may include console logs called when response comes back.
In case of error it will display the HTTP status and the error `code`, otherwise it will display a success message and chosen details about newly created campaign.

```javascript
const updateCampaign = (campaignName: string, updatedCampaign: CampaignToSave): void => {
  campaignsApi.campaignsByCampaignnamePut(campaignName, updatedCampaign).then((response) => {
      console.log('API called successfully.');
      console.log(response.data.data);
  }).catch((error) => {
      console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
  });
};
```

And finally, call `updateCampaign` function with proper arguments: 

```javascript
updateCampaign(campaignName, updatedCampaign)
```


## The whole code to copy and paste:

```javascript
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

const campaignsApi = new CampaignsApi(config);

const campaignName = 'Example'; // string
const updatedCampaign: CampaignToSave = {
    Name: 'Example', // the same as campaignName: API v5 doesn't rename a campaign
    Recipients: {
      ListNames: ["my list name"],
    },
    Content: [{
      From: 'myemail@address.com',
      ReplyTo: 'myemail@address.com',
      TemplateName: "your_template",
      Subject: 'Updated campaign'
    }],
    Status: "Draft"
}; // interface CampaignToSave from '@elasticemail/elasticemail-client-ts-axios'

const updateCampaign = (campaignName: string, updatedCampaign: CampaignToSave): void => {
  campaignsApi.campaignsByCampaignnamePut(campaignName, updatedCampaign).then((response) => {
      console.log('API called successfully.');
      console.log(response.data.data);
  }).catch((error) => {
      console.error(`Elastic Email API error ${error.response?.status}: ${error.response?.data?.code}`);
  });
};

updateCampaign(campaignName, updatedCampaign)
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
npx tsx snippet.ts
```
