import "./App.css";

function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">

        <div className="nav-left">
          <input
            type="text"
            placeholder="Find influencers to collaborate with"
            className="search-bar"
          />
        </div>

        <div className="nav-right">

          <button className="upgrade-btn">
            Upgrade
          </button>

          <button className="campaign-btn">
            + Create Campaign
          </button>

          <div className="profile-circle"></div>

          <div className="menu-icon">☰</div>

        </div>

      </nav>

      {/* MAIN CONTENT */}
      <div className="main-wrapper">

        {/* LEFT SECTION */}
        <div className="left-section">

          <p className="back-link">
            ← Back to plans
          </p>

          <div className="form-card">

            <h2>Review your details</h2>

            <p className="billing-title">
              Billing Information
            </p>

            <div className="form-grid">

              <div>
                <label>Company Name</label>
                <input type="text" placeholder="abhigyan" />
              </div>

              <div>
                <label>Email</label>
                <input
                  type="email"
                  placeholder="abhigyan.pandey@getreelax.com"
                />
              </div>

              <div>
                <label>GST Number (Optional)</label>
                <input type="text" placeholder="GST Number" />
              </div>

              <div>
                <label>PAN Number (Optional)</label>
                <input type="text" placeholder="PAN Number" />
              </div>

              <div>
                <label>Premise/House no.</label>
                <input
                  type="text"
                  placeholder="Premise/House no."
                />
              </div>

              <div>
                <label>Street</label>
                <input type="text" placeholder="Street" />
              </div>

              <div>
                <label>State</label>
                <select>
                  <option>Select state</option>
                </select>
              </div>

              <div>
                <label>City</label>
                <select>
                  <option>Select city</option>
                </select>
              </div>

              <div>
                <label>Country</label>
                <input type="text" placeholder="India" />
              </div>

              <div>
                <label>Pin Code</label>
                <input type="text" placeholder="Pincode" />
              </div>

            </div>

            <div className="button-row">

              <button className="cancel-btn">
                Cancel
              </button>

              <button className="save-btn">
                Save Details
              </button>

            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="right-section">

          <div className="summary-card">

            <h2>Order Summary</h2>

            <div className="plan-box">

              <div>
                <div className="price-row">
                  <h1>₹4,999</h1>
                  <span>/month</span>
                </div>

                <p className="credits-text">
                  Includes 5,000 credits/mo.
                </p>
              </div>

              <div className="startup-plan">
                <p>SELECTED PLAN</p>
                <h3>Startup</h3>
              </div>

            </div>

            <button className="growth-btn">
              Upgrade to Growth Plan
            </button>

            <div className="wallet-box">

              <div>
                <h4>Wallet Balance</h4>
                <p>₹500.00 available</p>
              </div>

              <button>Apply</button>

            </div>

            <div className="coupon-box">

              <h4>Apply Coupon</h4>

              <div className="coupon-input">

                <input
                  type="text"
                  placeholder="Enter coupon code"
                />

                <button>Apply</button>

              </div>

              <div className="coupon-list">

                <div className="coupon-item">
                  <span>WELCOME20</span>
                  <input type="radio" checked readOnly />
                </div>

                <div className="coupon-item">
                  <span>ANNUAL50</span>
                  <input type="radio" />
                </div>

              </div>

            </div>

            <div className="price-details">

              <div>
                <span>Subtotal</span>
                <span>₹14,999.00</span>
              </div>

              <div>
                <span>Tax (18% GST)</span>
                <span>₹1,079.64</span>
              </div>

            </div>

            <div className="total-row">

              <h3>Total due today</h3>

              <h2>16,078.64</h2>

            </div>

            <button className="payment-btn">
              Proceed to Payment
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;