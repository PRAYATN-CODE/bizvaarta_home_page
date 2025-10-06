import React, { FC } from 'react';

const Button: FC<{ children: React.ReactNode; primary?: boolean, className?: string }> = ({ children, primary = true, className }) => {
    return (
        <button
            className={` ${className}
      px-6 py-3 font-semibold text-sm transition-all duration-300 transform
      shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-opacity-50
      rounded-full
      ${primary
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary'
                    : 'bg-card text-accent border border-accent hover:bg-background-secondary focus:ring-accent'
                }
    `}
        >
            {children}
        </button>
    )
}

export default Button