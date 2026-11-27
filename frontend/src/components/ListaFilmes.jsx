import CardFilme from "./CardFilme.jsx";

export default function ListaFilmes({
    filmes,
    pesquisa,
    setPesquisa,
    carregando,
    editarFilme,
    excluirFilme
}) {
    const filmesFiltrados = filmes.filter((filme) =>
        `${filme.titulo} ${filme.genero} ${filme.diretor}`
            .toLowerCase()
            .includes(pesquisa.toLowerCase())
    );

    return (
        <section className="catalogo">

            <h2>Catálogo de filmes</h2>

            <p>Total de filmes: {filmes.length}</p>

            <input
                className="campo-pesquisa"
                type="search"
                aria-label="Pesquisar filmes"
                placeholder="Pesquisar filmes..."
                value={pesquisa}
                onChange={(e) => setPesquisa(e.target.value)}
            />

            {carregando ? (
                <p>Carregando filmes...</p>
            ) : filmesFiltrados.length === 0 ? (
                <p>Nenhum filme encontrado.</p>
            ) : (
                <div className="grid-filmes">

                    {filmesFiltrados.map((filme) => (
                        <CardFilme
                            key={filme.id}
                            filme={filme}
                            editarFilme={editarFilme}
                            excluirFilme={excluirFilme}
                        />
                    ))}

                </div>
            )}

        </section>
    );
}