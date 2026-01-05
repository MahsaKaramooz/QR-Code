const generateBtn = document.querySelector('form button');
const qrCodeBox = document.querySelector('.qr-code');
const  qrInput = document.querySelector('form input');
const qrImage = document.querySelector('.qr-code img');

generateBtn.addEventListener('click' , () =>{
    let qrValue = qrInput.value;
    if(!qrValue){
        return alert('لطفا یک متن یا آدرس را وارد کن')
    }
    
    generateBtn.innerHTML = 'در حال دریافت QR Code';
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&color=b953d1&data=${qrValue}`
    qrImage.addEventListener('load' , () =>{
        qrCodeBox.classList.remove('hidden');
        generateBtn.innerHTML = 'تولید QR Code';
    })
})
qrInput.addEventListener('keyup' , ()=>{
    if(!qrInput.value){
        qrCodeBox.classList.add('hidden');
    }
})
