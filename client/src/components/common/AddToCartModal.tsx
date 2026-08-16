import { useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

interface AddToCartDialogProps {
  open: boolean;
  onClose: (open: boolean) => void;
  productName: string;
}

const AddToCartDialog = ({
  open,
  onClose,
  productName,
}: AddToCartDialogProps) => {
  const navigate = useNavigate();

  const handleGoToCart = () => {
    onClose(false);
    navigate('/cart');
  };

  const handleContinueShopping = () => {
    onClose(false);
    navigate('/products');
  };

  return (
    <Dialog open={open} onClose={() => onClose(false)} className="relative z-[1100]">
      <DialogBackdrop
        transition
        className="
          fixed inset-0
          bg-[#071008]/75
          backdrop-blur-[2px]
          transition-opacity
          data-closed:opacity-0
          data-enter:duration-300
          data-enter:ease-out
          data-leave:duration-200
          data-leave:ease-in
        "
      />

      <div className="fixed inset-0 z-[1100] w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="
              relative
              p-56
              w-full
              max-w-lg
              overflow-hidden
              rounded-lg
              border border-[#acff9f]/20
              bg-[#0b120e]
              text-left
              shadow-[0_24px_70px_rgba(0,0,0,0.65)] outline -outline-offset-1 outline-[#acff9f]/15
              transition-all
              data-closed:translate-y-4
              data-closed:opacity-0
              data-enter:duration-300
              data-enter:ease-out
              data-leave:duration-200
              data-leave:ease-in
              sm:my-8 sm:w-full data-closed:sm:translate-y-0 data-closed:sm:scale-95
            "
          >
            {/* Dialog content */}
            <div className="bg-[#0b120e]" style={{ minHeight: '138px', padding: '26px 28px 22px' }}>
              <div className="flex items-start" style={{ gap: '16px' }}>
                <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full border border-[#acff9f]/25 bg-[#acff9f]/10 sm:mx-0 sm:size-11">
                  <CheckCircleIcon aria-hidden="true" className="size-6 text-[#acff9f]" />
                </div>
                <div className="text-left" style={{ minWidth: 0 }}>
                  <DialogTitle
                    as="h3"
                    className="
                      text-base
                      font-semibold
                      leading-tight
                      text-white
                    "
                  >
                    Added to Cart!
                  </DialogTitle>

                  <p className="mt-3 max-w-md text-sm leading-6 text-white/65">
                    <strong className="text-[#acff9f]">{productName}</strong> has been added to your cart
                  </p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="border-t border-[#acff9f]/10 bg-[#0f1913]" style={{ display: 'flex', flexDirection: 'row-reverse', alignItems: 'center', gap: '12px', minHeight: '68px', padding: '14px 28px' }}>
              <button
                type="button"
                onClick={handleGoToCart}
                className="
                  inline-flex
                  w-full justify-center rounded-md bg-[#acff9f] px-3 py-2
                  text-sm
                  font-semibold
                  text-[#071008]
                  transition
                  hover:bg-[#b4ffa9] sm:ml-3 sm:w-auto
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#acff9f]
                "
                style={{ width: 'auto', minWidth: '104px', padding: '10px 18px', lineHeight: '20px' }}
              >
                Go to Cart
              </button>

              <button
                type="button"
                data-autofocus
                onClick={handleContinueShopping}
                className="
                  inline-flex
                  mt-3 w-full justify-center rounded-md bg-white/10 px-3 py-2
                  text-sm
                  font-semibold
                  text-white
                  transition
                  hover:bg-white/20 sm:mt-0 sm:w-auto
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-white/40
                "
                style={{ width: 'auto', minWidth: '120px', padding: '10px 18px', lineHeight: '20px', marginTop: 0 }}
              >
                Continue Shopping
              </button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default AddToCartDialog;
