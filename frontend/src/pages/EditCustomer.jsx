import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

function EditCustomer() {

  const navigate = useNavigate();

  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "",
  });

  useEffect(() => {

    fetchCustomer();

  }, []);

  const fetchCustomer = async () => {

    try {

      const res = await API.get("/customers");

      const foundCustomer = res.data.find(
        (customer) => customer._id === id
      );

      if (foundCustomer) {

        setFormData(foundCustomer);
      }

    } catch (error) {

      console.log(error);
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.put(
        `/customers/${id}`,
        formData
      );

      alert("Customer Updated");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      alert("Update Failed");
    }
  };

  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >

        <h1 className="text-3xl font-bold text-center mb-5">
          Edit Customer
        </h1>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full border p-2 mb-4 rounded"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full border p-2 mb-4 rounded"
        />

        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full border p-2 mb-4 rounded"
        />

        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Company"
          className="w-full border p-2 mb-4 rounded"
        />

        <input
          type="text"
          name="status"
          value={formData.status}
          onChange={handleChange}
          placeholder="Status"
          className="w-full border p-2 mb-4 rounded"
        />

        <button
          type="submit"
          className="bg-green-500 text-white w-full p-2 rounded"
        >
          Update Customer
        </button>

      </form>

    </div>
  );
}

export default EditCustomer;