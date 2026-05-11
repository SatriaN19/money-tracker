import { useSelector, useDispatch }
from "react-redux";

import { deleteTransaction }
from "../redux/transactionSlice";

import { Link } from "react-router-dom";

function Transactions() {

  const dispatch = useDispatch();

  const transactions =
    useSelector(
      (state) => state.transaction.transactions
    );

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Transactions
      </h1>

      <div className="space-y-4">

        {
          transactions.map((item) => (

            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
            >

              <div>

                <h2 className="font-bold">
                  {item.title}
                </h2>

                <p>
                  Rp {item.amount}
                </p>

              </div>

              <div className="flex gap-2">

                <Link
                  to={`/transactions/${item.id}`}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Detail
                </Link>

                <button
                  onClick={() =>
                    dispatch(deleteTransaction(item.id))
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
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

export default Transactions;