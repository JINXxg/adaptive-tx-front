export default {
  app: {
    systemTitle: 'Multi-Mode Distributed Transaction Console',
    gateway: 'Gateway',
    logout: 'Exit Demo'
  },

  login: {
    lab: 'ADAPTIVE TRANSACTION LAB',
    title: 'Multi-Mode Distributed Transaction Console',
    desc: 'A system for multi-mode transaction switching and execution demonstration.',
    feature1: 'Mode Matching',
    feature2: 'Execution Flow',
    feature3: 'Visualized Results',
    localAccess: 'LOCAL ACCESS',
    enter: 'Enter',
    username: 'Username',
    password: 'Password',
    usernamePlaceholder: 'Enter username',
    passwordPlaceholder: 'Enter password',
    emptyError: 'Please enter username and password',
    invalidError: 'Invalid username or password'
  },

  sidebar: {
    dashboard: 'Execution Demo',
    dashboardDesc: 'Main execution and rollback flow',
    matchRecords: 'Match Records',
    matchRecordsDesc: 'Mode match history',
    records: 'Execution Records',
    recordsDesc: 'Transactions and filters',
    data: 'Base Data',
    dataDesc: 'Product, inventory, account',
    product: 'Product Showcase',
    productDesc: 'Visual product panel',

    manual: 'User Manual',
    manualDesc: 'Help & usage guide'
  },

  dashboard: {
    heroEyebrow: 'TRANSACTION EXECUTION DASHBOARD',
    heroTitle: 'Real-time page based on backend transaction mode matching results',
    statMode: 'Available Modes',
    statProduct: 'Product Count',
    statRecent: 'Latest Record',

    step1: 'STEP 01',
    formTitle: 'Business Scenario Config',
    coreInput: 'Core Input',

    step2: 'STEP 02',
    resultTitle: 'Execution Result',
    waiting: 'WAITING',

    scene: 'Scenario',
    userId: 'User ID',
    chooseProduct: 'Product',
    buyCount: 'Quantity',
    consistencyLevel: 'Consistency',
    performanceSensitivity: 'Performance',
    needReserve: 'Need Reserve',
    allowBusinessIntrusion: 'Allow Intrusion',
    sceneNameDefault: 'Order Business',
    remarkDefault: 'Normal order demo',
    remark: 'Remark',

    execute: 'Execute',
    reset: 'Reset',

    matchedMode: 'Matched Mode',
    costTime: 'Cost Time',
    rollback: 'Rollback',
    orderNo: 'Order No.',
    matchReason: 'Match Reason',
    failReason: 'Failure Reason',
    traceRecord: 'Trace Record',

    yes: 'Yes',
    no: 'No',
    none: '--',

    orderSnapshot: 'Order Snapshot',
    inventorySnapshot: 'Inventory Snapshot',
    accountSnapshot: 'Account Snapshot',
    noOrderData: 'No order snapshot data',
    noInventoryData: 'No inventory data',
    noAccountData: 'No account data',
    noProductData: 'No product data',
    pleaseChooseProduct: 'Please choose a product first',
    pleaseInputUserId: 'Please enter user ID first',
    
    traceRecord: 'Trace Record',
    traceSceneConfigId: 'Scene Config ID',
    traceModeMatchRecordId: 'Mode Match Record ID',
    traceExecuteRecordId: 'Execute Record ID',

    snapshotOrderNo: 'Order No.',
    snapshotOrderUserId: 'User ID',
    snapshotOrderProductId: 'Product ID',
    snapshotOrderBuyCount: 'Quantity',
    snapshotOrderMoney: 'Amount',
    snapshotOrderStatus: 'Order Status',
    snapshotOrderTxMode: 'TX Mode',
    snapshotOrderCreateTime: 'Created At',

    snapshotTotalStock: 'Total Stock',
    snapshotUsedStock: 'Used Stock',
    snapshotAvailableStock: 'Available Stock',
    snapshotFrozenStock: 'Frozen Stock',

    snapshotUserId: 'User ID',
    snapshotUsername: 'Username',
    snapshotTotalMoney: 'Total Amount',
    snapshotUsedMoney: 'Used Amount',
    snapshotBalance: 'Balance',
    snapshotFrozenAmount: 'Frozen Amount',

    countUnit: 'items',

    performanceLow: 'Low',
    performanceMedium: 'Medium',
    performanceHigh: 'High',

    scene: 'Scenario',
    sceneOrder: 'Order',
    sceneName: 'Scenario Name',
    sceneNamePlaceholder: 'Enter scenario name, e.g. Order Business',

    consistencyLevel: 'Consistency',
    performanceSensitivity: 'Performance Sensitive',
    needReserve: 'Need Reservation',
    allowBusinessIntrusion: 'Allow Intrusion',

    yes: 'Yes',
    no: 'No'
  },

  records: {
    heroEyebrow: 'EXECUTION RECORDS',
    heroTitle: 'Transaction Execution Records and Filters',
    filterEyebrow: 'FILTER',
    filterTitle: 'Record Filter',
    mode: 'Mode',
    modePlaceholder: 'Enter mode keyword, e.g. AT',
    orderNo: 'Order No.',
    orderNoPlaceholder: 'Enter order number',
    search: 'Search',
    reset: 'Reset',
    tableEyebrow: 'TABLE',
    tableTitle: 'Execution Record List',
    total: 'Total Records',
    executeRecordId: 'Execute Record ID',
    txMode: 'Mode',
    executeStatus: 'Execution Status',
    rollbackFlag: 'Rollback',
    executeTime: 'Cost Time',
    yes: 'Yes',
    no: 'No',
    noData: 'No execution records'
  },

  dataView: {
    heroEyebrow: 'BASE DATA OVERVIEW',
    heroTitle: 'Base overview of product, inventory and account data',
    productCount: 'Products',
    inventoryCount: 'Inventory Records',
    accountCount: 'Account Records',

    productEyebrow: 'Product Data',
    productTitle: 'Product Data',
    inventoryEyebrow: 'Inventory Data',
    inventoryTitle: 'Inventory Data',
    accountEyebrow: 'Account Data',
    accountTitle: 'Account Data',

    productId: 'Product ID',
    productName: 'Product Name',
    price: 'Price',
    status: 'Status',

    availableStock: 'Available Stock',
    frozenStock: 'Frozen Stock',

    userId: 'User ID',
    userName: 'Username',
    totalMoney: 'Total Amount',
    usedMoney: 'Used Amount',
    balance: 'Balance',
    frozenMoney: 'Frozen Amount',

    noProductData: 'No product data',
    noInventoryData: 'No inventory data',
    noAccountData: 'No account data'
  },

  productShowcase: {
    heroEyebrow: 'PRODUCT VISUAL DASHBOARD',
    heroTitle: 'Product Showcase',
    total: 'Total Products',
    productId: 'Product ID',
    price: 'Price',
    status: 'Status',
    available: 'Available',
    unnamed: 'Unnamed Product',
    empty: 'No product data. Please confirm /product/list is available.'
  },

  matchRecords: {
    heroEyebrow: 'MODE MATCH RECORDS',
    heroTitle: 'Transaction mode match records and filters',
    total: 'Match Records',

    filterEyebrow: 'FILTER',
    filterTitle: 'Record Filter',
    mode: 'Mode',
    modePlaceholder: 'Enter mode keyword, e.g. AT',
    sceneConfigId: 'Scene Config ID',
    sceneConfigIdPlaceholder: 'Enter scene config ID',
    search: 'Search',
    reset: 'Reset',

    tableEyebrow: 'TABLE',
    tableTitle: 'Match Record List',
    matchRecordId: 'Match Record ID',
    sceneConfigId: 'Scene Config ID',
    matchedMode: 'Matched Mode',
    matchReason: 'Match Reason',
    createTime: 'Created At',
    empty: 'No match records'
  },

  common: {
    loading: 'Loading...',
    noData: 'No data'
  },
  manual: {
    heroEyebrow: 'SYSTEM MANUAL',
    title: 'System User Manual',
    heroDesc: 'This page describes the project positioning, runtime environment, configuration method and demo flow of the adaptive multi-mode distributed transaction system.',
    chapterCount: 'Chapters',
    catalog: 'Catalog',
    expandCatalog: 'Expand catalog',
    collapseCatalog: 'Collapse catalog',

    section: {
      intro: 'System Introduction',
      environment: 'Environment Setup',
      deploy: 'Installation & Deployment',
      config: 'System Configuration',
      usage: 'Usage Flow',
      notice: 'Notes'
    }
  }
}