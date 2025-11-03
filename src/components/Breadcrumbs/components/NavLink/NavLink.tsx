import { type LinkProps, Link as RouterLink } from 'react-router-dom';

import Link from '@mui/material/Link';

export default function NavLink({ children, to }: LinkProps) {
  return (
    <Link component={RouterLink} to={to} underline="hover" color="inherit">
      {children}
    </Link>
  );
}
