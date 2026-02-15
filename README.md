# MERO Business Profile

A React Native/Expo app that replicates a [MERO](https://mero.ro) business profile page -- the Romanian hair & beauty appointment-booking platform. Built with TypeScript, Nativewind, and TanStack React Query.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Bun](https://bun.sh/) (recommended) or npm
- For iOS: macOS with Xcode installed
- For Android: Android Studio with an emulator configured
- Alternatively, install [Expo Go](https://expo.dev/go) on a physical device

## Getting Started

1. **Install dependencies**

   ```bash
   bun install
   ```

2. **Start the development server**

   ```bash
   bun start
   ```

   This launches the Expo dev server and prints a QR code in your terminal.

3. **Run on a platform**

   | Platform | Command | Requirements |
   |----------|---------|--------------|
   | iOS Simulator | `bun run ios` | macOS + Xcode |
   | Android Emulator | `bun run android` | Android Studio |
   | Physical device | Scan QR code with Expo Go | Expo Go app installed |
   | Web | `bun run web` | None |

## Testing the App

The app has four screens you can interact with. Here's a walkthrough of every feature:

### 1. Home Screen

When the app launches you land on the home screen with the MERO logo and a **"Vezi profil"** (View Profile) button.

- Tap **"Vezi profil"** to navigate to the business profile for "One Barbershop".

### 2. Business Profile (`/profile/one-barbershop`)

This is the main screen. It fetches real data from the MERO API.

**Image Gallery** (top of the screen)
- Swipe left/right to browse business photos.
- Tap the **heart icon** to toggle favorite status (persisted locally).
- Tap the **share icon** to share.

**Business Info**
- Displays the business name, star rating, and location.

**Section Tabs**
- A horizontal tab bar with: *Servicii*, *Specialisti*, *Recenzii*, *Produse*, *Contact*.
- Tap **Recenzii** to scroll to the reviews section.
- Scroll down and the tabs become a sticky header at the top.

**Appointments Section**
- Shows a horizontal carousel of sample appointments (mock data).

**Reviews Section**
- Displays a rating summary (average score + total count).
- Shows the 3 most recent reviews.
- Tap **"Vezi toate recenziile"** to open the full reviews list.
- Tap **"Lasa o recenzie"** to leave your own review.

**Your Own Review**
- After leaving a review, it appears at the top of the reviews section.
- Tap the **three-dot menu** on your review to edit or delete it.

### 3. All Reviews (`/reviews/:pageId`)

Accessed by tapping "Vezi toate recenziile" on the profile.

- Shows total review count in the header.
- Your review (if any) appears first.
- Scroll down to load more reviews (infinite pagination).
- Use the **three-dot menu** on your review to edit or delete.
- Tap the **back arrow** to return to the profile.

### 4. Leave a Review (`/leave-review/:pageId`)

Accessed by tapping "Lasa o recenzie" or editing an existing review.

- Tap the **stars** to set your rating (1-5).
- Type your review text in the input field.
- Tap **"Trimite recenzia"** to submit.
- The submit button is disabled until you select at least one star.
- When editing, your previous rating and text are pre-filled.
- After submitting, you'll see a confirmation alert and navigate back.

### Feature Checklist

Use this to verify everything works:

- [ ] App launches and shows the home screen
- [ ] "Vezi profil" navigates to the profile screen
- [ ] Profile loads business data from the MERO API (name, images, rating)
- [ ] Image gallery swipes between photos
- [ ] Heart icon toggles favorite (tap, close app, reopen -- it persists)
- [ ] Section tabs scroll to the correct section
- [ ] Sticky header appears when scrolling past the tabs
- [ ] Reviews section shows rating summary and recent reviews
- [ ] "Vezi toate recenziile" opens the full reviews list
- [ ] Infinite scroll loads more reviews on the reviews list screen
- [ ] "Lasa o recenzie" opens the review form
- [ ] Star rating input works (tap each star)
- [ ] Submitting a review shows a success alert
- [ ] Your review appears on the profile and reviews list
- [ ] Edit your review (three-dot menu > edit) pre-fills the form
- [ ] Delete your review (three-dot menu > delete) removes it
- [ ] Back navigation works on all screens

## Linting

```bash
bun run lint
```

## Project Structure

```
app/                        # Screens (file-based routing)
  _layout.tsx               # Root layout (fonts, QueryClient)
  index.tsx                 # Home screen
  profile/[slug].tsx        # Business profile
  reviews/[pageId].tsx      # All reviews (paginated)
  leave-review/[pageId].tsx # Leave/edit a review
components/                 # Reusable UI components
hooks/                      # Custom React hooks
lib/                        # API client, React Query config, storage
types/                      # TypeScript type definitions
utils/                      # Utility functions
```

## Tech Stack

- **Expo 54** with Expo Router (file-based routing)
- **TypeScript** (strict mode)
- **Nativewind** (Tailwind CSS for React Native)
- **TanStack React Query v5** (data fetching & caching)
- **AsyncStorage** (local persistence for favorites & reviews)
- **React Native Reanimated** (animations)
