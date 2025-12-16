'use client'

import { useState } from 'react'
import { Camera, Video, Calendar, DollarSign, Users, Image, Film, Sparkles, MessageSquare, CheckCircle2, Clock, TrendingUp } from 'lucide-react'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'photo' | 'video' | 'both'>('both')
  const [showChat, setShowChat] = useState(false)
  const [messages, setMessages] = useState<Array<{role: 'user' | 'agent', text: string}>>([])
  const [input, setInput] = useState('')

  const handleSendMessage = () => {
    if (!input.trim()) return

    const userMessage = input
    setMessages(prev => [...prev, { role: 'user', text: userMessage }])
    setInput('')

    setTimeout(() => {
      let response = ''
      const lowerMsg = userMessage.toLowerCase()

      if (lowerMsg.includes('цен') || lowerMsg.includes('стоимость') || lowerMsg.includes('price')) {
        response = 'Рекомендую следующие цены на основе рынка: Фотосессия (1-2 часа): 5,000-10,000₽, Свадебная съёмка (полный день): 50,000-100,000₽, Видеосъёмка мероприятия: 15,000-30,000₽ за час. Корректировка в зависимости от вашего опыта и региона.'
      } else if (lowerMsg.includes('клиент') || lowerMsg.includes('client') || lowerMsg.includes('поиск')) {
        response = 'Для привлечения клиентов рекомендую: 1) Создать портфолио на Instagram и TikTok, 2) Зарегистрироваться на Avito и YouDo, 3) Попросить отзывы у довольных клиентов, 4) Предложить скидку 20% первым 5 клиентам для набора базы.'
      } else if (lowerMsg.includes('оборудование') || lowerMsg.includes('камера') || lowerMsg.includes('equipment')) {
        response = 'Базовый набор для старта: Камера Sony A7III или Canon EOS R (~150,000₽), объектив 24-70mm f/2.8, стабилизатор DJI RS3, свет Godox SL-60W (2шт), микрофон Rode VideoMic Pro. Общий бюджет: ~250,000-300,000₽.'
      } else if (lowerMsg.includes('договор') || lowerMsg.includes('contract')) {
        response = 'В договоре обязательно укажите: дату и время съёмки, количество часов работы, формат и количество готовых фото/видео, сроки передачи материала, условия оплаты (предоплата 30-50%), условия отмены и форс-мажора, права на использование материалов.'
      } else if (lowerMsg.includes('редактирование') || lowerMsg.includes('editing') || lowerMsg.includes('обработка')) {
        response = 'Для обработки фото используйте Adobe Lightroom + Photoshop, для видео - DaVinci Resolve (бесплатная версия отличная) или Adobe Premiere Pro. Средний тайминг: 2-3 часа на обработку 100 фото, 8-12 часов на монтаж 5-минутного видео.'
      } else {
        response = 'Как ваш агент, я помогу с планированием съёмок, расчётом цен, поиском клиентов, составлением договоров и организацией рабочего процесса. Задайте конкретный вопрос о ценообразовании, поиске клиентов, оборудовании или договорах!'
      }

      setMessages(prev => [...prev, { role: 'agent', text: response }])
    }, 1000)
  }

  return (
    <main style={{ minHeight: '100vh', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '15px' }}>
            <Camera size={48} color="white" />
            <h1 style={{ fontSize: '48px', fontWeight: 'bold', color: 'white', margin: 0 }}>
              ФотоВидео Агент
            </h1>
            <Video size={48} color="white" />
          </div>
          <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.9)' }}>
            Ваш умный помощник для управления бизнесом фотографа и видеографа
          </p>
        </header>

        {/* Service Type Selector */}
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
          <button
            onClick={() => setActiveTab('photo')}
            style={{
              padding: '15px 30px',
              fontSize: '18px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: activeTab === 'photo' ? 'white' : 'rgba(255,255,255,0.2)',
              color: activeTab === 'photo' ? '#667eea' : 'white',
              fontWeight: activeTab === 'photo' ? 'bold' : 'normal',
              transition: 'all 0.3s ease',
            }}
          >
            <Camera size={24} />
            Фотография
          </button>
          <button
            onClick={() => setActiveTab('video')}
            style={{
              padding: '15px 30px',
              fontSize: '18px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: activeTab === 'video' ? 'white' : 'rgba(255,255,255,0.2)',
              color: activeTab === 'video' ? '#764ba2' : 'white',
              fontWeight: activeTab === 'video' ? 'bold' : 'normal',
              transition: 'all 0.3s ease',
            }}
          >
            <Video size={24} />
            Видеография
          </button>
          <button
            onClick={() => setActiveTab('both')}
            style={{
              padding: '15px 30px',
              fontSize: '18px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: activeTab === 'both' ? 'white' : 'rgba(255,255,255,0.2)',
              color: activeTab === 'both' ? '#667eea' : 'white',
              fontWeight: activeTab === 'both' ? 'bold' : 'normal',
              transition: 'all 0.3s ease',
            }}
          >
            <Sparkles size={24} />
            Фото + Видео
          </button>
        </div>

        {/* Features Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <FeatureCard
            icon={<Calendar size={32} />}
            title="Планирование съёмок"
            description="Автоматическое расписание, напоминания о съёмках, управление календарём клиентов"
            color="#667eea"
          />
          <FeatureCard
            icon={<DollarSign size={32} />}
            title="Ценообразование"
            description="Расчёт стоимости услуг, создание прайс-листов, генерация счетов и договоров"
            color="#764ba2"
          />
          <FeatureCard
            icon={<Users size={32} />}
            title="CRM для клиентов"
            description="База клиентов, история взаимодействий, автоматические напоминания о важных датах"
            color="#f093fb"
          />
          <FeatureCard
            icon={<Image size={32} />}
            title="Управление портфолио"
            description="Организация и каталогизация работ, теги, быстрый поиск по проектам"
            color="#4facfe"
          />
          <FeatureCard
            icon={<Film size={32} />}
            title="Трекинг проектов"
            description="Этапы работы от съёмки до готового материала, дедлайны, статусы выполнения"
            color="#43e97b"
          />
          <FeatureCard
            icon={<TrendingUp size={32} />}
            title="Аналитика бизнеса"
            description="Доход, расходы, популярные услуги, прогноз загрузки и оптимизация работы"
            color="#fa709a"
          />
        </div>

        {/* AI Agent Chat Button */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <button
            onClick={() => setShowChat(!showChat)}
            style={{
              padding: '20px 40px',
              fontSize: '20px',
              borderRadius: '50px',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              color: 'white',
              fontWeight: 'bold',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
              transition: 'transform 0.2s ease',
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <MessageSquare size={28} />
            {showChat ? 'Закрыть чат с агентом' : 'Поговорить с AI агентом'}
          </button>
        </div>

        {/* Chat Interface */}
        {showChat && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '30px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            marginBottom: '40px',
          }}>
            <h2 style={{ marginBottom: '20px', color: '#667eea', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Sparkles size={28} />
              AI Агент - Ваш Персональный Консультант
            </h2>
            <div style={{
              height: '400px',
              overflowY: 'auto',
              marginBottom: '20px',
              padding: '20px',
              background: '#f8f9fa',
              borderRadius: '12px',
            }}>
              {messages.length === 0 && (
                <div style={{ color: '#666', textAlign: 'center', marginTop: '150px' }}>
                  <p style={{ fontSize: '18px', marginBottom: '15px' }}>Задайте мне любой вопрос!</p>
                  <p style={{ fontSize: '14px' }}>Примеры: "Какие цены установить?", "Как найти клиентов?", "Что указать в договоре?"</p>
                </div>
              )}
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    marginBottom: '15px',
                    display: 'flex',
                    justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div
                    style={{
                      maxWidth: '70%',
                      padding: '12px 18px',
                      borderRadius: '18px',
                      background: msg.role === 'user' ? '#667eea' : '#e9ecef',
                      color: msg.role === 'user' ? 'white' : '#333',
                      fontSize: '16px',
                      lineHeight: '1.5',
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Напишите ваш вопрос..."
                style={{
                  flex: 1,
                  padding: '15px 20px',
                  fontSize: '16px',
                  borderRadius: '12px',
                  border: '2px solid #e9ecef',
                  outline: 'none',
                }}
              />
              <button
                onClick={handleSendMessage}
                style={{
                  padding: '15px 30px',
                  fontSize: '16px',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer',
                  background: '#667eea',
                  color: 'white',
                  fontWeight: 'bold',
                }}
              >
                Отправить
              </button>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: '20px', padding: '40px', marginBottom: '40px' }}>
          <h2 style={{ marginBottom: '30px', color: '#667eea', textAlign: 'center', fontSize: '32px' }}>
            Быстрые действия
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
            <QuickAction icon={<Calendar />} text="Запланировать съёмку" />
            <QuickAction icon={<Users />} text="Добавить клиента" />
            <QuickAction icon={<DollarSign />} text="Создать счёт" />
            <QuickAction icon={<CheckCircle2 />} text="Отметить этап проекта" />
            <QuickAction icon={<Clock />} text="Посмотреть расписание" />
            <QuickAction icon={<Image />} text="Загрузить в портфолио" />
          </div>
        </div>

        {/* Footer */}
        <footer style={{ textAlign: 'center', color: 'rgba(255,255,255,0.8)', paddingBottom: '20px' }}>
          <p style={{ fontSize: '16px' }}>
            © 2024 ФотоВидео Агент | Создан с помощью AI для профессиональных фотографов и видеографов
          </p>
        </footer>
      </div>
    </main>
  )
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <div
      style={{
        background: 'white',
        padding: '30px',
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'pointer',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)'
        e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.3)'
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)'
      }}
    >
      <div style={{ color: color, marginBottom: '15px' }}>
        {icon}
      </div>
      <h3 style={{ fontSize: '22px', marginBottom: '12px', color: '#333' }}>
        {title}
      </h3>
      <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.6' }}>
        {description}
      </p>
    </div>
  )
}

function QuickAction({ icon, text }: { icon: React.ReactNode, text: string }) {
  return (
    <button
      style={{
        padding: '20px',
        borderRadius: '12px',
        border: '2px solid #e9ecef',
        background: 'white',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '16px',
        fontWeight: '500',
        color: '#333',
        transition: 'all 0.2s ease',
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.borderColor = '#667eea'
        e.currentTarget.style.background = '#f8f9ff'
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.borderColor = '#e9ecef'
        e.currentTarget.style.background = 'white'
      }}
    >
      <span style={{ color: '#667eea' }}>{icon}</span>
      {text}
    </button>
  )
}
