import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { emptyAppState } from "../data/appState";
import {
  lockDeposit,
  loginUser,
  registerUser,
  requestDepositRelease,
  resolveDepositRelease
} from "../utils/appService";

const AppContext = createContext(null);
const STORAGE_KEY = "kodivault-app-state-v2";

function loadStoredState() {
  try {
    const rawState = localStorage.getItem(STORAGE_KEY);
    if (!rawState) {
      return null;
    }

    return JSON.parse(rawState);
  } catch (error) {
    return null;
  }
}

export function AppProvider({ children }) {
  const storedState = loadStoredState();
  const initialState = storedState || emptyAppState;
  const [users, setUsers] = useState(initialState.users);
  const [lease, setLease] = useState(initialState.lease);
  const [transactions, setTransactions] = useState(initialState.transactions);
  const [currentUser, setCurrentUser] = useState(initialState.currentUser);
  const [authLoading, setAuthLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        users,
        lease,
        transactions,
        currentUser
      })
    );
  }, [users, lease, transactions, currentUser]);

  const pushToast = (message, tone = "info") => {
    const id = Date.now();
    setToasts((current) => [...current, { id, message, tone }]);

    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3500);
  };

  const dismissToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  };

  const handleLogin = async (credentials) => {
    setAuthLoading(true);

    try {
      const user = await loginUser(credentials, users);
      setCurrentUser(user);
      pushToast(`Welcome back, ${user.firstName}.`, "success");
      return { success: true, user };
    } catch (error) {
      pushToast(error.message, "error");
      return { success: false, error: error.message };
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (formData) => {
    setAuthLoading(true);

    try {
      const newUser = await registerUser(formData, users);
      setUsers((current) => [...current, newUser]);
      setCurrentUser(newUser);
      pushToast("Account created successfully.", "success");
      return { success: true, user: newUser };
    } catch (error) {
      pushToast(error.message, "error");
      return { success: false, error: error.message };
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    pushToast("You have been logged out.", "info");
  };

  const handleLockDeposit = async (amount) => {
    if (!currentUser || !lease?.landlordId) {
      pushToast("No active lease is available yet. Connect lease data from the backend.", "warning");
      return { success: false };
    }

    setActionLoading(true);

    try {
      const transaction = await lockDeposit({
        tenantId: currentUser.id,
        landlordId: lease.landlordId,
        amount
      });

      setTransactions((current) => [transaction, ...current]);
      pushToast("Deposit locked in escrow.", "success");
      return { success: true };
    } catch (error) {
      pushToast("Unable to lock deposit right now.", "error");
      return { success: false };
    } finally {
      setActionLoading(false);
    }
  };

  const handleRequestRelease = async (transactionId) => {
    setActionLoading(true);

    try {
      const updated = await requestDepositRelease(transactionId);
      setTransactions((current) =>
        current.map((transaction) =>
          transaction.id === updated.id
            ? { ...transaction, status: updated.status }
            : transaction
        )
      );
      pushToast("Deposit release request sent for landlord approval.", "info");
      return { success: true };
    } catch (error) {
      pushToast("Could not submit release request.", "error");
      return { success: false };
    } finally {
      setActionLoading(false);
    }
  };

  const handleResolveRelease = async (transactionId, approved) => {
    setActionLoading(true);

    try {
      const updated = await resolveDepositRelease(transactionId, approved);
      setTransactions((current) =>
        current.map((transaction) =>
          transaction.id === updated.id
            ? { ...transaction, status: updated.status }
            : transaction
        )
      );
      pushToast(
        approved ? "Deposit release approved." : "Deposit release rejected.",
        approved ? "success" : "warning"
      );
      return { success: true };
    } catch (error) {
      pushToast("Could not update this request.", "error");
      return { success: false };
    } finally {
      setActionLoading(false);
    }
  };

  const tenantTransactions = useMemo(() => {
    if (!currentUser) {
      return [];
    }

    return transactions.filter((entry) => entry.tenantId === currentUser.id);
  }, [currentUser, transactions]);

  const landlordRequests = useMemo(() => {
    if (!currentUser) {
      return [];
    }

    return transactions.filter((entry) => entry.landlordId === currentUser.id);
  }, [currentUser, transactions]);

  const adminSummary = useMemo(
    () => ({
      userCount: users.length,
      tenantCount: users.filter((user) => user.role === "tenant").length,
      landlordCount: users.filter((user) => user.role === "landlord").length,
      adminCount: users.filter((user) => user.role === "admin").length,
      transactionCount: transactions.length,
      pendingCount: transactions.filter((entry) => entry.status === "pending").length
    }),
    [transactions, users]
  );

  const value = {
    users,
    lease,
    setLease,
    transactions,
    currentUser,
    authLoading,
    actionLoading,
    toasts,
    tenantTransactions,
    landlordRequests,
    adminSummary,
    login: handleLogin,
    register: handleRegister,
    logout,
    lockDeposit: handleLockDeposit,
    requestRelease: handleRequestRelease,
    resolveRelease: handleResolveRelease,
    dismissToast
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider.");
  }

  return context;
}
