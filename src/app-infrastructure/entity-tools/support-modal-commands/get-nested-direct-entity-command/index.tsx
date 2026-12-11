import React, { type FC } from 'react';
import type {
  TModalCommandDirect,
  TModalCommandDirectDescription
} from '../types/t-modal-command-direct-description';
import type { TNestedModalCommandDirectWrapperProps } from '../../../modal-commands/model/modal-command-direct-button-wrapper';

type TGetNestedDirectEntityCommandOptions = Pick<
  TModalCommandDirect,
  'entityNameKey' | 'entityPlacement'
> &
  Pick<TModalCommandDirectDescription, 'Component'> & { componentName: string };

const getNestedDirectEntityCommand = (
  options: TGetNestedDirectEntityCommandOptions
): FC<TNestedModalCommandDirectWrapperProps> => {
  const { entityNameKey, entityPlacement, Component, componentName } = options;
  const NestedDirectCommand: FC<TNestedModalCommandDirectWrapperProps> = ({
    onExecutionComplete
  }) => {
    return (
      <Component
        onExecutionComplete={onExecutionComplete}
        entityNameKey={entityNameKey}
        entityPlacement={entityPlacement}
      />
    );
  };
  NestedDirectCommand.displayName = componentName;
  return NestedDirectCommand;
};

export default getNestedDirectEntityCommand;
