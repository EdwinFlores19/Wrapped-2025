import gsap from 'gsap';

export const climateSection = {
  id: 'climate',
  render: () => `
    <div class="content-container">
      <h2 class="section-title">CLIMATE HOPE</h2>
      <div class="climate-stats">
        <div class="stat-circle">
          <span class="val">COP30</span>
          <span class="lbl">Amazon Pact</span>
        </div>
        <div class="stat-circle">
          <span class="val">Solar</span>
          <span class="lbl">Cheaper than Oil</span>
        </div>
        <div class="stat-circle">
          <span class="val">-5%</span>
          <span class="lbl">Global Emissions</span>
        </div>
      </div>
    </div>
  `,
  animate: (element) => {
    const tl = gsap.timeline();

    tl.from(element.querySelector('.section-title'), {
      scale: 0.5, opacity: 0, duration: 1
    });

    const circles = element.querySelectorAll('.stat-circle');
    circles.forEach((c, i) => {
      tl.from(c, {
        scale: 0, opacity: 0, duration: 0.8, ease: 'back.out(1.7)'
      }, '-=0.6');
    });

    return tl;
  }
};
