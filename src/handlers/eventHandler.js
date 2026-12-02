const fs = require('node:fs');
const path = require('node:path');

const eventsDir = path.join(__dirname, '..', 'events');

module.exports = (client) => {
    const files = fs.readdirSync(eventsDir).filter(file => file.endsWith('.js'));

    for (const file of files) {
        const event = require(path.join(eventsDir, file));
        const listener = (...args) => event.execute(...args, client);

        if (event.once) {
            client.once(event.name, listener);
        } else {
            client.on(event.name, listener);
        }
    }
};
