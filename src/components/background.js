import gsap from 'gsap';

export class BackgroundManager {
    constructor() {
        this.container = document.createElement('div');
        this.container.id = 'global-background';
        Object.assign(this.container.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            zIndex: '-5',
            overflow: 'hidden',
            background: '#0a0a0a' // Base color
        });
        document.body.prepend(this.container);

        this.blobs = [];
        this.colors = {
            intro: ['#2563eb', '#7c3aed', '#db2777'], // Blue, Purple, Pink
            viral: ['#7c3aed', '#f59e0b', '#ef4444'], // Purple, Orange, Red
            tech: ['#10b981', '#3b82f6', '#06b6d4'],  // Green, Blue, Cyan
            climate: ['#3b82f6', '#14b8a6', '#84cc16'], // Blue, Teal, Lime
            peru: ['#f59e0b', '#dc2626', '#fbbf24'],   // Orange, Red, Gold
            outro: ['#ffffff', '#9ca3af', '#4b5563']   // White/Gray (Monochrome)
        };

        this.initBlobs();
    }

    initBlobs() {
        // Create 3 large blobs
        for (let i = 0; i < 3; i++) {
            const blob = document.createElement('div');
            Object.assign(blob.style, {
                position: 'absolute',
                borderRadius: '50%',
                filter: 'blur(80px)',
                opacity: '0.6',
                width: '60vw',
                height: '60vw',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                mixBlendMode: 'screen',
                transition: 'background-color 2s ease' // Smooth color transition
            });
            this.container.appendChild(blob);
            this.blobs.push(blob);

            // Start random movement
            this.animateBlob(blob);
        }

        // Set initial colors
        this.updateColors('intro');
    }

    animateBlob(blob) {
        // Random movement logic
        const x = (Math.random() - 0.5) * 50; // +/- 25vw
        const y = (Math.random() - 0.5) * 50; // +/- 25vh
        const scale = 0.8 + Math.random() * 0.4; // 0.8 - 1.2
        const duration = 10 + Math.random() * 10; // 10-20s

        gsap.to(blob, {
            xPercent: x,
            yPercent: y,
            scale: scale,
            duration: duration,
            ease: 'sine.inOut',
            onComplete: () => this.animateBlob(blob)
        });
    }

    updateColors(sectionId) {
        const palette = this.colors[sectionId] || this.colors['intro'];

        this.blobs.forEach((blob, i) => {
            // Cycle through palette
            const color = palette[i % palette.length];
            blob.style.backgroundColor = color;
        });
    }
}
