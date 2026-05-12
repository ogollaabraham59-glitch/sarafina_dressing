import axios, { Axios } from "axios"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

const SigninComponent = () => {
    let [email, updateEmail] = useState("")
    let [password, updatePassword] = useState("")

    //loading state variable

    let [loading, updateLoading] = useState("")
    let [success, updateSuccess] = useState("")
    let [error, updateError] = useState("")

    //use navigate hook to outomaticaly navigate to home component
    let navigator = useNavigate()


    const handlesubmit = async (e) => {
        e.preventDefault()

        updateError("")
        updateSuccess("")
        updateLoading("please wait...")

        try {
            //create form data
            const user_data = new FormData();
            user_data.append("email", email);
            user_data.append("password", password);

            //get responsense from server after sendind data

            const response = await axios.post("https://abraham59.alwaysdata.net/api/signin", user_data)
            console.log(response)
            if (response.data.user) {
                updateSuccess(response.data.message)

                //to save usert data after loading
                localStorage.setItem("user", JSON.stringify(response.data.user))

                //reroute to home page

                navigator("/")
            } else {
                updateError(response.data.message)
                updateLoading("")
            }

        } catch (error) {
            updateError(error.message)
            updateLoading("");

        }




    }




    return (
        <div className="container-fluid d-flex justify-content-center align-items-center vh-100 bg-light">

            <div className="col-md-4">

                <div className="card shadow p-4 rounded-4">

                    <h2 className="text-center text-primary mb-4">
                        Sign In
                    </h2>

                    <h5 className="text-warning text-center">{loading}</h5>
                    <h5 className="text-danger text-center">{error}</h5>
                    <h5 className="text-success text-center">{success}</h5>

                    <form onSubmit={handlesubmit} className="bg-danger">

                        <input
                            type="text"
                            className="form-control mb-3"
                            placeholder="Enter Email"
                            required
                            value={email}
                            onChange={(e) => updateEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            className="form-control mb-3"
                            placeholder="Enter Password"
                            required
                            value={password}
                            onChange={(e) => updatePassword(e.target.value)}
                        />

                        <button className="btn btn-info w-100">
                            Sign In
                        </button>

                        <div className="text-center mt-3">
                            <Link to="/signup">
                                Don't have an account? Signup
                            </Link>
                        </div>

                    </form>

                </div>
            </div>
        </div>
    )
}

export default SigninComponent