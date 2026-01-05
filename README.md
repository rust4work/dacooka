# 👨‍🍳 DaCooka - Smart Recipe Companion

![DaCooka Badge](https://img.shields.io/badge/Status-Development-blue?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js_16-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

DaCooka is a modern, AI-powered culinary assistant designed to solve the "what's for dinner?" dilemma. By leveraging the Spoonacular API, it helps users find recipes based on what they already have in their pantry or strictly fit their nutritional goals.

> **Note for Recruiters/Reviewers:** This project was built to explore the **bleeding edge** of the React ecosystem, utilizing **Next.js 16 (App Router)**, **React 19 Server Components**, and the alpha version of **Tailwind CSS v4**.

---

## ✨ Key Features

### 🥦 Pantry-First Search

Stop food waste. Enter the ingredients you have on hand, and DaCooka instantly finds highly-rated recipes you can cook _right now_.

### ⚖️ Calorie & Nutrition Calculator

Strict diet? No problem. The "Calorie Fit" engine allows users to find full meals that fit precise caloric windows (e.g., "Dinner under 600 calories"), complete with macro breakdowns (Protein, Carbs, Fats).

### 🎲 "Surprise Me" Engine

For the indecisive cook, the randomizer pulls curated, popular recipes to inspire your next meal.

### 💎 Premium UI/UX

Designed with a focus on aesthetics and user experience:

- **Glassmorphism & Gradients:** A modern, airy interface that feels premium.
- **Responsive Design:** Fully mobile-optimized layout.
- **Interactive States:** Smooth hover effects and micro-interactions.

---

## 🛠️ Technical Highlights

This project demonstrates proficiency in the modern frontend stack:

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) - Utilizing Server Components for improved initial page loads and SEO.
- **Language:** [TypeScript](https://www.typescriptlang.org/) - Strict typing for maintainable and bug-free code.
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) - Using the latest alpha engine for zero-runtime CSS generation.
- **Data Fetching:** Native `async/await` in Server Components + Axios for client-side interactions.
- **Icons:** [Lucide React](https://lucide.dev/) for consistent, lightweight iconography.

---

## 🚀 Getting Started

To run this project locally:

1.  **Clone the repository**

    ```bash
    git clone https://github.com/StartYourDayRight/dacooka.git
    cd dacooka
    ```

2.  **Install dependencies**

    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env.local` file in the root directory and add your Spoonacular API key:

    ```bash
    NEXT_PUBLIC_SPOONACULAR_API_KEY=your_api_key_here
    NEXT_PUBLIC_SPOONACULAR_BASE_URL=https://api.spoonacular.com
    ```

4.  **Run the development server**

    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 🔮 Future Improvements

While this MVP demonstrates core functionality, future updates will focus on:

- **Architecture Refactor:** Breaking down monolithic page components into atomic design patterns.
- **Security:** Moving API calls to Next.js API Routes (Server Actions) to hide keys.
- **Sanitization:** Implementing safe HTML parsing to replace `dangerouslySetInnerHTML`.
- **Testing:** Adding Unit and E2E tests with Vitest/Playwright.

---

## 📬 Contact

**[Your Name]** - [Your LinkedIn] - [Your Email]

_Built with ❤️ and too much coffee._
