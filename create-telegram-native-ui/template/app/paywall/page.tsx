'use client';
import { Page, Paywall, useToast } from 'telegram-native-ui';
import { Nav } from '@/components/Nav';

export default function PaywallPage() {
  const toast = useToast();
  return (
    <Page>
      <Paywall title="Go Pro" subtitle="Unlimited everything, priority support." defaultTier="y"
        tiers={[
          { id: 'm', title: 'Monthly', stars: 250, period: 'per month', perks: ['All features'] },
          { id: 'y', title: 'Yearly', stars: 2000, period: 'per year', badge: 'Best value', savings: 'Save 33%', perks: ['All features', 'Priority'] },
        ]}
        // Replace with a call to your backend that runs Bot API createInvoiceLink (currency XTR) and returns the link.
        getInvoiceLink={async (t) => `https://t.me/$demo_${t.id}`}
        onResult={(status) => toast.show({ text: `Payment ${status}`, tone: status === 'paid' ? 'success' : 'default' })}
        legal="Payments via Telegram Stars." />
      <Nav />
    </Page>
  );
}
