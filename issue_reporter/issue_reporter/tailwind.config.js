module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: "#012a4a", // deep-navy
        secondary: "#2a6f97", // medium-blue
        accent: "#61a5c2", // light-blue
        
        // Background Colors
        background: "#f8fbff", // near-white-blue
        surface: "#e8f4f8", // light-blue-gray
        
        // Text Colors
        "text-primary": "#1a1a1a", // near-black
        "text-secondary": "#4a5568", // medium-gray
        
        // Status Colors
        success: "#10b981", // ocean-teal
        warning: "#f59e0b", // warm-amber
        error: "#ef4444", // clear-red
        
        // Additional Ocean Depth Variations
        "ocean-50": "#f0f9ff", // lightest-blue
        "ocean-100": "#e0f2fe", // very-light-blue
        "ocean-200": "#bae6fd", // light-blue
        "ocean-300": "#7dd3fc", // medium-light-blue
        "ocean-400": "#38bdf8", // medium-blue
        "ocean-500": "#0ea5e9", // standard-blue
        "ocean-600": "#0284c7", // medium-dark-blue
        "ocean-700": "#0369a1", // dark-blue
        "ocean-800": "#075985", // darker-blue
        "ocean-900": "#0c4a6e", // darkest-blue
      },
      fontFamily: {
        // Typography Standards
        sans: ['Source Sans 3', 'sans-serif'], // Body text
        heading: ['Inter', 'sans-serif'], // Headings
        caption: ['Inter', 'sans-serif'], // Captions
        mono: ['JetBrains Mono', 'monospace'], // Data/Code
        inter: ['Inter', 'sans-serif'],
        source: ['Source Sans 3', 'sans-serif'],
        jetbrains: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(1, 42, 74, 0.1)',
        'medium': '0 4px 6px rgba(1, 42, 74, 0.1)',
        'elevated': '0 10px 15px rgba(1, 42, 74, 0.1)',
        'custom': '0 1px 3px rgba(1, 42, 74, 0.1)',
        'custom-medium': '0 4px 6px rgba(1, 42, 74, 0.1)',
        'custom-elevated': '0 10px 15px rgba(1, 42, 74, 0.1)',
      },
      borderColor: {
        'custom': 'rgba(42, 111, 151, 0.2)',
        'ocean-border': 'rgba(42, 111, 151, 0.2)',
      },
      borderWidth: {
        'custom': '1px',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'ease-out': 'ease-out',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-up': 'slideUp 300ms ease-out',
        'pulse-subtle': 'pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      backdropBlur: {
        'xs': '2px',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.transition-micro': {
          transition: 'all 150ms ease-out',
        },
        '.transition-normal': {
          transition: 'all 200ms ease-out',
        },
        '.transition-slow': {
          transition: 'all 300ms ease-out',
        },
        '.text-gradient-ocean': {
          background: 'linear-gradient(135deg, #012a4a, #2a6f97)',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
          'background-clip': 'text',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}