# Folder Structure

## Backend

```text
backend/
  src/
    app.js
    server.js
    config/
      env.js
    controllers/
      authController.js
      wellnessController.js
    database/
      database.js
    middlewares/
      authMiddleware.js
      errorMiddleware.js
    models/
      User.js
      WellnessEntry.js
    repositories/
      UserRepository.js
      WellnessEntryRepository.js
    routes/
      authRoutes.js
      wellnessRoutes.js
    services/
      authService.js
      wellnessService.js
      wellnessScoringService.js
    utils/
      createError.js
      jwtUtils.js
      validationMiddleware.js
    validators/
      authValidator.js
      wellnessValidator.js
```

Backend pattern:

- Routes define the public REST API.
- Controllers handle HTTP request and response flow.
- Services contain business rules and ownership checks.
- Repositories isolate Mongoose queries.
- Models define MongoDB schemas and indexes.
- Validators sanitize and validate request bodies.
- Middlewares handle JWT auth and error formatting.

All backend modules are functional exports, not class-based controllers, services, or repositories.

## Frontend

```text
frontend/
  src/
    App.jsx
    index.js
    index.css
    components/
      common/
        AuthBootstrap.jsx
        DarkModeToggle.jsx
        Navbar.jsx
        ProtectedRoute.jsx
      dashboard/
        MetricCard.jsx
        OverallWellnessPanel.jsx
        RecommendationsPanel.jsx
        ScoreProgress.jsx
        TrendChart.jsx
        WellnessScoreCard.jsx
      forms/
        LoginForm.jsx
        RegisterForm.jsx
        WellnessCheckinForm.jsx
      ui/
        Button.jsx
        Card.jsx
        Input.jsx
        Label.jsx
        Loader.jsx
        Select.jsx
        Textarea.jsx
      wellness/
        RecentEntries.jsx
    hooks/
      useDarkMode.js
    pages/
      DashboardPage.jsx
      DailyCheckinPage.jsx
      LandingPage.jsx
      LoginPage.jsx
      ProfilePage.jsx
      RegisterPage.jsx
    redux/
      apiSlice.js
      authSlice.js
      wellnessSlice.js
      store/
        store.js
    routes/
      AppRoutes.jsx
    services/
      apiClient.js
    utils/
      cn.js
```

Frontend pattern:

- Pages compose screen-level flows.
- Components are functional React components.
- Vite provides the dev server, production build, and `/api` proxy.
- RTK Query handles API calls and cache invalidation.
- Axios is used as the RTK Query transport through `apiClient`.
- Redux slices store auth and local wellness state.
- `AuthBootstrap` restores the user profile when a token exists in local storage.
