import gsap from 'gsap';

export const viralSection = {
  id: 'viral',
  render: () => `
    <div class="content-container">
      <h2 class="section-title">MOMENTO VIRAL 2025</h2>
      <div class="viral-card">
        <div class="trophy-icon">🍳</div>
        <h3>Mundial de Desayunos</h3>
        <p class="host">by Ibai Llanos</p>
        <div class="winner-reveal">
          <p>AND THE WINNER IS...</p>
          <h1 class="winner-text">PERÚ 🇵🇪</h1>
          <p class="dish">Pan con Chicharrón</p>
          <div class="stats-grid">
            <div class="stat-item">
              <span class="stat-val">16</span>
              <span class="stat-label">Países</span>
            </div>
            <div class="stat-item">
              <span class="stat-val">50M+</span>
              <span class="stat-label">Votos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  animate: (element) => {
    const tl = gsap.timeline();

    tl.from(element.querySelector('.section-title'), {
      y: -50, opacity: 0, duration: 0.8
    })
      .from(element.querySelector('.viral-card'), {
        scale: 0.8, opacity: 0, duration: 0.8, ease: 'back.out(1.7)'
      })
      .from(element.querySelector('.winner-text'), {
        scale: 0, opacity: 0, duration: 1, ease: 'elastic.out(1, 0.3)'
      }, '+=0.2');

    // Floating trophy animation
    gsap.to(element.querySelector('.trophy-icon'), {
      y: -20, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });

    return tl;
  }
};
