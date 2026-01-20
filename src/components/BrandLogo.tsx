import { Link } from "react-router-dom";
import "./BrandLogo.css";
import { BrandLogoProps } from "../types/miscTypes";

export default function BrandLogo({ variant = "header" }: BrandLogoProps) {
  const className =
    variant === "header"
      ? "brand-logo-container header-brand"
      : "brand-logo-container footer-brand";

  return (
    <Link to="/" className={className}>
      <img
        src="/img/heroicons-outline_book-open.png"
        alt="CourseFlow logo"
        className="brand-logo-img"
      />
      <span className="brand-logo-text">CourseFlow</span>
    </Link>
  );
}
