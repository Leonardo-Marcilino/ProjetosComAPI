const btnGerar   = document.getElementById('btn-gerar')
const btnDownload = document.getElementById('btn-download')
const inputTexto = document.getElementById('input-texto')
const qrcodeDiv  = document.getElementById('qrcode-img')

let qrcode = null

btnGerar.addEventListener('click', function() {

    let texto = inputTexto.value

    if (texto === '') {
        alert('Digite um texto ou URL!')
        return
    }

    // Limpa o QR Code anterior antes de gerar um novo
    qrcodeDiv.innerHTML = ''

    // Gera o QR Code dentro da div #qrcode-img
    qrcode = new QRCode(qrcodeDiv, {
        text: texto,
        width: 200,
        height: 200
    })
})

btnDownload.addEventListener('click', function() {

    const img = qrcodeDiv.querySelector('img')

    if (!img) {
        alert('Gere um QR Code primeiro!')
        return
    }

    // Cria um link temporário e força o download
    const link = document.createElement('a')
    link.href = img.src
    link.download = 'qrcode.png'
    link.click()
})
