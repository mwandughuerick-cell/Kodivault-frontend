import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../components/Card";
import { useAppContext } from "../context/AppContext";
import { getDashboardPathForRole, ROLE_OPTIONS } from "../utils/roles";

const initialForm = {
  firstName: "",
  lastName: "",
  nationalId: "",
  phoneNumber: "",
  walletAddress: "",
  role: "tenant"
};

function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const { register, authLoading } = useAppContext();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await register(form);

    if (result.success) {
      navigate(getDashboardPathForRole(result.user.role));
    }
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <Card className="h-fit">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-300">
          New account
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Join KodiVault</h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Create a tenant, landlord, or admin profile. The current flow stores user
          data locally, but the request and response shape is designed to be replaced
          with backend endpoints later.
        </p>
        <div className="mt-8 space-y-4">
          {[
            "Tenant accounts can lock deposits and request release approval.",
            "Landlord accounts can review pending requests and approve or reject them.",
            "Admin accounts can monitor users, transactions, and platform readiness."
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-400" />
              <p className="text-sm text-slate-300">{item}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
          <div className="sm:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-300">
              Register
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Profile information</h2>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="firstName">
              First Name
            </label>
            <input
              id="firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className="input-field"
              placeholder="Amina"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="lastName">
              Last Name
            </label>
            <input
              id="lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              className="input-field"
              placeholder="Otieno"
              required
            />
          </div>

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
              placeholder="12345678"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="phoneNumber">
              Phone Number
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              className="input-field"
              placeholder="+254700000000"
              required
            />
          </div>

          <div className="sm:col-span-2">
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
              placeholder="Paste a Solana wallet address"
              required
            />
          </div>

          <div className="sm:col-span-2">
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

          <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-400">
              Already registered?{" "}
              <Link to="/login" className="font-semibold text-brand-300 hover:text-brand-200">
                Login
              </Link>
            </p>
            <button type="submit" className="btn-primary min-w-40" disabled={authLoading}>
              {authLoading ? "Creating..." : "Create Account"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default RegisterPage;
