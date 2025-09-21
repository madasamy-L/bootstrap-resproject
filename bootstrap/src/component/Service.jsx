import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faGooglePlay, faInstagram, faLinkedin, faWebAwesome, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { faCircle } from '@fortawesome/free-regular-svg-icons'
import { faMagnifyingGlass, faSignal, faTableCellsLarge } from '@fortawesome/free-solid-svg-icons'
export default function Service(){
    return(
        <>
         <div className=' container-fluid sec7'>
                        <div className='container'>
        
                            <div className='row'>
        
                                <div className='col-lg-6 p-5'>
                                    <p>Our Services</p>
        
                                    <h2>Far far away, behind the word mountains, far from the countries Vokalia</h2>
                                    <p className='fs-4 mt-2'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia,
                                        there live the blind texts.</p>
                                    <p className='fs-4 mt-2'>Separated they live in Bookmarksgrove right at
                                        the coast of the Semantics, a large language ocean.</p>
                                    <div className="btn_sec2 ">
                                        <button className="rounded-pill p-2 mt-4">Get Started</button>
                                    </div>
                                </div>
                                <div className='col-lg-6'>
                                    <div className='row'>
                                        <div className='col-lg-6 mt-5'>
                                            <div>
                                                <FontAwesomeIcon icon={faMagnifyingGlass} className='display-4 mt-3' />
                                                <p className='mt-2'>Square
                                                    <br />Separated they live in Bookmarksgrove right at the coast</p>
                                            </div>
                                            <div>
                                                <FontAwesomeIcon icon={faTableCellsLarge}
                                                    className='display-4 mt-3' />
                                                <p className='mt-2'>Brilliant Ideas <br />
                                                    Separated they live in Bookmarksgrove right at the coast</p>
                                            </div>
                                        </div>
                                        <div className='col-lg-6 mt-5'>
        
                                            <div>
                                                <FontAwesomeIcon icon={faMagnifyingGlass} className='display-4 mt-3' />
                                                <p className='mt-2'>Square <br />
                                                    Separated they live in Bookmarksgrove right at the coast</p>
                                            </div>
                                            <div>
                                                <FontAwesomeIcon icon={faTableCellsLarge}
                                                    className='display-4 mt-3' />
                                                <p className='mt-2'>Brilliant Ideas <br />
                                                    Separated they live in Bookmarksgrove right at the coast</p>
                                            </div>
        
        
        
                                        </div>
        
                                    </div>
                                </div>
        
                            </div>
        
                        </div>
                    </div>
                     <div className="container-fluid sec3_home mt-5">
                <div className="container sec3_con">
                    <div className="row">
                        <div className="col-lg-4 p-5">
                            <FontAwesomeIcon icon={faCircle} className='display-1 sec3_icon' />
                            <h5 className='mt-3'>Technology</h5>
                            <p className="fs-6">Separated they live in Bookmarksgrove right at the coast</p>
                        </div>
                        <div className="col-lg-4 p-5">
                            <FontAwesomeIcon icon={faWebAwesome} className='display-1 sec3_icon' />
                            <h5 className='mt-3'>Web Design</h5>
                            <p className="fs-6">Separated they live in Bookmarksgrove right at the coast</p>
                        </div>
                        <div className="col-lg-4 p-5">
                            <FontAwesomeIcon icon={faSignal} className=' display-1 sec3_icon' />
                            <h5 className='mt-3'>Branding</h5>
                            <p className="fs-6">Separated they live in Bookmarksgrove right at the coast</p>
                        </div>
                    </div>
                </div>
</div>
        
        
        </>
    )
}