document.addEventListener('DOMContentLoaded', () => {
    const icon = document.querySelector('.variant-icon img');
    if (icon) {
        icon.addEventListener('click', () => {
            const overlay = document.createElement('div');
            overlay.style.position = 'fixed';
            overlay.style.width = '100vw';
            overlay.style.height = '100vh';
            overlay.style.background = "url('для скриптов/кот-смеётся.png') no-repeat";
            overlay.style.backgroundSize = '100% 100%';
            overlay.style.zIndex = '1000';
            document.body.appendChild(overlay);

            const audio = new Audio('для скриптов/GAGAGA.mp3');
            audio.play();

            audio.addEventListener('ended', () => {
                document.body.removeChild(overlay);
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const tasks = document.querySelectorAll('.task');

    tasks.forEach(task => {
        let animationFrame;

        task.addEventListener('mouseover', () => {
            if (task.classList.contains('blue')) {
                let angle = 0;
                const rotate = () => {
                    angle = (angle + 5);
                    task.style.transform = `rotate(${angle}deg)`;
                    animationFrame = requestAnimationFrame(rotate);
                };
                rotate();
            } else if (task.classList.contains('green')) {
                let position = 0;
                let direction = 1;
                const bounce = () => {
                    position += direction * 2;
                    if (position > 15 || position < 0) direction = -direction;
                    task.style.transform = `translateY(${position}px)`;
                    animationFrame = requestAnimationFrame(bounce);
                };
                bounce();
            } else if (task.classList.contains('red')) {
                let angle = 0;
                const flip = () => {
                    angle = (angle + 5)
                    task.style.transform = `rotateY(${angle}deg)`;
                    animationFrame = requestAnimationFrame(flip);
                };
                flip();
            } else if (task.classList.contains('purple')) {
                let position = 0;
                let direction = 1;
                const shake = () => {
                    position += direction * 2;
                    if (position > 8 || position < -8) direction = -direction;
                    task.style.transform = `translateX(${position}px)`;
                    animationFrame = requestAnimationFrame(shake);
                };
                shake();
            }
        });

        task.addEventListener('mouseout', () => {
            cancelAnimationFrame(animationFrame);
            task.style.transform = ''; 
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const link = document.querySelector('.dropdown-content a[href="#"]:nth-child(3)');
    if (link) {
        link.addEventListener('click', (event) => {
            event.preventDefault();

            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = '0';
            modal.style.left = '0';
            modal.style.width = '100vw';
            modal.style.height = '100vh';
            modal.style.backgroundSize = '100% 100%';
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';
            modal.style.zIndex = '1000';

            const video = document.createElement('video');
            video.src = 'для скриптов/video.mp4'; 
            video.autoplay = true;

            modal.appendChild(video);
            document.body.appendChild(modal);

            modal.addEventListener('click', (event) => {
                if (event.target === modal) {
                    document.body.removeChild(modal);
                }
            });

            video.addEventListener('ended', () => {
                document.body.removeChild(modal);
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    let timer;
    let currentGif = null;

    const createGif = () => {
        const gif = document.createElement('video');
        gif.src = 'для скриптов/aesop.gif';
        gif.style.left = '0';
        gif.style.top = '0';
        gif.style.position = 'fixed';
        gif.style.zIndex = '1000';
        gif.style.width = '100vw';
        gif.style.height = '100vh';
        gif.style.opacity = '50%';
        gif.style.objectFit = 'cover';
        
        document.body.appendChild(gif);
        gif.autoplay = true;
        gif.loop = true;
        
        return gif;
    };

    const showGif = () => {
        currentGif = createGif();
    };

    const hideGif = () => {
        if (currentGif && currentGif.parentNode) {
            document.body.removeChild(currentGif);
            currentGif = null;
        }
    };

    const resetTimer = () => {
        clearTimeout(timer);
        timer = setTimeout(showGif, 20000);
    };

    document.addEventListener('mousemove', () => {
        hideGif();
        resetTimer();
    });

    resetTimer();
});

document.addEventListener('DOMContentLoaded', () => {
    const profileIcon = document.querySelector('.header-user img');
    
    if (profileIcon) {
        profileIcon.addEventListener('click', () => {
            const existing = document.querySelector('.spin-message');
            if (existing) existing.remove();
            
            const message = document.createElement('div');
            message.className = 'spin-message';
            message.textContent = 'Кто прочитал - тот лох';
            
            message.style.position = 'fixed';
            message.style.top = '50%';
            message.style.left = '50%';
            message.style.transform = 'translate(-50%, -50%) scale(0) rotate(0deg)';
            message.style.fontSize = '64px';
            message.style.color = '#3b819cff';
            message.style.zIndex = '10000';
            message.style.textAlign = 'center';
            message.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
            
            document.body.appendChild(message);
            
            setTimeout(() => {
                message.style.opacity = '1';
                message.style.transform = 'translate(-50%, -50%) scale(1) rotate(360deg)';
            }, 10);
            
            setTimeout(() => {
                message.style.opacity = '0';
                message.style.transform = 'translate(-50%, -50%) scale(0) rotate(-360deg)';
                
                setTimeout(() => {
                    if (message.parentNode) {
                        message.remove();
                    }
                }, 800);
            }, 3000);
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const pastelColors = {
        blue: '#e6f2ff',
        green: '#e6f9e6',
        red: '#ffe6e6',
        purple: '#f0e6ff'
    };
    
    let currentColor = null;
    const colorOptions = document.querySelectorAll('.color-option');
    const defaultLink = document.querySelector('.dropdown-content a[href="#"]');
    const checkboxes = document.querySelectorAll('.dropdown-content input[type="checkbox"]');
    const cards = document.querySelectorAll('.task');
    
    function changeBackground(color) {
        document.body.style.backgroundColor = color;
        document.body.style.transition = 'background-color 0.3s ease';
        currentColor = color;
    }
    
    function filterCardsByColor(colorClass = null) {    
        cards.forEach(card => {
            card.classList.remove('hidden-by-filter');
            
            if (colorClass === null) {
                card.style.display = '';
                card.style.opacity = '1';
                card.style.visibility = 'visible';
            } else {
                if (card.classList.contains(colorClass)) {
                    card.style.display = ''; 
                    card.style.opacity = '1';
                    card.style.visibility = 'visible';
                } else {
                    card.classList.add('hidden-by-filter');
                    card.style.display = 'none';
                    card.style.opacity = '0';
                    card.style.visibility = 'hidden';
                }
            }
        });
    }
    
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            const colorClass = option.className.split(' ')[1]; 
            const checkbox = document.getElementById(colorClass);
            
            if (pastelColors[colorClass]) {
                if (checkbox.checked) {
                    checkbox.checked = false;
                    changeBackground('#ffffff');
                    filterCardsByColor(null); 
                } else {
                    checkboxes.forEach(cb => cb.checked = false);
                    
                    checkbox.checked = true;
                    changeBackground(pastelColors[colorClass]);
                    filterCardsByColor(colorClass); 
                }
            }
        });
    });
    
    if (defaultLink) {
        defaultLink.addEventListener('click', (event) => {
            event.preventDefault();
            
            checkboxes.forEach(cb => cb.checked = false);
            
            changeBackground('#ffffff');
            
            filterCardsByColor(null);
        });
    }
    
    checkboxes.forEach(checkbox => {
        if (checkbox.checked && pastelColors[checkbox.id]) {
            changeBackground(pastelColors[checkbox.id]);
            filterCardsByColor(checkbox.id);
        }
    });
    filterCardsByColor(null);
});

document.addEventListener('DOMContentLoaded', () => {
    const earlyLink = document.querySelector('.dropdown-content a[href="#"]:nth-child(2)');
    
    if (earlyLink) {
        earlyLink.addEventListener('click', (event) => {
            event.preventDefault();
            
            const overlay = document.createElement('div');
            overlay.style.position = 'fixed';
            overlay.style.width = '100vw';
            overlay.style.height = '100vh';
            overlay.style.background = "url('для скриптов/rabbit.jpg') no-repeat";
            overlay.style.backgroundSize = '100% 100%';
            overlay.style.zIndex = '1000';
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 1s ease';
            
            document.body.appendChild(overlay);
            
            setTimeout(() => {
                overlay.style.opacity = '1';
            }, 10);

            const audio = new Audio('для скриптов/фнаф.mp3');
            audio.play();

            overlay.addEventListener('click', () => {
                if (overlay.parentNode) {
                    document.body.removeChild(overlay);
                    audio.pause();
                    audio.currentTime = 0;
                }
            });

            audio.addEventListener('ended', () => {
                if (overlay.parentNode) {
                    document.body.removeChild(overlay);
                }
            });
        });
    }
});