const botaoBuscar = document.getElementById('buscarCep');
botaoBuscar.addEventListener('click', buscarCEP);

async function buscarCEP() {
    const cep = document.getElementById('cep').value.trim();

    if (cep.length !== 8) {
        alert("CEP inválido. Insira um CEP com 8 números.");
        limparCampos();
        return;
    }

    try {
        const response = await fetch(`https://cep.awesomeapi.com.br/json/${cep}`);

        if (!response.ok) throw new Error("CEP não encontrado");

        const data = await response.json();

        if (!data.city) throw new Error("CEP não encontrado");

        document.getElementById('rua').value = data.address;
        document.getElementById('bairro').value = data.district;
        document.getElementById('cidade').value = data.city;
        document.getElementById('estado').value = data.state;

    } catch (error) {
        alert(error.message);
        limparCampos();
    }
}


function limparCampos() {
    document.getElementById('rua').value = '';
    document.getElementById('bairro').value = '';
    document.getElementById('cidade').value = '';
    document.getElementById('estado').value = '';
}
