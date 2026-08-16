import { Steps } from 'antd';
import 'antd/dist/reset.css';

interface CheckoutStepperProps {
  currentStep: number;
  status?: 'wait' | 'process' | 'finish' | 'error';
  embedded?: boolean;
}

const CheckoutStepper = ({ currentStep, status = 'process', embedded = false }: CheckoutStepperProps) => {
  const steps = [
    {
      title: 'Cart',
      description: 'Review items',
    },
    {
      title: 'Shipping',
      description: 'Delivery details',
    },
    {
      title: 'Payment',
      description: 'Complete order',
    },
  ];

  return (
    <div
      style={
        embedded
          ? {}
          : {
              background: 'rgba(16, 20, 19, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '1rem',
              padding: '2rem',
              marginBottom: '2rem',
              backdropFilter: 'blur(12px)',
            }
      }
    >
      <Steps
        current={currentStep}
        status={status}
        items={steps}
        style={{
          // Custom styles for dark theme
          color: '#fff',
        }}
        className="custom-checkout-steps"
      />
      <style>{`
        .custom-checkout-steps .ant-steps-item-finish .ant-steps-item-icon {
          background-color: #a7ff9b !important;
          border-color: #a7ff9b !important;
        }

        .custom-checkout-steps .ant-steps-item-finish .ant-steps-item-icon > .ant-steps-icon {
          color: #071008 !important;
        }

        .custom-checkout-steps .ant-steps-item-process .ant-steps-item-icon {
          background-color: #a7ff9b !important;
          border-color: #a7ff9b !important;
        }

        .custom-checkout-steps .ant-steps-item-process .ant-steps-item-icon > .ant-steps-icon {
          color: #071008 !important;
        }

        .custom-checkout-steps .ant-steps-item-wait .ant-steps-item-icon {
          background-color: rgba(255, 255, 255, 0.05) !important;
          border-color: rgba(255, 255, 255, 0.2) !important;
        }

        .custom-checkout-steps .ant-steps-item-wait .ant-steps-item-icon > .ant-steps-icon {
          color: rgba(255, 255, 255, 0.5) !important;
        }

        .custom-checkout-steps .ant-steps-item-title {
          color: rgba(255, 255, 255, 0.9) !important;
          font-weight: 600 !important;
        }

        .custom-checkout-steps .ant-steps-item-content {
          color: rgba(255, 255, 255, 0.9) !important;
        }

        .custom-checkout-steps .ant-steps-item-wait .ant-steps-item-title {
          color: rgba(255, 255, 255, 0.5) !important;
        }

        .custom-checkout-steps .ant-steps-item-finish > .ant-steps-item-container > .ant-steps-item-tail::after {
          background-color: #a7ff9b !important;
        }

        .custom-checkout-steps .ant-steps-item-process > .ant-steps-item-container > .ant-steps-item-tail::after {
          background-color: rgba(255, 255, 255, 0.2) !important;
        }
      `}</style>
    </div>
  );
};

export default CheckoutStepper;
