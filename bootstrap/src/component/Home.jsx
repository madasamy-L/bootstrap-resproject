import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faGooglePlay, faInstagram, faLinkedin, faWebAwesome, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { faCircle } from '@fortawesome/free-regular-svg-icons'
import { faMagnifyingGlass, faSignal, faTableCellsLarge } from '@fortawesome/free-solid-svg-icons'

export default function Home() {
    return (
        <>
            <div className="container-fluid sec1_home mt-5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <p>welcome</p>
                            <h2>Excepteur sint occaecat cupidatat non proident</h2>
                            <p className="fs-4">Far far away, behind the word mountains, far from<br /> the countries
                                Vokalia and Consonantia, there live<br /> the blind texts.
                                Separated they live in <br />Bookmarksgrove right at the coast
                                of the<br /> Semantics, a large language ocean.</p>
                            <div className="sec1_btn">
                                <button className="rounded-pill  p-2 ">Get Started</button>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className='row'>

                            <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
                                <div className="carousel-inner">
                                    <div className="carousel-item active">
                                        <img src="https://bootstrapmade.com/content/demo/Active/assets/img/img_h_7.jpg"
                                            className="d-block w-100 img-fluid" alt="no image" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="https://bootstrapmade.com/content/demo/Active/assets/img/img_h_8.jpg " className="d-block w-100 img-fluid" alt="no image" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src="https://bootstrapmade.com/content/demo/Active/assets/img/img_h_6.jpg" className="d-block w-100 img-fluid" alt="no image" />
                                    </div>
                                </div>
                                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Previous</span>
                                </button>
                                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Next</span>
                                </button>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className=" container-fluid sec2_home mt-5">
                <div className="container sec2_1">
                    <div className="row">
                        <div className="col-lg-6 p-5 py-auto">
                            <p >our mission</p>
                            <h3 className="mt-3">The Big Oxmox advised her not<br />to do so, because
                                there were <br /> thousands.</h3>
                            <p className="fs-5 mt-4">A small river named Duden flows by their place and supplies it with the necessary
                                regelialia. It is a paradisematic country.</p>
                            <p className="fs-5 mt-4">The Big Oxmox advised her not to do so, because there were thousands of bad Commas
                                , wild Question Marks and devious Semikoli.</p>
                            <div className="btn_sec2 ">
                                <button className="rounded-pill p-2 mt-4">Get Started</button>
                            </div>

                        </div>
                        <div className="col-lg-6 py-auto">
                            <img src="https://bootstrapmade.com/content/demo/Active/assets/img/img_v_3.jpg" alt="no image"
                                className="img-fluid p-5" />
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
            <div className='container-fluid sec4_home mt-5'>
                <div className="container">
                    <div className='row'>
                        <div className='col-lg-6'>
                            <img src="https://bootstrapmade.com/content/demo/Active/assets/img/img_v_1.jpg"
                                alt="no image" className='img-fluid' />
                        </div>
                        <div className='col-lg-6 p-5'>
                            <p>Why us</p>
                            <h2>Far far away Behind the Word Mountains</h2>
                            <p className='fs-3'>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.</p>
                            <p className='fs-3'>There live the blind texts. Separated they live
                                in Bookmarksgrove right at the coast of the Semantics, a large language ocean.</p>
                            <div className='row'>
                                <div className='col-lg-4 mt-3'>
                                    <h1>3,919</h1>
                                    <div className='line'></div>
                                    <p className='mt-3'>Coffee</p>
                                </div>
                                <div className='col-lg-4 mt-3'>
                                    <h1>2,831</h1>

                                    <div className='line'></div>
                                    <p className='mt-3'>Codes</p>
                                </div>
                                <div className='col-lg-4 mt-3'>
                                    <h1>1,914</h1>

                                    <div className='line'></div>
                                    <p className='mt-3'>Projects</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='container-fluid sec5_home mt-5'>
                <div className='container sec5_con p-5'>
                    <h6 className='text-center'>Recent Posts</h6>
                    <h2 className='text-center'>Blog Posts</h2>
                    <div className='row'>
                        <div className='col-lg-4'>
                            <div className="card">
                                <img src="https://bootstrapmade.com/content/demo/Active/assets/img/img_h_4.jpg"
                                    class="card-img-top img-fluid" alt="no image " />
                                <div className="card-body">
                                    <p>Development • July 20, 2020</p>
                                    <h5>There live the blind texts they live</h5>
                                    <p className="card-text">Far far away, behind the word mountains, far from
                                        the countries Vokalia and
                                        Consonantia, there live the blind texts.</p>
                                    <div className='row'>
                                        <div className='col-lg-3 img_sec5'>
                                            <img src="https://bootstrapmade.com/content/demo/Active/assets/img/team/team-3.jpg" alt="no image"
                                                className='img-fluid' />

                                        </div>
                                        <div className='col-lg-9'>
                                            <p>Winston Gold <br />Lead Product Designer</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className='col-lg-4'>
                            <div className="card">
                                <img src="https://bootstrapmade.com/content/demo/Active/assets/img/img_h_2.jpg"
                                    class="card-img-top img-fluid" alt="no image " />
                                <div className="card-body">
                                    <p>Development • July 20, 2020</p>
                                    <h5>There live the blind texts they live</h5>
                                    <p className="card-text">Far far away, behind the word mountains, far from
                                        the countries Vokalia and
                                        Consonantia, there live the blind texts.</p>
                                    <div className='row'>
                                        <div className='col-lg-3 img_sec5'>
                                            <img src="https://bootstrapmade.com/content/demo/Active/assets/img/team/team-4.jpg" alt="no image"
                                                className='img-fluid' />

                                        </div>
                                        <div className='col-lg-9'>
                                            <p>Winston Gold <br />Lead Product Designer</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className='col-lg-4'>
                            <div className="card">
                                <img src="https://bootstrapmade.com/content/demo/Active/assets/img/img_h_3.jpg"
                                    class="card-img-top img-fluid" alt="no image " />
                                <div className="card-body">
                                    <p>Development • July 20, 2020</p>
                                    <h5>There live the blind texts they live</h5>
                                    <p className="card-text">Far far away, behind the word mountains, far from
                                        the countries Vokalia and
                                        Consonantia, there live the blind texts.</p>
                                    <div className='row'>
                                        <div className='col-lg-3 img_sec5'>
                                            <img src="https://bootstrapmade.com/content/demo/Active/assets/img/team/team-2.jpg" alt="no image"
                                                className='img-fluid' />

                                        </div>
                                        <div className='col-lg-9'>
                                            <p>Winston Gold <br />Lead Product Designer</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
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
            {/* <div className="container-fluid sec_footer">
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
                        <div className='col-lg-3'>
                            <div>
                                <p><b>Connect</b></p>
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
            </div> */}

        </>
    )
}