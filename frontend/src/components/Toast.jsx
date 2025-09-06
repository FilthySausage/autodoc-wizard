window.Toast = function Toast({ toast, onClose }) {
  if (!toast) return null;
  return (
    <div className="toast" role="alert" onClick={onClose}>
      <strong style={{marginRight: 6}}>{toast.type === 'success' ? '✓' : '•'}</strong>
      {toast.msg}
    </div>
  );
};
