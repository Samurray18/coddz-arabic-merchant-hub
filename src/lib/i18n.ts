import type { Lang, OrderStatus } from "./coddz";

export interface TranslationBundle {
  common: {
    loading: string;
    empty: string;
    loadMore: string;
    save: string;
    cancel: string;
    close: string;
    search: string;
    all: string;
    view: string;
    call: string;
    confirm: string;
    postpone: string;
    refuse: string;
    noAnswer: string;
    add: string;
    edit: string;
    delete: string;
    create: string;
    back: string;
    next: string;
    skip: string;
    finish: string;
    yes: string;
    no: string;
    error: string;
    eventLogError: string;
    movementLogError: string;
    unknownInitial: string;
    genericError: string;
    errorOccurred: string;
    retry: string;
    dashboardLoadError: string;
    or: string;
  };
  search: {
    placeholder: string;
    noResults: string;
    orders: string;
    products: string;
    customers: string;
  };
  realtime: {
    newOrder: string;
    newOrderDescription: string;
  };
  nav: {
    features: string;
    howItWorks: string;
    pricing: string;
    faq: string;
    dashboard: string;
    orders: string;
    customers: string;
    products: string;
    overview: string;
    signIn: string;
    signOut: string;
    startFree: string;
    landing: string;
    home: string;
    confirmation: string;
    delivery: string;
    shipments: string;
    inventory: string;
    analytics: string;
    expenses: string;
    team: string;
    integrations: string;
    settings: string;
    sectionOperations: string;
    sectionShipping: string;
    sectionProducts: string;
    sectionAnalysis: string;
    sectionManagement: string;
    more: string;
    live: string;
    reconnecting: string;
    offline: string;
    comingSoon: string;
    comingSoonSub: string;
    yourStore: string;
    apps: string;
    checkout: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statOrders: string;
    statWilayas: string;
    statCarriers: string;
  };
  landing: {
    brandTagline: string;
    merchantSignIn: string;
    navCarriers: string;
    navWorkflow: string;
    heroHowItWorks: string;
    heroEyebrow: string;
    heroTitlePrefix: string;
    heroTitleAccent: string;
    heroTitleSuffix: string;
    heroConfirmedOrder: string;
    heroOrderSent: string;
    heroNetProfit: string;
    heroProfitValue: string;
    heroProfitNote: string;
    heroImageAlt: string;
    spotlightConfirmationBadge: string;
    spotlightConfirmationTitle: string;
    spotlightConfirmationDesc: string;
    spotlightFinanceBadge: string;
    spotlightFinanceTitle: string;
    spotlightFinanceDesc: string;
    platformEyebrow: string;
    previewDashboard: string;
    stepsEyebrow: string;
    stepsHeading: string;
    stepConnectDesc: string;
    stepConfirmDesc: string;
    stepTrackDesc: string;
    carriersStripTitle: string;
    integrationSettings: string;
    mapEyebrow: string;
    mapHeading: string;
    mapSub: string;
    mapAriaLabel: string;
    mapCalloutWilayas: string;
    mapCalloutWilayasSub: string;
    mapCalloutMunicipalities: string;
    mapCalloutMunicipalitiesSub: string;
    mapCalloutDelivery: string;
    mapCalloutDeliverySub: string;
    cityAlgiers: string;
    cityOran: string;
    cityConstantine: string;
    cityBechar: string;
    cityOuargla: string;
    cityTindouf: string;
    cityTamanrasset: string;
    ctaBadge: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
    ctaImageAlt: string;
    pricingEyebrow: string;
    perMonth: string;
    planStarterBadge: string;
    planProBadge: string;
    planBusinessBadge: string;
    planStarterCta: string;
    planProCta: string;
    planBusinessCta: string;
    planStarterBullets: string[];
    planProBullets: string[];
    planBusinessBullets: string[];
    footerLocation: string;
    footerCopyright: string;
    featuresTitle: string;
    featuresSub: string;
    stepsTitle: string;
    carriersTitle: string;
    carriersSub: string;
    pricingTitle: string;
    pricingSub: string;
    testimonialsTitle: string;
    faqTitle: string;
    footerNote: string;
    monthly: string;
    popular: string;
    choosePlan: string;
    badge: string;
    heroTitle: string;
    heroSub: string;
    ctaStartFree: string;
    statTracking: string;
    statProfit: string;
    statWilayasPriced: string;
    featuresHeading: string;
    featureOrdersTitle: string;
    featureOrdersDesc: string;
    featureCallCenterTitle: string;
    featureCallCenterDesc: string;
    featureFakeOrdersTitle: string;
    featureFakeOrdersDesc: string;
    featureDeliveryTitle: string;
    featureDeliveryDesc: string;
    featureInventoryDesc: string;
    featureAnalyticsTitle: string;
    featureAnalyticsDesc: string;
    featureStoreIntegrationTitle: string;
    featureStoreIntegrationDesc: string;
    featureSmsWhatsappTitle: string;
    featureSmsWhatsappDesc: string;
    featureTeamTitle: string;
    featureTeamDesc: string;
    stepConnect: string;
    stepConfirm: string;
    stepTrack: string;
    carriersHeading: string;
    pricingHeading: string;
    pricePerMonth: string;
    faqHeading: string;
    faq1Q: string;
    faq1A: string;
    faq2Q: string;
    faq2A: string;
    faq3Q: string;
    faq3A: string;
    faq4Q: string;
    faq4A: string;
    faq5Q: string;
    faq5A: string;
    footerRights: string;
    metaTitle: string;
    metaDescription: string;
  };
  plans: {
    starterOrderLimit: string;
    starterFeatures: string[];
    proOrderLimit: string;
    proFeatures: string[];
    businessOrderLimit: string;
    businessFeatures: string[];
  };
  status: Record<OrderStatus, string>;
  dashboard: {
    title: string;
    subtitle: string;
    todayOrders: string;
    revenue: string;
    awaitingConfirmation: string;
    inDelivery: string;
    confirmRate: string;
    deliveryRate: string;
    returnRate: string;
    noData: string;
    chartTitle: string;
    day: string;
    week: string;
    month: string;
    topProducts: string;
    recentOrders: string;
    viewAll: string;
    unitsSold: string;
    welcomeTasks: string;
    welcomeHint: string;
    newMerchantTitle: string;
    newMerchantHint: string;
    taskAddProduct: string;
    taskConnectCarrier: string;
    taskCreateOrder: string;
    taskCreateShipment: string;
    taskInviteTeam: string;
    start: string;
    morning: {
      greeting: string;
      today: string;
      sevenDays: string;
      thirtyDays: string;
      periodLabel: string;
      notifications: string;
      attentionTitle: string;
      pendingConfirmation: string;
      oldestWaiting: string;
      startConfirmation: string;
      returnsPending: string;
      reviewThem: string;
      lowStock: string;
      orderStock: string;
      unverifiedWilaya: string;
      fixThem: string;
      allClear: string;
      sales: string;
      inProgress: string;
      netProfit: string;
      confirmRate: string;
      vsPrevious: string;
      salesAndProfits: string;
      salesSeries: string;
      profitSeries: string;
      orderFlow: string;
      statusNew: string;
      statusConfirmed: string;
      statusShipped: string;
      statusDelivered: string;
      statusReturned: string;
      statusCanceled: string;
      pendingOrders: string;
      minutesAgo: string;
      hoursAgo: string;
      sourceWooCommerce: string;
      sourceApi: string;
      sourceManual: string;
      duplicate: string;
      previousReturns: string;
      collection: string;
      collected: string;
      pendingCod: string;
      noPendingCod: string;
      topProducts: string;
      noSalesYet: string;
      latestActivity: string;
      newOrderFrom: string;
      orderConfirmedBy: string;
      ordersSentVia: string;
      noActivity: string;
      teamActor: string;
      chartDays: string;
      returnedShipments: string;
      markAllRead: string;
    };
    dailySummary: {
      button: string;
      title: string;
      subtitle: string;
      orders: string;
      confirmed: string;
      delivered: string;
      returned: string;
      revenue: string;
      netProfit: string;
      confirmRate: string;
      shareWhatsApp: string;
      copy: string;
      copied: string;
      copyFailed: string;
      loading: string;
      empty: string;
      footer: string;
      close: string;
    };
  };
  orders: {
    title: string;
    subtitle: string;
    newOrder: string;
    confirmAndSend: string;
    searchPlaceholder: string;
    allStatuses: string;
    allWilayas: string;
    allCarriers: string;
    bulkMark: string;
    exportSelected: string;
    exportCSV: string;
    orderNumber: string;
    selected: string;
    customer: string;
    phone: string;
    wilaya: string;
    product: string;
    amount: string;
    carrier: string;
    statusCol: string;
    date: string;
    actions: string;
    call: string;
    whatsapp: string;
    details: string;
    notes: string;
    notesPlaceholder: string;
    timeline: string;
    save: string;
    cancel: string;
    emptyTitle: string;
    emptySub: string;
    invalidPhone: string;
    whatsappTemplate: string;
    whatsappShippedTemplate: string;
    whatsappDeliveredTemplate: string;
    productDetails: string;
    productsSection: string;
    total: string;
    delivery: string;
    reason: string;
    restock: string;
    restockNotDeducted: string;
    blacklistAdd: string;
    blacklistReason: string;
    blacklistAdded: string;
    timelineSection: string;
    noEvents: string;
    returnRecorded: string;
    notesSaved: string;
    returned: string;
    recordReturn: string;
    returnReasonUnreachable: string;
    returnReasonRefused: string;
    returnReasonDamaged: string;
    returnReasonWrongItem: string;
    returnReasonDuplicate: string;
    returnReasonOther: string;
    restockHint: string;
    blacklistReasonOptional: string;
    blacklistAddedFull: string;
    badgeDuplicate: string;
    badgeBlacklist: string;
    badgePreviousReturns: string;
    badgeWilayaUnverified: string;
    correctWilaya: string;
    wilayaUpdated: string;
    restockNote: string;
    noRestockNote: string;
    sendToCarrier: string;
    sendTitle: string;
    sendHint: string;
    sendLoading: string;
    sendResolved: string;
    sendUnresolved: string;
    sendCity: string;
    sendDistrict: string;
    sendHub: string;
    sendNoDistricts: string;
    sendSelectTerritory: string;
    sendHubRequired: string;
    sendMissingAddress: string;
    sendCreateParcel: string;
    sendSending: string;
    sendSuccess: string;
    sendSuccessNoTracking: string;
    sendFailed: string;
    sendLocationsFailed: string;
    sendUnauthorized: string;
    sendNetwork: string;
    sendRetry: string;
  };
  products: {
    title: string;
    subtitle: string;
    addProduct: string;
    editProduct: string;
    searchPlaceholder: string;
    allCategories: string;
    name: string;
    price: string;
    cost: string;
    margin: string;
    stock: string;
    category: string;
    sku: string;
    variants: string;
    image: string;
    lowStock: string;
    inStock: string;
    delete: string;
    edit: string;
    save: string;
    cancel: string;
    emptyTitle: string;
    emptySub: string;
    exportCSV: string;
    addProductSub: string;
    dropImage: string;
    imageHint: string;
    uploadImage: string;
    primary: string;
    namePlaceholder: string;
    pricePlaceholder: string;
    quantity: string;
    lowStockThreshold: string;
    codEnabled: string;
    quickOrderHint: string;
    saveAndAdd: string;
    categoryElectronics: string;
    categoryAccessories: string;
    categoryHome: string;
    categoryClothing: string;
    csvName: string;
    csvSku: string;
    csvCategory: string;
    csvPrice: string;
    csvCost: string;
    csvStock: string;
  };
  delivery: {
    title: string;
    subtitle: string;
    avg: string;
    connected: string;
    ready: string;
    noShipments: string;
    successRate: string;
    noData: string;
    shipmentRate: string;
    connect: string;
    reconnect: string;
    connectTitle: string;
    connectHint: string;
    apiKey: string;
    tenantId: string;
    connectSave: string;
    connecting: string;
    connectSuccess: string;
    connectFailed: string;
    connectUnauthorized: string;
    connectNetwork: string;
    invalidTenant: string;
    apiKeyRequired: string;
    close: string;
  };
  shipments: {
    title: string;
    subtitle: string;
    new: string;
    order: string;
    carrier: string;
    tracking: string;
    cod: string;
    status: string;
    actions: string;
    create: string;
    selectOrder: string;
    trackingNumber: string;
    codAmount: string;
    createBtn: string;
    cancel: string;
    noShipments: string;
    pending: string;
    shipped: string;
    inTransit: string;
    delivered: string;
    returned: string;
    canceled: string;
    ship: string;
    deliver: string;
    return: string;
    chooseOrder: string;
    created: string;
    stuck: string;
    codCollected: string;
    date: string;
    collected: string;
  };
  expenses: {
    title: string;
    subtitle: string;
    totalExpenses: string;
    totalAds: string;
    addExpense: string;
    amount: string;
    note: string;
    add: string;
    category: string;
    date: string;
    noExpenses: string;
    addCampaign: string;
    platform: string;
    noCampaigns: string;
    invalidAmount: string;
    added: string;
    adsTab: string;
    categoryGeneral: string;
    categoryRent: string;
    categorySalaries: string;
    categoryShipping: string;
    categoryOther: string;
  };
  confirmation: {
    title: string;
    pendingCalls: string;
    confirmedToday: string;
    confirmRate: string;
    noPending: string;
    confirm: string;
    postpone: string;
    noAnswer: string;
    refuse: string;
    attempt: string;
    answered: string;
    postponed: string;
    refused: string;
    orderConfirmed: string;
    postponeRecorded: string;
    noAnswerRecorded: string;
    orderRefused: string;
    ordersCount: string;
    via: string;
  };
  analytics: {
    title: string;
    netRevenue: string;
    deliveryRate: string;
    returnRate: string;
    avgOrder: string;
    netProfit: string;
    monthlySales: string;
    last6Months: string;
    topWilayas: string;
    returns: string;
    noData: string;
    months: string[];
    comparedLastMonth: string;
    improvement: string;
    belowAverage: string;
    acrossWilayas: string;
    revenueLabel: string;
    expensesLabel: string;
    monthlySalesSub: string;
    salesLabel: string;
    topWilayasSub: string;
    ordersLabel: string;
    returnsCount: string;
    noReturns: string;
    profitBreakdown: string;
    productCosts: string;
    adSpend: string;
    topProducts: string;
    topProductsSub: string;
    deliveredLabel: string;
  };
  loading: {
    title: string;
    cardTitles: string[];
    cardSubtitles: string[];
    cardAlts: string[];
    statusMessages: string[];
  };
  customers: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterRepeat: string;
    filterNew: string;
    filterRisk: string;
    filterBlacklisted: string;
    exportCSV: string;
    searchPlaceholder: string;
    count: string;
    emptyTitle: string;
    emptySub: string;
    ordersCount: string;
    deliveryReturns: string;
    orders: string;
    blacklisted: string;
    addToBlacklist: string;
    reasonOptional: string;
    noOrders: string;
    blacklistAdded: string;
    segmentRepeat: string;
    segmentNew: string;
    segmentRisk: string;
    segmentBlacklisted: string;
    csvName: string;
    csvPhone: string;
    csvWilaya: string;
    csvOrders: string;
    csvSales: string;
    csvDelivered: string;
    csvReturns: string;
    csvLastOrder: string;
  };
  team: {
    title: string;
    totalMembers: string;
    activeAgents: string;
    pendingInvites: string;
    invite: string;
    all: string;
    phone: string;
    phoneConfirm: string;
    shipping: string;
    inviteSent: string;
    inviteMember: string;
    inviteDialogTitle: string;
    inviteDialogSub: string;
    inviteEmail: string;
    inviteEmailPlaceholder: string;
    inviteRole: string;
    inviteSubmit: string;
    invalidEmail: string;
    inviteExists: string;
    inviteCreated: string;
    invitePendingNote: string;
    inviteCanceled: string;
    cancelInvite: string;
    noMembers: string;
    storeManager: string;
    agent: string;
    stockKeeper: string;
    active: string;
    pending: string;
    initialFallback: string;
    ownerName: string;
    manager: string;
    confirmationsCount: string;
    membersCount: string;
    activeAgentsCount: string;
    oneInvite: string;
    invitesCount: string;
    today: string;
  };
  settings: {
    title: string;
    subtitle: string;
    storeIdentity: string;
    verified: string;
    saveChanges: string;
    basicData: string;
    storeName: string;
    defaultWilaya: string;
    supportPhone: string;
    preferences: string;
    autoConfirm: string;
    autoConfirmHint: string;
    smsOnDelivery: string;
    smsOnDeliveryHint: string;
    lowStockAlert: string;
    lowStockAlertHint: string;
    accountMgmt: string;
    accountMgmtSub: string;
    pauseStore: string;
    subtitleWithStore: string;
    notifications: string;
    defaultWilayaValue: string;
    pauseStoreDescription: string;
    whatsappTemplates: string;
    whatsappTemplatesHint: string;
    whatsappConfirmation: string;
    whatsappShipped: string;
    whatsappDelivered: string;
    templatePlaceholders: string;
    templatePreview: string;
    templateSave: string;
    templateSaved: string;
    templateReset: string;
    templateResetDone: string;
    templateDefaultHint: string;
    templateStorageHint: string;
    templateSampleProduct: string;
  };
  inventory: {
    title: string;
    subtitle: string;
    totalProducts: string;
    lowStock: string;
    stockValue: string;
    searchPlaceholder: string;
    all: string;
    low: string;
    out: string;
    addProduct: string;
    sku: string;
    product: string;
    category: string;
    available: string;
    price: string;
    status: string;
    actions: string;
    inStock: string;
    lowStockLabel: string;
    outOfStock: string;
    products: string;
    movements: string;
    noProducts: string;
    noMovements: string;
    adjustStock: string;
    change: string;
    reason: string;
    time: string;
    adjustTitle: string;
    invalidQty: string;
    stockAdjusted: string;
    error: string;
    productsCount: string;
    lowProductsCount: string;
    searchAriaLabel: string;
    pieces: string;
    signedChange: string;
  };
  integrations: {
    title: string;
    subtitle: string;
    notAuthorized: string;
    notAuthorizedSub: string;
    api: string;
    shopify: string;
    woocommerce: string;
    logs: string;
    intakeLogs: string;
    endpoint: string;
    copy: string;
    apiKeys: string;
    createKey: string;
    name: string;
    prefix: string;
    created: string;
    lastUsed: string;
    status: string;
    actions: string;
    revoked: string;
    active: string;
    revoke: string;
    noKeys: string;
    keyName: string;
    keyNameRequired: string;
    keyCreated: string;
    keyWarning: string;
    close: string;
    create: string;
    cancel: string;
    error: string;
    docs: string;
    docsIntro: string;
    fields: string;
    field: string;
    type: string;
    required: string;
    description: string;
    yes: string;
    no: string;
    customerName: string;
    phone: string;
    phoneDesc: string;
    wilaya: string;
    wilayaDesc: string;
    commune: string;
    address: string;
    deliveryType: string;
    deliveryPrice: string;
    notes: string;
    items: string;
    externalId: string;
    webhookUrl: string;
    state: string;
    activeStatus: string;
    paused: string;
    signingSecret: string;
    pasteSecret: string;
    saveSecret: string;
    secretSaved: string;
    secretRequired: string;
    setupSteps: string;
    step1Shopify: string;
    step2Shopify: string;
    step3Shopify: string;
    step4Shopify: string;
    step1Woo: string;
    step2Woo: string;
    step3Woo: string;
    step4Woo: string;
    noLogs: string;
    source: string;
    logStatus: string;
    logError: string;
    logTime: string;
    details: string;
    payload: string;
    accepted: string;
    rejected: string;
    duplicate: string;
    copied: string;
    keyRevoked: string;
    createKeyTitle: string;
    designTitle: string;
    designSubtitle: string;
    designHeroBadge: string;
    designHeroTitle: string;
    designHeroDesc: string;
    designStatApps: string;
    designStatAppsDesc: string;
    designStatSync: string;
    designStatSyncDesc: string;
    designStatNoCode: string;
    designStatNoCodeDesc: string;
    designGridTitle: string;
    designGridCount: string;
    designStep1Title: string;
    designStep1Desc: string;
    designStep2Title: string;
    designStep2Desc: string;
    designStep3Title: string;
    designStep3Desc: string;
    appGoogleSheets: string;
    appGoogleSheetsDesc: string;
    appMetaPixel: string;
    appMetaPixelDesc: string;
    appAirtable: string;
    appAirtableDesc: string;
    appShopify: string;
    appShopifyDesc: string;
    appTiktok: string;
    appTiktokDesc: string;
    appSnapchat: string;
    appSnapchatDesc: string;
    appGoogleAds: string;
    appGoogleAdsDesc: string;
    appWhatsapp: string;
    appWhatsappDesc: string;
    appTelegram: string;
    appTelegramDesc: string;
    appWooCommerce: string;
    appWooCommerceDesc: string;
    appZapier: string;
    appZapierDesc: string;
    appChargily: string;
    appChargilyDesc: string;
    designCtaGoogleSheets: string;
    designCtaMetaPixel: string;
    designCtaAirtable: string;
    designCtaShopify: string;
    designCtaTiktok: string;
    designCtaSnapchat: string;
    designCtaGoogleAds: string;
    designCtaWhatsapp: string;
    designCtaTelegram: string;
    designCtaWooCommerce: string;
    designCtaZapier: string;
    designCtaChargily: string;
  };
  onboarding: {
    title: string;
    storeInfo: string;
    storeName: string;
    storeNameRequired: string;
    selectWilaya: string;
    searchWilaya: string;
    deliveryCompanies: string;
    optional: string;
    saveError: string;
    phone: string;
    invalidPhone: string;
    businessType: string;
    selectBusinessType: string;
    salesChannels: string;
    monthlyOrders: string;
    selectMonthlyOrders: string;
    team: string;
    solo: string;
    withTeam: string;
    agentsCount: string;
    logo: string;
    chooseImage: string;
    defaultDelivery: string;
    homeDelivery: string;
    deskDelivery: string;
    preparing: string;
    preparingSub: string;
    steps: string[];
    businessRetail: string;
    businessWholesale: string;
    businessDropshipping: string;
    businessServices: string;
    businessOther: string;
    channelWebsite: string;
    channelWhatsapp: string;
    ordersUnder50: string;
    ordersOver1000: string;
  };
  auth: {
    signInTitle: string;
    signUpTitle: string;
    forgotTitle: string;
    resetTitle: string;
    email: string;
    password: string;
    showPassword: string;
    hidePassword: string;
    newPassword: string;
    displayName: string;
    storeName: string;
    signInBtn: string;
    signUpBtn: string;
    continueWithGoogle: string;
    sendResetBtn: string;
    updatePasswordBtn: string;
    forgotLink: string;
    noAccount: string;
    hasAccount: string;
    backToSignIn: string;
    checkEmail: string;
    resetSent: string;
    passwordUpdated: string;
    recoveryMissing: string;
    fillAllFields: string;
    invalidEmail: string;
    passwordMinLength: string;
    passwordsMismatch: string;
    storeAndWilayaRequired: string;
    accountCreationFailed: string;
    emailAlreadyUsed: string;
    networkError: string;
    checkEmailTitle: string;
    confirmationEmailSent: string;
    createYourStore: string;
    completeInfoAfterLogin: string;
    firstName: string;
    lastName: string;
    confirmPassword: string;
    selectCarriers: string;
    skipForNow: string;
    creating: string;
    enterEmailAndPassword: string;
    invalidCredentials: string;
    confirmEmailFirst: string;
    resendConfirmation: string;
    confirmationResent: string;
    tooManyAttempts: string;
    signInFailed: string;
    sessionNotConfirmed: string;
    signingIn: string;
    brandTagline: string;
    backHome: string;
    welcomeTitle: string;
    welcomeSubtitle: string;
    orEmail: string;
    rememberMe: string;
    signInToDashboard: string;
    noMerchantAccount: string;
    createStoreFree: string;
    secureConnection: string;
    copyright: string;
    asideBadge: string;
    asideTitle: string;
    asideSubtitle: string;
    asideIllustrationAlt: string;
    valueFasterTitle: string;
    valueFasterDesc: string;
    valueWilayasTitle: string;
    valueWilayasDesc: string;
    valueProfitsTitle: string;
    valueProfitsDesc: string;
  };
  signup: {
    stepAccount: string;
    stepStore: string;
    stepWilaya: string;
    stepCarriers: string;
    stepLaunch: string;
    progressAria: string;
    haveAccount: string;
    signIn: string;
    google: string;
    orPersonal: string;
    fullName: string;
    phone: string;
    nameRequired: string;
    nextStore: string;
    step1Eyebrow: string;
    step1Title: string;
    step1Desc: string;
    step2Eyebrow: string;
    step2Title: string;
    step2Desc: string;
    storeLogo: string;
    storeLogoHint: string;
    uploadLogo: string;
    storeDomain: string;
    domainInvalid: string;
    domainSuggestions: string;
    productCategory: string;
    categoryElectronics: string;
    categoryFashion: string;
    categoryBeauty: string;
    categoryHome: string;
    previous: string;
    nextWilaya: string;
    step3Eyebrow: string;
    step3Title: string;
    step3Desc: string;
    wilaya: string;
    municipality: string;
    pickupAddress: string;
    morningWindow: string;
    eveningWindow: string;
    nextCarriers: string;
    step4Eyebrow: string;
    step4Title: string;
    pickupWarehouse: string;
    pickupOffice: string;
    nextLaunch: string;
    step5Eyebrow: string;
    step5Title: string;
    step5Desc: string;
    savedForLater: string;
    summaryPickup: string;
    summaryCarriers: string;
    summaryNoCarriers: string;
    summaryConfirmation: string;
    confirmationEnabled: string;
    editCarriers: string;
    launch: string;
    launching: string;
    securityFooter: string;
    valueFastTitle: string;
    valueFastDesc: string;
    valuePickupTitle: string;
    valuePickupDesc: string;
    valueFreeTitle: string;
    valueFreeDesc: string;
    aside1Pill: string;
    aside1Title: string;
    aside1Desc: string;
    aside2Pill: string;
    aside2Title: string;
    aside2Desc: string;
    aside3Pill: string;
    aside3Title: string;
    aside3Desc: string;
    aside4Pill: string;
    aside4Title: string;
    aside4Desc: string;
    aside5Pill: string;
    aside5Title: string;
    aside5Desc: string;
    illus1Alt: string;
    illus2Alt: string;
    illus3Alt: string;
    illus4Alt: string;
    illus5Alt: string;
    carrierYalidineDesc: string;
    carrierZrDesc: string;
    carrierDhdDesc: string;
    carrierNoestDesc: string;
    carrierMaystroDesc: string;
    carrierEcotrackDesc: string;
    carrierGuepexDesc: string;
    carrierProcolisDesc: string;
    logoPreviewAlt: string;
  };
}

const arBase = {
  common: {
    loading: "جارٍ التحميل...",
    empty: "لا توجد بيانات",
    loadMore: "تحميل المزيد",
    save: "حفظ",
    cancel: "إلغاء",
    close: "إغلاق",
    search: "بحث",
    all: "الكل",
    view: "عرض",
    call: "اتصال",
    confirm: "تأكيد",
    postpone: "تأجيل",
    refuse: "إلغاء",
    noAnswer: "لا يرد",
    add: "إضافة",
    edit: "تعديل",
    delete: "حذف",
    create: "إنشاء",
    back: "رجوع",
    next: "التالي",
    skip: "تخطي",
    finish: "إنهاء",
    yes: "نعم",
    no: "لا",
    error: "خطأ",
    eventLogError: "خطأ في تسجيل الحدث",
    movementLogError: "خطأ في تسجيل الحركة",
    unknownInitial: "؟",
  },
  search: {
    placeholder: "بحث في الطلبات، المنتجات، الزبائن...",
    noResults: "لا توجد نتائج",
    orders: "الطلبات",
    products: "المنتجات",
    customers: "الزبائن",
  },
  realtime: {
    newOrder: "طلب جديد",
    newOrderDescription: "تم استلام طلب جديد في متجرك.",
  },
  nav: {
    features: "المميزات",
    howItWorks: "كيف يعمل",
    pricing: "الأسعار",
    faq: "الأسئلة الشائعة",
    dashboard: "لوحة التحكم",
    orders: "الطلبات",
    customers: "الزبائن",
    products: "المنتجات",
    overview: "نظرة عامة",
    signIn: "تسجيل الدخول",
    signOut: "تسجيل الخروج",
    startFree: "ابدأ مجاناً",
    landing: "الصفحة الرئيسية",
    home: "الرئيسية",
    confirmation: "التأكيد",
    delivery: "التوصيل",
    shipments: "الشحنات",
    inventory: "المخزون",
    analytics: "الإحصائيات",
    expenses: "المصاريف",
    team: "الفريق",
    integrations: "الربط",
    settings: "الإعدادات",
    sectionOperations: "العمليات",
    sectionShipping: "الشحن",
    sectionProducts: "المنتجات",
    sectionAnalysis: "التحليل",
    sectionManagement: "الإدارة",
    more: "المزيد",
    live: "مباشر",
    reconnecting: "إعادة الاتصال",
    offline: "غير متصل",
    comingSoon: "قريبًا",
    comingSoonSub: "هذه الصفحة قيد التطوير. سنضيفها قريبًا.",
    yourStore: "متجرك",
    apps: "التطبيقات",
    checkout: "نموذج الدفع",
  },
  hero: {
    eyebrow: "مصمم خصيصاً للتجارة الإلكترونية في الجزائر",
    title: "أدر متجرك وطلبات الدفع عند الاستلام من مكان واحد",
    subtitle:
      "من إنشاء صفحة المنتج إلى تأكيد الطلبات، الربط مع شركات التوصيل في 58 ولاية، تتبع المرتجعات وحساب أرباحك الصافية بالدينار الجزائري.",
    ctaPrimary: "ابدأ مجاناً",
    ctaSecondary: "كيف يعمل",
    statOrders: "تأكيد أسرع للطلبات",
    statWilayas: "ولاية مغطاة",
    statCarriers: "شركات توصيل جزائرية",
  },
  landing: {
    brandTagline: "منصة الدفع عند الاستلام",
    navCarriers: "شركات التوصيل",
    heroEyebrow: "نظام إدارة الدفع عند الاستلام للتجارة الإلكترونية",
    heroTitlePrefix: "تحكّم في",
    heroTitleAccent: "طلباتك وأرباحك",
    heroTitleSuffix: "من لوحة واحدة",
    heroConfirmedOrder: "تم تأكيد الطلب",
    heroOrderSent: "أُرسل إلى Yalidine • 16 - الجزائر",
    heroNetProfit: "صافي الأرباح الحقيقية اليوم",
    heroProfitValue: "184,500 دج",
    heroProfitNote: "بعد خصم التوصيل والمرتجع",
    platformEyebrow: "منصة متكاملة للتجار",
    previewDashboard: "معاينة لوحة التحكم",
    stepsEyebrow: "ثلاث خطوات بسيطة",
    stepsHeading: "كيف يعمل",
    stepConnectDesc: "استورد الطلبات تلقائيًا من متجرك أو عبر API.",
    stepConfirmDesc: "تأكيد سريع مع الفريق وإصدار البوليصة بنقرة.",
    stepTrackDesc: "اعرف صافي ربحك ومستحقاتك لدى كل ناقل.",
    carriersStripTitle: "نعمل مع شركات التوصيل التي تتعامل معها",
    integrationSettings: "إعدادات الربط",
    pricingEyebrow: "أسعار شفافة بدون عمولة",
    perMonth: "/ شهر",
    planStarterBadge: "للمبتدئين",
    planProBadge: "الأكثر اختيارًا",
    planBusinessBadge: "للمتاجر الكبرى",
    planStarterCta: "ابدأ مجانًا",
    planProCta: "اشترك في باقة Pro",
    planBusinessCta: "تواصل معنا",
    footerLocation: "الجزائر العاصمة — 58 ولاية",
    featuresTitle: "كل ما يحتاجه تاجر الدفع عند الاستلام",
    featuresSub: "أدوات عملية تختصر ساعات من العمل اليدوي وتقلل نسبة المرتجعات.",
    stepsTitle: "ابدأ البيع في 3 خطوات بسيطة",
    carriersTitle: "متوافق مع أشهر شركات التوصيل في الجزائر",
    carriersSub: "أرسل الطرود بنقرة واحدة، اطبع البوليصة وتابع حالة التوصيل تلقائياً.",
    pricingTitle: "خطط شفافة تناسب حجم متجرك",
    pricingSub: "ابدأ مجاناً وقم بالترقية مع نمو طلباتك اليومية.",
    testimonialsTitle: "ثقة تجار جزائريين في مختلف الولايات",
    faqTitle: "الأسئلة الشائعة",
    footerNote: "منصة جزائرية متكاملة لإدارة التجارة الإلكترونية والدفع عند الاستلام.",
    monthly: "/ شهرياً",
    popular: "الأكثر طلباً",
    choosePlan: "اختر الخطة",
  },
  status: {
    new: "جديد",
    confirmed: "مؤكد",
    shipped: "قيد التوصيل",
    delivered: "تم التوصيل",
    returned: "مرتجع",
    canceled: "ملغى",
  },
  dashboard: {
    title: "نظرة عامة",
    subtitle: "ملخص أداء متجرك اليومي ونسب التأكيد والتوصيل",
    todayOrders: "طلبات اليوم",
    revenue: "المبيعات",
    awaitingConfirmation: "بانتظار التأكيد",
    inDelivery: "قيد التوصيل",
    confirmRate: "نسبة التأكيد",
    deliveryRate: "نسبة التوصيل",
    returnRate: "نسبة المرتجعات",
    noData: "لا توجد بيانات بعد. أضف طلبًا أو منتجًا للبدء.",
    chartTitle: "تطور الطلبات والمبيعات",
    day: "يومي",
    week: "أسبوعي",
    month: "شهري",
    topProducts: "أكثر المنتجات مبيعاً",
    recentOrders: "أحدث الطلبات",
    viewAll: "عرض الكل",
    unitsSold: "طلب",
    welcomeTasks: "قائمة الترحيب",
    welcomeHint: "أكمل هذه المهام للبدء ({done}/{total})",
    newMerchantTitle: "مرحبًا بك في كود يو",
    newMerchantHint: "جهّز متجرك، ثم أضف أول طلب لترى أرقامك تتغير هنا.",
    taskAddProduct: "أضف منتجك الأول",
    taskConnectCarrier: "ربط شركة توصيل",
    taskCreateOrder: "أنشئ طلبك الأول",
    taskCreateShipment: "أنشئ أول شحنة",
    taskInviteTeam: "دعوة فريقك",
    start: "ابدأ",
    morning: {
      greeting: "صباح الخير {name}",
      today: "اليوم",
      sevenDays: "7 أيام",
      thirtyDays: "30 يومًا",
      periodLabel: "الفترة",
      notifications: "الإشعارات",
      attentionTitle: "يحتاج انتباهك الآن",
      pendingConfirmation: "طلبًا ينتظر التأكيد",
      oldestWaiting: "الأقدم بانتظار {count} دقيقة",
      startConfirmation: "ابدأ التأكيد",
      returnsPending: "مرتجعات بانتظار تأكيدك",
      reviewThem: "راجعها",
      lowStock: "منتجات قاربت على النفاد",
      orderStock: "اطلب مخزونًا",
      unverifiedWilaya: "طلبات بولاية غير مؤكدة",
      fixThem: "صحّحها",
      allClear: "كل شيء تمام",
      sales: "المبيعات المسلّمة",
      inProgress: "قيد التنفيذ: {count} طلب · {amount} دج",
      netProfit: "صافي الربح",
      confirmRate: "نسبة التأكيد",
      vsPrevious: "مقارنة بالفترة السابقة",
      salesAndProfits: "المبيعات والأرباح",
      salesSeries: "المبيعات",
      profitSeries: "صافي الربح",
      orderFlow: "مسار الطلبات",
      statusNew: "جديد",
      statusConfirmed: "مؤكد",
      statusShipped: "تم الإرسال",
      statusDelivered: "تم التسليم",
      statusReturned: "مرتجع",
      statusCanceled: "ملغي",
      pendingOrders: "طلبات بانتظار التأكيد",
      minutesAgo: "منذ {count} دقيقة",
      hoursAgo: "منذ {count} ساعة",
      sourceWooCommerce: "WooCommerce",
      sourceApi: "API",
      sourceManual: "يدوي",
      duplicate: "مكرر",
      previousReturns: "مرتجعات سابقة",
      collection: "التحصيل المالي",
      collected: "تم التحصيل",
      pendingCod: "معلق",
      noPendingCod: "لا توجد مبالغ معلقة",
      topProducts: "أفضل المنتجات",
      noSalesYet: "لا توجد مبيعات بعد",
      latestActivity: "آخر النشاطات",
      newOrderFrom: "طلب جديد من {source}",
      orderConfirmedBy: "تم تأكيد الطلب {number} بواسطة {actor}",
      ordersSentVia: "تم إرسال {count} طلبات عبر {carrier}",
      noActivity: "لا توجد نشاطات بعد",
      teamActor: "الفريق",
      chartDays: "مدة الرسم",
      returnedShipments: "شحنات مرتجعة",
      markAllRead: "تحديد الكل كمقروء",
    },
    dailySummary: {
      button: "ملخص اليوم",
      title: "ملخص اليوم",
      subtitle: "أرقام اليوم جاهزة للمشاركة مع فريقك أو شريكك.",
      orders: "الطلبات",
      confirmed: "المؤكدة",
      delivered: "المسلّمة",
      returned: "المرتجعة",
      revenue: "المبيعات",
      netProfit: "صافي الربح",
      confirmRate: "نسبة التأكيد",
      shareWhatsApp: "مشاركة عبر واتساب",
      copy: "نسخ الملخص",
      copied: "تم نسخ الملخص",
      copyFailed: "تعذّر نسخ الملخص",
      loading: "جارٍ تحميل أرقام اليوم...",
      empty: "لا توجد طلبات اليوم بعد.",
      footer: "أُرسل من COD YOU",
      close: "إغلاق",
    },
  },
  orders: {
    title: "إدارة الطلبات",
    subtitle: "تأكيد الطلبات، التصفية حسب الولاية وشركة التوصيل، والتواصل السريع",
    newOrder: "طلب جديد",
    confirmAndSend: "تأكيد وإرسال",
    searchPlaceholder: "ابحث بالاسم، الهاتف أو رقم الطلب...",
    allStatuses: "كل الحالات",
    allWilayas: "كل الولايات",
    allCarriers: "كل شركات التوصيل",
    bulkMark: "تحديث الحالة المحددة",
    selected: "محدد",
    exportSelected: "تصدير المحدد",
    customer: "الزبون",
    phone: "الهاتف",
    wilaya: "الولاية",
    product: "المنتج",
    amount: "المبلغ",
    carrier: "التوصيل",
    statusCol: "الحالة",
    date: "التاريخ",
    actions: "إجراءات",
    call: "اتصال",
    whatsapp: "واتساب",
    details: "التفاصيل",
    notes: "ملاحظات داخلية",
    notesPlaceholder: "مثال: الزبون طلب التوصيل بعد الساعة 17:00...",
    timeline: "سجل الطلب",
    save: "حفظ التغييرات",
    cancel: "إلغاء",
    emptyTitle: "لا توجد طلبات مطابقة",
    emptySub: "جرّب تغيير الفلاتر أو أضف أول طلب لمتجرك الآن.",
    invalidPhone: "أدخل رقم هاتف جزائري صحيح (05 / 06 / 07 أو +213)",
    whatsappTemplate:
      "مرحباً {name}، نؤكد معك طلبك رقم {number} ({product}) بمبلغ {amount} إلى ولاية {wilaya}.",
    whatsappShippedTemplate:
      "مرحباً {name}، طلبك رقم {number} ({product}) في الطريق إليك في {wilaya}. المبلغ عند الاستلام: {amount}. شكراً لثقتك في {store}.",
    whatsappDeliveredTemplate:
      "مرحباً {name}، تم تسليم طلبك رقم {number} بنجاح. شكراً لتعاملك مع {store}!",
    orderNumber: "رقم الطلب",
    exportCSV: "تصدير CSV",
    productDetails: "تفاصيل المنتج",
    productsSection: "المنتجات",
    total: "المجموع",
    delivery: "التوصيل",
    reason: "السبب",
    restock: "إعادة المخزون",
    restockNotDeducted: "غير محسوب",
    blacklistAdd: "إضافة إلى القائمة السوداء",
    blacklistReason: "السبب",
    blacklistAdded: "تم الإضافة",
    timelineSection: "الجدول الزمني",
    noEvents: "لا توجد أحداث",
    returnRecorded: "تم تسجيل المرتجع",
    notesSaved: "تم حفظ الملاحظات",
    returned: "مرتجع",
    recordReturn: "تسجيل مرتجع",
    returnReasonUnreachable: "الزبون غير قابل للوصول",
    returnReasonRefused: "رفض الاستلام عند الباب",
    returnReasonDamaged: "منتج تالف",
    returnReasonWrongItem: "منتج خاطئ",
    returnReasonDuplicate: "طلب مكرر",
    returnReasonOther: "سبب آخر",
    restockHint: "لم يتم خصم هذا الطلب من المخزون",
    blacklistReasonOptional: "السبب (اختياري)",
    blacklistAddedFull: "تمت الإضافة إلى القائمة السوداء",
    badgeDuplicate: "مكرر",
    badgeBlacklist: "قائمة سوداء",
    badgePreviousReturns: "مرتجعات سابقة",
    badgeWilayaUnverified: "ولاية غير مؤكدة",
    correctWilaya: "تصحيح الولاية",
    wilayaUpdated: "تم حفظ الولاية",
    restockNote: "(إعادة للمخزون)",
    noRestockNote: "(بدون إعادة)",
    sendToCarrier: "إرسال إلى ZR Express",
    sendTitle: "إرسال الطلب إلى ZR Express",
    sendHint: "تأكد من مطابقة الولاية والبلدية في ZR Express قبل إنشاء الطرد.",
    sendLoading: "جارٍ تحميل مواقع ZR Express...",
    sendResolved: "تم مطابقة العنوان تلقائيًا.",
    sendUnresolved: "تعذرت مطابقة العنوان تلقائيًا. اختر المنطقة الصحيحة في ZR Express.",
    sendCity: "الولاية في ZR Express",
    sendDistrict: "البلدية في ZR Express",
    sendHub: "نقطة الاستلام",
    sendNoDistricts: "لا توجد بلديات متاحة لهذه الولاية.",
    sendSelectTerritory: "اختر الولاية والبلدية قبل الإرسال.",
    sendHubRequired: "اختر نقطة استلام للتوصيل إلى المكتب.",
    sendMissingAddress: "أضف الولاية إلى الطلب قبل الإرسال.",
    sendCreateParcel: "إنشاء الطرد",
    sendSending: "جارٍ الإرسال...",
    sendSuccess: "تم إرسال الطلب إلى ZR Express. رقم التتبع: {tracking}",
    sendSuccessNoTracking: "تم إرسال الطلب إلى ZR Express.",
    sendFailed: "تعذر إرسال الطلب إلى ZR Express. يرجى المحاولة مرة أخرى.",
    sendLocationsFailed: "تعذر تحميل مواقع ZR Express. يرجى المحاولة مرة أخرى.",
    sendUnauthorized: "انتهت جلسة تسجيل الدخول. يرجى تسجيل الدخول مرة أخرى.",
    sendNetwork: "تعذر الاتصال بالخادم. تحقق من الإنترنت ثم حاول مرة أخرى.",
    sendRetry: "إعادة المحاولة",
  },
  products: {
    title: "المنتجات والمخزون",
    subtitle: "أدر أسعار البيع والتكلفة، المخزون، والمتغيرات لمتجرك",
    addProduct: "إضافة منتج",
    editProduct: "تعديل المنتج",
    searchPlaceholder: "ابحث باسم المنتج أو رمز SKU...",
    allCategories: "كل التصنيفات",
    name: "اسم المنتج",
    price: "سعر البيع (DA)",
    cost: "سعر التكلفة (DA)",
    margin: "الهامش",
    stock: "المخزون",
    category: "التصنيف",
    sku: "رمز SKU",
    variants: "المتغيرات (مقاس / لون)",
    image: "صورة المنتج",
    lowStock: "مخزون منخفض",
    inStock: "متوفر",
    delete: "حذف",
    edit: "تعديل",
    save: "حفظ المنتج",
    cancel: "إلغاء",
    emptyTitle: "لا توجد منتجات بعد",
    emptySub: "أضف منتجك الأول لتبدأ استقبال طلبات الدفع عند الاستلام.",
    exportCSV: "تصدير CSV",
    addProductSub: "أضف تفاصيل المنتج وصورته ليظهر مباشرة في مخزون متجر النخيل",
    dropImage: "اسحب وأفلت صورة المنتج هنا",
    imageHint: "PNG أو JPG بدقة عالية، الحد الأقصى 5 ميغابايت",
    uploadImage: "رفع صورة",
    primary: "رئيسية",
    namePlaceholder: "مثال: ساعة ذكية رياضية X10",
    pricePlaceholder: "4 800 دج",
    quantity: "الكمية المتوفرة",
    lowStockThreshold: "حد تنبيه النفاد",
    codEnabled: "تفعيل الدفع عند الاستلام (COD)",
    quickOrderHint: "إظهار المنتج تلقائياً في روابط الطلب السريع لـ 58 ولاية",
    saveAndAdd: "حفظ وإضافة للمخزون",
    categoryElectronics: "إلكترونيات",
    categoryAccessories: "إكسسوارات",
    categoryHome: "أجهزة منزلية",
    categoryClothing: "ملابس وأحذية",
    csvName: "اسم المنتج",
    csvSku: "SKU",
    csvCategory: "التصنيف",
    csvPrice: "سعر البيع",
    csvCost: "التكلفة",
    csvStock: "المخزون",
  },
  delivery: {
    title: "التوصيل",
    subtitle: "أداء التسليم حسب شركة التوصيل",
    avg: "متوسط",
    connected: "متصل",
    ready: "جاهز للربط",
    noShipments: "لا توجد شحنات",
    successRate: "نسبة الطرود المسلمة بنجاح",
    noData: "لا توجد شحنات بعد. أرسل طلباتك لشركات التوصيل لتظهر الإحصائيات.",
    shipmentRate: "{count} شحنة • {rate}% تسليم",
    connect: "ربط",
    reconnect: "تحديث الاتصال",
    connectTitle: "ربط ZR Express",
    connectHint: "أدخل بيانات الحساب من ZR Express. تُحفظ بأمان على الخادم ولا تُعرض في المتصفح.",
    apiKey: "مفتاح API",
    tenantId: "معرّف المستأجر (UUID)",
    connectSave: "حفظ الاتصال",
    connecting: "جارٍ الاتصال...",
    connectSuccess: "تم ربط ZR Express بنجاح.",
    connectFailed: "تعذر ربط ZR Express. يرجى المحاولة مرة أخرى.",
    connectUnauthorized: "انتهت جلسة تسجيل الدخول. يرجى تسجيل الدخول مرة أخرى ثم المحاولة.",
    connectNetwork: "تعذر الوصول إلى خدمة الربط. تحقق من اتصالك بالإنترنت ثم حاول مرة أخرى.",
    invalidTenant: "معرّف المستأجر غير صالح. يجب أن يكون UUID صحيحًا.",
    apiKeyRequired: "مفتاح API مطلوب.",
    close: "إغلاق",
  },
  shipments: {
    title: "الشحنات",
    subtitle: "تتبع شحناتك وشركات التوصيل",
    new: "شحنة جديدة",
    order: "الطلب",
    carrier: "الناقل",
    tracking: "رقم التتبع",
    cod: "COD",
    status: "الحالة",
    actions: "إجراءات",
    create: "إنشاء",
    selectOrder: "اختر طلبًا",
    trackingNumber: "رقم التتبع",
    codAmount: "مبلغ COD",
    createBtn: "إنشاء",
    cancel: "إلغاء",
    noShipments: "لا توجد شحنات",
    pending: "قيد الانتظار",
    shipped: "تم الشحن",
    inTransit: "قيد التوصيل",
    delivered: "تم التسليم",
    returned: "مرتجع",
    canceled: "ملغى",
    ship: "شحن",
    deliver: "تسليم",
    return: "إرجاع",
    chooseOrder: "اختر طلبًا",
    created: "تم إنشاء الشحنة",
    stuck: "عالقة",
    codCollected: "تم التحصيل",
    date: "التاريخ",
    collected: "تم التحصيل",
  },
  expenses: {
    title: "المصاريف والحملات",
    subtitle: "تتبع المصاريف وإعلاناتك",
    totalExpenses: "إجمالي المصاريف",
    totalAds: "إجمالي الإعلانات",
    addExpense: "إضافة مصروف",
    amount: "المبلغ",
    note: "ملاحظة",
    add: "إضافة",
    category: "التصنيف",
    date: "التاريخ",
    noExpenses: "لا توجد مصاريف",
    addCampaign: "إضافة حملة إعلانية",
    platform: "المنصة",
    noCampaigns: "لا توجد حملات",
  },
  confirmation: {
    title: "التأكيد",
    pendingCalls: "بانتظار الاتصال",
    confirmedToday: "مؤكدة اليوم",
    confirmRate: "معدل التأكيد",
    noPending: "لا توجد طلبات بانتظار التأكيد",
    confirm: "تأكيد الطلب",
    postpone: "تأجيل",
    noAnswer: "لا يرد",
    refuse: "إلغاء",
    attempt: "المحاولة",
    answered: "تم التأكيد",
    postponed: "مؤجل",
    refused: "مرفوض",
    orderConfirmed: "تم تأكيد الطلب",
    postponeRecorded: "تم التأجيل",
    noAnswerRecorded: "تم تسجيل: لا يرد",
    orderRefused: "تم رفض الطلب",
    ordersCount: "{count} طلبًا",
    via: "عبر",
  },
  analytics: {
    title: "الإحصائيات",
    netRevenue: "صافي المداخيل (الشهر)",
    deliveryRate: "نسبة التسليم الناجح",
    returnRate: "نسبة المرتجعات",
    avgOrder: "متوسط قيمة الطلب",
    netProfit: "صافي الربح",
    monthlySales: "تطور المبيعات الشهرية",
    last6Months: "آخر 6 أشهر",
    topWilayas: "أعلى الولايات طلبًا",
    returns: "المرتجعات",
    noData: "لا توجد بيانات",
    months: ["جوان", "جويلية", "أوت", "سبتمبر", "أكتوبر", "نوفمبر"],
    comparedLastMonth: "مقارنة بالشهر الماضي",
    improvement: "تحسن",
    belowAverage: "أقل من المتوسط العام",
    acrossWilayas: "عبر {count} ولاية",
    revenueLabel: "إيرادات",
    expensesLabel: "مصاريف",
    monthlySalesSub: "إجمالي تحصيل الدفع عند الاستلام (بالألف دج)",
    salesLabel: "المبيعات (دج)",
    topWilayasSub: "توزيع الطلبات المؤكدة ونسبة نجاح التسليم",
    ordersLabel: "الطلبات",
    returnsCount: "عدد المرتجعات: {count}",
    noReturns: "لا توجد مرتجعات",
    profitBreakdown: "تفصيل الربح بناءً على بيانات المتجر",
    productCosts: "تكلفة المنتجات",
    adSpend: "إعلانات",
    topProducts: "أفضل المنتجات",
    topProductsSub: "حسب الإيرادات وعدد الطلبات",
    deliveredLabel: "تم التوصيل",
  },
  loading: {
    title: "جاري تحميل بيئة العمل الذكية",
    cardTitles: ["1. تأكيد الطلبات", "2. توصيل 58 ولاية", "3. تحصيل المبالغ"],
    cardSubtitles: [
      "تصفية سريعة بالمكالمات",
      "تتبع فوري لشركات الشحن",
      "تسويات مالية دقيقة بالدينار",
    ],
    cardAlts: ["تأكيد الطلب", "توصيل 58 ولاية", "تحصيل المبلغ"],
    statusMessages: [
      "جلب طلبات التأكيد الجديدة...",
      "ربط المسارات عبر 58 ولاية...",
      "حساب تسويات الدفع عند الاستلام...",
    ],
  },
  customers: {
    title: "الزبائن",
    subtitle: "قائمة زبائنك وطلباتهم",
    filterAll: "الكل",
    filterRepeat: "متكررون",
    filterNew: "جدد",
    filterRisk: "مرتجعات مرتفعة",
    filterBlacklisted: "محظورون",
    exportCSV: "تصدير CSV",
    searchPlaceholder: "ابحث بالاسم أو الهاتف أو الولاية...",
    count: "{count} زبون",
    emptyTitle: "لا توجد زبائن",
    emptySub: "ستظهر الزبائن هنا بعد استقبال طلبات.",
    ordersCount: "{count} طلبات",
    deliveryReturns: "تسليم {delivered} • مرتجع {returned}",
    orders: "الطلبات",
    blacklisted: "محظور",
    addToBlacklist: "إضافة إلى القائمة السوداء",
    reasonOptional: "السبب (اختياري)",
    noOrders: "لا توجد طلبات",
    blacklistAdded: "تمت الإضافة إلى القائمة السوداء",
    segmentRepeat: "متكرر",
    segmentNew: "جديد",
    segmentRisk: "مرتجعات مرتفعة",
    segmentBlacklisted: "محظور",
    csvName: "الاسم",
    csvPhone: "الهاتف",
    csvWilaya: "الولاية",
    csvOrders: "الطلبات",
    csvSales: "المبيعات",
    csvDelivered: "التسليم",
    csvReturns: "المرتجعات",
    csvLastOrder: "آخر طلب",
  },
  team: {
    title: "الفريق",
    totalMembers: "إجمالي الأعضاء",
    activeAgents: "فريق التأكيد النشط",
    pendingInvites: "دعوات معلقة",
    invite: "دعوة عضو جديد",
    all: "الكل",
    phone: "التأكيد الهاتفي",
    phoneConfirm: "التأكيد الهاتفي",
    shipping: "تجهيز الشحنات",
    inviteSent: "تم حفظ الدعوة في قائمة الانتظار.",
    inviteMember: "دعوة عضو جديد",
    inviteDialogTitle: "دعوة عضو إلى الفريق",
    inviteDialogSub: "أضف البريد الإلكتروني وحدد دور العضو.",
    inviteEmail: "البريد الإلكتروني",
    inviteEmailPlaceholder: "name@example.com",
    inviteRole: "الدور",
    inviteSubmit: "حفظ الدعوة",
    invalidEmail: "أدخل بريدًا إلكترونيًا صحيحًا.",
    inviteExists: "توجد دعوة معلقة لهذا البريد بالفعل.",
    inviteCreated: "تم إنشاء الدعوة",
    invitePendingNote: "ستبقى ضمن الدعوات المعلقة حتى تلغيها.",
    inviteCanceled: "تم إلغاء الدعوة",
    cancelInvite: "إلغاء الدعوة",
    noMembers: "لا يوجد أعضاء في هذا التصنيف.",
    storeManager: "مدير المتجر",
    agent: "تأكيد الطلبات",
    stockKeeper: "تجهيز الشحنات",
    active: "نشط",
    pending: "دعوة معلقة",
  },
  settings: {
    title: "الإعدادات",
    subtitle: "تخصيص بيانات متجرك وتفضيلات التأكيد والشحن",
    storeIdentity: "متجرك",
    verified: "حساب موثق",
    saveChanges: "حفظ التغييرات",
    basicData: "البيانات الأساسية",
    storeName: "اسم المتجر",
    defaultWilaya: "ولاية الانطلاق الافتراضية",
    supportPhone: "رقم هاتف الدعم",
    preferences: "تفضيلات التأكيد والتوصيل",
    autoConfirm: "تأكيد تلقائي للعملاء الموثوقين",
    autoConfirmHint: "تجاوز الاتصال الهاتفي للعملاء بنسبة استلام 100%",
    smsOnDelivery: "إشعار SMS عند تسليم الطرد للناقل",
    smsOnDeliveryHint: "إرسال رقم التتبع تلقائيًا عبر الرسائل القصيرة",
    lowStockAlert: "تنبيه انخفاض المخزون",
    lowStockAlertHint: "إرسال إشعار عند وصول الكمية إلى أقل من 10 قطع",
    accountMgmt: "إدارة الحساب والبيانات",
    accountMgmtSub: "تعطيل استقبال الطلبات مؤقتًا أو إغلاق المتجر",
    pauseStore: "إيقاف المتجر مؤقتًا",
    whatsappTemplates: "قوالب رسائل واتساب",
    whatsappTemplatesHint:
      "خصّص الرسائل التي ترسلها للعملاء. استخدم المتغيرات لإدراج بيانات الطلب تلقائيًا.",
    whatsappConfirmation: "تأكيد الطلب",
    whatsappShipped: "تحديث الشحن",
    whatsappDelivered: "تأكيد التسليم",
    templatePlaceholders: "المتغيرات",
    templatePreview: "معاينة",
    templateSave: "حفظ القالب",
    templateSaved: "تم حفظ القالب",
    templateReset: "استعادة الافتراضي",
    templateResetDone: "تمت استعادة القالب الافتراضي",
    templateDefaultHint: "اتركه فارغًا لاستخدام القالب الافتراضي.",
    templateStorageHint: "تُحفظ القوالب على هذا الجهاز لهذا المتجر.",
    templateSampleProduct: "منتج تجريبي",
  },
  inventory: {
    title: "المخزون",
    subtitle: "أدر المخزون والحركات",
    totalProducts: "إجمالي المنتجات",
    lowStock: "مخزون منخفض",
    stockValue: "قيمة المخزون الحالية",
    searchPlaceholder: "ابحث باسم المنتج أو رمز SKU...",
    all: "الكل",
    low: "منخفض",
    out: "نفذت الكمية",
    addProduct: "إضافة منتج",
    sku: "رمز SKU",
    product: "المنتج",
    category: "التصنيف",
    available: "المتوفر",
    price: "سعر البيع",
    status: "الحالة",
    actions: "إجراءات",
    inStock: "متوفر",
    lowStockLabel: "مخزون منخفض",
    outOfStock: "نفذت الكمية",
    products: "المنتجات",
    movements: "الحركات",
    noProducts: "لا توجد منتجات",
    noMovements: "لا توجد حركات",
    adjustStock: "تعديل المخزون",
    change: "التغيير",
    reason: "السبب",
    time: "الوقت",
    adjustTitle: "تعديل المخزون",
    invalidQty: "أدخل كمية صحيحة",
    stockAdjusted: "تم تعديل المخزون",
    error: "خطأ",
  },
  integrations: {
    title: "الربط",
    subtitle: "ربط المتجر بقنوات البيع وAPI",
    notAuthorized: "غير مصرح",
    notAuthorizedSub: "هذه الصفحة للمدراء فقط",
    api: "API",
    shopify: "Shopify",
    woocommerce: "WooCommerce",
    logs: "السجلات",
    endpoint: "نقطة النهاية (Endpoint)",
    copy: "نسخ",
    apiKeys: "مفاتيح API",
    createKey: "إنشاء مفتاح",
    name: "الاسم",
    prefix: "البادئة",
    created: "الإنشاء",
    lastUsed: "آخر استخدام",
    status: "الحالة",
    actions: "إجراءات",
    revoked: "ملغى",
    active: "نشط",
    revoke: "إلغاء",
    noKeys: "لا توجد مفاتيح",
    keyName: "اسم المفتاح",
    keyNameRequired: "اسم المفتاح مطلوب",
    keyCreated: "تم إنشاء المفتاح",
    keyWarning: "انسخ هذا المفتاح الآن. لن يتم عرضه مرة أخرى.",
    close: "إغلاق",
    create: "إنشاء",
    cancel: "إلغاء",
    error: "خطأ",
    docs: "التوثيق",
    docsIntro: "أرسل POST إلى نقطة النهاية مع رأس x-api-key.",
    fields: "الحقول",
    field: "الحقل",
    type: "النوع",
    required: "مطلوب",
    description: "الوصف",
    yes: "نعم",
    no: "لا",
    customerName: "اسم الزبون",
    phone: "رقم هاتف جزائري",
    phoneDesc: "رقم هاتف جزائري",
    wilaya: "اسم أو رمز الولاية",
    wilayaDesc: "اسم أو رمز الولاية",
    commune: "البلدية",
    address: "العنوان",
    deliveryType: "نوع التوصيل (افتراضي home)",
    deliveryPrice: "سعر التوصيل",
    notes: "ملاحظات",
    items: "المنتجات",
    externalId: "معرّف خارجي",
    webhookUrl: "عنوان الـ Webhook",
    state: "الحالة",
    activeStatus: "نشط",
    paused: "متوقف",
    signingSecret: "سر التوقيع (Signing secret)",
    pasteSecret: "الصق السر هنا",
    saveSecret: "حفظ السر",
    secretSaved: "تم حفظ السر",
    secretRequired: "السر مطلوب",
    setupSteps: "خطوات الإعداد",
    step1Shopify: "في Shopify، اذهب إلى Settings → Notifications → Webhooks.",
    step2Shopify: "أنشئ webhook جديدًا: Event = Order creation.",
    step3Shopify: "Format = JSON، URL = عنوان الـ webhook أعلاه.",
    step4Shopify: "انسخ signing secret والصقه هنا، ثم فعّل التكامل.",
    step1Woo: "في WooCommerce، اذهب إلى Settings → Advanced → Webhooks.",
    step2Woo: "أضف webhook جديدًا: Topic = Order created.",
    step3Woo: "Delivery URL = عنوان الـ webhook أعلاه.",
    step4Woo: "Secret = أي نص، انسخه والصقه هنا، ثم فعّل التكامل.",
    intakeLogs: "سجلات الاستقبال",
    noLogs: "لا توجد سجلات",
    source: "المصدر",
    logStatus: "الحالة",
    logError: "الخطأ",
    logTime: "الوقت",
    details: "التفاصيل",
    payload: "الحمولة (Payload)",
    accepted: "مقبول",
    rejected: "مرفوض",
    duplicate: "مكرر",
  },
  onboarding: {
    title: "إعداد متجرك",
    storeInfo: "معلومات متجرك",
    storeName: "اسم المتجر",
    storeNameRequired: "اسم المتجر مطلوب",
    selectWilaya: "يرجى اختيار الولاية",
    searchWilaya: "ابحث عن ولاية...",
    deliveryCompanies: "شركات التوصيل (اختياري)",
    optional: "اختياري",
    saveError: "خطأ في حفظ شركات التوصيل",
    phone: "رقم الهاتف (WhatsApp)",
    invalidPhone: "رقم هاتف غير صالح",
    businessType: "نوع النشاط",
    selectBusinessType: "يرجى اختيار نوع النشاط",
    salesChannels: "قنوات البيع (اختيار متعدد)",
    monthlyOrders: "عدد الطلبات شهريًا",
    selectMonthlyOrders: "يرجى اختيار حجم الطلبات",
    team: "فريق العمل",
    solo: "أنا فقط",
    withTeam: "مع فريق",
    agentsCount: "عدد الموظفين",
    logo: "شعار المتجر (اختياري)",
    chooseImage: "اختر صورة",
    defaultDelivery: "نوع التوصيل الافتراضي",
    homeDelivery: "توصيل للمنزل",
    deskDelivery: "توصيل للمكتب",
    preparing: "جارٍ إعداد مساحة عملك",
    preparingSub: "يرجى الانتظار قليلاً...",
    steps: ["إعداد متجرك", "تجهيز المنتجات", "ربط التوصيل", "تخصيص لوحة التحكم"],
  },
  auth: {
    signInTitle: "تسجيل الدخول إلى متجرك",
    signUpTitle: "إنشاء حساب تاجر مجاني",
    forgotTitle: "استعادة كلمة المرور",
    resetTitle: "تعيين كلمة مرور جديدة",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    showPassword: "إظهار كلمة المرور",
    hidePassword: "إخفاء كلمة المرور",
    newPassword: "كلمة المرور الجديدة",
    displayName: "الاسم الكامل",
    storeName: "اسم المتجر",
    signInBtn: "دخول",
    signUpBtn: "إنشاء الحساب",
    continueWithGoogle: "المتابعة بـ Google",
    sendResetBtn: "إرسال رابط الاستعادة",
    updatePasswordBtn: "تحديث كلمة المرور",
    forgotLink: "نسيت كلمة المرور؟",
    noAccount: "ليس لديك حساب؟ أنشئ متجرك",
    hasAccount: "لديك حساب بالفعل؟ سجّل الدخول",
    backToSignIn: "العودة لتسجيل الدخول",
    checkEmail: "تحقق من بريدك الإلكتروني لتأكيد حسابك ثم سجّل الدخول.",
    resetSent: "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.",
    passwordUpdated: "تم تحديث كلمة المرور بنجاح.",
    recoveryMissing: "رابط الاستعادة غير صالح أو منتهي الصلاحية. اطلب رابطاً جديداً.",
  },
};

const frBase = {
  common: {
    loading: "Chargement...",
    empty: "Aucune donnée",
    loadMore: "Charger plus",
    save: "Enregistrer",
    cancel: "Annuler",
    close: "Fermer",
    search: "Rechercher",
    all: "Tous",
    view: "Voir",
    call: "Appeler",
    confirm: "Confirmer",
    postpone: "Reporter",
    refuse: "Refuser",
    noAnswer: "Pas de réponse",
    add: "Ajouter",
    edit: "Modifier",
    delete: "Supprimer",
    create: "Créer",
    back: "Retour",
    next: "Suivant",
    skip: "Passer",
    finish: "Terminer",
    yes: "Oui",
    no: "Non",
    error: "Erreur",
    eventLogError: "Échec de l'enregistrement de l'événement",
    movementLogError: "Échec de l'enregistrement du mouvement",
    unknownInitial: "?",
  },
  search: {
    placeholder: "Rechercher commandes, produits, clients...",
    noResults: "Aucun résultat",
    orders: "Commandes",
    products: "Produits",
    customers: "Clients",
  },
  realtime: {
    newOrder: "Nouvelle commande",
    newOrderDescription: "Une nouvelle commande a été reçue dans votre boutique.",
  },
  nav: {
    features: "Fonctionnalités",
    howItWorks: "Comment ça marche",
    pricing: "Tarifs",
    faq: "FAQ",
    dashboard: "Tableau de bord",
    orders: "Commandes",
    customers: "Clients",
    products: "Produits",
    overview: "Aperçu",
    signIn: "Connexion",
    signOut: "Déconnexion",
    startFree: "Commencer gratuitement",
    landing: "Accueil",
    home: "Accueil",
    confirmation: "Confirmation",
    delivery: "Livraison",
    shipments: "Expéditions",
    inventory: "Stock",
    analytics: "Statistiques",
    expenses: "Dépenses",
    team: "Équipe",
    integrations: "Intégrations",
    settings: "Paramètres",
    sectionOperations: "Opérations",
    sectionShipping: "Expédition",
    sectionProducts: "Produits",
    sectionAnalysis: "Analyse",
    sectionManagement: "Gestion",
    more: "Plus",
    live: "En direct",
    reconnecting: "Reconnexion",
    offline: "Hors ligne",
    comingSoon: "Bientôt",
    comingSoonSub: "Cette page est en cours de développement. Elle arrivera bientôt.",
    yourStore: "Votre boutique",
    apps: "Applications",
    checkout: "Commande",
  },
  hero: {
    eyebrow: "Conçu pour l’e-commerce COD en Algérie",
    title: "Gérez votre boutique et vos commandes COD au même endroit",
    subtitle:
      "Pages produits, confirmation d’appels, expédition dans les 58 wilayas, suivi des retours et marge nette en Dinar Algérien.",
    ctaPrimary: "Commencer gratuitement",
    ctaSecondary: "Comment ça marche",
    statOrders: "Confirmation plus rapide",
    statWilayas: "Wilayas couvertes",
    statCarriers: "Transporteurs algériens",
  },
  landing: {
    brandTagline: "Plateforme de paiement à la livraison",
    navCarriers: "Transporteurs",
    heroEyebrow: "Système de gestion COD pour le e-commerce",
    heroTitlePrefix: "Contrôlez vos",
    heroTitleAccent: "commandes et profits",
    heroTitleSuffix: "depuis un seul tableau",
    heroConfirmedOrder: "Commande confirmée",
    heroOrderSent: "Envoyée à Yalidine • 16 - Alger",
    heroNetProfit: "Profit net réel du jour",
    heroProfitValue: "184 500 DA",
    heroProfitNote: "Après livraison et retours",
    platformEyebrow: "Plateforme complète pour marchands",
    previewDashboard: "Voir le tableau de bord",
    stepsEyebrow: "Trois étapes simples",
    stepsHeading: "Comment ça marche",
    stepConnectDesc: "Importez les commandes de votre boutique ou via l'API.",
    stepConfirmDesc: "Confirmation rapide avec l'équipe et bon de livraison en un clic.",
    stepTrackDesc: "Suivez votre profit net et vos dûs par transporteur.",
    carriersStripTitle: "Nous travaillons avec vos transporteurs habituels",
    integrationSettings: "Paramètres d'intégration",
    pricingEyebrow: "Des prix transparents, sans commission",
    perMonth: "/ mois",
    planStarterBadge: "Pour débuter",
    planProBadge: "Le plus choisi",
    planBusinessBadge: "Pour grandes boutiques",
    planStarterCta: "Commencer gratuitement",
    planProCta: "Choisir Pro",
    planBusinessCta: "Nous contacter",
    footerLocation: "Alger — 58 wilayas",
    featuresTitle: "Tout pour piloter votre activité COD",
    featuresSub: "Des outils concrets pour confirmer plus vite et réduire vos retours.",
    stepsTitle: "Lancez-vous en 3 étapes simples",
    carriersTitle: "Prêt pour les transporteurs algériens",
    carriersSub: "Expédiez en un clic, suivez les colis et réconciliez vos encaissements.",
    pricingTitle: "Des forfaits clairs en Dinar Algérien",
    pricingSub: "Démarrez gratuitement puis évoluez selon votre volume.",
    testimonialsTitle: "Adopté par des marchands partout en Algérie",
    faqTitle: "Questions fréquentes",
    footerNote: "Plateforme tout-en-un dédiée au e-commerce Cash-on-Delivery en Algérie.",
    monthly: "/ mois",
    popular: "Populaire",
    choosePlan: "Choisir ce plan",
  },
  status: {
    new: "Nouveau",
    confirmed: "Confirmé",
    shipped: "Expédié",
    delivered: "Livré",
    returned: "Retour",
    canceled: "Annulé",
  },
  dashboard: {
    title: "Aperçu",
    subtitle: "Suivez vos commandes du jour, revenus et taux de livraison",
    todayOrders: "Commandes du jour",
    revenue: "Chiffre d’affaires",
    awaitingConfirmation: "En attente de confirmation",
    inDelivery: "En cours de livraison",
    confirmRate: "Taux de confirmation",
    deliveryRate: "Taux de livraison",
    returnRate: "Taux de retour",
    noData: "Aucune donnée pour le moment. Ajoutez une commande ou un produit.",
    chartTitle: "Évolution des commandes et revenus",
    day: "Jour",
    week: "Semaine",
    month: "Mois",
    topProducts: "Meilleures ventes",
    recentOrders: "Dernières commandes",
    viewAll: "Voir tout",
    unitsSold: "cmd",
    welcomeTasks: "Liste de démarrage",
    welcomeHint: "Terminez ces tâches pour commencer ({done}/{total})",
    newMerchantTitle: "Bienvenue sur COD YOU",
    newMerchantHint:
      "Configurez votre boutique, puis créez votre première commande pour voir vos chiffres évoluer ici.",
    taskAddProduct: "Ajoutez votre premier produit",
    taskConnectCarrier: "Connecter un transporteur",
    taskCreateOrder: "Créez votre première commande",
    taskCreateShipment: "Créez votre première expédition",
    taskInviteTeam: "Invitez votre équipe",
    start: "Commencer",
    morning: {
      greeting: "Bonjour {name}",
      today: "Aujourd’hui",
      sevenDays: "7 jours",
      thirtyDays: "30 jours",
      periodLabel: "Période",
      notifications: "Notifications",
      attentionTitle: "À traiter maintenant",
      pendingConfirmation: "commandes en attente de confirmation",
      oldestWaiting: "La plus ancienne attend depuis {count} min",
      startConfirmation: "Commencer la confirmation",
      returnsPending: "retours à confirmer",
      reviewThem: "Les examiner",
      lowStock: "produits en stock faible",
      orderStock: "Commander du stock",
      unverifiedWilaya: "commandes avec wilaya non vérifiée",
      fixThem: "Corriger",
      allClear: "Tout est en ordre",
      sales: "Ventes livrées",
      inProgress: "En cours : {count} commande · {amount} DA",
      netProfit: "Bénéfice net",
      confirmRate: "Taux de confirmation",
      vsPrevious: "vs période précédente",
      salesAndProfits: "Ventes et bénéfices",
      salesSeries: "Ventes",
      profitSeries: "Bénéfice net",
      orderFlow: "Parcours des commandes",
      statusNew: "Nouveau",
      statusConfirmed: "Confirmé",
      statusShipped: "Expédié",
      statusDelivered: "Livré",
      statusReturned: "Retour",
      statusCanceled: "Annulé",
      pendingOrders: "Commandes à confirmer",
      minutesAgo: "Il y a {count} min",
      hoursAgo: "Il y a {count} h",
      sourceWooCommerce: "WooCommerce",
      sourceApi: "API",
      sourceManual: "Manuel",
      duplicate: "Doublon",
      previousReturns: "Retours précédents",
      collection: "Encaissement",
      collected: "Encaissé",
      pendingCod: "En attente",
      noPendingCod: "Aucun montant en attente",
      topProducts: "Meilleurs produits",
      noSalesYet: "Aucune vente pour le moment",
      latestActivity: "Dernières activités",
      newOrderFrom: "Nouvelle commande via {source}",
      orderConfirmedBy: "Commande {number} confirmée par {actor}",
      ordersSentVia: "{count} commandes envoyées via {carrier}",
      noActivity: "Aucune activité pour le moment",
      teamActor: "l’équipe",
      chartDays: "Période du graphique",
      returnedShipments: "Expéditions retournées",
      markAllRead: "Tout marquer comme lu",
    },
    dailySummary: {
      button: "Résumé du jour",
      title: "Résumé du jour",
      subtitle: "Les chiffres du jour, prêts à partager avec votre équipe.",
      orders: "Commandes",
      confirmed: "Confirmées",
      delivered: "Livrées",
      returned: "Retours",
      revenue: "Ventes",
      netProfit: "Bénéfice net",
      confirmRate: "Taux de confirmation",
      shareWhatsApp: "Partager sur WhatsApp",
      copy: "Copier le résumé",
      copied: "Résumé copié",
      copyFailed: "Impossible de copier le résumé",
      loading: "Chargement des chiffres du jour...",
      empty: "Aucune commande aujourd’hui.",
      footer: "Envoyé depuis COD YOU",
      close: "Fermer",
    },
  },
  orders: {
    title: "Commandes",
    subtitle: "Confirmez, filtrez par wilaya ou transporteur et suivez chaque colis",
    newOrder: "Nouvelle commande",
    confirmAndSend: "Confirmer et envoyer",
    searchPlaceholder: "Rechercher par nom, téléphone ou n°...",
    allStatuses: "Tous les statuts",
    allWilayas: "Toutes les wilayas",
    allCarriers: "Tous les transporteurs",
    bulkMark: "Appliquer à la sélection",
    selected: "sélectionné(s)",
    exportSelected: "Exporter la sélection",
    customer: "Client",
    phone: "Téléphone",
    wilaya: "Wilaya",
    product: "Produit",
    amount: "Montant",
    carrier: "Transporteur",
    statusCol: "Statut",
    date: "Date",
    actions: "Actions",
    call: "Appeler",
    whatsapp: "WhatsApp",
    details: "Détails",
    notes: "Notes internes",
    notesPlaceholder: "Ex : le client préfère une livraison après 17h...",
    timeline: "Historique",
    save: "Enregistrer",
    cancel: "Annuler",
    emptyTitle: "Aucune commande trouvée",
    emptySub: "Modifiez vos filtres ou créez une nouvelle commande.",
    invalidPhone: "Numéro algérien invalide (05 / 06 / 07 ou +213)",
    whatsappTemplate:
      "Bonjour {name}, nous confirmons votre commande {number} ({product}) de {amount} vers {wilaya}.",
    whatsappShippedTemplate:
      "Bonjour {name}, votre commande {number} ({product}) est en route vers {wilaya}. Montant à la livraison : {amount}. Merci de votre confiance en {store}.",
    whatsappDeliveredTemplate:
      "Bonjour {name}, votre commande {number} a bien été livrée. Merci d’avoir choisi {store} !",
    orderNumber: "Numéro de commande",
    exportCSV: "Exporter CSV",
    productDetails: "Détails du produit",
    productsSection: "Produits",
    total: "Total",
    delivery: "Livraison",
    reason: "Raison",
    restock: "Remettre en stock",
    restockNotDeducted: "Non déduit du stock",
    blacklistAdd: "Ajouter à la liste noire",
    blacklistReason: "Raison",
    blacklistAdded: "Ajouté à la liste noire",
    timelineSection: "Chronologie",
    noEvents: "Aucun événement",
    returnRecorded: "Retour enregistré",
    notesSaved: "Notes enregistrées",
    returned: "Retourné",
    recordReturn: "Enregistrer un retour",
    returnReasonUnreachable: "Client injoignable",
    returnReasonRefused: "Refus à la livraison",
    returnReasonDamaged: "Produit endommagé",
    returnReasonWrongItem: "Article incorrect",
    returnReasonDuplicate: "Commande en double",
    returnReasonOther: "Autre raison",
    restockHint: "Cette commande n’a pas été déduite du stock",
    blacklistReasonOptional: "Raison (facultatif)",
    blacklistAddedFull: "Ajouté à la liste noire",
    badgeDuplicate: "Doublon",
    badgeBlacklist: "Liste noire",
    badgePreviousReturns: "Retours précédents",
    badgeWilayaUnverified: "Wilaya non vérifiée",
    correctWilaya: "Corriger la wilaya",
    wilayaUpdated: "Wilaya enregistrée",
    restockNote: "(réapprovisionné)",
    noRestockNote: "(sans réapprovisionnement)",
    sendToCarrier: "Envoyer à ZR Express",
    sendTitle: "Envoyer la commande à ZR Express",
    sendHint: "Vérifiez la wilaya et la commune dans ZR Express avant de créer le colis.",
    sendLoading: "Chargement des zones ZR Express...",
    sendResolved: "Adresse reconnue automatiquement.",
    sendUnresolved: "Impossible de reconnaître l’adresse. Choisissez la bonne zone ZR Express.",
    sendCity: "Wilaya ZR Express",
    sendDistrict: "Commune ZR Express",
    sendHub: "Point de retrait",
    sendNoDistricts: "Aucune commune disponible pour cette wilaya.",
    sendSelectTerritory: "Choisissez la wilaya et la commune avant l’envoi.",
    sendHubRequired: "Choisissez un point de retrait pour la livraison au comptoir.",
    sendMissingAddress: "Ajoutez la wilaya à la commande avant l’envoi.",
    sendCreateParcel: "Créer le colis",
    sendSending: "Envoi...",
    sendSuccess: "Commande envoyée à ZR Express. Suivi : {tracking}",
    sendSuccessNoTracking: "Commande envoyée à ZR Express.",
    sendFailed: "Impossible d’envoyer la commande à ZR Express. Réessayez.",
    sendLocationsFailed: "Impossible de charger les zones ZR Express. Réessayez.",
    sendUnauthorized: "Votre session a expiré. Veuillez vous reconnecter.",
    sendNetwork: "Impossible de joindre le serveur. Vérifiez votre connexion.",
    sendRetry: "Réessayer",
  },
  products: {
    title: "Produits & Stock",
    subtitle: "Gérez vos prix en DA, marges, quantités et variantes",
    addProduct: "Ajouter un produit",
    editProduct: "Modifier le produit",
    searchPlaceholder: "Rechercher par nom ou SKU...",
    allCategories: "Toutes catégories",
    name: "Nom du produit",
    price: "Prix de vente (DA)",
    cost: "Prix d’achat (DA)",
    margin: "Marge",
    stock: "Stock",
    category: "Catégorie",
    sku: "SKU",
    variants: "Variantes (taille / couleur)",
    image: "Image produit",
    lowStock: "Stock faible",
    inStock: "En stock",
    delete: "Supprimer",
    edit: "Modifier",
    save: "Enregistrer",
    cancel: "Annuler",
    emptyTitle: "Aucun produit pour le moment",
    emptySub: "Ajoutez votre premier produit pour démarrer votre catalogue.",
    exportCSV: "Exporter CSV",
    addProductSub:
      "Ajoutez les détails et l’image du produit pour l’afficher dans le stock de votre boutique",
    dropImage: "Glissez-déposez l’image du produit ici",
    imageHint: "PNG ou JPG haute résolution, 5 Mo maximum",
    uploadImage: "Téléverser une image",
    primary: "Principale",
    namePlaceholder: "Ex. : montre connectée X10",
    pricePlaceholder: "4 800 DA",
    quantity: "Quantité disponible",
    lowStockThreshold: "Seuil d’alerte de stock",
    codEnabled: "Activer le paiement à la livraison (COD)",
    quickOrderHint:
      "Afficher automatiquement le produit dans les liens de commande rapide de 58 wilayas",
    saveAndAdd: "Enregistrer et ajouter au stock",
    categoryElectronics: "Électronique",
    categoryAccessories: "Accessoires",
    categoryHome: "Appareils ménagers",
    categoryClothing: "Vêtements et chaussures",
    csvName: "Nom du produit",
    csvSku: "SKU",
    csvCategory: "Catégorie",
    csvPrice: "Prix de vente",
    csvCost: "Coût",
    csvStock: "Stock",
  },
  delivery: {
    title: "Livraison",
    subtitle: "Performance par transporteur",
    avg: "Moyenne",
    connected: "Connecté",
    ready: "Prêt",
    noShipments: "Aucune expédition",
    successRate: "Taux de colis livrés avec succès",
    noData:
      "Aucune expédition pour le moment. Envoyez vos commandes aux transporteurs pour voir les statistiques.",
    shipmentRate: "{count} expéditions • {rate}% livrées",
    connect: "Connecter",
    reconnect: "Mettre à jour",
    connectTitle: "Connecter ZR Express",
    connectHint:
      "Saisissez les identifiants de votre compte ZR Express. Ils sont stockés côté serveur.",
    apiKey: "Clé API",
    tenantId: "Identifiant locataire (UUID)",
    connectSave: "Enregistrer",
    connecting: "Connexion...",
    connectSuccess: "ZR Express connecté.",
    connectFailed: "Connexion à ZR Express impossible. Veuillez réessayer.",
    connectUnauthorized: "Votre session a expiré. Veuillez vous reconnecter puis réessayer.",
    connectNetwork:
      "Impossible d’atteindre le service de connexion. Vérifiez votre connexion puis réessayez.",
    invalidTenant: "Identifiant locataire invalide. UUID attendu.",
    apiKeyRequired: "La clé API est requise.",
    close: "Fermer",
  },
  shipments: {
    title: "Expéditions",
    subtitle: "Suivez vos expéditions",
    new: "Nouvelle",
    order: "Commande",
    carrier: "Transporteur",
    tracking: "Suivi",
    cod: "COD",
    status: "Statut",
    actions: "Actions",
    create: "Créer",
    selectOrder: "Choisir",
    trackingNumber: "N° de suivi",
    codAmount: "Montant COD",
    createBtn: "Créer",
    cancel: "Annuler",
    noShipments: "Aucune",
    pending: "En attente",
    shipped: "Expédié",
    inTransit: "En transit",
    delivered: "Livré",
    returned: "Retourné",
    canceled: "Annulé",
    ship: "Expédier",
    deliver: "Livrer",
    return: "Retourner",
    chooseOrder: "Choisir",
    created: "Expédition créée",
    stuck: "Bloquées",
    codCollected: "COD encaissé",
    date: "Date",
    collected: "Encaissé",
  },
  expenses: {
    title: "Dépenses et campagnes",
    subtitle: "Suivez vos dépenses",
    totalExpenses: "Total dépenses",
    totalAds: "Total pubs",
    addExpense: "Ajouter dépense",
    amount: "Montant",
    note: "Note",
    add: "Ajouter",
    category: "Catégorie",
    date: "Date",
    noExpenses: "Aucune",
    addCampaign: "Ajouter campagne",
    platform: "Plateforme",
    noCampaigns: "Aucune",
  },
  confirmation: {
    title: "Confirmation",
    pendingCalls: "En attente",
    confirmedToday: "Confirmées",
    confirmRate: "Taux",
    noPending: "Aucune en attente",
    confirm: "Confirmer",
    postpone: "Reporter",
    noAnswer: "Pas de réponse",
    refuse: "Refuser",
    attempt: "Tentative",
    answered: "Confirmée",
    postponed: "Reportée",
    refused: "Refusée",
    orderConfirmed: "Commande confirmée",
    postponeRecorded: "Reporté",
    noAnswerRecorded: "Enregistré : pas de réponse",
    orderRefused: "Commande refusée",
    ordersCount: "{count} commandes",
    via: "via",
  },
  analytics: {
    title: "Statistiques",
    netRevenue: "Revenus nets",
    deliveryRate: "Taux livraison",
    returnRate: "Taux retour",
    avgOrder: "Panier moyen",
    netProfit: "Bénéfice net",
    monthlySales: "Ventes mensuelles",
    last6Months: "6 mois",
    topWilayas: "Top wilayas",
    returns: "Retours",
    noData: "Aucune donnée",
    months: ["Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre"],
    comparedLastMonth: "par rapport au mois dernier",
    improvement: "d’amélioration",
    belowAverage: "Sous la moyenne générale",
    acrossWilayas: "Dans {count} wilayas",
    revenueLabel: "Revenus",
    expensesLabel: "Dépenses",
    monthlySalesSub: "Total des encaissements COD (en milliers de DA)",
    salesLabel: "Ventes (DA)",
    topWilayasSub: "Répartition des commandes confirmées et taux de livraison",
    ordersLabel: "Commandes",
    returnsCount: "Nombre de retours : {count}",
    noReturns: "Aucun retour",
    profitBreakdown: "Détail du profit basé sur les données du magasin",
    productCosts: "Coût produits",
    adSpend: "Publicités",
    topProducts: "Meilleurs produits",
    topProductsSub: "Par revenus et nombre de commandes",
    deliveredLabel: "livrées",
  },
  loading: {
    title: "Chargement de votre espace de travail intelligent",
    cardTitles: [
      "1. Confirmer les commandes",
      "2. Livrer dans 58 wilayas",
      "3. Encaisser les paiements",
    ],
    cardSubtitles: [
      "Tri rapide par appels",
      "Suivi en temps réel des transporteurs",
      "Règlements précis en dinars",
    ],
    cardAlts: ["Confirmation de commande", "Livraison dans 58 wilayas", "Encaissement"],
    statusMessages: [
      "Récupération des nouvelles commandes à confirmer...",
      "Connexion des itinéraires à travers 58 wilayas...",
      "Calcul des règlements COD...",
    ],
  },
  customers: {
    title: "Clients",
    subtitle: "Vos clients et leurs commandes",
    filterAll: "Tous",
    filterRepeat: "Réguliers",
    filterNew: "Nouveaux",
    filterRisk: "Retours élevés",
    filterBlacklisted: "Bloqués",
    exportCSV: "Exporter CSV",
    searchPlaceholder: "Rechercher par nom, téléphone ou wilaya...",
    count: "{count} clients",
    emptyTitle: "Aucun client",
    emptySub: "Les clients apparaîtront ici après réception des commandes.",
    ordersCount: "{count} commandes",
    deliveryReturns: "Livrés {delivered} • Retours {returned}",
    orders: "Commandes",
    blacklisted: "Bloqué",
    addToBlacklist: "Ajouter à la liste noire",
    reasonOptional: "Raison (facultatif)",
    noOrders: "Aucune commande",
    blacklistAdded: "Ajouté à la liste noire",
    segmentRepeat: "Régulier",
    segmentNew: "Nouveau",
    segmentRisk: "Retours élevés",
    segmentBlacklisted: "Bloqué",
    csvName: "Nom",
    csvPhone: "Téléphone",
    csvWilaya: "Wilaya",
    csvOrders: "Commandes",
    csvSales: "Ventes",
    csvDelivered: "Livraisons",
    csvReturns: "Retours",
    csvLastOrder: "Dernière commande",
  },
  team: {
    title: "Équipe",
    totalMembers: "Membres",
    activeAgents: "Agents actifs",
    pendingInvites: "Invitations",
    invite: "Inviter",
    all: "Tous",
    phone: "Téléphone",
    phoneConfirm: "Confirmation",
    shipping: "Préparation",
    inviteSent: "Invitation enregistrée.",
    inviteMember: "Inviter",
    inviteDialogTitle: "Inviter un membre",
    inviteDialogSub: "Ajoutez l’e-mail et choisissez le rôle.",
    inviteEmail: "E-mail",
    inviteEmailPlaceholder: "name@example.com",
    inviteRole: "Rôle",
    inviteSubmit: "Enregistrer",
    invalidEmail: "Entrez un e-mail valide.",
    inviteExists: "Une invitation est déjà en attente pour cet e-mail.",
    inviteCreated: "Invitation créée",
    invitePendingNote: "Elle reste dans les invitations en attente jusqu’à son annulation.",
    inviteCanceled: "Invitation annulée",
    cancelInvite: "Annuler l’invitation",
    noMembers: "Aucun membre dans ce filtre.",
    storeManager: "Gérant",
    agent: "Agent",
    stockKeeper: "Stock",
    active: "Actif",
    pending: "En attente",
  },
  settings: {
    title: "Paramètres",
    subtitle: "Personnalisez",
    storeIdentity: "Boutique",
    verified: "Vérifié",
    saveChanges: "Enregistrer",
    basicData: "Données",
    storeName: "Nom",
    defaultWilaya: "Wilaya",
    supportPhone: "Téléphone",
    preferences: "Préférences",
    autoConfirm: "Confirmation auto",
    autoConfirmHint: "Ignorer l'appel",
    smsOnDelivery: "SMS livraison",
    smsOnDeliveryHint: "Envoyer le suivi",
    lowStockAlert: "Alerte stock",
    lowStockAlertHint: "Notifier",
    accountMgmt: "Compte",
    accountMgmtSub: "Désactiver",
    pauseStore: "Mettre en pause",
    whatsappTemplates: "Modèles WhatsApp",
    whatsappTemplatesHint:
      "Personnalisez les messages envoyés aux clients. Utilisez les variables pour insérer les données de la commande.",
    whatsappConfirmation: "Confirmation de commande",
    whatsappShipped: "Mise à jour d’expédition",
    whatsappDelivered: "Confirmation de livraison",
    templatePlaceholders: "Variables",
    templatePreview: "Aperçu",
    templateSave: "Enregistrer le modèle",
    templateSaved: "Modèle enregistré",
    templateReset: "Restaurer par défaut",
    templateResetDone: "Modèle par défaut restauré",
    templateDefaultHint: "Laissez vide pour utiliser le modèle par défaut.",
    templateStorageHint: "Les modèles sont enregistrés sur cet appareil pour cette boutique.",
    templateSampleProduct: "Produit démo",
  },
  inventory: {
    title: "Stock",
    subtitle: "Gérez le stock",
    totalProducts: "Produits",
    lowStock: "Stock faible",
    stockValue: "Valeur",
    searchPlaceholder: "Rechercher...",
    all: "Tous",
    low: "Faible",
    out: "Rupture",
    addProduct: "Ajouter",
    sku: "SKU",
    product: "Produit",
    category: "Catégorie",
    available: "Disponible",
    price: "Prix",
    status: "Statut",
    actions: "Actions",
    inStock: "En stock",
    lowStockLabel: "Stock faible",
    outOfStock: "Rupture",
    products: "Produits",
    movements: "Mouvements",
    noProducts: "Aucun",
    noMovements: "Aucun",
    adjustStock: "Ajuster",
    change: "Changement",
    reason: "Raison",
    time: "Heure",
    adjustTitle: "Ajuster",
    invalidQty: "Quantité invalide",
    stockAdjusted: "Ajusté",
    error: "Erreur",
  },
  integrations: {
    title: "Intégrations",
    subtitle: "Connectez",
    notAuthorized: "Non autorisé",
    notAuthorizedSub: "Réservé",
    api: "API",
    shopify: "Shopify",
    woocommerce: "WooCommerce",
    logs: "Logs",
    endpoint: "Endpoint",
    copy: "Copier",
    apiKeys: "Clés",
    createKey: "Créer",
    name: "Nom",
    prefix: "Préfixe",
    created: "Créé",
    lastUsed: "Dernière utilisation",
    status: "Statut",
    actions: "Actions",
    revoked: "Révoquée",
    active: "Actif",
    revoke: "Révoquer",
    noKeys: "Aucune",
    keyName: "Nom",
    keyNameRequired: "Nom requis",
    keyCreated: "Créée",
    keyWarning: "Copiez maintenant",
    close: "Fermer",
    create: "Créer",
    cancel: "Annuler",
    error: "Erreur",
    docs: "Docs",
    docsIntro: "POST avec x-api-key",
    fields: "Champs",
    field: "Champ",
    type: "Type",
    required: "Requis",
    description: "Description",
    yes: "Oui",
    no: "Non",
    customerName: "Client",
    phone: "Tél algérien",
    phoneDesc: "Tél algérien",
    wilaya: "Wilaya",
    wilayaDesc: "Wilaya",
    commune: "Commune",
    address: "Adresse",
    deliveryType: "Type livraison",
    deliveryPrice: "Frais",
    notes: "Notes",
    items: "Produits",
    externalId: "ID externe",
    webhookUrl: "URL webhook",
    state: "Statut",
    activeStatus: "Actif",
    paused: "Pause",
    signingSecret: "Secret",
    pasteSecret: "Collez",
    saveSecret: "Enregistrer",
    secretSaved: "Enregistré",
    secretRequired: "Secret requis",
    setupSteps: "Étapes",
    step1Shopify: "Shopify settings",
    step2Shopify: "Créer webhook",
    step3Shopify: "Format JSON",
    step4Shopify: "Copier secret",
    step1Woo: "Woo settings",
    step2Woo: "Ajouter webhook",
    step3Woo: "Delivery URL",
    step4Woo: "Secret",
    intakeLogs: "Logs",
    noLogs: "Aucun",
    source: "Source",
    logStatus: "Statut",
    logError: "Erreur",
    logTime: "Heure",
    details: "Détails",
    payload: "Payload",
    accepted: "Accepté",
    rejected: "Rejeté",
    duplicate: "Doublon",
  },
  onboarding: {
    title: "Configuration",
    storeInfo: "Infos boutique",
    storeName: "Nom",
    storeNameRequired: "Nom requis",
    selectWilaya: "Choisir wilaya",
    searchWilaya: "Rechercher...",
    deliveryCompanies: "Transporteurs",
    optional: "Optionnel",
    saveError: "Erreur",
    phone: "Téléphone",
    invalidPhone: "Invalide",
    businessType: "Type",
    selectBusinessType: "Choisir",
    salesChannels: "Canaux",
    monthlyOrders: "Commandes/mois",
    selectMonthlyOrders: "Choisir",
    team: "Équipe",
    solo: "Seul",
    withTeam: "Avec équipe",
    agentsCount: "Agents",
    logo: "Logo",
    chooseImage: "Choisir",
    defaultDelivery: "Livraison par défaut",
    homeDelivery: "Domicile",
    deskDelivery: "Bureau",
    preparing: "Préparation",
    preparingSub: "Patientez...",
    steps: ["Préparation", "Produits", "Livraison", "Tableau"],
  },
  auth: {
    signInTitle: "Connexion à votre boutique",
    signUpTitle: "Créer un compte marchand",
    forgotTitle: "Mot de passe oublié",
    resetTitle: "Nouveau mot de passe",
    email: "Adresse e-mail",
    password: "Mot de passe",
    showPassword: "Afficher le mot de passe",
    hidePassword: "Masquer le mot de passe",
    newPassword: "Nouveau mot de passe",
    displayName: "Nom complet",
    storeName: "Nom de la boutique",
    signInBtn: "Se connecter",
    signUpBtn: "Créer le compte",
    continueWithGoogle: "Continuer avec Google",
    sendResetBtn: "Envoyer le lien",
    updatePasswordBtn: "Mettre à jour",
    forgotLink: "Mot de passe oublié ?",
    noAccount: "Nouveau ici ? Créer un compte",
    hasAccount: "Déjà inscrit ? Se connecter",
    backToSignIn: "Retour à la connexion",
    checkEmail: "Vérifiez votre boîte mail pour confirmer votre compte.",
    resetSent: "Lien de réinitialisation envoyé par e-mail.",
    passwordUpdated: "Mot de passe mis à jour avec succès.",
    recoveryMissing: "Lien de récupération invalide ou expiré.",
  },
};

const enBase = {
  common: {
    loading: "Loading...",
    empty: "No data",
    loadMore: "Load more",
    save: "Save",
    cancel: "Cancel",
    close: "Close",
    search: "Search",
    all: "All",
    view: "View",
    call: "Call",
    confirm: "Confirm",
    postpone: "Postpone",
    refuse: "Cancel",
    noAnswer: "No answer",
    add: "Add",
    edit: "Edit",
    delete: "Delete",
    create: "Create",
    back: "Back",
    next: "Next",
    skip: "Skip",
    finish: "Finish",
    yes: "Yes",
    no: "No",
    error: "Error",
    eventLogError: "Failed to log event",
    movementLogError: "Failed to log movement",
    unknownInitial: "?",
  },
  search: {
    placeholder: "Search orders, products, customers...",
    noResults: "No results",
    orders: "Orders",
    products: "Products",
    customers: "Customers",
  },
  realtime: {
    newOrder: "New order",
    newOrderDescription: "A new order was received in your store.",
  },
  nav: {
    features: "Features",
    howItWorks: "How it works",
    pricing: "Pricing",
    faq: "FAQ",
    dashboard: "Dashboard",
    orders: "Orders",
    customers: "Customers",
    products: "Products",
    overview: "Overview",
    signIn: "Sign in",
    signOut: "Sign out",
    startFree: "Start free",
    landing: "Home",
    home: "Home",
    confirmation: "Confirmation",
    delivery: "Delivery",
    shipments: "Shipments",
    inventory: "Inventory",
    analytics: "Analytics",
    expenses: "Expenses",
    team: "Team",
    integrations: "Integrations",
    settings: "Settings",
    sectionOperations: "Operations",
    sectionShipping: "Shipping",
    sectionProducts: "Products",
    sectionAnalysis: "Analysis",
    sectionManagement: "Management",
    more: "More",
    live: "Live",
    reconnecting: "Reconnecting",
    offline: "Offline",
    comingSoon: "Coming soon",
    comingSoonSub: "This page is under development. It will be available soon.",
    yourStore: "Your store",
    apps: "Apps",
    checkout: "Checkout",
  },
  hero: {
    eyebrow: "Built for Algerian Cash-on-Delivery merchants",
    title: "Run your entire COD store from one workspace",
    subtitle:
      "Product pages, fast order confirmation, 58-wilaya carrier shipping, return tracking, and real profit metrics in Algerian Dinars.",
    ctaPrimary: "Start free",
    ctaSecondary: "How it works",
    statOrders: "Faster order confirmation",
    statWilayas: "Wilayas covered",
    statCarriers: "Algerian carriers",
  },
  landing: {
    brandTagline: "Cash-on-delivery platform",
    navCarriers: "Carriers",
    heroEyebrow: "Cash-on-delivery management system for e-commerce",
    heroTitlePrefix: "Control your",
    heroTitleAccent: "orders and profits",
    heroTitleSuffix: "from one dashboard",
    heroConfirmedOrder: "Order confirmed",
    heroOrderSent: "Sent to Yalidine • 16 - Algiers",
    heroNetProfit: "Real net profit today",
    heroProfitValue: "184,500 DZD",
    heroProfitNote: "After delivery and returns",
    platformEyebrow: "A complete merchant platform",
    previewDashboard: "Preview dashboard",
    stepsEyebrow: "Three simple steps",
    stepsHeading: "How it works",
    stepConnectDesc: "Import orders from your store or through the API.",
    stepConfirmDesc: "Fast team confirmation and one-click dispatch.",
    stepTrackDesc: "Track your real net profit and carrier payouts.",
    carriersStripTitle: "We work with the carriers you already use",
    integrationSettings: "Integration settings",
    pricingEyebrow: "Transparent pricing, no commission",
    perMonth: "/ month",
    planStarterBadge: "For beginners",
    planProBadge: "Most popular",
    planBusinessBadge: "For large stores",
    planStarterCta: "Start free",
    planProCta: "Choose Pro",
    planBusinessCta: "Contact us",
    footerLocation: "Algiers — 58 wilayas",
    featuresTitle: "Everything an Algerian COD merchant needs",
    featuresSub: "Cut manual spreadsheet work and keep return rates under control.",
    stepsTitle: "Go live in 3 simple steps",
    carriersTitle: "Built for top Algerian delivery carriers",
    carriersSub: "Dispatch parcels in one click and track every COD payout.",
    pricingTitle: "Clear plans in Algerian Dinars",
    pricingSub: "Start free and upgrade as your daily order volume grows.",
    testimonialsTitle: "Trusted by merchants across Algeria",
    faqTitle: "Frequently asked questions",
    footerNote: "All-in-one Cash-on-Delivery e-commerce platform for Algerian merchants.",
    monthly: "/ month",
    popular: "Most popular",
    choosePlan: "Choose plan",
  },
  status: {
    new: "New",
    confirmed: "Confirmed",
    shipped: "Shipped",
    delivered: "Delivered",
    returned: "Returned",
    canceled: "Canceled",
  },
  dashboard: {
    title: "Overview",
    subtitle: "Daily orders, revenue in DA, confirmation and delivery performance",
    todayOrders: "Today's orders",
    revenue: "Revenue",
    awaitingConfirmation: "Awaiting confirmation",
    inDelivery: "In delivery",
    confirmRate: "Confirmation rate",
    deliveryRate: "Delivery rate",
    returnRate: "Return rate",
    noData: "No data yet. Add an order or product to get started.",
    chartTitle: "Orders & revenue trend",
    day: "Day",
    week: "Week",
    month: "Month",
    topProducts: "Best-selling products",
    recentOrders: "Recent orders",
    viewAll: "View all",
    unitsSold: "orders",
    welcomeTasks: "Getting started",
    welcomeHint: "Complete these tasks to get started ({done}/{total})",
    newMerchantTitle: "Welcome to COD YOU",
    newMerchantHint:
      "Set up your store, then create your first order to see your numbers come alive here.",
    taskAddProduct: "Add your first product",
    taskConnectCarrier: "Connect a carrier",
    taskCreateOrder: "Create your first order",
    taskCreateShipment: "Create your first shipment",
    taskInviteTeam: "Invite your team",
    start: "Start",
    morning: {
      greeting: "Good morning, {name}",
      today: "Today",
      sevenDays: "7 days",
      thirtyDays: "30 days",
      periodLabel: "Period",
      notifications: "Notifications",
      attentionTitle: "Needs your attention now",
      pendingConfirmation: "orders awaiting confirmation",
      oldestWaiting: "Oldest waiting {count} min",
      startConfirmation: "Start confirming",
      returnsPending: "returns awaiting your review",
      reviewThem: "Review them",
      lowStock: "products running low",
      orderStock: "Order stock",
      unverifiedWilaya: "orders with unverified wilaya",
      fixThem: "Fix them",
      allClear: "All clear",
      sales: "Delivered sales",
      inProgress: "In progress: {count} order · {amount} DA",
      netProfit: "Net profit",
      confirmRate: "Confirmation rate",
      vsPrevious: "vs previous period",
      salesAndProfits: "Sales and profit",
      salesSeries: "Sales",
      profitSeries: "Net profit",
      orderFlow: "Order flow",
      statusNew: "New",
      statusConfirmed: "Confirmed",
      statusShipped: "Shipped",
      statusDelivered: "Delivered",
      statusReturned: "Returned",
      statusCanceled: "Canceled",
      pendingOrders: "Orders awaiting confirmation",
      minutesAgo: "{count} min ago",
      hoursAgo: "{count} h ago",
      sourceWooCommerce: "WooCommerce",
      sourceApi: "API",
      sourceManual: "Manual",
      duplicate: "Duplicate",
      previousReturns: "Previous returns",
      collection: "COD collection",
      collected: "Collected",
      pendingCod: "Pending",
      noPendingCod: "No pending amounts",
      topProducts: "Top products",
      noSalesYet: "No sales yet",
      latestActivity: "Latest activity",
      newOrderFrom: "New order from {source}",
      orderConfirmedBy: "Order {number} confirmed by {actor}",
      ordersSentVia: "{count} orders sent via {carrier}",
      noActivity: "No activity yet",
      teamActor: "the team",
      chartDays: "Chart range",
      returnedShipments: "Returned shipments",
      markAllRead: "Mark all as read",
    },
    dailySummary: {
      button: "Daily summary",
      title: "Daily summary",
      subtitle: "Today's numbers, ready to share with your team.",
      orders: "Orders",
      confirmed: "Confirmed",
      delivered: "Delivered",
      returned: "Returns",
      revenue: "Revenue",
      netProfit: "Net profit",
      confirmRate: "Confirmation rate",
      shareWhatsApp: "Share on WhatsApp",
      copy: "Copy summary",
      copied: "Summary copied",
      copyFailed: "Could not copy summary",
      loading: "Loading today's numbers...",
      empty: "No orders today yet.",
      footer: "Sent from COD YOU",
      close: "Close",
    },
  },
  orders: {
    title: "Orders",
    subtitle: "Confirm calls, filter by wilaya or carrier, and update delivery status",
    newOrder: "New order",
    confirmAndSend: "Confirm and send",
    searchPlaceholder: "Search by name, phone, or order #...",
    allStatuses: "All statuses",
    allWilayas: "All wilayas",
    allCarriers: "All carriers",
    bulkMark: "Update selected",
    selected: "selected",
    exportSelected: "Export selected",
    customer: "Customer",
    phone: "Phone",
    wilaya: "Wilaya",
    product: "Product",
    amount: "Amount",
    carrier: "Carrier",
    statusCol: "Status",
    date: "Date",
    actions: "Actions",
    call: "Call",
    whatsapp: "WhatsApp",
    details: "Details",
    notes: "Internal notes",
    notesPlaceholder: "e.g. Customer asked for delivery after 5 PM...",
    timeline: "Order timeline",
    save: "Save changes",
    cancel: "Cancel",
    emptyTitle: "No matching orders",
    emptySub: "Adjust your filters or add a new order to get started.",
    invalidPhone: "Enter a valid Algerian phone (05 / 06 / 07 or +213)",
    whatsappTemplate:
      "Hello {name}, confirming your order {number} ({product}) for {amount} to {wilaya}.",
    whatsappShippedTemplate:
      "Hello {name}, your order {number} ({product}) is on its way to {wilaya}. Amount on delivery: {amount}. Thank you for choosing {store}.",
    whatsappDeliveredTemplate:
      "Hello {name}, your order {number} has been delivered. Thank you for choosing {store}!",
    orderNumber: "Order number",
    exportCSV: "Export CSV",
    productDetails: "Product details",
    productsSection: "Products",
    total: "Total",
    delivery: "Delivery",
    reason: "Reason",
    restock: "Restock",
    restockNotDeducted: "Not deducted from stock",
    blacklistAdd: "Add to blacklist",
    blacklistReason: "Reason",
    blacklistAdded: "Added to blacklist",
    timelineSection: "Timeline",
    noEvents: "No events",
    returnRecorded: "Return recorded",
    notesSaved: "Notes saved",
    returned: "Returned",
    recordReturn: "Record return",
    returnReasonUnreachable: "Customer unreachable",
    returnReasonRefused: "Refused at delivery",
    returnReasonDamaged: "Damaged item",
    returnReasonWrongItem: "Wrong item",
    returnReasonDuplicate: "Duplicate order",
    returnReasonOther: "Other reason",
    restockHint: "This order was not deducted from stock",
    blacklistReasonOptional: "Reason (optional)",
    blacklistAddedFull: "Added to blacklist",
    badgeDuplicate: "Duplicate",
    badgeBlacklist: "Blacklist",
    badgePreviousReturns: "Previous returns",
    badgeWilayaUnverified: "Unverified wilaya",
    correctWilaya: "Correct wilaya",
    wilayaUpdated: "Wilaya saved",
    restockNote: "(restocked)",
    noRestockNote: "(no restock)",
    sendToCarrier: "Send to ZR Express",
    sendTitle: "Send order to ZR Express",
    sendHint: "Verify the ZR Express wilaya and commune before creating the parcel.",
    sendLoading: "Loading ZR Express locations...",
    sendResolved: "Address matched automatically.",
    sendUnresolved: "We couldn't match the address. Choose the correct ZR Express territory.",
    sendCity: "ZR Express wilaya",
    sendDistrict: "ZR Express commune",
    sendHub: "Pickup point",
    sendNoDistricts: "No communes available for this wilaya.",
    sendSelectTerritory: "Choose the wilaya and commune before sending.",
    sendHubRequired: "Choose a pickup point for desk delivery.",
    sendMissingAddress: "Add the wilaya to the order before sending.",
    sendCreateParcel: "Create parcel",
    sendSending: "Sending...",
    sendSuccess: "Order sent to ZR Express. Tracking: {tracking}",
    sendSuccessNoTracking: "Order sent to ZR Express.",
    sendFailed: "Could not send the order to ZR Express. Please try again.",
    sendLocationsFailed: "Could not load ZR Express locations. Please try again.",
    sendUnauthorized: "Your session expired. Please sign in again.",
    sendNetwork: "Could not reach the server. Check your connection and try again.",
    sendRetry: "Retry",
  },
  products: {
    title: "Products & Stock",
    subtitle: "Manage DA pricing, margins, stock levels, and variants",
    addProduct: "Add product",
    editProduct: "Edit product",
    searchPlaceholder: "Search by product name or SKU...",
    allCategories: "All categories",
    name: "Product name",
    price: "Selling price (DA)",
    cost: "Cost price (DA)",
    margin: "Margin",
    stock: "Stock",
    category: "Category",
    sku: "SKU",
    variants: "Variants (size / color)",
    image: "Product image",
    lowStock: "Low stock",
    inStock: "In stock",
    delete: "Delete",
    edit: "Edit",
    save: "Save product",
    cancel: "Cancel",
    emptyTitle: "No products yet",
    emptySub: "Add your first product to start taking COD orders.",
    exportCSV: "Export CSV",
    addProductSub: "Add the product details and image to show it in your store’s stock",
    dropImage: "Drag and drop the product image here",
    imageHint: "High-resolution PNG or JPG, 5 MB max",
    uploadImage: "Upload image",
    primary: "Primary",
    namePlaceholder: "e.g. X10 smart watch",
    pricePlaceholder: "4 800 DA",
    quantity: "Available quantity",
    lowStockThreshold: "Low-stock alert threshold",
    codEnabled: "Enable cash on delivery (COD)",
    quickOrderHint: "Show the product automatically in quick-order links for 58 wilayas",
    saveAndAdd: "Save and add to stock",
    categoryElectronics: "Electronics",
    categoryAccessories: "Accessories",
    categoryHome: "Home appliances",
    categoryClothing: "Clothing and shoes",
    csvName: "Product name",
    csvSku: "SKU",
    csvCategory: "Category",
    csvPrice: "Selling price",
    csvCost: "Cost",
    csvStock: "Stock",
  },
  delivery: {
    title: "Delivery",
    subtitle: "Delivery performance by carrier",
    avg: "Average",
    connected: "Connected",
    ready: "Ready",
    noShipments: "No shipments",
    successRate: "Successful delivery rate",
    noData: "No shipments yet. Send your orders to carriers to see statistics.",
    shipmentRate: "{count} shipments • {rate}% delivered",
    connect: "Connect",
    reconnect: "Update connection",
    connectTitle: "Connect ZR Express",
    connectHint:
      "Enter the credentials from your ZR Express account. They are stored securely on the server.",
    apiKey: "API key",
    tenantId: "Tenant UUID",
    connectSave: "Save connection",
    connecting: "Connecting...",
    connectSuccess: "ZR Express connected.",
    connectFailed: "Could not connect to ZR Express. Please try again.",
    connectUnauthorized: "Your session has expired. Please sign in again and retry.",
    connectNetwork: "Could not reach the connection service. Check your connection and retry.",
    invalidTenant: "Invalid tenant UUID.",
    apiKeyRequired: "API key is required.",
    close: "Close",
  },
  shipments: {
    title: "Shipments",
    subtitle: "Track your shipments and carriers",
    new: "New shipment",
    order: "Order",
    carrier: "Carrier",
    tracking: "Tracking",
    cod: "COD",
    status: "Status",
    actions: "Actions",
    create: "Create",
    selectOrder: "Select order",
    trackingNumber: "Tracking number",
    codAmount: "COD amount",
    createBtn: "Create",
    cancel: "Cancel",
    noShipments: "No shipments",
    pending: "Pending",
    shipped: "Shipped",
    inTransit: "In transit",
    delivered: "Delivered",
    returned: "Returned",
    canceled: "Canceled",
    ship: "Ship",
    deliver: "Deliver",
    return: "Return",
    chooseOrder: "Choose order",
    created: "Shipment created",
    stuck: "Stuck",
    codCollected: "COD collected",
    date: "Date",
    collected: "Collected",
  },
  expenses: {
    title: "Expenses & campaigns",
    subtitle: "Track your expenses and ads",
    totalExpenses: "Total expenses",
    totalAds: "Total ads",
    addExpense: "Add expense",
    amount: "Amount",
    note: "Note",
    add: "Add",
    category: "Category",
    date: "Date",
    noExpenses: "No expenses",
    addCampaign: "Add campaign",
    platform: "Platform",
    noCampaigns: "No campaigns",
  },
  confirmation: {
    title: "Confirmation",
    pendingCalls: "Pending calls",
    confirmedToday: "Confirmed today",
    confirmRate: "Confirmation rate",
    noPending: "No pending orders",
    confirm: "Confirm",
    postpone: "Postpone",
    noAnswer: "No answer",
    refuse: "Refuse",
    attempt: "Attempt",
    answered: "Confirmed",
    postponed: "Postponed",
    refused: "Refused",
    orderConfirmed: "Order confirmed",
    postponeRecorded: "Postponed",
    noAnswerRecorded: "Recorded: no answer",
    orderRefused: "Order refused",
    ordersCount: "{count} orders",
    via: "via",
  },
  analytics: {
    title: "Analytics",
    netRevenue: "Net revenue (month)",
    deliveryRate: "Delivery rate",
    returnRate: "Return rate",
    avgOrder: "Avg order value",
    netProfit: "Net profit",
    monthlySales: "Monthly sales",
    last6Months: "Last 6 months",
    topWilayas: "Top wilayas",
    returns: "Returns",
    noData: "No data",
    months: ["June", "July", "August", "September", "October", "November"],
    comparedLastMonth: "compared with last month",
    improvement: "improvement",
    belowAverage: "Below overall average",
    acrossWilayas: "Across {count} wilayas",
    revenueLabel: "Revenue",
    expensesLabel: "Expenses",
    monthlySalesSub: "Total COD collected (thousands of DA)",
    salesLabel: "Sales (DA)",
    topWilayasSub: "Confirmed orders and delivery success rate",
    ordersLabel: "Orders",
    returnsCount: "Returns: {count}",
    noReturns: "No returns",
    profitBreakdown: "Profit breakdown based on store data",
    productCosts: "Product costs",
    adSpend: "Ad spend",
    topProducts: "Top products",
    topProductsSub: "By revenue and order count",
    deliveredLabel: "delivered",
  },
  loading: {
    title: "Loading your smart workspace",
    cardTitles: ["1. Confirm orders", "2. Deliver to 58 wilayas", "3. Collect payments"],
    cardSubtitles: [
      "Fast call-based triage",
      "Real-time carrier tracking",
      "Accurate settlements in dinars",
    ],
    cardAlts: ["Order confirmation", "Delivery to 58 wilayas", "Payment collection"],
    statusMessages: [
      "Fetching new orders to confirm...",
      "Mapping routes across 58 wilayas...",
      "Calculating cash-on-delivery settlements...",
    ],
  },
  customers: {
    title: "Customers",
    subtitle: "Your customers and their orders",
    filterAll: "All",
    filterRepeat: "Repeat",
    filterNew: "New",
    filterRisk: "High returns",
    filterBlacklisted: "Blacklisted",
    exportCSV: "Export CSV",
    searchPlaceholder: "Search by name, phone, or wilaya...",
    count: "{count} customers",
    emptyTitle: "No customers",
    emptySub: "Customers will appear here after orders are received.",
    ordersCount: "{count} orders",
    deliveryReturns: "Delivered {delivered} • Returned {returned}",
    orders: "Orders",
    blacklisted: "Blacklisted",
    addToBlacklist: "Add to blacklist",
    reasonOptional: "Reason (optional)",
    noOrders: "No orders",
    blacklistAdded: "Added to blacklist",
    segmentRepeat: "Repeat",
    segmentNew: "New",
    segmentRisk: "High returns",
    segmentBlacklisted: "Blacklisted",
    csvName: "Name",
    csvPhone: "Phone",
    csvWilaya: "Wilaya",
    csvOrders: "Orders",
    csvSales: "Sales",
    csvDelivered: "Delivered",
    csvReturns: "Returns",
    csvLastOrder: "Last order",
  },
  team: {
    title: "Team",
    totalMembers: "Total members",
    activeAgents: "Active agents",
    pendingInvites: "Pending invites",
    invite: "Invite member",
    all: "All",
    phone: "Phone",
    phoneConfirm: "Phone confirmation",
    shipping: "Shipping prep",
    inviteSent: "Invitation saved to pending invites.",
    inviteMember: "Invite member",
    inviteDialogTitle: "Invite a team member",
    inviteDialogSub: "Add the email address and choose a role.",
    inviteEmail: "Email",
    inviteEmailPlaceholder: "name@example.com",
    inviteRole: "Role",
    inviteSubmit: "Save invite",
    invalidEmail: "Enter a valid email address.",
    inviteExists: "An invitation is already pending for this email.",
    inviteCreated: "Invitation created",
    invitePendingNote: "It stays under pending invites until you cancel it.",
    inviteCanceled: "Invitation canceled",
    cancelInvite: "Cancel invite",
    noMembers: "No members in this filter.",
    storeManager: "Store manager",
    agent: "Agent",
    stockKeeper: "Stock keeper",
    active: "Active",
    pending: "Pending",
  },
  settings: {
    title: "Settings",
    subtitle: "Customize your store",
    storeIdentity: "Your store",
    verified: "Verified",
    saveChanges: "Save changes",
    basicData: "Basic data",
    storeName: "Store name",
    defaultWilaya: "Default wilaya",
    supportPhone: "Support phone",
    preferences: "Confirmation & delivery preferences",
    autoConfirm: "Auto-confirm trusted customers",
    autoConfirmHint: "Skip call for 100% delivery customers",
    smsOnDelivery: "SMS on delivery",
    smsOnDeliveryHint: "Send tracking via SMS",
    lowStockAlert: "Low stock alert",
    lowStockAlertHint: "Notify under 10 units",
    accountMgmt: "Account management",
    accountMgmtSub: "Temporarily disable or close",
    pauseStore: "Pause store",
    whatsappTemplates: "WhatsApp templates",
    whatsappTemplatesHint:
      "Customize the messages you send to customers. Use variables to insert order details automatically.",
    whatsappConfirmation: "Order confirmation",
    whatsappShipped: "Shipping update",
    whatsappDelivered: "Delivery confirmation",
    templatePlaceholders: "Variables",
    templatePreview: "Preview",
    templateSave: "Save template",
    templateSaved: "Template saved",
    templateReset: "Reset to default",
    templateResetDone: "Default template restored",
    templateDefaultHint: "Leave empty to use the default template.",
    templateStorageHint: "Templates are saved on this device for this store.",
    templateSampleProduct: "Sample product",
  },
  inventory: {
    title: "Inventory",
    subtitle: "Manage stock and movements",
    totalProducts: "Total products",
    lowStock: "Low stock",
    stockValue: "Stock value",
    searchPlaceholder: "Search by name or SKU...",
    all: "All",
    low: "Low",
    out: "Out of stock",
    addProduct: "Add product",
    sku: "SKU",
    product: "Product",
    category: "Category",
    available: "Available",
    price: "Selling price",
    status: "Status",
    actions: "Actions",
    inStock: "In stock",
    lowStockLabel: "Low stock",
    outOfStock: "Out of stock",
    products: "Products",
    movements: "Movements",
    noProducts: "No products",
    noMovements: "No movements",
    adjustStock: "Adjust stock",
    change: "Change",
    reason: "Reason",
    time: "Time",
    adjustTitle: "Adjust stock",
    invalidQty: "Invalid quantity",
    stockAdjusted: "Stock adjusted",
    error: "Error",
  },
  integrations: {
    title: "Integrations",
    subtitle: "Connect your store to sales channels",
    notAuthorized: "Not authorized",
    notAuthorizedSub: "Managers only",
    api: "API",
    shopify: "Shopify",
    woocommerce: "WooCommerce",
    logs: "Logs",
    endpoint: "Endpoint",
    copy: "Copy",
    apiKeys: "API keys",
    createKey: "Create key",
    name: "Name",
    prefix: "Prefix",
    created: "Created",
    lastUsed: "Last used",
    status: "Status",
    actions: "Actions",
    revoked: "Revoked",
    active: "Active",
    revoke: "Revoke",
    noKeys: "No keys",
    keyName: "Key name",
    keyNameRequired: "Name required",
    keyCreated: "Key created",
    keyWarning: "Copy this key now. It won't be shown again.",
    close: "Close",
    create: "Create",
    cancel: "Cancel",
    error: "Error",
    docs: "Docs",
    docsIntro: "POST to endpoint with x-api-key header.",
    fields: "Fields",
    field: "Field",
    type: "Type",
    required: "Required",
    description: "Description",
    yes: "Yes",
    no: "No",
    customerName: "Customer name",
    phone: "Algerian phone",
    phoneDesc: "Algerian phone",
    wilaya: "Wilaya (name or code)",
    wilayaDesc: "Wilaya (name or code)",
    commune: "Commune",
    address: "Address",
    deliveryType: "Delivery type (default home)",
    deliveryPrice: "Delivery price",
    notes: "Notes",
    items: "Items",
    externalId: "External ID",
    webhookUrl: "Webhook URL",
    state: "Status",
    activeStatus: "Active",
    paused: "Paused",
    signingSecret: "Signing secret",
    pasteSecret: "Paste secret here",
    saveSecret: "Save secret",
    secretSaved: "Secret saved",
    secretRequired: "Secret required",
    setupSteps: "Setup steps",
    step1Shopify: "In Shopify, go to Settings → Notifications → Webhooks.",
    step2Shopify: "Create webhook: Event = Order creation.",
    step3Shopify: "Format = JSON, URL = webhook URL above.",
    step4Shopify: "Copy signing secret and paste here, then activate.",
    step1Woo: "In WooCommerce, go to Settings → Advanced → Webhooks.",
    step2Woo: "Add webhook: Topic = Order created.",
    step3Woo: "Delivery URL = webhook URL above.",
    step4Woo: "Secret = any text, copy here and activate.",
    intakeLogs: "Intake logs",
    noLogs: "No logs",
    source: "Source",
    logStatus: "Status",
    logError: "Error",
    logTime: "Time",
    details: "Details",
    payload: "Payload",
    accepted: "Accepted",
    rejected: "Rejected",
    duplicate: "Duplicate",
  },
  onboarding: {
    title: "Onboarding",
    storeInfo: "Store info",
    storeName: "Store name",
    storeNameRequired: "Name required",
    selectWilaya: "Select wilaya",
    searchWilaya: "Search wilaya...",
    deliveryCompanies: "Carriers (optional)",
    optional: "Optional",
    saveError: "Save error",
    phone: "Phone (WhatsApp)",
    invalidPhone: "Invalid phone",
    businessType: "Business type",
    selectBusinessType: "Select type",
    salesChannels: "Sales channels (multi)",
    monthlyOrders: "Monthly orders",
    selectMonthlyOrders: "Select range",
    team: "Team",
    solo: "Solo",
    withTeam: "With team",
    agentsCount: "Agents count",
    logo: "Logo (optional)",
    chooseImage: "Choose image",
    defaultDelivery: "Default delivery",
    homeDelivery: "Home",
    deskDelivery: "Desk",
    preparing: "Preparing your workspace",
    preparingSub: "Please wait...",
    steps: ["Prepare", "Products", "Delivery", "Dashboard"],
  },
  auth: {
    signInTitle: "Sign in to your store",
    signUpTitle: "Create a free merchant account",
    forgotTitle: "Reset your password",
    resetTitle: "Set a new password",
    email: "Email address",
    password: "Password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    newPassword: "New password",
    displayName: "Full name",
    storeName: "Store name",
    signInBtn: "Sign in",
    signUpBtn: "Create account",
    continueWithGoogle: "Continue with Google",
    sendResetBtn: "Send reset link",
    updatePasswordBtn: "Update password",
    forgotLink: "Forgot password?",
    noAccount: "New here? Create your store",
    hasAccount: "Already have an account? Sign in",
    backToSignIn: "Back to sign in",
    checkEmail: "Check your email to confirm your account before signing in.",
    resetSent: "Password reset link sent to your email.",
    passwordUpdated: "Your password has been updated.",
    recoveryMissing: "This recovery link is invalid or expired. Request a new one.",
  },
};

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends readonly unknown[]
    ? T[K]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

const arExtras = {
  common: {
    genericError: "حدث خطأ، حاول مرة أخرى",
    errorOccurred: "حدث خطأ",
    retry: "إعادة المحاولة",
    dashboardLoadError: "تعذّر تحميل بيانات اللوحة. تحقق من الاتصال ثم أعد المحاولة.",
    or: "أو",
  },
  integrations: {
    copied: "تم النسخ",
    keyRevoked: "تم إلغاء المفتاح",
    createKeyTitle: "إنشاء مفتاح API",
    designTitle: "تكاملات التطبيقات والمنصات",
    designSubtitle:
      "اربط متجرك بأدوات التتبع الإعلاني، جداول البيانات، إشعارات العملاء، وبوابات الدفع",
    designCtaGoogleSheets: "إعداد",
    designCtaMetaPixel: "إعداد",
    designCtaAirtable: "ربان واستيراد",
    designCtaShopify: "إعداد",
    designCtaTiktok: "ربان الحساب",
    designCtaSnapchat: "ربان الحساب",
    designCtaGoogleAds: "ربان الحساب",
    designCtaWhatsapp: "ربان الحساب",
    designCtaTelegram: "ربان الحساب",
    designCtaWooCommerce: "ربان الحساب",
    designCtaZapier: "ربان الحساب",
    designCtaChargily: "ربان الحساب",
    designHeroBadge: "منظومة الربط الذكي للتجار",
    designHeroTitle: "أتمتة كاملة لمتجرك عبر 12 تطبيقاً موثوقاً",
    designHeroDesc:
      "زامن طلباتك من المتاجر والجداول، أرسل أحداث الشراء المؤكدة لمنصات الإعلان، وفعّل تنبيهات واتساب وتيليجرام تلقائياً دون أي كود.",
    designStatApps: "12 تطبيقاً",
    designStatAppsDesc: "جاهز للربط الفوري",
    designStatSync: "مزامنة 24/7",
    designStatSyncDesc: "تحديث لحظي للطلبات",
    designStatNoCode: "بدون برمجة",
    designStatNoCodeDesc: "إعداد في 3 خطوات",
    designGridTitle: "التطبيقات والمنصات المتاحة",
    designGridCount: "12 تطبيقاً متاحاً للربط",
    designStep1Title: "1. اختر التطبيق",
    designStep1Desc: "تصفب 12 تكاملاً مخصصاً لمتجرك",
    designStep2Title: "2. ألصق مفتاح الربط",
    designStep2Desc: "اتبع الدليل المصوّر داخل كل شاشة",
    designStep3Title: "3. مزامنة تلقائية",
    designStep3Desc: "تنتقل الطلبات والأحداث فوراً",
    appGoogleSheets: "Google Sheets",
    appGoogleSheetsDesc: "مزامنة فورية للطلبات المؤكدة",
    appMetaPixel: "Meta Pixel & CAPI",
    appMetaPixelDesc: "إرسال Purchase عند التسليم الفعلي",
    appAirtable: "Airtable",
    appAirtableDesc: "استيراد الطلبات والعملاء ومزامنتها",
    appShopify: "YouCan / Shopify",
    appShopifyDesc: "مزامنة تلقائية للطلبات",
    appTiktok: "TikTok Events API",
    appTiktokDesc: "تتبع التحويلات عبر الخادم لإعلانات تيك توك",
    appSnapchat: "Snapchat CAPI",
    appSnapchatDesc: "إرسال أحداث الشراء المؤكدة لسناب شات",
    appGoogleAds: "Google Ads",
    appGoogleAdsDesc: "التحويلات المحسّنة عند التسليم الفعلي",
    appWhatsapp: "WhatsApp Business",
    appWhatsappDesc: "تأكيد الطلبات تلقائياً وتنبيهات الشحن",
    appTelegram: "Telegram Bot",
    appTelegramDesc: "إشعارات فورية للطلبات الجديدة والمرتجعة",
    appWooCommerce: "WooCommerce",
    appWooCommerceDesc: "سحب طلبات متاجر ووردبريس تلقائياً",
    appZapier: "Zapier & Webhooks",
    appZapierDesc: "أتمتة مخصصة وربط مع آلاف التطبيقات",
    appChargily: "Chargily Pay",
    appChargilyDesc: "الدفع المسبق عبر BaridiMob والذهبية",
  },
  settings: {
    subtitleWithStore: "تخصيص بيانات {store} وتفضيلات التأكيد والشحن",
    notifications: "الإشعارات",
    defaultWilayaValue: "16 - الجزائر",
    pauseStoreDescription: "سيتم إيقاف استقبال الطلبات.",
  },
  inventory: {
    productsCount: "{count} منتجًا",
    lowProductsCount: "{count} منتجات",
    searchAriaLabel: "بحث في المخزون",
    pieces: "قطعة",
    signedChange: "التغيير (موجب/سالب)",
  },
  expenses: {
    invalidAmount: "مبلغ غير صالح",
    added: "تمت الإضافة",
    adsTab: "الإعلانات",
    categoryGeneral: "عام",
    categoryRent: "إيجار",
    categorySalaries: "رواتب",
    categoryShipping: "شحن",
    categoryOther: "أخرى",
  },
  team: {
    initialFallback: "م",
    ownerName: "المدير",
    manager: "مدير",
    confirmationsCount: "{count} تأكيد",
    membersCount: "{count} أعضاء",
    activeAgentsCount: "{count} موظفين",
    oneInvite: "دعوة واحدة",
    invitesCount: "{count} دعوات",
    today: "اليوم",
  },
  onboarding: {
    businessRetail: "تجزئة",
    businessWholesale: "جملة",
    businessDropshipping: "دروبشيبينغ",
    businessServices: "خدمات",
    businessOther: "أخرى",
    channelWebsite: "موقع إلكتروني",
    channelWhatsapp: "WhatsApp / هاتف",
    ordersUnder50: "أقل من 50",
    ordersOver1000: "أكثر من 1000",
  },
  auth: {
    fillAllFields: "يرجى ملء جميع الحقول",
    invalidEmail: "بريد إلكتروني غير صالح",
    passwordMinLength: "كلمة المرور يجب أن تكون 8 أحرف على الأقل",
    passwordsMismatch: "كلمتا المرور غير متطابقتين",
    storeAndWilayaRequired: "يرجى إدخال اسم المتجر واختيار الولاية",
    accountCreationFailed: "فشل إنشاء الحساب",
    emailAlreadyUsed: "هذا البريد الإلكتروني مستخدم بالفعل",
    networkError: "خطأ في الاتصال بالشبكة",
    checkEmailTitle: "تحقق من بريدك الإلكتروني",
    confirmationEmailSent: "لقد أرسلنا رابط تأكيد إلى {email}. يرجى تأكيد حسابك قبل تسجيل الدخول.",
    createYourStore: "إنشاء متجرك",
    completeInfoAfterLogin: "ستكمل بقية المعلومات بعد تسجيل الدخول",
    firstName: "الاسم",
    lastName: "اللقب",
    confirmPassword: "تأكيد كلمة المرور",
    selectCarriers: "اختر شركات التوصيل (اختياري)",
    skipForNow: "تخطي الآن",
    creating: "جارٍ الإنشاء...",
    enterEmailAndPassword: "يرجى إدخال البريد الإلكتروني وكلمة المرور",
    invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    confirmEmailFirst: "يرجى تأكيد بريدك الإلكتروني أولاً",
    resendConfirmation: "إعادة إرسال رسالة التأكيد",
    confirmationResent: "تم إرسال رسالة التأكيد مرة أخرى. تحقق من بريدك الإلكتروني.",
    tooManyAttempts: "محاولات كثيرة، حاول لاحقًا",
    signInFailed: "فشل تسجيل الدخول",
    sessionNotConfirmed: "لم يتم تأكيد الجلسة. حاول مرة أخرى.",
    signingIn: "جارٍ تسجيل الدخول...",
    brandTagline: "منصة الدفع عند الاستلام",
    backHome: "العودة إلى الرئيسية",
    welcomeTitle: "مرحبًا بعودتك إلى COD YOU",
    welcomeSubtitle:
      "سجّل دخولك لمتابعة طلبات الدفع عند الاستلام، تأكيد الشحنات، ومراقبة صافي أرباحك بالدينار.",
    orEmail: "أو تسجيل الدخول بالبريد الإلكتروني",
    rememberMe: "تذكرني على هذا الجهاز لمدة 30 يومًا",
    signInToDashboard: "تسجيل الدخول إلى لوحة التحكم",
    noMerchantAccount: "ليس لديك حساب تاجر بعد؟",
    createStoreFree: "أنشئ متجرك مجانًا",
    secureConnection: "اتصال مشفر وآمن 100%",
    copyright: "COD YOU © 2026",
    asideBadge: "منصة التجارة الإلكترونية بالدفع عند الاستلام",
    asideTitle: "إدارة متكاملة لطلباتك، شحناتك، وأرباحك اليومية",
    asideSubtitle:
      "انضم إلى آلاف التجار الجزائريين الذين يعتمدون على COD YOU لتقليل المرتجعات وتسريع التحصيل.",
    asideIllustrationAlt: "رسم توضيحي ثلاثي الأبعاد للوحة تحكم COD YOU مع درع الأمان والطرود",
    valueFasterTitle: "تأكيد أسرع",
    valueFasterDesc: "توزيع ذكي على فريق الاتصال وفلترة الطلبات الوهمية.",
    valueWilayasTitle: "58 ولاية",
    valueWilayasDesc: "ربط مباشر مع أكثر من 8 شركات توصيل جزائرية.",
    valueProfitsTitle: "أرباح واضحة",
    valueProfitsDesc: "حساب لحظي لصافي الربح بعد التوصيل والمرتجع.",
  },
  landing: {
    badge: "نظام إدارة الدفع عند الاستلام للتجار الجزائريين",
    merchantSignIn: "دخول التاجر",
    navWorkflow: "كيف تعمل المنصة",
    heroHowItWorks: "كيف يعمل",
    heroTitle: "تحكّم في طلباتك وأرباحك من لوحة واحدة",
    heroSub:
      "استقبل الطلبات من متجرك، أكّدها مع فريقك، أرسلها لشركة التوصيل، وتتبع أرباحك الحقيقية بالدينار الجزائري.",
    heroImageAlt: "لوحة تحكم التاجر لإدارة طلبات الدفع عند الاستلام والأرباح",
    spotlightConfirmationBadge: "تأكيد أسرع",
    spotlightConfirmationTitle: "مركز تأكيد يرفع نسبة الاستلام",
    spotlightConfirmationDesc:
      "وزّع الطلبات تلقائيًا على فريق الاتصال، واكشف الطلبات الوهمية قبل الشحن.",
    spotlightFinanceBadge: "شفافية مالية",
    spotlightFinanceTitle: "صافي أرباحك بالدينار لحظة بلحظة",
    spotlightFinanceDesc:
      "احسب تكلفة المنتج والتوصيل والمرتجعات تلقائيًا لتعرف ربحك الحقيقي كل يوم.",
    ctaStartFree: "ابدأ مجانًا",
    statTracking: "تتبع لحظي للطلبات",
    statProfit: "حساب تلقائي للأرباح",
    statWilayasPriced: "58 ولاية في التسعيرة",
    featuresHeading: "كل ما يحتاجه التاجر لإدارة نشاطه",
    featureOrdersTitle: "إدارة الطلبات",
    featureOrdersDesc: "تتبع كل طلب من الإنشاء إلى التحصيل.",
    featureCallCenterTitle: "مركز الاتصال والتأكيد",
    featureCallCenterDesc: "فريقك يؤكد الطلبات بسرعة.",
    featureFakeOrdersTitle: "حماية من الطلبات الوهمية",
    featureFakeOrdersDesc: "فلترة ذكية وتقليل المرتجعات.",
    featureDeliveryTitle: "الربط مع شركات التوصيل",
    featureDeliveryDesc: "أرسل للناقل بنقرة واحدة.",
    featureInventoryDesc: "تتبع المخزون والتنبيهات الفورية.",
    featureAnalyticsTitle: "الأرباح والإحصائيات",
    featureAnalyticsDesc: "أرباح حقيقية بالدينار الجزائري.",
    featureStoreIntegrationTitle: "الربط مع متجرك",
    featureStoreIntegrationDesc: "Shopify, WooCommerce, API.",
    featureSmsWhatsappTitle: "رسائل SMS وواتساب",
    featureSmsWhatsappDesc: "إشعارات تلقائية للزبائن.",
    featureTeamTitle: "الفريق والصلاحيات",
    featureTeamDesc: "أدوار وصلاحيات متعددة.",
    stepConnect: "اربط متجرك أو أضف الطلبات",
    stepConfirm: "أكّد وأرسل لشركة التوصيل",
    stepTrack: "تابع التحصيل والأرباح",
    carriersHeading: "تعمل مع شركات التوصيل التي تتعامل معها",
    mapEyebrow: "خريطة التغطية الوطنية • 58 ولاية",
    mapHeading: "توصيل موثوق إلى 58 ولاية جزائرية",
    mapSub:
      "من الشمال إلى أقصى الجنوب، يحسب COD YOU تسعيرة الشحن تلقائيًا لكل ولاية وبلدية، ويربط طلباتك بأسرع شركة توصيل متاحة.",
    mapAriaLabel: "خريطة الجزائر ثلاثية الأبعاد لتغطية 58 ولاية",
    mapCalloutWilayas: "58 ولاية",
    mapCalloutWilayasSub: "تغطية شاملة عبر الوطن",
    mapCalloutMunicipalities: "1,541 بلدية",
    mapCalloutMunicipalitiesSub: "تسعيرة شحن آلية وفورية",
    mapCalloutDelivery: "توصيل للمنزل والمكتب",
    mapCalloutDeliverySub: "تتبع لحظي من الجزائر إلى تمنراست",
    cityAlgiers: "الجزائر",
    cityOran: "وهران",
    cityConstantine: "قسنطينة",
    cityBechar: "بشار",
    cityOuargla: "ورقلة",
    cityTindouf: "تندوف",
    cityTamanrasset: "تمنراست",
    ctaBadge: "تغطية شاملة • 58 ولاية",
    ctaHeading: "جاهز لتنظيم شحناتك وأرباحك؟",
    ctaBody: "اربط متجرك في دقائق وابدأ بإدارة التأكيد، الشحن، وتسويات شركات التوصيل من مكان واحد.",
    ctaButton: "ابدأ تجربتك المجانية",
    ctaImageAlt: "شبكة توصيل COD YOU عبر 58 ولاية",
    pricingHeading: "خطط شهرية بالدينار الجزائري",
    pricePerMonth: "{amount} دج / شهر",
    planStarterBullets: ["حتى 50 طلبًا / شهر", "تتبع الطلبات وحساب الأرباح", "ربط شركة توصيل واحدة"],
    planProBullets: ["حتى 500 طلبًا / شهر", "كل ميزات Starter", "فريق التأكيد وربط المتاجر"],
    planBusinessBullets: [
      "طلبات غير محدودة",
      "كل ميزات Pro + صلاحيات متقدمة",
      "دعم فني بأولوية قصوى",
    ],
    faqHeading: "أسئلة شائعة",
    faq1Q: "هل يمكنني استخدام النظام بدون متجر؟",
    faq1A: "نعم، يمكنك إضافة الطلبات يدويًا.",
    faq2Q: "هل يدعم شركات التوصيل الجزائرية؟",
    faq2A: "نعم، الربط مع أغلب الناقلين.",
    faq3Q: "هل توجد عمولة على المبيعات؟",
    faq3A: "لا، فقط اشتراك شهري.",
    faq4Q: "هل يمكن لإضافة فريق؟",
    faq4A: "نعم، مع صلاحيات متعددة.",
    faq5Q: "هل البيانات آمنة؟",
    faq5A: "نعم، كل تاجر يرى بياناته فقط.",
    footerRights: "جميع الحقوق محفوظة",
    footerCopyright: "جميع الحقوق محفوظة © 2026 منصة COD YOU",
    metaTitle: "COD YOU | مدير الدفع عند الاستلام للتجار في الجزائر",
    metaDescription:
      "COD YOU: منصة جزائرية لإدارة طلبات الدفع عند الاستلام، تأكيد الطلبات، الربط مع شركات التوصيل وحساب الأرباح.",
  },
  plans: {
    starterOrderLimit: "حتى 50 طلب/شهر",
    starterFeatures: ["تتبع الطلبات", "تأكيد يدوي", "دعم عبر البريد"],
    proOrderLimit: "حتى 500 طلب/شهر",
    proFeatures: ["كل ميزات Starter", "ربط شركات التوصيل", "إحصائيات الأرباح", "فريق التأكيد"],
    businessOrderLimit: "طلبات غير محدودة",
    businessFeatures: ["كل ميزات Pro", "API وWebhooks", "صلاحيات متقدمة", "دعم أولوية"],
  },
  signup: {
    stepAccount: "الحساب",
    stepStore: "المتجر",
    stepWilaya: "الولاية",
    stepCarriers: "شركات التوصيل",
    stepLaunch: "الإطلاق",
    progressAria: "خطوات بناء المتجر",
    haveAccount: "لديك حساب بالفعل؟",
    signIn: "تسجيل الدخول",
    google: "التسجيل السريع باستخدام Google",
    orPersonal: "أو عبر بياناتك الشخصية",
    fullName: "الاسم الكامل",
    phone: "رقم الهاتف (الجزائر)",
    nameRequired: "يرجى إدخال الاسم الكامل",
    nextStore: "التالي: معلومات المتجر",
    step1Eyebrow: "الخطوة 1 من 5 • الحساب الشخصي",
    step1Title: "أنشئ حساب التاجر وابدأ البيع في دقائق",
    step1Desc: "سجّل بحساب Google أو بالبريد الإلكتروني لإعداد متجرك وربط شركات التوصيل الجزائرية.",
    step2Eyebrow: "الخطوة 2 من 5 • هوية المتجر",
    step2Title: "أخبرنا عن متجرك الإلكتروني",
    step2Desc: "سيظهر اسم المتجر ورابطه على بوليصات الشحن وصفحة تأكيد الطلب لعملائك.",
    storeLogo: "شعار المتجر (Logo)",
    storeLogoHint: "PNG أو JPG أو SVG · يظهر في صفحة الطلب والفاتورة",
    uploadLogo: "رفع الشعار",
    storeDomain: "رابط المتجر على COD YOU",
    domainInvalid: "يرجى إدخال رابط متجر صالح (أحرف إنجليزية وأرقام وشرطات فقط).",
    domainSuggestions: "اقتراحات متاحة:",
    productCategory: "مجال المنتجات",
    categoryElectronics: "إلكترونيات",
    categoryFashion: "أزياء",
    categoryBeauty: "تجميل",
    categoryHome: "المنزل",
    previous: "السابق",
    nextWilaya: "التالي: الولاية ونقطة الاستلام",
    step3Eyebrow: "الخطوة 3 من 5 • موقع الانطلاق",
    step3Title: "حدد الولاية وعنوان استلام الطرود",
    step3Desc: "نعتمد على هذا العنوان لاحتساب تسعيرة التوصيل عبر 58 ولاية وجدولة مرور المندوبين.",
    wilaya: "الولاية",
    municipality: "البلدية",
    pickupAddress: "عنوان المستودع أو نقطة الاستلام (Pickup)",
    morningWindow: "فترة صباحية",
    eveningWindow: "فترة مسائية",
    nextCarriers: "التالي: اختيار شركات التوصيل",
    step4Eyebrow: "الخطوة 4 من 5 • شركات التوصيل والاستلام",
    step4Title: "اختر شركات التوصيل وطريقة الاستلام (Pickup)",
    pickupWarehouse: "استلام من المستودع",
    pickupOffice: "إيداع بالمكتب",
    nextLaunch: "التالي: مراجعة وإطلاق المتجر",
    step5Eyebrow: "الخطوة 5 من 5 • جاهز للانطلاق",
    step5Title: "متجرك جاهز لاستقبال طلبات الدفع عند الاستلام!",
    step5Desc:
      "تم تجهيز لوحة التحكم الخاصة بك، وربط شركات التوصيل المختارة مع جدولة الاستلام من مستودعك.",
    savedForLater: "تم حفظ بيانات متجرك، وستجدها جاهزة بعد تأكيد بريدك الإلكتروني.",
    summaryPickup: "موقع الاستلام (Pickup)",
    summaryCarriers: "شركات التوصيل المفعّلة",
    summaryNoCarriers: "لم يتم اختيار شركات بعد",
    summaryConfirmation: "تأكيد الطلبات",
    confirmationEnabled: "مفعّل · تأكيد هاتفي ذكي",
    editCarriers: "تعديل الشركات",
    launch: "إطلاق المتجر والانتقال للوحة التحكم",
    launching: "جارٍ إطلاق المتجر...",
    securityFooter: "ربط آمن عبر API مع جميع شركات التوصيل",
    valueFastTitle: "إعداد سريع",
    valueFastDesc: "5 خطوات بدون تعقيد.",
    valuePickupTitle: "استلام من الباب",
    valuePickupDesc: "Yalidine و ZR وغيرها.",
    valueFreeTitle: "تجربة مجانية",
    valueFreeDesc: "بدون بطاقة بنكية.",
    aside1Pill: "الخطوة 1: إنشاء حساب التاجر",
    aside1Title: "حساب موحد لإدارة مبيعاتك وشحناتك",
    aside1Desc: "ابدأ بتسجيل سريع ومجاني، ثم خصّص متجرك وشركات التوصيل في أقل من دقيقتين.",
    aside2Pill: "الخطوة 2: هوية المتجر",
    aside2Title: "تخصيص متجرك وصفحات الدفع عند الاستلام",
    aside2Desc: "اسم متجرك ورابطه يظهران بثقة أمام المشتري الجزائري في كل طلبية.",
    aside3Pill: "الخطوة 3: الولاية ونقطة الانطلاق",
    aside3Title: "تغطية شاملة عبر 58 ولاية جزائرية",
    aside3Desc: "تحديد مستودعك يضمن تسعيرة دقيقة وجدولة فورية لمرور مندوبي الشحن.",
    aside4Pill: "الخطوة 4: شركات التوصيل والاستلام",
    aside4Title: "اربط حساباتك مع أفضل شركات الشحن",
    aside4Desc: "أصدر البوليصات بنقرة واحدة واستفد من خدمة الاستلام المجاني من مستودعك.",
    aside5Pill: "الخطوة 5: إطلاق المتجر",
    aside5Title: "كل شيء جاهز لاستقبال أول طلبية!",
    aside5Desc: "انطلق إلى لوحة التحكم لمتابعة التأكيدات والشحنات وصافي أرباحك بالدينار.",
    illus1Alt: "رسم توضيحي لحساب التاجر",
    illus2Alt: "رسم توضيحي للمتجر الإلكتروني",
    illus3Alt: "رسم توضيحي للولاية ونقطة الاستلام",
    illus4Alt: "رسم توضيحي لشركات التوصيل والاستلام",
    illus5Alt: "رسم توضيحي لإطلاق المتجر",
    carrierYalidineDesc: "58 ولاية · استلام مجاني",
    carrierZrDesc: "بوليصة بنقرة · تتبع فوري",
    carrierDhdDesc: "توصيل سريع للمنزل",
    carrierNoestDesc: "مزامنة آلية للحالات",
    carrierMaystroDesc: "تسعيرة ولايات تلقائية",
    carrierEcotrackDesc: "ربط API مباشر",
    carrierGuepexDesc: "تحصيل مالي سريع",
    carrierProcolisDesc: "إدارة طرود احترافية",
    logoPreviewAlt: "شعار المتجر",
  },
} satisfies DeepPartial<TranslationBundle>;

const frExtras = {
  common: {
    genericError: "Une erreur s'est produite, veuillez réessayer",
    errorOccurred: "Une erreur est survenue",
    retry: "Réessayer",
    dashboardLoadError:
      "Impossible de charger les données du tableau de bord. Vérifiez la connexion, puis réessayez.",
    or: "ou",
  },
  integrations: {
    copied: "Copié",
    keyRevoked: "Clé révoquée",
    createKeyTitle: "Créer une clé API",
    designTitle: "Intégrations",
    designSubtitle:
      "Connectez votre boutique aux outils de suivi publicitaire, aux tableurs de données, aux alertes clients et aux passerelles de paiement.",
    designCtaGoogleSheets: "Configurer",
    designCtaMetaPixel: "Configurer",
    designCtaAirtable: "Connecter et importer",
    designCtaShopify: "Configurer",
    designCtaTiktok: "Connecter le compte",
    designCtaSnapchat: "Connecter le compte",
    designCtaGoogleAds: "Connecter le compte",
    designCtaWhatsapp: "Connecter le compte",
    designCtaTelegram: "Connecter le compte",
    designCtaWooCommerce: "Connecter le compte",
    designCtaZapier: "Connecter le compte",
    designCtaChargily: "Connecter le compte",
    designHeroBadge: "Plateforme de liaison intelligente pour commerçants",
    designHeroTitle: "Une automatisation complète pour votre boutique via 12 applications fiables",
    designHeroDesc:
      "Synchronisez vos commandes des boutiques et des tableurs, envoyez les événements d’achat confirmés aux plateformes publicitaires, et activez les alertes WhatsApp et Telegram automatiquement, sans aucun code.",
    designStatApps: "12 applications",
    designStatAppsDesc: "Prêtes pour une liaison immédiate",
    designStatSync: "Synchronisation 24/7",
    designStatSyncDesc: "Mise à jour instantanée des commandes",
    designStatNoCode: "Sans code",
    designStatNoCodeDesc: "Configuration en 3 étapes",
    designGridTitle: "Applications et plateformes disponibles",
    designGridCount: "12 applications disponibles pour la liaison",
    designStep1Title: "1. Choisir l’application",
    designStep1Desc: "Parcourez 12 intégrations adaptées à votre boutique",
    designStep2Title: "2. Coller la clé de liaison",
    designStep2Desc: "Suivez le guide visuel dans chaque écran",
    designStep3Title: "3. Synchronisation automatique",
    designStep3Desc: "Les commandes et événements passent instantanément",
    appGoogleSheets: "Google Sheets",
    appGoogleSheetsDesc: "Synchronisation immédiate des commandes confirmées",
    appMetaPixel: "Meta Pixel & CAPI",
    appMetaPixelDesc: "Envoyer le Purchase lors de la livraison effective",
    appAirtable: "Airtable",
    appAirtableDesc: "Importer les commandes, les clients et les synchroniser",
    appShopify: "YouCan / Shopify",
    appShopifyDesc: "Synchronisation automatique des commandes",
    appTiktok: "TikTok Events API",
    appTiktokDesc: "Suivre les conversions côté serveur pour les pubs TikTok",
    appSnapchat: "Snapchat CAPI",
    appSnapchatDesc: "Envoyer les événements d’achat confirmés à Snapchat",
    appGoogleAds: "Google Ads",
    appGoogleAdsDesc: "Conversions optimisées lors de la livraison effective",
    appWhatsapp: "WhatsApp Business",
    appWhatsappDesc: "Confirmation automatique des commandes et alertes d’expédition",
    appTelegram: "Telegram Bot",
    appTelegramDesc: "Alertes instantanées des nouvelles commandes et retours",
    appWooCommerce: "WooCommerce",
    appWooCommerceDesc: "Récupérer automatiquement les commandes WooCommerce",
    appZapier: "Zapier & Webhooks",
    appZapierDesc: "Automatisation personnalisée et intégrations avec des milliers d’applications",
    appChargily: "Chargily Pay",
    appChargilyDesc: "Paiement anticipé via BaridiMob et la Golden Money",
  },
  settings: {
    subtitleWithStore:
      "Personnalisez les données de {store} et les préférences de confirmation et d'expédition",
    notifications: "Notifications",
    defaultWilayaValue: "16 - Alger",
    pauseStoreDescription: "La réception des commandes sera suspendue.",
  },
  inventory: {
    productsCount: "{count} produits",
    lowProductsCount: "{count} produits",
    searchAriaLabel: "Rechercher dans le stock",
    pieces: "pièces",
    signedChange: "Modification (+/-)",
  },
  expenses: {
    invalidAmount: "Montant invalide",
    added: "Ajouté",
    adsTab: "Publicités",
    categoryGeneral: "Général",
    categoryRent: "Loyer",
    categorySalaries: "Salaires",
    categoryShipping: "Livraison",
    categoryOther: "Autre",
  },
  team: {
    initialFallback: "M",
    ownerName: "Propriétaire",
    manager: "Gestionnaire",
    confirmationsCount: "{count} confirmations",
    membersCount: "{count} membres",
    activeAgentsCount: "{count} agents",
    oneInvite: "Une invitation",
    invitesCount: "{count} invitations",
    today: "aujourd’hui",
  },
  onboarding: {
    businessRetail: "Détail",
    businessWholesale: "Grossiste",
    businessDropshipping: "Dropshipping",
    businessServices: "Services",
    businessOther: "Autre",
    channelWebsite: "Site web",
    channelWhatsapp: "WhatsApp / Téléphone",
    ordersUnder50: "Moins de 50",
    ordersOver1000: "Plus de 1000",
  },
  auth: {
    fillAllFields: "Veuillez remplir tous les champs",
    invalidEmail: "Adresse e-mail invalide",
    passwordMinLength: "Le mot de passe doit contenir au moins 8 caractères",
    passwordsMismatch: "Les mots de passe ne correspondent pas",
    storeAndWilayaRequired: "Veuillez saisir le nom de la boutique et choisir une wilaya",
    accountCreationFailed: "Échec de la création du compte",
    emailAlreadyUsed: "Cette adresse e-mail est déjà utilisée",
    networkError: "Erreur de connexion réseau",
    checkEmailTitle: "Vérifiez votre e-mail",
    confirmationEmailSent:
      "Nous avons envoyé un lien de confirmation à {email}. Veuillez confirmer votre compte avant de vous connecter.",
    createYourStore: "Créer votre boutique",
    completeInfoAfterLogin: "Vous compléterez les informations après la connexion",
    firstName: "Prénom",
    lastName: "Nom",
    confirmPassword: "Confirmer le mot de passe",
    selectCarriers: "Choisir les transporteurs (facultatif)",
    skipForNow: "Passer pour l'instant",
    creating: "Création...",
    enterEmailAndPassword: "Veuillez saisir votre e-mail et votre mot de passe",
    invalidCredentials: "E-mail ou mot de passe incorrect",
    confirmEmailFirst: "Veuillez d'abord confirmer votre e-mail",
    resendConfirmation: "Renvoyer l'e-mail de confirmation",
    confirmationResent: "E-mail de confirmation renvoyé. Vérifiez votre boîte de réception.",
    tooManyAttempts: "Trop de tentatives, réessayez plus tard",
    signInFailed: "Échec de la connexion",
    sessionNotConfirmed: "La session n'a pas pu être confirmée. Veuillez réessayer.",
    signingIn: "Connexion en cours...",
    brandTagline: "Plateforme de paiement à la livraison",
    backHome: "Retour à l’accueil",
    welcomeTitle: "Bon retour sur COD YOU",
    welcomeSubtitle:
      "Connectez-vous pour suivre vos commandes en paiement à la livraison, confirmer les expéditions et surveiller votre bénéfice net en dinars.",
    orEmail: "Ou connectez-vous par e-mail",
    rememberMe: "Se souvenir de moi sur cet appareil pendant 30 jours",
    signInToDashboard: "Se connecter au tableau de bord",
    noMerchantAccount: "Pas encore de compte marchand ?",
    createStoreFree: "Créez votre boutique gratuitement",
    secureConnection: "Connexion chiffrée et 100 % sécurisée",
    copyright: "COD YOU © 2026",
    asideBadge: "Plateforme e-commerce en paiement à la livraison",
    asideTitle: "Gestion complète de vos commandes, expéditions et profits quotidiens",
    asideSubtitle:
      "Rejoignez des milliers de marchands algériens qui s’appuient sur COD YOU pour réduire les retours et accélérer les encaissements.",
    asideIllustrationAlt:
      "Illustration 3D du tableau de bord COD YOU avec bouclier de sécurité et colis",
    valueFasterTitle: "Confirmation plus rapide",
    valueFasterDesc:
      "Répartition intelligente vers l’équipe d’appel et filtrage des fausses commandes.",
    valueWilayasTitle: "58 wilayas",
    valueWilayasDesc: "Connexion directe avec plus de 8 transporteurs algériens.",
    valueProfitsTitle: "Profits clairs",
    valueProfitsDesc: "Calcul instantané du bénéfice net après livraison et retour.",
  },
  landing: {
    badge: "Système de gestion COD pour marchands algériens",
    merchantSignIn: "Espace marchand",
    navWorkflow: "Comment fonctionne la plateforme",
    heroHowItWorks: "Comment ça marche",
    heroTitle: "Contrôlez vos commandes et profits depuis un seul tableau",
    heroSub:
      "Recevez les commandes de votre boutique, confirmez-les avec votre équipe, envoyez-les au livreur et suivez vos vrais profits en dinars algériens.",
    heroImageAlt: "Tableau de bord marchand pour gérer les commandes COD et les bénéfices",
    spotlightConfirmationBadge: "Confirmation plus rapide",
    spotlightConfirmationTitle: "Un centre de confirmation qui améliore la réception",
    spotlightConfirmationDesc:
      "Répartissez automatiquement les commandes à votre équipe d'appel et détectez les fausses commandes avant l'expédition.",
    spotlightFinanceBadge: "Transparence financière",
    spotlightFinanceTitle: "Votre bénéfice net en dinars, en temps réel",
    spotlightFinanceDesc:
      "Calculez automatiquement le produit, la livraison et les retours pour connaître votre vrai bénéfice chaque jour.",
    ctaStartFree: "Commencer gratuitement",
    statTracking: "Suivi en temps réel",
    statProfit: "Calcul automatique des profits",
    statWilayasPriced: "58 wilayas tarifées",
    featuresHeading: "Tout ce dont un marchand a besoin",
    featureOrdersTitle: "Gestion des commandes",
    featureOrdersDesc: "Suivi de la création à l'encaissement.",
    featureCallCenterTitle: "Centre d'appel",
    featureCallCenterDesc: "Votre équipe confirme rapidement.",
    featureFakeOrdersTitle: "Protection anti-fraude",
    featureFakeOrdersDesc: "Filtrage intelligent et moins de retours.",
    featureDeliveryTitle: "Intégration livreurs",
    featureDeliveryDesc: "Envoi au transporteur en un clic.",
    featureInventoryDesc: "Suivi du stock et alertes instantanées.",
    featureAnalyticsTitle: "Profits et analytics",
    featureAnalyticsDesc: "Vrais profits en dinars algériens.",
    featureStoreIntegrationTitle: "Intégration boutique",
    featureStoreIntegrationDesc: "Shopify, WooCommerce, API.",
    featureSmsWhatsappTitle: "SMS et WhatsApp",
    featureSmsWhatsappDesc: "Notifications automatiques.",
    featureTeamTitle: "Équipe et rôles",
    featureTeamDesc: "Accès multiples.",
    stepConnect: "Connectez votre boutique ou ajoutez des commandes",
    stepConfirm: "Confirmez et envoyez au livreur",
    stepTrack: "Suivez l'encaissement et les profits",
    carriersHeading: "Compatible avec vos livreurs",
    mapEyebrow: "Carte de couverture nationale • 58 wilayas",
    mapHeading: "Livraison fiable vers les 58 wilayas d'Algérie",
    mapSub:
      "Du nord au grand sud, COD YOU calcule automatiquement les frais de livraison pour chaque wilaya et commune, et relie vos commandes au transporteur le plus rapide disponible.",
    mapAriaLabel: "Carte 3D de l'Algérie couvrant les 58 wilayas",
    mapCalloutWilayas: "58 wilayas",
    mapCalloutWilayasSub: "Couverture nationale complète",
    mapCalloutMunicipalities: "1 541 communes",
    mapCalloutMunicipalitiesSub: "Tarification de livraison automatique et instantanée",
    mapCalloutDelivery: "Livraison à domicile et au bureau",
    mapCalloutDeliverySub: "Suivi en temps réel d'Alger à Tamanrasset",
    cityAlgiers: "Alger",
    cityOran: "Oran",
    cityConstantine: "Constantine",
    cityBechar: "Béchar",
    cityOuargla: "Ouargla",
    cityTindouf: "Tindouf",
    cityTamanrasset: "Tamanrasset",
    ctaBadge: "Couverture complète • 58 wilayas",
    ctaHeading: "Prêt à organiser vos expéditions et vos bénéfices ?",
    ctaBody:
      "Connectez votre boutique en quelques minutes et gérez confirmations, expéditions et règlements transporteurs depuis un seul endroit.",
    ctaButton: "Démarrer mon essai gratuit",
    ctaImageAlt: "Réseau de livraison COD YOU à travers 58 wilayas",
    pricingHeading: "Plans mensuels en DZD",
    pricePerMonth: "{amount} DA / mois",
    planStarterBullets: [
      "Jusqu'à 50 commandes / mois",
      "Suivi des commandes et calcul des profits",
      "Connexion à un seul transporteur",
    ],
    planProBullets: [
      "Jusqu'à 500 commandes / mois",
      "Toutes les fonctionnalités Starter",
      "Équipe de confirmation et intégration boutique",
    ],
    planBusinessBullets: [
      "Commandes illimitées",
      "Toutes les fonctionnalités Pro + permissions avancées",
      "Support prioritaire",
    ],
    faqHeading: "FAQ",
    faq1Q: "Puis-je utiliser sans boutique ?",
    faq1A: "Oui, ajout manuel des commandes.",
    faq2Q: "Supporte les livreurs algériens ?",
    faq2A: "Oui, la plupart.",
    faq3Q: "Commission sur ventes ?",
    faq3A: "Non, abonnement mensuel.",
    faq4Q: "Ajouter une équipe ?",
    faq4A: "Oui, avec rôles.",
    faq5Q: "Données sécurisées ?",
    faq5A: "Oui, isolation par marchand.",
    footerRights: "Tous droits réservés",
    footerCopyright: "Tous droits réservés © 2026 COD YOU",
    metaTitle: "COD YOU | Gestionnaire COD pour les marchands algériens",
    metaDescription:
      "COD YOU : une plateforme algérienne pour gérer les commandes en contre-remboursement, confirmer les commandes, se connecter aux transporteurs et calculer les profits.",
  },
  plans: {
    starterOrderLimit: "Jusqu'à 50 commandes/mois",
    starterFeatures: ["Suivi des commandes", "Confirmation manuelle", "Assistance par e-mail"],
    proOrderLimit: "Jusqu'à 500 commandes/mois",
    proFeatures: [
      "Toutes les fonctionnalités Starter",
      "Intégration des transporteurs",
      "Statistiques des profits",
      "Équipe de confirmation",
    ],
    businessOrderLimit: "Commandes illimitées",
    businessFeatures: [
      "Toutes les fonctionnalités Pro",
      "API et webhooks",
      "Permissions avancées",
      "Assistance prioritaire",
    ],
  },
  signup: {
    stepAccount: "Compte",
    stepStore: "Boutique",
    stepWilaya: "Wilaya",
    stepCarriers: "Transporteurs",
    stepLaunch: "Lancement",
    progressAria: "Étapes de création de la boutique",
    haveAccount: "Vous avez déjà un compte ?",
    signIn: "Se connecter",
    google: "Inscription rapide avec Google",
    orPersonal: "ou avec vos informations personnelles",
    fullName: "Nom complet",
    phone: "Numéro de téléphone (Algérie)",
    nameRequired: "Veuillez saisir votre nom complet",
    nextStore: "Suivant : informations de la boutique",
    step1Eyebrow: "Étape 1 sur 5 • Compte personnel",
    step1Title: "Créez votre compte marchand et vendez en quelques minutes",
    step1Desc:
      "Inscrivez-vous avec Google ou par e-mail pour configurer votre boutique et connecter les transporteurs algériens.",
    step2Eyebrow: "Étape 2 sur 5 • Identité de la boutique",
    step2Title: "Parlez-nous de votre boutique en ligne",
    step2Desc:
      "Le nom et le lien de votre boutique apparaîtront sur les bordereaux d'expédition et la page de confirmation de commande de vos clients.",
    storeLogo: "Logo de la boutique",
    storeLogoHint: "PNG, JPG ou SVG · affiché sur la page de commande et la facture",
    uploadLogo: "Téléverser le logo",
    storeDomain: "Lien de la boutique sur COD YOU",
    domainInvalid: "Saisissez un lien de boutique valide (lettres, chiffres et tirets uniquement).",
    domainSuggestions: "Suggestions disponibles :",
    productCategory: "Secteur de produits",
    categoryElectronics: "Électronique",
    categoryFashion: "Mode",
    categoryBeauty: "Beauté",
    categoryHome: "Maison",
    previous: "Précédent",
    nextWilaya: "Suivant : wilaya et point de retrait",
    step3Eyebrow: "Étape 3 sur 5 • Point de départ",
    step3Title: "Choisissez la wilaya et l'adresse de retrait des colis",
    step3Desc:
      "Nous utilisons cette adresse pour calculer les frais de livraison dans les 58 wilayas et planifier le passage des livreurs.",
    wilaya: "Wilaya",
    municipality: "Commune",
    pickupAddress: "Adresse de l'entrepôt ou point de retrait (Pickup)",
    morningWindow: "Matinée",
    eveningWindow: "Après-midi",
    nextCarriers: "Suivant : choix des transporteurs",
    step4Eyebrow: "Étape 4 sur 5 • Transporteurs et retrait",
    step4Title: "Choisissez les transporteurs et le mode de retrait (Pickup)",
    pickupWarehouse: "Retrait à l'entrepôt",
    pickupOffice: "Dépôt au bureau",
    nextLaunch: "Suivant : révision et lancement",
    step5Eyebrow: "Étape 5 sur 5 • Prêt à démarrer",
    step5Title: "Votre boutique est prête à recevoir des commandes en paiement à la livraison !",
    step5Desc:
      "Votre tableau de bord est prêt, et les transporteurs sélectionnés sont connectés avec la planification du retrait depuis votre entrepôt.",
    savedForLater:
      "Les informations de votre boutique sont enregistrées et seront préremplies après confirmation de votre e-mail.",
    summaryPickup: "Lieu de retrait (Pickup)",
    summaryCarriers: "Transporteurs activés",
    summaryNoCarriers: "Aucun transporteur sélectionné",
    summaryConfirmation: "Confirmation des commandes",
    confirmationEnabled: "Activée · confirmation téléphonique intelligente",
    editCarriers: "Modifier les transporteurs",
    launch: "Lancer la boutique et accéder au tableau de bord",
    launching: "Lancement de la boutique...",
    securityFooter: "Connexion API sécurisée avec tous les transporteurs",
    valueFastTitle: "Configuration rapide",
    valueFastDesc: "5 étapes sans complication.",
    valuePickupTitle: "Retrait à domicile",
    valuePickupDesc: "Yalidine, ZR et autres.",
    valueFreeTitle: "Essai gratuit",
    valueFreeDesc: "Sans carte bancaire.",
    aside1Pill: "Étape 1 : création du compte marchand",
    aside1Title: "Un compte unique pour gérer vos ventes et vos expéditions",
    aside1Desc:
      "Commencez par une inscription rapide et gratuite, puis personnalisez votre boutique et vos transporteurs en moins de deux minutes.",
    aside2Pill: "Étape 2 : identité de la boutique",
    aside2Title: "Personnalisez votre boutique et vos pages de paiement à la livraison",
    aside2Desc:
      "Le nom et le lien de votre boutique inspirent confiance à l'acheteur algérien à chaque commande.",
    aside3Pill: "Étape 3 : wilaya et point de départ",
    aside3Title: "Une couverture complète dans les 58 wilayas algériennes",
    aside3Desc:
      "Définir votre entrepôt garantit une tarification précise et une planification immédiate du passage des livreurs.",
    aside4Pill: "Étape 4 : transporteurs et retrait",
    aside4Title: "Connectez vos comptes aux meilleurs transporteurs",
    aside4Desc:
      "Générez les bordereaux en un clic et profitez du retrait gratuit depuis votre entrepôt.",
    aside5Pill: "Étape 5 : lancement de la boutique",
    aside5Title: "Tout est prêt pour votre première commande !",
    aside5Desc:
      "Accédez au tableau de bord pour suivre les confirmations, les expéditions et votre bénéfice net en dinars.",
    illus1Alt: "Illustration du compte marchand",
    illus2Alt: "Illustration de la boutique en ligne",
    illus3Alt: "Illustration de la wilaya et du point de retrait",
    illus4Alt: "Illustration des transporteurs et du retrait",
    illus5Alt: "Illustration du lancement de la boutique",
    carrierYalidineDesc: "58 wilayas · retrait gratuit",
    carrierZrDesc: "Bordereau en un clic · suivi instantané",
    carrierDhdDesc: "Livraison rapide à domicile",
    carrierNoestDesc: "Synchronisation automatique des statuts",
    carrierMaystroDesc: "Tarification automatique par wilaya",
    carrierEcotrackDesc: "Connexion API directe",
    carrierGuepexDesc: "Encaissement rapide",
    carrierProcolisDesc: "Gestion professionnelle des colis",
    logoPreviewAlt: "Logo de la boutique",
  },
} satisfies DeepPartial<TranslationBundle>;

const enExtras = {
  common: {
    genericError: "Something went wrong, please try again",
    errorOccurred: "An error occurred",
    retry: "Retry",
    dashboardLoadError: "Could not load dashboard data. Check your connection and try again.",
    or: "or",
  },
  integrations: {
    copied: "Copied",
    keyRevoked: "Key revoked",
    createKeyTitle: "Create API key",
    designTitle: "Integrations",
    designSubtitle:
      "Connect your store to ad tracking tools, data spreadsheets, customer alerts and payment gateways.",
    designCtaGoogleSheets: "Setup",
    designCtaMetaPixel: "Setup",
    designCtaAirtable: "Connect & import",
    designCtaShopify: "Setup",
    designCtaTiktok: "Connect account",
    designCtaSnapchat: "Connect account",
    designCtaGoogleAds: "Connect account",
    designCtaWhatsapp: "Connect account",
    designCtaTelegram: "Connect account",
    designCtaWooCommerce: "Connect account",
    designCtaZapier: "Connect account",
    designCtaChargily: "Connect account",
    designHeroBadge: "Smart integration hub for merchants",
    designHeroTitle: "Full automation of your store across 12 trusted apps",
    designHeroDesc:
      "Sync orders from stores and spreadsheets, send confirmed purchase events to ad platforms, and activate WhatsApp and Telegram alerts automatically without code.",
    designStatApps: "12 apps",
    designStatAppsDesc: "Ready to connect instantly",
    designStatSync: "24/7 sync",
    designStatSyncDesc: "Instant order updates",
    designStatNoCode: "No code",
    designStatNoCodeDesc: "Setup in 3 steps",
    designGridTitle: "Available apps and platforms",
    designGridCount: "12 apps available to connect",
    designStep1Title: "1. Choose the app",
    designStep1Desc: "Browse 12 tailored integrations for your store",
    designStep2Title: "2. Paste the connection key",
    designStep2Desc: "Follow the illustrated guide in each screen",
    designStep3Title: "3. Automatic sync",
    designStep3Desc: "Orders and events move instantly",
    appGoogleSheets: "Google Sheets",
    appGoogleSheetsDesc: "Instant sync of confirmed orders",
    appMetaPixel: "Meta Pixel & CAPI",
    appMetaPixelDesc: "Send Purchase on effective delivery",
    appAirtable: "Airtable",
    appAirtableDesc: "Import orders, customers and sync them",
    appShopify: "YouCan / Shopify",
    appShopifyDesc: "Automatic order sync",
    appTiktok: "TikTok Events API",
    appTiktokDesc: "Track conversions server-side for TikTok ads",
    appSnapchat: "Snapchat CAPI",
    appSnapchatDesc: "Send confirmed purchase events to Snapchat",
    appGoogleAds: "Google Ads",
    appGoogleAdsDesc: "Optimized conversions on effective delivery",
    appWhatsapp: "WhatsApp Business",
    appWhatsappDesc: "Automatic order confirmation and shipment alerts",
    appTelegram: "Telegram Bot",
    appTelegramDesc: "Instant alerts for new orders and returns",
    appWooCommerce: "WooCommerce",
    appWooCommerceDesc: "Pull WooCommerce orders automatically",
    appZapier: "Zapier & Webhooks",
    appZapierDesc: "Custom automation and integrations with thousands of apps",
    appChargily: "Chargily Pay",
    appChargilyDesc: "Advance payment via BaridiMob and Golden Money",
  },
  settings: {
    subtitleWithStore: "Customize {store}'s data and confirmation & shipping preferences",
    notifications: "Notifications",
    defaultWilayaValue: "16 - Alger",
    pauseStoreDescription: "Order intake will be paused.",
  },
  inventory: {
    productsCount: "{count} products",
    lowProductsCount: "{count} products",
    searchAriaLabel: "Search inventory",
    pieces: "pcs",
    signedChange: "Change (+/-)",
  },
  expenses: {
    invalidAmount: "Invalid amount",
    added: "Added",
    adsTab: "Ads",
    categoryGeneral: "General",
    categoryRent: "Rent",
    categorySalaries: "Salaries",
    categoryShipping: "Shipping",
    categoryOther: "Other",
  },
  team: {
    initialFallback: "M",
    ownerName: "Owner",
    manager: "Manager",
    confirmationsCount: "{count} confirmations",
    membersCount: "{count} members",
    activeAgentsCount: "{count} agents",
    oneInvite: "One invite",
    invitesCount: "{count} invites",
    today: "today",
  },
  onboarding: {
    businessRetail: "Retail",
    businessWholesale: "Wholesale",
    businessDropshipping: "Dropshipping",
    businessServices: "Services",
    businessOther: "Other",
    channelWebsite: "Website",
    channelWhatsapp: "WhatsApp / Phone",
    ordersUnder50: "Under 50",
    ordersOver1000: "Over 1000",
  },
  auth: {
    fillAllFields: "Please fill in all fields",
    invalidEmail: "Invalid email address",
    passwordMinLength: "Password must be at least 8 characters",
    passwordsMismatch: "Passwords do not match",
    storeAndWilayaRequired: "Please enter a store name and select a wilaya",
    accountCreationFailed: "Failed to create account",
    emailAlreadyUsed: "This email is already in use",
    networkError: "Network connection error",
    checkEmailTitle: "Check your email",
    confirmationEmailSent:
      "We sent a confirmation link to {email}. Please confirm your account before signing in.",
    createYourStore: "Create your store",
    completeInfoAfterLogin: "You'll complete the rest after signing in",
    firstName: "First name",
    lastName: "Last name",
    confirmPassword: "Confirm password",
    selectCarriers: "Select carriers (optional)",
    skipForNow: "Skip for now",
    creating: "Creating...",
    enterEmailAndPassword: "Please enter your email and password",
    invalidCredentials: "Incorrect email or password",
    confirmEmailFirst: "Please confirm your email first",
    resendConfirmation: "Resend confirmation email",
    confirmationResent: "Confirmation email sent again. Check your inbox.",
    tooManyAttempts: "Too many attempts, try again later",
    signInFailed: "Sign in failed",
    sessionNotConfirmed: "The session could not be confirmed. Please try again.",
    signingIn: "Signing in...",
    brandTagline: "Cash on delivery platform",
    backHome: "Back to home",
    welcomeTitle: "Welcome back to COD YOU",
    welcomeSubtitle:
      "Sign in to track cash-on-delivery orders, confirm shipments, and monitor your net profit in dinars.",
    orEmail: "Or sign in with email",
    rememberMe: "Remember me on this device for 30 days",
    signInToDashboard: "Sign in to dashboard",
    noMerchantAccount: "Don't have a merchant account yet?",
    createStoreFree: "Create your store for free",
    secureConnection: "100% encrypted and secure connection",
    copyright: "COD YOU © 2026",
    asideBadge: "Cash-on-delivery e-commerce platform",
    asideTitle: "Complete management of your orders, shipments, and daily profits",
    asideSubtitle:
      "Join thousands of Algerian merchants who rely on COD YOU to reduce returns and speed up collections.",
    asideIllustrationAlt:
      "3D illustration of the COD YOU dashboard with security shield and parcels",
    valueFasterTitle: "Faster confirmation",
    valueFasterDesc: "Smart routing to your call team and filtering of fake orders.",
    valueWilayasTitle: "58 wilayas",
    valueWilayasDesc: "Direct connection with more than 8 Algerian carriers.",
    valueProfitsTitle: "Clear profits",
    valueProfitsDesc: "Instant net profit calculation after delivery and returns.",
  },
  landing: {
    badge: "COD management system for Algerian merchants",
    merchantSignIn: "Merchant login",
    navWorkflow: "How the platform works",
    heroHowItWorks: "How it works",
    heroTitle: "Control your orders and profits from one dashboard",
    heroSub:
      "Receive orders from your store, confirm them with your team, send to a carrier, and track real profits in Algerian dinars.",
    heroImageAlt: "Merchant dashboard for managing COD orders and profits",
    spotlightConfirmationBadge: "Faster confirmation",
    spotlightConfirmationTitle: "A confirmation center that lifts delivery rates",
    spotlightConfirmationDesc:
      "Route orders automatically to your call team and catch fake orders before shipping.",
    spotlightFinanceBadge: "Financial clarity",
    spotlightFinanceTitle: "Your net profit in dinars, in real time",
    spotlightFinanceDesc:
      "Automatically calculate product, delivery, and return costs to see your true profit every day.",
    ctaStartFree: "Start free",
    statTracking: "Real-time order tracking",
    statProfit: "Automatic profit calculation",
    statWilayasPriced: "58 wilayas priced",
    featuresHeading: "Everything a merchant needs",
    featureOrdersTitle: "Order management",
    featureOrdersDesc: "Track from creation to collection.",
    featureCallCenterTitle: "Call center",
    featureCallCenterDesc: "Team confirms quickly.",
    featureFakeOrdersTitle: "Fake order protection",
    featureFakeOrdersDesc: "Smart filtering and fewer returns.",
    featureDeliveryTitle: "Carrier integration",
    featureDeliveryDesc: "Send to the carrier with one click.",
    featureInventoryDesc: "Stock tracking and instant alerts.",
    featureAnalyticsTitle: "Profits and analytics",
    featureAnalyticsDesc: "Real profits in Algerian dinars.",
    featureStoreIntegrationTitle: "Store integration",
    featureStoreIntegrationDesc: "Shopify, WooCommerce, API.",
    featureSmsWhatsappTitle: "SMS and WhatsApp",
    featureSmsWhatsappDesc: "Automatic notifications.",
    featureTeamTitle: "Team and roles",
    featureTeamDesc: "Multiple permissions.",
    stepConnect: "Connect your store or add orders",
    stepConfirm: "Confirm and send to carrier",
    stepTrack: "Track collection and profits",
    carriersHeading: "Works with your carriers",
    mapEyebrow: "National coverage map • 58 wilayas",
    mapHeading: "Reliable delivery to all 58 Algerian wilayas",
    mapSub:
      "From the north to the far south, COD YOU automatically calculates shipping rates for every wilaya and municipality, and connects your orders to the fastest available carrier.",
    mapAriaLabel: "3D map of Algeria covering all 58 wilayas",
    mapCalloutWilayas: "58 wilayas",
    mapCalloutWilayasSub: "Full nationwide coverage",
    mapCalloutMunicipalities: "1,541 municipalities",
    mapCalloutMunicipalitiesSub: "Automatic, instant shipping rates",
    mapCalloutDelivery: "Home and office delivery",
    mapCalloutDeliverySub: "Real-time tracking from Algiers to Tamanrasset",
    cityAlgiers: "Algiers",
    cityOran: "Oran",
    cityConstantine: "Constantine",
    cityBechar: "Bechar",
    cityOuargla: "Ouargla",
    cityTindouf: "Tindouf",
    cityTamanrasset: "Tamanrasset",
    ctaBadge: "Full coverage • 58 wilayas",
    ctaHeading: "Ready to organize your shipments and profits?",
    ctaBody:
      "Connect your store in minutes and manage confirmations, shipping, and carrier settlements from one place.",
    ctaButton: "Start your free trial",
    ctaImageAlt: "COD YOU delivery network across 58 wilayas",
    pricingHeading: "Monthly plans in DZD",
    pricePerMonth: "{amount} DA / month",
    planStarterBullets: [
      "Up to 50 orders / month",
      "Order tracking and profit calculation",
      "One carrier integration",
    ],
    planProBullets: [
      "Up to 500 orders / month",
      "All Starter features",
      "Confirmation team and store integrations",
    ],
    planBusinessBullets: [
      "Unlimited orders",
      "All Pro features + advanced permissions",
      "Priority technical support",
    ],
    faqHeading: "FAQ",
    faq1Q: "Can I use without a store?",
    faq1A: "Yes, add orders manually.",
    faq2Q: "Supports Algerian carriers?",
    faq2A: "Yes, most of them.",
    faq3Q: "Commission on sales?",
    faq3A: "No, monthly subscription.",
    faq4Q: "Add a team?",
    faq4A: "Yes, with roles.",
    faq5Q: "Data secure?",
    faq5A: "Yes, per-merchant isolation.",
    footerRights: "All rights reserved",
    footerCopyright: "© 2026 COD YOU. All rights reserved.",
    metaTitle: "COD YOU | Cash on delivery manager for Algerian merchants",
    metaDescription:
      "COD YOU: an Algerian platform for managing cash-on-delivery orders, confirming orders, integrating carriers, and calculating profits.",
  },
  plans: {
    starterOrderLimit: "Up to 50 orders/month",
    starterFeatures: ["Order tracking", "Manual confirmation", "Email support"],
    proOrderLimit: "Up to 500 orders/month",
    proFeatures: [
      "All Starter features",
      "Carrier integrations",
      "Profit analytics",
      "Confirmation team",
    ],
    businessOrderLimit: "Unlimited orders",
    businessFeatures: [
      "All Pro features",
      "API and webhooks",
      "Advanced permissions",
      "Priority support",
    ],
  },
  signup: {
    stepAccount: "Account",
    stepStore: "Store",
    stepWilaya: "Wilaya",
    stepCarriers: "Carriers",
    stepLaunch: "Launch",
    progressAria: "Store setup steps",
    haveAccount: "Already have an account?",
    signIn: "Sign in",
    google: "Quick sign-up with Google",
    orPersonal: "or use your personal details",
    fullName: "Full name",
    phone: "Phone number (Algeria)",
    nameRequired: "Please enter your full name",
    nextStore: "Next: store details",
    step1Eyebrow: "Step 1 of 5 • Personal account",
    step1Title: "Create your merchant account and start selling in minutes",
    step1Desc:
      "Sign up with Google or email to set up your store and connect Algerian delivery companies.",
    step2Eyebrow: "Step 2 of 5 • Store identity",
    step2Title: "Tell us about your online store",
    step2Desc:
      "Your store name and link will appear on shipping labels and your customers' order confirmation page.",
    storeLogo: "Store logo",
    storeLogoHint: "PNG, JPG or SVG · shown on the order page and invoice",
    uploadLogo: "Upload logo",
    storeDomain: "Store link on COD YOU",
    domainInvalid: "Enter a valid store link (letters, numbers, and hyphens only).",
    domainSuggestions: "Available suggestions:",
    productCategory: "Product category",
    categoryElectronics: "Electronics",
    categoryFashion: "Fashion",
    categoryBeauty: "Beauty",
    categoryHome: "Home",
    previous: "Previous",
    nextWilaya: "Next: wilaya and pickup point",
    step3Eyebrow: "Step 3 of 5 • Starting location",
    step3Title: "Set your wilaya and parcel pickup address",
    step3Desc:
      "We use this address to calculate delivery pricing across 58 wilayas and schedule courier pickups.",
    wilaya: "Wilaya",
    municipality: "Municipality",
    pickupAddress: "Warehouse or pickup address (Pickup)",
    morningWindow: "Morning slot",
    eveningWindow: "Evening slot",
    nextCarriers: "Next: choose carriers",
    step4Eyebrow: "Step 4 of 5 • Carriers and pickup",
    step4Title: "Choose your carriers and pickup method",
    pickupWarehouse: "Warehouse pickup",
    pickupOffice: "Drop off at office",
    nextLaunch: "Next: review and launch",
    step5Eyebrow: "Step 5 of 5 • Ready to launch",
    step5Title: "Your store is ready for cash-on-delivery orders!",
    step5Desc:
      "Your dashboard is ready, and the selected carriers are connected with pickup scheduling from your warehouse.",
    savedForLater:
      "Your store details are saved and will be prefilled after you confirm your email.",
    summaryPickup: "Pickup location",
    summaryCarriers: "Enabled carriers",
    summaryNoCarriers: "No carriers selected yet",
    summaryConfirmation: "Order confirmation",
    confirmationEnabled: "Enabled · smart phone confirmation",
    editCarriers: "Edit carriers",
    launch: "Launch store and open dashboard",
    launching: "Launching your store...",
    securityFooter: "Secure API connection with all carriers",
    valueFastTitle: "Quick setup",
    valueFastDesc: "5 steps without the hassle.",
    valuePickupTitle: "Doorstep pickup",
    valuePickupDesc: "Yalidine, ZR and more.",
    valueFreeTitle: "Free trial",
    valueFreeDesc: "No bank card required.",
    aside1Pill: "Step 1: create your merchant account",
    aside1Title: "One account to manage your sales and shipments",
    aside1Desc:
      "Start with a quick, free sign-up, then customize your store and carriers in under two minutes.",
    aside2Pill: "Step 2: store identity",
    aside2Title: "Customize your store and cash-on-delivery pages",
    aside2Desc: "Your store name and link build trust with Algerian buyers on every order.",
    aside3Pill: "Step 3: wilaya and starting point",
    aside3Title: "Full coverage across 58 Algerian wilayas",
    aside3Desc:
      "Setting your warehouse ensures accurate pricing and instant scheduling for courier pickups.",
    aside4Pill: "Step 4: carriers and pickup",
    aside4Title: "Connect your accounts with top carriers",
    aside4Desc: "Generate labels in one click and enjoy free pickup from your warehouse.",
    aside5Pill: "Step 5: launch your store",
    aside5Title: "Everything is ready for your first order!",
    aside5Desc:
      "Head to your dashboard to follow confirmations, shipments and your net profit in dinars.",
    illus1Alt: "Illustration of a merchant account",
    illus2Alt: "Illustration of an online store",
    illus3Alt: "Illustration of a wilaya and pickup point",
    illus4Alt: "Illustration of carriers and pickup",
    illus5Alt: "Illustration of launching a store",
    carrierYalidineDesc: "58 wilayas · free pickup",
    carrierZrDesc: "One-click label · instant tracking",
    carrierDhdDesc: "Fast home delivery",
    carrierNoestDesc: "Automatic status sync",
    carrierMaystroDesc: "Automatic wilaya pricing",
    carrierEcotrackDesc: "Direct API connection",
    carrierGuepexDesc: "Fast cash collection",
    carrierProcolisDesc: "Professional parcel management",
    logoPreviewAlt: "Store logo",
  },
} satisfies DeepPartial<TranslationBundle>;

function mergeBundle(
  base: Record<string, unknown>,
  extras: DeepPartial<TranslationBundle>,
): TranslationBundle {
  const merged: Record<string, unknown> = { ...base };
  for (const [section, value] of Object.entries(extras)) {
    const baseSection = base[section];
    if (
      baseSection &&
      value &&
      typeof baseSection === "object" &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      merged[section] = {
        ...(baseSection as Record<string, unknown>),
        ...(value as Record<string, unknown>),
      };
    } else {
      merged[section] = value;
    }
  }
  return merged as unknown as TranslationBundle;
}

const ar = mergeBundle(arBase, arExtras);
const fr = mergeBundle(frBase, frExtras);
const en = mergeBundle(enBase, enExtras);

export const TRANSLATIONS: Record<Lang, TranslationBundle> = { ar, fr, en };

export const LANGUAGE_STORAGE_KEY = "coddz_lang";

export function getStoredLang(): Lang {
  if (typeof window === "undefined") return "ar";
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return stored === "ar" || stored === "fr" || stored === "en" ? stored : "ar";
  } catch {
    // Storage can be unavailable in private or sandboxed contexts.
    return "ar";
  }
}

export function getStoredT(): TranslationBundle {
  return TRANSLATIONS[getStoredLang()];
}
