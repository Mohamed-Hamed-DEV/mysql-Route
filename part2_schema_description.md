# Part 2: Relational Schema Mapping

## Mapped Tables

| Table | Column | Key | Notes |
| :--- | :--- | :---: | :--- |
| **User** | `id` | **PK** | Primary key from `User` entity |
| | `firstName` | | Flattened from composite attribute `userName` |
| | `lastName` | | Flattened from composite attribute `userName` |
| | `phone` | | |
| | `email` | | |
| | `role` | | |
| | `password` | | |
| **Product** | `id` | **PK** | Primary key from `Product` entity |
| | `name` | | |
| | `stock` | | |
| | `price` | | |
| | `isDeleted` | | |
| | `user_id` | **FK** | References `User(id)` (from the `1 : n` `Own` relationship) |

## Short Schema Notation
- **User** (<u>`id`</u>, `firstName`, `lastName`, `phone`, `email`, `role`, `password`)
- **Product** (<u>`id`</u>, `name`, `stock`, `price`, `isDeleted`, *`user_id`* → `User.id`)
