import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Paleta principal de SectorIA
        brand: {
          dark:   '#1B4F72',  // Azul oscuro — encabezados, sidebar
          medium: '#2E86C1',  // Azul medio — botones primarios, links
          light:  '#AED6F1',  // Azul claro — backgrounds secundarios
          accent: '#E74C3C',  // Rojo — CTAs, alertas, urgencia
        },
        surface: {
          base:    '#FFFFFF',
          subtle:  '#F8F9FA',
          muted:   '#F1F3F5',
          border:  '#E9ECEF',
        },
        text: {
          primary:   '#2C3E50',
          secondary: '#5D6D7E',
          muted:     '#95A5A6',
          inverse:   '#FFFFFF',
        },
        // Colores de madurez digital
        maturity: {
          critico:     '#E74C3C',
          basico:      '#E67E22',
          desarrollo:  '#F1C40F',
          avanzado:    '#27AE60',
          lider:       '#2E86C1',
        },
        // Colores de estado del pipeline
        pipeline: {
          prospecto:  '#95A5A6',
          contactado: '#3498DB',
          diagnosticado: '#9B59B6',
          propuesta:  '#E67E22',
          negociacion: '#F39C12',
          ganado:     '#27AE60',
          perdido:    '#E74C3C',
        },
      },
      fontFamily: {
        // Títulos: Syne — bold, geométrica, con carácter
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        // Cuerpo: Plus Jakarta Sans — legible, moderna, profesional
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        // Datos/números: JetBrains Mono — monospace para tablas y KPIs
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        card:    '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        panel:   '0 10px 15px -3px rgb(0 0 0 / 0.07), 0 4px 6px -4px rgb(0 0 0 / 0.07)',
        modal:   '0 25px 50px -12px rgb(0 0 0 / 0.25)',
      },
      animation: {
        'fade-in':     'fadeIn 0.2s ease-in-out',
        'slide-up':    'slideUp 0.3s ease-out',
        'slide-down':  'slideDown 0.3s ease-out',
        'scale-in':    'scaleIn 0.2s ease-out',
        'pulse-soft':  'pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%':   { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.7' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '72': '18rem',
        '84': '21rem',
        '96': '24rem',
      },
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1440px',
      },
    },
  },
  plugins: [],
};

export default config;
