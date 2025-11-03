import { type TextFieldProps } from '@mui/material/TextField';

import ErrorTooltip from 'src/components/ErrorTooltip';

import { StyledTextField } from './styled';

export type InputProps = TextFieldProps & {
  errorMessage?: string;
};

export default function Input({ errorMessage, ...restProps }: InputProps) {
  return (
    <ErrorTooltip title={errorMessage}>
      <StyledTextField {...restProps} variant="outlined" />
    </ErrorTooltip>
  );
}
