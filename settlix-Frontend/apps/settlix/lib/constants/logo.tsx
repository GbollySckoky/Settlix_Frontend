import React from "react";

const Logo = () => {
  return (
    <div>
      <svg
        width="32"
        height="34"
        viewBox="0 0 32 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path fill="var(--primary-light)" d="M9 2H32L25 12H2Z" />
        <path fill="var(--primary-hover)" d="M2 14H25L30 21H7Z" />
        <path fill="var(--primary-light)" d="M7 23H30L23 33H0Z" />
      </svg>
    </div>
  );
};

export default Logo;
