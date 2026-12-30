import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { media } from '../data/media'

const packages = [
  {
    name: 'Direct hire placement',
    detail: 'One-time fee for a completed full-time hire',
    amount: '$8,500',
  },
  {
    name: 'Contract assignment deposit',
    detail: 'Opening deposit for a contract specialist assignment',
    amount: '$2,400',
  },
  {
    name: 'Retained search retainer',
    detail: 'Kickoff payment for a leadership or niche search',
    amount: '$4,000',
  },
]

export default function Payments() {
  return (
    <>
      <PageHero
        eyebrow="Payments"
        title="Secure checkout for staffing services"
        text="Review your invoice and choose a payment method. This page is a payment interface preview for SKANOVA transactions."
        image={media.paymentsHero}
      />
      <section className="section">
        <div className="container payment-layout">
          <Reveal>
          <div className="payment-main">
            <div className="payment-card">
              <p className="eyebrow">Choose a service</p>
              <h2>Service packages</h2>
              <div className="package-list">
                {packages.map((item, index) => (
                  <label key={item.name} className={`package-option ${index === 0 ? 'selected' : ''}`}>
                    <input type="radio" name="package" defaultChecked={index === 0} readOnly />
                    <span>
                      <strong>{item.name}</strong>
                      <em>{item.detail}</em>
                    </span>
                    <b>{item.amount}</b>
                  </label>
                ))}
              </div>
            </div>

            <div className="payment-card">
              <p className="eyebrow">Billing details</p>
              <h2>Invoice information</h2>
              <form className="payment-form" onSubmit={(event) => event.preventDefault()}>
                <label>
                  Company name
                  <input defaultValue="Northline Payments" readOnly />
                </label>
                <label>
                  Billing email
                  <input defaultValue="accounts@northline.example" readOnly />
                </label>
                <label>
                  Billing address
                  <input defaultValue="120 Market Street, Suite 400" readOnly />
                </label>
                <div className="payment-row">
                  <label>
                    City
                    <input defaultValue="New York" readOnly />
                  </label>
                  <label>
                    Postal code
                    <input defaultValue="10005" readOnly />
                  </label>
                </div>
              </form>
            </div>

            <div className="payment-card">
              <p className="eyebrow">Payment gateway</p>
              <h2>Select a payment method</h2>
              <div className="method-tabs">
                <span className="method-tab active">Card</span>
                <span className="method-tab">Bank transfer</span>
                <span className="method-tab">Wallet</span>
              </div>

              <div className="card-preview">
                <p>SKANOVA Checkout</p>
                <strong>4242 •••• •••• 4242</strong>
                <div>
                  <span>Jordan Hale</span>
                  <span>08/29</span>
                </div>
              </div>

              <form className="payment-form" onSubmit={(event) => event.preventDefault()}>
                <label>
                  Name on card
                  <input defaultValue="Jordan Hale" readOnly />
                </label>
                <label>
                  Card number
                  <input defaultValue="4242 •••• •••• 4242" readOnly />
                </label>
                <div className="payment-row">
                  <label>
                    Expiry
                    <input defaultValue="08/29" readOnly />
                  </label>
                  <label>
                    CVV
                    <input defaultValue="•••" readOnly />
                  </label>
                </div>
                <button type="button" className="btn btn-primary btn-block">
                  Pay $8,500
                </button>
              </form>
              <p className="payment-note">
                Card, bank, and wallet options are shown for interface design only. No payment is processed on this page.
              </p>
            </div>
          </div>
          </Reveal>

          <Reveal delay={80}>
          <aside className="payment-summary">
            <p className="eyebrow">Order summary</p>
            <h2>Transaction details</h2>
            <dl>
              <div>
                <dt>Service</dt>
                <dd>Direct hire placement</dd>
              </div>
              <div>
                <dt>Invoice</dt>
                <dd>INV-2048</dd>
              </div>
              <div>
                <dt>Subtotal</dt>
                <dd>$8,500</dd>
              </div>
              <div>
                <dt>Tax</dt>
                <dd>$0</dd>
              </div>
              <div className="summary-total">
                <dt>Total due</dt>
                <dd>$8,500</dd>
              </div>
            </dl>
            <ul className="trust-list">
              <li>Encrypted checkout layout</li>
              <li>Invoice reference included</li>
              <li>Receipt preview after payment</li>
            </ul>
            <div className="gateway-badges">
              <span>Visa</span>
              <span>Mastercard</span>
              <span>Amex</span>
              <span>Bank</span>
            </div>
          </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}
