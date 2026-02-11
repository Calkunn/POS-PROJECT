import { useState } from 'react';
import MenuList from './menulist';

function App(){

  const[nama, setNama] = useState('');
  const[harga, setHarga] = useState('');
  const[items, setItems] = useState<any[]>([]);

  function TambahItem(){
  if (!nama.trim() || !harga.trim()) return;

  const itemBaru = {
    id: Date.now(),
    nama,
    harga : Number(harga)
  };

  setItems([...items, itemBaru]);

  setNama('');
  setHarga('');

}

function tambahDariMenu(menu: any) {
  const itemBaru = {
    id: Date.now(),
    nama: menu.nama,
    harga: menu.harga,
  };

  setItems([...items, itemBaru]);
}

function hapusItem(id: number){
  const hasil = items.filter(item => item.id !== id);
  setItems(hasil);
}

  return (
    <div className="min-h-screen bg-zinc-900 text-white flex items-center justify-center">
    <div className="w-full max-w-xl bg-zinc-800 rounded-xl shadow-xl p-5">
      <header className='mb-4 text-center'>
        <h1 className='text-2xl font-bold'>POS SEDERHANA</h1>
        <p className='text-sm text-zinc-400'>ini aplikasi POS pertamaku</p>
      </header>
      
      <MenuList onSelect={tambahDariMenu} />

      {/*
      <section className='flex gap-2 mb-4'>
        <input 
          className='flex-1 bg-zinc-700 px-3 py-2 rounded focus:outline-none  focus:ring-2 focus:ring-blue-500'
          type='text' 
          placeholder='Nama Barang' 
          value={nama} 
          onChange={(x) => setNama(x.target.value)} 
        />

      </div>
        <input className='flex-1 bg-zinc-700 px-3 py-2 rounded focus:outline-none  focus:ring-2'
          type='number' 
          placeholder='harga barang' 
          value={harga} 
          onChange={(x) => setHarga(x.target.value)} 
        />

        <button 
        className='bg-blue-400 w-10 h-10 rounded hover:bg-blue-600 transition text-bold text-xl'
        onClick={TambahItem}
        > + 
        </button>
      </section>
      */}

      <section>
        <ul className='max-h-64 overflow-y-auto space-y-2 mb-4'>
          {items.map ((item, index) => (
            <li 
            className='flex justify-between items-center bg-zinc-700 px-3 py-2 rounded'
            key={index}
            >
              <span>
                {index + 1}. {item.nama}
              </span>

              <div className='flex items-center gap-2'>
                <span>
                  Rp {item.harga}
                </span>
                  <button
                  className='w-6 h-6 bg-red-500 text-white rounded-md flex items-center justify-center hover:bg-white hover:text-red-500 text-md font-bold transition-colors'
                  onClick={() => hapusItem(item.id)} style={{marginLeft: '10px'}}
                  >
                    X
                  </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className='border-t-2 border-zinc-700 pt-3 flex justify-between items-center'>
        
          <span className='text-xl text-zinc-400 font-bold'>TOTAL</span> 
          
          <span className='text-xl font-bold text-zinc-400' >
            Rp. {items.reduce((total, item) => total + item.harga, 0)}
          </span>
        
      </footer>




    
    </div>
    </div>
  )
}

export default App