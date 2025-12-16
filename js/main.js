// CONTROLE DE SEÇÕES
const links = document.querySelectorAll('a[data-section]');
const secoes = document.querySelectorAll('.secao');

links.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const alvo = link.getAttribute('data-section');

        secoes.forEach(sec => sec.classList.remove('ativa'));
        document.getElementById(alvo).classList.add('ativa');
    });
});

// CONFIRMAÇÃO DE CONTATO
document.getElementById('formContato').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('confirmacao').style.display = 'block';
});

// GRÁFICO CANCELAMENTOS
new Chart(document.getElementById('graficoCancelamentos'), {
    type: 'bar',
    data: {
        labels: ['2024', '2025'],
        datasets: [{
            label: 'Contratos Cancelados',
            data: [120, 210],
            backgroundColor: '#6f5aa7'
        }]
    }
});

// GRÁFICO INADIMPLÊNCIA
new Chart(document.getElementById('graficoInadimplencia'), {
    type: 'line',
    data: {
        labels: ['2024', '2025'],
        datasets: [{
            label: 'Inadimplência Combatida (R$)',
            data: [35000, 82000],
            borderColor: '#333',
            backgroundColor: '#333'
        }]
    }
});
