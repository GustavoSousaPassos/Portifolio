function enviar(event)
{
    event.preventDefault();
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const msg = document.getElementById('mensagem').value;
    const tel = '5511946608451';

    const text = `Olá, me chamo ${nome}, ${msg}`;
    const txt_formatado = encodeURIComponent(text);

    const url = `https://wa.me/${tel}?text=${txt_formatado}`;
    window.open(url, '_blank');

}
