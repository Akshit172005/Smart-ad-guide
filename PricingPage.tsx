@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 240 10% 3.9%;

    --card: 0 0% 100%;
    --card-foreground: 240 10% 3.9%;

    --popover: 0 0% 100%;
    --popover-foreground: 240 10% 3.9%;

    --primary: 252 56% 57%;
    --primary-foreground: 0 0% 98%;

    --secondary: 214 84% 56%;
    --secondary-foreground: 222.2 47.4% 11.2%;

    --muted: 240 4.8% 95.9%;
    --muted-foreground: 240 3.8% 46.1%;

    --accent: 240 4.8% 95.9%;
    --accent-foreground: 240 5.9% 10%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;

    --border: 240 5.9% 90%;
    --input: 240 5.9% 90%;
    --ring: 240 5.9% 10%;

    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;

    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 252 56% 57%;
    --primary-foreground: 210 40% 98%;

    --secondary: 214 84% 56%;
    --secondary-foreground: 222.2 47.4% 11.2%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 210 40% 98%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-inter;
    font-family: 'Inter', sans-serif;
  }

  .gradient-text {
    @apply text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue;
  }

  .card-gradient {
    @apply bg-gradient-to-br from-gray-800 to-gray-900;
  }

  .feature-card {
    @apply rounded-xl border border-gray-700 bg-gray-800 p-6 shadow-sm transition-all hover:shadow-md hover:bg-gray-800;
  }

  .pricing-card {
    @apply rounded-xl border border-gray-700 bg-gray-800 p-6 shadow-sm transition-all hover:shadow-md relative overflow-hidden;
  }

  .pricing-card-popular::before {
    content: 'MOST POPULAR';
    @apply absolute top-4 right-0 bg-brand-purple text-white text-xs py-1 px-3 rotate-45 transform translate-x-6 font-bold;
  }
}

/* Additional dark mode styles */
.dark-card {
  @apply bg-gray-800 border-gray-700 text-white;
}

.dark-input {
  @apply bg-gray-700 border-gray-600 text-white placeholder:text-gray-400;
}

.dark-button {
  @apply bg-brand-purple hover:bg-brand-purple/90 text-white;
}

.dark-gradient {
  background: linear-gradient(120deg, rgba(139, 92, 246, 0.3) 0%, rgba(59, 130, 246, 0.3) 100%);
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fadeIn {
  animation: fadeIn 0.5s ease-out forwards;
}

@layer utilities {
  .glass-dark {
    @apply bg-gray-800/50 backdrop-blur border border-gray-700/50;
  }
  
  .gradient-text {
    @apply bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent;
  }

  .animate-fade-in {
    animation: fadeIn 0.5s ease-out forwards;
  }

  .hover-scale {
    @apply transition-transform hover:scale-105;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
