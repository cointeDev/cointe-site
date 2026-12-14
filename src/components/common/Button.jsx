import { Link } from "react-router-dom";

const VARIANT_CLASSES = {
  primary:
    "bg-brand-hero text-white shadow-[0_4px_8px_rgba(0,93,144,0.25)] hover:bg-brand-ocean",
  secondary:
    "bg-white text-[#18181B] ring-1 ring-[#B2B2B2]/63 ring-inset hover:bg-slate-50 hover:ring-[#B2B2B2]",
};

/**
 * Botão institucional reutilizável com renderização polimórfica
 * (`Link` para rotas internas, `a` para âncoras/externos ou `button`).
 */
export function Button({
  children,
  variant = "primary",
  to,
  href,
  icon = null,
  iconPosition = "left",
  type = "button",
  className = "",
  ...rest
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary;
  const classes = [
    "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] leading-[22.5px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-hero",
    variantClass,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon && iconPosition === "left" && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
