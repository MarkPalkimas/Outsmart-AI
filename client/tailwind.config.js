/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Core palette — 60/30/10 AI theme
        primary:       '#A855F7',
        'primary-dark':'#22D3EE',
        'primary-light':'#4A2B86',

        success:       '#22C55E',
        'success-dark':'#16A34A',
        'success-light':'#082717',

        warning:       '#22D3EE',
        'warning-dark':'#06B6D4',
        'warning-light':'#0B2431',

        danger:        '#FB7185',
        'danger-dark': '#F43F5E',
        'danger-light':'#34111B',

        surface:       '#24124D',
        'surface-alt': '#0A001F',
        'surface-raised':'#312066',

        border:        '#6A44B3',
        'border-strong':'#8D66E4',

        'text-primary':  '#F9FAFB',
        'text-secondary':'#E5E7EB',
        'text-muted':    '#B5C3E0',

        tier1: '#22D3EE',
        tier2: '#A855F7',
        tier3: '#22C55E',
        tier4: '#22D3EE',

        gold:      '#22D3EE',
        'gold-dark':'#06B6D4',
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },

      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },

      borderRadius: {
        'sm':  '0.375rem',
        'md':  '0.5rem',
        'lg':  '0.75rem',
        'xl':  '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },

      boxShadow: {
        'xs':         '0 1px 2px rgba(22, 8, 50, 0.18)',
        'sm':         '0 1px 3px rgba(22, 8, 50, 0.2), 0 6px 16px rgba(64, 34, 120, 0.14)',
        'card':       '0 8px 22px rgba(18, 6, 47, 0.24), 0 18px 40px rgba(64, 34, 120, 0.16)',
        'card-hover': '0 12px 28px rgba(18, 6, 47, 0.28), 0 24px 48px rgba(64, 34, 120, 0.22)',
        'card-lg':    '0 16px 34px rgba(18, 6, 47, 0.28), 0 30px 60px rgba(64, 34, 120, 0.24)',
        'button':     '0 12px 24px rgba(168, 85, 247, 0.3)',
        'glow-blue':  '0 0 0 3px rgba(34, 211, 238, 0.22)',
        'glow-green': '0 0 0 3px rgba(34, 197, 94, 0.25)',
        'inner':      'inset 0 1px 3px rgba(0, 0, 0, 0.24)',
      },

      backgroundImage: {
        'gradient-primary':  'linear-gradient(135deg, #C084FC 0%, #A855F7 58%, #22D3EE 100%)',
        'gradient-success':  'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)',
        'gradient-warning':  'linear-gradient(135deg, #22D3EE 0%, #06B6D4 100%)',
        'gradient-danger':   'linear-gradient(135deg, #FB7185 0%, #F43F5E 100%)',
        'gradient-dark':     'linear-gradient(135deg, #0A001F 0%, #1A0B3C 100%)',
        'gradient-tier1':    'linear-gradient(135deg, #22D3EE 0%, #A855F7 100%)',
        'gradient-tier2':    'linear-gradient(135deg, #A855F7 0%, #22D3EE 100%)',
        'gradient-tier3':    'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)',
        'gradient-tier4':    'linear-gradient(135deg, #A855F7 0%, #22D3EE 100%)',
        'gradient-xp':       'linear-gradient(90deg, #A855F7 0%, #22D3EE 100%)',
        'gradient-surface':  'linear-gradient(180deg, #24124D 0%, #312066 100%)',
      },

      animation: {
        'bounce-in':      'bounceIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'slide-up':       'slideUp 0.3s ease-out',
        'fade-in':        'fadeIn 0.2s ease-out',
        'fade-up':        'fadeUp 1.5s ease-out forwards',
        'shake':          'shake 0.45s ease-in-out',
        'pulse-fire':     'pulseFire 2s ease-in-out infinite',
        'pop-in':         'popIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'xp-burst':       'xpBurst 1.4s ease-out forwards',
        'glow-pulse':     'glowPulse 2s ease-in-out infinite',
        'subtle-bounce':  'subtleBounce 2.5s ease-in-out infinite',
        'float':          'float 3s ease-in-out infinite',
        'spin-slow':      'spin 3s linear infinite',
      },

      keyframes: {
        bounceIn: {
          '0%':   { transform: 'scale(0.75)', opacity: '0' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
        slideInRight: {
          '0%':   { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)',     opacity: '1' },
        },
        slideUp: {
          '0%':   { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',     opacity: '1' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%':   { transform: 'translateY(0)',     opacity: '1' },
          '100%': { transform: 'translateY(-60px)', opacity: '0' },
        },
        shake: {
          '0%, 100%':              { transform: 'translateX(0)' },
          '15%, 45%, 75%':         { transform: 'translateX(-6px)' },
          '30%, 60%, 90%':         { transform: 'translateX(6px)' },
        },
        pulseFire: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%':      { transform: 'scale(1.12)' },
        },
        popIn: {
          '0%':   { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)',   opacity: '1' },
        },
        xpBurst: {
          '0%':   { transform: 'scale(0.6) translateY(0)',    opacity: '0' },
          '25%':  { transform: 'scale(1.2) translateY(0)',    opacity: '1' },
          '65%':  { transform: 'scale(1)   translateY(-8px)', opacity: '1' },
          '100%': { transform: 'scale(1)   translateY(-24px)',opacity: '0' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(34, 211, 238, 0.35)' },
          '50%':      { boxShadow: '0 0 0 10px rgba(34, 211, 238, 0)' },
        },
        subtleBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-5px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
      },

      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
