"use client"

import { useEffect, useState } from "react"
import IngredientesComponente from "./IngredientesComponente"
import Resumen from "./Resumen"
useEffect
export default function Dashboard() {
    const listaIngrediente = [
        {
            id: 0,
            nombre: "peperoni",
            cantidad: 0
        },
        {
            id: 1,
            nombre: "queso",
            cantidad: 0
        },
        {
            id: 2,
            nombre: "piña",
            cantidad: 0
        },
        {
            id: 3,
            nombre: "tomate",
            cantidad: 0
        }
    ]
    const [ingredientes, setIngredientes] = useState(listaIngrediente)
    useEffect(() => console.log(ingredientes), [ingredientes])

    return (
        <main className="flex gap-30 ">
            <IngredientesComponente ingredientes={ingredientes} setIngredientes={setIngredientes} />
            <Resumen ingredientes={ingredientes} setIngredientes={setIngredientes}/>
        </main>


    )
}