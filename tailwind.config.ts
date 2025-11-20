import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Light mode colors
        'light-bg': '#ffffff',
        'light-surface': '#f5f5f7',
        'light-surface-elevated': '#ffffff',
        'light-border': 'rgba(0, 0, 0, 0.08)',
        'light-border-hover': 'rgba(0, 0, 0, 0.12)',
        'light-text-primary': '#1d1d1f',
        'light-text-secondary': '#6e6e73',
        'light-text-tertiary': '#86868b',
        
        // Dark mode colors
        'dark-bg': '#000000',
        'dark-surface': '#1c1c1e',
        'dark-surface-elevated': '#2c2c2e',
        'dark-border': 'rgba(255, 255, 255, 0.12)',
        'dark-border-hover': 'rgba(255, 255, 255, 0.18)',
        'dark-text-primary': '#f5f5f7',
        'dark-text-secondary': '#98989d',
        'dark-text-tertiary': '#636366',
        
        // Brand colors
        'primary-light': '#007aff',
        'primary-light-hover': '#0051d5',
        'primary-dark': '#0a84ff',
        'primary-dark-hover': '#409cff',
        
        // Message colors
        'user-message-bg-light': '#007aff',
        'user-message-bg-dark': '#0a84ff',
        'ai-message-bg-light': '#f5f5f7',
        'ai-message-bg-dark': '#1c1c1e',
        
        // Error colors
        'error-light': '#ff3b30',
        'error-dark': '#ff453a',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'SF Pro Display',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      letterSpacing: {
        tighter: '-0.02em',
        tight: '-0.01em',
      },
      borderRadius: {
        'message': '18px',
        'input': '14px',
        'button': '12px',
      },
      boxShadow: {
        'sm-light': '0 1px 3px rgba(0, 0, 0, 0.06)',
        'md-light': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'lg-light': '0 12px 48px rgba(0, 0, 0, 0.12)',
        'sm-dark': '0 1px 3px rgba(0, 0, 0, 0.3)',
        'md-dark': '0 4px 12px rgba(0, 0, 0, 0.4)',
        'lg-dark': '0 12px 48px rgba(0, 0, 0, 0.6)',
        'focus-light': '0 0 0 4px rgba(0, 122, 255, 0.1)',
        'focus-dark': '0 0 0 4px rgba(10, 132, 255, 0.15)',
      },
      animation: {
        'slide-in': 'slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-down': 'slideDown 0.3s ease',
      },
      keyframes: {
        slideIn: {
          from: {
            opacity: '0',
            transform: 'translateY(15px) scale(0.95)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0) scale(1)',
          },
        },
        slideDown: {
          from: {
            opacity: '0',
            transform: 'translateY(-10px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
    },
  },
  plugins: [],
}

export default config

