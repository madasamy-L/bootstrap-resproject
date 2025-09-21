import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faGooglePlay, faInstagram, faLinkedin, faWebAwesome, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { faCircle } from '@fortawesome/free-regular-svg-icons'
import { faMagnifyingGlass, faSignal, faTableCellsLarge } from '@fortawesome/free-solid-svg-icons'
export default function Footer(){
    return(
        <>
        <div className="container-fluid sec_footer mt-5">
                <div className="container p-5">
                    <div className="row">
                        <div className="col-lg-3">
                            <div>
                                <p><b>About Us</b></p>
                                <p>There live the blind texts. Separated they live in
                                    Bookmarksgrove right at the coast of the Semantics,
                                    a large language ocean.</p>
                                <div className="sec1_btn">
                                    <button className="rounded-pill  p-2 ">Learn More</button>
                                </div>

                            </div>
                        </div>
                        <div className='col-lg-3'>
                            <div className='row'>
                                <p> <b>Navigation</b></p>
                                <div className='col-lg-6'>

                                    <p>Overview</p>
                                    <p>About US</p>
                                    <p>Find Buyers</p>
                                </div>
                                <div className='col-lg-6'>
                                    <p>Overview</p>
                                    <p>About US</p>
                                    <p>Services</p>
                                </div>
                            </div>
                        </div>
                        <div className='col-lg-3'>
                            <div>
                                <p><b>Recent Posts</b></p>
                                <p >May 3, 2020 <br />
                                    There live the Blind Texts <br />
                                    May 3, 2020 <br />
                                    Separated they live in Bookmarksgrove right</p>

                            </div>
                        </div>
                        <div className='col-lg-3 '>
                                <p><b>Connect</b></p>
                            <div className='d-flex gap-3'>
                                <FontAwesomeIcon icon={faFacebook} className='fs-3'/>
                                <FontAwesomeIcon icon={faLinkedin} className='fs-3' />
                                <FontAwesomeIcon icon={faInstagram} className='fs-3' />
                                <FontAwesomeIcon icon={faYoutube}  className='fs-3'/>
                                <FontAwesomeIcon icon={faGooglePlay} className='fs-3' />
                            </div>
                            <p className='mt-3'><b>Subscribe</b></p>
                            <input type="email" placeholder='enter your email' className='form-control' />
                        </div>

                    </div>
                </div>
            </div>

        </>
    )
}