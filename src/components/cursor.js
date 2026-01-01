export const initCursor = () => {
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    const follower = document.createElement('div');
    follower.classList.add('cursor-follower');
    document.body.appendChild(follower);

    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

        // Smooth follower
        follower.animate({
            transform: `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`
        }, {
            duration: 500,
            fill: 'forwards'
        });
    });

    // Hover effects
    const links = document.querySelectorAll('a, button, .milestone, .stat');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });
        link.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });
};
