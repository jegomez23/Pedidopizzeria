import { useIngredientes } from "@/store/useIngredientes"


export default function IngredienteComponente({ ingrediente}) {

    const sumarCantidad = useIngredientes((state)=> state.sumarIngrediente)
const restarCantidad = useIngredientes((state)=> state.restarIngrediente)





    return (
        <div className="bg-white w-100 mt-10 p-5 font-bold flex justify-between items-center rounded-2xl">
            <button className="text-4xl bg-red-500 px-5 rounded-2xl active:bg-red-300"
           onClick={() => restarCantidad(ingrediente)}>
                -
            </button>


            <h1 className="text-black">{ingrediente.nombre}</h1>

            <button
                className="text-4xl bg-green-500 px-5 rounded-2xl active:bg-green-300"
                onClick={() =>sumarCantidad(ingrediente)}>
                +
            </button>


        </div>

    )
}