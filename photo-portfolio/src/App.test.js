import { fireEvent, render, screen, within } from '@testing-library/react';

jest.mock('swiper/css', () => ({}), { virtual: true });
jest.mock('./generated-assets/profile_picture.webp', () => '/assets/profile_picture.webp', { virtual: true });

jest.mock(
  'swiper/react',
  () => {
    const React = require('react');

    function Swiper({ children, className, role, 'aria-label': ariaLabel, loop, onSwiper, onSlideChange }) {
      const [activeIndex, setActiveIndex] = React.useState(0);
      const activeIndexRef = React.useRef(0);
      const slideCount = React.Children.count(children);

      function goTo(index) {
        const nextIndex = loop
          ? (index + slideCount) % slideCount
          : Math.min(Math.max(index, 0), slideCount - 1);
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
        onSlideChange({ realIndex: nextIndex });
      }

      const swiperInstance = {
        slidePrev: () => goTo(activeIndexRef.current - 1),
        slideNext: () => goTo(activeIndexRef.current + 1),
        slideToLoop: (index) => goTo(index),
      };

      React.useEffect(() => {
        onSwiper(swiperInstance);
      }, [onSwiper]);

      const slides = React.Children.map(children, (child, index) =>
        React.cloneElement(child, {
          className: index === activeIndex ? 'swiper-slide swiper-slide-active' : 'swiper-slide',
        })
      );

      return React.createElement(
        'div',
        { className, role, 'aria-label': ariaLabel },
        React.createElement('div', { className: 'swiper-wrapper' }, slides)
      );
    }

    function SwiperSlide({ children, className }) {
      return React.createElement('div', { className }, children);
    }

    return { Swiper, SwiperSlide };
  },
  { virtual: true }
);

jest.mock('./portfolioPhotos', () => ({
  __esModule: true,
  eventTypes: ['Casamento', 'Casamento Civil', 'Batizado', 'Aniversário', 'Ensaio', 'Outro tipo de evento'],
  default: [
    {
      id: './Casamento Cecília e Hudson/um-dia-para-lembrar.jpg',
      title: 'Um dia para lembrar',
      category: 'Casamento',
      image: '/assets/portfolio/Casamento Cecília e Hudson/um-dia-para-lembrar.jpg',
      alt: 'Um dia para lembrar — Casamento',
    },
    {
      id: './Ensaio Gestante Darah/a-beleza-de-esperar.jpg',
      title: 'A beleza de esperar',
      category: 'Ensaio',
      image: '/assets/portfolio/Ensaio Gestante Darah/a-beleza-de-esperar.jpg',
      alt: 'A beleza de esperar — Ensaio',
    },
    {
      id: './Ensaio Gestante Nayara/pequenos-comecos.jpg',
      title: 'Pequenos começos',
      category: 'Ensaio',
      image: '/assets/portfolio/Ensaio Gestante Nayara/pequenos-comecos.jpg',
      alt: 'Pequenos começos — Ensaio',
    },
    {
      id: './Casamento Ingrid e Augusto/um-ano-de-descobertas.jpg',
      title: 'Um ano de descobertas',
      category: 'Casamento',
      image: '/assets/portfolio/Casamento Ingrid e Augusto/um-ano-de-descobertas.jpg',
      alt: 'Um ano de descobertas — Casamento',
    },
  ],
}));

jest.mock('./carouselPhotos', () => ({
  __esModule: true,
  default: [
    {
      id: './um-dia-para-lembrar.jpg',
      title: 'Um dia para lembrar',
      category: 'Carrossel',
      image: '/assets/portfolio/carrossel/um-dia-para-lembrar.jpg',
      alt: 'Um dia para lembrar',
    },
    {
      id: './a-beleza-de-esperar.jpg',
      title: 'A beleza de esperar',
      category: 'Carrossel',
      image: '/assets/portfolio/carrossel/a-beleza-de-esperar.jpg',
      alt: 'A beleza de esperar',
    },
    {
      id: './pequenos-comecos.jpg',
      title: 'Pequenos começos',
      category: 'Carrossel',
      image: '/assets/portfolio/carrossel/pequenos-comecos.jpg',
      alt: 'Pequenos começos',
    },
    {
      id: './um-ano-de-descobertas.jpg',
      title: 'Um ano de descobertas',
      category: 'Carrossel',
      image: '/assets/portfolio/carrossel/um-ano-de-descobertas.jpg',
      alt: 'Um ano de descobertas',
    },
  ],
}));

import App from './App';

test('uses the optimized profile photo in the hero', () => {
  render(<App />);

  const heroImage = screen.getByRole('img', { name: 'Retrato da fotógrafa Lane' });
  expect(heroImage.style.getPropertyValue('--hero-photo')).toContain('profile_picture.webp');
});

test('shows portfolio event types and filters stories by category', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /histórias reais/i })).toBeInTheDocument();
  expect(screen.getAllByRole('article')).toHaveLength(4);
  expect(screen.getByRole('button', { name: 'Casamento Civil' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Batizado' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Ensaio' }));

  expect(screen.getAllByRole('article')).toHaveLength(2);
  const stories = screen.getByRole('region', { name: 'Encontre seu momento.' });
  expect(within(stories).getByRole('heading', { name: 'A beleza de esperar' })).toBeInTheDocument();
  expect(within(stories).getByRole('heading', { name: 'Pequenos começos' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Outro tipo de evento' }));
  expect(screen.queryAllByRole('article')).toHaveLength(0);
  expect(screen.getByText('Novas histórias desta categoria em breve.')).toBeInTheDocument();
});

test('advances the featured photo with the carousel controls', () => {
  render(<App />);
  const carousel = screen.getByRole('region', { name: 'Carrossel de fotos da fotógrafa' });

  expect(within(carousel).queryByText('Carrossel')).not.toBeInTheDocument();
  expect(within(carousel).queryByRole('heading', { name: 'Um dia para lembrar' })).not.toBeInTheDocument();
  expect(carousel.querySelector('.featured-photo img')).toHaveAttribute(
    'src',
    '/assets/portfolio/carrossel/um-dia-para-lembrar.jpg'
  );
  fireEvent.click(screen.getByRole('button', { name: 'Próxima foto' }));

  expect(screen.getByRole('button', { name: 'Mostrar foto: A beleza de esperar' })).toHaveAttribute(
    'aria-current',
    'true'
  );
});

test('shows the right fields for each event type', () => {
  render(<App />);
  const eventSelect = screen.getByLabelText('Tipo de evento');

  fireEvent.change(eventSelect, { target: { value: 'Casamento' } });
  expect(screen.getByLabelText('Data da cerimônia')).toBeInTheDocument();
  expect(screen.getByLabelText('Horário da cerimônia')).toBeInTheDocument();
  expect(screen.getByLabelText('Local do making of da noiva')).toBeInTheDocument();
  expect(screen.getByLabelText('Local da cerimônia')).toBeInTheDocument();
  expect(screen.getByLabelText('Local da recepção')).toBeInTheDocument();
  expect(screen.getAllByPlaceholderText('Espaço, endereço, cidade/UF')).toHaveLength(3);

  fireEvent.change(eventSelect, { target: { value: 'Casamento Civil' } });
  expect(screen.getByLabelText('Data')).toBeInTheDocument();
  expect(screen.getByLabelText('Horário')).toBeInTheDocument();
  expect(screen.getByLabelText('Local')).toBeInTheDocument();
  expect(screen.queryByLabelText('Local do making of da noiva')).not.toBeInTheDocument();

  fireEvent.change(eventSelect, { target: { value: 'Batizado' } });
  expect(screen.getByLabelText('Data')).toBeInTheDocument();
  expect(screen.getByLabelText('Horário')).toBeInTheDocument();
  expect(screen.getByLabelText('Local')).toBeInTheDocument();

  fireEvent.change(eventSelect, { target: { value: 'Aniversário' } });
  expect(screen.getByLabelText('Tipo de aniversário')).toBeInTheDocument();
  expect(screen.getByLabelText('Data')).toBeInTheDocument();
  expect(screen.getByLabelText('Horário')).toBeInTheDocument();
  expect(screen.getByLabelText('Local')).toBeInTheDocument();
  expect(screen.getByLabelText('Adicionar um comentário (opcional)')).toBeInTheDocument();
  expect(screen.queryByLabelText('Local da cerimônia')).not.toBeInTheDocument();

  fireEvent.change(eventSelect, { target: { value: 'Ensaio' } });
  expect(screen.getByLabelText('Tipo do ensaio')).toBeInTheDocument();
  expect(screen.getByLabelText('Conte-me mais sobre o seu ensaio')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Escreva aqui se quiser compartilhar mais algum detalhe')).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'Casual' })).toBeInTheDocument();
  expect(screen.getByRole('option', { name: 'Corporativo' })).toBeInTheDocument();
  expect(screen.queryByLabelText('Data')).not.toBeInTheDocument();
  expect(screen.queryByText('01 — 02')).not.toBeInTheDocument();

  fireEvent.change(eventSelect, { target: { value: 'Outro tipo de evento' } });
  expect(screen.getByLabelText('Data')).toBeInTheDocument();
  expect(screen.getByLabelText('Horário')).toBeInTheDocument();
  expect(screen.getByLabelText('Local')).toBeInTheDocument();
  expect(screen.getByLabelText('Descrição do evento')).toBeInTheDocument();
});

test('limits every event date to one year ahead', () => {
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);
  const expectedMax = `${maxDate.getFullYear()}-${String(maxDate.getMonth() + 1).padStart(2, '0')}-${String(
    maxDate.getDate()
  ).padStart(2, '0')}`;
  const tooFarDate = new Date();
  tooFarDate.setFullYear(tooFarDate.getFullYear() + 2);
  const tooFar = `${tooFarDate.getFullYear()}-${String(tooFarDate.getMonth() + 1).padStart(2, '0')}-${String(
    tooFarDate.getDate()
  ).padStart(2, '0')}`;
  const dateFields = [
    ['Casamento', 'Data da cerimônia'],
    ['Casamento Civil', 'Data'],
    ['Batizado', 'Data'],
    ['Aniversário', 'Data'],
    ['Outro tipo de evento', 'Data'],
  ];

  render(<App />);
  const eventSelect = screen.getByLabelText('Tipo de evento');

  dateFields.forEach(([eventType, label], index) => {
    fireEvent.change(eventSelect, { target: { value: eventType } });
    const dateInput = screen.getByLabelText(label);
    expect(dateInput).toHaveAttribute('max', expectedMax);

    if (index === 0) {
      fireEvent.change(dateInput, { target: { value: tooFar } });
      expect(dateInput).toBeInvalid();
    }
  });
});

test('formats mobile time entry in 24-hour format', () => {
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = jest.fn().mockReturnValue({
    matches: true,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  });

  try {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Tipo de evento'), { target: { value: 'Casamento' } });

    const timeInput = screen.getByPlaceholderText('HH:MM');
    fireEvent.change(timeInput, { target: { value: '2561' } });
    expect(timeInput).toHaveValue('25:61');
    expect(timeInput).toBeInvalid();

    fireEvent.change(timeInput, { target: { value: '1430' } });

    expect(timeInput).toHaveValue('14:30');
    expect(timeInput).toHaveAttribute('inputmode', 'numeric');
    expect(timeInput).toBeValid();
  } finally {
    if (originalMatchMedia) {
      window.matchMedia = originalMatchMedia;
    } else {
      delete window.matchMedia;
    }
  }
});

test('allows an empty desktop time and accepts a valid time', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText('Tipo de evento'), { target: { value: 'Casamento' } });

  const timeInput = screen.getByLabelText('Horário da cerimônia');
  expect(timeInput).toHaveAttribute('type', 'time');
  expect(timeInput).toBeValid();

  fireEvent.change(timeInput, { target: { value: '14:30' } });
  expect(timeInput).toBeValid();
});

test('allows a general WhatsApp contact without filling event details', () => {
  const openWindow = jest.spyOn(window, 'open').mockImplementation(() => null);
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /continuar pelo whatsapp/i }));

  const whatsappUrl = openWindow.mock.calls[0][0];
  expect(whatsappUrl).toContain(
    encodeURIComponent('Oi, Lane! Gostaria de conversar com você.')
  );
  expect(whatsappUrl).not.toContain(encodeURIComponent('Meu nome:'));
  expect(whatsappUrl).not.toContain('null');
  openWindow.mockRestore();
});

test('sends only the filled fields for a partially completed event', () => {
  const openWindow = jest.spyOn(window, 'open').mockImplementation(() => null);
  render(<App />);

  fireEvent.change(screen.getByLabelText('Tipo de evento'), {
    target: { value: 'Casamento Civil' },
  });
  fireEvent.change(screen.getByLabelText('Local'), {
    target: { value: 'Lavras/MG' },
  });
  fireEvent.click(screen.getByRole('button', { name: /continuar pelo whatsapp/i }));

  const whatsappUrl = openWindow.mock.calls[0][0];
  const message = decodeURIComponent(whatsappUrl.split('text=')[1]);
  expect(message).toContain('Evento: Casamento Civil');
  expect(message).toContain('Local: Lavras/MG');
  expect(message).not.toContain('Data:');
  expect(message).not.toContain('Horário:');
  expect(message).not.toContain('Meu nome:');
  openWindow.mockRestore();
});

test('opens WhatsApp with the wedding details in a prepared message', () => {
  const openWindow = jest.spyOn(window, 'open').mockImplementation(() => null);
  render(<App />);

  fireEvent.change(screen.getByLabelText('Seu nome'), { target: { value: 'Ana' } });
  fireEvent.change(screen.getByLabelText('Tipo de evento'), { target: { value: 'Casamento' } });
  fireEvent.change(screen.getByLabelText('Data da cerimônia'), { target: { value: '2027-01-02' } });
  fireEvent.change(screen.getByLabelText('Horário da cerimônia'), { target: { value: '14:30' } });
  fireEvent.change(screen.getByLabelText('Local do making of da noiva'), {
    target: { value: 'Casa da noiva, São Paulo/SP' },
  });
  fireEvent.change(screen.getByLabelText('Local da cerimônia'), {
    target: { value: 'Espaço Jardim, São Paulo/SP' },
  });
  fireEvent.change(screen.getByLabelText('Local da recepção'), {
    target: { value: 'Salão Central, São Paulo/SP' },
  });

  fireEvent.click(screen.getByRole('button', { name: /continuar pelo whatsapp/i }));

  expect(openWindow).toHaveBeenCalledWith(
    expect.stringContaining('https://wa.me/5535997426858?text='),
    '_blank',
    'noopener,noreferrer'
  );
  const whatsappUrl = openWindow.mock.calls[0][0];
  expect(whatsappUrl).toContain(encodeURIComponent('Data da cerimônia: 02/01/2027'));
  expect(whatsappUrl).toContain(encodeURIComponent('Horário da cerimônia: 14:30'));
  expect(whatsappUrl).toContain(encodeURIComponent('Local do making of da noiva: Casa da noiva, São Paulo/SP'));
  expect(whatsappUrl).toContain(encodeURIComponent('Local da cerimônia: Espaço Jardim, São Paulo/SP'));
  expect(whatsappUrl).toContain(encodeURIComponent('Local da recepção: Salão Central, São Paulo/SP'));
  openWindow.mockRestore();
});

test.each([
  ['Casamento Civil', 'civilDate', 'civilTime', 'civilLocation'],
  ['Batizado', 'baptismDate', 'baptismTime', 'baptismLocation'],
])('opens WhatsApp with %s details', (eventType, dateField, timeField, locationField) => {
  const openWindow = jest.spyOn(window, 'open').mockImplementation(() => null);
  render(<App />);

  fireEvent.change(screen.getByLabelText('Seu nome'), { target: { value: 'Ana' } });
  fireEvent.change(screen.getByLabelText('Tipo de evento'), { target: { value: eventType } });
  fireEvent.change(screen.getByLabelText('Data'), { target: { value: '2027-01-02' } });
  fireEvent.change(screen.getByLabelText('Horário'), { target: { value: '10:30' } });
  fireEvent.change(screen.getByLabelText('Local'), { target: { value: 'Igreja, Lavras/MG' } });

  const dateInput = document.querySelector(`[name="${dateField}"]`);
  const timeInput = document.querySelector(`[name="${timeField}"]`);
  const locationInput = document.querySelector(`[name="${locationField}"]`);
  expect(dateInput).toHaveValue('2027-01-02');
  expect(timeInput).toHaveValue('10:30');
  expect(locationInput).toHaveValue('Igreja, Lavras/MG');

  fireEvent.click(screen.getByRole('button', { name: /continuar pelo whatsapp/i }));

  const whatsappUrl = openWindow.mock.calls[0][0];
  expect(whatsappUrl).toContain(encodeURIComponent('Evento: ' + eventType));
  expect(whatsappUrl).toContain(encodeURIComponent('Data: 02/01/2027'));
  expect(whatsappUrl).toContain(encodeURIComponent('Horário: 10:30'));
  expect(whatsappUrl).toContain(encodeURIComponent('Local: Igreja, Lavras/MG'));
  openWindow.mockRestore();
});

test('includes optional essay details in the WhatsApp message', () => {
  const openWindow = jest.spyOn(window, 'open').mockImplementation(() => null);
  render(<App />);

  fireEvent.change(screen.getByLabelText('Seu nome'), { target: { value: 'Ana' } });
  fireEvent.change(screen.getByLabelText('Tipo de evento'), { target: { value: 'Ensaio' } });
  fireEvent.change(screen.getByLabelText('Tipo do ensaio'), { target: { value: 'Casual' } });
  fireEvent.change(screen.getByLabelText('Conte-me mais sobre o seu ensaio'), {
    target: { value: 'Ensaio ao ar livre no fim da tarde' },
  });
  fireEvent.change(screen.getByPlaceholderText('Escreva aqui se quiser compartilhar mais algum detalhe'), {
    target: { value: 'Prefiro receber o orçamento por mensagem.' },
  });
  fireEvent.click(screen.getByRole('button', { name: /continuar pelo whatsapp/i }));

  const whatsappUrl = openWindow.mock.calls[0][0];
  expect(whatsappUrl).toContain(encodeURIComponent('Tipo do ensaio: Casual'));
  expect(whatsappUrl).toContain(
    encodeURIComponent('Sobre o ensaio: Ensaio ao ar livre no fim da tarde')
  );
  expect(whatsappUrl).toContain(
    encodeURIComponent('Comentário: Prefiro receber o orçamento por mensagem.')
  );
  openWindow.mockRestore();
});

test('links to the photographer Instagram profile', () => {
  render(<App />);

  const instagramLink = screen.getByRole('link', { name: 'Instagram da Lane Fotografias' });
  expect(instagramLink).toHaveAttribute('href', 'https://www.instagram.com/lanefotografias_/');
  expect(instagramLink).toHaveAttribute('target', '_blank');
  expect(instagramLink).toHaveAttribute('rel', 'noopener noreferrer');
});
