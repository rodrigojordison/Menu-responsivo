function openMenu() {
    let menu = document.querySelector('.menu-mobi');
    if (menu.classList.contains('open')) {
        menu.classList.remove('open');
        document.querySelector('.icon').src = 'imagens/menu_white_36dp.svg';
    } else {
        menu.classList.add('open');
        document.querySelector('.icon').src = 'imagens/close_white_36dp.svg';
    }
}
