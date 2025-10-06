import { PencilSquareIcon } from "@heroicons/react/24/outline"
import { TrashIcon } from "@heroicons/react/24/outline"
import type { Nota } from "../utils"
import { useNotasStore } from "../store/useNotasStore"

type CardNotaProps = {
    nota: Nota
} 

export default function CardNota({nota}: CardNotaProps) {
    
    const seleccionarNota = useNotasStore(state => state.seleccionarNota)
    const eliminarNota = useNotasStore(state => state.eliminarNota)    
    const cambiarStatus = useNotasStore(state => state.cambiarStatus)

  return (
    <article className="border border-slate-400 rounded-lg h-auto bg-amber-100">
        <div className="flex justify-between px-8 py-1 bg-amber-300 rounded-t-lg">
            <button 
                className=" cursor-pointer flex space-x-2 items-center justify-center hover:scale-125 group transition-all duration-300 ease-in"
                onClick={()=>seleccionarNota(nota)}
            >
                <PencilSquareIcon className="size-5 group-hover:text-indigo-600"/>
                <p className="group-hover:text-indigo-600 font-bold text-slate-600">Editar</p>
            </button>
            <button 
                className=" cursor-pointer flex space-x-2 items-center justify-center hover:scale-125 group transition-all duration-300 ease-in"
                onClick={()=> eliminarNota(nota.id)}
            > 
                <TrashIcon className="size-5 group-hover:text-red-600"/>
                <p className="group-hover:text-red-600 font-bold text-slate-600">Eliminar</p>
            </button>
        </div>
        <div className="mt-2">
            <button 
                className={`py-1 px-4 text-white text-sm uppercase font-bold -translate-x-4 cursor-pointer hover:scale-110 rounded shadow-lg
                    transition-all duration-300 ease-in-out ${nota.status === false ? 'bg-orange-500' : 'bg-green-500' }`}
                onClick={()=>cambiarStatus(nota)}
            >{nota.status === false? 'Pendiente': 'Completada'}</button> 
            
        
        </div>
        <div className="p-2">
            <h1 className="text-lg font-bold text-slate-600 capitalize">{nota.titulo}</h1>
            <p className="text-slate-500 text-sm">{nota.descripcion}</p>
        </div>
    </article>
  )
}
