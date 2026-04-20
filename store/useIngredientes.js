import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useIngredientes = create(persist(set =>({
   ingredientes: [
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
    ],
     sumarIngrediente: (ingrediente) =>
            set((state) => ({
                ingredientes: state.ingredientes.map((i) =>
                    i.id === ingrediente.id
                        ? { ...i, cantidad: i.cantidad + 1 }
                        : i
                )
            })),

        restarIngrediente: (ingrediente) =>
            set((state) => ({
                ingredientes: state.ingredientes.map((i) =>
                    i.id === ingrediente.id
                        ? { ...i, cantidad: i.cantidad > 0 ? i.cantidad - 1 : 0 }
                        : i
                )
            }))
})))