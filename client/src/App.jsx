
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  ChartNoAxesCombined,
  Settings,
  Plus,
  Wallet,
  TrendingUp,
  TrendingDown,
  Menu,
  Pencil,
  Trash2,
  Search,
  User,
  Moon,
  Sun,
  CircleDollarSign,
  Info,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "./services/api";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  // Saved application preferences
  const [currency, setCurrency] = useState(
    () => localStorage.getItem("expenseflow_currency") || "USD"
  );

  const [theme, setTheme] = useState(
    () => localStorage.getItem("expenseflow_theme") || "light"
  );

  const accountName = "Kalyan Chakravarthy jogula";

  const currencySymbols = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    INR: "₹",
  };

  const initialFormData = {
    title: "",
    amount: "",
    type: "expense",
    category: "",
    date: new Date().toISOString().split("T")[0],
    description: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Transactions", icon: ArrowLeftRight },
    { name: "Reports", icon: ChartNoAxesCombined },
    { name: "Settings", icon: Settings },
  ];

  // Save preferences when changed
  useEffect(() => {
    localStorage.setItem("expenseflow_currency", currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem("expenseflow_theme", theme);
  }, [theme]);

  const fetchTransactions = async () => {
    try {
      setError("");
      const response = await getTransactions();
      setTransactions(response.data || []);
    } catch (err) {
      setError("Unable to load transactions. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + Number(item.amount), 0);

  const balance = totalIncome - totalExpenses;

  // Format all amounts using the selected currency
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(Number(amount) || 0);

  const filteredTransactions = transactions
    .filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(search) ||
        (item.description || "").toLowerCase().includes(search);

      const matchesType =
        typeFilter === "all" || item.type === typeFilter;

      const matchesCategory =
        categoryFilter === "all" ||
        item.category === categoryFilter;

      return matchesSearch && matchesType && matchesCategory;
    })
    .sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });

  const categories = [
    ...new Set(transactions.map((item) => item.category)),
  ].sort();

  // Monthly income and expense data
  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const month = date.getMonth();
    const year = date.getFullYear();

    const monthTransactions = transactions.filter((item) => {
      const transactionDate = new Date(item.date);

      return (
        transactionDate.getMonth() === month &&
        transactionDate.getFullYear() === year
      );
    });

    return {
      month: date.toLocaleString("en-US", { month: "short" }),
      income: monthTransactions
        .filter((item) => item.type === "income")
        .reduce((sum, item) => sum + Number(item.amount), 0),
      expenses: monthTransactions
        .filter((item) => item.type === "expense")
        .reduce((sum, item) => sum + Number(item.amount), 0),
    };
  });

  // Expense breakdown by category
  const expenseCategoryData = Object.values(
    transactions
      .filter((item) => item.type === "expense")
      .reduce((result, item) => {
        const category = item.category;

        if (!result[category]) {
          result[category] = {
            name: category,
            value: 0,
          };
        }

        result[category].value += Number(item.amount);
        return result;
      }, {})
  );

  const chartColors = [
    "#6366f1",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
    "#ec4899",
  ];

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const transactionData = {
        ...formData,
        amount: Number(formData.amount),
      };

      if (editingId) {
        await updateTransaction(editingId, transactionData);
      } else {
        await createTransaction(transactionData);
      }

      await fetchTransactions();

      setFormData(initialFormData);
      setEditingId(null);
      setShowForm(false);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save transaction."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (transaction) => {
    setFormData({
      title: transaction.title,
      amount: String(transaction.amount),
      type: transaction.type,
      category: transaction.category,
      date: new Date(transaction.date).toISOString().split("T")[0],
      description: transaction.description || "",
    });

    setEditingId(transaction._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteTransaction(id);
      await fetchTransactions();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete transaction."
      );
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialFormData);
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(initialFormData);
    setShowForm(true);
  };

  const renderTransactionList = (items) => (
    <div className="transaction-list">
      {items.map((item) => (
        <div className="transaction-row" key={item._id}>
          <div className="transaction-details">
            <strong>{item.title}</strong>
            <p>
              {item.category} ·{" "}
              {new Date(item.date).toLocaleDateString()}
            </p>
          </div>

          <div className="transaction-actions">
            <strong
              className={item.type === "income" ? "income" : "expense"}
            >
              {item.type === "income" ? "+" : "-"}
              {formatCurrency(item.amount)}
            </strong>

            <button
              className="icon-button edit-button"
              title="Edit transaction"
              onClick={() => handleEdit(item)}
            >
              <Pencil size={16} />
            </button>

            <button
              className="icon-button delete-button"
              title="Delete transaction"
              onClick={() => handleDelete(item._id)}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className={`app-container ${theme === "dark" ? "dark-theme" : ""}`}>
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">
            <Wallet size={22} />
          </div>
          <h2>ExpenseFlow</h2>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="profile-avatar">K</div>
          <div>
            <strong>{accountName}</strong>
            <span>Personal Account</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" type="button">
            <Menu size={22} />
          </button>

          <div>
            <h1>{activePage}</h1>
            <p>
              {activePage === "Dashboard"
                ? "Welcome back! Here's your financial overview."
                : activePage === "Settings"
                  ? "Manage your profile and application preferences."
                  : "Manage and review your financial activities."}
            </p>
          </div>

          <button className="add-button" onClick={openAddForm}>
            <Plus size={18} />
            Add Transaction
          </button>
        </header>

        {error && <p className="error-message">{error}</p>}

        {showForm && (
          <section className="content-card form-card">
            <div className="section-heading">
              <div>
                <h2>
                  {editingId ? "Edit Transaction" : "Add New Transaction"}
                </h2>
                <p>Enter your income or expense details.</p>
              </div>

              <button
                className="view-button"
                type="button"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleSubmit} className="transaction-form">
              <div className="form-group">
                <label>Transaction Title</label>
                <input
                  name="title"
                  type="text"
                  placeholder="e.g. Monthly Salary"
                  value={formData.title}
                  onChange={handleFormChange}
                  maxLength={100}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Amount ({currencySymbols[currency]})</label>
                  <input
                    name="amount"
                    type="number"
                    placeholder="0.00"
                    min="0.01"
                    step="0.01"
                    value={formData.amount}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleFormChange}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Food">Food</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Bills">Bills</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Salary">Salary</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Date</label>
                  <input
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleFormChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="Add some details (optional)"
                  value={formData.description}
                  onChange={handleFormChange}
                  maxLength={500}
                />
              </div>

              <button
                type="submit"
                className="add-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Transaction"
                    : "Save Transaction"}
              </button>
            </form>
          </section>
        )}

        {/* DASHBOARD */}
        {activePage === "Dashboard" && (
          <>
            <section className="summary-grid">
              <div className="summary-card">
                <div className="card-top">
                  <span>Total Balance</span>
                  <Wallet size={21} />
                </div>
                <h2>{loading ? "Loading..." : formatCurrency(balance)}</h2>
                <p>Your available balance</p>
              </div>

              <div className="summary-card">
                <div className="card-top">
                  <span>Total Income</span>
                  <TrendingUp size={21} />
                </div>
                <h2 className="income">
                  {loading ? "Loading..." : formatCurrency(totalIncome)}
                </h2>
                <p>Your total earnings</p>
              </div>

              <div className="summary-card">
                <div className="card-top">
                  <span>Total Expenses</span>
                  <TrendingDown size={21} />
                </div>
                <h2 className="expense">
                  {loading ? "Loading..." : formatCurrency(totalExpenses)}
                </h2>
                <p>Your total spending</p>
              </div>
            </section>

            <section className="content-card">
              <div className="section-heading">
                <div>
                  <h2>Recent Transactions</h2>
                  <p>Your latest financial activities</p>
                </div>

                <button
                  className="view-button"
                  onClick={() => setActivePage("Transactions")}
                >
                  View All
                </button>
              </div>

              {loading ? (
                <div className="empty-state">
                  <p>Loading transactions...</p>
                </div>
              ) : transactions.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">
                    <Wallet size={28} />
                  </div>
                  <h3>No transactions yet</h3>
                  <p>Add your first transaction to see your activity here.</p>
                </div>
              ) : (
                renderTransactionList(transactions.slice(0, 5))
              )}
            </section>
          </>
        )}

        {/* TRANSACTIONS */}
        {activePage === "Transactions" && (
          <section className="content-card">
            <div className="section-heading">
              <div>
                <h2>All Transactions</h2>
                <p>{filteredTransactions.length} transaction(s) found</p>
              </div>
            </div>

            <div className="transaction-filters">
              <div className="search-box">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

            {loading ? (
              <div className="empty-state">
                <p>Loading transactions...</p>
              </div>
            ) : filteredTransactions.length === 0 ? (
              <div className="empty-state">
                <h3>No matching transactions</h3>
                <p>Try changing your search or filters.</p>
              </div>
            ) : (
              renderTransactionList(filteredTransactions)
            )}
          </section>
        )}

        {/* REPORTS */}
        {activePage === "Reports" && (
          <div className="reports-container">
            <section className="summary-grid">
              <div className="summary-card">
                <div className="card-top">
                  <span>Total Income</span>
                  <TrendingUp size={21} />
                </div>
                <h2 className="income">{formatCurrency(totalIncome)}</h2>
                <p>All recorded income</p>
              </div>

              <div className="summary-card">
                <div className="card-top">
                  <span>Total Expenses</span>
                  <TrendingDown size={21} />
                </div>
                <h2 className="expense">{formatCurrency(totalExpenses)}</h2>
                <p>All recorded expenses</p>
              </div>

              <div className="summary-card">
                <div className="card-top">
                  <span>Net Savings</span>
                  <Wallet size={21} />
                </div>
                <h2>{formatCurrency(balance)}</h2>
                <p>Income minus expenses</p>
              </div>
            </section>

            <section className="content-card report-chart-card">
              <div className="section-heading">
                <div>
                  <h2>Monthly Financial Overview</h2>
                  <p>Income vs. expenses over the last 6 months</p>
                </div>
              </div>

              {loading ? (
                <p>Loading report data...</p>
              ) : (
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip
                        formatter={(value) => formatCurrency(value)}
                      />
                      <Legend />
                      <Bar
                        dataKey="income"
                        name="Income"
                        fill="#10b981"
                        radius={[5, 5, 0, 0]}
                      />
                      <Bar
                        dataKey="expenses"
                        name="Expenses"
                        fill="#ef4444"
                        radius={[5, 5, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </section>

            <section className="content-card report-chart-card">
              <div className="section-heading">
                <div>
                  <h2>Expense Breakdown</h2>
                  <p>Expenses grouped by category</p>
                </div>
              </div>

              {loading ? (
                <p>Loading report data...</p>
              ) : expenseCategoryData.length === 0 ? (
                <div className="empty-state">
                  <Wallet size={28} />
                  <h3>No expense data available</h3>
                  <p>Add expense transactions to see your category breakdown.</p>
                </div>
              ) : (
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={320}>
                    <PieChart>
                      <Pie
                        data={expenseCategoryData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={110}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                      >
                        {expenseCategoryData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={chartColors[index % chartColors.length]}
                          />
                        ))}
                      </Pie>

                      <Tooltip
                        formatter={(value) => formatCurrency(value)}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </section>
          </div>
        )}

        {/* SETTINGS */}
        {activePage === "Settings" && (
          <div className="settings-container">
            <section className="content-card settings-card">
              <div className="settings-heading">
                <div className="settings-icon">
                  <User size={22} />
                </div>
                <div>
                  <h2>Profile Settings</h2>
                  <p>Your account information</p>
                </div>
              </div>

              <div className="profile-details">
                <div className="large-avatar">K</div>
                <div>
                  <h3>{accountName}</h3>
                  <p>Personal Account</p>
                </div>
              </div>

              <div className="form-group settings-field">
                <label>Full Name</label>
                <input type="text" value={accountName} readOnly />
              </div>
            </section>

            <section className="content-card settings-card">
              <div className="settings-heading">
                <div className="settings-icon">
                  <CircleDollarSign size={22} />
                </div>
                <div>
                  <h2>Currency Preferences</h2>
                  <p>Choose how amounts are displayed throughout ExpenseFlow.</p>
                </div>
              </div>

              <div className="form-group settings-field">
                <label htmlFor="currency">Display Currency</label>
                <select
                  id="currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="USD">USD - US Dollar ($)</option>
                  <option value="EUR">EUR - Euro (€)</option>
                  <option value="GBP">GBP - British Pound (£)</option>
                  <option value="INR">INR - Indian Rupee (₹)</option>
                </select>
                <p className="settings-help">
                  Your selected currency changes the display format. It does
                  not convert previously entered transaction amounts.
                </p>
              </div>
            </section>

            <section className="content-card settings-card">
              <div className="settings-heading">
                <div className="settings-icon">
                  {theme === "dark" ? <Moon size={22} /> : <Sun size={22} />}
                </div>
                <div>
                  <h2>Appearance</h2>
                  <p>Choose your preferred application theme.</p>
                </div>
              </div>

              <div className="form-group settings-field">
                <label htmlFor="theme">Application Theme</label>
                <select
                  id="theme"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                >
                  <option value="light">Light Mode</option>
                  <option value="dark">Dark Mode</option>
                </select>
              </div>
            </section>

            <section className="content-card settings-card">
              <div className="settings-heading">
                <div className="settings-icon">
                  <Info size={22} />
                </div>
                <div>
                  <h2>About ExpenseFlow</h2>
                  <p>Application information</p>
                </div>
              </div>

              <div className="about-details">
                <div>
                  <span>Application</span>
                  <strong>ExpenseFlow</strong>
                </div>
                <div>
                  <span>Version</span>
                  <strong>1.0.0</strong>
                </div>
                <div>
                  <span>Frontend</span>
                  <strong>React</strong>
                </div>
                <div>
                  <span>Backend</span>
                  <strong>Node.js and Express</strong>
                </div>
                <div>
                  <span>Database</span>
                  <strong>MongoDB</strong>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
