import './Card.css'
import { supabase } from '../../Lib/Supabase'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import WebsitePreview from '../WebsitePreview/WbsitePreview'



const Card = () => {
    const [slop, setSlop] = useState([])
    const [err, setErr] = useState('')

    useEffect(() => {
        const getSlop = async () => {
            const { data, error } = await supabase
                .from('projects')
                .select('id, slug, title, description, difficulty, initial_files',)
                .order('created_at', { ascending: false })

            if (error) {
                setErr(error.message)
            } else {
                setSlop(data)
            }

        }



        getSlop()
    }, [])

    console.log(err)
    console.log(slop)

    return (
        <div className="Card-Container">
            {slop.map((value) => (
                <Link className="Card" to={`editor/${value.slug}`}>
                    <button >
                        <WebsitePreview files={value.initial_files} />
                        {/* <img src="" alt="" /> */}
                        <h3>{value.title}</h3>
                        <p>{value.description}</p>
                        <p> Difficulty :{value.difficulty}</p>
                    </button>
                </Link>
            ))}
        </div>
    )
}



export default Card 