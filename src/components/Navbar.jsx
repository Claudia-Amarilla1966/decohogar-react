import CartWidget from "./CartWidget";

function Navbar() {
    return (
        <nav>
            <h2>DecoHogar</h2>

            <ul>
                <li>Jarrones</li>
                <li>Lámparas</li>
                <li>Almohadones</li>
                <li>Cuadros</li>
            </ul>

            <CartWidget />
        </nav>
    );
}
export default Navbar
