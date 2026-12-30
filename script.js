let Jlm = 0;
let hrg = 0;
const button = document.getElementById('Tombol')
const output = document.getElementById('jlm-out')
const outputHarga = document.getElementById('hrg-out')
output.textContent = "Isi keranjang: 0"
outputHarga.textContent = "Rp0"

button.addEventListener('click', function () {
  Jlm++;
  hrg += 25000;
  output.textContent = "Isi keranjang: " + Jlm;
  outputHarga.textContent = "Rp " + hrg;
});

const resetButton = document.getElementById('reset')

resetButton.addEventListener('click', function () {
  Jlm = 0
  hrg = 0

  output.textContent = "Isi keranjang: " + Jlm;
  outputHarga.textContent = "Rp " + hrg;
})
