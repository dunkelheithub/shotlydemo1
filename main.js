const translations = {
  en: {
    heroHeadline: "The easiest way to book a photographer in Buenos Aires.",
    heroSubheadline: "Fixed prices. Verified talent. Secure booking. Get professional photos without the back-and-forth.",
    heroCta: "Browse Photographers",
    promHeader1: "Curated Photo Icons",
    promBody1: "We only partner with established Buenos Aires artists. Photographers with high-end Instagram reputations and a unique signature style you won’t find elsewhere.",
    promHeader2: "Artistic Post-Processing",
    promBody2: "Every image is meticulously edited to match the artist's specific vision. We prioritize high-end retouching over rushed, automated filters.",
    promHeader3: "Reliable Turnaround",
    promBody3: "View each artist's specific delivery window—from express 72h edits to detailed 7-day masterpieces. Clear timelines, no surprises.",
    promHeader4: "Escrow Protection",
    promBody4: "Your payment is held securely and only released to the photographer after your final gallery is successfully delivered and verified by you.",
    topRatedTitle: "TOP-RATED PHOTOGRAPHERS IN BUENOS AIRES",
    bookNow: "Book Now",
    clientReviewsTitle: "CLIENT REVIEWS",
    recruitHeadline: "Turn your lens into a business. Join Buenos Aires' largest photography network.",
    recruitSubheadline: "Secure payments, no-show protection, and global reach. Focus on your art, we handle the rest.",
    recruitCta: "Join as a Photographer"
  },
  es: {
    heroHeadline: "La forma más fácil de reservar un fotógrafo en Buenos Aires.",
    heroSubheadline: "Precios fijos. Talento verificado. Reserva segura. Obtén fotos profesionales sin idas y vueltas.",
    heroCta: "Ver Fotógrafos",
    promHeader1: "Íconos de la Fotografía",
    promBody1: "Solo nos asociamos con artistas consagrados de Buenos Aires. Fotógrafos con reputación premium en Instagram y un estilo único que no encontrarás en otro lugar.",
    promHeader2: "Postproducción Artística",
    promBody2: "Cada imagen es editada meticulosamente para coincidir con la visión del artista. Priorizamos el retoque de alta gama sobre los filtros automáticos.",
    promHeader3: "Entrega Confiable",
    promBody3: "Revisa el tiempo de entrega de cada artista—desde ediciones exprés de 72h hasta obras maestras de 7 días. Tiempos claros, sin sorpresas.",
    promHeader4: "Protección de Pago",
    promBody4: "Tu pago se retiene de forma segura y solo se libera después de que tu galería final sea entregada exitosamente y verificada por ti.",
    topRatedTitle: "FOTÓGRAFOS MEJOR VALORADOS EN BUENOS AIRES",
    bookNow: "Reservar Ahora",
    clientReviewsTitle: "RESEÑAS DE CLIENTES",
    recruitHeadline: "Convierte tu cámara en un negocio. Únete a la red de fotografía más grande de Buenos Aires.",
    recruitSubheadline: "Pagos seguros, protección contra ausencias y alcance global. Enfócate en tu arte, nosotros nos encargamos del resto.",
    recruitCta: "Únete como Fotógrafo"
  },
  pt: {
    heroHeadline: "A maneira mais fácil de reservar um fotógrafo em Buenos Aires.",
    heroSubheadline: "Preços fixos. Talento verificado. Reserva segura. Tenha fotos profissionais sem complicação.",
    heroCta: "Navegar Fotógrafos",
    promHeader1: "Ícones da Fotografia",
    promBody1: "Fazemos parceria apenas com artistas consagrados. Fotógrafos com reputação premium no Instagram e um estilo único que você não encontrará em outro lugar.",
    promHeader2: "Pós-produção Artística",
    promBody2: "Cada imagem é meticulosamente editada para combinar com a visão do artista. Priorizamos retoques de ponta em vez de filtros automatizados.",
    promHeader3: "Prazo Confiável",
    promBody3: "Veja a janela de entrega de cada artista — de edições expressas de 72h a obras-primas detalhadas de 7 dias. Prazos claros, sem surpresas.",
    promHeader4: "Proteção de Pagamento",
    promBody4: "Seu pagamento é mantido com segurança e liberado apenas após sua galeria final ser entregue com sucesso e verificada por você.",
    topRatedTitle: "FOTÓGRAFOS MAIS BEM AVALIADOS EM BUENOS AIRES",
    bookNow: "Reservar Agora",
    clientReviewsTitle: "AVALIAÇÕES DE CLIENTES",
    recruitHeadline: "Transforme sua lente num negócio. Junte-se à maior rede de fotografia de Buenos Aires.",
    recruitSubheadline: "Pagamentos seguros, proteção contra faltas e alcance global. Foque na sua arte, nós cuidamos do resto.",
    recruitCta: "Junte-se como Fotógrafo"
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Language Switcher
  const langButtons = document.querySelectorAll('.language-switcher button');
  langButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Remove active class
      langButtons.forEach(b => b.classList.remove('active'));
      // Add active class
      e.target.classList.add('active');
      
      const lang = e.target.getAttribute('data-lang');
      updateLanguage(lang);
    });
  });

  function updateLanguage(lang) {
    const text = translations[lang];
    if(!text) return;

    // We select elements and replace inner text without losing HTML structure
    document.querySelector('.main-headline').textContent = text.heroHeadline;
    document.querySelector('.sub-headline').textContent = text.heroSubheadline;
    document.querySelector('.hero-content .primary-cta').textContent = text.heroCta;
    
    document.querySelector('.photographers-section .section-title').textContent = text.topRatedTitle;
    document.querySelectorAll('.photographer-card .secondary-cta').forEach(btn => {
      btn.textContent = text.bookNow;
    });

    document.querySelector('.reviews-section .section-title').textContent = text.clientReviewsTitle;
    
    document.querySelector('.recruit-headline').textContent = text.recruitHeadline;
    const recruitBody = document.querySelector('.recruit-subheadline');
    const recruitCta = document.querySelector('.recruitment-section .primary-cta');
    recruitBody.textContent = text.recruitSubheadline;
    if(recruitCta) {
      recruitCta.textContent = text.recruitCta;
    }

    const pHeader1 = document.querySelector('.prom-header-1');
    const pBody1 = document.querySelector('.prom-body-1');
    const pHeader2 = document.querySelector('.prom-header-2');
    const pBody2 = document.querySelector('.prom-body-2');
    const pHeader3 = document.querySelector('.prom-header-3');
    const pBody3 = document.querySelector('.prom-body-3');
    const pHeader4 = document.querySelector('.prom-header-4');
    const pBody4 = document.querySelector('.prom-body-4');

    if(pHeader1) {
      pHeader1.textContent = text.promHeader1;
      pBody1.textContent = text.promBody1;
      pHeader2.textContent = text.promHeader2;
      pBody2.textContent = text.promBody2;
      pHeader3.textContent = text.promHeader3;
      pBody3.textContent = text.promBody3;
      pHeader4.textContent = text.promHeader4;
      pBody4.textContent = text.promBody4;
    }
    
    // Note: Review flags and original reviews text are deliberately kept in their original EN/ES/PT languages as per the prompt requirements.
  }
});
