export const STATUS_META = {
  locked: {
    label: "Locked",
    classes:
      "border-yellow-400/30 bg-yellow-400/15 text-yellow-200 ring-1 ring-inset ring-yellow-400/30"
  },
  pending: {
    label: "Pending Approval",
    classes:
      "border-blue-400/30 bg-blue-400/15 text-blue-200 ring-1 ring-inset ring-blue-400/30"
  },
  released: {
    label: "Released",
    classes:
      "border-emerald-400/30 bg-emerald-400/15 text-emerald-200 ring-1 ring-inset ring-emerald-400/30"
  },
  rejected: {
    label: "Rejected",
    classes:
      "border-rose-400/30 bg-rose-400/15 text-rose-200 ring-1 ring-inset ring-rose-400/30"
  }
};

export function getStatusMeta(status) {
  return STATUS_META[status] || STATUS_META.pending;
}
