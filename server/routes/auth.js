const express    = require('express');
const router     = express.Router();
const { callSAP } = require('../config/soapHelper');
const sapServices = require('../config/sapServices');

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { kunnr, password } = req.body;

  if (!kunnr || !password) {
    return res.status(400).json({
      status:  'E',
      message: 'Customer ID and password are required'
    });
  }

  const result = await callSAP(
    sapServices.login.wsdl,
    sapServices.login.method,
    {
      IV_KUNNR:    kunnr,
      IV_PASSWORD: password
    }
  );

  if (!result.success) {
    return res.status(500).json({
      status:  'E',
      message: result.error
    });
  }

  res.json({
    status:  result.data.EV_STATUS,
    message: result.data.EV_MESSAGE
  });
});

module.exports = router;