# Chef Rips - Application Specification

**Generated**: 2026-12-29
**Status**: Draft

## 1. Vision & Problem Statement

Chef Rips showcases an aspiring chef's meal creations and helps attract potential clients. It does not replace an existing portfolio. Success means presenting the chef's work and attracting client inquiries.

## 2. Users & Personas

- Potential clients browse the public site without an account.
- The chef maintains the initial content in project files. Visitor volume is TBD.

## 3. Functional Requirements

### 3.1 MVP Scope

- Visitors browse a categorized meal gallery, filter dishes, and open larger photos. Starter categories are Appetizers and Mains.
- Visitors read an introduction and descriptions of services.
- Visitors submit a name, email, and message. The backend stores inquiries in Neon PostgreSQL. Email notifications are deferred; inquiries must be checked in the database.
- The chef adds real photos, a bio, services, and contact information to the project.

### 3.2 Future Scope

- Testimonials once real testimonials are available.
- Email delivery or notifications for inquiries.
- Online booking, ordering, and a portfolio editor for uploading dishes.

## 4. Non-Functional Requirements

- Support modern mobile and desktop browsers.
- Aim for WCAG 2.2 AA accessibility.
- Performance, availability, privacy, and data-retention targets are TBD.

## 5. Data Model

### 5.1 Entities

- **Meal**: name, photo, description, and category; maintained in project files.
- **Service**: name and description; maintained in project files.
- **Inquiry**: visitor name, email, message, and submission time; stored in PostgreSQL.

### 5.2 Relationships

Each meal belongs to a category. Inquiries do not require a user account.

## 6. API Design

### 6.1 API Style & Auth

REST API using Express on Node.js. The public inquiry submission endpoint does not require authentication. No public inquiry-reading endpoint is planned.

### 6.2 Key Endpoints

- Submit an inquiry for storage.

### 6.3 External Integrations

Neon PostgreSQL stores inquiries. A contact-notification provider remains TBD.

## 7. UI/UX

### 7.1 Key Screens

One scrolling page containing the introduction, categorized gallery, services, and contact form. Testimonials are omitted until available.

### 7.2 Navigation & Layout

Modern, contemporary design with top navigation. A secondary navigation is deferred until destinations are identified. The gallery supports filtering and enlarged images.

## 8. Infrastructure & Deployment

Deploy to Render from a Git repository. Use local development and production environments. Render and Neon accounts already exist. Database credentials must be configured securely outside the repository. No additional operational requirements were specified.

## 9. Technical Stack

- **Backend**: Node.js and Express
- **Frontend**: React, TypeScript, shadcn/ui, Tailwind CSS
- **Database**: Neon PostgreSQL
- **Hosting**: Render
- **Auth**: Anonymous public browsing and inquiry submission; no initial admin interface

## 10. Open Items

- Final photos, bio, services, and contact details.
- Inquiry notification provider and delivery workflow.
- Inquiry retention, privacy policy, and operational procedures for checking stored inquiries.
- Measurable performance and availability targets.
- Future secondary-navigation destinations and real testimonials.
