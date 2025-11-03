import clsx from 'clsx';

import { type TooltipProps } from '@mui/material/Tooltip';

import { StyledErrorTooltip } from './styled';

export default function ErrorTooltip({
  children,
  title,
  ...restProps
}: TooltipProps) {
  return (
    <StyledErrorTooltip
      arrow
      className={clsx({ withError: !!title })}
      title={title}
      open={!!title}
      {...restProps}
    >
      {children}
    </StyledErrorTooltip>
  );
}
