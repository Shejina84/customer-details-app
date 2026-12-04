import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadCustomers() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/customers`);
      if (!response.ok) throw new Error("Could not load customer details.");
      setCustomers(await response.json());
    } catch (err) {
      setError(`${err.message} Check that the backend is running.`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadCustomers(); }, []);

  async function addCustomer(event) {
    event.preventDefault();
    if (!name.trim() || !address.trim()) {
      setError("Please enter both the customer name and address.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/customers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), address: address.trim() })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save customer.");
      setCustomers(current => [...current, data]);
      setName("");
      setAddress("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteCustomer(id) {
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/customers/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete customer.");
      setCustomers(current => current.filter(customer => customer.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page">
      <header className="header">
        <div className="eyebrow">CUSTOMER DIRECTORY</div>
        <h1>Customer Details</h1>
        <p>Keep customer names and addresses together in one simple place.</p>
      </header>

      <section className="card">
        <h2>Add a customer</h2>
        <form onSubmit={addCustomer}>
          <label htmlFor="name">Customer name</label>
          <input id="name" value={name} onChange={e => setName(e.target.value)}
                 placeholder="Enter full name" maxLength="100" required />
          <label htmlFor="address">Address</label>
          <textarea id="address" value={address} onChange={e => setAddress(e.target.value)}
                    placeholder="Enter customer address" rows="3" maxLength="300" required />
          <button type="submit" disabled={saving}>{saving ? "Saving..." : "Add customer"}</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="list-section">
        <div className="list-heading">
          <div><h2>Customer list</h2><p>{customers.length} customer(s)</p></div>
          <button className="refresh" onClick={loadCustomers} type="button">Refresh</button>
        </div>
        {loading ? <p className="muted">Loading customers...</p> :
          customers.length === 0 ? <div className="empty">No customers yet. Add the first customer above.</div> :
          <div className="customer-list">
            {customers.map(customer => (
              <article className="customer" key={customer.id}>
                <div className="avatar">{customer.name.charAt(0).toUpperCase()}</div>
                <div className="customer-info">
                  <h3>{customer.name}</h3>
                  <p>{customer.address}</p>
                </div>
                <button className="delete" onClick={() => deleteCustomer(customer.id)}
                        aria-label={`Delete ${customer.name}`} title="Delete customer">Delete</button>
              </article>
            ))}
          </div>
        }
      </section>
      <footer>Customer Details App · React + Flask API</footer>
    </main>
  );
}
