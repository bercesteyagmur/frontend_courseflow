import "./Footer.css";
import BrandLogo from "./BrandLogo";

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <BrandLogo variant="footer" />
        <div className="footer-copyright">
          <p>© 2025 CourseFlow. Empowering learners everywhere.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
