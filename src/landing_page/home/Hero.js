import React from 'react';

function Hero() {
    return ( 
        <div className='container p-5'>
            <div className='row text-center'>
                <img src='media/images/homeHero.png' alt='Hero Image' className='mb-5'/>
                <h3 className='mt-5'>Invest in everything</h3>
                <h5 className='mb-5 text-muted'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</h5>
                <button className='p-3 btn btn-primary fs-5' style={{width:"16%",height:"20%", margin:"0 auto"}}>Signup Now</button>
            </div>
        </div>
    
     );
}

export default Hero;
