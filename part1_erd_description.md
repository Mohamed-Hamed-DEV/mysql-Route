# Part 1: Musicana Records — ERD Breakdown

## 1. Entities & Attributes

| Entity | Primary Key (Underlined) | Other Attributes | Notes |
| :--- | :--- | :--- | :--- |
| **Musician** | `id_number` | `name`, `phone_number`, `address` | `address` is a **composite attribute** split into `street` and `city`. |
| **Instrument** | `name` | `musical_key` | The prompt specifies `name` is unique, making it the PK. |
| **Album** | `album_id` | `title`, `copyright_date` | `album_id` is the PK (`title` is also unique). |
| **Song** | `title` | `author` | The prompt specifies `title` is unique, making it the PK. |

## 2. Relationships & Cardinalities

| Relationship | Connects | Cardinality | Why |
| :--- | :--- | :---: | :--- |
| **Plays** | `Musician` — `Instrument` | **M : N** | A musician may play several instruments, and an instrument may be played by several musicians. |
| **Contains** | `Album` — `Song` | **1 : N** | An album has many songs, but no song may appear on more than one album. |
| **Performs** | `Musician` — `Song` | **M : N** | A song is performed by one or more musicians, and a musician may perform many songs. |
| **Produces** | `Musician` — `Album` | **1 : N** | A producer (who is a `Musician`, not a separate entity) may produce several albums, and each album has **exactly 1** musician as its producer. |
