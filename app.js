require('dotenv').config();

const { App } = require('@slack/bolt');
const axios = require('axios');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true,
});

// PING COMMAND
app.command('/the-service-bot-ping', async ({ ack, respond }) => {
  await ack();

  await respond({
    text: 'Service Bot reporting for duty ⚡'
  });
});

// HELP COMMAND
app.command('/the-service-bot-help', async ({ ack, respond }) => {
  await ack();

  await respond({
    text:
`Available Commands:

/the-service-bot-ping
→ Check if the bot is online

/the-service-bot-help
→ Show available commands

/the-service-bot-catfact
→ Get a random cat fact

/the-service-bot-joke
→ Get a random joke`
  });
});

// CAT FACT COMMAND
app.command('/the-service-bot-catfact', async ({ ack, respond }) => {
  await ack();

  try {
    const response =
      await axios.get(
        'https://catfact.ninja/fact'
      );

    await respond({
      text:
`🐱 Cat Fact

${response.data.fact}`
    });

  } catch (err) {

    await respond({
      text:
'Failed to fetch a cat fact.'
    });

  }
});

// JOKE COMMAND
app.command('/the-service-bot-joke', async ({ ack, respond }) => {
  await ack();

  try {

    const response =
      await axios.get(
        'https://official-joke-api.appspot.com/random_joke'
      );

    await respond({
      text:
`${response.data.setup}

${response.data.punchline}`
    });

  } catch (err) {

    await respond({
      text:
'Failed to fetch a joke.'
    });

  }
});

// START BOT
(async () => {
  await app.start();

  console.log('⚡ Slack bot is running!');
})();