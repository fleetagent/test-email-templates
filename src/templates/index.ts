export const templates: Record<string, string> = {
  welcome: `
<mjml>
  <mj-body>
    <mj-section>
      <mj-column>
        <mj-text font-size="24px" font-weight="bold">Welcome, {{name}}!</mj-text>
        <mj-text>Thanks for joining. Your account is ready to go.</mj-text>
        <mj-button href="{{loginUrl}}">Get Started</mj-button>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>`,

  "order-confirmation": `
<mjml>
  <mj-body>
    <mj-section>
      <mj-column>
        <mj-text font-size="20px">Order Confirmed</mj-text>
        <mj-text>Hi {{name}}, your order #{{orderId}} has been confirmed.</mj-text>
        <mj-text font-weight="bold">Total: {{total}}</mj-text>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>`,

  "password-reset": `
<mjml>
  <mj-body>
    <mj-section>
      <mj-column>
        <mj-text>Password Reset</mj-text>
        <mj-text>Click the button below to reset your password.</mj-text>
        <mj-button href="{{resetLink}}">Reset Password</mj-button>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>`,

  "shipping-update": `
<mjml>
  <mj-body>
    <mj-section>
      <mj-column>
        <mj-text font-size="20px">Shipping Update</mj-text>
        <mj-text>Your order #{{orderId}} is now {{status}}.</mj-text>
        <mj-text>Tracking: {{trackingNumber}}</mj-text>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>`,
};
