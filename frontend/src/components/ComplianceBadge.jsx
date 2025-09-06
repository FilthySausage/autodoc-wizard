window.ComplianceBadge = function ComplianceBadge({ type }) {
  const cls = window.Formatters.fmtBadgeClass(type);
  return <span className={cls}>{type}</span>;
};
