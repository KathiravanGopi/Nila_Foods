import { useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import PillNav from './PillNav';

const Header = () => {
  const location = useLocation();
  const { isAuthenticated, isAdmin } = useAuth();

  const items = [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Shop',
      href: '/products',
    },
    {
      label: 'Cart',
      href: '/cart',
    },
    ...(isAuthenticated
      ? [
          {
            label: 'Orders',
            href: '/orders',
          },
          {
            label: 'Profile',
            href: '/profile',
          },
        ]
      : [
          {
            label: 'Login',
            href: '/login',
          },
          {
            label: 'Register',
            href: '/register',
          },
        ]),
    ...(isAdmin
      ? [
          {
            label: 'Admin',
            href: '/admin',
          },
        ]
      : []),
  ];

  return (
    <PillNav
      items={items}
      activeHref={location.pathname}
      baseColor="#111216"
      pillColor="rgba(25, 28, 27, 0.88)"
      pillTextColor="#e8ebe8"
      hoveredPillTextColor="#acff9f"
      ease="power2.out"
      initialLoadAnimation={true}
    />
  );
};

export default Header;