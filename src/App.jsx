import { useState } from "react"
import './Form.css'


function App() {
  const [showPopup, setShowPopup] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowPopup(true)
  }

  const closePopup = () => {
    setShowPopup(false)
  }

  function FAQItem({ question, answer, questionFontSize = "1.5rem" }) {
    const [open, setOpen] = useState(false)
  
    return (
      <div style={{ marginBottom: "15px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
        <button 
          onClick={() => setOpen(!open)} 
          style={{ 
            width: "100%", 
            textAlign: "left", 
            padding: "10px", 
            fontSize: questionFontSize, // <-- use bigger font
            background: "none", 
            border: "none", 
            cursor: "pointer",
            transition: "box-shadow 0.3s ease, transform 0.2s ease"
            
          }}
          onMouseEnter={e => e.currentTarget.style.boxShadow = "3px 3px 3px 3px  rgba(204, 224, 213, 1)"}
          onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
        >
          {question} {open ? "▲" : "▼"}
        </button>
        {open && <p style={{ marginTop: "8px", marginLeft:"15px",fontSize: "1.4rem" }}>{answer}</p>}
      </div>
    )
  }
  
  

  return (
    <div>
      {/* Hero Section */}
    <section className="hero-section">
      <div className="hero-inner">
        <h1 className="hero-left">H.E.A.R</h1>

        <p className="hero-right">
        hearingConsultation@gmail.com<br></br>
        <span style={{ 
              marginRight:"150px"
            }}>+91 123456789</span>
        </p>
      </div>
    </section>





     {/* Consultation Form with Background Image */}
      <section 
        style={{ 
          padding: "155px 20px",
          backgroundImage: "url('/pic22.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          minHeight: "500px"
        }}
      >
        <div className="form-container" style={{ marginLeft: "100px" }}>
          <form className="form" onSubmit={handleSubmit}>
            <span className="heading">Book Your Free Consultation</span>

            <input className="input" type="text" placeholder="Full Name" required />
            <input className="input" type="email" placeholder="Email Address" required />
            <input className="input" type="tel" placeholder="Phone Number" required />

            <select className="input" required>
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            <button type="submit" className="send-button"><span>Submit</span></button>
          </form>
        </div>
      </section>



      {/* Hearing Test Suggestion */}
      <section 
        style={{ 
          backgroundColor: "#f9f9f9", 
          padding: "40px 20px", 
          display: "flex",               // ✅ side-by-side layout
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
          maxWidth: "2000px",
          margin: "0 auto"
        }}
      >
        {/* Left Side: Heading */}
        <h2 style={{ fontSize: "3rem", flex: 1 ,marginLeft: "50px"}}>
          Not Sure About Your Hearing?
        </h2>

        {/* Right Side: Text + Button */}
        <div style={{ flex: 2, textAlign: "left" }}>
          <p style={{ fontSize: "1.4rem", marginBottom: "20px" }}>
            Take a quick online hearing test to check your hearing ability. 
            It’s free, simple, and only takes a few minutes.
          </p>
          <button className="hearing-test-button">
            <span className="hearing-test-button-content">Take the Hearing Test</span>
          </button>

        </div>
      </section>

  {/* FAQ Section */}
  <section style={{ 
    padding: "60px 20px",        
    maxWidth: "800px",           
    margin: "0 auto", 
    lineHeight: "2",             
  }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "30px", gap: "10px" }}>
      <h2 style={{ textAlign: "center", fontSize: "2.8rem", margin: 0 }}>
        Frequently Asked Questions
      </h2>

      {/* FAQ Animation Button */}
      <button className="faq-button">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
          <path
            d="M80 160c0-35.3 28.7-64 64-64h32c35.3 0 64 28.7 64 64v3.6c0 21.8-11.1 42.1-29.4 53.8l-42.2 27.1c-25.2 16.2-40.4 44.1-40.4 74V320c0 17.7 14.3 32 32 32s32-14.3 32-32v-1.4c0-8.2 4.2-15.8 11-20.2l42.2-27.1c36.6-23.6 58.8-64.1 58.8-107.7V160c0-70.7-57.3-128-128-128H144C73.3 32 16 89.3 16 160c0 17.7 14.3 32 32 32s32-14.3 32-32zm80 320a40 40 0 1 0 0-80 40 40 0 1 0 0 80z"
          ></path>
        </svg>
        <span className="tooltip">FAQ</span>
      </button>
    </div>

    {/* FAQ Items */}
    <FAQItem 
      question="How much does the consultation cost?" 
      answer="The consultation is completely free! Our team is ready to provide you with expert guidance and support."
    />
    <FAQItem 
      question="How long will it take to get a callback?" 
      answer="You’ll hear back from us promptly, usually within 24 hours, so we can assist you without delay." 
    />
    <FAQItem 
      question="Do I need to bring any documents?" 
      answer="No documents are required! Just bring yourself, and we’ll take care of the rest." 
    />

  </section>


      {/* Popup */}
      {showPopup && (
        <div style={{ 
          position: "fixed", 
          top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: "rgba(0,0,0,0.5)", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center" 
        }}>
          <div style={{ 
            background: "white", 
            padding: "30px", 
            borderRadius: "10px", 
            textAlign: "center", 
            maxWidth: "300px",
            transform: "scale(1.5)", 
            transformOrigin: "center" 
          }}>
            <h3>Thank You!</h3>
            <p>We’ll get back to you soon.</p>
            <button 
              onClick={closePopup} 
              style={{ 
                marginTop: "15px", 
                padding: "10px 20px", 
                backgroundColor: "#E2CECF", 
                color: "#001925", 
                border: "none", 
                cursor: "pointer",
                borderRadius: "5px", 
                fontWeight: "bold"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
