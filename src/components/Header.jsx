export default function Header(){
    return(
        <header className="border-b-4 border-gray-100 flex justify-between p-5">
            <p>Component library</p>
            <nav className="flex gap-2">
                <a href="/">Docs</a>
                <a href="/">GitHub</a>
            </nav>
        </header>
    )
}