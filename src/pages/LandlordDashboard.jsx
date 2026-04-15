import Card from "../components/Card";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import StatusBadge from "../components/StatusBadge";
import { useAppContext } from "../context/AppContext";
import { formatCurrency, formatDate } from "../utils/formatters";

function LandlordDashboard() {
  const { currentUser, lease, landlordRequests, actionLoading, resolveRelease } =
    useAppContext();

  const pendingRequests = landlordRequests.filter((entry) => entry.status === "pending");
  const totalValue = landlordRequests.reduce((sum, item) => sum + Number(item.amount), 0);
  const hasLease = Boolean(lease);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Landlord Dashboard"
        title={`Portfolio view for ${currentUser.firstName}`}
        description="Review tenant escrow requests, make release decisions, and monitor the lifecycle of every deposit."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-400">Managed property</p>
          <p className="mt-3 text-lg font-semibold text-white">
            {hasLease ? `${lease.propertyName} | ${lease.unitName}` : "No property linked"}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Pending approvals</p>
          <p className="mt-3 text-3xl font-semibold text-white">{pendingRequests.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Escrow volume</p>
          <p className="mt-3 text-3xl font-semibold text-white">{formatCurrency(totalValue)}</p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <SectionHeader
            eyebrow="Tenant Requests"
            title="Release approvals"
            description="Pending requests represent deposits that tenants have asked to release from escrow."
          />
          <div className="mt-6 space-y-4">
            {pendingRequests.length ? (
              pendingRequests.map((request) => (
                <div
                  key={request.id}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="text-lg font-semibold text-white">
                          {lease?.tenantName || "Unknown tenant"}
                        </p>
                        <StatusBadge status={request.status} />
                      </div>
                      <p className="mt-2 text-sm text-slate-400">
                        Request reference: {request.reference}
                      </p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                            Amount
                          </p>
                          <p className="mt-1 text-sm font-medium text-white">
                            {formatCurrency(request.amount)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                            Submitted
                          </p>
                          <p className="mt-1 text-sm font-medium text-white">
                            {formatDate(request.date)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                            Property
                          </p>
                          <p className="mt-1 text-sm font-medium text-white">
                            {lease?.unitName || "--"}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => resolveRelease(request.id, false)}
                        className="btn-secondary"
                        disabled={actionLoading}
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => resolveRelease(request.id, true)}
                        className="btn-primary"
                        disabled={actionLoading}
                      >
                        Approve
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState
                title="No pending release requests"
                description="When a tenant submits a release request, it will appear here for approval."
              />
            )}
          </div>
        </Card>

        <Card>
          <SectionHeader
            eyebrow="Lease Snapshot"
            title="Current tenant relationship"
            description="This panel remains empty until the backend provides a landlord lease record."
          />
          <div className="mt-6 space-y-4">
            {hasLease ? (
              [
                ["Tenant", lease.tenantName],
                ["Lease window", `${formatDate(lease.startDate)} - ${formatDate(lease.endDate)}`],
                ["Monthly rent", formatCurrency(lease.monthlyRent)],
                ["Deposit target", formatCurrency(lease.depositRequired)]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-white/[0.03] p-4">
                  <p className="text-sm text-slate-400">{label}</p>
                  <p className="mt-2 text-base font-semibold text-white">{value}</p>
                </div>
              ))
            ) : (
              <EmptyState
                title="No lease connected"
                description="Once the backend provides lease details, this panel will show the current tenant relationship."
              />
            )}
          </div>
        </Card>
      </div>

      <Card>
        <SectionHeader
          eyebrow="Transaction History"
          title="All escrow records"
          description="This table is ready to be connected to a backend transactions endpoint later."
        />
        <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
          {landlordRequests.length ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                <thead className="bg-white/[0.03] text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Tenant</th>
                    <th className="px-4 py-3 font-medium">Amount</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="px-4 py-3 font-medium">Reference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {landlordRequests.map((transaction) => (
                    <tr key={transaction.id} className="bg-slate-950/30">
                      <td className="px-4 py-4 font-medium text-white">
                        {lease?.tenantName || "Unknown tenant"}
                      </td>
                      <td className="px-4 py-4 text-white">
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
                title="No escrow records yet"
                description="Landlord transaction history will show once the backend begins returning escrow records."
              />
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

export default LandlordDashboard;
