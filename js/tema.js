const selectTema = document.getElementById('seletor-tema')

window.addEventListener('DOMContentLoaded', () => { 
    const temaPag = localStorage.getItem('temaPag');

    if (temaPag)
        selectTema.value = temaPag
});

selectTema.addEventListener('change', function(event) {
    console.log(selectTema.value)
    localStorage.setItem('temaPag', selectTema.value)
});