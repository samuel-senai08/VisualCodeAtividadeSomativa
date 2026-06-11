import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Logado from './pages/Logado'

import CadastroAluno from './pages/CadastroAlunos'
import ConsultaAlunos from './pages/ConsultaAlunos'
import CadastroCursos from './pages/CadastroCursos'
import ConsultaCursos from './pages/ConsultaCursos'
import CadastroTarefas from './pages/CadastroTarefas'
import ConsultaTarefas from './pages/ConsultaTarefas'
import CadastroEventos from './pages/CadastroEventos'
import ConsultaEventos from './pages/ConsultaEventos'
import CadastroMetas from './pages/CadastroMetas'
import ConsultaMetas from './pages/ConsultaMetas'
import CadastroHobbies from './pages/CadastroHobbies'
import ConsultaHobbies from './pages/ConsultaHobbies'
import CadastroConquistas from './pages/CadastroConquistas'
import ConsultaConquistas from './pages/ConsultaConquistas'
import CadastroPessoas from './pages/CadastroPessoas'
import ConsultaPessoas from './pages/ConsultaPessoas'

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/cadastro"
          element={<Cadastro />}
        />

        <Route
          path="/logado"
          element={<Logado />}
        />

        <Route
          path="/alunos/cadastro"
          element={<CadastroAluno />}
        />

        <Route
          path="/alunos/consulta"
          element={<ConsultaAlunos />}
        />

        <Route
          path="/alunos/editar/:id"
          element={<CadastroAluno />}
        />

        <Route
          path="/cursos/consulta"
          element={<ConsultaCursos />}
        />

        <Route
          path="/cursos/consulta"
          element={<ConsultaCursos />}
        />

        <Route
          path="/cursos/cadastro"
          element={<CadastroCursos />}
        />

        <Route
          path="/cursos/editar/:id"
          element={<CadastroCursos />}
        />

        <Route
          path="/tarefas/consulta"
          element={<ConsultaTarefas />}
        />

        <Route
          path="/tarefas/cadastro"
          element={<CadastroTarefas />}
        />
        <Route
          path="/tarefas/consulta"
          element={<ConsultaTarefas />}
        />
        <Route
          path="/tarefas/editar/:id"
          element={<CadastroTarefas />}
        />

        <Route
          path="/eventos/consulta"
          element={<ConsultaEventos />}
        />

        <Route
          path="/eventos/cadastro"
          element={<CadastroEventos />}
        />

        <Route
          path="/eventos/editar/:id"
          element={<CadastroEventos />}
        />

        <Route
          path="/metas/consulta"
          element={<ConsultaMetas />}
        />

        <Route
          path="/metas/cadastro"
          element={<CadastroMetas />}
        />

        <Route
          path="/metas/editar/:id"
          element={<CadastroMetas />}
        />

        <Route
          path="/hobbies/consulta"
          element={<ConsultaHobbies />}
        />

        <Route
          path="/hobbies/cadastro"
          element={<CadastroHobbies />}
        />

        <Route
          path="/hobbies/editar/:id"
          element={<CadastroHobbies />}
        />

        <Route
          path="/conquistas/consulta"
          element={<ConsultaConquistas />}
        />

        <Route
          path="/conquistas/cadastro"
          element={<CadastroConquistas />}
        />
        <Route
          path="/conquistas/editar/:id"
          element={<CadastroConquistas />}
        />

        <Route
          path="/pessoas/consulta"
          element={<ConsultaPessoas />}
        />

        <Route
          path="/pessoas/cadastro"
          element={<CadastroPessoas />}
        />

        <Route
          path="/pessoas/editar/:id"
          element={<CadastroPessoas />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App