const hackathonStart = new Date('2027-01-26T09:00:00');  

const pad = n => String(n).padStart(2, '0');

function updateCountdown() {
  const diff = hackathonStart - new Date();

  if (diff <= 0) {
    document.getElementById('countdown').textContent = 'The hackathon has begun!';
    return;
  }

  const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins  = Math.floor((diff / (1000 * 60)) % 60);
  const secs  = Math.floor((diff / 1000) % 60);

  document.getElementById('cd-days').textContent  = pad(days);
  document.getElementById('cd-hours').textContent = pad(hours);
  document.getElementById('cd-mins').textContent  = pad(mins);
  document.getElementById('cd-secs').textContent  = pad(secs);

  setTimeout(updateCountdown, 1000);
}

updateCountdown();