# 📝 Multi-Step Form (React)

A modern multi-step form built with React that guides users through a three-step registration process. The form validates each step before allowing users to continue and displays a success screen upon successful submission.

## ✨ Features

- Three-step form workflow
- Step 1: Personal Information
- Step 2: Account Setup
- Step 3: Review & Confirmation
- Next and Back navigation
- Progress bar showing current step
- Step-by-step form validation
- Password confirmation validation
- Review page displaying all entered information
- Confirmation checkbox before submission
- Success screen after completing the form

## 🧠 Concepts Practiced

- `useState` for managing multi-step form data
- Managing a single state object across multiple components
- Controlled form inputs
- Conditional rendering based on the current step
- Step-specific validation
- Progress indicator using derived state
- Form navigation (Next / Back)
- Basic form validation and error handling
- Component composition and reusable form sections

## 📂 Form Structure

### Step 1 — Personal Information

- Name
- Email
- Date of Birth

### Step 2 — Account Setup

- Username
- Password
- Confirm Password

### Step 3 — Review

- Display all entered information
- Confirmation checkbox
- Submit button

After successful submission, the form is replaced with a success screen.

## 📦 Tech Used

- React
- JavaScript (ES6+)
- Tailwind CSS

## ▶️ How to Use

1. Clone the repository
2. Run `npm install`
3. Run `npm run dev`
4. Complete each step of the form
5. Review your information
6. Confirm the details
7. Submit the form to view the success screen

## 📚 Part of a Larger Series

This project is part of a structured React learning curriculum focused on building real-world applications. It introduces multi-step form workflows, centralized form state management, validation strategies, and dynamic UI updates—patterns commonly used in registration forms, onboarding flows, and checkout processes.