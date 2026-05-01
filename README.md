# your-toast 🍞

Modern toast notification library for React apps.

✨ Clean API
🎨 Glass UI (coming soon)
⚡ Lightweight & fast

---

## 🚧 Status

This package is currently under development.
First stable version will be released soon.

---

## 📦 Install

```bash
npm install your-toast
```

---

## 🚀 Basic Usage

```jsx
import { YourToastProvider, toast } from "your-toast";

export default function App() {
  return (
    <YourToastProvider>
      <button onClick={() => toast("Hello from your-toast 🚀")}>
        Show Toast
      </button>
    </YourToastProvider>
  );
}
```

---

## 🎯 Planned Features

* 🍏 Apple-style glass UI toast
* ⚡ Promise-based toast system
* 📦 Stack management
* 🎨 Multiple variants (minimal, glass, gradient)
* 🔁 Update & dismiss controls
* 🌙 Dark mode support

---

## 🧩 Example API (Upcoming)

```js
toast.success("Saved successfully");

toast.error("Something went wrong");

toast.promise(fetchData(), {
  loading: "Loading...",
  success: "Data loaded!",
  error: "Something went wrong",
});

// manual update & dismiss
const id = toast("Uploading...")

setTimeout(() => {
  toast.update(id, {
    title: "Uploaded!",
    type: "success"
  })
}, 2000)
```

---

## 🛠 Developer Friendly

* Simple and predictable API
* Fully customizable
* Built for modern React apps

---

## 📄 License

MIT

---

## 👨‍💻 Author

Masaud Ahmod