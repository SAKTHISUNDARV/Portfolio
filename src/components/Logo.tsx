import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = '' }) => {
  const gradientId = React.useId();

  return (
    <svg
      className={`w-[40px] h-[25px] min-[380px]:w-[46px] min-[380px]:h-[28px] sm:w-[50px] sm:h-[30px] shrink-0 ${className}`}
      viewBox="0 0 200 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sakthi Sundar SS monogram"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="200" y2="130" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7C3AED" />
          <stop offset="1" stopColor="#5B21B6" />
        </linearGradient>
      </defs>
      <path
        d="M39 4H104L85 27H42C37 27 34 31 34 37C34 42 37 46 43 48L87 49C100 50 111 60 115 73C116 79 113 86 108 92C101 103 89 111 74 111H5L25 88H80C85 88 88 84 88 80C88 75 85 71 81 69L37 68C25 68 17 64 12 56C7 49 9 34 14 22C17 16 20 12 24 10C28 6 33 4 39 4Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M131 4H193L175 27H134C130 27 127 30 126 35C125 39 127 44 132 47L167 49C180 51 188 60 190 73C192 82 188 91 182 98C175 106 166 111 156 111H112L82 123L110 103L128 85V88H157C162 88 166 84 166 79C166 74 163 70 159 69L134 68C123 67 114 62 107 55C101 49 98 42 98 35C98 29 101 23 107 18C114 10 122 6 131 4Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
};
