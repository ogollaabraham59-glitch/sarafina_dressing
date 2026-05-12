import axios from "axios";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const MakePaymentComponent = () => {

  const { product } = useLocation().state || {};

  const img_url = "https://abraham59.alwaysdata.net/static/images/";

  let [phone, setPhone] = useState("");
  let [loading, setLoading] = useState("");
  let [error, setError] = useState("");
  let [success, setSucces] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSucces("");
    setLoading("");

    // CHECK IF PHONE NUMBER IS EMPTY
    if (!phone) {
      setError("Please enter phone number");
      return;
    }

    // CHECK PHONE FORMAT
    if (!phone.startsWith("254") || phone.length !== 12) {
      setError("Enter valid phone number e.g 254712345678");
      return;
    }

    setLoading("Please wait as we send STK Push...");

    try {

      const data = new FormData();

      data.append("amount", product.product_cost);
      data.append("phone", phone);

      const response = await axios.post(
        "https://abraham59.alwaysdata.net/api/mpesa_payment",
        data
      );

      console.log(response.data);

      if (response.status === 200) {

        setLoading("");

        setSucces(
          "M-PESA popup sent to your phone. Enter PIN to complete payment."
        );

        setPhone("");
      }

    } catch (error) {

      setLoading("");

      setError(
        "Payment failed. Please check your number and try again."
      );

      console.log(error);
    }
  };

  return (

    <div className="row justify-content-center mt-4">

      <h2 className="text-center">LIPA NA MPESA</h2>

      <div className="col-md-3">

        <img
          src={img_url + product?.product_image}
          alt=""
          className="rounded img-thumbnail"
        />

      </div>

      <div className="col-md-3">

        <h3 className="text-dark">
          {product?.product_name}
        </h3>

        <hr />

        <h6 className="text-warning">{loading}</h6>

        <h6 className="text-danger">{error}</h6>

        <h6 className="text-success">{success}</h6>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            className="form-control"
            readOnly
            value={product?.product_cost}
          />

          <br />

          <input
            type="tel"
            className="form-control"
            placeholder="Enter MPESA number e.g 254712345678"
            onChange={(e) => setPhone(e.target.value)}
            value={phone}
          />

          <br />

          <button className="btn btn-dark w-100">
            Pay Now
          </button>

        </form>

        <br />

        <h5 className="text-primary">
          {product?.product_category}
        </h5>

        <p className="text-muted">
          {product?.product_description}
        </p>

        <h3 className="text-warning">
          Ksh {product?.product_cost}
        </h3>

      </div>

    </div>
  );
};

export default MakePaymentComponent;