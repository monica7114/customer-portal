const sapServices = {
  login:     { wsdl: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_login7_sd?sap-client=100',     method: 'ZCUST_LOGIN7'    },
  profile:   { wsdl: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_profile7_sd?sap-client=100',   method: 'ZCUST_PROFILE7'  },
  inquiry:   { wsdl: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_enquiry7_sd?sap-client=100',   method: 'ZCUST_ENQUIRY7'  },
  salesorder:{ wsdl: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_salesord7_sd?sap-client=100',  method: 'ZCUST_SALESORD7' },
  delivery:  { wsdl: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_delivery7_sd?sap-client=100',  method: 'ZCUST_DELIVERY7' },
  invoice:   { wsdl: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_invoice7_sd?sap-client=100',   method: 'ZCUST_INVOICE7'  },
  aging:     { wsdl: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_aging7_sd?sap-client=100',     method: 'ZCUST_AGING7'    },
  memo:      { wsdl: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_memo7_sd?sap-client=100',      method: 'ZCUST_MEMO7'     },
  salesdata: { wsdl: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_salesdata7_sd?sap-client=100', method: 'ZCUST_SALESDATA7'},
  invoicePdf: {
  wsdl: 'http://azktlds5cp.kcloud.com:8000/sap/bc/srt/wsdl/flv_10002A1011D1/bndg_url/sap/bc/srt/scs/sap/zcust_inv7_formrfc_sd?sap-client=100',
  method: 'ZCUST_INV7_FORMRFC'
}
};

module.exports = sapServices;