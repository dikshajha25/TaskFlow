# TaskFlow Database ER Diagram

## Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│      User       │       │     Account     │       │     Session     │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id (PK)         │◄─────►│ id (PK)         │       │ id (PK)         │
│ name            │       │ userId (FK)     │       │ sessionToken    │
│ email (unique)  │       │ type            │       │ userId (FK)     │◄──┐
│ emailVerified   │       │ provider        │       │ expires         │   │
│ image           │       │ providerAccId   │       └─────────────────┘   │
│ stripeCustomerId│       │ refresh_token   │                           │
│ stripeSubId     │       │ access_token    │                           │
│ stripePriceId   │       │ expires_at      │                           │
│ stripePeriodEnd │       │ token_type      │                           │
│ createdAt       │       │ scope           │                           │
│ updatedAt       │       │ id_token        │                           │
└─────────────────┘       │ session_state   │                           │
         │                └─────────────────┘                           │
         │                                                              │
         │                ┌─────────────────┐                           │
         │                │ VerificationToken│                           │
         │                ├─────────────────┤                           │
         │                │ identifier      │                           │
         │                │ token (unique)  │                           │
         │                │ expires         │                           │
         │                └─────────────────┘                           │
         │                                                              │
         │ 1:N                                                          │
         ▼                                                              │
┌─────────────────┐                                                     │
│     Client      │                                                     │
├─────────────────┤                                                     │
│ id (PK)         │                                                     │
│ name            │                                                     │
│ email           │                                                     │
│ phone           │                                                     │
│ company         │                                                     │
│ address         │                                                     │
│ notes           │                                                     │
│ userId (FK)     │                                                     │
│ createdAt       │                                                     │
│ updatedAt       │                                                     │
└─────────────────┘                                                     │
         │                                                              │
         │ 1:N                                                          │
         ▼                                                              │
┌─────────────────┐                                                     │
│     Project     │                                                     │
├─────────────────┤                                                     │
│ id (PK)         │                                                     │
│ name            │                                                     │
│ description     │                                                     │
│ status (enum)   │                                                     │
│ startDate       │                                                     │
│ endDate         │                                                     │
│ budget          │                                                     │
│ userId (FK)     │─────────────────────────────────────────────────────┘
│ clientId (FK)   │
│ createdAt       │
│ updatedAt       │
└─────────────────┘
         │
         │ 1:N
         ▼
┌─────────────────┐
│      Task       │
├─────────────────┤
│ id (PK)         │
│ title           │
│ description     │
│ status (enum)   │
│ priority (enum) │
│ dueDate         │
│ userId (FK)     │──────────────────────────────────────────────────────┘
│ projectId (FK)  │
│ createdAt       │
│ updatedAt       │
└─────────────────┘
```

## Relationships

### User Relationships
- **User → Client**: One-to-Many (1:N)
- **User → Project**: One-to-Many (1:N)
- **User → Task**: One-to-Many (1:N)

### Client Relationships
- **Client → Project**: One-to-Many (1:N)

### Project Relationships
- **Project → Task**: One-to-Many (1:N)

## Enums

### ProjectStatus
- ACTIVE, COMPLETED, ON_HOLD, CANCELLED

### TaskStatus
- TODO, IN_PROGRESS, COMPLETED

### Priority
- LOW, MEDIUM, HIGH, URGENT