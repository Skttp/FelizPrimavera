document.getElementById('flor-btn').addEventListener('click', function() {
    const canvas = document.getElementById('pixel-canvas');
    const ctx = canvas.getContext('2d');
    const mensajeJenni = document.getElementById('mensaje-jenni');

    const pixelSize = 10; 
    const flowerColors = ['#FFFF00', '#FFD700', '#FFA500']; 
    const stemColor = '#228B22'; 
    const leavesColor = '#006400'; 

    let flowers = [];
    const numFlowers = 5;

   
    function drawPixel(x, y, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
    }

    
    function drawFlower(centerX, centerY, scale, colorIndex) {
        const baseColor = flowerColors[colorIndex % flowerColors.length];
        const darkColor = '#CCB000';
        const lightColor = '#FFFFCC';  

       
        drawPixel(centerX, centerY, darkColor);

        
        if (scale > 0.3) {
            drawPixel(centerX, centerY - 1, baseColor);
            drawPixel(centerX, centerY + 1, baseColor);
            drawPixel(centerX - 1, centerY, baseColor);
            drawPixel(centerX + 1, centerY, baseColor);
        }

   
        if (scale > 0.6) {
            drawPixel(centerX - 1, centerY - 1, baseColor);
            drawPixel(centerX + 1, centerY - 1, baseColor);
            drawPixel(centerX - 1, centerY + 1, baseColor);
            drawPixel(centerX + 1, centerY + 1, baseColor);
        }

        
        if (scale > 0.8) {
             drawPixel(centerX, centerY + 2, stemColor);
             drawPixel(centerX, centerY + 3, stemColor);
        }

      
        if (scale > 0.9) {
            drawPixel(centerX + 1, centerY + 3, leavesColor);
        }

        
    }

    
    for (let i = 0; i < numFlowers; i++) {
        flowers.push({
            x: Math.floor(Math.random() * (canvas.width / pixelSize - 4)) + 2,
            y: Math.floor(Math.random() * (canvas.height / pixelSize - 4)) + 2,
            scale: 0,
            targetScale: 1,
            speed: 0.05 + Math.random() * 0.05,
            colorIndex: i 
        });
    }

    let animationStartTime = null;
    const animationDuration = 3000; 

    function animate(currentTime) {
        if (!animationStartTime) {
            animationStartTime = currentTime;
        }

        const elapsedTime = currentTime - animationStartTime;
        const progress = Math.min(elapsedTime / animationDuration, 1);

        ctx.clearRect(0, 0, canvas.width, canvas.height); 

        flowers.forEach(flor => {
            flor.scale = Math.min(flor.scale + flor.speed * (1 - progress), flor.targetScale);
            drawFlower(flor.x, flor.y, flor.scale, flor.colorIndex);
        });

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
         
            mensajeJenni.classList.remove('oculto');
        }
    }

  
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    mensajeJenni.classList.add('oculto'); 
    animationStartTime = null; 
    flowers.forEach(flor => flor.scale = 0); 

    requestAnimationFrame(animate);
});