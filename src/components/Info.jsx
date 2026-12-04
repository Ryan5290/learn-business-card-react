export default function Info() {
    return (
        <>
        <section className="info">
            <img src="./src/assets/profile-pic.png" alt="a photo of Laura Smith smiling at the camera"/>
            <h1>Laura Smith</h1>
            <h2>Frontend Developer</h2>
            <span>laurasmith.website</span>
            <div className="info-btns">
                <button className="btn-email">
                    <img src="./src/assets/mail-icon.svg" alt=""></img>
                    Email
                </button>
                <button className="btn-linked">
                    <img src="./src/assets/linked-icon.svg" alt=""></img>
                    LinkedIn
                    </button>
            </div>
        </section>
        </>
    )
}