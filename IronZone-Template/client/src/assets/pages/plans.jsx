import React, { useEffect, useState } from 'react';
import '../../styles/plans.css';
import { Link } from 'react-router-dom';

// Fallback plans if API is unavailable
const FALLBACK_PLANS = [
  {
    _id: 'starter',
    name: 'Starter',
    tagline: 'Perfect to get going',
    price: '₹999',
    period: 'per month',
    badge: null,
    featured: false,
    features: [
      { text: 'Gym floor access', active: true },
      { text: '2 group classes / week', active: true },
      { text: 'Locker access', active: true },
      { text: 'Personal trainer sessions', active: false },
      { text: 'Nutrition coaching', active: false },
    ],
  },
  {
    _id: 'pro',
    name: 'Pro',
    tagline: 'Our most popular plan',
    price: '₹1,799',
    period: 'per month',
    badge: 'Most Popular',
    featured: true,
    features: [
      { text: 'Unlimited gym access', active: true },
      { text: 'Unlimited group classes', active: true },
      { text: '4 PT sessions / month', active: true },
      { text: 'Body composition scans', active: true },
      { text: 'Nutrition coaching', active: false },
    ],
  },
  {
    _id: 'elite',
    name: 'Elite',
    tagline: 'Full transformation package',
    price: '₹2,999',
    period: 'per month',
    badge: null,
    featured: false,
    features: [
      { text: 'Unlimited gym access', active: true },
      { text: 'Unlimited group classes', active: true },
      { text: '8 PT sessions / month', active: true },
      { text: 'Body composition scans', active: true },
      { text: 'Dedicated nutrition coach', active: true },
    ],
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
        <p>Flexible plans for every goal and budget. Cancel anytime.</p>
      </div>

      <section className="plans-section" id="plans-section">
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              <i className="fas fa-circle-notch fa-spin" style={{ fontSize: '2rem', color: 'var(--primary)' }} />
            </div>
          ) : (
            <>
              <div className="plans-grid">
                {plans.map((plan) => (
                  <div
                    key={plan._id}
                    className={`plan-card ${plan.featured ? 'featured' : ''}`}
                    id={`plan-${plan._id}`}
                  >
                    {plan.badge && <span className="plan-badge">{plan.badge}</span>}
                    <div className="plan-name">{plan.name}</div>
                    <div className="plan-tagline">{plan.tagline || ''}</div>

                    <div className="plan-price-block">
                      <div className="plan-price">
                        <sup>₹</sup>
                        {/* Strip currency symbol if present */}
                        {String(plan.price).replace(/[₹$,]/g, '')}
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
                      Get Started
                    </Link>
                  </div>
                ))}
              </div>

              <div className="plans-guarantee">
                <i className="fas fa-shield-halved" />
                7-day money-back guarantee &nbsp;·&nbsp; No hidden fees &nbsp;·&nbsp; Cancel anytime
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default Plans;
