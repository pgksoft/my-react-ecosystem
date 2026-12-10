import type TEntityNameKeys from '../../../app-infrastructure/api-platform/app-entities/app-entities-types/t-entity-key-names';
import { productCategorySortParamKeyList } from '../product-category-dic/const/product-category-table-schema';
import { productSortParamKeyList } from '../product-dic/const/product-table-schema';
import { productsInShopsSortParamKeyList } from '../products-in-stores/const/products-in-stores-table-schema';
import { shopSortParamKeyList } from '../shops/const/shop-table-schema';

type TEntitySortParamKeyListMap = Record<TEntityNameKeys, readonly string[]>;

export const ENTITY_SORT_PARAM_KEY_LIST_MAP = {
  productCategoryDic: productCategorySortParamKeyList,
  shop: shopSortParamKeyList,
  productDic: productSortParamKeyList,
  shopProduct: productsInShopsSortParamKeyList,
  contact: [],
  simpleNewsletterSignUp: [],
  todo: []
} as const satisfies TEntitySortParamKeyListMap;
