import type TEntityNameKeys from '../../../app-infrastructure/api-platform/app-entities/app-entities-types/t-entity-key-names';
import { productCategorySearchParamKeyList } from '../product-category-dic/const/product-category-table-schema';
import { productSearchParamKeyList } from '../product-dic/const/product-table-schema';
import { productsInShopsSearchParamKeyList } from '../products-in-stores/const/products-in-stores-table-schema';
import { shopSearchParamKeyList } from '../shops/const/shop-table-schema';

type TEntitySearchParamKeyListMap = Record<TEntityNameKeys, readonly string[]>;

export const ENTITY_SEARCH_PARAM_KEY_LIST_MAP = {
  productCategoryDic: productCategorySearchParamKeyList,
  shop: shopSearchParamKeyList,
  productDic: productSearchParamKeyList,
  shopProduct: productsInShopsSearchParamKeyList,
  contact: [],
  todo: [],
  simpleNewsletterSignUp: []
} as const satisfies TEntitySearchParamKeyListMap;
