import { useEffect, useState } from "react"
import { supabase } from "../../Lib/Supabase"
import { Link } from "react-router"
import './Gallery.css'
import Navbar from "../Navbar/Navbar"
import WebsitePreview from "../WebsitePreview/WbsitePreview"
import VoteButton from "../VoteButton/VoteButton"

const Gallery = () => {

    const [submission, setSubmission] = useState<any[]>([])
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
            <>
                <Navbar />
                <div className="Gallery-Loading">
                    <p>Loading other participant submission</p>
                    <div className="Gallery-Loading-Box"></div>
                </div>
            </>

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
            <Navbar />
            <div className="Gallery">

                {submission.map((data) => (
                    <div className="Gallery-Card" key={data.id}>
                        <Link to={`/sumission/${data.id}`}  >
                            <WebsitePreview files={data.files} />
                            <h3>{data.title}</h3>
                            <p>From {data.author_name}</p>

                        </Link>
                        <VoteButton submissionId={data.id} />
                    </div>
                ))}
            </div>
        </>
    )
}

export default Gallery



