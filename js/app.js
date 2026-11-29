function mostrarModulo(nombre){
    const modulos = document.querySelectorAll('.modulo')

    modulos.forEach(modulo => {
        modulo.classList.remove('activo')
    });

    const seleccionado = document.getElementById(nombre)
    if (seleccionado) { seleccionado.classList.add('activo')}
}