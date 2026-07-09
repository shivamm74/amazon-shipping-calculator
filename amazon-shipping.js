function calculate () {
    let result = Number(document.querySelector('.input').value);
    console.log(result);
    if (result <= '50') {
        document.querySelector('.phra').innerHTML = `extra charges will be applied  , you have to pay ${result + 10}`
    }else if(result <= '50') {
        document.querySelector('.phra').innerHTML = `no extra charges will be applied you have to pay : ${result}`
    } else {
        document.querySelector('.phra').innerHTML = 'type a valid value'
    }
}