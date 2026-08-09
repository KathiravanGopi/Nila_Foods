import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import { Link, NavLink } from 'react-router-dom';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Categories', href: '/categories' },
  { name: 'About', href: '/about' },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? 'rounded-xl bg-white/10 px-4 py-2 text-sm font-medium text-white transition'
    : 'rounded-xl px-4 py-2 text-sm font-medium text-white/60 transition hover:bg-white/5 hover:text-white';

export default function Navbar() {
  return (
    <Disclosure
      as="nav"
      className="absolute left-1/2 top-5 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2"
    >
      {({ open }) => (
        <>
          <div className="rounded-2xl border border-white/10 bg-black/60 px-4 shadow-2xl backdrop-blur-xl">
            <div className="flex h-16 items-center justify-between">

              {/* Logo */}
              <Link
                to="/"
                className="flex items-center gap-2 text-lg font-semibold text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-black">
                  🌿
                </span>

                <span className="hidden sm:block">
                  Natural<span className="text-[#acff9f]">Life</span>
                </span>
              </Link>

              {/* Desktop navigation */}
              <div className="hidden items-center gap-1 md:flex">
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={navLinkClass}
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>

              {/* Right side */}
              <div className="hidden items-center gap-3 md:flex">
                <Link
                  to="/cart"
                  className="rounded-xl p-2.5 text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                  <ShoppingCartIcon className="h-5 w-5" />
                </Link>

                <Link
                  to="/products"
                  className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#acff9f]"
                >
                  Shop Now
                </Link>
              </div>

              {/* Mobile button */}
              <div className="md:hidden">
                <DisclosureButton className="rounded-xl p-2 text-white hover:bg-white/10">
                  <span className="sr-only">Open main menu</span>

                  {open ? (
                    <XMarkIcon className="h-6 w-6" />
                  ) : (
                    <Bars3Icon className="h-6 w-6" />
                  )}
                </DisclosureButton>
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          <DisclosurePanel className="mt-2 rounded-2xl border border-white/10 bg-black/90 p-3 backdrop-blur-xl md:hidden">
            <div className="space-y-1">

              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    isActive
                      ? 'block rounded-xl bg-white/10 px-4 py-3 text-sm font-medium text-white'
                      : 'block rounded-xl px-4 py-3 text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white'
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <Link
                to="/cart"
                className="block rounded-xl px-4 py-3 text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white"
              >
                Cart
              </Link>

              <Link
                to="/products"
                className="mt-2 block rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-black"
              >
                Shop Now
              </Link>

            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}