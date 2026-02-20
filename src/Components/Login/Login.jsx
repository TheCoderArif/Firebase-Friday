import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Providers/AuthProvider";

const Login = () => {

    const {signInUser} = useContext(AuthContext)

    const handleLogin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        signInUser(email, password)
        .then(result => {
            console.log(result.user);
        })
        .then(error => {
            console.log('Error', error.message);
        })

    }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login now!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. <br /> Quaerat fugiat ut
            assumenda excepturi exercitationem quasi. <br /> In deleniti eaque
            aut repudiandae et a id nisi.
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form action="" onSubmit={handleLogin}>
              <fieldset className="fieldset">
                <label className="label" >Email</label>
                <input type="email" className="input" name="email" placeholder="Email" />
                <label className="label">Password</label>
                <input
                  type="password" name="password"
                  className="input"
                  placeholder="Password"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Login</button>
              </fieldset>
            </form>
            <p>Don't have an account?  <button className="underline"><Link to='/register'>Register</Link></button></p>
          
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
