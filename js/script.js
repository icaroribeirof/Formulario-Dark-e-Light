// Armazena na variável "mode" o ID do mode-icon que é o ícone que altera o tema
const mode = document.getElementById('mode-icon');

// Cria o evento de click ao clicar sobre o ícone de tema
mode.addEventListener('click', () => {

    // Pega o formulário
    const form = document.getElementById('login-form');

    // Verifica se o ícone de tema contém a classe "fa-moon"
    if(mode.classList.contains('fa-moon')) {
        // Caso tenha, remove o ícone de lua e adiciona o de sol
        mode.classList.remove('fa-moon');
        mode.classList.add('fa-sun');

        // Também aciona a classe dark no CSS e faz o formulário ficar no modo noturno
        form.classList.add('dark')

    // Senão adiciona o ícone de lua e remove o de sol    
    } else {
        mode.classList.add('fa-moon');
        mode.classList.remove('fa-sun');

        // Também remove a classe dark no CSS e faz o formulário ficar no modo claro
        form.classList.remove('dark')
    }
});