const fs = require('fs');
const https = require('https');

const url = 'https://api.sleeper.app/v1/players/nfl';

https
    .get(url, (res) => {
        let data = '';

        res.on('data', (chunk) => {
            data += chunk; // accumulate data chunks
        });

        res.on('end', () => {
            try {
                fs.writeFileSync('players.json', data);
                console.log('✅ players.json saved successfully!');
            } catch (err) {
                console.error('❌ Error saving file:', err);
            }
        });
    })
    .on('error', (err) => {
        console.error('❌ Request error:', err);
    });
