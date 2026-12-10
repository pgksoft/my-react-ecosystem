import { useEffect, useRef } from 'react';
import type { TEntitySearchParamsInLocalStorageOptions } from '../../../../app-hook-helpers/entity-search-params-in-local-storage.hook';
import type { TModalCommandDirect } from '../../types/t-modal-command-direct-description';
import type { TGetParameters } from '../../../../../_hooks/get-parameter.hooks/get-parameters-type/t-get-parameters';
import { useNavigate } from 'react-router-dom';
import useAppDispatch from '../../../../../store/use-app-dispatch';
import useEntitySearchParamsInLocalStorage from '../../../../app-hook-helpers/entity-search-params-in-local-storage.hook';
import useGetPathAndQuery from '../../../../../_hooks/get-parameter.hooks/get-path-and-query.hook';
import { omitKeys } from '../../../../app-helpers/omit-keys';
import buildQueryString from '../../../../../_hooks/get-parameter.hooks/helpers/build-query-string';
import { setMutationEntity } from '../../../../../redux-toolkit/mutation-entities/mutation-entities-slice';

type TUseEntityListSearchAllOffOptions = TModalCommandDirect & {
  kindGetParams: TEntitySearchParamsInLocalStorageOptions['kindGetParams'];
  entitySearchParamKeys: string[];
};

export const useEntityListSearchAllOff = (
  options: TUseEntityListSearchAllOffOptions
): void => {
  const {
    entityNameKey,
    entityPlacement = 'page',
    kindGetParams = 'search',
    entitySearchParamKeys,
    onExecutionComplete
  } = options;

  const isMounted = useRef(false);
  const targetQueryRef = useRef<TGetParameters>({});

  const navigate = useNavigate();
  const appDispatch = useAppDispatch();
  const { removeAllSearchParams } = useEntitySearchParamsInLocalStorage({
    entityNameKey,
    entityPlacement,
    kindGetParams
  });

  const { pathname, query } = useGetPathAndQuery();

  useEffect(() => {
    if (isMounted.current) return;
    targetQueryRef.current = omitKeys(query, entitySearchParamKeys);
    const url = buildQueryString(pathname, targetQueryRef.current);
    removeAllSearchParams();
    navigate(url);
    isMounted.current = true;
  }, [entitySearchParamKeys, navigate, pathname, query, removeAllSearchParams]);

  useEffect(() => {
    if (!isMounted.current) return;

    const currentUrlString = buildQueryString(pathname, query);
    const targetUrlString = buildQueryString(pathname, targetQueryRef.current);

    if (currentUrlString === targetUrlString) {
      appDispatch(setMutationEntity([entityNameKey, 'yes']));
      onExecutionComplete();
    }
  }, [appDispatch, entityNameKey, onExecutionComplete, pathname, query]);
};
