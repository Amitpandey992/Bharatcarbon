/* eslint-disable no-console */
export const navPermission = {
  ca: [
    'dashboard',
    'metrics',
    'configurator',
    'org',
    'valueChainMng',
    'orgFlow',
    'processFlow',
    'organizationManager',
    // 'orgManager',
    // 'facilityAndOwnerShip',
    // 'supplierInfo',
    'infraProfile',
    'assetManagement',
    'investments',
    'product',
    'userManagement',
    'dataManagement',
    'OCR',
    'netZero',
    'generalized',
    'utilities',
    'supplyChain',
    'travel',
    'capitalGoods',
    'otherActivities',
    'asset',
    'products',
    // 'comms',
    'activityLog',
    'logout'
  ],
  esg: [
    'configurator',
    'org',
    'userManagement',
    'ESG',
    'activityLog',
    'logout'
  ],
  strategy: [
    'dashboard',
    'metrics',
    'configurator',
    'org',
    'valueChainMng',
    'orgFlow',
    'processFlow',
    'userManagement',
    'dataManagement',
    'OCR',
    'organizationManager',
    // 'orgManager',
    // 'facilityAndOwnerShip',
    // 'supplierInfo',
    'infraProfile',
    'assetManagement',
    'investments',
    'product',
    'netZero',
    'generalized',
    'utilities',
    'supplyChain',
    'travel',
    'capitalGoods',
    'otherActivities',
    'asset',
    'products',
    'strategy',
    'activityLog',
    'logout'
  ]
};

export const hideNav = (product: string, route: string): boolean => {
  switch (product) {
    case 'ca':
    case 'esg':
    case 'strategy':
      return navPermission[product].includes(route);
    default:
      return false;
  }
};

export const sideNavMapping = (array: any[], product: string): any[] => {
  return array
    .filter((item) => hideNav(product, item.key)) // Filter out items where `hidden` would be true
    .map((item) => {
      if (item.children && item.children.length > 0) {
        return {
          ...item,
          children: sideNavMapping(item.children, product)
        };
      }

      return item;
    });
};
