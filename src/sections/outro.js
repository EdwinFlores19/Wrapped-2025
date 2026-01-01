import gsap from 'gsap';

export const outroSection = {
    id: 'outro',
    render: () => `
    <h2>Ready for 2026?</h2>
    <button id="replay-btn" style="
      padding: 1rem 2rem; 
      font-size: 1.5rem; 
      border: 2px solid white; 
      background: transparent; 
      color: white; 
      border-radius: 50px; 
      cursor: pointer;
      margin-top: 2rem;
      transition: all 0.3s ease;
    ">Replay 2025</button>
  `,
    animate: (element) => {
        const tl = gsap.timeline();

        tl.from(element.querySelector('h2'), {
            scale: 2,
            opacity: 0,
            duration: 1,
            ease: 'power2.inOut'
        })
            .from(element.querySelector('button'), {
                scale: 0,
                duration: 0.5,
                ease: 'back.out(1.7)'
            });

        element.querySelector('#replay-btn').addEventListener('mouseenter', () => {
            gsap.to('#replay-btn', { scale: 1.1, backgroundColor: 'white', color: 'black', duration: 0.3 });
        });
        element.querySelector('#replay-btn').addEventListener('mouseleave', () => {
            gsap.to('#replay-btn', { scale: 1, backgroundColor: 'transparent', color: 'white', duration: 0.3 });
        });

        return tl;
    }
};
