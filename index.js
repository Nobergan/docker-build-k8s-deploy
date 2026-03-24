const express = require('express');
const os = require('os');

const app = express();

function getPrimaryIPv4() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if ((iface.family === 'IPv4' || iface.family === 4) && !iface.internal) {
                return iface.address;
            }
        }
    }
    return '127.0.0.1';
}

app.get('/', (req, res) => {
    const hostname = os.hostname();
    const ip = getPrimaryIPv4();
    res.send(`${hostname} ${ip}`);
});

app.listen(80, '0.0.0.0', () => {
    console.log('Server is running on port 80');
});
