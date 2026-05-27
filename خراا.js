  function showLove(){

        alert('كل سنة وانتي أجمل حاجة في حياتي ❤️');

    }

    const startDate = new Date('2026-4-14-10:11');

    function updateCounter(){

        const now = new Date();

        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

        const minutes = Math.floor((diff / (1000 * 60)) % 60);

        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById('days').innerText = days;
        document.getElementById('hours').innerText = hours;
        document.getElementById('minutes').innerText = minutes;
        document.getElementById('seconds').innerText = seconds;

    }

    setInterval(updateCounter,1000);

    updateCounter();

    const canvas = document.getElementById('stars');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let stars = [];

    for(let i = 0; i < 200; i++){

        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2,
            speed: Math.random() * 0.5
        });

    }

    function animateStars(){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        ctx.fillStyle = 'white';

        stars.forEach(star => {

            ctx.beginPath();

            ctx.arc(star.x,star.y,star.radius,0,Math.PI*2);

            ctx.fill();

            star.y += star.speed;

            if(star.y > canvas.height){

                star.y = 0;
                star.x = Math.random() * canvas.width;

            }

        });

        requestAnimationFrame(animateStars);

    }

    animateStars();

    function createHeart(){

        const heart = document.createElement('div');

        heart.classList.add('floating-heart');

        heart.innerHTML = '❤️';

        heart.style.left = Math.random() * window.innerWidth + 'px';

        heart.style.fontSize = Math.random() * 30 + 20 + 'px';

        heart.style.animationDuration = Math.random() * 3 + 3 + 's';

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        },6000);

    }

    setInterval(createHeart,400);

    window.addEventListener('resize', () => {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

    });