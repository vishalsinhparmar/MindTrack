# API Documentation

Base URL:

```text
http://localhost:5000/api
```

Protected endpoints require:

```text
Authorization: Bearer <jwt-token>
```

## Response Format

Success:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Error message",
  "errors": []
}
```

## Authentication

### POST /auth/register

Registers a student account.

Body:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "password": "password123"
}
```

Response `201`:

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "user_id",
      "name": "Aarav Sharma",
      "email": "aarav@example.com",
      "role": "student",
      "createdAt": "2026-06-13T08:00:00.000Z",
      "updatedAt": "2026-06-13T08:00:00.000Z"
    },
    "token": "jwt_token"
  }
}
```

### POST /auth/login

Body:

```json
{
  "email": "aarav@example.com",
  "password": "password123"
}
```

Response `200` returns the same `data.user` and `data.token` shape as registration.

### POST /auth/logout

Clears client-side auth state. The API returns:

```json
{
  "success": true,
  "message": "Logout successful"
}
```

### GET /auth/profile

Protected. Returns the authenticated user without the password.

## Wellness

### POST /wellness

Creates a daily check-in.

Body:

```json
{
  "mood": 4,
  "stressLevel": 8,
  "sleepHours": 5,
  "studyHours": 10,
  "journal": "Today I struggled with Physics and feel nervous about my upcoming exam."
}
```

Validation:

- `mood`: integer, 1-10
- `stressLevel`: integer, 1-10
- `sleepHours`: number, 0-24
- `studyHours`: number, 0-24
- `journal`: string, 1-2000 characters

Response `201`:

```json
{
  "success": true,
  "message": "Wellness entry created successfully",
  "data": {
    "_id": "entry_id",
    "userId": "user_id",
    "mood": 4,
    "stressLevel": 8,
    "sleepHours": 5,
    "studyHours": 10,
    "journal": "Today I struggled with Physics and feel nervous about my upcoming exam.",
    "createdAt": "2026-06-13T08:00:00.000Z",
    "updatedAt": "2026-06-13T08:00:00.000Z"
  }
}
```

### GET /wellness

Protected. Returns entries for the current user.

Query:

- `limit`: default `30`
- `skip`: default `0`

### GET /wellness/recent

Protected. Returns entries from the last N days.

Query:

- `days`: default `7`

### GET /wellness/latest

Protected. Returns the latest wellness entry or `null`.

### GET /wellness/stats

Protected. Returns aggregate wellness stats for the selected period.

Query:

- `days`: default `7`

Response:

```json
{
  "success": true,
  "data": {
    "averageMood": 6.8,
    "averageStress": 5.4,
    "averageSleep": 6.5,
    "averageStudy": 8.2,
    "totalEntries": 10
  }
}
```

### GET /wellness/scores

Protected. Returns the AI-enabled wellness scoring result for the selected period. The engine analyzes student behavior from mood, stress, sleep, study hours, and journal language, then returns explainable scores and recommendations.

Query:

- `days`: default `30`

Response:

```json
{
  "success": true,
  "data": {
    "overallScore": 82.4,
    "level": "Strong",
    "dataWindow": {
      "totalEntries": 12,
      "daysAnalyzed": 12,
      "averageMood": 7.1,
      "averageStress": 4.8,
      "averageSleep": 7,
      "averageStudy": 8.1
    },
    "breakdown": [
      {
        "key": "moodStability",
        "label": "Mood Stability",
        "score": 84.2,
        "insight": "Average mood is 7.1/10 with 1.2 points of variation across recent entries.",
      "recommendation": "Keep the current reflection habit; your mood pattern is reasonably steady."
      }
    ],
    "insights": [
      "Mood Stability: Average mood is 7.1/10 with 1.2 points of variation across recent entries."
    ],
    "recommendations": [
      "Maintain stress buffers around mock tests and revision blocks."
    ],
    "ai": {
      "enabled": true,
      "provider": "openai",
      "model": "gpt-5.2"
    }
  }
}
```

Score categories:

- Mood Stability
- Stress Management
- Sleep Health
- Study Balance
- Burnout Risk
- Emotional Resilience

### GET /wellness/:id

Protected. Returns one entry owned by the authenticated user.

### PUT /wellness/:id

Protected. Updates one entry owned by the authenticated user. Partial updates are allowed.

### DELETE /wellness/:id

Protected. Deletes one entry owned by the authenticated user.

## Status Codes

- `200`: success
- `201`: created
- `400`: validation or invalid id
- `401`: missing or invalid token
- `403`: authenticated user does not own the resource
- `404`: resource not found
- `409`: duplicate email
- `429`: rate limit exceeded
- `500`: server error
