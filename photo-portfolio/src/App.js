import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import profilePicture from './generated-assets/profile_picture.webp';
import carouselPhotos from './carouselPhotos';
import portfolioPhotos, { eventTypes } from './portfolioPhotos';
import './App.css';
import 'swiper/css';

const whatsappPhone = '5535997426858';

const categories = ['Todos', ...eventTypes];
const isStoriesSectionEnabled = false;

function formatDateForMessage(date) {
  const [year, month, day] = date.split('-');
  return `${day}/${month}/${year}`;
}

function getMaxEventDate() {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;
}

function TimeField({ label, name }) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 640px)').matches
  );
  const [time, setTime] = useState('');

  useEffect(() => {
    if (!window.matchMedia) {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(max-width: 640px)');
    const handleMediaChange = (event) => setIsMobile(event.matches);
    setIsMobile(mediaQuery.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMediaChange);
      return () => mediaQuery.removeEventListener('change', handleMediaChange);
    }

    mediaQuery.addListener(handleMediaChange);
    return () => mediaQuery.removeListener(handleMediaChange);
  }, []);

  function handleChange(event) {
    if (!isMobile) {
      setTime(event.target.value);
      return;
    }

    const digits = event.target.value.replace(/\D/g, '').slice(0, 4);
    setTime(digits.length > 2 ? `${digits.slice(0, 2)}:${digits.slice(2)}` : digits);
  }

  return (
    <label>
      {label}
      <input
        className="time-entry"
        type={isMobile ? 'text' : 'time'}
        name={name}
        value={time}
        onChange={handleChange}
        inputMode={isMobile ? 'numeric' : undefined}
        placeholder={isMobile ? 'HH:MM' : undefined}
        pattern={isMobile ? '([01][0-9]|2[0-3]):[0-5][0-9]' : undefined}
        title={isMobile ? 'Informe um horário válido entre 00:00 e 23:59.' : undefined}
        maxLength={isMobile ? 5 : undefined}
      />
      {isMobile && <span className="time-format-note">Formato 24h. Digite 4 números (ex.: 1430).</span>}
    </label>
  );
}

function CarouselPhoto({ photo }) {
  const [aspectRatio, setAspectRatio] = useState('2 / 3');

  function handleImageLoad(event) {
    const { naturalWidth, naturalHeight } = event.currentTarget;

    if (naturalWidth && naturalHeight && naturalWidth <= naturalHeight) {
      setAspectRatio(`${naturalWidth} / ${naturalHeight}`);
    }
  }

  return (
    <div className="featured-photo" style={{ aspectRatio }}>
      <img src={photo.image} alt={photo.alt} draggable="false" onLoad={handleImageLoad} />
    </div>
  );
}

function App() {
  const [activePhoto, setActivePhoto] = useState(0);
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedEvent, setSelectedEvent] = useState('');
  const swiperRef = useRef(null);
  const maxEventDate = getMaxEventDate();

  const visiblePhotos =
    activeCategory === 'Todos'
      ? portfolioPhotos
      : portfolioPhotos.filter((photo) => photo.category === activeCategory);

  function goToPhoto(index) {
    if (swiperRef.current) {
      swiperRef.current.slideToLoop(index);
    }
  }

  function handleBookingSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const eventType = formData.get('event');
    const message = ['Oi, Lane! Gostaria de conversar com você.'];
    const addField = (label, fieldName, formatValue = (value) => value) => {
      const value = formData.get(fieldName);

      if (typeof value !== 'string' || !value.trim()) {
        return;
      }

      if (message.length === 1) {
        message.push('');
      }
      message.push(`${label}: ${formatValue(value.trim())}`);
    };

    addField('Meu nome', 'name');
    addField('Evento', 'event');

    if (eventType === 'Casamento') {
      addField('Data da cerimônia', 'weddingDate', formatDateForMessage);
      addField('Horário da cerimônia', 'weddingTime');
      addField('Local do making of da noiva', 'makingOfLocation');
      addField('Local da cerimônia', 'ceremonyLocation');
      addField('Local da recepção', 'receptionLocation');
    } else if (eventType === 'Casamento Civil') {
      addField('Data', 'civilDate', formatDateForMessage);
      addField('Horário', 'civilTime');
      addField('Local', 'civilLocation');
    } else if (eventType === 'Batizado') {
      addField('Data', 'baptismDate', formatDateForMessage);
      addField('Horário', 'baptismTime');
      addField('Local', 'baptismLocation');
    } else if (eventType === 'Aniversário') {
      addField('Tipo de aniversário', 'anniversaryType');
      addField('Data', 'anniversaryDate', formatDateForMessage);
      addField('Horário', 'anniversaryTime');
      addField('Local', 'anniversaryLocation');
    } else if (eventType === 'Ensaio') {
      addField('Tipo do ensaio', 'sessionType');
      addField('Sobre o ensaio', 'sessionDetails');
    } else if (eventType === 'Outro tipo de evento') {
      addField('Data', 'otherDate', formatDateForMessage);
      addField('Horário', 'otherTime');
      addField('Local', 'otherLocation');
      addField('Descrição do evento', 'description');
    }

    addField('Comentário', 'clientComment');

    const messageText = message.join('\n');

    window.open(
      `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(messageText)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <div className="App">
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Lane Fotografias — início">
          Lane<span>fotografias</span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#portfolio">Portfólio</a>
          <a href="#contato">Contato</a>
        </nav>
        <a className="header-cta" href="#contato">
          Vamos conversar <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span /> FOTOGRAFIA COM AFETO</p>
            <h1>Histórias reais.<br /><em>Memórias para sempre.</em></h1>
            <p className="hero-description">
              Um olhar delicado para os momentos que merecem ser lembrados — do primeiro
              encontro aos novos começos.
            </p>
            <a className="button button-dark" href="#portfolio">
              Conheça meu trabalho <span aria-hidden="true">↓</span>
            </a>
            <div className="hero-note">
              <span className="note-line" />
              <span>Fotografando momentos únicos com carinho e intenção.</span>
            </div>
          </div>
          <div
            className="hero-image"
            role="img"
            aria-label="Retrato da fotógrafa Lane"
            style={{ '--hero-photo': `url("${profilePicture}")` }}
          >
            <div className="hero-image-caption">
              <span>AFETO EM CADA DETALHE</span>
            </div>
            <span className="hero-image-stamp">L<span>F</span></span>
          </div>
          <a className="scroll-cue" href="#sobre" aria-label="Role para conhecer a fotógrafa">
            <span className="scroll-cue-label">Role para descobrir</span>
            <span className="scroll-cue-icon" aria-hidden="true">↓</span>
          </a>
        </section>

        <section className="intro-section section-wrap" id="sobre">
          <p className="eyebrow"><span /> PRAZER, SOU A LANE</p>
          <div className="intro-content">
            <h2>Mais do que fotografar,<br /><em>quero fazer você sentir.</em></h2>
            <p>
              Acredito que as melhores lembranças vivem nos detalhes: um abraço apertado,
              um sorriso espontâneo, aquele instante que passa rápido demais. Meu trabalho
              é guardar tudo isso para você reviver sempre que quiser.
            </p>
          </div>
          <div className="intro-signature">Com carinho, Lane <span>♡</span></div>
        </section>

        <section className="portfolio-section" id="portfolio">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span /> HISTÓRIAS QUE JÁ CONTEI</p>
                <h2>Um pouquinho do meu <em>olhar.</em></h2>
              </div>
              {carouselPhotos.length > 1 && (
                <div className="carousel-controls" aria-label="Controles do carrossel">
                  <button
                    type="button"
                    className="carousel-button carousel-button-previous"
                    onClick={() => swiperRef.current && swiperRef.current.slidePrev()}
                    aria-label="Foto anterior"
                  >
                    <span className="carousel-button-icon" aria-hidden="true">→</span>
                  </button>
                  <button
                    type="button"
                    className="carousel-button"
                    onClick={() => swiperRef.current && swiperRef.current.slideNext()}
                    aria-label="Próxima foto"
                  >
                    <span className="carousel-button-icon" aria-hidden="true">→</span>
                  </button>
                </div>
              )}
            </div>

            {carouselPhotos.length ? (
              <Swiper
                className="carousel-swiper"
                role="region"
                aria-label="Carrossel de fotos da fotógrafa"
                slidesPerView={1}
                loop={carouselPhotos.length > 1}
                autoHeight
                grabCursor={carouselPhotos.length > 1}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                onSlideChange={(swiper) => setActivePhoto(swiper.realIndex)}
              >
                {carouselPhotos.map((photo) => (
                  <SwiperSlide key={photo.id}>
                    <CarouselPhoto photo={photo} />
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <p className="featured-empty">Adicione fotos à pasta do carrossel para exibi-las aqui.</p>
            )}
            {carouselPhotos.length > 1 && (
              <>
                <div className="carousel-dots" aria-label="Escolha uma foto">
                  {carouselPhotos.map((photo, index) => (
                    <button
                      key={photo.id}
                      type="button"
                      className={index === activePhoto ? 'carousel-dot is-active' : 'carousel-dot'}
                      onClick={() => goToPhoto(index)}
                      aria-label={`Mostrar foto: ${photo.title}`}
                      aria-current={index === activePhoto ? 'true' : undefined}
                    />
                  ))}
                </div>
                <p className="carousel-hint">
                  Deslize para os lados <span aria-hidden="true">↔</span>
                </p>
              </>
            )}
          </div>
        </section>

        {isStoriesSectionEnabled && (
          <section className="stories-section section-wrap" aria-labelledby="stories-title">
            <div className="section-heading stories-heading">
              <div>
                <p className="eyebrow"><span /> CADA FASE, UMA HISTÓRIA</p>
                <h2 id="stories-title">Encontre seu <em>momento.</em></h2>
              </div>
              <p className="section-description">
                Celebrações e encontros especiais, fotografados com verdade e leveza.
              </p>
            </div>

            <div className="category-list" aria-label="Filtrar por tipo de evento">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={activeCategory === category ? 'category-chip is-active' : 'category-chip'}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="story-grid">
              {visiblePhotos.map((photo, index) => (
                <article className={`story-card story-card-${index + 1}`} key={photo.id}>
                  <div className="story-image">
                    <img src={photo.image} alt={photo.alt} loading="lazy" />
                    <span className="story-arrow" aria-hidden="true">↗</span>
                  </div>
                  <p>{photo.category}</p>
                  <h3>{photo.title}</h3>
                </article>
              ))}
              {visiblePhotos.length === 0 && (
                <p className="empty-stories">Novas histórias desta categoria em breve.</p>
              )}
            </div>
          </section>
        )}

        <section className="booking-section" id="contato">
          <div className="booking-inner section-wrap">
            <div className="booking-copy">
              <p className="eyebrow"><span /> VAMOS GUARDAR ESSE DIA?</p>
              <h2>Seu momento especial<br />merece ser <em>lembrado.</em></h2>
              <p>
                Me conte um pouquinho sobre o seu evento. Vou adorar saber mais e conversar
                sobre como podemos registrar esse dia.
              </p>
              <div className="booking-aside">
                <span aria-hidden="true">✳</span>
                <span>Sem compromisso — só uma conversa cheia de possibilidades.</span>
              </div>
            </div>

            <form className="booking-form" onSubmit={handleBookingSubmit}>
              <div className="form-heading">
                <p>Vamos conversar?</p>
              </div>
              <label>
                Seu nome
                <input type="text" name="name" placeholder="Como posso te chamar?" autoComplete="name" />
              </label>
              <label>
                Tipo de evento
                <select
                  name="event"
                  value={selectedEvent}
                  onChange={(event) => setSelectedEvent(event.target.value)}
                >
                  <option value="" disabled>Escolha uma opção</option>
                  {eventTypes.map((eventType) => (
                    <option key={eventType}>{eventType}</option>
                  ))}
                </select>
              </label>
              {selectedEvent === 'Casamento' && (
                <>
                  <div className="form-row">
                    <label>
                      Data da cerimônia
                      <input type="date" name="weddingDate" max={maxEventDate} />
                    </label>
                    <TimeField label="Horário da cerimônia" name="weddingTime" />
                  </div>
                  <label>
                    Local do making of da noiva
                    <input type="text" name="makingOfLocation" placeholder="Espaço, endereço, cidade/UF" />
                  </label>
                  <label>
                    Local da cerimônia
                    <input type="text" name="ceremonyLocation" placeholder="Espaço, endereço, cidade/UF" />
                  </label>
                  <label>
                    Local da recepção
                    <input type="text" name="receptionLocation" placeholder="Espaço, endereço, cidade/UF" />
                  </label>
                </>
              )}
              {selectedEvent === 'Casamento Civil' && (
                <>
                  <div className="form-row">
                    <label>
                      Data
                      <input type="date" name="civilDate" max={maxEventDate} />
                    </label>
                    <TimeField label="Horário" name="civilTime" />
                  </div>
                  <label>
                    Local
                    <input type="text" name="civilLocation" placeholder="Espaço, endereço, cidade/UF" />
                  </label>
                </>
              )}
              {selectedEvent === 'Batizado' && (
                <>
                  <div className="form-row">
                    <label>
                      Data
                      <input type="date" name="baptismDate" max={maxEventDate} />
                    </label>
                    <TimeField label="Horário" name="baptismTime" />
                  </div>
                  <label>
                    Local
                    <input type="text" name="baptismLocation" placeholder="Espaço, endereço, cidade/UF" />
                  </label>
                </>
              )}
              {selectedEvent === 'Aniversário' && (
                <>
                  <label>
                    Tipo de aniversário
                    <select name="anniversaryType" defaultValue="">
                      <option value="" disabled>Escolha uma opção</option>
                      <option>15 anos</option>
                      <option>Infantil</option>
                      <option>Adulto</option>
                    </select>
                  </label>
                  <div className="form-row">
                    <label>
                      Data
                      <input type="date" name="anniversaryDate" max={maxEventDate} />
                    </label>
                    <TimeField label="Horário" name="anniversaryTime" />
                  </div>
                  <label>
                    Local
                    <input type="text" name="anniversaryLocation" placeholder="Espaço, endereço, cidade/UF" />
                  </label>
                </>
              )}
              {selectedEvent === 'Ensaio' && (
                <>
                  <label>
                    Tipo do ensaio
                    <select name="sessionType" defaultValue="">
                      <option value="" disabled>Escolha uma opção</option>
                      <option>Casual</option>
                      <option>Corporativo</option>
                    </select>
                  </label>
                  <label>
                    Conte-me mais sobre o seu ensaio
                    <textarea
                      name="sessionDetails"
                      rows="3"
                      placeholder="Como você imagina esse ensaio?"
                    />
                  </label>
                </>
              )}
              {selectedEvent === 'Outro tipo de evento' && (
                <>
                  <div className="form-row">
                    <label>
                      Data
                      <input type="date" name="otherDate" max={maxEventDate} />
                    </label>
                    <TimeField label="Horário" name="otherTime" />
                  </div>
                  <label>
                    Local
                    <input type="text" name="otherLocation" placeholder="Espaço, endereço, cidade/UF" />
                  </label>
                  <label>
                    Descrição do evento
                    <textarea name="description" rows="3" placeholder="Conte um pouco sobre o evento" />
                  </label>
                </>
              )}
              <label>
                Adicionar um comentário <span className="optional">(opcional)</span>
                <textarea
                  name="clientComment"
                  rows="3"
                  placeholder="Escreva aqui se quiser compartilhar mais algum detalhe"
                />
              </label>
              <button className="button button-dark form-submit" type="submit">
                Continuar pelo WhatsApp <span aria-hidden="true">↗</span>
              </button>
              <p className="form-note">Todos os campos são opcionais; sua mensagem será preparada no WhatsApp.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#inicio">Lane<span>fotografias</span></a>
        <p>Feito com carinho, para guardar o que importa. <span>♡</span></p>
        <a
          className="instagram-link"
          href="https://www.instagram.com/lanefotografias_/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram da Lane Fotografias"
        >
          Instagram ↗
        </a>
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>
    </div>
  );
}

export default App;
