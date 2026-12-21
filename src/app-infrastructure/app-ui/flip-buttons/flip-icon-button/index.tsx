import React, { forwardRef, useEffect, useState } from 'react';
import IconButton, { type IconButtonProps } from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import { SxProps, Theme } from '@mui/material/styles';
import type { TooltipProps } from '@mui/material/Tooltip';
import Tooltip from '@mui/material/Tooltip';

export type FlipDirection = 'y' | 'x';

export type FlipIconButtonProps = {
  tooltipProps: Omit<TooltipProps, 'children'>;
  /** Контролируемое состояние */
  checked?: boolean;
  /** Начальное состояние (неконтролируемое) */
  defaultChecked?: boolean;
  /** Вызывается при переключении: (event, checked) => void */
  onChange?: (
    event:
      | React.MouseEvent<HTMLButtonElement>
      | React.KeyboardEvent<HTMLButtonElement>,
    checked: boolean
  ) => void;
  /** Иконка для "лицевой" стороны (неперевернутая) */
  frontIcon: React.ReactNode;
  /** Иконка для "оборотной" стороны (показана после флипа) */
  backIcon: React.ReactNode;
  /** Ось флипа: 'y' (по умолчанию) или 'x' */
  flipDirection?: FlipDirection;
  /** Длительность анимации в мс */
  transitionDuration?: number;
  /** Размер "контейнера" иконки (px) */
  sizePx?: number;
  /** Стилизация через sx */
  sx?: SxProps<Theme>;
  /** Дополнительный класс для корня */
  className?: string;
  /** aria-label для скринридеров (если не указан, используйте aria-labelledby) */
  'aria-label'?: string;
} & Omit<IconButtonProps, 'onChange'>;

/**
 * FlipIconButton
 * - ForwardRef к корневому IconButton
 * - Поддерживает контролируемое и неконтролируемое использование
 */
const FlipIconButton = forwardRef<HTMLButtonElement, FlipIconButtonProps>(
  function FlipIconButton(props, ref) {
    const {
      tooltipProps,
      checked: checkedProp,
      defaultChecked = false,
      onChange,
      frontIcon,
      backIcon,
      flipDirection = 'y',
      transitionDuration = 420,
      sizePx = 40,
      disabled = false,
      sx,
      className,
      'aria-label': ariaLabel,
      ...rest
    } = props;

    const isControlled = checkedProp !== undefined;
    const [checkedState, setCheckedState] = useState<boolean>(defaultChecked);
    const checked = isControlled ? Boolean(checkedProp) : checkedState;

    useEffect(() => {
      if (isControlled) return;
      setCheckedState(defaultChecked);
    }, [defaultChecked, isControlled]);

    const handleToggle = (
      event:
        | React.MouseEvent<HTMLButtonElement>
        | React.KeyboardEvent<HTMLButtonElement>
    ) => {
      if (disabled) return;
      const next = !checked;
      if (!isControlled) setCheckedState(next);
      onChange?.(event, next);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        handleToggle(event);
      }
    };

    // transform axis
    const rotateAxis = flipDirection === 'y' ? 'rotateY' : 'rotateX';
    const backfaceTransform =
      flipDirection === 'y' ? 'rotateY(180deg)' : 'rotateX(180deg)';

    return (
      <Tooltip {...tooltipProps}>
        <IconButton
          ref={ref}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          role='switch'
          aria-checked={checked}
          aria-label={ariaLabel}
          className={className}
          sx={{
            p: 0,
            alignSelf: 'flex-start',
            // allow user sx to override
            ...(sx || {})
          }}
          {...rest}
        >
          <Box
            sx={{
              width: sizePx,
              height: sizePx,
              perspective: '700px',
              display: 'inline-block'
            }}
          >
            <Box
              sx={{
                width: '100%',
                height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
                transition: `transform ${transitionDuration}ms cubic-bezier(.2,.8,.2,1)`,
                transform: checked
                  ? `${rotateAxis}(180deg)`
                  : `${rotateAxis}(0deg)`
              }}
            >
              {/* Front face */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  // allow color inheritance from IconButton
                  color: 'inherit'
                }}
                aria-hidden={checked}
              >
                {frontIcon}
              </Box>

              {/* Back face */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: backfaceTransform,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  color: 'inherit'
                }}
                aria-hidden={!checked}
              >
                {backIcon}
              </Box>
            </Box>
          </Box>
        </IconButton>
      </Tooltip>
    );
  }
);

export default FlipIconButton;
