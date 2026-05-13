const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-left">
          <span className="footer-logo">JT</span>
          <span className="footer-copy">
            © {year} Jithin B Thomas
          </span>
        </div>
        <div className="footer-right">
          <span className="footer-built">
            Built with React + TypeScript
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
