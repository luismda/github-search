# GitHub Search

<div align="center">
  <img src=".github/preview.png" alt="GitHub Search Preview" width="300" />
</div>

## About

A React Native app built with Expo that allows users to search and browse GitHub repositories by username. Built using the MVVM (Model-View-ViewModel) architecture pattern.

## Features

- **GitHub Repository Search**: Search repositories by GitHub username
- **Infinite Scrolling**: Load more repositories as you scroll

## Technology Stack

- **Framework**: React Native with Expo
- **Architecture**: MVVM (Model-View-ViewModel)
- **State Management**: TanStack Query (React Query)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **HTTP Client**: Axios
- **Date Handling**: Day.js
- **Icons**: Lucide React Native
- **Animations**: React Native Reanimated
- **List Performance**: Shopify FlashList
- **Code Quality**: Biome (linter & formatter)
- **Language**: TypeScript

## Installation

```bash
# 1. Clone this repository
git clone https://github.com/luismda/github-search.git

# 2. Go to repository folder
cd github-search

# 3. Install the dependencies
pnpm i

# 4. Start app
pnpm start
```

## Architecture

This project follows the **MVVM (Model-View-ViewModel)** pattern:

- **Model**: Data layer with API services and data structures
- **View**: UI components that display data and handle user interactions
- **ViewModel**: Business logic layer that manages state and data flow

### Key Benefits:
- **Separation of Concerns**: Clear separation between UI, business logic, and data
- **Testability**: Easy to unit test business logic independently
- **Maintainability**: Organized code structure for better maintainability
- **Reusability**: Components and logic can be easily reused
