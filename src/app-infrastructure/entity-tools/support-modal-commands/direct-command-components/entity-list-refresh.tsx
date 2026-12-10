import { useEffect, type FC } from 'react';
import type { TModalCommandDirect } from '../types/t-modal-command-direct-description';
import useAppDispatch from '../../../../store/use-app-dispatch';
import { setMutationEntity } from '../../../../redux-toolkit/mutation-entities/mutation-entities-slice';

export const EntityListRefresh: FC<TModalCommandDirect> = (props) => {
  const { entityNameKey, onExecutionComplete } = props;

  const appDispatch = useAppDispatch();

  useEffect(() => {
    appDispatch(setMutationEntity([entityNameKey, 'yes']));
    onExecutionComplete();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
};
