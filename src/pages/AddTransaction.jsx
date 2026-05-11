import { useState } from "react";

import { useDispatch }
from "react-redux";

import { addTransaction }
from "../redux/transactionSlice";

import { useNavigate }
from "react-router-dom";

function AddTransaction() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");

  const [amount, setAmount] = useState("");

  const [type, setType] = useState("expense");

  const handleSubmit = (e) => {

    e.preventDefault();

    const newTransaction = {
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
    };

    dispatch(addTransaction(newTransaction));

    navigate("/transactions");
  };

  return (

    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">

      <h1 className="text-2xl font-bold mb-4">
        Add Transaction
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="text"
          placeholder="Title"
          className="w-full border p-2 rounded"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Amount"
          className="w-full border p-2 rounded"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <select
          className="w-full border p-2 rounded"
          value={type}
          onChange={(e) =>
            setType(e.target.value)
          }
        >

          <option value="income">
            Income
          </option>

          <option value="expense">
            Expense
          </option>

        </select>

        <button
          className="bg-[#F63636] text-white px-4 py-2 rounded w-full"
        >
          Submit
        </button>

      </form>

    </div>
  );
}

export default AddTransaction;