import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAppDispatch } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import useAuth from "../../hooks/useAuth";
import PillNav from "./PillNav";
import ConfirmDialog from "../common/ConfirmDialog";

const Header = () => {
  const location = useLocation();
  const { isAuthenticated, isAdmin } = useAuth();
  const dispatch = useAppDispatch();

  const [logoutOpen, setLogoutOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    setLogoutOpen(false);
    window.location.assign('/login');
  };

  const items = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Shop",
      href: "/products",
    },
    {
      label: "Cart",
      href: "/cart",
    },

    ...(isAuthenticated
      ? [
          {
            label: "Orders",
            href: "/orders",
          },
          {
            label: "Profile",
            href: "/profile",
          },
          {
            label: "Logout",
            href: "#",
            onClick: () => setLogoutOpen(true),
          },
        ]
      : [
          {
            label: "Login",
            href: "/login",
          },
          {
            label: "Register",
            href: "/register",
          },
        ]),

    ...(isAdmin
      ? [
          {
            label: "Admin",
            href: "/admin",
          },
        ]
      : []),
  ];

  return (
    <>
      <PillNav
        items={items}
        activeHref={location.pathname}
        baseColor="#111216"
        pillColor="rgba(25, 28, 27, 0.88)"
        pillTextColor="#e8ebe8"
        hoveredPillTextColor="#ffffff"
        ease="power2.out"
        initialLoadAnimation={true}
      />

      <ConfirmDialog
        open={logoutOpen}
        onClose={setLogoutOpen}
        onConfirm={handleLogout}
        title="Logout"
        description="Are you sure you want to logout from your Nila Foods account?"
        confirmLabel="Logout"
        cancelLabel="Cancel"
      />
    </>
  );
};

export default Header;
