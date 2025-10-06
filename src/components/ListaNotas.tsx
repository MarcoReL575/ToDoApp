import { useNotasStore } from "../store/useNotasStore"
import CardNota from "./CardNota"
import EditarNotaModal from "./EditarNotaModal"


export default function ListaNotas() {

    const listaNotas = useNotasStore(state => state.listaNotas)
    return (
        <>
            <section className="container mx-auto bg-white rounded-lg shadow-lg mt-10 p-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-15">
                {listaNotas.length === 0 ? <p>Aún no hay tareas</p> 
                : listaNotas.map(nota=> (
                    <CardNota 
                        key={nota.id} 
                        nota={nota} 
                    /> 
                ))}
            </section>
            <EditarNotaModal  />
        </>

    )
}
