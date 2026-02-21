import "./SmallScreen.css";

const SmallScreen = () => {
  return (
    <div className="SmallScreen">
      <div className="Message_Container">
        <div className="header">
          <h3>Desktop View Required</h3>
          <p>Oops! This website works best on larger screens.</p>
        </div>
        <div className="mainMessage">
          <p>
            This website is not optimized for mobile devices and is only
            available on desktop-sized screens for the best experience.
          </p>
          <h4>To continue, please:</h4>
          <ul>
            <li>Enable Desktop Mode in your mobile browser, or</li>
            <li>Access this website using a laptop, tablet, or desktop computer</li>
          </ul>
        </div>
        <div className="foot">
            <p>Thank you for your understanding.</p>
        </div>

        
      </div>
    </div>
  );
};

export default SmallScreen;

