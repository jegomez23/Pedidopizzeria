"use client"

import IngredientesComponente from "./IngredientesComponente"
import Resumen from "./Resumen"

export default function Dashboard() {
  
    return (
        <main className="flex gap-30 ">
            <IngredientesComponente  />
            <Resumen />
        </main>


    )
}