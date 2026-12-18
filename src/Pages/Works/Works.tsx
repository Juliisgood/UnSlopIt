import Navbar from '../../Component/Navbar/Navbar'
import './Works.css'


const Works = () => {
    return (
        <>
            <Navbar />
            <div className="Works">

                <div>
                    <h3>How Unslopit works</h3>
                    <p>A.I can make pretty good design, but somtimes they all looks the same. Unslopit is whare you can give those designs a more human touch</p>
                </div>
                <div>
                    <h4>1. - Pick a Slop</h4>
                    <p>Browser A.I genrated Ui component like navbare, button, card and more. find one you would like to improve</p>
                </div>
                <div>
                    <h4>02 - Make it yours</h4>
                    <p>Open the editor and play with the css. chnage the color, spacing,  font, and everyting else. There is no right or wrong way to do it</p>
                </div>
                <div>
                    <h4>3. - sumbit your unslop</h4>
                    <p>Happy with your redesign? give yourself a name and submit your work. your design will be shared with the comunity to judge</p>
                </div>
                <div>
                    <h4>Chheck other submission</h4>
                    <p>Check out what other people building for the same challange. Get inspired, discover diffrect ideas and see how everyone built thing round.</p>
                </div>
            </div>
        </>
    )
}

export default Works