/* eslint-disable no-console */

export const isNavDisabled: (permission: any) => any = (permission) => {
  for (const key in permission) {
    if (typeof permission[key] === 'object') {
      if (!isNavDisabled(permission[key])) {
        return false;
      }
    } else {
      if (permission[key] === true) {
        return false;
      }
    }
  }

  return true;
};
