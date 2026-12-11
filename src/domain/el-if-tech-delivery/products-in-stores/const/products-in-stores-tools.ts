import apiEntityUrl from '../../../../app-infrastructure/api-platform/app-entities/const/api-entity-url';
import { TITLES_OF_APP } from '../../../../app-infrastructure/app-const/titles-of-app';
import type { TEntityToolList } from '../../../../app-infrastructure/entity-tools';
import { EntityListFilterAllOff } from '../../../../app-infrastructure/entity-tools/support-modal-commands/direct-command-components/entity-list-filter-all-off';
import { EntityListRefresh } from '../../../../app-infrastructure/entity-tools/support-modal-commands/direct-command-components/entity-list-refresh';
import { EntityListSortAllOff } from '../../../../app-infrastructure/entity-tools/support-modal-commands/direct-command-components/entity-list-sort-all-off';
import {
  LIST_DIALOG_CREATE_ROUTES,
  LIST_DIALOG_DETAIL_ROUTES,
  LIST_DIALOG_REMOVE_ROUTES
} from '../../../../app-infrastructure/get-parameter-popups';
import { ProductInStoresReloadImage } from '../model/modal-commands/product-in-stores-reload-images';
import { TITLES_DELIVERY_PRODUCTS_IN_STORES } from './titles';

const PRODUCTS_IN_STORES_TOOLS = {
  'direct-refresh': {
    toolType: 'entity-direct-command',
    description: {
      Component: EntityListRefresh,
      title: TITLES_DELIVERY_PRODUCTS_IN_STORES.refresh,
      activationMethod: 'not-selected'
    }
  },
  create: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_CREATE_ROUTES.shopProduct,
    title: TITLES_DELIVERY_PRODUCTS_IN_STORES.create
  },
  update: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_DETAIL_ROUTES.shopProduct,
    title: TITLES_DELIVERY_PRODUCTS_IN_STORES.update
  },
  remove: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_REMOVE_ROUTES.shopProduct,
    title: TITLES_DELIVERY_PRODUCTS_IN_STORES.remove
  },
  'direct-filter-all-off': {
    toolType: 'entity-direct-command',
    description: {
      Component: EntityListFilterAllOff,
      title: TITLES_OF_APP.filterAllOff,
      activationMethod: 'not-selected'
    }
  },
  'direct-sort-all-off': {
    toolType: 'entity-direct-command',
    description: {
      Component: EntityListSortAllOff,
      title: TITLES_OF_APP.sortAllOff,
      activationMethod: 'not-selected'
    }
  },
  reloadImage: {
    toolType: 'entity-modal-command-dialog',
    description: {
      Component: ProductInStoresReloadImage,
      activationMethod: 'one-item',
      apiUrl: apiEntityUrl.shopProduct,
      title: TITLES_DELIVERY_PRODUCTS_IN_STORES.reloadImage,
      titleSuccess: TITLES_DELIVERY_PRODUCTS_IN_STORES.reloadImageSuccess,
      commandConfirmTitle:
        TITLES_DELIVERY_PRODUCTS_IN_STORES.confirmReloadImage,
      entityDialogsFieldsKey: 'ShopProductCommandReloadImage',
      fullWidth: true,
      maxWidth: 'md'
    }
  }
} as const satisfies TEntityToolList;

export default PRODUCTS_IN_STORES_TOOLS;
