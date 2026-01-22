import { ReactNode } from 'react';

export interface IMenuItem {
  icon: string;
  activeIcon: string;
  brandImg: string;
  label: ReactNode;
  href?: string;
  roles?: string[];
  children?: IMenuItem[];
  name?: string;
}
