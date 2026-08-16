import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAppSelector } from '../../store/hooks';

interface Customer {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
  orderCount: number;
  isActive?: boolean;
}

const AdminCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const token = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.get<{ success: boolean; data: Customer[] }>(
        '/admin/customers',
        token ?? undefined
      );
      setCustomers(data.data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      (c.phone && c.phone.includes(search))
  );

  if (loading && customers.length === 0) {
    return <div className="admin-state">Loading customers...</div>;
  }

  if (error && customers.length === 0) {
    return (
      <div className="admin-state">
        {error}
        <button onClick={fetchCustomers}>Retry</button>
      </div>
    );
  }

  return (
    <section className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p>Customers</p>
          <h1>Customer Management</h1>
        </div>
      </div>

      <div className="admin-cards">
        <article>
          <span>Total Customers</span>
          <strong>{customers.length}</strong>
        </article>
        <article>
          <span>Active Customers</span>
          <strong>{customers.filter((c) => c.orderCount > 0).length}</strong>
        </article>
        <article>
          <span>New This Month</span>
          <strong>
            {
              customers.filter((c) => {
                const created = new Date(c.createdAt);
                const now = new Date();
                return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
              }).length
            }
          </strong>
        </article>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Search by name, email, or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '0.75rem',
            background: 'rgba(255, 255, 255, 0.045)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: '0.5rem',
            color: 'white',
            fontSize: '0.9375rem',
          }}
        />
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="admin-panel">
        <div className="admin-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Orders</th>
                <th>Registered</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.5)' }}>
                    {search ? 'No customers found matching your search' : 'No customers yet'}
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <tr key={customer._id}>
                    <td style={{ fontWeight: 550 }}>{customer.name}</td>
                    <td style={{ color: 'rgba(255,255,255,0.8)' }}>{customer.email}</td>
                    <td style={{ color: 'rgba(255,255,255,0.7)' }}>{customer.phone || '-'}</td>
                    <td>
                      <span
                        style={{
                          fontSize: '0.9375rem',
                          fontWeight: 600,
                          color: customer.orderCount > 0 ? '#a7ff9b' : 'rgba(255,255,255,0.5)',
                        }}
                      >
                        {customer.orderCount}
                      </span>
                    </td>
                    <td style={{ color: 'rgba(255,255,255,0.7)' }}>
                      {new Date(customer.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminCustomers;
