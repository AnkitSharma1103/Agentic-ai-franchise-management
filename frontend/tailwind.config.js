export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0D9488',
        secondary: '#14B8A6',
        navy: '#0B1E3D',
        canvas: '#F4F7FA',
        ink: '#0F172A',
        muted: '#64748B',
        line: '#E2E8F0',
        success: '#16A34A',
        warning: '#D97706',
        danger: '#EF4444',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 1px 2px rgba(11,30,61,.04), 0 4px 16px rgba(11,30,61,.06)' },
    },
  },
  plugins: [],
}
