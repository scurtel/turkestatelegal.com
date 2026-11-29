export const metadata = {
  title: "CalmerNow AI Account and Data Deletion Request",
  description:
    "Instructions for CalmerNow AI users to request account and personal data deletion."
};

export default function CalmerNowAccountDeletionPage() {
  return (
    <section className="section-space">
      <h1>CalmerNow AI Account and Data Deletion Request</h1>

      <p>
        This page explains how users of the CalmerNow AI mobile application can
        request deletion of their account and associated personal data.
      </p>

      <h2>Delete the account in the app</h2>
      <ol>
        <li>Open CalmerNow AI and sign in with the same Google account.</li>
        <li>Open Settings.</li>
        <li>Choose Delete account and confirm.</li>
      </ol>
      <p>
        This deletes the CalmerNow profile, mood entries, focus sessions, daily
        tasks, notification preferences, and AI usage stored for that account,
        and removes the Firebase sign-in user for this app. Data stored only
        on that phone is cleared on the phone you use.
      </p>

      <h2>This does not cancel Google Play</h2>
      <p>
        Deleting the CalmerNow account does not cancel or refund a Google Play
        subscription. The subscription keeps renewing until you cancel it.
      </p>
      <p>To cancel the subscription:</p>
      <ol>
        <li>Open the Google Play app.</li>
        <li>Tap your profile, then Payments and subscriptions.</li>
        <li>Open Subscriptions, select CalmerNow AI, and tap Cancel subscription.</li>
      </ol>
      <p>
        Google can keep the purchase record for tax and fraud checks. RevenueCat
        can keep the purchase record needed to recognize a subscription you did
        not cancel. That record is not a copy of your mood or journal text.
      </p>

      <h2>How to request account deletion</h2>
      <p>
        If you cannot use the app, send an email to:
      </p>
      <p>
        <a href="mailto:yigit.cilli@gmail.com">yigit.cilli@gmail.com</a>
      </p>
      <p>Please use the subject line:</p>
      <p>
        <strong>CalmerNow AI Account Deletion Request</strong>
      </p>
      <p>
        In your email, please include the email address you used to sign in to
        CalmerNow AI.
      </p>

      <h2>What data will be deleted</h2>
      <p>
        When you request account deletion, we will delete or anonymize the
        personal data associated with your CalmerNow AI account, including:
      </p>
      <ul>
        <li>Account identifier and sign-in email, where applicable</li>
        <li>App usage data linked to your account</li>
        <li>AI usage history linked to your account, where applicable</li>
        <li>
          Breathing or wellness activity history linked to your account, where
          applicable
        </li>
      </ul>

      <h2>What data may be retained</h2>
      <p>
        Some data may be retained where required for legal, security, fraud
        prevention, payment, tax, or accounting purposes. Purchase and
        subscription records may also remain available through Google Play or
        other payment providers according to their own policies.
      </p>

      <h2>Deletion timeline</h2>
      <p>
        We aim to process account and data deletion requests within 30 days. In
        some cases, limited backup or legal records may be retained for a longer
        period where required by law or legitimate security reasons.
      </p>

      <h2>Partial data deletion</h2>
      <p>
        Users may also request deletion of specific personal data without
        deleting their entire account by emailing{" "}
        <a href="mailto:yigit.cilli@gmail.com">yigit.cilli@gmail.com</a> with
        the subject line &quot;CalmerNow AI Data Deletion Request.&quot;
      </p>
    </section>
  );
}
