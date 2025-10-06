import FormularioInput from "./components/FormularioInput"
import ListaNotas from "./components/ListaNotas"
import { ToastContainer } from 'react-toastify';

function App() {

  return (
    <>
      <h1 className=" text-2xl bg-indigo-600 py-10 text-center text-white font-bold">ToDoApp con Zustand</h1>
      <main>
        <section>
          <FormularioInput />
        </section>
        <section className="py-10">
          <ListaNotas />
        </section>
      </main>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover={false}
        theme="light"
      />
    </>
  )
}

export default App
