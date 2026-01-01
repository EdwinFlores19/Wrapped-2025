import gsap from 'gsap';

export const peruSection = {
  id: 'peru',
  render: () => `
    <div class="content-container">
      <h2 class="section-title highlight-peru">PERÚ RISING 2025</h2>
      <div class="peru-grid">
        <div class="peru-card">
          <h3>Economic Boom</h3>
          <p class="big-num">3.3%</p>
          <p>GDP Growth (Leader in LatAm)</p>
        </div>
        <div class="peru-card">
          <h3>Chancay Port</h3>
          <p>The new "Singapore of South America" is fully operational.</p>
        </div>
        <div class="peru-card">
          <h3>Inflation</h3>
          <p class="big-num">2.0%</p>
          <p>Lowest in the region.</p>
        </div>
      </div>
    </div>
  `,
  animate: (element) => {
    const tl = gsap.timeline();

    tl.from(element.querySelector('.section-title'), {
      y: -50, opacity: 0, duration: 1, ease: 'circ.out'
    });

    const cards = element.querySelectorAll('.peru-card');
    cards.forEach((c, i) => {
      tl.from(c, {
        y: 100, opacity: 0, duration: 0.8, delay: i * 0.2
      }, '-=0.6');
    });

    return tl;
  }
};
