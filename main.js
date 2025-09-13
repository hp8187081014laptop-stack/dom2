alert('Tovar narxi 300 ming so‘m');

let son = +prompt('Qancha pul bermoqchisiz?');

let header = document.querySelector('body');
let soz = document.createElement('h1');

header.append(soz);

soz.style.color = 'yellow';
soz.style.display = 'flex';
soz.style.justifyContent = 'center';
soz.style.paddingTop = '300px';
soz.style.fontSize = '50px';

soz.innerHTML = 'Tovar narxi 300 ming so‘m';

const num = Number(son);
if (Number.isNaN(num)) {
  alert("Xato: haqiqiy son kiritilmadi.");
} else {
  const result = num - 300;
  soz.innerHTML = `Qaytimingiz ${result}`
}
