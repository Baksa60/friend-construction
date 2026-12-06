import { HardHat, Trees, Truck, Wrench, Factory, ShieldCheck, Clock } from 'lucide-react'

function App() {
  const services = [
    {
      icon: <HardHat className="w-10 h-10 text-amber-500" />,
      title: 'Строительство и ремонт',
      desc: 'Капитальное строительство, отделка помещений и ремонт любой сложности. Работаем по договору с гарантией.',
    },
    {
      icon: <Trees className="w-10 h-10 text-amber-500" />,
      title: 'Своя пилорама',
      desc: 'Производство и продажа пиломатериалов. Доска, брус, рейка. Распил по вашим размерам с доставкой.',
    },
    {
      icon: <Truck className="w-10 h-10 text-amber-500" />,
      title: 'Услуги эвакуатора',
      desc: 'Оперативная подача техники 24/7. Эвакуация легковых и грузовых автомобилей, спецтехники.',
    },
    {
      icon: <Wrench className="w-10 h-10 text-amber-500" />,
      title: 'Мелкий ремонт и услуги',
      desc: 'Помощь по хозяйству, сварочные работы, установка заборов и другие задачи, требующие мужских рук.',
    },
  ]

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
        <div className="absolute inset-0 bg-linear-to-br from-neutral-900 via-neutral-800 to-amber-900/30" />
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
              href="https://max.ru" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-neutral-800 hover:bg-neutral-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all border border-neutral-700"
            >
              Написать в MAX
            </a>
          </div>
        </div>
      </section>

      {/* Секция Услуги */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-4">Наши услуги</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Мы закрываем основные потребности в строительстве, материалах и спецтехнике. Всё под одной крышей.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="group p-6 rounded-2xl border border-neutral-200 bg-neutral-50 hover:bg-white hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300"
              >
                <div className="mb-4 p-3 bg-neutral-900 rounded-xl w-fit group-hover:bg-amber-500 transition-colors duration-300">
                  <div className="text-white group-hover:text-neutral-900 transition-colors duration-300">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-neutral-900">{service.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed mb-4">{service.desc}</p>
                <a href="#contacts" className="text-amber-600 font-semibold text-sm hover:text-amber-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Заказать →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Секция О нас / Преимущества */}
      <section id="about" className="py-24 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-6">
                Почему работают <span className="text-amber-500">с нами</span>
              </h2>
              <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                Мы не просто посредники. У нас своя производственная база, свой автопарк и свои бригады. Это позволяет нам контролировать каждый этап работы и держать цены адекватными, а сроки — реальными.
              </p>
              <p className="text-lg text-neutral-600 leading-relaxed">
                За плечами десятки объектов, сотни тонн распиленного леса и спасённых автомобилей. Мы ценим репутацию, поэтому работаем честно и открыто.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex gap-4 items-start p-4 rounded-xl bg-white border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
                <Factory className="w-8 h-8 text-amber-500 shrink-0" />
                <div>
                  <h3 className="font-bold text-neutral-900 mb-1">Своя пилорама</h3>
                  <p className="text-sm text-neutral-600">Пиломатериалы без наценок посредников. Любой объём и распил.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start p-4 rounded-xl bg-white border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
                <Truck className="w-8 h-8 text-amber-500 shrink-0" />
                <div>
                  <h3 className="font-bold text-neutral-900 mb-1">Своя техника</h3>
                  <p className="text-sm text-neutral-600">Эвакуаторы и спецтехника всегда на ходу и готовы к выезду.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start p-4 rounded-xl bg-white border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
                <ShieldCheck className="w-8 h-8 text-amber-500 shrink-0" />
                <div>
                  <h3 className="font-bold text-neutral-900 mb-1">Гарантия</h3>
                  <p className="text-sm text-neutral-600">Работаем по договору, отвечаем за результат и сроки.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start p-4 rounded-xl bg-white border border-neutral-200 shadow-sm hover:shadow-md transition-shadow">
                <Clock className="w-8 h-8 text-amber-500 shrink-0" />
                <div>
                  <h3 className="font-bold text-neutral-900 mb-1">Оперативность</h3>
                  <p className="text-sm text-neutral-600">Эвакуатор 24/7, выезд на строительные объекты в день заявки.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Секция Контакты */}
      <section id="contacts" className="py-24 bg-neutral-900 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Свяжитесь с нами</h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              Оставьте заявку, и мы перезвоним в течение 15 минут. Или напишите нам напрямую.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Левая часть: Контактная информация */}
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider mb-2">Телефон</h3>
                <a href="tel:+79990000000" className="text-2xl md:text-3xl font-bold hover:text-amber-500 transition-colors">
                  +7 (999) 000-00-00
                </a>
                <p className="text-neutral-400 mt-1">Ежедневно с 8:00 до 22:00</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider mb-2">Мессенджер</h3>
                <a 
                  href="https://max.ru" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xl font-semibold hover:text-amber-500 transition-colors"
                >
                  Написать в MAX
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </a>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider mb-2">Регион работы</h3>
                <p className="text-lg text-neutral-300">
                  Работаем по городу и области. <br/>
                  Выезд на объект и доставка пиломатериалов — в день обращения.
                </p>
              </div>
            </div>

            {/* Правая часть: Форма заявки */}
            <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Спасибо! Заявка принята. Мы скоро свяжемся с вами.');
                  // Здесь позже можно будет добавить реальную отправку данных
                  e.currentTarget.reset();
                }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-1">Ваше имя</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    placeholder="Иван Иванов"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-neutral-300 mb-1">Телефон</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-neutral-300 mb-1">Что нужно сделать?</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none"
                    placeholder="Например: нужна доставка доски 50мм или вызвать эвакуатор"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-neutral-900 font-bold py-4 rounded-lg text-lg transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-amber-500/20"
                >
                  Отправить заявку
                </button>
                
                <p className="text-xs text-neutral-500 text-center mt-4">
                  Нажимая кнопку, вы соглашаетесь на обработку персональных данных
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Футер */}
      <footer className="bg-neutral-950 text-neutral-500 py-8 border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 text-center text-sm">
          <p>© {new Date().getFullYear()} СТРОЙМАСТЕР. Все права защищены.</p>
        </div>
      </footer>
    </div>
  )
}

export default App