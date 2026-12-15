function createTask(title) {
    if (!title || title.trim() === "") {
        throw new Error("O título da tarefa é obrigatório.");
    }

    return {
        id: Date.now(),
        title: title.trim(),
        completed: false
    };
}

// Permite executar testes com Node.js
if (typeof module !== "undefined") {
    module.exports = { createTask };
}