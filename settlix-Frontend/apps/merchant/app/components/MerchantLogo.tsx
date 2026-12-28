export function MerchantLogo() {
  return (
    <div className="flex items-center gap-2.5 text-[26px] font-bold tracking-tight">
      <svg
        aria-hidden="true"
        width="32"
        height="34"
        viewBox="0 0 32 34"
        fill="none"
      >
        <path fill="var(--primary-light)" d="M9 2H32L25 12H2Z" />
        <path fill="var(--primary-hover)" d="M2 14H25L30 21H7Z" />
        <path fill="var(--primary-light)" d="M7 23H30L23 33H0Z" />
      </svg>
      Settlix
    </div>
  );
}
