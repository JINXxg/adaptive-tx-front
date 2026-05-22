export default {
  app: {
    systemTitle: '多模式分布式事务控制台',
    gateway: 'Gateway',
    logout: '退出演示'
  },

  login: {
    lab: 'ADAPTIVE TRANSACTION LAB',
    title: '多模式分布式事务控制台',
    desc: '一个用于实现多模式事务切换与执行的系统。',
    feature1: '事务模式匹配',
    feature2: '执行链路演示',
    feature3: '结果可视化',
    localAccess: 'LOCAL ACCESS',
    enter: '进入系统',
    username: '用户名',
    password: '密码',
    usernamePlaceholder: '请输入用户名',
    passwordPlaceholder: '请输入密码',
    emptyError: '请输入用户名和密码',
    invalidError: '用户名或密码错误'
  },

  sidebar: {
    dashboard: '事务执行演示',
    dashboardDesc: '执行与回滚主线',
    matchRecords: '匹配记录',
    matchRecordsDesc: '模式匹配流水',
    records: '执行记录',
    recordsDesc: '交易流水与筛选',
    data: '基础数据',
    dataDesc: '商品、库存、账户',
    product: '商品展示',
    productDesc: '可视化商品面板',

    manual: '系统使用手册',
    manualDesc: '帮助与操作指南'
  },

  dashboard: {
    heroEyebrow: 'TRANSACTION EXECUTION DASHBOARD',
    heroTitle: '后端事务模式匹配结果实时演示页',
    statMode: '可选事务模式',
    statProduct: '商品数据量',
    statRecent: '最近执行记录',

    step1: 'STEP 01',
    formTitle: '业务场景配置',
    coreInput: '核心输入区',

    step2: 'STEP 02',
    resultTitle: '执行结果',
    waiting: 'WAITING',

    scene: '业务场景',
    userId: '用户 ID',
    chooseProduct: '选择商品',
    buyCount: '购买数量',
    consistencyLevel: '一致性要求',
    performanceSensitivity: '性能敏感度',
    needReserve: '需要资源预留',
    allowBusinessIntrusion: '允许业务侵入',
    sceneNameDefault: '下单业务',
    remarkDefault: '普通下单演示',
    remark: '备注',

    execute: '执行事务',
    reset: '重置表单',

    matchedMode: '匹配模式',
    costTime: '执行耗时',
    rollback: '是否回滚',
    orderNo: '订单号',
    matchReason: '匹配原因',
    failReason: '失败原因',
    traceRecord: '链路记录',

    yes: '是',
    no: '否',
    none: '--',

    orderSnapshot: '订单状态快照',
    inventorySnapshot: '库存状态快照',
    accountSnapshot: '账户状态快照',
    noOrderData: '暂无订单状态数据',
    noInventoryData: '暂无库存数据',
    noAccountData: '暂无账户数据',
    noProductData: '暂无商品数据',
    pleaseChooseProduct: '请先选择商品',
    pleaseInputUserId: '请先输入用户 ID',

    traceRecord: '链路记录',
    traceSceneConfigId: '场景配置 ID',
    traceModeMatchRecordId: '模式匹配记录 ID',
    traceExecuteRecordId: '执行记录 ID',

    snapshotOrderNo: '订单号',
    snapshotOrderUserId: '用户ID',
    snapshotOrderProductId: '商品ID',
    snapshotOrderBuyCount: '购买数量',
    snapshotOrderMoney: '订单金额',
    snapshotOrderStatus: '订单状态',
    snapshotOrderTxMode: '事务模式',
    snapshotOrderCreateTime: '创建时间',
    snapshotTotalStock: '总库存',
    snapshotUsedStock: '已用库存',
    snapshotAvailableStock: '可用库存',
    snapshotFrozenStock: '冻结库存',
    snapshotUserId: '用户ID',
    snapshotUsername: '用户名',
    snapshotTotalMoney: '账户总额',
    snapshotUsedMoney: '已用金额',
    snapshotBalance: '账户余额',
    snapshotFrozenAmount: '冻结金额',

    countUnit: '条',

    performanceLow: '低',
    performanceMedium: '中',
    performanceHigh: '高',

    scene: '业务场景',
    sceneOrder: '下单业务',
    sceneName: '场景名称',
    sceneNamePlaceholder: '请输入场景名称，如 下单业务',

    consistencyLevel: '一致性要求',
    performanceSensitivity: '性能敏感',
    needReserve: '需要资源预留',
    allowBusinessIntrusion: '允许业务侵入',

    yes: '是',
    no: '否'
  },

  records: {
    heroEyebrow: 'EXECUTION RECORDS',
    heroTitle: '事务执行记录与筛选',
    filterEyebrow: 'FILTER',
    filterTitle: '记录筛选',
    mode: '模式',
    modePlaceholder: '输入模式关键字，如 AT',
    orderNo: '订单号',
    orderNoPlaceholder: '输入订单号',
    search: '查询',
    reset: '重置',
    tableEyebrow: 'TABLE',
    tableTitle: '执行记录列表',
    total: '总记录数',
    executeRecordId: '执行记录 ID',
    txMode: '模式',
    executeStatus: '执行状态',
    rollbackFlag: '是否回滚',
    executeTime: '执行耗时',
    yes: '是',
    no: '否',
    noData: '暂无执行记录'
  },

  dataView: {
    heroEyebrow: 'BASE DATA OVERVIEW',
    heroTitle: '商品、库存、账户基础数据总览',
    productCount: '商品数',
    inventoryCount: '库存记录',
    accountCount: '账户记录',

    productEyebrow: '商品数据',
    productTitle: '商品数据',
    inventoryEyebrow: '库存数据',
    inventoryTitle: '库存数据',
    accountEyebrow: '账户数据',
    accountTitle: '账户数据',

    productId: '商品ID',
    productName: '商品名称',
    price: '价格',
    status: '状态',

    availableStock: '可用库存',
    frozenStock: '冻结库存',

    userId: '用户ID',
    userName: '用户名',
    totalMoney: '账户总额',
    usedMoney: '已用金额',
    balance: '账户余额',
    frozenMoney: '冻结金额',

    noProductData: '暂无商品数据',
    noInventoryData: '暂无库存数据',
    noAccountData: '暂无账户数据'
  },

  productShowcase: {
    heroEyebrow: 'PRODUCT VISUAL DASHBOARD',
    heroTitle: '商品可视化展示页',
    total: '商品总数',
    productId: '商品 ID',
    price: '价格',
    status: '状态',
    available: '可用',
    unnamed: '未命名商品',
    empty: '暂无商品数据，请确认 /product/list 接口可用'
  },

  matchRecords: {
    heroEyebrow: 'MODE MATCH RECORDS',
    heroTitle: '事务模式匹配记录与筛选',
    total: '匹配记录数',

    filterEyebrow: 'FILTER',
    filterTitle: '记录筛选',
    mode: '模式',
    modePlaceholder: '输入模式关键字，如 AT',
    sceneConfigId: '场景配置ID',
    sceneConfigIdPlaceholder: '输入场景配置ID',
    search: '查询',
    reset: '重置',

    tableEyebrow: 'TABLE',
    tableTitle: '匹配记录列表',
    matchRecordId: '匹配记录ID',
    sceneConfigId: '场景配置ID',
    matchedMode: '匹配模式',
    matchReason: '匹配原因',
    createTime: '创建时间',
    empty: '暂无匹配记录'
  },

  common: {
    loading: '加载中...',
    noData: '暂无数据'
  },
  manual: {
    heroEyebrow: 'SYSTEM MANUAL',
    title: '系统使用手册',
    heroDesc: '本页面用于说明自适应多模式分布式事务系统的项目定位、运行环境、配置方式与演示流程。',
    chapterCount: '章节数',
    catalog: '目录',
    expandCatalog: '展开目录',
    collapseCatalog: '收起目录',

    section: {
      intro: '系统简介',
      environment: '环境准备',
      deploy: '安装与部署',
      config: '系统配置',
      usage: '使用流程',
      notice: '注意事项'
    }
  }
}