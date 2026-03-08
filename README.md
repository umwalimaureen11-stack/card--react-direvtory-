# Employee Directory Application

A modern React application that fetches and displays employee data from a public API, featuring search, sorting, printing, and download capabilities.

## Features

### Core Functionality
- **API Integration**: Fetches employee data from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users)
- **Dynamic Rendering**: Displays all employees using the `.map()` method
- **Reusable Components**: Modular `EmployeeCard` component

### Search & Filtering
- **Real-time Search**: Filter employees by name or email
- **Sorting Options**: Sort by name or company name (ascending/descending)

### Interactive Features
- **Print Functionality**: Print individual cards or all cards
- **Download Feature**: Download individual employee cards as PNG images
- **Hover Animations**: Smooth transitions on card hover

### UI/UX
- **Responsive Design**: Fully responsive grid layout (mobile, tablet, desktop)
- **Loading States**: Skeleton loading cards while fetching data
- **Error Handling**: Proper error messages for failed API requests

## Tech Stack

- **React 19** - UI library with hooks
- **Vite** - Build tool
- **TailwindCSS 4** - Styling
- **html2canvas** - Download functionality

## Project Structure

```
src/
├── components/
│   └── EmployeeCard.jsx    # Reusable employee card component
├── App.jsx                 # Main application component
├── App.css                 # App-specific styles
├── index.css               # Global styles and print styles
└── main.jsx                # Application entry point
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## API Reference

The application uses the JSONPlaceholder Users API:

**Endpoint**: `https://jsonplaceholder.typicode.com/users`

**Response Fields**:
- `id` - Employee ID
- `name` - Full name
- `email` - Email address
- `phone` - Phone number
- `website` - Website URL
- `company` - Company object containing name

## Implementation Details

### React Hooks Used
- `useState` - Managing employee data, loading state, error state, search term, sorting
- `useEffect` - Fetching data on component mount
- `useRef` - Referencing DOM elements for download functionality
- `useCallback` - Memoizing callback functions

### Key Features

#### Search Filtering
```javascript
const filteredEmployees = employees.filter(employee => {
  const searchLower = searchTerm.toLowerCase();
  return (
    employee.name.toLowerCase().includes(searchLower) ||
    employee.email.toLowerCase().includes(searchLower)
  );
});
```

#### Download Card
Uses `html2canvas` to capture the card element and download it as a PNG image.

#### Print Functionality
Uses CSS `@media print` to style the page for printing.

## License

MIT

