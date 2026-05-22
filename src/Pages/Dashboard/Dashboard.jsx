import Header from "../../Components/Header";
import "../../Styles/DashBoard.css";

const Dashboard = () => {
  return (
    <>
      <Header />
      <div className="Dashboard_container">
        <div className="Dashboard_left">
          <h2>Transfer Funds</h2>

          <div className="input_holder">
            <h3>From Account</h3>
            <select>
              <option value="">Select Account</option>
              <option value="account1">Personal checking(...1234)</option>
              <option value="account2">Savings account(...5678)</option>
            </select>
          </div>

          <div className="input_holder">
            <h3>Recipient Full Name</h3>
            <input type="text" placeholder="E.g.... Simi" />
          </div>

          <div className="input_holder">
            <h3>Recipient Account Number</h3>
            <input type="text" placeholder="E.g.... 1234567890" />
          </div>
          <div className="input_holder">
            <h3>Amount</h3>
            <input type="text" placeholder="₦ 0.00" />
          </div>

          <div className="input_holder">
            <h3>Memo (Optional)</h3>
            <textarea
              name="text"
              id="text"
              placeholder="Rent, dinner, etc"
            ></textarea>
          </div>
          <button className="transfer_btn">Send Transfer</button>
        </div>

        <div className="Dashboard_right">
          <div className="Account_Holder">
            <p>Total Available Balance</p>
            <h1>₦12,345.67</h1>
            <p>Across two accounts</p>
          </div>
          <div className="History_Holder">
            <h3>Transaction History</h3>
            <div className="Transaction_list">
              <p>Debit:</p>
              <span className="price">₦1,000.00</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;