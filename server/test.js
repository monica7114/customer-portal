const http = require('http');

const creds = Buffer.from('K902006:Monica@7114').toString('base64');

const options = {
  hostname: 'AZKTLDS5CP.kcloud.com',
  port: 8000,
  path: '/sap/bc/srt/scs/sap/zcust_login7_sd?sap-client=100',
  headers: { 'Authorization': 'Basic ' + creds }
};

http.get(options, (r) => {
  let data = '';
  r.on('data', chunk => data += chunk);
  r.on('end', () => {
    console.log('STATUS:', r.statusCode);
    console.log('RESPONSE:', data.substring(0, 500));
  });
}).on('error', e => console.log('ERROR:', e.message));