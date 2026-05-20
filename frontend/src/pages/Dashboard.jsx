import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

function Dashboard() {

  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    getCustomers();
  }, []);

  const getCustomers = async () => {

    try {

      const res = await API.get("/customers");

      setCustomers(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const handleDelete = async (id) => {

    try {

      await API.delete(`/customers/${id}`);

      alert("Customer Deleted");

      getCustomers();

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-5">

      <div className="flex justify-between items-center mb-10">

        <h1 className="text-4xl font-bold">
          CRM Dashboard
        </h1>

        <Link
          to="/add-customer"
          className="bg-blue-500 text-white px-5 py-2 rounded-lg"
        >
          Add Customer
        </Link>

      </div>

      <div className="grid md:grid-cols-3 gap-5">

        {
          customers.map((customer) => (

            <div
              key={customer._id}
              className="bg-white p-5 rounded-xl shadow-lg"
            >

              <h2 className="text-2xl font-bold mb-2">
                {customer.name}
              </h2>

              <p className="mb-1">
                <span className="font-semibold">
                  Email:
                </span>{" "}
                {customer.email}
              </p>

              <p className="mb-1">
                <span className="font-semibold">
                  Phone:
                </span>{" "}
                {customer.phone}
              </p>

              <p className="mb-1">
                <span className="font-semibold">
                  Company:
                </span>{" "}
                {customer.company}
              </p>

              <p className="mb-3">
                <span className="font-semibold">
                  Status:
                </span>{" "}
                {customer.status}
              </p>

              <div className="flex gap-3">

                <Link
                  to={`/edit/${customer._id}`}
                  className="bg-yellow-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() =>
                    handleDelete(customer._id)
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Dashboard;