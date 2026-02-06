import logo from "../../assets/logo.svg";
import google from "../../assets/google.svg";
import facebook from "../../assets/Facebook.svg";
import instagram from "../../assets/Instagram.svg";
import "./Signup.css";


function SignUP() {
  return (
    <div className="SignUp">
      <div className="greeting">
        <img id="logo" src={logo} alt="logo" />
        <p className="welcome">Welcome to TrackWheels</p>
      </div>

      <div className="continue">
        <ContinueBtn
          logo={google}
          platform="Google"
          onClick={continueWithGoogle}
        />
        <ContinueBtn
          logo={facebook}
          platform="Facebook"
          onClick={continueWithFacebook}
        />
        <ContinueBtn
          logo={instagram}
          platform="Instagram"
          onClick={continueWithInstagram}
        />
      </div>
    </div>
  );
}

function continueWithGoogle() {
  alert("Continue with Google");
}

function continueWithFacebook() {
  alert("Continue with Facebook");
}

function continueWithInstagram() {
  alert("Continue with Instagram");
}

function ContinueBtn(props) {
  return (
    <button className="continue-btn" onClick={props.onClick}>
      <img
        className="logos"
        src={props.logo}
        alt={`${props.platform} logo`}
      ></img>
      <p>Continue with {props.platform}</p>
    </button>
  );
}

export default SignUP;
