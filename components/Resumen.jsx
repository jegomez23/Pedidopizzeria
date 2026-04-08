import PedidoItem from "./PedidoItem"

export default function Resumen ({ingredientes, setIngredientes}){
    return (
        <div className="w-140 bg-yellow-200 flex flex-col rounded-3xl  p-6  items-center border-2">
<h1 className="text-3xl font-black text-black">RESUMEN DE TU PEDIDO:</h1>
 <div>
                {
                    ingredientes.map((i) => {
                        return(
                            <PedidoItem
                            key={i.id}
                            ingrediente={i}
                            setIngredientes={setIngredientes}
                            ingredientes={ingredientes}
                        />
                        )
                    }
                    )
                }

            </div>
        </div>
    )
}