const express     = require('express');
const router      = express.Router();
const { callSAP } = require('../config/soapHelper');
const sapServices = require('../config/sapServices');

// GET /api/dashboard/inquiry/:kunnr
router.get('/inquiry/:kunnr', async (req, res) => {
  const { kunnr } = req.params;
  const result = await callSAP(
    sapServices.inquiry.wsdl,
    sapServices.inquiry.method,
    { IV_KUNNR: kunnr }
  );
  if (!result.success) {
    return res.status(500).json({ status: 'E', message: result.error });
  }
  res.json({
    status: 'S',
    data:   result.data.ET_ENQUIRY?.item || []
  });
});

// GET /api/dashboard/salesorders/:kunnr
router.get('/salesorders/:kunnr', async (req, res) => {
  const { kunnr } = req.params;
  const result = await callSAP(
    sapServices.salesorder.wsdl,
    sapServices.salesorder.method,
    { IV_KUNNR: kunnr }
  );
  if (!result.success) {
    return res.status(500).json({ status: 'E', message: result.error });
  }
  res.json({
    status: 'S',
    data:   result.data.ET_SALESORDER?.item || []
  });
});

// GET /api/dashboard/deliveries/:kunnr
router.get('/deliveries/:kunnr', async (req, res) => {
  const { kunnr } = req.params;
  const result = await callSAP(
    sapServices.delivery.wsdl,
    sapServices.delivery.method,
    { IV_KUNNR: kunnr }
  );
  if (!result.success) {
    return res.status(500).json({ status: 'E', message: result.error });
  }
  res.json({
    status: 'S',
    data:   result.data.ET_DELIVERY?.item || []
  });
});

module.exports = router;