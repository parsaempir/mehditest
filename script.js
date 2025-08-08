// Main JavaScript for portfolio dashboard

// Embedded dataset. The data below is generated from the provided Excel file
// and includes the latest available prices from public sources. Each entry
// represents an individual position with its current quantity, cost basis and
// current price at the time this app was built. If you want to update
// prices or quantities, you can do so directly in the input fields.
const rawData = {
  "positions": [
    {
      "symbol": "AAPL",
      "quantity": 8.616,
      "avg_cost": 211.17,
      "cost_basis": 1819.4407199999998,
      "category": "Stock",
      "current_price": 220.03,
      "equity": 1895.77848,
      "pnl": 76.33776000000012,
      "return_percent": 0.04195671733674298,
      "is_crypto": false
    },
    {
      "symbol": "AMZN",
      "quantity": 4.81,
      "avg_cost": 195.17,
      "cost_basis": 938.7676999999999,
      "category": "Stock",
      "current_price": 223.13,
      "equity": 1073.2552999999998,
      "pnl": 134.48759999999993,
      "return_percent": 0.1432597222933852,
      "is_crypto": false
    },
    {
      "symbol": "AOM",
      "quantity": 17.026,
      "avg_cost": 41.78,
      "cost_basis": 710.9882800000001,
      "category": "Stock",
      "current_price": 42.0,
      "equity": 715.092,
      "pnl": 4.103719999999906,
      "return_percent": 0.005772058627225246,
      "is_crypto": false
    },
    {
      "symbol": "AVAX",
      "quantity": 0.0379,
      "avg_cost": 26.39,
      "cost_basis": 0.999881,
      "category": "Crypto",
      "current_price": 23.27,
      "equity": 0.882533,
      "pnl": -0.11734799999999994,
      "return_percent": -0.11734937115206775,
      "is_crypto": true
    },
    {
      "symbol": "AXP",
      "quantity": 0.836,
      "avg_cost": 282.39,
      "cost_basis": 236.48004000000003,
      "category": "Stock",
      "current_price": 220.62,
      "equity": 184.85951999999998,
      "pnl": -51.62052000000005,
      "return_percent": -0.21823776341568647,
      "is_crypto": false
    },
    {
      "symbol": "BAR",
      "quantity": 0.78,
      "avg_cost": 19.3,
      "cost_basis": 15.054,
      "category": "Stock",
      "current_price": 23.24,
      "equity": 18.1272,
      "pnl": 3.073200000000001,
      "return_percent": 0.20418412414475508,
      "is_crypto": false
    },
    {
      "symbol": "BHC",
      "quantity": 44.887,
      "avg_cost": 7.78,
      "cost_basis": 349.81985999999996,
      "category": "Stock",
      "current_price": 12.64,
      "equity": 566.64868,
      "pnl": 216.82882000000006,
      "return_percent": 0.6198134844138328,
      "is_crypto": false
    },
    {
      "symbol": "BKR",
      "quantity": 1.54,
      "avg_cost": 36.56,
      "cost_basis": 56.3024,
      "category": "Stock",
      "current_price": 35.67,
      "equity": 54.9378,
      "pnl": -1.3645999999999955,
      "return_percent": -0.024249815235374862,
      "is_crypto": false
    },
    {
      "symbol": "BK",
      "quantity": 4.78,
      "avg_cost": 54.96,
      "cost_basis": 262.2988,
      "category": "Stock",
      "current_price": 60.35,
      "equity": 288.47300000000007,
      "pnl": 26.174200000000036,
      "return_percent": 0.09978270021662933,
      "is_crypto": false
    },
    {
      "symbol": "BLK",
      "quantity": 0.245,
      "avg_cost": 550.28,
      "cost_basis": 134.82139999999998,
      "category": "Stock",
      "current_price": 767.29,
      "equity": 187.00105,
      "pnl": 52.179650000000024,
      "return_percent": 0.38701535247644096,
      "is_crypto": false
    },
    {
      "symbol": "BLKCF",
      "quantity": 113.587,
      "avg_cost": 4.22,
      "cost_basis": 479.08352,
      "category": "Stock",
      "current_price": 0.72,
      "equity": 81.779,
      "pnl": -397.30451999999993,
      "return_percent": -0.8295719950848569,
      "is_crypto": false
    },
    {
      "symbol": "BX",
      "quantity": 0.22,
      "avg_cost": 112.05,
      "cost_basis": 24.651,
      "category": "Stock",
      "current_price": 121.75,
      "equity": 26.785,
      "pnl": 2.1339999999999962,
      "return_percent": 0.08658362479987926,
      "is_crypto": false
    },
    {
      "symbol": "CAPE",
      "quantity": 0.201,
      "avg_cost": 95.83,
      "cost_basis": 19.281830000000002,
      "category": "Stock",
      "current_price": 98.46,
      "equity": 19.783460000000002,
      "pnl": 0.5016300000000002,
      "return_percent": 0.026027449293890907,
      "is_crypto": false
    },
    {
      "symbol": "CARN",
      "quantity": 151.346,
      "avg_cost": 15.68,
      "cost_basis": 2373.07028,
      "category": "Stock",
      "current_price": 18.31,
      "equity": 2769.11426,
      "pnl": 396.04398,
      "return_percent": 0.16689403635367988,
      "is_crypto": false
    },
    {
      "symbol": "CERN",
      "quantity": 14.976,
      "avg_cost": 93.03,
      "cost_basis": 1392.11128,
      "category": "Stock",
      "current_price": 89.81,
      "equity": 1344.81556,
      "pnl": -47.29572000000002,
      "return_percent": -0.033971440946440884,
      "is_crypto": false
    },
    {
      "symbol": "COST",
      "quantity": 0.289,
      "avg_cost": 569.79,
      "cost_basis": 164.66531,
      "category": "Stock",
      "current_price": 560.69,
      "equity": 162.98541,
      "pnl": -1.6798999999999987,
      "return_percent": -0.010199010925064346,
      "is_crypto": false
    },
    {
      "symbol": "COUR",
      "quantity": 9.796,
      "avg_cost": 13.21,
      "cost_basis": 129.30115999999998,
      "category": "Stock",
      "current_price": 7.29,
      "equity": 71.35784000000001,
      "pnl": -57.943319999999964,
      "return_percent": -0.4479397820332934,
      "is_crypto": false
    },
    {
      "symbol": "CRM",
      "quantity": 0.635,
      "avg_cost": 240.32,
      "cost_basis": 152.59919999999998,
      "category": "Stock",
      "current_price": 250.32,
      "equity": 158.9532,
      "pnl": 6.354000000000006,
      "return_percent": 0.04164016156201786,
      "is_crypto": false
    },
    {
      "symbol": "CSCO",
      "quantity": 2.836,
      "avg_cost": 48.51,
      "cost_basis": 137.47236,
      "category": "Stock",
      "current_price": 47.86,
      "equity": 135.70696,
      "pnl": -1.7654000000000132,
      "return_percent": -0.012846263470610509,
      "is_crypto": false
    },
    {
      "symbol": "CVX",
      "quantity": 1.52,
      "avg_cost": 156.18,
      "cost_basis": 237.3936,
      "category": "Stock",
      "current_price": 154.81,
      "equity": 235.31519999999998,
      "pnl": -2.078400000000031,
      "return_percent": -0.008753700656091565,
      "is_crypto": false
    },
    {
      "symbol": "DE",
      "quantity": 0.146,
      "avg_cost": 397.33,
      "cost_basis": 57.01318,
      "category": "Stock",
      "current_price": 394.85,
      "equity": 57.6491,
      "pnl": 0.635920000000003,
      "return_percent": 0.011158274536686241,
      "is_crypto": false
    },
    {
      "symbol": "DIS",
      "quantity": 4.096,
      "avg_cost": 85.67,
      "cost_basis": 351.30631999999994,
      "category": "Stock",
      "current_price": 92.89,
      "equity": 380.926,
      "pnl": 29.619680000000057,
      "return_percent": 0.0843186051118276,
      "is_crypto": false
    },
    {
      "symbol": "DOGE",
      "quantity": 10.02,
      "avg_cost": 0.203593,
      "cost_basis": 2.04293686,
      "category": "Crypto",
      "current_price": 0.221909,
      "equity": 2.2236799999999998,
      "pnl": 0.18074313999999976,
      "return_percent": 0.08850522803785401,
      "is_crypto": true
    },
    {
      "symbol": "DOV",
      "quantity": 0.678,
      "avg_cost": 145.86,
      "cost_basis": 98.88348,
      "category": "Stock",
      "current_price": 149.42,
      "equity": 101.31376,
      "pnl": 2.4302799999999994,
      "return_percent": 0.024575741681275266,
      "is_crypto": false
    },
    {
      "symbol": "DUK",
      "quantity": 2.266,
      "avg_cost": 93.93,
      "cost_basis": 212.84538,
      "category": "Stock",
      "current_price": 97.64,
      "equity": 221.17924,
      "pnl": 8.333859999999991,
      "return_percent": 0.03912808405019113,
      "is_crypto": false
    },
    {
      "symbol": "EBAY",
      "quantity": 3.536,
      "avg_cost": 42.85,
      "cost_basis": 151.4836,
      "category": "Stock",
      "current_price": 51.41,
      "equity": 181.73976,
      "pnl": 30.25616000000001,
      "return_percent": 0.19979042887862008,
      "is_crypto": false
    },
    {
      "symbol": "ENPH",
      "quantity": 0.333,
      "avg_cost": 151.93,
      "cost_basis": 50.49769,
      "category": "Stock",
      "current_price": 126.37,
      "equity": 42.46721,
      "pnl": -8.03048000000001,
      "return_percent": -0.15912479942737244,
      "is_crypto": false
    },
    {
      "symbol": "ET",
      "quantity": 28.068,
      "avg_cost": 13.7,
      "cost_basis": 384.5316,
      "category": "Stock",
      "current_price": 14.35,
      "equity": 402.8678,
      "pnl": 18.336200000000004,
      "return_percent": 0.04769243775781832,
      "is_crypto": false
    },
    {
      "symbol": "ETR",
      "quantity": 1.346,
      "avg_cost": 102.64,
      "cost_basis": 138.95644,
      "category": "Stock",
      "current_price": 109.46,
      "equity": 147.70815999999998,
      "pnl": 8.751719999999962,
      "return_percent": 0.06297805759532598,
      "is_crypto": false
    },
    {
      "symbol": "EZU",
      "quantity": 1.158,
      "avg_cost": 43.65,
      "cost_basis": 50.544099999999996,
      "category": "Stock",
      "current_price": 46.97,
      "equity": 54.398260000000004,
      "pnl": 3.8541600000000073,
      "return_percent": 0.07628437764622925,
      "is_crypto": false
    },
    {
      "symbol": "FAS",
      "quantity": 0.137,
      "avg_cost": 180.24,
      "cost_basis": 24.67296,
      "category": "Stock",
      "current_price": 208.78,
      "equity": 28.60086,
      "pnl": 3.9279000000000083,
      "return_percent": 0.15917967654040923,
      "is_crypto": false
    },
    {
      "symbol": "FIS",
      "quantity": 1.113,
      "avg_cost": 71.63,
      "cost_basis": 79.65839000000001,
      "category": "Stock",
      "current_price": 77.86,
      "equity": 86.61418,
      "pnl": 6.955789999999999,
      "return_percent": 0.08729930158842808,
      "is_crypto": false
    },
    {
      "symbol": "FSLY",
      "quantity": 4.954,
      "avg_cost": 21.4,
      "cost_basis": 106.04717,
      "category": "Stock",
      "current_price": 11.16,
      "equity": 55.30564,
      "pnl": -50.74152999999999,
      "return_percent": -0.4784726986817577,
      "is_crypto": false
    },
    {
      "symbol": "GDX",
      "quantity": 1.022,
      "avg_cost": 35.91,
      "cost_basis": 36.67602,
      "category": "Stock",
      "current_price": 30.44,
      "equity": 31.10368,
      "pnl": -5.572340000000003,
      "return_percent": -0.15201552972540948,
      "is_crypto": false
    },
    {
      "symbol": "GLD",
      "quantity": 0.139,
      "avg_cost": 179.69,
      "cost_basis": 24.934910000000003,
      "category": "Stock",
      "current_price": 210.77,
      "equity": 29.29703,
      "pnl": 4.362119999999999,
      "return_percent": 0.17485073466245432,
      "is_crypto": false
    },
    {
      "symbol": "GOOG",
      "quantity": 2.814,
      "avg_cost": 127.29,
      "cost_basis": 358.24406000000005,
      "category": "Stock",
      "current_price": 136.47,
      "equity": 383.68158,
      "pnl": 25.437519999999973,
      "return_percent": 0.0710033529425704,
      "is_crypto": false
    },
    {
      "symbol": "HD",
      "quantity": 0.596,
      "avg_cost": 355.43,
      "cost_basis": 211.43527999999996,
      "category": "Stock",
      "current_price": 346.56,
      "equity": 206.61456,
      "pnl": -4.820720000000004,
      "return_percent": -0.02279449965610204,
      "is_crypto": false
    },
    {
      "symbol": "HL",
      "quantity": 12.445,
      "avg_cost": 5.24,
      "cost_basis": 65.2408,
      "category": "Stock",
      "current_price": 5.16,
      "equity": 64.1632,
      "pnl": -1.0775999999999962,
      "return_percent": -0.016510190584585147,
      "is_crypto": false
    },
    {
      "symbol": "IBM",
      "quantity": 0.828,
      "avg_cost": 169.27,
      "cost_basis": 140.31156,
      "category": "Stock",
      "current_price": 168.88,
      "equity": 139.64864,
      "pnl": -0.6629199999999886,
      "return_percent": -0.0047261603988870565,
      "is_crypto": false
    },
    {
      "symbol": "INTC",
      "quantity": 4.975,
      "avg_cost": 34.21,
      "cost_basis": 170.17825,
      "category": "Stock",
      "current_price": 37.16,
      "equity": 184.75299999999996,
      "pnl": 14.574749999999995,
      "return_percent": 0.08563497327346024,
      "is_crypto": false
    },
    {
      "symbol": "IONQ",
      "quantity": 5.566,
      "avg_cost": 13.08,
      "cost_basis": 72.88008000000001,
      "category": "Stock",
      "current_price": 12.88,
      "equity": 71.72008,
      "pnl": -1.1600000000000113,
      "return_percent": -0.01592702078548345,
      "is_crypto": false
    },
    {
      "symbol": "JEPQ",
      "quantity": 1.144,
      "avg_cost": 51.57,
      "cost_basis": 58.97928000000001,
      "category": "Stock",
      "current_price": 54.48,
      "equity": 62.34312,
      "pnl": 3.3638399999999996,
      "return_percent": 0.057023579325233545,
      "is_crypto": false
    },
    {
      "symbol": "JEPI",
      "quantity": 0.753,
      "avg_cost": 56.22,
      "cost_basis": 42.312660000000005,
      "category": "Stock",
      "current_price": 53.21,
      "equity": 40.05613,
      "pnl": -2.2565299999999963,
      "return_percent": -0.053327595205846825,
      "is_crypto": false
    },
    {
      "symbol": "LIT",
      "quantity": 0.327,
      "avg_cost": 59.37,
      "cost_basis": 19.42199,
      "category": "Stock",
      "current_price": 55.16,
      "equity": 18.025319999999998,
      "pnl": -1.3966700000000055,
      "return_percent": -0.07193491666909013,
      "is_crypto": false
    },
    {
      "symbol": "META",
      "quantity": 0.432,
      "avg_cost": 302.62,
      "cost_basis": 130.73264,
      "category": "Stock",
      "current_price": 316.54,
      "equity": 136.74828,
      "pnl": 6.015639999999995,
      "return_percent": 0.046001004858541626,
      "is_crypto": false
    },
    {
      "symbol": "MSFT",
      "quantity": 0.899,
      "avg_cost": 319.79,
      "cost_basis": 287.0612,
      "category": "Stock",
      "current_price": 324.04,
      "equity": 291.81996,
      "pnl": 4.758759999999995,
      "return_percent": 0.01658121416426168,
      "is_crypto": false
    },
    {
      "symbol": "NFLX",
      "quantity": 0.234,
      "avg_cost": 425.12,
      "cost_basis": 99.48308999999998,
      "category": "Stock",
      "current_price": 432.17,
      "equity": 101.14378,
      "pnl": 1.660690000000022,
      "return_percent": 0.016690092146276608,
      "is_crypto": false
    },
    {
      "symbol": "NVDA",
      "quantity": 128.216,
      "avg_cost": 134.38349,
      "cost_basis": 17237.956594839998,
      "category": "Stock",
      "current_price": 446.8,
      "equity": 57257.9888,
      "pnl": 40020.032205160004,
      "return_percent": 2.321994317988804,
      "is_crypto": false
    },
    {
      "symbol": "PEPE",
      "quantity": 969278.0,
      "avg_cost": 1e-05,
      "cost_basis": 9.69278,
      "category": "Crypto",
      "current_price": 1e-05,
      "equity": 9.69278,
      "pnl": 0.0,
      "return_percent": 0.0,
      "is_crypto": true
    },
    {
      "symbol": "PFE",
      "quantity": 3.426,
      "avg_cost": 27.83,
      "cost_basis": 95.31458,
      "category": "Stock",
      "current_price": 29.61,
      "equity": 101.45786,
      "pnl": 6.14328000000001,
      "return_percent": 0.06445252051036702,
      "is_crypto": false
    },
    {
      "symbol": "QQQI",
      "quantity": 0.241,
      "avg_cost": 39.61,
      "cost_basis": 9.54461,
      "category": "Stock",
      "current_price": 41.3,
      "equity": 9.9533,
      "pnl": 0.4086899999999996,
      "return_percent": 0.04282604892516529,
      "is_crypto": false
    },
    {
      "symbol": "QQQ",
      "quantity": 32.148,
      "avg_cost": 493.03997999999996,
      "cost_basis": 15861.472413699999,
      "category": "Stock",
      "current_price": 434.74,
      "equity": 13980.94952,
      "pnl": -1880.5228936999987,
      "return_percent": -0.11856178656175533,
      "is_crypto": false
    },
    {
      "symbol": "QLD",
      "quantity": 0.385,
      "avg_cost": 74.71,
      "cost_basis": 28.84835,
      "category": "Stock",
      "current_price": 81.78,
      "equity": 31.07805,
      "pnl": 2.2297000000000032,
      "return_percent": 0.07730961803274444,
      "is_crypto": false
    },
    {
      "symbol": "QQQJ",
      "quantity": 0.873,
      "avg_cost": 29.43,
      "cost_basis": 25.70039,
      "category": "Stock",
      "current_price": 31.99,
      "equity": 27.93627,
      "pnl": 2.2358799999999985,
      "return_percent": 0.08707349437032799,
      "is_crypto": false
    },
    {
      "symbol": "QQQM",
      "quantity": 0.401,
      "avg_cost": 39.6,
      "cost_basis": 15.859599999999999,
      "category": "Stock",
      "current_price": 41.96,
      "equity": 16.82596,
      "pnl": 0.9663600000000024,
      "return_percent": 0.060962831658898676,
      "is_crypto": false
    },
    {
      "symbol": "ROST",
      "quantity": 0.427,
      "avg_cost": 142.89,
      "cost_basis": 61.04703,
      "category": "Stock",
      "current_price": 146.58,
      "equity": 62.639660000000005,
      "pnl": 1.5926300000000065,
      "return_percent": 0.02609612738755289,
      "is_crypto": false
    },
    {
      "symbol": "SCHD",
      "quantity": 0.895,
      "avg_cost": 74.82,
      "cost_basis": 66.91014,
      "category": "Stock",
      "current_price": 77.34,
      "equity": 69.0053,
      "pnl": 2.0951600000000043,
      "return_percent": 0.031329167161606805,
      "is_crypto": false
    },
    {
      "symbol": "SCHG",
      "quantity": 1.0,
      "avg_cost": 93.87,
      "cost_basis": 93.87,
      "category": "Stock",
      "current_price": 89.78,
      "equity": 89.78,
      "pnl": -4.090000000000003,
      "return_percent": -0.043580596307622455,
      "is_crypto": false
    },
    {
      "symbol": "SCHX",
      "quantity": 0.683,
      "avg_cost": 51.59,
      "cost_basis": 35.26697,
      "category": "Stock",
      "current_price": 48.56,
      "equity": 33.205480000000006,
      "pnl": -2.0614899999999957,
      "return_percent": -0.05849880018344321,
      "is_crypto": false
    },
    {
      "symbol": "SFY",
      "quantity": 0.968,
      "avg_cost": 15.57,
      "cost_basis": 15.076079999999998,
      "category": "Stock",
      "current_price": 16.85,
      "equity": 16.3088,
      "pnl": 1.2327199999999997,
      "return_percent": 0.0817525885424484,
      "is_crypto": false
    },
    {
      "symbol": "SKYY",
      "quantity": 0.698,
      "avg_cost": 92.94,
      "cost_basis": 64.77012,
      "category": "Stock",
      "current_price": 94.22,
      "equity": 65.81276,
      "pnl": 1.0426399999999966,
      "return_percent": 0.016092303089014146,
      "is_crypto": false
    },
    {
      "symbol": "SLV",
      "quantity": 0.884,
      "avg_cost": 22.31,
      "cost_basis": 19.73104,
      "category": "Stock",
      "current_price": 23.78,
      "equity": 21.01652,
      "pnl": 1.2854799999999981,
      "return_percent": 0.06515403857330808,
      "is_crypto": false
    },
    {
      "symbol": "SOFI",
      "quantity": 16.79,
      "avg_cost": 6.47,
      "cost_basis": 108.7213,
      "category": "Stock",
      "current_price": 8.29,
      "equity": 139.18909999999998,
      "pnl": 30.467799999999988,
      "return_percent": 0.2802431656207141,
      "is_crypto": false
    },
    {
      "symbol": "SPY",
      "quantity": 18.678,
      "avg_cost": 534.6352130000001,
      "cost_basis": 99925.598911614,
      "category": "Stock",
      "current_price": 499.08,
      "equity": 9321.965039999998,
      "pnl": -90603.63387161401,
      "return_percent": -0.9072537316056651,
      "is_crypto": false
    },
    {
      "symbol": "SRVR",
      "quantity": 0.235,
      "avg_cost": 28.99,
      "cost_basis": 6.83265,
      "category": "Stock",
      "current_price": 28.66,
      "equity": 6.730999999999999,
      "pnl": -0.10164999999999912,
      "return_percent": -0.014874175630115402,
      "is_crypto": false
    },
    {
      "symbol": "SWPPX",
      "quantity": 1.091,
      "avg_cost": 63.56,
      "cost_basis": 69.36996,
      "category": "Stock",
      "current_price": 66.93,
      "equity": 73.05899999999998,
      "pnl": 3.689039999999989,
      "return_percent": 0.053150640314211144,
      "is_crypto": false
    },
    {
      "symbol": "TSLA",
      "quantity": 117.935,
      "avg_cost": 324.122146,
      "cost_basis": 38212.19063961,
      "category": "Stock",
      "current_price": 322.27,
      "equity": 38017.42445,
      "pnl": -194.7661896100015,
      "return_percent": -0.005093282197366254,
      "is_crypto": false
    },
    {
      "symbol": "VCR",
      "quantity": 0.142,
      "avg_cost": 332.85,
      "cost_basis": 47.26317,
      "category": "Stock",
      "current_price": 355.18,
      "equity": 50.92856,
      "pnl": 3.6653900000000053,
      "return_percent": 0.077558679574266,
      "is_crypto": false
    },
    {
      "symbol": "VGT",
      "quantity": 0.251,
      "avg_cost": 485.66,
      "cost_basis": 121.17066,
      "category": "Stock",
      "current_price": 463.0,
      "equity": 116.21300000000001,
      "pnl": -4.957660000000009,
      "return_percent": -0.04090103065008504,
      "is_crypto": false
    },
    {
      "symbol": "VOO",
      "quantity": 1.606,
      "avg_cost": 491.27,
      "cost_basis": 788.43662,
      "category": "Stock",
      "current_price": 464.61,
      "equity": 745.6006599999999,
      "pnl": -42.835960000000094,
      "return_percent": -0.05434194964670884,
      "is_crypto": false
    },
    {
      "symbol": "VUG",
      "quantity": 0.555,
      "avg_cost": 332.71,
      "cost_basis": 184.35505,
      "category": "Stock",
      "current_price": 315.47,
      "equity": 175.10185,
      "pnl": -9.253200000000002,
      "return_percent": -0.050165409962051024,
      "is_crypto": false
    },
    {
      "symbol": "VWIGX",
      "quantity": 4.752,
      "avg_cost": 21.98,
      "cost_basis": 104.56511999999999,
      "category": "Stock",
      "current_price": 23.44,
      "equity": 111.30687999999999,
      "pnl": 6.741760000000003,
      "return_percent": 0.06447632988822025,
      "is_crypto": false
    },
    {
      "symbol": "XLE",
      "quantity": 0.976,
      "avg_cost": 95.2,
      "cost_basis": 92.8512,
      "category": "Stock",
      "current_price": 91.9,
      "equity": 89.464,
      "pnl": -3.3872000000000016,
      "return_percent": -0.036485793310960884,
      "is_crypto": false
    },
    {
      "symbol": "XOM",
      "quantity": 0.837,
      "avg_cost": 105.85,
      "cost_basis": 88.45944999999999,
      "category": "Stock",
      "current_price": 105.4,
      "equity": 88.51979999999999,
      "pnl": 0.06035000000000056,
      "return_percent": 0.000682291555751032,
      "is_crypto": false
    },
    {
      "symbol": "XRP",
      "quantity": 21.539,
      "avg_cost": 3.079,
      "cost_basis": 66.328381,
      "category": "Crypto",
      "current_price": 3.31,
      "equity": 71.29208999999999,
      "pnl": 4.963708999999994,
      "return_percent": 0.07482053893314212,
      "is_crypto": true
    }
  ]
};

// Helper to format numbers as currency
function formatCurrency(value) {
  if (isNaN(value)) return '$0.00';
  return '$' + Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Helper to format percentage
function formatPercent(value) {
  if (isNaN(value)) return '0.00%';
  return (value * 100).toFixed(2) + '%';
}

// Global variables
let positions = [];
let distributionChart = null;
let projectionChart = null;

// Initialize data and build UI
function init() {
  // Deep copy positions and add dailyContribution field
  positions = rawData.positions.map(pos => {
    return {
      ...pos,
      dailyContribution: 0
    };
  });
  buildPositionsTable();
  updateCalculations();
  initDistributionChart();
  document.getElementById('compute-projection').addEventListener('click', computeProjection);
  // Compute initial projection on load to populate the chart and future value
  computeProjection();
}

// Build the HTML table rows for positions
function buildPositionsTable() {
  const tbody = document.getElementById('positions-body');
  tbody.innerHTML = '';
  positions.forEach((pos, index) => {
    const tr = document.createElement('tr');
    // Symbol
    const tdSymbol = document.createElement('td');
    tdSymbol.textContent = pos.symbol;
    tr.appendChild(tdSymbol);
    // Category
    const tdCategory = document.createElement('td');
    tdCategory.textContent = pos.category;
    tr.appendChild(tdCategory);
    // Quantity (editable)
    const tdQty = document.createElement('td');
    const qtyInput = document.createElement('input');
    qtyInput.type = 'number';
    qtyInput.step = '0.0001';
    qtyInput.value = pos.quantity;
    qtyInput.id = `qty-${index}`;
    qtyInput.addEventListener('input', () => updateCalculations());
    tdQty.appendChild(qtyInput);
    tr.appendChild(tdQty);
    // Current Price (editable)
    const tdPrice = document.createElement('td');
    const priceInput = document.createElement('input');
    priceInput.type = 'number';
    priceInput.step = '0.01';
    priceInput.value = pos.current_price;
    priceInput.id = `price-${index}`;
    priceInput.addEventListener('input', () => updateCalculations());
    tdPrice.appendChild(priceInput);
    tr.appendChild(tdPrice);
    // Cost Basis (static)
    const tdCost = document.createElement('td');
    tdCost.id = `cost-${index}`;
    tdCost.textContent = formatCurrency(pos.cost_basis);
    tr.appendChild(tdCost);
    // Equity (computed)
    const tdEquity = document.createElement('td');
    tdEquity.id = `equity-${index}`;
    tdEquity.textContent = formatCurrency(0);
    tr.appendChild(tdEquity);
    // PnL (computed)
    const tdPnL = document.createElement('td');
    tdPnL.id = `pnl-${index}`;
    tdPnL.textContent = formatCurrency(0);
    tr.appendChild(tdPnL);
    // Return % (computed)
    const tdReturn = document.createElement('td');
    tdReturn.id = `return-${index}`;
    tdReturn.textContent = formatPercent(0);
    tr.appendChild(tdReturn);
    // Daily contribution (editable)
    const tdContrib = document.createElement('td');
    const contribInput = document.createElement('input');
    contribInput.type = 'number';
    contribInput.step = '0.0001';
    contribInput.value = pos.dailyContribution;
    contribInput.id = `contrib-${index}`;
    contribInput.addEventListener('input', () => updateCalculations());
    tdContrib.appendChild(contribInput);
    tr.appendChild(tdContrib);

    // Today's contribution (computed)
    const tdToday = document.createElement('td');
    tdToday.id = `today-contrib-${index}`;
    tdToday.textContent = '0';
    tr.appendChild(tdToday);
    tbody.appendChild(tr);
  });
}

// Update calculations for positions and summary
function updateCalculations() {
  let totalCost = 0;
  let totalEquity = 0;
  let totalPnL = 0;
  positions.forEach((pos, index) => {
    // Get updated quantity and price from inputs
    const qtyVal = parseFloat(document.getElementById(`qty-${index}`).value);
    const priceVal = parseFloat(document.getElementById(`price-${index}`).value);
    const contribVal = parseFloat(document.getElementById(`contrib-${index}`).value);
    pos.quantity = isNaN(qtyVal) ? 0 : qtyVal;
    pos.current_price = isNaN(priceVal) ? 0 : priceVal;
    pos.dailyContribution = isNaN(contribVal) ? 0 : contribVal;
    // Recalculate equity, pnl, return
    pos.equity = pos.quantity * pos.current_price;
    pos.pnl = pos.equity - pos.cost_basis;
    pos.return_percent = pos.cost_basis !== 0 ? pos.pnl / pos.cost_basis : 0;
    // Update table display
    document.getElementById(`equity-${index}`).textContent = formatCurrency(pos.equity);
    const pnlCell = document.getElementById(`pnl-${index}`);
    pnlCell.textContent = formatCurrency(pos.pnl);
    // Color positive/negative PnL
    if (pos.pnl > 0) {
      pnlCell.style.color = '#27ae60';
    } else if (pos.pnl < 0) {
      pnlCell.style.color = '#c0392b';
    } else {
      pnlCell.style.color = '#333';
    }
    const retCell = document.getElementById(`return-${index}`);
    retCell.textContent = formatPercent(pos.return_percent);
    if (pos.return_percent > 0) {
      retCell.style.color = '#27ae60';
    } else if (pos.return_percent < 0) {
      retCell.style.color = '#c0392b';
    } else {
      retCell.style.color = '#333';
    }

    // Compute today's contribution in shares: crypto contributes every day; stocks on weekdays
    let todayContribShares = 0;
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Sunday, 6 = Saturday
    if (pos.is_crypto) {
      todayContribShares = pos.dailyContribution;
    } else {
      // Only contribute on weekdays (Mon–Fri)
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        todayContribShares = pos.dailyContribution;
      }
    }
    const todayCell = document.getElementById(`today-contrib-${index}`);
    if (todayCell) {
      todayCell.textContent = todayContribShares.toFixed(4);
    }
    totalCost += pos.cost_basis;
    totalEquity += pos.equity;
    totalPnL += pos.pnl;
  });
  // Update summary fields
  document.getElementById('total-cost').textContent = formatCurrency(totalCost);
  document.getElementById('total-equity').textContent = formatCurrency(totalEquity);
  const totalPnLElem = document.getElementById('total-pnl');
  totalPnLElem.textContent = formatCurrency(totalPnL);
  if (totalPnL > 0) {
    totalPnLElem.style.color = '#27ae60';
  } else if (totalPnL < 0) {
    totalPnLElem.style.color = '#c0392b';
  } else {
    totalPnLElem.style.color = '#333';
  }
  // Update distribution chart
  updateDistributionChart();
}

// Initialize distribution chart
function initDistributionChart() {
  const ctx = document.getElementById('distribution-chart').getContext('2d');
  distributionChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: positions.map(p => p.symbol),
      datasets: [{
        data: positions.map(p => p.equity),
        backgroundColor: generateColors(positions.length),
        borderWidth: 0
      }]
    },
    options: {
      plugins: {
        legend: {
          position: 'right'
        }
      }
    }
  });
}

// Update distribution chart values
function updateDistributionChart() {
  if (!distributionChart) return;
  distributionChart.data.datasets[0].data = positions.map(p => p.equity);
  distributionChart.update();
}

// Generate an array of colors for charts
function generateColors(count) {
  // Generate a pastel palette similar to the reference dashboard
  const palette = [
    '#4e79a7', // blue
    '#f28e2b', // orange
    '#e15759', // red
    '#76b7b2', // teal
    '#59a14f', // green
    '#edc948', // yellow
    '#b07aa1', // purple
    '#ff9da7', // pink
    '#9c755f', // brown
    '#bab0ac'  // gray
  ];
  const colors = [];
  for (let i = 0; i < count; i++) {
    colors.push(palette[i % palette.length]);
  }
  return colors;
}

// Compute projection based on user inputs
function computeProjection() {
  // Read inputs
  const scenario = document.getElementById('scenario-select').value;
  const stockReturnPercent = parseFloat(document.getElementById('expected-return-stock').value) / 100;
  const cryptoReturnPercent = parseFloat(document.getElementById('expected-return-crypto').value) / 100;

  // Determine projection horizon: either custom dates or selected years
  const startDateStr = document.getElementById('start-date').value;
  const endDateStr = document.getElementById('end-date').value;
  let useCustomDates = false;
  let diffDays = 0;
  let years = 0;
  let leftoverDays = 0;
  if (startDateStr && endDateStr) {
    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);
    if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime()) && endDate > startDate) {
      useCustomDates = true;
      diffDays = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24));
      years = Math.floor(diffDays / 365);
      leftoverDays = diffDays % 365;
    }
  }
  if (!useCustomDates) {
    years = parseInt(document.getElementById('years-select').value);
  }

  // Prepare arrays for projection values and per-position final values
  const yearLabels = [];
  const totalValues = [];
  // We'll store breakdown of each asset for final period
  const breakdown = [];

  // Build projection for each full year interval
  for (let y = 0; y <= years; y++) {
    yearLabels.push(`${y}y`);
    let totalValueYear = 0;
    positions.forEach(pos => {
      const annualReturn = pos.is_crypto ? cryptoReturnPercent : stockReturnPercent;
      const dailyRate = Math.pow(1 + annualReturn, 1/365) - 1;
      const nDays = y * 365;
      // Determine number of contribution days for this period
      let contribDays = 0;
      if (scenario === 'existing') {
        if (pos.is_crypto) {
          contribDays = nDays; // crypto contributes every day
        } else {
          contribDays = Math.floor(nDays * 5 / 7); // approximate trading days
        }
      } else if (scenario === 'daily') {
        contribDays = nDays;
      }
      // Contribution per day in currency (shares * current price)
      const contribPerDayValue = pos.dailyContribution * pos.current_price;
      // Future value of existing equity
      const futureEquity = pos.equity * Math.pow(1 + dailyRate, nDays);
      // Future value of contributions (ordinary annuity)
      let futureContribValue = 0;
      if (contribDays > 0 && dailyRate !== 0) {
        futureContribValue = contribPerDayValue * (Math.pow(1 + dailyRate, contribDays) - 1) / dailyRate;
      } else if (contribDays > 0 && dailyRate === 0) {
        futureContribValue = contribPerDayValue * contribDays;
      }
      totalValueYear += futureEquity + futureContribValue;
    });
    totalValues.push(totalValueYear);
  }

  // If using custom dates and leftover days remain, compute final partial period
  if (useCustomDates && leftoverDays > 0) {
    const label = `${(diffDays / 365).toFixed(2)}y`;
    let totalValuePartial = 0;
    positions.forEach(pos => {
      const annualReturn = pos.is_crypto ? cryptoReturnPercent : stockReturnPercent;
      const dailyRate = Math.pow(1 + annualReturn, 1/365) - 1;
      const nDays = years * 365 + leftoverDays;
      // Determine contribution days for this period
      let contribDays = 0;
      if (scenario === 'existing') {
        if (pos.is_crypto) {
          contribDays = nDays;
        } else {
          contribDays = Math.floor(nDays * 5 / 7);
        }
      } else if (scenario === 'daily') {
        contribDays = nDays;
      }
      const contribPerDayValue = pos.dailyContribution * pos.current_price;
      const futureEquity = pos.equity * Math.pow(1 + dailyRate, nDays);
      let futureContribValue = 0;
      if (contribDays > 0 && dailyRate !== 0) {
        futureContribValue = contribPerDayValue * (Math.pow(1 + dailyRate, contribDays) - 1) / dailyRate;
      } else if (contribDays > 0 && dailyRate === 0) {
        futureContribValue = contribPerDayValue * contribDays;
      }
      totalValuePartial += futureEquity + futureContribValue;
    });
    yearLabels.push(label);
    totalValues.push(totalValuePartial);
  }

  // Compute final value per position for breakdown at final nDays (full diffDays)
  // Determine nDays for final horizon
  let finalDays = 0;
  if (useCustomDates) {
    finalDays = diffDays;
  } else {
    finalDays = years * 365;
  }
  positions.forEach(pos => {
    const annualReturn = pos.is_crypto ? cryptoReturnPercent : stockReturnPercent;
    const dailyRate = Math.pow(1 + annualReturn, 1/365) - 1;
    // Determine contribution days for final period
    let contribDays = 0;
    if (scenario === 'existing') {
      if (pos.is_crypto) {
        contribDays = finalDays;
      } else {
        contribDays = Math.floor(finalDays * 5 / 7);
      }
    } else if (scenario === 'daily') {
      contribDays = finalDays;
    }
    const contribPerDayValue = pos.dailyContribution * pos.current_price;
    const futureEquity = pos.equity * Math.pow(1 + dailyRate, finalDays);
    let futureContribValue = 0;
    if (contribDays > 0 && dailyRate !== 0) {
      futureContribValue = contribPerDayValue * (Math.pow(1 + dailyRate, contribDays) - 1) / dailyRate;
    } else if (contribDays > 0 && dailyRate === 0) {
      futureContribValue = contribPerDayValue * contribDays;
    }
    const finalValPos = futureEquity + futureContribValue;
    breakdown.push({ symbol: pos.symbol, value: finalValPos });
  });

  // Sort breakdown descending by value
  breakdown.sort((a, b) => b.value - a.value);

  // Update projection result for final period
  const finalValue = totalValues[totalValues.length - 1];
  document.getElementById('future-value').textContent = formatCurrency(finalValue);
  // Update projection chart
  updateProjectionChart(yearLabels, totalValues);
  // Update breakdown table
  updateProjectionBreakdown(breakdown);
}

// Update or create projection chart
function updateProjectionChart(labels, values) {
  const ctx = document.getElementById('projection-chart').getContext('2d');
  if (projectionChart) {
    projectionChart.data.labels = labels;
    projectionChart.data.datasets[0].data = values;
    projectionChart.update();
  } else {
    projectionChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Projected Portfolio Value',
            data: values,
            borderColor: 'rgb(46, 204, 113)',
            backgroundColor: 'rgba(46, 204, 113, 0.1)',
            fill: true,
            tension: 0.25
          }
        ]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            ticks: {
              callback: function(value) {
                return '$' + value.toLocaleString();
              }
            },
            beginAtZero: true
          }
        }
      }
    });
  }
}

// Render a table showing projected future value per asset
function updateProjectionBreakdown(breakdownData) {
  const container = document.getElementById('projection-breakdown');
  // Clear existing content
  container.innerHTML = '';
  if (!breakdownData || breakdownData.length === 0) {
    return;
  }
  // Create table
  const table = document.createElement('table');
  table.style.width = '100%';
  table.style.borderCollapse = 'collapse';
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  ['Symbol', 'Projected Value ($)'].forEach(headerText => {
    const th = document.createElement('th');
    th.textContent = headerText;
    th.style.textAlign = 'left';
    th.style.padding = '0.5rem';
    th.style.borderBottom = '1px solid #f0f0f0';
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);
  const tbody = document.createElement('tbody');
  breakdownData.forEach(row => {
    const tr = document.createElement('tr');
    const tdSym = document.createElement('td');
    tdSym.textContent = row.symbol;
    tdSym.style.padding = '0.5rem';
    const tdVal = document.createElement('td');
    tdVal.textContent = formatCurrency(row.value);
    tdVal.style.padding = '0.5rem';
    tr.appendChild(tdSym);
    tr.appendChild(tdVal);
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  container.appendChild(table);
}

// Start initialization when DOM is ready
window.addEventListener('DOMContentLoaded', init);