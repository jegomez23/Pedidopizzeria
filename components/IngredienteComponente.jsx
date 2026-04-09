

export default function IngredienteComponente({ ingrediente, setIngredientes, ingredientes }) {


    const sumarCantidad = () => {
        let ingredienteEditado = {
            id: ingrediente.id,
            nombre: ingrediente.nombre,
            cantidad: ingrediente.cantidad + 1

        }
        const ingredienteEditados = ingredientes.map(i => i.id == ingrediente.id ? ingredienteEditado : i)
        setIngredientes(ingredienteEditados)
    }

       const restarCantidad = () => {
        let ingredienteEditado = {
            id: ingrediente.id,
            nombre: ingrediente.nombre,
            cantidad: ingrediente.cantidad < 1 ? 0 : ingrediente.cantidad - 1

        }
        const ingredienteEditados = ingredientes.map(i => i.id == ingrediente.id ? ingredienteEditado : i)
        setIngredientes(ingredienteEditados)
    }





    return (
        <div className="bg-white w-100 mt-10 p-5 font-bold flex justify-between items-center rounded-2xl">
            <button className="text-4xl bg-red-500 px-5 rounded-2xl active:bg-red-300"
           onClick={restarCantidad} >
                -
            </button>


            <h1 className="text-black">{ingrediente.nombre}</h1>

            <button
                className="text-4xl bg-green-500 px-5 rounded-2xl active:bg-green-300"
                onClick={sumarCantidad}>
                +
            </button>


        </div>

    )
}