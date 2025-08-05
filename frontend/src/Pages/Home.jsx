import React from "react";
import {
  Clock,
  Users,
  TrendingUp,
  Shield,
  Calendar,
  BarChart3,
  Award,
  Zap,
} from "lucide-react";
import "./Home.css"; // Import external CSS

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="gradient-text">Employee Management</span>
              <br />
              <span className="white-text">Redefined</span>
            </h1>
            <p className="hero-description">
              Streamline your workforce management with ChronoCore's
              cutting-edge platform. Track time, manage teams, and boost
              productivity with intelligent automation.
            </p>
            <div className="hero-buttons">
              <button className="btn-hero-primary">Get Started Free</button>
              <button className="btn-hero-secondary">Watch Demo</button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Powerful Features for Modern Teams
            </h2>
            <p className="section-subtitle">
              Everything you need to manage your workforce efficiently and
              effectively
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card feature-card-blue">
              <div className="feature-icon-wrapper icon-blue">
                <Clock className="feature-icon" />
              </div>
              <h3 className="feature-title">Time Tracking</h3>
              <p className="feature-description">
                Accurate time tracking with automated timesheets and project
                allocation
              </p>
            </div>

            <div className="feature-card feature-card-purple">
              <div className="feature-icon-wrapper icon-purple">
                <Users className="feature-icon" />
              </div>
              <h3 className="feature-title">Team Management</h3>
              <p className="feature-description">
                Organize teams, assign roles, and manage employee hierarchies
                seamlessly
              </p>
            </div>

            <div className="feature-card feature-card-green">
              <div className="feature-icon-wrapper icon-green">
                <BarChart3 className="feature-icon" />
              </div>
              <h3 className="feature-title">Analytics</h3>
              <p className="feature-description">
                Deep insights into productivity, attendance, and performance
                metrics
              </p>
            </div>

            <div className="feature-card feature-card-orange">
              <div className="feature-icon-wrapper icon-orange">
                <Shield className="feature-icon" />
              </div>
              <h3 className="feature-title">Security</h3>
              <p className="feature-description">
                Enterprise-grade security with role-based access control
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number stat-blue">10K+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number stat-purple">500+</div>
              <div className="stat-label">Companies</div>
            </div>
            <div className="stat-item">
              <div className="stat-number stat-green">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-number stat-orange">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">
            Ready to Transform Your Workforce Management?
          </h2>
          <p className="cta-description">
            Join thousands of companies already using ChronoCore to streamline
            their operations
          </p>
          <div className="cta-buttons">
            <button className="btn-cta-primary">Start Free Trial</button>
            <button className="btn-cta-secondary">Contact Sales</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-flex">
            <div className="footer-logo">
              <Clock className="footer-icon" />
              <span className="footer-text">ChronoCore</span>
            </div>
            <div className="footer-copyright">
              © 2024 ChronoCore. All rights reserved. Built for the future of
              work.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
