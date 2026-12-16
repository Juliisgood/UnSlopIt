import { useEffect, useState } from "react"
import { supabase } from "../../Lib/Supabase"
import { Link } from "react-router"
import './Gallery.css'
import Navbar from "../Navbar/Navbar"
import WebsitePreview from "../WebsitePreview/WbsitePreview"

const Gallery = () => {

    const [submission, setSubmission] = useState([])
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState("")


    useEffect(() => {
        const Gallery = async () => {
            const { data, error } = await supabase
                .from('submissions')
                .select("id, title, author_name, created_at, files")
                .order('created_at', { ascending: false })


            if (error) {
                setErr(error.message)
            } else {
                setSubmission(data)
            }

            setLoading(false)
        }

        Gallery()

    }, [])

    if (loading) {
        return (
            <p>Loading other participant submission</p>
        )

    }

    if (err) {
        return (
            <p>Can't able to load submission, contect me (Juli)</p>
        )

    }

    if (submission.length === 0) {
        return (
            <p>No other submission yet</p>
        )
    }





    return (
        <>
        <Navbar/>
            <div className="Gallery">
                {submission.map((data) => (
                    <Link to={`/sumission/${data.id}`} key={data.id} className="Gallery-Card">
                        <WebsitePreview files={data.files} />
                        <h3>{data.title}</h3>
                        <p>From {data.author_name}</p>

                    </Link>
                ))}
            </div>
        </>
    )
}

export default Gallery