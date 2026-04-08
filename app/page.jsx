"use client"
import { useState } from "react";
import IngredienteComponente from "@/components/IngredienteComponente";
import IngredientesComponente from "@/components/IngredientesComponente";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">


      <Dashboard/>
     
    </div>
  );
}
