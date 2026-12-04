const clock = document.querySelector('time');
const formatter = new Intl.DateTimeFormat('en-IN', {timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'});
function updateClock(){clock.textContent = formatter.format(new Date());}
updateClock();
setInterval(updateClock, 1000);
const wave = document.querySelector('.wave');
for(let i=0;i<53;i++){
  const bar=document.createElement('i');
  bar.style.height=(5+76*Math.abs(Math.sin(i*.27)*Math.cos(i*.59))*Math.sin(Math.PI*i/53))+'px';
  wave.append(bar);
}

const clickSound = new Audio('click.mp3');
clickSound.preload = 'auto';
document.addEventListener('click', () => {
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
}, {capture: true});
