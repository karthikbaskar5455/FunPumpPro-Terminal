'use client';

import { PrivyProvider } from '@privy-io/react-auth';
import { toSolanaWalletConnectors } from '@privy-io/react-auth/solana';
import './globals.css';

const solanaConnectors = toSolanaWalletConnectors();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PrivyProvider
          appId="cmp1bhtw300bz0dl7j48zpgmo"
          config={{
            loginMethods: ['email', 'wallet', 'google'],
            appearance: {
              theme: 'dark',
              accentColor: '#f97316',
              showWalletLoginFirst: false,
            },
            externalWallets: {
              solana: { connectors: solanaConnectors },
            },
            embeddedWallets: {
              // The error in your screenshot is fixed by nesting these here
              ethereum: { createOnLogin: 'users-without-wallets' },
              solana: { createOnLogin: 'users-without-wallets' },
            },
          }}
        >
          {children}
        </PrivyProvider>
      </body>
    </html>
  );
}
// 'use client';

// import { PrivyProvider } from '@privy-io/react-auth';
// import { toSolanaWalletConnectors } from '@privy-io/react-auth/solana';
// import './globals.css';

// // 1. Properly initialize the Solana connectors
// const solanaConnectors = toSolanaWalletConnectors();

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body>
//         <PrivyProvider
//           appId="cmp1bhtw300bz0dl7j48zpgmo" // <-- Put your real ID back here
//           config={{
//             loginMethods: ['email', 'wallet', 'google'],
//             appearance: {
//               theme: 'dark',
//               accentColor: '#f97316', // FUN.PUMP Orange
//               showWalletLoginFirst: false,
//             },
//             // 2. Pass the initialized connectors instead of an empty array
//             externalWallets: {
//               solana: {
//                 connectors: solanaConnectors, 
//               },
//             },
//             embeddedWallets: {
//               createOnLogin: 'users-without-wallets',
//             },
//           }}
//         >
//           {children}
//         </PrivyProvider>
//       </body>
//     </html>
//   );
// }

// 'use client';

// import { PrivyProvider } from '@privy-io/react-auth';

// import { toSolanaWalletConnectors } from '@privy-io/react-auth/solana';

// import './globals.css';



// const solanaConnectors = toSolanaWalletConnectors();



// export default function RootLayout({ children }: { children: React.ReactNode }) {

//   return (

//     <html lang="en">

//       <body>

//         <PrivyProvider

//           appId="cmp1bhtw300bz0dl7j48zpgmo"

//           config={{

//             appearance: { theme: 'dark', accentColor: '#f97316' },

//             externalWallets: {

//               solana: { connectors: solanaConnectors }, // THIS IS THE SOLANA KEY

//             },

//             embeddedWallets: { createOnLogin: 'users-without-wallets' },

//           }}

//         >

//           {children}

//         </PrivyProvider>

//       </body>

//     </html>

//   );

// }