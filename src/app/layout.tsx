import Background from "@/components/ui/Background";
import "./globals.css"; 
import { ToastProvider } from "@/components/ui/ToastContext";
import OAuthCallbackHandler from "@/components/features/OAuthCallbackHandler";
import { AuthProvider } from "@/lib/auth-context";
import { NotificationProvider } from "@/lib/notification-context";
import { ChatBadgeProvider } from "@/lib/chat-badge-context";
import { I18nProvider } from "@/lib/i18n-context";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <I18nProvider>
          <ToastProvider>
            <AuthProvider>
              <NotificationProvider>
                <ChatBadgeProvider>
                  <OAuthCallbackHandler />
                  <Background>
                    {children}
                  </Background>
                </ChatBadgeProvider>
              </NotificationProvider>
            </AuthProvider>
          </ToastProvider>
        </I18nProvider>
      </body>
    </html>
  );
}