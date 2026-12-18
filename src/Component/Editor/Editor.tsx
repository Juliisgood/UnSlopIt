import {  SandpackCodeEditor, SandpackLayout, SandpackPreview, SandpackProvider } from "@codesandbox/sandpack-react"
import './Editor.css'
import { supabase } from "../../Lib/Supabase"
import { useEffect, useState } from "react"
import { useParams } from "react-router"
import Submit from "../Submit/Submit"
import { GetUser } from "../../Lib/User"
import UserInfo from "../Userinfo/UserInfo"
import Navbar from "../Navbar/Navbar"


const Editor = () => {

    const { slopSlog } = useParams()
    const [err, setErr] = useState('')
    const [slop, setSlop] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(GetUser)

    useEffect(() => {
        const getSlop = async () => {
            const { data, error } = await supabase
                .from('projects')
                .select('*')
                .eq('slug', slopSlog)
                .single()

            if (!error) {

                setSlop(data)
            } else {
                setErr(error.message)
            }

            setLoading(false)

        }



        getSlop()

    }, [slopSlog])

    if (loading) {
        return (
            <>
            <Navbar/>
                <div className="Editor-Loading">
                    <p>Loading Editor, Please wait...</p>
                    <div className="Editor-Loading-Box"></div>
                </div>
            </>
        )
    }

    if (!user) {
        return <UserInfo onSave={setUser} />
    }

    if(err) {
        return <p>Somting went wrong</p>
    }

    return (
        <>
            <Navbar />
            <div className="Editor">

                <SandpackProvider template={"static"} files={slop.initial_files} theme='auto'>
                    <SandpackLayout>
                        <SandpackCodeEditor showTabs />
                        <SandpackPreview />
                    </SandpackLayout>
                    <Submit project={slop} user={user} />
                </SandpackProvider>
            </div>
        </>

    )
}

export default Editor


