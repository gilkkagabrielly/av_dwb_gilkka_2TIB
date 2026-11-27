export default function Navbar({ sair }) {
    return (
        <header className="navbar">
            <h1>CineFlix</h1>

            <button className="btn-sair" onClick={sair}>
                Sair
            </button>
        </header>
    );
}