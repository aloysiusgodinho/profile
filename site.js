// Navigation for narrow screens
const menuButton = document.getElementById('menu');
const navigation = document.getElementById('links');
function setOpen(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.onclick = () => setOpen(!navigation.classList.contains('open'));
navigation.onclick = () => setOpen(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') setOpen(false);
});

// Calculate age using the date in India.
const ageField = document.getElementById('age');
if (ageField) {
  const [month, day, year] = new Date().toLocaleDateString('en-US', {
    timeZone: 'Asia/Kolkata'
  }).split('/').map(Number);
  ageField.textContent = year - 1991 - Number(month < 7 || (month === 7 && day < 17));
}
