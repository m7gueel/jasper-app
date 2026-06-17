import Link from "next/link";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

function HomeIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      width={16}
      height={16}
      className="block shrink-0 text-[#b4b4b4]"
    >
      <path
        d="M8.00001 4.12683L11.3333 7.12683V12.3335H10V8.3335H6.00001V12.3335H4.66668V7.12683L8.00001 4.12683ZM8.00001 2.3335L1.33334 8.3335H3.33334V13.6668H7.33334V9.66683H8.66668V13.6668H12.6667V8.3335H14.6667L8.00001 2.3335Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={16}
      height={16}
      className="block shrink-0 text-[#b4b4b4]"
    >
      <path
        d="M9.70498 6L8.29498 7.41L12.875 12L8.29498 16.59L9.70498 18L15.705 12L9.70498 6Z"
        fill="currentColor"
      />
    </svg>
  );
}

type Props = {
  items: BreadcrumbItem[];
  className?: string;
  transparent?: boolean;
  embedded?: boolean;
};

export default function PageBreadcrumb({
  items,
  className,
  transparent = false,
  embedded = false,
}: Props) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "w-full pt-[108px] md:pt-[74px]",
        transparent ? "relative z-10 bg-transparent" : "relative bg-[#141414]",
        className
      )}
    >
      <div
        className={cn(
          "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1",
          embedded ? "py-2" : "mx-auto max-w-[1280px] px-4 py-3 md:px-6"
        )}
      >
        <HomeIcon />

        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 && <ChevronIcon />}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="text-sm leading-5 text-[#b4b4b4] no-underline transition-colors hover:text-white/85"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={cn(
                    "text-sm leading-5 text-white/75",
                    isLast && "max-w-[min(100%,36rem)] truncate"
                  )}
                >
                  {item.label}
                </span>
              )}
            </Fragment>
          );
        })}
      </div>
    </nav>
  );
}
