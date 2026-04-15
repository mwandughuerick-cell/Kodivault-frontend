import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { useAppContext } from "../context/AppContext";
import { getDashboardPathForRole, ROLE_OPTIONS } from "../utils/roles";

const defaultForm = {
  nationalId: "",
  walletAddress: "",
  role: "tenant"
};

function LoginPage() {
  const [form, setForm] = useState(defaultForm);
  const { login, authLoading } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await login(form);

    if (result.success) {
      const destination = location.state?.from?.pathname || getDashboardPathForRole(result.user.role);
      navigate(destination, { replace: true });
    }
  };

  return (
    <div className="grid min-h-[calc(100vh-8rem)] gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
      <section className="order-2 lg:order-1">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-300">
            Escrow confidence
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Rent deposit workflows for a trust-first future.
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-300">
            KodiVault helps tenants, landlords, and administrators manage deposit custody
            through a clean approval workflow designed for straightforward backend integration.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["Role-aware flows", "Tenant, landlord, and admin experiences in one frontend"],
              ["Instant status tracking", "Clear badge states from locked to released"],
              ["Backend-friendly", "No seeded records blocking API handoff"]
            ].map(([title, copy]) => (
              <div key={title} className="glass-panel rounded-3xl p-4">
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="mt-2 text-sm text-slate-400">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Card className="order-1 mx-auto w-full max-w-lg lg:order-2">
        <div className="space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-300">
              Login
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Access your vault</h2>
            <p className="mt-2 text-sm text-slate-400">
              Sign in with an account created through registration or connect this form to
              your backend authentication endpoint.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-400/20 bg-brand-500/10 p-4 text-sm text-slate-200">
            <p className="font-semibold text-white">Integration note</p>
            <p className="mt-2">
              This screen no longer depends on preloaded demo users. Until the backend is
              connected, create an account through registration and then sign in here.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="nationalId">
                National ID
              </label>
              <input
                id="nationalId"
                name="nationalId"
                value={form.nationalId}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter your national ID"
                required
              />
            </div>

            <div>
              <label
                className="mb-2 block text-sm font-medium text-slate-200"
                htmlFor="walletAddress"
              >
                Wallet Address
              </label>
              <input
                id="walletAddress"
                name="walletAddress"
                value={form.walletAddress}
                onChange={handleChange}
                className="input-field"
                placeholder="Paste your wallet address"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="role">
                Role
              </label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
                className="input-field"
              >
                {ROLE_OPTIONS.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-primary w-full" disabled={authLoading}>
              {authLoading ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="text-sm text-slate-400">
            Need an account?{" "}
            <Link to="/register" className="font-semibold text-brand-300 hover:text-brand-200">
              Create one
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}

export default LoginPage;
