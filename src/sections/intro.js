import gsap from 'gsap';

export const introSection = {
  id: 'intro',
  render: () => `
    <h1 class="title">2025<br>THE TURNAROUND</h1>
    <p class="subtitle">The year the world started winning again.</p>
    <div class="scroll-indicator">Scroll to witness the comeback</div>
  `,
  animate: (element) => {
    const tl = gsap.timeline();
    tl.from(element.querySelector('.title'), {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: 'power4.out'
    })
      .from(element.querySelector('.subtitle'), {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, '-=1');
    return tl;
  }
};
