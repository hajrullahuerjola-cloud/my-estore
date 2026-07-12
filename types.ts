/* my-estore: Pure CSS for Elegant, Responsive E-Commerce Shop */

:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', ui-monospace, monospace;
  
  --color-bg: #ffffff;
  --color-surface: #fafafa;
  --color-border: #f0f0f0;
  --color-text-primary: #171717;
  --color-text-secondary: #737373;
  --color-accent: #262626;
  --color-accent-hover: #404040;
  --color-success: #10b981;
  --color-success-bg: #f0fdf4;
  --color-error: #ef4444;
  --color-error-bg: #fef2f2;
  --color-amber: #f59e0b;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 18px;
  --radius-xl: 24px;
  --radius-full: 9999px;

  --transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  --shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.05);
  --shadow-lg: 0 10px 30px -4px rgba(0, 0, 0, 0.08);
}

/* Reset and Global Base Settings */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text-primary);
  font-family: var(--font-sans);
  font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

button, input, select, textarea {
  font-family: inherit;
  color: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}

/* Base Layout Wrapper */
.layout-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex-grow: 1;
}

/* Container Constraint */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* Navigation Styles */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border-b: 1px solid var(--color-border);
  padding: 18px 0;
  transition: var(--transition);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand-logo {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.03em;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  border: none;
  background: transparent;
}

.brand-accent {
  color: var(--color-text-secondary);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 500;
  border: none;
  background: transparent;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: var(--transition);
}

.nav-btn:hover {
  color: var(--color-text-primary);
  background-color: var(--color-surface);
}

.nav-btn.active {
  background-color: var(--color-accent);
  color: #ffffff;
}

.cart-badge-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: var(--color-error);
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Store Page & Hero Banner */
.hero-section {
  text-align: center;
  margin: 48px 0;
}

.hero-title {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.04em;
  margin-bottom: 12px;
}

.hero-subtitle {
  color: var(--color-text-secondary);
  font-size: 18px;
  max-width: 600px;
  margin: 0 auto;
}

/* Products Grid */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 32px;
  margin-bottom: 64px;
}

.product-card {
  background-color: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: 16px;
  display: flex;
  flex-direction: column;
  transition: var(--transition);
}

.product-card:hover {
  transform: translateY(-4px);
  border-color: transparent;
  box-shadow: var(--shadow-lg);
}

.product-img-wrapper {
  background-color: var(--color-surface);
  border-radius: var(--radius-lg);
  aspect-ratio: 1;
  overflow: hidden;
  margin-bottom: 16px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--transition);
}

.product-card:hover .product-img {
  transform: scale(1.04);
}

.product-tag {
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 1px solid var(--color-border);
}

.rating-container {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
}

.star-icon {
  color: var(--color-amber);
  fill: var(--color-amber);
  width: 14px;
  height: 14px;
}

.rating-score {
  font-size: 12px;
  font-weight: 600;
}

.rating-count {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.product-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;
}

.product-title {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.product-price {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 18px;
}

.product-desc {
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.5;
  margin-bottom: 24px;
  flex-grow: 1;
}

.add-btn {
  background-color: var(--color-accent);
  color: #ffffff;
  font-weight: 600;
  font-size: 14px;
  padding: 12px;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: var(--transition);
}

.add-btn:hover {
  background-color: var(--color-accent-hover);
}

.add-btn.success {
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}

/* Shopping Cart Layout */
.cart-title {
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-top: 40px;
  margin-bottom: 32px;
}

.cart-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  margin-bottom: 64px;
}

@media (min-width: 1024px) {
  .cart-layout {
    grid-template-columns: 7fr 5fr;
  }
}

.cart-items-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background-color: var(--color-bg);
}

@media (min-width: 640px) {
  .cart-item-card {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.cart-item-info {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-grow: 1;
}

.cart-item-img-wrapper {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  width: 80px;
  height: 80px;
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cart-item-name {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 2px;
}

.cart-item-cat {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}

.cart-item-price {
  font-family: var(--font-mono);
  font-weight: 600;
  font-size: 14px;
}

.cart-item-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 24px;
  border-top: 1px solid var(--color-border);
  padding-top: 16px;
}

@media (min-width: 640px) {
  .cart-item-controls {
    width: auto;
    border-top: none;
    padding-top: 0;
    justify-content: flex-end;
  }
}

.quantity-stepper {
  display: flex;
  align-items: center;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 4px;
}

.step-btn {
  background: transparent;
  border: none;
  padding: 6px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: var(--transition);
}

.step-btn:hover:not(:disabled) {
  background-color: var(--color-border);
  color: var(--color-text-primary);
}

.step-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.quantity-val {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 14px;
  width: 36px;
  text-align: center;
}

.cart-item-subtotal {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 16px;
  min-width: 80px;
  text-align: right;
}

.remove-btn {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  padding: 8px;
  border-radius: var(--radius-md);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.remove-btn:hover {
  background-color: var(--color-error-bg);
  border-color: var(--color-error);
  color: var(--color-error);
}

/* Sidebar Box Styles */
.summary-box {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: 24px;
  position: sticky;
  top: 100px;
}

.summary-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 24px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: var(--color-text-secondary);
  margin-bottom: 16px;
}

.summary-row.total {
  border-top: 1px solid var(--color-border);
  padding-top: 20px;
  margin-bottom: 0;
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.summary-price {
  font-family: var(--font-mono);
  font-weight: 600;
  color: var(--color-text-primary);
}

.summary-price.large {
  font-size: 24px;
  font-weight: 800;
}

.checkout-cta {
  width: 100%;
  background-color: var(--color-accent);
  color: #ffffff;
  font-weight: 600;
  font-size: 14px;
  padding: 16px;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
  transition: var(--transition);
}

.checkout-cta:hover {
  background-color: var(--color-accent-hover);
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 80px 24px;
  max-width: 400px;
  margin: 0 auto;
}

.empty-icon-box {
  background-color: var(--color-surface);
  width: 80px;
  height: 80px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px auto;
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
}

.empty-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
}

.empty-text {
  color: var(--color-text-secondary);
  font-size: 14px;
  margin-bottom: 32px;
}

/* Checkout Form Layout */
.form-card {
  background-color: #ffffff;
  border: 1px solid var(--color-border);
  padding: 24px;
  border-radius: var(--radius-xl);
  margin-bottom: 24px;
}

.form-title-group {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}

.form-step-num {
  background-color: var(--color-surface);
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-title {
  font-size: 18px;
  font-weight: 700;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 14px;
  transition: var(--transition);
}

.form-input:focus {
  outline: none;
  border-color: var(--color-text-primary);
}

.form-input.error {
  border-color: var(--color-error);
  background-color: rgba(239, 68, 68, 0.02);
}

.form-error-msg {
  color: var(--color-error);
  font-size: 12px;
  font-weight: 500;
  margin-top: 6px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 640px) {
  .form-grid {
    grid-template-columns: 2fr 1fr;
  }
}

/* Radio Cards Payment */
.payment-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 640px) {
  .payment-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.payment-card {
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 16px;
  height: 110px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  transition: var(--transition);
}

.payment-card:hover {
  border-color: var(--color-text-secondary);
}

.payment-card.active {
  border-color: var(--color-text-primary);
  background-color: var(--color-surface);
}

.payment-card-header {
  display: flex;
  align-items: center;
  justify-content: justify;
  font-weight: 700;
  font-size: 14px;
}

.payment-card-desc {
  font-size: 11px;
  color: var(--color-text-secondary);
}

/* Checkout Summary Items */
.checkout-items-preview {
  max-height: 240px;
  overflow-y: auto;
  margin-bottom: 24px;
}

.checkout-item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  margin-bottom: 16px;
}

.checkout-item-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.checkout-item-img-box {
  width: 48px;
  height: 48px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkout-item-name {
  font-weight: 700;
  max-width: 150px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.checkout-item-qty {
  font-size: 11px;
  color: var(--color-text-secondary);
}

/* Order Confirmation success */
.success-header {
  text-align: center;
  margin-bottom: 40px;
}

.success-icon-box {
  color: var(--color-success);
  background-color: var(--color-success-bg);
  width: 80px;
  height: 80px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px auto;
  border: 1px solid rgba(16, 185, 129, 0.1);
}

.success-title {
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -0.04em;
  margin-bottom: 12px;
}

.success-text {
  color: var(--color-text-secondary);
  font-size: 14px;
  max-width: 420px;
  margin: 0 auto;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  padding: 24px 0;
}

@media (min-width: 640px) {
  .info-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.info-column {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-secondary);
  letter-spacing: 0.05em;
}

.info-value {
  font-size: 14px;
  font-weight: 600;
}

/* Footer Section */
.footer {
  background-color: var(--color-surface);
  border-t: 1px solid var(--color-border);
  padding: 48px 0;
  margin-top: 80px;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

@media (min-width: 768px) {
  .footer-inner {
    flex-direction: row;
  }
}

.footer-copy {
  font-size: 12px;
  color: var(--color-text-secondary);
}
