import { AnchorHTMLAttributes, forwardRef } from "react";
import { useTranslation } from "react-i18next";

type SkipToContentLinkProps = {
  targetId?: string;
  label?: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;

const baseClasses =
  "sr-only focus:not-sr-only focus:outline-none focus-visible:ring-2 focus-visible:ring-primary p-2 bg-white dark:bg-gray-900 rounded";

const SkipToContentLink = forwardRef<HTMLAnchorElement, SkipToContentLinkProps>(
  ({ targetId = "main-content", label, className = "", href, ...rest }, ref) => {
    const { t } = useTranslation();

    const effectiveHref = href ?? `#${targetId}`;
    const content = label ?? t("common.skipToMain");
    const combinedClassName = className
      ? `${baseClasses} ${className}`.trim()
      : baseClasses;

    return (
      <a ref={ref} href={effectiveHref} className={combinedClassName} {...rest}>
        {content}
      </a>
    );
  }
);

SkipToContentLink.displayName = "SkipToContentLink";

export default SkipToContentLink;
