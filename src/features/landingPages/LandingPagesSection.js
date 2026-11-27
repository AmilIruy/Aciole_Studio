import './landingPages.css';
import motionVideo from '../../assets/aviao.mp4?url';
import motionThumb from '../../assets/motion_thumb.webp';

export function LandingPagesSection() {
  return `
    <section class="landing-section animate-in animate-repeat" id="landing-section">
      <div class="landing-bg-layer" id="landing-bg-layer"></div>
      <!-- Glow background overlay -->
      <div class="landing-bg-glow"></div>
      
      <div class="container">
        <div class="landing-content">
          <span class="landing-tag">02 — MODO IA</span>
          
          <h2 class="landing-title">
            <span class="landing-line">AUDIOVISUAL</span>
            <span class="landing-line">POTENCIALIZADO <em class="highlight">POR IA.</em></span>
          </h2>
          
          <p class="landing-description global-scroll-gradient">
            Utilizamos inteligência artificial para acelerar e elevar cada etapa da produção audiovisual. De roteiros e narração gerados com IA a edição automatizada, geração de assets visuais e trilhas sob medida — tudo pensado para entregar mais em menos tempo, sem abrir mão da qualidade criativa.
            A IA entra como ferramenta de amplificação: vídeos criados com prompts visuais, vozes sintéticas com expressividade real, motion gerado por modelos generativos e efeitos que antes levariam horas, agora em minutos.
            O resultado é conteúdo audiovisual moderno, dinâmico e alinhado com a identidade da sua marca — do conceito ao arquivo final.
          </p>
          
          <div class="landing-features">
            <div class="landing-feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7"/>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                </svg>
              </div>
              <span>Vídeos com IA</span>
            </div>
            
            <div class="landing-feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" y1="19" x2="12" y2="23"/>
                  <line x1="8" y1="23" x2="16" y2="23"/>
                </svg>
              </div>
              <span>Narração com IA</span>
            </div>

            <div class="landing-feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
              <span>Assets Gerados por IA</span>
            </div>

            <div class="landing-feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="23 4 23 10 17 10"/>
                  <polyline points="1 20 1 14 7 14"/>
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                </svg>
              </div>
              <span>Edição Automatizada</span>
            </div>
          </div>
        </div>

        <div class="landing-mockup">
          <div class="landing-mockup-wrapper">
             <div class="landing-mockup-glow"></div>
             <div class="landing-mockup-card landing-video-wrap">
               <img class="landing-video__thumbnail" src="${motionThumb}" alt="Capa do Vídeo — Modo IA" loading="lazy" />
               <button class="landing-play-btn" aria-label="Reproduzir vídeo">
                 <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
               </button>
               <video
                 class="landing-video"
                 data-video="${motionVideo}"
                 muted
                 playsinline
                 loop
                 preload="none"
               ></video>
               <div class="landing-video-overlay"></div>
               <div class="mockup-reflection"></div>
             </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initLandingVideo() {
  const wrap = document.querySelector('.landing-video-wrap');
  if (!wrap) return;

  const video = wrap.querySelector('.landing-video');
  const playBtn = wrap.querySelector('.landing-play-btn');
  const thumbnail = wrap.querySelector('.landing-video__thumbnail');

  if (!video || !playBtn) return;

  playBtn.addEventListener('click', () => {
    document.querySelectorAll('.motion-card__video, .landing-video').forEach((v) => {
      if (v !== video && !v.paused) {
        v.pause();
        const otherWrap = v.closest('.motion-card__video-wrap, .landing-video-wrap');
        if (otherWrap) {
          const otherBtn = otherWrap.querySelector('.motion-play-btn, .landing-play-btn');
          const otherThumb = otherWrap.querySelector('.motion-card__thumbnail, .landing-video__thumbnail');
          if (otherBtn) otherBtn.classList.remove('hidden');
          if (otherThumb && v.classList.contains('motion-card__video')) {
            v.removeAttribute('src');
            v.load();
            v.classList.remove('playing');
            otherThumb.classList.remove('hidden');
          }
        }
      }
    });

    const dataVideo = video.getAttribute('data-video');
    if (!video.getAttribute('src') && dataVideo) {
      video.setAttribute('src', dataVideo);
      video.load();
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        playBtn.classList.add('hidden');
        if (thumbnail) thumbnail.classList.add('hidden');
        video.classList.add('playing');
      }).catch((err) => {
        console.error('Erro ao reproduzir o vídeo do Modo IA:', err);
      });
    }
  });

  video.addEventListener('click', () => {
    if (!video.paused) {
      video.pause();
      playBtn.classList.remove('hidden');
    }
  });
}
