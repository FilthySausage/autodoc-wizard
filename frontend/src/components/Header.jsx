window.Header = function Header() {
  return (
    <div className="header container" style={{paddingTop: 18}}>
      <div className="brand">
        <img src="./src/assets/logo.svg" alt="logo" />
        <div>
          <div style={{fontWeight:700}}>AutoDoc Wizard</div>
          <div className="small">Docs that think compliance</div>
        </div>
      </div>
      <div className="pill">Prototype mode (hardcoded)</div>
    </div>
  );
};
