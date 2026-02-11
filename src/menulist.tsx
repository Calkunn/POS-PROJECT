type menuItem ={
    id : number;
    nama : string;
    harga : number;
}

const MENU : menuItem[] = [
    {id: 1, nama: "Nasi Goreng", harga: 15000},
    {id: 2, nama: "Mie Goreng", harga: 12000},
    {id: 3, nama: "Es Teh", harga: 5000},
    {id: 4, nama: "Kopi", harga: 7000},
    {id: 1, nama: "Ayam Katsu", harga: 20000},
];

type props = {
    onSelect: (item: menuItem) => void;
};

function MenuList({onSelect} : props){
    return(
        <section className="grid grid-cols-2 gap-2 mb-4">
            {MENU.map((menu) => (
                <button 
                    key={menu.id} 
                    onClick = {() => onSelect(menu)}
                    className="bg-zinc-700 hover:bg-zinc-600 p-3 rounded text-left transition">
                    <div className="font-bold">{menu.nama}</div>
                    <div className="text-sm text-zinc-400">
                        Rp{menu.harga.toLocaleString("id-ID")}
                    </div>
                </button>
            ))}

        </section>
    )
}

export default MenuList;


