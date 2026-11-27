export default function FormularioFilme({
    formulario,
    editando,
    alterarCampo,
    salvarFilme,
    cancelarEdicao,
    salvando
}) {
    return (
        <section className="formulario-filme">

            <h2>
                {editando !== null
                    ? "Editar filme"
                    : "Cadastrar novo filme"}
            </h2>

            <form onSubmit={salvarFilme}>

                <label htmlFor="titulo">Título</label>

                <input
                    id="titulo"
                    name="titulo"
                    value={formulario.titulo}
                    onChange={alterarCampo}
                    placeholder="Nome do filme"
                    maxLength={150}
                    required
                />

                <label htmlFor="genero">Gênero</label>

                <input
                    id="genero"
                    name="genero"
                    value={formulario.genero}
                    onChange={alterarCampo}
                    placeholder="Ex.: Comédia"
                    maxLength={100}
                    required
                />

                <label htmlFor="ano">Ano de lançamento</label>

                <input
                    id="ano"
                    name="ano"
                    type="number"
                    min="1"
                    value={formulario.ano}
                    onChange={alterarCampo}
                    placeholder="Ex.: 2023"
                    required
                />

                <label htmlFor="diretor">Diretor</label>

                <input
                    id="diretor"
                    name="diretor"
                    value={formulario.diretor}
                    onChange={alterarCampo}
                    placeholder="Nome do diretor"
                    maxLength={150}
                    required
                />

                <button type="submit" disabled={salvando}>
                    {salvando
                        ? "Salvando..."
                        : editando !== null
                            ? "Salvar alterações"
                            : "Cadastrar filme"}
                </button>

                {editando !== null && (
                    <button
                        type="button"
                        className="btn-cancelar"
                        onClick={cancelarEdicao}
                        disabled={salvando}
                    >
                        Cancelar
                    </button>
                )}

            </form>
        </section>
    );
}