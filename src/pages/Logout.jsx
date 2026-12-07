import { useNavigate } from "react-router-dom"
import { useUserStore } from "../store/useUserStore"
import { useEffect } from "react"

const Logout = () => {
    const clearSession = useUserStore((state) => state.clearSession)
    const navigate = useNavigate()

    useEffect(() => {
        clearSession()
        navigate('/')
    }, [clearSession, navigate])


    return <></>
}

export default Logout
