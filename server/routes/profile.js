const express     = require('express');
const router      = express.Router();
const { callSAP } = require('../config/soapHelper');
const sapServices = require('../config/sapServices');

// GET /api/profile/:kunnr
router.get('/:kunnr', async (req, res) => {
  const { kunnr } = req.params;

  const result = await callSAP(
    sapServices.profile.wsdl,
    sapServices.profile.method,
    { IV_KUNNR: kunnr }
  );

  if (!result.success) {
    return res.status(500).json({ status: 'E', message: result.error });
  }

  res.json({
    status:  result.data.EV_STATUS,
    message: result.data.EV_MESSAGE,
    name:    result.data.EV_NAME,
    city:    result.data.EV_CITY,
    country: result.data.EV_COUNTRY,
    phone:   result.data.EV_PHONE,
    email:   result.data.EV_EMAIL
  });
});

module.exports = router;