require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] }); // Create a new client instance GU


client.once('clientReady', (client) => {
    console.log(`Ready! Logged in as ${client.user.tag}`);
});
client.on('messageCreate', message => {
    if (message.author.bot) return; // Ignore messages from bots

    if(message.content === 'hello bot') {
        message.reply('Hello, human!');
    }
    message.reply({
        content: 'Hello From Bot!'
    });
    console.log(message.content);
});
client.login(process.env.TOKEN);