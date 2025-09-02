import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "🎰 BET7K TIPS - Premium IA Betting",
  description: "🚀 Apostas premium de futebol com análise de IA over/under para Telegram • VIP Tips Premium",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="telegram-web-app-capable" content="yes" />
        <meta name="telegram-web-app-status-bar-style" content="default" />
        <meta name="theme-color" content="#3B82F6" />
        <script src="https://telegram.org/js/telegram-web-app.js" async></script>
      </head>
      <body
        className={`${geist.variable} ${geistMono.variable} antialiased`}
        style={{
          margin: 0,
          padding: 0,
          overflowX: 'hidden',
          backgroundColor: '#131413',
          // Telegram Web App styling - Premium Theme
          '--tg-theme-bg-color': '#131413',
          '--tg-theme-text-color': '#F5F5F5',
          '--tg-theme-hint-color': '#9CA3AF',
          '--tg-theme-link-color': '#F99417',
          '--tg-theme-button-color': '#F99417',
          '--tg-theme-button-text-color': '#131413',
          '--tg-theme-secondary-bg-color': '#1A1B1A',
        } as React.CSSProperties}
      >
        <div className="telegram-web-app">
          {children}
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Initialize Telegram Web App
              if (window.Telegram && window.Telegram.WebApp) {
                const tg = window.Telegram.WebApp;
                tg.ready();
                tg.expand();
                
                // Set theme colors - Premium Theme
                tg.setHeaderColor('#131413');
                tg.setBackgroundColor('#131413');
                
                // Handle closing confirmation
                tg.enableClosingConfirmation();
                
                // Show main button for premium feedback
                tg.MainButton.setText('🎯 IA PREMIUM FEEDBACK');
                tg.MainButton.color = '#F99417';
                tg.MainButton.show();
                tg.MainButton.onClick(() => {
                  tg.showAlert('🚀 Obrigado por usar o BET7K TIPS Premium com IA! 💎 Em breve: Mais análises avançadas e tips exclusivos!');
                });
                
                console.log('Telegram Web App initialized successfully');
              } else {
                console.log('Running outside Telegram Web App environment');
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
