import { useState } from 'react'
import axios from 'axios'
import {
    Link,
    useNavigate
} from 'react-router-dom'

import './Login.css'

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erro, setErro] = useState('')

    async function login() {
        setErro('')

        const usuario = {
            email,
            senha
        }

        try {
            const response = await axios.post(
                'http://localhost:8080/usuario/login',
                usuario,
                { withCredentials: true }
            )

            console.log('login response', response.data)

            if (response.status === 200 && response.data === 'Login realizado') {
                navigate('/logado')
                return
            }

            setErro(typeof response.data === 'string'
                ? response.data
                : 'Login inválido. Verifique seu e-mail e senha.')
        }
        catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                const message = error.response?.data?.message || error.response?.data || error.message
                setErro(String(message))
            }
            else {
                setErro('Erro desconhecido ao fazer login.')
            }
        }
    }

    return (

        <div className="login-pagina">

            <div className="login-card">

                <h1>
                    Bem-vindo - Alunos
                </h1>

                <p>
                    Faça login para continuar
                </p>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />

                <button onClick={login}>
                    Entrar
                </button>

                {erro && (
                    <p className="login-erro">{erro}</p>
                )}

                <Link to="/cadastro">
                    Criar conta
                </Link>

            </div>

        </div>
    )
}

export default Login