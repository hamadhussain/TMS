import PropTypes from "prop-types";
import classNames from "classnames";

export const MatIcon = ({ iconName, size = "regular", className, variant = 'material-icons-outlined', style, }) => {
  
  const iconClasses = classNames(
    variant === "filled" ? `material-icons` : `material-icons-outlined`,
    className
  );

  return (
    <span
      className={iconClasses}
      style={{
        ...style,
        fontSize: size === "small" ? "18px" : size === "large" ? "27px" : "24px",
        // color: color === "text.main" ? "var(--clr-text-primary)" : "var(--clr-text-secondary)",
      }}
    >
      {iconName}
    </span>
  );
};

MatIcon.propTypes = {
  iconName: PropTypes.string,
  size: PropTypes.oneOf(["small", "regular", "large"]),
  className: PropTypes.string,
};
