"use client"
import { useIngredientes } from "@/store/useIngredientes"
import IngredienteComponente from "./IngredienteComponente"

export default function IngredientesComponente() {
    const ingredientes = useIngredientes(state => state.ingredientes)
    return (
        <div className="flex flex-col w-140 rounded-3xl bg-blue-500 p-6 justify-center items-center border-2">
            <h1 className="text-3xl font-black text-white">ESCOGE TUS INGREDIENTES</h1>
            <div>
                {
                    ingredientes.map((i) => {
                        return(
                            <IngredienteComponente
                            key={i.id}
                            ingrediente={i}
                            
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

