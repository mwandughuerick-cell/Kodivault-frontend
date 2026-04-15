import Card from "../components/Card";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";
import StatusBadge from "../components/StatusBadge";
import { useAppContext } from "../context/AppContext";
import { formatCurrency, formatDate } from "../utils/formatters";

function AdminDashboard() {
  const { adminSummary, currentUser, lease, transactions, users } = useAppContext();
  const recentTransactions = [...transactions]
    .sort((left, right) => new Date(right.date) - new Date(left.date))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Admin Dashboard"
        title={`Platform control for ${currentUser.firstName}`}
        description="Monitor registered accounts, escrow activity, and integration readiness from a single operations view."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Registered users", adminSummary.userCount],
          ["Tenants", adminSummary.tenantCount],
          ["Landlords", adminSummary.landlordCount],
          ["Pending approvals", adminSummary.pendingCount]
        ].map(([label, value]) => (
          <Card key={label}>
            <p className="text-sm text-slate-400">{label}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <SectionHeader
            eyebrow="Accounts"
            title="User directory"
            description="This list mirrors the user collection that a backend admin endpoint would return."
          />
          <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
            {users.length ? (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                  <thead className="bg-white/[0.03] text-slate-400">
                    <tr>
                      <th className="px-4 py-3 font-medium">Name</th>
                      <th className="px-4 py-3 font-medium">Role</th>
                      <th className="px-4 py-3 font-medium">National ID</th>
                      <th className="px-4 py-3 font-medium">Wallet</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {users.map((user) => (
                      <tr key={user.id} className="bg-slate-950/30">
                        <td className="px-4 py-4 font-medium text-white">
                          {user.firstName} {user.lastName}
                        </td>
                        <td className="px-4 py-4 text-slate-300 capitalize">{user.role}</td>
                        <td className="px-4 py-4 text-slate-300">{user.nationalId}</td>
                        <td className="px-4 py-4 text-slate-300">{user.walletAddress}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-4">
                <EmptyState
                  title="No users available"
                  description="Once authentication is connected or users register, they will appear here."
                />
              </div>
            )}
          </div>
        </Card>

        <Card>
          <SectionHeader
            eyebrow="System Overview"
            title="Integration readiness"
            description="A compact summary of the backend-facing data areas this frontend expects."
          />
          <div className="mt-6 space-y-4">
            {[
              ["Lease loaded", lease ? "Yes" : "No"],
              ["Transactions", adminSummary.transactionCount],
              ["Admin accounts", adminSummary.adminCount],
              ["Escrow volume", formatCurrency(transactions.reduce((sum, entry) => sum + Number(entry.amount || 0), 0))]
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-white/[0.03] p-4">
                <p className="text-sm text-slate-400">{label}</p>
                <p className="mt-2 text-base font-semibold text-white">{value}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-brand-400/20 bg-brand-500/10 p-4">
              <p className="text-sm font-semibold text-white">Backend handoff note</p>
              <p className="mt-2 text-sm text-slate-300">
                Replace the service functions in `src/utils/appService.js` with real API calls and hydrate `lease`, `users`, and `transactions` from your backend responses.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <SectionHeader
          eyebrow="Recent Activity"
          title="Latest escrow events"
          description="Useful for admin review once your backend begins supplying real transaction activity."
        />
        <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
          {recentTransactions.length ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-white/10 text-left text-sm">
                <thead className="bg-white/[0.03] text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Reference</th>
                    <th className="px-4 py-3 font-medium">Amount</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {recentTransactions.map((transaction) => (
                    <tr key={transaction.id} className="bg-slate-950/30">
                      <td className="px-4 py-4 text-slate-300">{transaction.reference}</td>
                      <td className="px-4 py-4 text-white">
                        {formatCurrency(transaction.amount)}
                      </td>
                      <td className="px-4 py-4">
                        <StatusBadge status={transaction.status} />
                      </td>
                      <td className="px-4 py-4 text-slate-300">
                        {formatDate(transaction.date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-4">
              <EmptyState
                title="No platform activity yet"
                description="Transaction events will appear here after the backend starts feeding escrow data."
              />
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

export default AdminDashboard;
