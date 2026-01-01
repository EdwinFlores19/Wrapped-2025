import gsap from 'gsap';

export const techSection = {
  id: 'tech',
  render: () => `
    <div class="content-container">
      <h2 class="section-title">TECH 2025</h2>
      <div class="tech-grid">
        <div class="tech-item">
          <h3>GPT-5 Arrives</h3>
          <p>Reasoning capabilities that rival human experts.</p>
        </div>
        <div class="tech-item">
          <h3>Agentic AI</h3>
          <p>Autonomous agents now handle 40% of digital workflows.</p>
        </div>
        <div class="tech-item">
          <h3>Neuromorphic Chips</h3>
          <p>Brain-inspired computing slashes energy costs by 90%.</p>
        </div>
      </div>
    </div>
  `,
  animate: (element) => {
    const tl = gsap.timeline();

    tl.from(element.querySelector('.section-title'), {
      x: -100, opacity: 0, duration: 1
    });

    const items = element.querySelectorAll('.tech-item');
    items.forEach((item, i) => {
      tl.from(item, {
        x: 100, opacity: 0, duration: 0.6, delay: i * 0.1
      }, '-=0.4');
    });

    return tl;
  }
};
