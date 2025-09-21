import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faMobile } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';

export default function Contact(){
    return(
        <>
        <h1 className='p-3'>
        Contact
        </h1>
        <div className="container-fluid">
            <div className="container">
                <div className="row">
                    <div className="col-lg-4 my-auto">
                        <h2>Get in touch</h2>
                        <p>Et id eius voluptates atque nihil voluptatem enim in tempore minima sit ad 
                            mollitia commodi minus.</p>
                            <div className="row">
                                <div className="col-lg-3">
                                    <FontAwesomeIcon icon={faLocationDot} className='fs-2'/>
                                </div>
                                <div className='col-lg-9'>
                                    <p><b>Location:</b><br />
                                        A108 Adam Street, New York, NY 535022</p>
                                </div>

                            </div>
                              <div className="row">
                                <div className="col-lg-3">
                                    <FontAwesomeIcon icon={faEnvelope} className='fs-2'/>
                                </div>
                                <div className='col-lg-9'>
                                    <p><b>Email:</b><br />
                                        ingo@123.gmail.com</p>
                                </div>

                            </div>
                              <div className="row">
                                <div className="col-lg-3">
                                    <FontAwesomeIcon icon={faMobile} className='fs-2'/>
                                </div>
                                <div className='col-lg-9'>
                                    <p><b>Call:</b><br />
                                         + 89789-535022</p>
                                </div>

                            </div>
                    </div>
                    <div className='col-lg-8 my-auto'>
                        <div className='row'>
                            <div className='col-lg-6'>
                                <input type="text" placeholder='Your Name' className='form-control' />
                            </div>
                            <div className='col-lg-6'>
                                <input type="email" placeholder='Your Email' className='form-control ' />
                            </div>
                            <div className='row'>
                                <div className='col-lg-12'>
                                <input type="text" placeholder='subject' className='form-control mt-3'/>
                                <textarea rows="10" className='form-control mt-3'></textarea>
                                  <div className="sec1_btn">
                                <button className="rounded-pill  p-2 mt-3">Send a Message</button>
                            </div>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}