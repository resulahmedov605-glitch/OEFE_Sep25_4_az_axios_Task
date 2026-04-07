import { NavLink, useNavigate } from "react-router"
import { useAuthStore } from "../../stores/authStore"
import { useThemeStore } from "../../stores/themeStore"
import { Sun, Moon } from "lucide-react"
import api from "../../utils/axios"

const Navbar = () => {
    const navigate = useNavigate()
    const { clearTokens } = useAuthStore()
    const { isDarkmodeOn, toggleDarkmode } = useThemeStore()

    const handleLogout = () => {
        clearTokens()
        navigate('/login')
    }

    const getUserData = async () => {
        try {
            const res = await api.get('/auth/me')
            console.log(res)

        } catch (error) {
            console.error(error)

        }
    }

    return (
        <div className="w-full flex justify-between items-center p-3 border-b border-zinc-300 backdrop-blur-md">
            <div className="flex items-center gap-1">
                <p>Darkmode:</p>
                <button onClick={toggleDarkmode} className={`w-[60px] h-[25px] flex ${isDarkmodeOn ? "justify-end" : "justify-start"} overflow-hidden border border-zinc-400 rounded-full`}>
                    <div className={`size-[23px] flex justify-center items-center rounded-full ${isDarkmodeOn ? "bg-slate-700" : "bg-zinc-200"}`}>
                        {isDarkmodeOn ? <Moon /> : <Sun />}
                    </div>
                </button>
            </div>

            <button className="bg-blue-600 text-white px-3 py-2" onClick={getUserData}>Get User Data</button>
            <NavLink className="bg-green-700 text-white px-3 py-2" to="/login">Login</NavLink>
            <button className="bg-red-800 text-white px-3 py-2" onClick={handleLogout}>Log out</button>
        </div>
    )
}

export default Navbar