import { type ReactNode } from 'react';

import { SnackbarProvider } from 'notistack';

import { StyledMaterialDesignContent } from './styled';
import './styles.css';

type Props = {
  children: ReactNode;
};

export default function NotistackProvider({ children }: Props) {
  return (
    <SnackbarProvider
      dense
      disableWindowBlurListener
      Components={{
        success: StyledMaterialDesignContent,
        error: StyledMaterialDesignContent,
      }}
    >
      {children}
    </SnackbarProvider>
  );
}
