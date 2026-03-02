import React, { useEffect, useState } from 'react';
import '../../styles/plans.css';
import { Link } from 'react-router-dom';

// Fallback plans if API is unavailable
const FALLBACK_PLANS = [
  {
    _id: 'starter',
    name: 'Starter',
    tagline: 'Perfect to get going',
    price: '29',
    currency: '$',
    period: 'per month',
    badge: null,
    featured: false,
    features: [
      { text: 'Gym floor access (5 AM – 11 PM)', active: true },
      { text: '2 group classes per week', active: true },
      { text: 'Locker room access', active: true },
      { text: 'App-based workout tracking', active: true },
      { text: 'Personal trainer sessions', active: false },
      { text: 'Nutrition coaching', active: false },
      { text: 'Body composition scans', active: false },
    ],
  },
  {
    _id: 'pro',
    name: 'Pro',
    tagline: 'Our most popular plan',
    price: '59',
    currency: '$',
    period: 'per month',
    badge: 'Most Popular',
    featured: true,
    features: [
      { text: 'Unlimited gym access', active: true },
      { text: 'Unlimited group classes', active: true },
      { text: '4 PT sessions per month', active: true },
      { text: 'Body composition scans', active: true },
      { text: 'Priority class booking', active: true },
      { text: 'Nutrition coaching', active: false },
      { text: 'Dedicated wellness coach', active: false },
    ],
  },
  {
    _id: 'elite',
    name: 'Elite',
    tagline: 'Full transformation package',
    price: '99',
    currency: '$',
    period: 'per month',
    badge: null,
    featured: false,
    features: [
      { text: 'Unlimited gym access', active: true },
      { text: 'Unlimited group classes', active: true },
      { text: '8 PT sessions per month', active: true },
      { text: 'Monthly body composition scans', active: true },
      { text: 'Dedicated nutrition coach', active: true },
      { text: 'Priority class booking', active: true },
      { text: 'Dedicated wellness coach', active: true },
    ],
  },
];

const FAQ = [
  {
    q: 'Can I cancel my membership anytime?',
    a: 'Yes — all plans are month-to-month with no long-term commitment. Cancel easily from your account dashboard at any time.',
  },
  {
    q: 'Is there a joining fee?',
    a: 'There is a one-time registration fee of $9 for new members. This covers your induction session, access card, and locker setup.',
  },
  {
    q: 'Can I freeze my membership?',
    a: 'Absolutely. You can freeze your Starter or Pro membership for up to 30 days per year (Elite members get 60 days), at no extra cost.',
  },
  {
    q: 'Do you offer student or senior discounts?',
    a: 'Yes! Show a valid student or senior ID at the front desk and receive 15% off any monthly plan. Not combinable with other offers.',
  },
  {
    q: 'What happens after my free trial?',
    a: 'After your 7-day free trial, you\'ll be prompted to choose a plan. No charges are made without your explicit confirmation.',
  },
  {
    q: 'Are there guest day passes available?',
    a: 'Yes — day passes are available for $5 per visit. All Pro and Elite members can bring one guest per visit for free.',
  },
];

function Plans() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/plans')
      .then((res) => res.json())
      .then((data) => {
        setPlans(data.length ? data : FALLBACK_PLANS);
        setLoading(false);
      })
      .catch(() => {
        setPlans(FALLBACK_PLANS);
        setLoading(false);
      });
  }, []);

  return (
    <div className="plans-page" id="plans-page">
      {/* Page Header */}
      <div className="page-header">
        <span className="section-badge">
          <i className="fas fa-tag" />
          Membership Plans
        </span>
        <h1 className="section-title">
          Choose Your
          <span className="gradient-text"> Path</span>
        </h1>
        <p>Flexible plans for every goal and budget. No hidden fees. Cancel anytime.</p>
      </div>

      <section className="plans-section" id="plans-section">
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-muted)' }}>
              <i className="fas fa-circle-notch fa-spin" style={{ fontSize: '2.5rem', color: 'var(--primary)' }} />
            </div>
          ) : (
            <>
              <div className="plans-grid">
                {plans.map((plan) => {
                  const rawPrice = String(plan.price).replace(/[₹$,]/g, '');
                  const currency = plan.currency || '$';
                  return (
                    <div
                      key={plan._id}
                      className={`plan-card fade-in ${plan.featured ? 'featured' : ''}`}
                      id={`plan-${plan._id}`}
                    >
                      {plan.badge && (
                        <span className="plan-badge">
                          <i className="fas fa-fire" />
                          {plan.badge}
                        </span>
                      )}
                      <div className="plan-name">{plan.name}</div>
                      <div className="plan-tagline">{plan.tagline || ''}</div>

                      <div className="plan-price-block">
                        <div className="plan-price">
                          <sup>{currency}</sup>
                          {rawPrice}
                        </div>
                        <div className="plan-period">{plan.period || 'per month'}</div>
                      </div>

                      <ul className="plan-features">
                        {(plan.features || []).map((f, idx) => {
                          const text = typeof f === 'string' ? f : f.text;
                          const active = typeof f === 'string' ? true : f.active !== false;
                          return (
                            <li key={idx} className={active ? '' : 'inactive'}>
                              <i className={`fas ${active ? 'fa-check' : 'fa-times'}`} />
                              {text}
                            </li>
                          );
                        })}
                      </ul>

                      <Link
                        to="/login"
                        className={`plan-btn ${plan.featured ? 'plan-btn-primary' : 'plan-btn-outline'}`}
                        id={`plan-btn-${plan._id}`}
                      >
                        {plan.featured ? 'Get Started — Most Popular' : 'Get Started'}
                      </Link>
                    </div>
                  );
                })}
              </div>

              <div className="plans-guarantee">
                <i className="fas fa-shield-halved" />
                <span>
                  7-day money-back guarantee &nbsp;·&nbsp; No hidden fees &nbsp;·&nbsp;
                  Cancel anytime &nbsp;·&nbsp; Secure checkout
                </span>
              </div>
            </>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="plans-faq" id="plans-faq">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-badge">
              <i className="fas fa-circle-question" />
              Common Questions
            </span>
            <h2 className="section-title">
              Frequently Asked
              <span className="gradient-text"> Questions</span>
            </h2>
            <p className="section-subtitle">
              Everything you need to know about membership at IronZone.
              Still have questions? <Link to="/contact" style={{ color: 'var(--primary)' }}>Contact us.</Link>
            </p>
          </div>
          <div className="faq-grid">
            {FAQ.map((item) => (
              <div className="faq-item fade-in" key={item.q}>
                <h4>
                  <i className="fas fa-chevron-right" />
                  {item.q}
                </h4>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Plans;
