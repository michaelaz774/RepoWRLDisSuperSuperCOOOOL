/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        grass: { light: '#8FE060', DEFAULT: '#5FBF3B', dark: '#3E8E22' },
        dirt: { light: '#A97142', DEFAULT: '#8B5A2B', dark: '#5C3A1B' },
        stone: { light: '#B8B8B8', DEFAULT: '#8F8F8F', dark: '#5A5A5A' },
        sky: { light: '#BDE8FF', DEFAULT: '#7EC8F0', deep: '#4A9BD9' },
        diamond: { light: '#7FF7EA', DEFAULT: '#33E0CE', dark: '#12A99A' },
        redstone: { light: '#FF6659', DEFAULT: '#E53935', dark: '#A32020' },
        gold: { light: '#FFDD55', DEFAULT: '#FFC825', dark: '#C68F00' },
        emerald: { DEFAULT: '#2FCC5B' },
        xp: { DEFAULT: '#80E51A' },
        obsidian: { light: '#3A2C52', DEFAULT: '#241A38', dark: '#150F22' },
        bedrock: { DEFAULT: '#2B2B2B' },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'ui-monospace', 'monospace'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        sun: '0 0 40px 8px rgba(255, 200, 37, 0.55)',
        panel: '0 12px 0 0 rgba(0, 0, 0, 0.25)',
      },
      keyframes: {
        'block-pop': {
          '0%': { transform: 'scale(0) translateY(-1.5rem)', opacity: '0' },
          '60%': { transform: 'scale(1.12) translateY(0.15rem)', opacity: '1' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        'rise-in': {
          '0%': { transform: 'translateY(1.5rem)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'sky-fade': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'terrain-rise': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'float-bob': {
          '0%, 100%': { transform: 'translateY(-6px)' },
          '50%': { transform: 'translateY(8px)' },
        },
        'cloud-drift': {
          '0%': { transform: 'translateX(-40px)' },
          '100%': { transform: 'translateX(40px)' },
        },
        'particle-burst': {
          '0%': {
            transform: 'translate(-50%, -50%) scale(1)',
            opacity: '1',
          },
          '100%': {
            transform:
              'translate(calc(-50% + var(--px, 0px)), calc(-50% + var(--py, -48px))) scale(0)',
            opacity: '0',
          },
        },
        'toast-in': {
          '0%': { transform: 'translateX(120%)', opacity: '0' },
          '70%': { transform: 'translateX(-4%)', opacity: '1' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'xp-fill': {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'heart-beat': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
        },
      },
      animation: {
        'block-pop': 'block-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'rise-in': 'rise-in 0.6s ease-out both',
        'sky-fade': 'sky-fade 0.8s ease-out both',
        'terrain-rise': 'terrain-rise 0.7s 0.1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'float-bob': 'float-bob 4s ease-in-out infinite',
        'cloud-drift': 'cloud-drift 24s ease-in-out infinite alternate',
        'particle-burst': 'particle-burst 0.55s ease-out forwards',
        'toast-in': 'toast-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'xp-fill': 'xp-fill 1.6s 1.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'heart-beat': 'heart-beat 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
