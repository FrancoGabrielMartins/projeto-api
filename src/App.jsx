import { useState, useEffect } from 'react'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [loading, setLoading] = useState(true)
  //useEffect com fetch (requisições assíncrona)
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((resposta) => resposta.json())
      .then((dados) => {
        setTarefas(dados) // atualiza o estado com os dados recebidos
        setLoading(false) // desativa a mensagem carregando
      })
  }, []) //away vazio para executar uma vez ao abrir a página

  return (
    <>
      <div>
        <div>
          <h2>Tarefas vindas da api</h2>
          <p>consumindo dados do JSON Placeholder via fetch e useEffect</p>
          {loading ? (
            <div>Carregando...</div>
          ) : (
            <ul>
              {tarefas.map((item) => (
                <li key={item.id}>{item.title}
                {item.completed ? 'Concluído' : 'Pendente'}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  )
}

export default App
