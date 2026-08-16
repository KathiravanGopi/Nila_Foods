const AdminSettings = () => {
  return (
    <section className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p>Settings</p>
          <h1>Store Settings</h1>
        </div>
      </div>

      <div className="admin-form-section">
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>Store Information</h3>
        <form className="admin-form">
          <label>
            Store Name
            <input type="text" defaultValue="Nila Foods" disabled />
          </label>

          <label>
            Store Email
            <input type="email" placeholder="contact@nilafoods.com" disabled />
          </label>

          <label>
            Store Phone
            <input type="tel" placeholder="+91 98765 43210" disabled />
          </label>

          <label>
            Store Address
            <textarea rows={3} placeholder="Enter store address" disabled />
          </label>

          <div className="admin-help-text" style={{ marginTop: '1rem' }}>
            Settings functionality is currently view-only. Contact the system administrator to update store settings.
          </div>
        </form>
      </div>

      <div className="admin-form-section">
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>Delivery Settings</h3>
        <form className="admin-form">
          <label>
            Default Delivery Charge (₹)
            <input type="number" defaultValue="50" disabled min="0" step="1" />
          </label>

          <label>
            Free Delivery Threshold (₹)
            <input type="number" defaultValue="500" disabled min="0" step="1" />
          </label>

          <label>
            Low Stock Alert Threshold
            <input type="number" defaultValue="5" disabled min="0" step="1" />
          </label>

          <div className="admin-help-text" style={{ marginTop: '1rem' }}>
            These settings control delivery charges and inventory alerts.
          </div>
        </form>
      </div>

      <div className="admin-form-section">
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>Payment Methods</h3>
        <div style={{ fontSize: '0.9375rem', lineHeight: 1.8 }}>
          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '0.75rem' }}>
            <input type="checkbox" defaultChecked disabled style={{ marginRight: '0.75rem' }} />
            Cash on Delivery (COD)
          </label>
          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '0.75rem' }}>
            <input type="checkbox" disabled style={{ marginRight: '0.75rem' }} />
            Online Payment (Razorpay)
          </label>
          <label style={{ display: 'flex', alignItems: 'center', marginBottom: '0.75rem' }}>
            <input type="checkbox" disabled style={{ marginRight: '0.75rem' }} />
            UPI
          </label>

          <div className="admin-help-text" style={{ marginTop: '1.5rem' }}>
            Payment gateway integration requires backend configuration.
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminSettings;
