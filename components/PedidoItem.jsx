export default function PedidoItem ({ingrediente, setIngredientes, ingredientes}){
    return (
       
            <div className="flex w-60 text-2xl justify-between px-2 mt-15 rounded-4xl p-2 items-center">
                 <h1 className="text-black font-bold ">{ingrediente.nombre}</h1>
                        <h1 className="text-black font-semibold text-2xl">{ingrediente.cantidad}</h1>
                        
            </div>
           

    
    )
}