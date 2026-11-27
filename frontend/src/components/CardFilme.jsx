export default function CardFilme({
    filme,
    editarFilme,
    excluirFilme
}) {
    return (
        <article className="card-filme">

            <div className="capa-filme">
                🎬
            </div>

            <div className="info-filme">
                <h3>{filme.titulo}</h3>

                <p>Gênero: {filme.genero}</p>
                <p>Ano: {filme.ano}</p>
                <p>Diretor: {filme.diretor}</p>

                <div className="acoes-filme">

                    <button
                        className="btn-editar"
                        onClick={() => editarFilme(filme)}
                    >
                        Editar
                    </button>

                    <button
                        className="btn-excluir"
                        onClick={() => excluirFilme(filme.id)}
                    >
                        Excluir
                    </button>

                </div>
            </div>
        </article>
    );
}