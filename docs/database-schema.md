# Database Schema

## products

- id
- title
- slug
- description
- price
- badge
- image_url
- category_id
- is_featured
- is_active
- created_at
- updated_at

## categories

- id
- name
- slug
- image_url
- created_at
- updated_at

## occasions

- id
- name
- slug
- created_at
- updated_at

## product_occasions

- product_id
- occasion_id
