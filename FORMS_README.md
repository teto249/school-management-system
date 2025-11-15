# CRUD Form System Documentation

## Overview

This is a comprehensive CRUD (Create, Read, Update, Delete) form system for the school management system. It provides a unified modal-based interface for managing Teachers, Students, and Parents.

## Architecture

### Components Structure

```
components/
├── FormModal.tsx          # Base modal wrapper with backdrop and animations
├── FormContainer.tsx      # Orchestrator that manages form type and entity routing
├── CreateButton.tsx       # Button component that triggers create modal
└── forms/
    ├── TeacherForm.tsx    # Teacher-specific form with photo upload
    ├── StudentForm.tsx    # Student-specific form with grade selection
    ├── ParentForm.tsx     # Parent-specific form with student management
    └── DeleteForm.tsx     # Confirmation dialog for deletions
```

## Features

### ✨ Key Features

1. **Unified Modal System** - Single modal component for all CRUD operations
2. **Type-Safe** - Full TypeScript support with proper types
3. **Photo Upload** - Image upload and preview for Teachers and Students
4. **Dynamic Arrays** - Add/remove subjects, classes, and students
5. **Form Validation** - Required field validation
6. **Responsive Design** - Works on all screen sizes
7. **Delete Confirmation** - Safe deletion with warning message
8. **Keyboard Support** - ESC key closes modal
9. **Click Outside** - Click backdrop to close

### 📝 Form Types

- **CREATE**: Create new entity with empty form
- **UPDATE**: Edit existing entity with pre-filled data
- **DELETE**: Confirm deletion with warning
- **VIEW**: View-only mode (coming soon)

### 👥 Entity Types

- **Teacher**: Photo, ID, Name, Email, Phone, Subjects[], Classes[], Address
- **Student**: Photo, ID, Name, Email, Phone, Grade, Class, Address
- **Parent**: Name, Email, Phone, Students[], Address

## Usage Examples

### 1. Adding Create Button to List Pages

```tsx
import CreateButton from "@/app/components/CreateButton";

function Header() {
  return (
    <div className="flex items-center justify-between mb-4">
      <h1 className="text-xl font-bold">All Teachers</h1>
      <CreateButton entityType="teacher" />
    </div>
  );
}
```

### 2. List Item with Edit/Delete

The `ListItem` component automatically includes edit and delete buttons for Teachers, Students, and Parents.

```tsx
import ListItem from "@/app/components/ListItem";

// In your list page
{teachersData.map((teacher) => (
  <ListItem key={teacher.id} type="teacher" item={teacher} />
))}
```

### 3. Custom Form Handling

```tsx
import FormContainer from "@/app/components/FormContainer";
import { useState } from "react";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (data: FormData) => {
    // Send to API
    fetch('/api/teachers', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Create Teacher
      </button>

      <FormContainer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        formType="create"
        entityType="teacher"
        onSubmit={handleSubmit}
      />
    </>
  );
}
```

## Form Fields

### Teacher Form

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| Photo | File | No | Profile photo with preview |
| Teacher ID | Text | Yes | Unique identifier |
| Name | Text | Yes | Full name |
| Email | Email | Yes | Email address |
| Phone | Tel | Yes | Phone number |
| Subjects | Array | No | List of subjects taught |
| Classes | Array | No | List of classes |
| Address | Text | Yes | Physical address |

### Student Form

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| Photo | File | No | Profile photo with preview |
| Student ID | Text | Yes | Unique identifier |
| Name | Text | Yes | Full name |
| Email | Email | Yes | Email address |
| Phone | Tel | Yes | Phone number |
| Grade | Select | Yes | Grade level (1-12) |
| Class | Text | Yes | Class section (e.g., 5A) |
| Address | Text | Yes | Physical address |

### Parent Form

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| Name | Text | Yes | Full name |
| Email | Email | Yes | Email address |
| Phone | Tel | Yes | Phone number |
| Students | Array | No | List of children names |
| Address | Text | Yes | Physical address |

## Styling

### Modal Appearance
- **Backdrop**: Black overlay with blur effect
- **Modal**: White background with rounded corners and shadow
- **Header**: Gradient background (blue to purple)
- **Animations**: Fade-in and zoom-in effects

### Form Components
- **Input Fields**: Bordered with blue focus ring
- **Buttons**: 
  - Primary (Submit): Blue background
  - Secondary (Cancel): Gray border
  - Danger (Delete): Red background
  - Success (Add): Green background
- **Tags**: Colored pills with remove buttons
  - Subjects: Blue
  - Classes: Purple
  - Students: Green

## Backend Integration (TODO)

To connect to your backend:

1. **Update handleFormSubmit in ListItem.tsx**:
```tsx
const handleFormSubmit = async (data: FormData) => {
  try {
    const response = await fetch(`/api/${type}s`, {
      method: formType === 'update' ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    if (response.ok) {
      // Refresh list or show success message
      console.log('Success!');
    }
  } catch (error) {
    console.error('Error:', error);
  }
};
```

2. **Update handleDeleteConfirm in ListItem.tsx**:
```tsx
const handleDeleteConfirm = async () => {
  try {
    await fetch(`/api/${type}s/${item.id}`, {
      method: 'DELETE',
    });
    // Refresh list or show success message
  } catch (error) {
    console.error('Error:', error);
  }
};
```

3. **Update CreateButton onSubmit**:
```tsx
<CreateButton 
  entityType="teacher"
  onSubmit={async (data) => {
    await fetch('/api/teachers', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    // Refresh list
  }}
/>
```

## Type Definitions

Located in `app/types/forms.ts`:

```typescript
export type TeacherFormData = {
  id?: number;
  teacherId: string;
  name: string;
  email: string;
  photo: string;
  phone: string;
  subjects: string[];
  classes: string[];
  address: string;
};

export type StudentFormData = {
  id?: number;
  studentId: string;
  name: string;
  email: string;
  photo: string;
  phone: string;
  grade: number;
  class: string;
  address: string;
};

export type ParentFormData = {
  id?: number;
  name: string;
  email: string;
  phone: string;
  students: string[];
  address: string;
};

export type FormData = TeacherFormData | StudentFormData | ParentFormData;
```

## Pages Updated

The following pages now have CRUD functionality:

- ✅ `/list/teachers` - Create, Edit, Delete teachers
- ✅ `/list/student` - Create, Edit, Delete students  
- ✅ `/list/parent` - Create, Edit, Delete parents

## Future Enhancements

- [ ] Add image compression for photo uploads
- [ ] Implement view-only mode
- [ ] Add success/error toast notifications
- [ ] Add loading states during API calls
- [ ] Implement form validation library (e.g., Zod, React Hook Form)
- [ ] Add bulk operations (delete multiple items)
- [ ] Export/Import functionality
- [ ] Add search/filter in dropdown selects
- [ ] Implement image cropper for photos
- [ ] Add form autosave functionality

## Keyboard Shortcuts

- **ESC**: Close modal
- **Enter** (in add inputs): Add item to array (subjects, classes, students)

## Accessibility

- Modal traps focus when open
- Proper ARIA labels
- Keyboard navigation support
- Focus management

---

**Created by**: School Management System Team
**Last Updated**: November 2025
