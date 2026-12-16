import { useAuth0 } from "@auth0/auth0-react"

export default function LoginPage() {
    const { loginWithRedirect } = useAuth0()

    return (
        <section>
            <h1>Admin Page</h1>
            <button onClick={loginWithRedirect}>Click to login</button>
        </section>
    )
}