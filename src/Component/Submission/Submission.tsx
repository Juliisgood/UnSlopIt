import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { supabase } from "../../Lib/Supabase"
import { Sandpack, SandpackLayout, SandpackPreview, SandpackProvider } from "@codesandbox/sandpack-react"
import './Submission.css'
import Navbar from "../Navbar/Navbar"


const Submission = () => {

    const { id } = useParams()

    const [submission, setSubmission] = useState(null)
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState("")

    useEffect(() => {
        const getSubmission = async () => {
            const { data, error } = await supabase
                .from('submissions')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                setErr(error.message)
            } else {
                setSubmission(data)
            }

            setLoading(false)
        }

        getSubmission()
    }, [id])

    if (loading) {
        return <p>Loading submission</p>
    }

    if (err) {
        return <p>{err}</p>
    }

    if (!submission) {
        return <p>Submission can't be found</p>
    }

    console.log(submission.files)
    console.log(submission.template)

    return (
        
             <SandpackProvider className="Submission">
                <Navbar/>
                <Sandpack  template={submission.template} files={submission.files} options={{readOnly: true}} theme='auto' />
            </SandpackProvider>
      
    )
}

export default Submission