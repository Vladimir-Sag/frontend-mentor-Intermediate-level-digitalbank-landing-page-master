document.addEventListener('DOMContentLoaded',()=>{

    function showNotification(text, color) {
        const oldNotification = document.querySelector('.my-popup');
        if (oldNotification) oldNotification.remove();

        const notification = document.createElement('div');
        notification.classList.add('my-popup');
        notification.textContent = text;

        Object.assign(notification.style, {
            position: 'fixed',
            left: '50%',
            top: '20px',
            zIndex: '100000',
            padding: '10px 20px',
            backgroundColor: color,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            borderRadius: '4px',
            transition: 'all 0.5s ease',
            opacity: '0',
            transform: 'translate(-50%, -20px)' 
        });

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translate(-50%, 0)';
        }, 30);

        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translate(-50%, -20px)';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
        }

        document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href') === '#' || link.hostname === window.location.hostname || !link.hostname) {
                e.preventDefault();
                showNotification(`Follow the link ${link.textContent} ......`, 'var(--Green-500)');
            }
        });
        });

        document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', () => {
            showNotification("Great! We've received your request for an invite.", 'var(--Cyan-400)');
        });
    });
})




