import { useSelector } from "react-redux";

function Dashboard() {

  const transactions =
    useSelector(
      (state) => state.transaction.transactions
    );

  const income =
    transactions
      .filter((item) => item.type === "income")
      .reduce((acc, item) => acc + item.amount, 0);

  const expense =
    transactions
      .filter((item) => item.type === "expense")
      .reduce((acc, item) => acc + item.amount, 0);

  const balance = income - expense;

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-4">

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="font-bold text-lg">
            Balance
          </h2>

          <p className="text-2xl mt-2">
            Rp {balance}
          </p>

        </div>

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="font-bold text-lg">
            Income
          </h2>

          <p className="text-green-500 text-2xl mt-2">
            Rp {income}
          </p>

        </div>

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="font-bold text-lg">
            Expense
          </h2>

          <p className="text-red-500 text-2xl mt-2">
            Rp {expense}
          </p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;