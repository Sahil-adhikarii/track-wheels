import { useEffect } from "react";
import logo from "../../assets/logo.svg";
import google from "../../assets/google.svg";
import facebook from "../../assets/Facebook.svg";
import "./Signup.css";
import { app } from "../../Firebase";
import github from "../../assets/github.svg";
import { addUser } from "../../Firestore";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import {
  FacebookAuthProvider,
  deleteUser,
  GithubAuthProvider,
  getAdditionalUserInfo,
} from "firebase/auth";

const auth = getAuth(app);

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
          logo={github}
          platform="Github"
          onClick={continueWithGithub}
        />
      </div>
    </div>
  );
}

function continueWithGoogle() {
  const provider = new GoogleAuthProvider();

  signInWithPopup(auth, provider)
    .then((result) => {
      // This gives you a Google Access Token. You can use it to access the Google API.
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential.accessToken;

      // The signed-in user info.
      const user = result.user;
      const userInfo = getAdditionalUserInfo(result);
      const IsNewUser = userInfo.isNewUser;
      console.log(IsNewUser);

      if (IsNewUser) {
        try {
          addUser(user)
          .then(() => {
            console.log("Created database for ", user.uid);
          })
          .catch((err)=>{console.error(err)});
        } catch (err) {
          console.error(err);
        }
      }

      // IdP data available using getAdditionalUserInfo(result)
      // ...
    })
    .catch((error) => {
      // Handle Errors here.
      const errorCode = error.code;
      const errorMessage = error.message;
      // The email of the user's account used.
      const email = error.customData.email;
      // The AuthCredential type that was used.
      const credential = GoogleAuthProvider.credentialFromError(error);
      console.log(errorMessage);
      // ...
    });
}

function continueWithFacebook() {
  const provider = new FacebookAuthProvider();
  provider.setCustomParameters({
    display: "popup",
  });

  signInWithPopup(auth, provider)
    .then((result) => {
      // The signed-in user info.
      const user = result.user;

      // This gives you a Facebook Access Token. You can use it to access the Facebook API.
      const credential = FacebookAuthProvider.credentialFromResult(result);
      const accessToken = credential.accessToken;
      const userInfo = getAdditionalUserInfo(result);
      const IsNewUser = userInfo.isNewUser;
      console.log(IsNewUser);

      if (IsNewUser) {
        try {
          addUser(user)
          .then(() => {
            console.log("Created database for ", user.uid);
          })
          .catch((err)=>{console.error(err)});
        } catch (err) {
          console.error(err);
        }
      }

      // IdP data available using getAdditionalUserInfo(result)
      // ...
    })
    .catch((error) => {
      // Handle Errors here.
      const errorCode = error.code;
      const errorMessage = error.message;
      // The email of the user's account used.
      const email = error.customData.email;
      // The AuthCredential type that was used.
      const credential = FacebookAuthProvider.credentialFromError(error);
      console.log(errorMessage);

      // ...
    });
}

function continueWithGithub() {
  const provider = new GithubAuthProvider();

  signInWithPopup(auth, provider)
    .then((result) => {
      // This gives you a GitHub Access Token. You can use it to access the GitHub API.
      const credential = GithubAuthProvider.credentialFromResult(result);
      const token = credential.accessToken;

      // The signed-in user info.
      const user = result.user;
      const userInfo = getAdditionalUserInfo(result);
      const IsNewUser = userInfo.isNewUser;
      console.log(IsNewUser);

      if (IsNewUser) {
        try {
          addUser(user)
          .then(() => {
            console.log("Created database for ", user.uid);
          })
          .catch((err)=>{console.error(err)});
        } catch (err) {
          console.error(err);
        }
      }
      // IdP data available using getAdditionalUserInfo(result)
      // ...
    })
    .catch((error) => {
      // Handle Errors here.
      const errorCode = error.code;
      const errorMessage = error.message;
      // The email of the user's account used.
      const email = error.customData.email;
      // The AuthCredential type that was used.
      const credential = GithubAuthProvider.credentialFromError(error);
      console.log(errorMessage);
      // ...
    });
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
