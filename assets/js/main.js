document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Select the cursor element
    const cursor = document.getElementById('cursor');

    // 2. The "Brain" - Listen for mouse movement
    document.addEventListener('mousemove', (e) => {
        // e.clientX = mouse X position
        // e.clientY = mouse Y position
        
        // We set the CSS left/top values to match the mouse
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // 3. Optional: Add a little "click" animation
    document.addEventListener('mousedown', () => {
        cursor.style.transform = "translate(-5px, -5px) scale(0.9)";
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = "translate(-5px, -5px) scale(1)";
    });

    // 4. Scroll Animations (Timeline fade-in)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    });

    document.querySelectorAll('.timeline-item').forEach(item => {
        item.style.opacity = "0";
        item.style.transform = "translateY(20px)";
        item.style.transition = "all 0.6s ease-out";
        observer.observe(item);
    });
});