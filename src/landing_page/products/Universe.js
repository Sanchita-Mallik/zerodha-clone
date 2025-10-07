import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <img src="media/images/zerodhaFundhouse.png" style={{width:"53%"}}/>
        <p className="text-small text-muted mt-3"style={{textAlign:"center"}}>Our asset management venture<br/> that is creating simple and transparent index<br/> funds to help you save for your goals.</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/images/sensibullLogo.svg" style={{width:"53%"}}/>
          <p className="text-small text-muted mt-4" style={{textAlign:"center"}}>Options trading platform that lets you<br/> create strategies, analyze positions, and examine<br/> data points like open interest, FII/DII, and more.</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/images/tijorilogo.png" style={{width:"30%"}}/>
          <p className="text-small text-muted mt-3" style={{textAlign:"center"}}>Investment research platform<br/> that offers detailed insights on stocks,<br/> sectors, supply chains, and more.</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/images/streakLogo.png" style={{width:"45%"}}/>
          <p className="text-small text-muted mt-3" style={{textAlign:"center"}}>Systematic trading platform<br/> that allows you to create and backtest<br/> strategies without coding.</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/images/smallcaseLogo.png" />
          <p className="text-small text-muted mt-4" style={{textAlign:"center"}}>Thematic investment platform<br/> that helps you invest in diversified<br/> baskets of stocks on ETFs.</p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img src="media/images/dittoLogo.png" style={{width:"40%"}}/>
          <p className="text-small text-muted mt-3">Personalized advice on life<br/> and health insurance. No spam<br/> and no mis-selling.</p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5 mt-4"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;
