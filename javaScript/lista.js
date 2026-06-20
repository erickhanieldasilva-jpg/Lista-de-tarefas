    let listaCompleta = JSON.parse(localStorage.getItem("tarefa")) || [];

    const salvarStorage = () => {
    localStorage.setItem("tarefa", JSON.stringify(listaCompleta))
    };

    const telas = (tarefa) => {
    let lista = document.querySelector('.tabelaTarefas');

    let tarefasAdd = document.createElement('div');
    tarefasAdd.className = 'item';
    if (tarefa.concluido === true){
        tarefasAdd.classList.add('concluida');
    }

    let textoAdd = document.createElement('h3');
    textoAdd.className = 'h3';
    textoAdd.innerText = tarefa.texto;

    let botaoRemove = document.createElement('button');
    botaoRemove.className = 'btnApagar';
    botaoRemove.innerText = 'APAGAR';

    let botaoConcluido = document.createElement('button');
    botaoConcluido.className = 'btnConcluido';
    botaoConcluido.innerText = 'CONCLUIDO';

    tarefasAdd.appendChild(textoAdd); 
    tarefasAdd.appendChild(botaoRemove);
    tarefasAdd.appendChild(botaoConcluido);

    lista.appendChild(tarefasAdd); 

    botaoRemove.addEventListener('click', () => {
        tarefasAdd.remove();
        listaCompleta = listaCompleta.filter(item => item.id !== tarefa.id);
        salvarStorage();
    });
    botaoConcluido.addEventListener('click', () => {
        tarefasAdd.classList.toggle('concluida');

        tarefa.concluido = !tarefa.concluido;
        salvarStorage();
    });
    }

    const adicionar = () =>{
    let tarefas = document.getElementById('tarefas').value;
     if (tarefas === "") {
        alert("Escreva algo para adicionar a lista");
    }
    else{

    let tarefasObjeto = {
        id: Date.now(),
        texto: tarefas,
        concluido: false
    };
    listaCompleta.push(tarefasObjeto);
    salvarStorage();
    telas(tarefasObjeto);

    document.getElementById('tarefas').value = "";
}
};
listaCompleta.forEach((tarefa) => {
    telas(tarefa);
});





