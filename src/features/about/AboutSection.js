import './about.css';
import yuriImage from '../../assets/Yuri-Aciole.webp';
import prIcon from '../../assets/icons/premierepro.svg';
import aeIcon from '../../assets/icons/aftereffects.svg';
import psIcon from '../../assets/icons/photoshop.svg';
import aiIcon from '../../assets/icons/illustrator.svg';

export function AboutSection() {
  return `
    <section class="about-section animate-in" id="about-section">
      <div class="about-bg-layer" id="about-bg-layer"></div>
      <div class="container">
        <div class="about-media">
          <span class="about-media-label">Yuri Aciole — Editor & Motion Designer</span>
          <div class="about-image-frame">
            <img src="${yuriImage}" alt="Yuri Aciole — Especialista em Edição de Vídeo e Motion Design na Aciole Studio" class="about-image" />
          </div>

          <div class="about-tools">
            <span class="about-tools-label">Softwares &amp; Ferramentas</span>
            <div class="about-tools-list">
              <div class="about-tool-item">
                <div class="about-tool-icon about-tool--pr" title="Adobe Premiere Pro">
                  <img src="${prIcon}" alt="Adobe Premiere Pro" width="46" height="46" loading="lazy" />
                </div>
                <span class="about-tool-name">Premiere Pro</span>
              </div>

              <div class="about-tool-item">
                <div class="about-tool-icon about-tool--ae" title="Adobe After Effects">
                  <img src="${aeIcon}" alt="Adobe After Effects" width="46" height="46" loading="lazy" />
                </div>
                <span class="about-tool-name">After Effects</span>
              </div>

              <div class="about-tool-item">
                <div class="about-tool-icon about-tool--ps" title="Adobe Photoshop">
                  <img src="${psIcon}" alt="Adobe Photoshop" width="46" height="46" loading="lazy" />
                </div>
                <span class="about-tool-name">Photoshop</span>
              </div>

              <div class="about-tool-item">
                <div class="about-tool-icon about-tool--ai" title="Adobe Illustrator">
                  <img src="${aiIcon}" alt="Adobe Illustrator" width="46" height="46" loading="lazy" />
                </div>
                <span class="about-tool-name">Illustrator</span>
              </div>
            </div>
          </div>
        </div>

        <div class="about-content">
          <span class="section-label" style="color: rgba(255,255,255,0.35)">Sobre Yuri Aciole</span>
          <h2>
            CRIATIVIDADE<br />
            EM <span class="highlight">MOVIMENTO.</span>
          </h2>
          <p class="global-scroll-gradient">
      Comecei a editar vídeos ainda na adolescência, para o meu próprio canal, só por diversão. Depois de um tempo, deixei isso de lado.

Anos depois, durante um estágio em análise e desenvolvimento de sistemas, alguém precisava editar os vídeos de treinamento da empresa. Não era a minha área, mas eu sabia editar. Fiz mais de 10 vídeos, com cerca de 15 minutos cada. No fim, os instrutores me disseram que eu tinha talento.

Aquele elogio mudou a forma como eu via a edição. O que era hobby virou algo que eu quis levar a sério. Hoje trabalho com edição de vídeo, motion design e pós-produção, e o Aciole Studio é onde junto isso com o que aprendi em tecnologia: ritmo, movimento e identidade para contar boas histórias visuais.

Faço vídeos para redes sociais, conteúdos institucionais e animações para marcas e criadores que querem se destacar.
          </p>

          <div class="about-stats">
            <div class="about-stat">
              <span class="about-stat-value global-scroll-gradient">2+</span>
              <span class="about-stat-label">Anos</span>
            </div>
            <div class="about-stat">
              <span class="about-stat-value global-scroll-gradient">15+</span>
              <span class="about-stat-label">Projetos</span>
            </div>
            <div class="about-stat">
              <span class="about-stat-value global-scroll-gradient">100%</span>
              <span class="about-stat-label">Foco</span>
            </div>
          </div>

          <a href="https://wa.me/24999593389" target="_blank" rel="noopener noreferrer" class="btn-outline-white">
            Fale Comigo <span class="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  `;
}
