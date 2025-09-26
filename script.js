document.addEventListener("DOMContentLoaded", () => {

    const selectTipo = document.getElementById('slctipoCampo');
    const labelPrincipal = document.getElementById('lblPrincipal');
    const grupoOutros = document.getElementById('grupoOutros');
    const inputPrincipal = document.getElementById('campoPrincipal');
    const inputOutros = document.getElementById('descricaoOutros');
    const btnEnviar = document.getElementById('btnEnviar');
    const btnLimpar = document.getElementById('btnLimpar');
    const feedback = document.getElementById('feedback');

    function aplicarRegras() {
        
        if (selectTipo.value == "nome") 
        {
            labelPrincipal.textContent = "Nome";
        }
        else
        {
            labelPrincipal.textContent = "Razão Social";
        }

        if(selectTipo.value == "outros")
        {
            grupoOutros.classList.remove("hidden");
        }
        else
        {
            grupoOutros.classList.add('hidden');
            inputOutros.value = "";
        }

    }

    selectTipo.addEventListener("change", aplicarRegras);
}
);