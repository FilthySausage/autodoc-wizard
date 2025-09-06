window.Formatters = (() => {
  const fmtPath = (m, p) => `${m} ${p}`;
  const fmtBadgeClass = (type) => {
    if (type === 'KYC') return 'badge kyc';
    if (type === 'AML') return 'badge aml';
    if (type === 'WARN') return 'badge warn';
    return 'badge';
  };
  return { fmtPath, fmtBadgeClass };
})();
