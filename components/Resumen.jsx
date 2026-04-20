"use client"
import PedidoItem from "./PedidoItem"
import { useIngredientes } from "@/store/useIngredientes"


export default function Resumen (){
        const ingredientes = useIngredientes(state => state.ingredientes)
    
    return (
        <div className="w-140 bg-yellow-200 flex flex-col rounded-3xl  p-6  items-center border-2">
<h1 className="text-3xl font-black text-red-500">RESUMEN DE TU PEDIDO:</h1>
 <div>
               {
                    ingredientes.map(i => {
                        if (i.cantidad > 0) {
                            return (
                                <PedidoItem key={i.id} ingrediente={i}  />
                            )
                        }
                    })
                }

            </div>
        </div>
    )
}