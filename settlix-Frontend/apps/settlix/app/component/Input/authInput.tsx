import { useState } from "react";


interface AuthInput {
    value: string;
    name: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function AuthInput({ value, onChange, name }: AuthInput) {
  const [visible, setVisible] = useState(false);
  const password = name === "password";

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold">
        {password ? "Password" : "Email address"}
      </label>
      <div className="mt-2 flex h-12 items-center rounded-[9px] border border-[#d6dbea] bg-white px-3.5 text-(--text-secondary) shadow-xs focus-within:border-(--primary) focus-within:ring-3 focus-within:ring-[#674ce81a]">
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        >
          {password ? (
            <>
              <rect x="4" y="10" width="16" height="11" rx="2" />
              <path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3" />
            </>
          ) : (
            <>
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m3 6 9 7 9-7" />
            </>
          )}
        </svg>
        <input
          required
          id={name}
          name={name}
          type={visible ? "text" : name}
          autoComplete={password ? "current-password" : "username"}
          placeholder={
            password ? "Enter your password" : "Enter your email address"
          }
          className="h-full min-w-0 flex-1 px-3 text-base text-(--text-primary) outline-none placeholder:text-[#838ba0] sm:text-sm"
          value={value}
          onChange={onChange}
        />
        {password && (
          <button
            type="button"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible(!visible)}
            className="-mr-2 grid size-9 cursor-pointer place-items-center rounded-md hover:text-(--primary)"
          >
            <svg
              aria-hidden="true"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
              <circle cx="12" cy="12" r="3" />
              {visible && <path d="M3 3l18 18" />}
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
