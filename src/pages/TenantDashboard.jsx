import { useMemo, useState } from "react";
import Card from "../components/Card";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import StatusBadge from "../components/StatusBadge";
import { useAppContext } from "../context/AppContext";
import { formatCurrency, formatDate } from "../utils/formatters";

function TenantDashboard() {
  const {
    currentUser,
    lease,
    tenantTransactions,
    actionLoading,
    lockDeposit,
    requestRelease
  } = useAppContext();
  const hasLease = Boolean(lease);
  const [depositAmount, setDepositAmount] = useState(lease?.depositRequired?.toString() || "");

  const latestTransaction = tenantTransactions[0];
  const totals = useMemo(
    () => ({
      locked: tenantTransactions.filter((item) => item.status === "locked").length,
      pending: tenantTransactions.filter((item) => item.status === "pending").length,
      released: tenantTransactions.filter((item) => item.status === "released").length
    }),
    [tenantTransactions]
  );

  const handleLockDeposit = async (event) => {
    event.preventDefault();
    await lockDeposit(depositAmount);
    setDepositAmount(lease?.depositRequired?.toString() || "");
  };

  const handleRequestRelease = async () => {
    if (!latestTransaction || latestTransaction.status !== "locked") {
      return;
    }

    await requestRelease(latestTransaction.id);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Tenant Dashboard"
        title={`Welcome back, ${currentUser.firstName}`}
        description="Track your lease, lock a deposit into escrow, and monitor every status update from submission to release."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Active lease", hasLease ? `${lease.propertyName} | ${lease.unitName}` : "No lease connected"],
          ["Required deposit", hasLease ? formatCurrency(lease.depositRequired) : "--"],
          ["Escrow status", latestTransaction ? latestTransaction.status : "No activity"]
        ].map(([label, value]) => (
          <Card key={label}>
            <p className="text-sm text-slate-400">{label}</p>
            <div className="mt-3 text-lg font-semibold text-white">
              {label === "Escrow status" && latestTransaction ? (
                <StatusBadge status={latestTransaction.status} />
              ) : (
                value
              )}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <SectionHeader
            eyebrow="Lease Details"
            title="Current rental agreement"
            description="This panel is now backend-ready and shows empty states until a lease record is loaded."
          />
          {hasLease ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-slate-400">Tenant</p>
                <p className="mt-2 text-base font-semibold text-white">{lease.tenantName}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-slate-400">Landlord</p>
                <p className="mt-2 text-base font-semibold text-white">{lease.landlordName}</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-slate-400">Lease term</p>
                <p className="mt-2 text-base font-semibold text-white">
                  {formatDate(lease.startDate)} - {formatDate(lease.endDate)}
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-slate-400">Monthly rent</p>
                <p className="mt-2 text-base font-semibold text-white">
                  {formatCurrency(lease.monthlyRent)}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-6">
              <EmptyState
                title="No active lease loaded"
                description="Connect your backend lease endpoint to populate the tenant dashboard and enable escrow actions."
              />
            </div>
          )}
        </Card>

        <Card>
          <SectionHeader
            eyebrow="Escrow Action"
            title="Lock deposit funds"
            description="This action stays available for integration, but it now waits for a real lease record instead of seeded data."
          />
          <form className="mt-6 space-y-4" onSubmit={handleLockDeposit}>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="amount">
                Deposit amount
              </label>
              <input
                id="amount"
                type="number"
                min="1"
                value={depositAmount}
                onChange={(event) => setDepositAmount(event.target.value)}
                className="input-field"
                placeholder="Enter deposit amount"
              />
            </div>
            <button
              type="submit"
              className="btn-primary w-full"
              disabled={actionLoading || !hasLease || !depositAmount}
            >
              {actionLoading ? "Processing..." : "Lock Deposit"}
            </button>
          </form>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-sm text-slate-400">Release workflow</p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-white">
                  {latestTransaction
                    ? "Latest deposit transaction is ready for review."
                    : "No deposits available for release review yet."}
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Tenants can request release once a deposit has been locked.
                </p>
              </div>
              <button
                type="button"
                onClick={handleRequestRelease}
                className="btn-secondary"
                disabled={actionLoading || latestTransaction?.status !== "locked" || !hasLease}
              >
                Request Release
              </button>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <SectionHeader
            eyebrow="Status Overview"
            title="Escrow performance"
            description="A quick readout of how deposits are progressing through the platform."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["Locked", totals.locked],
              ["Pending", totals.pending],
              ["Released", totals.released]
            ].map(([title, count]) => (
              <div key={title} className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-slate-400">{title}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{count}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionHeader
            eyebrow="Transaction History"
            title="Recent escrow activity"
            description="This table is empty by default and ready for live backend transaction records."
          />
          <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
            {tenantTransactions.length ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                  <thead className="bg-white/[0.03] text-slate-400">
                    <tr>
                      <th className="px-4 py-3 font-medium">Amount</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium">Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {tenantTransactions.map((transaction) => (
                      <tr key={transaction.id} className="bg-slate-950/30">
                        <td className="px-4 py-4 font-medium text-white">
                          {formatCurrency(transaction.amount)}
                        </td>
                        <td className="px-4 py-4">
                          <StatusBadge status={transaction.status} />
                        </td>
                        <td className="px-4 py-4 text-slate-300">
                          {formatDate(transaction.date)}
                        </td>
                        <td className="px-4 py-4 text-slate-300">{transaction.reference}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-4">
                <EmptyState
                  title="No transactions yet"
                  description="Tenant transaction history will appear here once your backend starts returning escrow records."
                />
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default TenantDashboard;
