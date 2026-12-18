import { useState } from "react"
import { supabase } from "../../Lib/Supabase"
import { useSandpack } from "@codesandbox/sandpack-react"
import { useNavigate } from "react-router"
import './Submit.css'



const Submit = ({ project, user}: any) => {

    const { sandpack } = useSandpack()
    const navigate = useNavigate()
    
    const [saving, setSaving] = useState(false)
    const [err, setErr] = useState('')


    const handleSumit = async () => {
        setSaving(true)
        setErr('')

        const files = {
            "/index.html" : sandpack.files['/index.html'].code,
            '/style.css' : sandpack.files['/style.css'].code
        }


        const {data, error} = await supabase
        .from('submissions')
        .insert({
            project_id: project.id,
            title:project.title + 'Unslopped',
            files:files,
            author_name: user.name,
            participant_id: user.id,
            template: "static"

        })
        .select('id')
        .single()

        if(error){
            setErr(error.message)
        }else{
            navigate(`/sumission/${data.id}`)
        }

        setSaving(false)

    }

    return (
        <>
        <button className="Submit-Button" type="button" onClick={handleSumit} disabled={saving} >{saving ? "submitting.." : "Submit unSlop"}</button>
         {err && <p>{err}</p>}
        </>
    )
}

export default Submit

