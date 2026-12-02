const fs = require('node:fs');
const path = require('node:path');

const dataDir = path.join(__dirname, '..', '..', 'data');
const statePath = path.join(dataDir, 'state.json');

function read() {
    try {
        return JSON.parse(fs.readFileSync(statePath, 'utf8'));
    } catch {
        return {};
    }
}

function write(state) {
    fs.mkdirSync(dataDir, { recursive: true });
    fs.writeFileSync(statePath, JSON.stringify(state, null, 2));
}

function get(key) {
    return read()[key];
}

function set(key, value) {
    write({ ...read(), [key]: value });
}

function remove(key) {
    const { [key]: _removed, ...rest } = read();
    write(rest);
}

module.exports = { get, set, remove };
