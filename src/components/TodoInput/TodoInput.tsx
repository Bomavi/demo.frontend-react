import { type OutlinedInputProps } from '@mui/material/OutlinedInput';

import { StyledOutlinedInput } from './styled';

export default function TodoInput(props: OutlinedInputProps) {
  return <StyledOutlinedInput {...props} />;
}
