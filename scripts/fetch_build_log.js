const fs = require('fs');
const path = require('path');
const os = require('os');
const https = require('https');

const state = JSON.parse(fs.readFileSync(path.join(os.homedir(), '.expo', 'state.json'), 'utf8'));
const token = state.auth?.sessionSecret;

const query = JSON.stringify({
  query: `query {
  __type(name: "Build") {
    fields {
      name
    }
  }
}`,
  variables: { buildId: '2a9d74d2-444a-4ecc-8bf8-e3e60bcad477' }
});

const req = https.request({
  hostname: 'api.expo.dev',
  path: '/graphql',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'expo-session': token,
  }
}, (res) => {
  let data = '';
  res.on('data', d => data += d);
  res.on('end', () => {
    try {
      const resJson = JSON.parse(data);
      console.log('Result:', JSON.stringify(resJson, null, 2));
      const logUrl = resJson.data?.builds?.byId?.logUrl;
      if (logUrl) {
        https.get(logUrl, (lRes) => {
          let lData = '';
          lRes.on('data', c => lData += c);
          lRes.on('end', () => {
            fs.writeFileSync('build_fail_log.txt', lData);
            console.log('Saved build_fail_log.txt, total size:', lData.length);
          });
        });
      }
    } catch(e) {
      console.log('Raw:', data);
    }
  });
});
req.write(query);
req.end();
