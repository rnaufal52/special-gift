# Special Gift 🎁

A romantic interactive web application designed as a special digital gift. This project features a puzzle game that asks personal relationship questions and reveals redeemable "coupons" as a reward upon completion.

![Project Preview](https://placehold.co/600x400?text=Special+Gift+Preview)

## ✨ Features

- **Interactive Puzzle Game**: Users must answer relationship-based questions to unlock the gift.
- **Dynamic Question Types**: Supports both text and date inputs with validation.
- **Gift Reveal**: A celebratory reveal with confetti effects upon completing the puzzle.
- **Redeemable Coupons**:
  - Beautifully designed digital coupons (e.g., "Yes Day", "Dinner Date").
  - "Tear-off" animation effect when redeeming.
  - Persisted state so redeemed coupons stay redeemed.
- **Mobile Responsive**: Optimized design for both desktop and mobile devices.
- **Smooth Animations**: Powered by Framer Motion for a fluid user experience.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Effects**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Language**: TypeScript

## 🚀 Getting Started

Follow these steps to run the project locally:

### Prerequisites

- Node.js installed on your machine.
- A package manager like `npm`, `yarn`, `pnpm`, or `bun`.

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory.

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    # or
    bun install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    # or
    bun dev
    ```

4.  **Open the application**:
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📝 Customization

You can easily customize the questions and coupons by editing the `src/lib/constants.ts` file:

- **Questions**: Modify the `QUESTIONS` array to change the questions, answers, and hints.
- **Coupons**: Modify the `COUPONS` array to change the coupon titles, descriptions, and icons.

## 📄 License

This project is for personal use and intended as a template for digital gifts.

---
Made with ❤️
