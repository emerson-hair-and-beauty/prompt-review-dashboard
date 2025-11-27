export const metadata = {
  title: "Prompt Review Dashboard For Concierge Multi-Agent AI System",
  description:
    "Internal dashboard for reviewing prompt inputs, model outputs, and product search behavior. Built for non-technical stakeholders to validate and monitor AI responses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#FFFEF8",
        }}
      >
        {children}
      </body>
    </html>
  );
}
