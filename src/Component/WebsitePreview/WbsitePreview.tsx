import './WebsitePreview.css'


const WebsitePreview = ({ files }: any) => {
    const htmlFiles = files["/index.html"];
    const cssFile = files["/style.css"] || files["./styles.css"];

    const html = typeof htmlFiles === 'string' ? htmlFiles : htmlFiles?.code || "";
    const css = typeof cssFile === 'string' ? cssFile : cssFile?.code || "";

    const preview = html.replace(
        "</head>",
        `<style>${css}</style></head>`
    )

    
    return (
        <div className='WebsitePreview'>
            <iframe srcDoc={preview} className="WebsitePreviewFrame" sandbox="" loading="lazy"></iframe>
        </div>


    )
}

export default WebsitePreview