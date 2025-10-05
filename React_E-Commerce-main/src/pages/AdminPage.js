import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const AdminPage = () => {
  const [data, setData] = useState({
    users: [],
    products: [],
    contacts: [],
    orders: [],
  });

  const [editingId, setEditingId] = useState({
    users: null,
    products: null,
  });

  const [forms, setForms] = useState({
    users: { name: "", email: "" },
    products: { name: "", price: "" },
  });

  const [activeTab, setActiveTab] = useState("users");

  const api = axios.create({
    baseURL: "http://localhost:8080",
    withCredentials: true,
  });

  const fetchData = async () => {
    try {
      const [usersRes, productsRes, ordersRes, contactsRes] = await Promise.all([
        api.get("/admin/users"),
        api.get("/admin/products"),
        api.get("/admin/orders"),
        api.get("/admin/contacts"),
      ]);
      setData({
        users: usersRes.data,
        products: productsRes.data,
        orders: ordersRes.data,
        contacts: contactsRes.data,
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = (type, id, endpoint) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    api.delete(`${endpoint}/${id}`).then(fetchData).catch(console.error);
  };

  const handleEdit = (type, item) => {
    setEditingId((prev) => ({ ...prev, [type]: item.id }));
    setForms((prev) => ({ ...prev, [type]: { ...item } }));
  };

  const handleSave = (type, id, endpoint) => {
    const form = forms[type];
    for (let key in form) {
      if (!form[key]) {
        alert(`Please fill ${key}`);
        return;
      }
    }
    const payload = type === "products" ? { ...form, price: parseFloat(form.price) } : form;
    api.put(`${endpoint}/${id}`, payload)
      .then(() => {
        setEditingId((prev) => ({ ...prev, [type]: null }));
        fetchData();
      })
      .catch(console.error);
  };

  const handleChange = (type, e) => {
    const { name, value } = e.target;
    setForms((prev) => ({
      ...prev,
      [type]: { ...prev[type], [name]: value },
    }));
  };

  const styles = {
    page: { fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", background: "#f4f6f8", minHeight: "100vh" },
    nav: { display: "flex", gap: "1rem", margin: "2rem 0", justifyContent: "center" },
    navItem: (active) => ({
      cursor: "pointer",
      padding: "0.5rem 1rem",
      borderRadius: "8px",
      background: active ? "#7e33a6" : "#fff",
      color: active ? "#fff" : "#4a148c",
      fontWeight: 600,
      userSelect: "none",
    }),
    container: { padding: "2rem" },
  };

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.nav}>
        {["users", "products", "orders", "contacts"].map((tab) => (
          <div key={tab} style={styles.navItem(activeTab === tab)} onClick={() => setActiveTab(tab)}>
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </div>
        ))}
      </div>

      <div style={styles.container}>
        {activeTab === "users" && (
          <AdminTable
            title="Users"
            data={data.users}
            columns={["id", "name", "email"]}
            editingId={editingId.users}
            form={forms.users}
            onEdit={(item) => handleEdit("users", item)}
            onSave={(id) => handleSave("users", id, "/admin/user")}
            onChange={(e) => handleChange("users", e)}
            onDelete={(id) => handleDelete("users", id, "/admin/user")}
          />
        )}

        {activeTab === "products" && (
          <AdminTable
            title="Products"
            data={data.products}
            columns={["id", "name", "price"]}
            editingId={editingId.products}
            form={forms.products}
            onEdit={(item) => handleEdit("products", item)}
            onSave={(id) => handleSave("products", id, "/admin/products")}
            onChange={(e) => handleChange("products", e)}
            onDelete={(id) => handleDelete("products", id, "/admin/products")}
          />
        )}

        {activeTab === "orders" && <OrdersTable title="Orders" data={data.orders} />}

        {activeTab === "contacts" && (
          <SimpleTable title="Contacts / Messages" data={data.contacts} columns={["id", "name", "email", "message"]} />
        )}
      </div>
    </div>
  );
};

const AdminTable = React.memo(({ title, data, columns, editingId, form, onEdit, onSave, onChange, onDelete }) => {
  const styles = {
    card: { background: "#fff", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" },
    cardHeader: { color: "#7e33a6", marginBottom: "1rem", fontSize: "1.5rem", borderBottom: "2px solid #7e33a6", paddingBottom: "0.5rem" },
    table: { width: "100%", borderCollapse: "collapse", marginTop: "1rem" },
    th: { background: "#7e33a6", color: "#fff", padding: "0.8rem 1rem", textAlign: "left", borderBottom: "1px solid #ddd" },
    td: { padding: "0.8rem 1rem", textAlign: "left", borderBottom: "1px solid #ddd" },
    btnDelete: { padding: "4px 10px", marginRight: "5px", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: 600, background: "#e53935", color: "#fff" },
    btnEdit: { padding: "4px 10px", marginRight: "5px", border: "none", cursor: "pointer", fontWeight: 600, background: "#43a047", color: "#fff" },
  };

  return (
    <section style={styles.card}>
      <h2 style={styles.cardHeader}>{title}</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => <th style={styles.th} key={col}>{col.toUpperCase()}</th>)}
            <th style={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              {columns.map((col) => (
                <td style={styles.td} key={col}>
                  {editingId === item.id && col !== "id" ? (
                    <input name={col} value={form[col] || ""} onChange={onChange} type={col === "price" ? "number" : "text"} />
                  ) : (
                    item[col] ?? "N/A"
                  )}
                </td>
              ))}
              <td style={styles.td}>
                {editingId === item.id ? (
                  <button style={styles.btnEdit} onClick={() => onSave(item.id)}>Save</button>
                ) : (
                  <button style={styles.btnEdit} onClick={() => onEdit(item)}>Edit</button>
                )}
                <button style={styles.btnDelete} onClick={() => onDelete(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
});

const SimpleTable = React.memo(({ title, data, columns }) => {
  const styles = {
    card: { background: "#fff", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" },
    cardHeader: { color: "#7e33a6", marginBottom: "1rem", fontSize: "1.5rem", borderBottom: "2px solid #7e33a6", paddingBottom: "0.5rem" },
    table: { width: "100%", borderCollapse: "collapse", marginTop: "1rem" },
    th: { background: "#7e33a6", color: "#fff", padding: "0.8rem 1rem", textAlign: "left", borderBottom: "1px solid #ddd" },
    td: { padding: "0.8rem 1rem", textAlign: "left", borderBottom: "1px solid #ddd" },
  };

  return (
    <section style={styles.card}>
      <h2 style={styles.cardHeader}>{title}</h2>
      <table style={styles.table}>
        <thead>
          <tr>{columns.map((col) => <th style={styles.th} key={col}>{col.toUpperCase()}</th>)}</tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              {columns.map((col) => <td style={styles.td} key={col}>{item[col] ?? "N/A"}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
});

const OrdersTable = React.memo(({ title, data }) => {
  const styles = {
    card: { background: "#fff", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)" },
    cardHeader: { color: "#7e33a6", marginBottom: "1rem", fontSize: "1.5rem", borderBottom: "2px solid #7e33a6", paddingBottom: "0.5rem" },
    table: { width: "100%", borderCollapse: "collapse", marginTop: "1rem" },
    th: { background: "#7e33a6", color: "#fff", padding: "0.8rem 1rem", textAlign: "left", borderBottom: "1px solid #ddd" },
    td: { padding: "0.8rem 1rem", textAlign: "left", borderBottom: "1px solid #ddd" },
  };

  return (
    <section style={styles.card}>
      <h2 style={styles.cardHeader}>{title}</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Cart</th>
            <th style={styles.th}>Total (₹)</th>
            <th style={styles.th}>Order Date</th>
            <th style={styles.th}>Payment Method</th>
          </tr>
        </thead>
        <tbody>
          {data.map((order) => {
            let cartItems = [];
            let total = 0;

            try {
              if (order.cart) {
                const parsed = typeof order.cart === "string" ? JSON.parse(order.cart) : order.cart;
                if (Array.isArray(parsed)) {
                  cartItems = parsed;
                  total = parsed.reduce((sum, item) => sum + item.price * item.qty, 0);
                }
              }
            } catch (err) {
              console.error("Cart parse error:", err);
            }

            let paymentMethod = order.paymentMethod || "N/A";
            try {
              if (order.paymentDetails) {
                const parsed = typeof order.paymentDetails === "string" ? JSON.parse(order.paymentDetails) : order.paymentDetails;
                paymentMethod = parsed?.method || paymentMethod;
              }
            } catch (err) {
              console.error("Payment parse error:", err);
            }

            return (
              <tr key={order.id}>
                <td style={styles.td}>{order.id}</td>
                <td style={styles.td}>
                  {cartItems.length > 0 ? (
                    <ul>
                      {cartItems.map((item, i) => (
                        <li key={i}>
                          {item.name} x {item.qty} (₹{item.price})
                        </li>
                      ))}
                    </ul>
                  ) : (
                    "N/A"
                  )}
                </td>
                <td style={styles.td}>{total}</td>
                <td style={styles.td}>{order.orderDate ? new Date(order.orderDate).toLocaleString() : "N/A"}</td>
                <td style={styles.td}>{paymentMethod}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
});

export default AdminPage;
