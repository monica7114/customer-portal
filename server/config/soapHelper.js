process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
const soap = require('soap');
const https = require('https');
const http = require('http');

const SAP_USER = '########';
const SAP_PASS = '########';

async function callSAP(wsdlUrl, method, params) {
  try {
    console.log('Attempting to connect to:', wsdlUrl);
    console.log('Calling method:', method);
    console.log('With params:', params);

    // Encode credentials for basic auth
    const credentials = Buffer.from(`${SAP_USER}:${SAP_PASS}`).toString('base64');

    const client = await soap.createClientAsync(wsdlUrl, {
      wsdl_options: {
        headers: {
          'Authorization': `Basic ${credentials}`
        },
        rejectUnauthorized: false
      }
    });

    console.log('Client created successfully');
    client.setSecurity(new soap.BasicAuthSecurity(SAP_USER, SAP_PASS));

    const result = await client[method + 'Async'](params);
    console.log('Result:', JSON.stringify(result[0]));
    return { success: true, data: result[0] };

  } catch (error) {
    console.log('Full error:', error.message);
    return { success: false, error: error.message };
  }
}

module.exports = { callSAP };
