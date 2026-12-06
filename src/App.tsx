function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
      {/* Шапка */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/90 backdrop-blur-sm border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-white tracking-tight">
            СТРОЙ<span className="text-amber-500">МАСТЕР</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-neutral-300">
            <a href="#services" className="hover:text-white transition-colors">Услуги</a>
            <a href="#about" className="hover:text-white transition-colors">О нас</a>
            <a href="#contacts" className="hover:text-white transition-colors">Контакты</a>
          </nav>
          <a 
            href="tel:+79990000000" 
            className="bg-amber-500 hover:bg-amber-600 text-neutral-900 font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
          >
            Позвонить
          </a>
        </div>
      </header>

      {/* Hero-секция */}
      <section className="relative min-h-screen flex items-center justify-center bg-neutral-900 text-white pt-20">
        {/* Декоративный градиент вместо фото (пока нет реальных) */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-amber-900/30" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Строим. Пилим. <span className="text-amber-500">Спасаем.</span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Полный спектр услуг: от строительства и ремонта до собственной пилорамы и оперативного эвакуатора. Своя техника, честные цены, гарантия результата.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contacts" 
              className="bg-amber-500 hover:bg-amber-600 text-neutral-900 font-bold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105 shadow-lg shadow-amber-500/20"
            >
              Оставить заявку
            </a>
            <a 
              href="https://max.ru" /* ЗАМЕНИТЬ на реальную ссылку для MAX */
              target="_blank"
              rel="noopener noreferrer"
              className="bg-neutral-800 hover:bg-neutral-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all border border-neutral-700"
            >
              Написать в MAX
            </a>
          </div>
        </div>
      </section>

      {/* Заглушки для следующих секций */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold">Услуги (в разработке)</h2>
        </div>
      </section>
      
      <section id="about" className="py-20 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold">О нас (в разработке)</h2>
        </div>
      </section>
      
      <section id="contacts" className="py-20 bg-neutral-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold">Контакты (в разработке)</h2>
        </div>
      </section>
    </div>
  )
}

export default App