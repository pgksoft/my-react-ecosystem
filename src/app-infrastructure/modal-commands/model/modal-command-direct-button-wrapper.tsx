import React, { useCallback, useState, type FC } from 'react';
import type { TBaseCommandButtonProps } from './create-command-button';
import createCommandButton from './create-command-button';

export type TNestedModalCommandDirectWrapperProps = {
  onExecutionComplete: () => void;
};

export type TModalCommandDirectButtonWrapperProps = {
  NestedComponent: React.FC<TNestedModalCommandDirectWrapperProps>;
} & TBaseCommandButtonProps;

export const ModalCommandDirectButtonWrapper: FC<
  TModalCommandDirectButtonWrapperProps
> = (props) => {
  const { NestedComponent, ...rest } = props;

  const [toExecuting, setToExecuting] = useState(false);

  const handleClick = useCallback(() => {
    setToExecuting(true);
  }, []);

  const handleExecutionComplete = useCallback(() => {
    setToExecuting(false);
  }, []);

  const commandButton = createCommandButton({
    baseCommandButtonProps: rest,
    onClick: handleClick
  });

  return (
    <>
      {commandButton}
      {toExecuting && (
        <NestedComponent onExecutionComplete={handleExecutionComplete} />
      )}
    </>
  );
};
