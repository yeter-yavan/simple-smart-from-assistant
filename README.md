# AI-Powered Smart Form Assistant

> ⚠️ **This project is currently under active development**

An intelligent form assistant that provides real-time suggestions, grammar corrections, and contextual help while users fill out forms.

## ✨ Features

- 🤖 **AI-Powered Suggestions** - Smart recommendations for form fields based on context
- ✍️ **Grammar & Spell Check** - Automatic correction of typos and grammar mistakes
- 💡 **Contextual Help** - Dynamic explanations and hints for each form field
- 🎨 **Modern UI** - Beautiful interface built with Tailwind CSS and shadcn/ui
- ⚡ **Fast & Responsive** - Built with Vite for optimal performance
- 🌓 **Dark Mode Support** - Light and dark theme support out of the box

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (recommended: 22.x)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Utilities:** clsx, tailwind-merge, class-variance-authority

## 📦 Available Components

Pre-built UI components ready to use (located in `src/components/ui/`):

- `Button` - Multiple variants (default, destructive, outline, secondary, ghost, link)
- `Input` - Form input fields
- `Textarea` - Multi-line text input
- `Label` - Form labels
- `Card` - Card container with Header, Content, and Footer
- `Badge` - Tags and status indicators

## 💻 Usage Example

```tsx
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

function MyForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Form</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Enter your name" />
        </div>
        <Button>Submit</Button>
      </CardContent>
    </Card>
  )
}
```

## 🎨 Theming

The project uses CSS variables for theming. You can customize colors in `src/index.css`:

- `--background`, `--foreground`
- `--primary`, `--secondary`
- `--muted`, `--accent`
- `--destructive`
- `--border`, `--input`, `--ring`

Dark mode is supported via the `.dark` class.

## 🔧 Project Structure

```
src/
├── components/
│   └── ui/           # Reusable UI components
├── lib/
│   └── utils.ts      # Utility functions
├── App.tsx           # Main application component
├── main.tsx          # Application entry point
└── index.css         # Global styles and theme variables
```

## 📝 Development Notes

### Node Version Management

This project uses `.nvmrc` to specify the Node.js version. If you use nvm, run:

```bash
nvm use
```

To set Node.js 22 as default:

```bash
nvm alias default 22
```

### Path Aliases

The project uses `@/` as an alias for the `src/` directory:

```tsx
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
```

## 🤝 Contributing

This project is in active development. Contributions, issues, and feature requests are welcome!

## 📄 License

MIT

---

**Status:** 🚧 In Development | **Version:** 0.0.0
