import { useState, useEffect } from 'react'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((resposta) => resposta.json())
      .then((dados) => {
        setTarefas(dados)
        setLoading(false)
      })
  }, [])

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-sm border-0 rounded-3">
              {/* Cabeçalho */}
              <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
                <h2 className="h4 fw-bold text-dark mb-1">Lista de Tarefas</h2>
                <p className="text-muted small mb-0">
                  Consumindo dados da API JSONPlaceholder via <code>fetch</code> e <code>useEffect</code>
                </p>
              </div>

              {/* Corpo */}
              <div className="card-body p-4">
                {loading ? (
                  <div className="d-flex flex-column align-items-center justify-content-center py-5">
                    <div className="spinner-border text-primary mb-3" role="status">
                      <span className="visually-hidden">Carregando...</span>
                    </div>
                    <span className="text-secondary fw-medium">Carregando tarefas...</span>
                  </div>
                ) : (
                  <ul className="list-group list-group-flush border rounded-3 overflow-hidden">
                    {tarefas.map((item) => (
                      <li
                        key={item.id}
                        className="list-group-item d-flex align-items-center justify-content-between p-3"
                      >
                        <span className={`me-3 ${item.completed ? 'text-decoration-line-through text-muted' : 'text-dark'}`}>
                          {item.title}
                        </span>
                        
                        <span
                          className={`badge rounded-pill px-3 py-2 ${
                            item.completed
                              ? 'bg-success-subtle text-success border border-success-subtle'
                              : 'bg-warning-subtle text-warning-emphasis border border-warning-subtle'
                          }`}
                        >
                          {item.completed ? 'Concluído' : 'Pendente'}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App