import { Sparkles, Globe, Heart } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex flex-col items-center justify-center text-white px-4">
      <div className="text-center max-w-2xl">
        <div className="flex justify-center mb-8">
          <div className="relative">
            <Globe className="w-24 h-24 text-blue-300 animate-spin" style={{ animationDuration: '8s' }} />
            <Sparkles className="w-8 h-8 text-yellow-300 absolute -top-2 -right-2 animate-pulse" />
          </div>
        </div>

        <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
          Привет, мир!
        </h1>

        <p className="text-xl sm:text-2xl text-gray-300 mb-10 leading-relaxed">
          Добро пожаловать! Это ваш первый шаг в мир веб-разработки. 
          Великие проекты начинаются с простых слов.
        </p>

        <div className="flex items-center justify-center gap-2 text-pink-300">
          <span className="text-lg">Сделано с</span>
          <Heart className="w-5 h-5 fill-pink-400 text-pink-400 animate-pulse" />
          <span className="text-lg">и вдохновением</span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
    </div>
  );
}