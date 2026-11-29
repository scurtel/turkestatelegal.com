export const metadata = {
  title: "Privacy Policy - CalmerNow AI",
  description:
    "Privacy Policy for the CalmerNow AI Android app (com.calmernow.app)."
};

export default function CalmerNowPrivacyPolicyPage() {
  return (
    <section className="section-space">
      <h1>Privacy Policy - CalmerNow AI</h1>
      <p>
        <strong>Last updated: 29 November 2026</strong>
      </p>

      <p>
        This Privacy Policy applies to the CalmerNow AI Android app, package
        name com.calmernow.app, published on Google Play. It describes that
        Android app. It does not describe a different product.
      </p>

      <h2>1. Who we are</h2>
      <p>
        CalmerNow AI is a wellness app with breathing, grounding, sounds, habits,
        and optional AI reflection. It is not medical care, psychotherapy, a
        diagnosis, or emergency help.
      </p>
      <p>
        The app backend is{" "}
        <a href="https://calmernow-backend.onrender.com">
          https://calmernow-backend.onrender.com
        </a>
        , hosted on Render. The backend is not hosted on Google Cloud Run.
      </p>

      <h2>2. Account and sign-in</h2>
      <p>
        Signed-in features use Firebase Authentication in the Firebase project
        calmernow. You can sign in with Google or Apple. Firebase may process
        the account identifier, email address, and display name supplied by
        that provider.
      </p>
      <p>
        When you are signed in, the backend can store your profile, mood
        entries, focus sessions, daily tasks, and notification preferences.
        Those records are used to provide the feature you used.
      </p>

      <h2>3. AI features</h2>
      <p>
        When you use an AI feature, the text you submit is sent to the Render
        backend and then to the Google Gemini API so a reply can be generated.
        On 29 November 2026 the production service reported the model name
        gemini-2.5-flash. The backend stores a daily usage count for the
        signed-in account. Do not submit someone else&apos;s private
        information, and do not rely on a reply for a health decision.
      </p>

      <h2>4. Purchases</h2>
      <p>
        Google Play bills subscriptions. The monthly product is
        calmernow_monthly with base plan monthly. The yearly product is
        calmernow_yearly with base plan annual. An earlier one-time product,
        com.calmernow.app.premium.lifetime1, remains a premium purchase for the
        Google account that bought it. The app does not collect your card
        number.
      </p>
      <p>
        The Firebase user id is shared with RevenueCat so a purchase can be
        restored to the same account. RevenueCat receives purchase and
        entitlement records. It does not receive your mood text, journal, or
        AI conversation.
      </p>

      <h2>5. Analytics</h2>
      <p>
        Version 1.53.3 of the Android app uses Firebase Analytics. It can send
        an app-open event, a sign-up event with the method google or apple, a
        paywall view, a purchase start marked monthly or yearly, and one
        verified production purchase with the product id, base plan, price, and
        currency.
      </p>
      <p>
        That purchase event is sent only after RevenueCat reports a production
        purchase with a store transaction id. Sandbox and license-test
        purchases are not sent. Restoring purchases is not sent as a sale. The
        same store transaction is not sent twice.
      </p>
      <p>
        Analytics does not receive mood text, journal entries, AI chats, health
        notes, or your card number. Version 1.53.3 does not collect the
        advertising identifier, and ad personalization signals are off. This
        version does not include an ad SDK and does not use Crashlytics.
      </p>
      <p>
        The store version 1.53.0 does not include these Analytics events. They
        begin with version 1.53.3.
      </p>

      <h2>6. Account deletion</h2>
      <p>
        You can delete the account in the app: Settings, Delete account, then
        confirm with Google. You can also ask at{" "}
        <a href="https://turkestatelegal.com/calmernow-ai-account-deletion/">
          the account deletion page
        </a>
        .
      </p>
      <p>
        Deletion removes the CalmerNow profile, mood entries, focus sessions,
        daily tasks, notification preferences, and AI usage stored for that
        account, and removes the Firebase sign-in user for this app. It does
        not cancel or refund a Google Play subscription. Cancel renewal in the
        Google Play app under Payments and subscriptions, then the CalmerNow AI
        subscription. Google can keep purchase records for tax and fraud
        checks. RevenueCat can keep the purchase record needed to recognize a
        subscription you did not cancel. That record is not a copy of your
        mood or journal text.
      </p>

      <h2>7. Children</h2>
      <p>
        CalmerNow AI is not directed to children under 13. We do not knowingly
        collect personal information from children under 13. Contact us if you
        believe a child has provided personal information.
      </p>

      <h2>8. Contact</h2>
      <p>
        Questions about this policy:{" "}
        <a href="mailto:yigit.cilli@gmail.com">yigit.cilli@gmail.com</a>. This
        is the support address on the Google Play listing. The terms are at{" "}
        <a href="https://turkestatelegal.com/calmernow-ai-terms/">
          CalmerNow AI Terms of Service
        </a>
        .
      </p>
    </section>
  );
}
