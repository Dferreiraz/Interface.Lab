/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './barbearia/index.html',
    './consulta-de-cep/index.html',
    './e-commerce/index.html',
    './fintech/index.html',
    './loja-de-limpeza/index.html',
    './loja-do-celular/index.html',
    './src/**/*.{js,css}'
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          bg: '#0a0a0f',
          surface: '#15151f',
          card: '#1a1a26',
          text: '#f8fafc',
          muted: '#94a3b8',
          border: '#2a2a3a'
        },
        fintech: {
          DEFAULT: '#9130F4',
          dark: '#121139',
          hover: '#7a20d6',
          muted: '#a0a0b0'
        },
        'loja-celular': '#f5d800',
        cep: '#38ef7d',
        ecommerce: '#B0CB1F',
        limpeza: {
          DEFAULT: '#0066FF',
          dark: '#0361ec',
          light: '#68a4ff',
          secondary: '#004B91',
          ink: '#1f2937',
          muted: '#50545c'
        },
        barbearia: {
          DEFAULT: '#F5C518',
          dark: '#c9a200',
          light: '#ffe066',
          black: '#0a0a0a',
          surface: '#111111',
          surface2: '#1a1a1a',
          surface3: '#222222',
          gray: '#2a2a2a',
          gray2: '#3a3a3a',
          text: '#e8e8e8',
          muted: '#888888',
          red: '#c0392b'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Bebas Neue', 'sans-serif'],
        heading: ['Playfair Display', 'serif'],
        body: ['Montserrat', 'sans-serif']
      },
      borderRadius: {
        card: '14px'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' }
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        'fade-in-down': {
          from: { opacity: '0', transform: 'translateY(-20px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'fade-up': 'fade-up 0.8s ease both',
        'fade-up-delay': 'fade-up 0.8s 0.15s ease both',
        'fade-in-down': 'fade-in-down 0.6s ease both',
        'fade-in': 'fade-in 0.4s ease forwards',
        'fade-in-up': 'fade-in-up 0.6s ease both'
      }
    }
  },
  plugins: [],
  corePlugins: {
    // Os CSS dos projetos trazem seus próprios resets; o hub usa um reset
    // escopado em src/input.css para não vazar estilos para as demos.
    preflight: false
  }
}
