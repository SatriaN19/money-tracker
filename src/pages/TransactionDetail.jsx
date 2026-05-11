import { useParams }
from "react-router-dom";

import { useSelector }
from "react-redux";

function TransactionDetail() {

  const { id } = useParams();

  const transactions =
    useSelector(
      (state) => state.transaction.transactions
    );

  const transaction =
    transactions.find(
      (item) => item.id === Number(id)
    );

  if (!transaction) {
    return <h1>Transaction Not Found</h1>;
  }

  return (

    <div className="bg-white p-6 rounded-xl shadow max-w-md">

      <h1 className="text-3xl font-bold mb-4">
        Transaction Detail
      </h1>

      <div className="space-y-2">

        <p>
          <strong>Title:</strong>
          {" "}
          {transaction.title}
        </p>

        <p>
          <strong>Amount:</strong>
          {" "}
          Rp {transaction.amount}
        </p>

        <p>
          <strong>Type:</strong>
          {" "}
          {transaction.type}
        </p>

        <p>
          <strong>ID:</strong>
          {" "}
          {transaction.id}
        </p>

      </div>

    </div>
  );
}

export default TransactionDetail;