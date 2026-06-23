const express     = require('express');
const router      = express.Router();
const { callSAP } = require('../config/soapHelper');
const sapServices = require('../config/sapServices');

// GET /api/financial/invoices/:kunnr
router.get('/invoices/:kunnr', async (req, res) => {
  const { kunnr } = req.params;
  const result = await callSAP(
    sapServices.invoice.wsdl,
    sapServices.invoice.method,
    { IV_KUNNR: kunnr }
  );
  if (!result.success) {
    return res.status(500).json({ status: 'E', message: result.error });
  }
  res.json({ status: 'S', data: result.data.ET_INVOICE?.item || [] });
});

// GET /api/financial/aging/:kunnr
router.get('/aging/:kunnr', async (req, res) => {
  const { kunnr } = req.params;
  const result = await callSAP(
    sapServices.aging.wsdl,
    sapServices.aging.method,
    { IV_KUNNR: kunnr }
  );
  if (!result.success) {
    return res.status(500).json({ status: 'E', message: result.error });
  }
  res.json({ status: 'S', data: result.data.ET_AGING?.item || [] });
});

// GET /api/financial/memo/:kunnr
router.get('/memo/:kunnr', async (req, res) => {
  const { kunnr } = req.params;
  const result = await callSAP(
    sapServices.memo.wsdl,
    sapServices.memo.method,
    { IV_KUNNR: kunnr }
  );
  if (!result.success) {
    return res.status(500).json({ status: 'E', message: result.error });
  }
  res.json({ status: 'S', data: result.data.ET_MEMO?.item || [] });
});

// GET /api/financial/salesdata/:kunnr
router.get('/salesdata/:kunnr', async (req, res) => {
  const { kunnr } = req.params;
  const result = await callSAP(
    sapServices.salesdata.wsdl,
    sapServices.salesdata.method,
    { IV_KUNNR: kunnr }
  );
  if (!result.success) {
    return res.status(500).json({ status: 'E', message: result.error });
  }
  res.json({
    status:        'S',
    totalOrders:   result.data.EV_TOTAL_ORDERS,
    totalValue:    result.data.EV_TOTAL_VALUE,
    currency:      result.data.EV_CURRENCY,
    totalInvoices: result.data.EV_TOTAL_INVOICES,
    openItems:     result.data.EV_OPEN_ITEMS
  });
});

// GET /api/financial/invoice-pdf/:kunnr/:vbeln
router.get('/invoice-pdf/:kunnr/:vbeln', async (req, res) => {
  const { kunnr, vbeln } = req.params;
  const result = await callSAP(
    sapServices.invoicePdf.wsdl,
    sapServices.invoicePdf.method,
    {
      IV_KUNNR: kunnr,
      IV_VBELN: vbeln
    }
  );

  if (!result.success) {
    return res.status(500).json({ status: 'E', message: result.error });
  }

  if (result.data.EV_STATUS === 'E') {
    return res.status(400).json({
      status:  'E',
      message: result.data.EV_MESSAGE
    });
  }

  // EV_PDF comes as base64 from SAP XSTRING via SOAP
  const pdfBase64 = result.data.EV_PDF;

  res.json({
    status:  'S',
    pdf:     pdfBase64,
    message: result.data.EV_MESSAGE
  });
});

module.exports = router;